import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
try {
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users(id uuid primary key);
    create table public.organizations(id uuid primary key); create table public.schools(id uuid primary key, org_id uuid);
    create table public.ai_education_premium_teaching_plans(id uuid primary key);
    create table public.org_members(org_id uuid, user_id uuid, role text);
    create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
    create function public.is_org_member(o uuid) returns boolean language sql stable as $$select exists(select 1 from public.org_members where org_id=o and user_id=auth.uid())$$;
    create function public.is_org_admin(o uuid) returns boolean language sql stable as $$select exists(select 1 from public.org_members where org_id=o and user_id=auth.uid() and role in ('admin','owner','super_admin'))$$;
    insert into public.organizations values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
    insert into auth.users values ('00000000-0000-0000-0000-000000000011'),('00000000-0000-0000-0000-000000000012');
    insert into public.org_members values ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000011','admin'),('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000012','teacher');
    grant usage on schema public,auth to authenticated; grant select,insert,update,delete on public.org_members to authenticated;
  `);
  await db.exec(
    await fs.readFile("supabase/migrations/20261108000100_ai_classes_launch_workflows.sql", "utf8"),
  );
  await assert.rejects(
    db.exec(
      "insert into ai_programme_profiles(org_id,active_grades) values ('00000000-0000-0000-0000-000000000001',array['2'])",
    ),
    /check constraint/,
  );
  await db.exec(
    "set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000011',false)",
  );
  await db.exec(
    "insert into ai_programme_profiles(org_id,active_grades) values ('00000000-0000-0000-0000-000000000001',array['3','12'])",
  );
  await db.exec(
    "insert into ai_teacher_training_records(org_id,user_id,module_key,status) values ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000011','ai_safety','in_progress')",
  );
  await assert.rejects(
    db.exec(
      "insert into ai_classroom_delivery_evidence(org_id,grade,delivered_on,activity_summary,recorded_by) values ('00000000-0000-0000-0000-000000000002','3','2026-11-08','Synthetic activity','00000000-0000-0000-0000-000000000011')",
    ),
    /row-level security|permission denied/,
  );
  await db.exec(
    "select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000012',false)",
  );
  assert.equal(
    (await db.query("select count(*)::int as n from ai_programme_profiles")).rows[0].n,
    0,
  );
  await assert.rejects(
    db.exec(
      "insert into ai_programme_profiles(org_id,active_grades) values ('00000000-0000-0000-0000-000000000002',array['3'])",
    ),
    /row-level security|permission denied/,
  );
  console.log(
    "PASS: isolated AI Programme migration rejects Class 1–2, separates schools, and restricts administrator controls.",
  );
} finally {
  await db.close();
}
