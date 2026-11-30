import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { Client } from "pg";

const ref = "fkkbsehmjemlgjiayxny";
const env = Object.fromEntries(
  fs
    .readFileSync(".env.qa", "utf8")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      return match ? [[match[1], match[2].replace(/^['"]|['"]$/g, "")]] : [];
    }),
);
if (
  env.QA_MODE !== "true" ||
  env.QA_SUPABASE_PROJECT_REF !== ref ||
  env.SUPABASE_URL !== `https://${ref}.supabase.co`
) {
  throw new Error("Refusing non-QA target.");
}
const credentials = JSON.parse(fs.readFileSync(".qa-test-credentials.json", "utf8"));
const target = new URL(env.QA_DATABASE_URL);
const connectionUrl = new URL(target);
connectionUrl.searchParams.delete("sslmode");
const pg = new Client({
  connectionString: connectionUrl.toString(),
  ssl: {
    ca: fs.readFileSync(".qa-supabase-root.crt", "utf8"),
    rejectUnauthorized: true,
    servername: target.hostname,
  },
});
await pg.connect();
try {
  const known = await pg.query(`
    select c.id as schedule_config_id, p.id as period_id
    from ai_class_schedule_configs c
    join organizations o on o.id = c.org_id
    join ai_timetable_periods p on p.schedule_config_id = c.id
    where o.name = 'QA Fictional School A' and c.grade = 6 and c.section_name = 'Demo 6A'
    limit 1
  `);
  if (!known.rows[0]) throw new Error("School A demo timetable is not present.");
  const b = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const signedIn = await b.auth.signInWithPassword({
    email: credentials.school_b_admin.email,
    password: credentials.school_b_admin.password,
  });
  if (signedIn.error || !signedIn.data.session) throw new Error("School B QA login failed.");
  const [schedule, period] = await Promise.all([
    b.from("ai_class_schedule_configs").select("id").eq("id", known.rows[0].schedule_config_id),
    b.from("ai_timetable_periods").select("id").eq("id", known.rows[0].period_id),
  ]);
  if (schedule.error || period.error || schedule.data.length !== 0 || period.data.length !== 0) {
    throw new Error("Cross-school timetable isolation failed.");
  }
  console.log(
    "PASS: School B real JWT cannot read School A's known timetable configuration or period.",
  );
} finally {
  await pg.end();
}
