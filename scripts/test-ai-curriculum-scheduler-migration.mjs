import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

const ORG_A = "00000000-0000-0000-0000-000000000101";
const ORG_B = "00000000-0000-0000-0000-000000000102";
const ADMIN_A = "00000000-0000-0000-0000-000000000111";
const TEACHER_A = "00000000-0000-0000-0000-000000000112";
const ADMIN_B = "00000000-0000-0000-0000-000000000121";
const SESSION_A = "00000000-0000-0000-0000-000000000131";
const SESSION_B = "00000000-0000-0000-0000-000000000132";
const CURRICULUM_3 = "00000000-0000-0000-0000-000000000141";
const CONFIG_A = "00000000-0000-0000-0000-000000000151";

const db = new PGlite();
const rejected = (sql) => assert.rejects(db.exec(sql), /row-level security|permission denied/);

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
    insert into public.organizations values ('${ORG_A}'),('${ORG_B}');
    insert into auth.users values ('${ADMIN_A}'),('${TEACHER_A}'),('${ADMIN_B}');
    insert into public.org_members values ('${ORG_A}','${ADMIN_A}','admin'),('${ORG_A}','${TEACHER_A}','teacher'),('${ORG_B}','${ADMIN_B}','admin');
  `);
  await db.exec(await fs.readFile("supabase/migrations/20261108000100_ai_classes_launch_workflows.sql", "utf8"));
  await db.exec(await fs.readFile("supabase/migrations/20261127000100_ai_curriculum_scheduler_foundation.sql", "utf8"));
  await db.exec(await fs.readFile("supabase/migrations/20261128000100_ai_timetable_persistence.sql", "utf8"));
  await db.exec(`grant usage on schema public, auth to anon, authenticated, service_role; grant select,insert,update,delete on all tables in schema public to anon, authenticated, service_role;`);

  await db.exec(`set role service_role; insert into ai_curriculum_versions(id,grade,version,course_title,year_end_outcome,review_status,reference_status) values ('${CURRICULUM_3}',3,'test-1','Synthetic Class 3','Synthetic outcome','draft_pending_academic_approval','test');`);
  await db.exec(`set role authenticated; select set_config('request.jwt.claim.sub','${ADMIN_A}',false);`);
  await db.exec(`insert into ai_school_sessions(id,org_id,name,starts_on,ends_on) values ('${SESSION_A}','${ORG_A}','2026–27','2026-04-01','2027-03-31');`);
  await db.exec(`insert into ai_class_schedule_configs(id,org_id,session_id,grade,periods_per_week,period_minutes,teaching_weekdays) values ('${CONFIG_A}','${ORG_A}','${SESSION_A}',3,2,40,'[1,3]'::jsonb);`);
  await db.exec(`insert into ai_schedule_feasibility_runs(org_id,schedule_config_id,curriculum_version_id,required_periods,available_periods,result) values ('${ORG_A}','${CONFIG_A}','${CURRICULUM_3}',30,60,'feasible');`);
  await db.exec(`select public.save_ai_timetable(
    '${SESSION_A}', 3, '', 1, 40, '[1]'::jsonb, '[]'::jsonb, 0, 2, 2, 'test-save',
    '[{"lesson_number":1,"chapter_number":1,"lesson_kind":"chapter","scheduled_on":"2026-04-06","status":"scheduled"},{"lesson_number":2,"chapter_number":1,"lesson_kind":"chapter","scheduled_on":"2026-04-13","status":"scheduled"}]'::jsonb
  );`);
  assert.equal((await db.query(`select count(*)::int as n from ai_timetable_periods where schedule_config_id='${CONFIG_A}'`)).rows[0].n, 2, "saved timetable must persist every period");
  await assert.rejects(
    db.exec(`select public.save_ai_timetable('${SESSION_A}', 3, '', 1, 40, '[1]'::jsonb, '[]'::jsonb, 0, 2, 2, 'test-save', '[{"lesson_number":1,"chapter_number":1,"lesson_kind":"chapter","scheduled_on":"2026-04-20","status":"scheduled"}]'::jsonb);`),
    /timetable must retain every required/,
  );
  assert.equal((await db.query(`select count(*)::int as n from ai_timetable_periods where schedule_config_id='${CONFIG_A}'`)).rows[0].n, 2, "failed save must preserve the previous timetable");

  await db.exec(`select set_config('request.jwt.claim.sub','${ADMIN_B}',false); insert into ai_school_sessions(id,org_id,name,starts_on,ends_on) values ('${SESSION_B}','${ORG_B}','2026–27','2026-04-01','2027-03-31');`);
  assert.equal((await db.query("select count(*)::int as n from ai_school_sessions")).rows[0].n, 1, "admin B must not read school A session");
  await rejected(`insert into ai_class_schedule_configs(org_id,session_id,grade,periods_per_week,period_minutes,teaching_weekdays) values ('${ORG_A}','${SESSION_A}',3,1,40,'[1]'::jsonb);`);
  await rejected(`insert into ai_class_schedule_configs(org_id,session_id,grade,periods_per_week,period_minutes,teaching_weekdays) values ('${ORG_B}','${SESSION_A}',3,1,40,'[1]'::jsonb);`);

  await db.exec(`select set_config('request.jwt.claim.sub','${TEACHER_A}',false);`);
  assert.equal((await db.query("select count(*)::int as n from ai_class_schedule_configs")).rows[0].n, 1, "teacher A may read own school config");
  await rejected(`insert into ai_school_sessions(org_id,name,starts_on,ends_on) values ('${ORG_A}','No authority','2026-04-01','2027-03-31');`);
  const teacherMove = await db.exec(`update ai_class_schedule_configs set org_id='${ORG_B}' where id='${CONFIG_A}';`);
  assert.equal(teacherMove[0].affectedRows, 0, "teacher write must affect no rows");
  assert.equal((await db.query(`select count(*)::int as n from ai_class_schedule_configs where id='${CONFIG_A}' and org_id='${ORG_A}'`)).rows[0].n, 1, "teacher attempt must not move the school record");

  await db.exec(`select set_config('request.jwt.claim.sub','${ADMIN_A}',false);`);
  await rejected(`update ai_class_schedule_configs set org_id='${ORG_B}' where id='${CONFIG_A}';`);
  assert.equal((await db.query(`select count(*)::int as n from ai_class_schedule_configs where id='${CONFIG_A}' and org_id='${ORG_A}'`)).rows[0].n, 1, "admin cross-school move must not change the record");

  await db.exec("reset role; set role anon;");
  assert.equal((await db.query(`select * from ai_school_sessions where id='${SESSION_A}'`)).rows.length, 0, "anonymous user must not read school session");
  await rejected(`insert into ai_school_sessions(org_id,name,starts_on,ends_on) values ('${ORG_A}','Anonymous','2026-04-01','2027-03-31');`);
  console.log("PASS: isolated two-school scheduler migration permits own-school membership reads, admin writes, and denies anonymous, cross-school, teacher-write, and organisation-move attempts.");
} finally {
  await db.close();
}
