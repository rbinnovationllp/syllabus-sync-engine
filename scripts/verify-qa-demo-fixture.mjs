import fs from "node:fs";
import { Client } from "pg";

const ref = "fkkbsehmjemlgjiayxny";
const values = Object.fromEntries(
  fs
    .readFileSync(".env.qa", "utf8")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      return match ? [[match[1], match[2].replace(/^['"]|['"]$/g, "")]] : [];
    }),
);
if (values.QA_MODE !== "true" || values.QA_SUPABASE_PROJECT_REF !== ref) {
  throw new Error("Refusing non-QA verification.");
}
const target = new URL(values.QA_DATABASE_URL);
if (target.hostname !== "aws-0-ap-southeast-2.pooler.supabase.com" || target.port !== "5432") {
  throw new Error("Refusing unexpected QA database target.");
}
const connectionUrl = new URL(target);
connectionUrl.searchParams.delete("sslmode");
const client = new Client({
  connectionString: connectionUrl.toString(),
  ssl: {
    ca: fs.readFileSync(".qa-supabase-root.crt", "utf8"),
    rejectUnauthorized: true,
    servername: target.hostname,
  },
});
await client.connect();
try {
  const result = await client.query(`
    select
      (select count(*) from organizations where name like 'QA Fictional School %')::int as schools,
      exists (select 1 from profiles where email = 'qa.demo.school.admin@fictional.invalid') as demo_admin_profile,
      exists (
        select 1 from org_members m
        join profiles p on p.id = m.user_id
        where p.email = 'qa.demo.school.admin@fictional.invalid' and m.role = 'admin'
      ) as demo_admin_membership,
      (select count(*) from ai_education_premium_entitlements e
        join ai_education_premium_subscriptions s on s.id = e.subscription_id
        where s.provider_subscription_id = 'qa_demo_school_a_classes_3_12'
          and e.status = 'active' and e.grade in ('3','4','5','6','7','8','9','10','11','12'))::int as active_demo_grades,
      exists (select 1 from ai_education_premium_subscriptions where provider_subscription_id = 'qa_demo_school_a_classes_3_12' and status = 'active') as demo_subscription_active
  `);
  const row = result.rows[0];
  console.log(
    JSON.stringify({
      schools: row.schools,
      demoAdminProfile: row.demo_admin_profile,
      demoAdminMembership: row.demo_admin_membership,
      activeDemoGrades: row.active_demo_grades,
      demoSubscriptionActive: row.demo_subscription_active,
    }),
  );
  if (
    row.schools < 2 ||
    !row.demo_admin_profile ||
    !row.demo_admin_membership ||
    row.active_demo_grades !== 10 ||
    !row.demo_subscription_active
  ) {
    throw new Error("QA demo fixture is incomplete.");
  }
  console.log(
    "PASS: two fictional schools, demo school admin, and active Classes 3–12 demo entitlement verified.",
  );
} finally {
  await client.end();
}
