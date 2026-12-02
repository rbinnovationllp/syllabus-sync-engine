import crypto from "node:crypto";
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { Client } from "pg";

const QA_REF = "fkkbsehmjemlgjiayxny";
const SCHOOL_NAME = "QA Payment Lifecycle School";
const ADMIN_EMAIL = "qa.payment.school.admin@fictional.invalid";
const CREDENTIAL_FILE = ".qa-test-credentials.json";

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
  env.QA_SUPABASE_PROJECT_REF !== QA_REF ||
  env.SUPABASE_URL !== `https://${QA_REF}.supabase.co` ||
  !env.SUPABASE_SECRET_KEY
)
  throw new Error("Refusing non-QA or incomplete configuration.");

const url = new URL(env.QA_DATABASE_URL);
if (
  url.hostname !== "aws-0-ap-southeast-2.pooler.supabase.com" ||
  url.port !== "5432" ||
  decodeURIComponent(url.username) !== `postgres.${QA_REF}`
)
  throw new Error("Refusing an unexpected QA database connection.");

const credentials = fs.existsSync(CREDENTIAL_FILE)
  ? JSON.parse(fs.readFileSync(CREDENTIAL_FILE, "utf8"))
  : {};
credentials.payment_school_admin ??= {
  email: ADMIN_EMAIL,
  password: crypto.randomBytes(18).toString("base64url"),
};
const authAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
url.searchParams.delete("sslmode");
const pg = new Client({
  connectionString: url.toString(),
  ssl: {
    ca: fs.readFileSync(".qa-supabase-root.crt", "utf8"),
    rejectUnauthorized: true,
    servername: url.hostname,
  },
});

await pg.connect();
try {
  const users = await authAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (users.error) throw users.error;
  let userId = users.data.users.find((user) => user.email === ADMIN_EMAIL)?.id;
  if (!userId) {
    const created = await authAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: credentials.payment_school_admin.password,
      email_confirm: true,
      user_metadata: { qa_test: true, label: "payment_school_admin" },
    });
    if (created.error) throw created.error;
    userId = created.data.user.id;
  }
  await pg.query(
    `insert into profiles(id, display_name, email) values($1, $2, $3)
     on conflict(id) do update set display_name=excluded.display_name, email=excluded.email`,
    [userId, "QA payment school administrator", ADMIN_EMAIL],
  );
  const found = await pg.query("select id from organizations where name=$1", [SCHOOL_NAME]);
  const orgId = found.rows[0]?.id ?? crypto.randomUUID();
  if (!found.rows[0]) {
    await pg.query("insert into organizations(id,name,owner_id) values($1,$2,$3)", [
      orgId,
      SCHOOL_NAME,
      userId,
    ]);
    await pg.query("insert into schools(id,org_id,name,country,city) values($1,$2,$3,$4,$5)", [
      crypto.randomUUID(),
      orgId,
      SCHOOL_NAME,
      "Testland",
      "Payment Test City",
    ]);
  }
  await pg.query(
    "insert into user_roles(id,user_id,role,org_id) values($1,$2,'admin',$3) on conflict do nothing",
    [crypto.randomUUID(), userId, orgId],
  );
  await pg.query(
    "insert into org_members(id,org_id,user_id,role) values($1,$2,$3,'admin') on conflict do nothing",
    [crypto.randomUUID(), orgId, userId],
  );
  const state = (
    await pg.query(
      `select
       (select count(*)::integer from ai_education_premium_subscriptions where org_id=$1) subscriptions,
       (select count(*)::integer from ai_education_premium_entitlements where org_id=$1) entitlements,
       (select count(*)::integer from ai_education_premium_trials where org_id=$1) trials,
       (select count(*)::integer from ai_education_premium_subscriptions where org_id=$1 and provider_order_id is not null) orders,
       exists(select 1 from org_members where org_id=$1 and user_id=$2 and role='admin') active_admin`,
      [orgId, userId],
    )
  ).rows[0];
  if (
    Number(state.subscriptions) ||
    Number(state.entitlements) ||
    Number(state.trials) ||
    Number(state.orders) ||
    !state.active_admin
  ) {
    throw new Error("Payment QA school is not clean; refusing to use it for payment testing.");
  }
  fs.writeFileSync(CREDENTIAL_FILE, JSON.stringify(credentials, null, 2), { mode: 0o600 });
  console.log(
    "PASS: clean QA payment school and administrator verified; credentials stored locally only.",
  );
} finally {
  await pg.end();
}
