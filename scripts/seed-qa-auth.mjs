import crypto from "node:crypto";
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { Client } from "pg";

const ref = "fkkbsehmjemlgjiayxny";
const env = Object.fromEntries(
  fs
    .readFileSync(".env.qa", "utf8")
    .split(/\r?\n/)
    .flatMap((l) => {
      const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      return m ? [[m[1], m[2].replace(/^['"]|['"]$/g, "")]] : [];
    }),
);
if (
  env.QA_MODE !== "true" ||
  env.QA_SUPABASE_PROJECT_REF !== ref ||
  env.SUPABASE_URL !== `https://${ref}.supabase.co` ||
  !env.SUPABASE_SECRET_KEY
)
  throw Error("Refusing non-QA or incomplete configuration.");
const target = new URL(env.QA_DATABASE_URL);
if (
  target.hostname !== "aws-0-ap-southeast-2.pooler.supabase.com" ||
  target.port !== "5432" ||
  decodeURIComponent(target.username) !== `postgres.${ref}`
)
  throw Error("Refusing non-QA database.");
const credentialFile = ".qa-test-credentials.json";
const credentials = fs.existsSync(credentialFile)
  ? JSON.parse(fs.readFileSync(credentialFile, "utf8"))
  : {};
const people = [
  ["platform_super_admin", "qa.platform.admin@fictional.invalid", "super_admin", null],
  ["school_a_admin", "qa.school.a.admin@fictional.invalid", "admin", "a"],
  ["demo_school_admin", "qa.demo.school.admin@fictional.invalid", "admin", "a"],
  ["school_b_admin", "qa.school.b.admin@fictional.invalid", "admin", "b"],
  ["school_a_teacher", "qa.school.a.teacher@fictional.invalid", "teacher", "a"],
  ["school_b_teacher", "qa.school.b.teacher@fictional.invalid", "teacher", "b"],
  ["new_user", "qa.new.user@fictional.invalid", "viewer", null],
  ["inactive_user", "qa.inactive.user@fictional.invalid", "viewer", null],
];
const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const clean = new URL(target);
clean.searchParams.delete("sslmode");
const pg = new Client({
  connectionString: clean.toString(),
  ssl: {
    ca: fs.readFileSync(".qa-supabase-root.crt", "utf8"),
    rejectUnauthorized: true,
    servername: target.hostname,
  },
});
await pg.connect();
const userIds = {};
for (const [label, email] of people) {
  if (!credentials[label])
    credentials[label] = { email, password: crypto.randomBytes(18).toString("base64url") };
  const found = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  let userId = found.data.users.find((u) => u.email === email)?.id;
  if (!userId) {
    const created = await supabase.auth.admin.createUser({
      email,
      password: credentials[label].password,
      email_confirm: true,
      user_metadata: { qa_test: true, label },
    });
    if (created.error) throw created.error;
    userId = created.data.user.id;
  }
  userIds[label] = userId;
  await pg.query(
    "insert into profiles(id,display_name,email) values($1,$2,$3) on conflict(id) do update set display_name=excluded.display_name,email=excluded.email",
    [userId, `QA ${label}`, email],
  );
}
const orgs = {};
for (const key of ["a", "b"]) {
  const label = `school_${key}_admin`;
  const existing = await pg.query("select id from organizations where name=$1", [
    `QA Fictional School ${key.toUpperCase()}`,
  ]);
  orgs[key] = existing.rows[0]?.id ?? crypto.randomUUID();
  if (!existing.rows[0]) {
    await pg.query("insert into organizations(id,name,owner_id) values($1,$2,$3)", [
      orgs[key],
      `QA Fictional School ${key.toUpperCase()}`,
      userIds[label],
    ]);
    await pg.query(
      "insert into schools(id,org_id,name,country,city) values($1,$2,$3,$4,$5) on conflict do nothing",
      [
        crypto.randomUUID(),
        orgs[key],
        `QA Fictional School ${key.toUpperCase()}`,
        "Testland",
        "Test City",
      ],
    );
  }
}
for (const [label, , role, school] of people) {
  const userId = userIds[label];
  await pg.query(
    "insert into user_roles(id,user_id,role,org_id) values($1,$2,$3,$4) on conflict do nothing",
    [crypto.randomUUID(), userId, role, school ? orgs[school] : null],
  );
  if (school)
    await pg.query(
      "insert into org_members(id,org_id,user_id,role) values($1,$2,$3,$4) on conflict do nothing",
      [crypto.randomUUID(), orgs[school], userId, role],
    );
}
// Demo access is a QA-only, server-seeded entitlement. It deliberately does not
// invoke checkout, trials or any external payment provider.
const demoProviderId = "qa_demo_school_a_classes_3_12";
const current = await pg.query(
  "select id from ai_education_premium_subscriptions where org_id=$1 and provider_subscription_id=$2",
  [orgs.a, demoProviderId],
);
const subscriptionId = current.rows[0]?.id ?? crypto.randomUUID();
if (!current.rows[0])
  await pg.query(
    `insert into ai_education_premium_subscriptions (id,org_id,billing_interval,currency,base_amount_minor,discount_amount_minor,tax_amount_minor,final_amount_minor,status,provider,provider_subscription_id,starts_at,renews_at,metadata,created_by) values ($1,$2,'annual','inr',0,0,0,0,'active','demo_manual',$3,now(),now()+interval '1 year',$4::jsonb,$5)`,
    [
      subscriptionId,
      orgs.a,
      demoProviderId,
      JSON.stringify({
        package_code: "classes_3_12_school",
        package_label: "Demo access — Classes 3–12",
        selected_grades: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
        demo: true,
      }),
      userIds.demo_school_admin,
    ],
  );
else
  await pg.query(
    `update ai_education_premium_subscriptions set status='active',starts_at=now(),renews_at=now()+interval '1 year',metadata=$3::jsonb where id=$1 and org_id=$2`,
    [
      subscriptionId,
      orgs.a,
      JSON.stringify({
        package_code: "classes_3_12_school",
        package_label: "Demo access — Classes 3–12",
        selected_grades: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
        demo: true,
      }),
    ],
  );
for (const grade of ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"])
  await pg.query(
    `insert into ai_education_premium_entitlements (subscription_id,org_id,grade,status,starts_at,ends_at) values($1,$2,$3,'active',now(),now()+interval '1 year') on conflict (subscription_id,grade) do update set status='active',starts_at=excluded.starts_at,ends_at=excluded.ends_at`,
    [subscriptionId, orgs.a, grade],
  );
for (const grade of ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"])
  await pg.query(
    `insert into ai_education_premium_teacher_assignments (org_id,user_id,grade,assigned_by,active) values($1,$2,$3,$4,true) on conflict (org_id,user_id,grade) do update set active=true,assigned_by=excluded.assigned_by,updated_at=now()`,
    [orgs.a, userIds.school_a_teacher, grade, userIds.demo_school_admin],
  );
await pg.end();
fs.writeFileSync(credentialFile, JSON.stringify(credentials, null, 2), { mode: 0o600 });
console.log(
  "PASS: seeded 8 fictional QA Auth users, two fictional schools, memberships, roles and the Classes 3–12 demo entitlement; credentials saved locally only.",
);
