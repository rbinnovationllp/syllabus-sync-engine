import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

const ids = {
  orgA: "00000000-0000-0000-0000-000000000001",
  orgB: "00000000-0000-0000-0000-000000000002",
  adminA: "00000000-0000-0000-0000-000000000011",
  teacherA: "00000000-0000-0000-0000-000000000012",
  teacherB: "00000000-0000-0000-0000-000000000013",
};
const db = new PGlite();
const asUser = async (id) =>
  db.exec(`set role authenticated; select set_config('request.jwt.claim.sub','${id}',false)`);

try {
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users(id uuid primary key);
    create table public.organizations(id uuid primary key); create table public.schools(id uuid primary key, org_id uuid);
    create table public.org_members(org_id uuid, user_id uuid, role text);
    create table public.ai_education_premium_teaching_plans(id uuid primary key, org_id uuid, grade text, context_hash text);
    create table public.ai_education_premium_teacher_assignments(id uuid primary key default gen_random_uuid(), org_id uuid, user_id uuid, grade text, assigned_by uuid, active boolean default true);
    create table public.ai_education_premium_subscriptions(id uuid primary key default gen_random_uuid(), org_id uuid, metadata jsonb not null default '{}'::jsonb, status text, starts_at timestamptz, renews_at timestamptz);
    create table public.ai_education_premium_trials(id uuid primary key default gen_random_uuid(), org_id uuid, selected_grades text[], status text, starts_at timestamptz, ends_at timestamptz);
    create table public.ai_education_premium_entitlements(id uuid primary key default gen_random_uuid(), subscription_id uuid, org_id uuid, grade text, status text, starts_at timestamptz, ends_at timestamptz);
    create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
    create function public.is_org_member(o uuid) returns boolean language sql stable as $$select exists(select 1 from public.org_members where org_id=o and user_id=auth.uid())$$;
    create function public.is_org_admin(o uuid) returns boolean language sql stable as $$select exists(select 1 from public.org_members where org_id=o and user_id=auth.uid() and role in ('admin','owner','super_admin'))$$;
    insert into public.organizations values ('${ids.orgA}'),('${ids.orgB}');
    insert into auth.users values ('${ids.adminA}'),('${ids.teacherA}'),('${ids.teacherB}');
    insert into public.org_members values ('${ids.orgA}','${ids.adminA}','admin'),('${ids.orgA}','${ids.teacherA}','teacher'),('${ids.orgB}','${ids.teacherB}','teacher');
    grant usage on schema public,auth to authenticated; grant select,insert,update,delete on all tables in schema public to authenticated;
  `);
  for (const migration of ["20261108000100_ai_classes_launch_workflows.sql"])
    await db.exec(await fs.readFile(`supabase/migrations/${migration}`, "utf8"));
  // Upgrade fixture: legacy rows and the policies being replaced already exist.
  await db.exec(`
    alter table public.ai_education_premium_teacher_assignments enable row level security;
    create policy "Org admins manage AI Education Premium teachers" on public.ai_education_premium_teacher_assignments for all to authenticated using (true) with check (true);
    create policy "Teachers read own AI Education Premium assignments" on public.ai_education_premium_teacher_assignments for select to authenticated using (user_id=auth.uid());
    insert into ai_education_premium_teacher_assignments(org_id,user_id,grade,assigned_by) values ('${ids.orgA}','${ids.teacherA}','2','${ids.adminA}');
    insert into ai_education_premium_subscriptions(id,org_id,status,starts_at,renews_at,metadata) values ('10000000-0000-0000-0000-000000000001','${ids.orgA}','active',now()-interval '1 day',now()+interval '1 day','{"selected_grades":["3"]}');
    insert into ai_education_premium_entitlements(subscription_id,org_id,grade,status,starts_at,ends_at) values ('10000000-0000-0000-0000-000000000001','${ids.orgA}','3','active',now()-interval '1 day',now()+interval '1 day');
  `);
  await db.exec(
    await fs.readFile(
      "supabase/migrations/20261108000200_ai_classes_launch_rls_hardening.sql",
      "utf8",
    ),
  );
  const policyNames = new Set(
    (await db.query("select policyname from pg_policies where schemaname='public'")).rows.map(
      (row) => row.policyname,
    ),
  );
  assert(policyNames.has("ai_delivery_teacher_insert"));
  assert(policyNames.has("ai_classes_assignment_teacher_read_self"));
  assert(!policyNames.has("ai_delivery_teacher_write"));
  assert(!policyNames.has("Teachers read own AI Education Premium assignments"));
  assert.equal(
    (
      await db.query(
        "select count(*)::int as n from ai_education_premium_teacher_assignments where grade='2'",
      )
    ).rows[0].n,
    1,
  );

  await asUser(ids.adminA);
  await db.exec(
    `insert into ai_programme_profiles(org_id,active_grades,updated_by) values ('${ids.orgA}',array['3','12'],'${ids.adminA}')`,
  );
  await db.exec(
    `insert into ai_education_premium_teacher_assignments(org_id,user_id,grade,assigned_by) values ('${ids.orgA}','${ids.teacherA}','3','${ids.adminA}')`,
  );
  await assert.rejects(
    db.exec(
      `insert into ai_education_premium_teacher_assignments(org_id,user_id,grade,assigned_by) values ('${ids.orgA}','${ids.teacherB}','3','${ids.adminA}')`,
    ),
    /row-level security/,
  );

  await asUser(ids.teacherA);
  assert.equal(
    (
      await db.query(
        `select public.premium_has_class('${ids.orgA}','2','${ids.teacherA}') as allowed`,
      )
    ).rows[0].allowed,
    false,
  );
  assert.equal(
    (await db.query("select count(*)::int as n from ai_programme_profiles")).rows[0].n,
    1,
  );
  await db.exec(`update ai_programme_profiles set country='Other' where org_id='${ids.orgA}'`);
  assert.equal(
    (await db.query(`select country from ai_programme_profiles where org_id='${ids.orgA}'`)).rows[0]
      .country,
    "India",
  );
  await db.exec(
    `insert into ai_teacher_training_records(org_id,user_id,module_key,status) values ('${ids.orgA}','${ids.teacherA}','ai_safety','in_progress')`,
  );
  await assert.rejects(
    db.exec(
      `update ai_teacher_training_records set org_id='${ids.orgB}' where user_id='${ids.teacherA}'`,
    ),
    /row-level security/,
  );
  await db.exec(
    `update ai_education_premium_teacher_assignments set org_id='${ids.orgB}' where org_id='${ids.orgA}' and user_id='${ids.teacherA}' and grade='3'`,
  );
  assert.equal(
    (
      await db.query(
        `select count(*)::int as n from ai_education_premium_teacher_assignments where org_id='${ids.orgB}' and user_id='${ids.teacherA}'`,
      )
    ).rows[0].n,
    0,
  );
  await db.exec(
    `insert into ai_classroom_delivery_evidence(org_id,grade,delivered_on,activity_summary,recorded_by) values ('${ids.orgA}','3','2026-11-08','Synthetic activity','${ids.teacherA}')`,
  );
  await assert.rejects(
    db.exec(
      `insert into ai_classroom_delivery_evidence(org_id,grade,delivered_on,activity_summary,recorded_by) values ('${ids.orgB}','3','2026-11-08','Cross-school attempt','${ids.teacherA}')`,
    ),
    /row-level security/,
  );
  await assert.rejects(
    db.exec(
      `insert into ai_education_premium_teacher_assignments(org_id,user_id,grade,assigned_by) values ('${ids.orgA}','${ids.teacherA}','2','${ids.adminA}')`,
    ),
    /AI_CLASSES_LAUNCH_GRADES_3_TO_12_REQUIRED/,
  );

  await asUser(ids.teacherB);
  assert.equal(
    (await db.query("select count(*)::int as n from ai_programme_profiles")).rows[0].n,
    0,
  );
  await assert.rejects(
    db.exec(
      `insert into ai_student_portfolios(org_id,student_reference,grade,title,evidence_summary,recorded_by) values ('${ids.orgA}','synthetic','3','Evidence','Synthetic evidence','${ids.teacherB}')`,
    ),
    /row-level security/,
  );
  await db.exec("reset role; set role anon");
  await assert.rejects(db.query("select * from ai_programme_profiles"), /permission denied/);
  console.log(
    "PASS: AI Classes RLS blocks anonymous, cross-school, unassigned and Class 1–2 direct requests.",
  );
} finally {
  await db.close();
}
