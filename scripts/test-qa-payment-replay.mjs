import assert from "node:assert/strict";
import fs from "node:fs";
import { Client } from "pg";

const QA_REF = "fkkbsehmjemlgjiayxny";
const SCHOOL_NAME = "QA Payment Lifecycle School";
const env = Object.fromEntries(
  fs.readFileSync(".env.qa", "utf8").split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    return match ? [[match[1], match[2].replace(/^['\"]|['\"]$/g, "")]] : [];
  }),
);
if (env.QA_MODE !== "true" || env.QA_SUPABASE_PROJECT_REF !== QA_REF || env.RAZORPAY_ENV !== "test") {
  throw new Error("Refusing non-QA replay test.");
}
const url = new URL(env.QA_DATABASE_URL);
if (url.hostname !== "aws-0-ap-southeast-2.pooler.supabase.com" || url.port !== "5432" || decodeURIComponent(url.username) !== `postgres.${QA_REF}`) {
  throw new Error("Refusing unexpected QA database connection.");
}
url.searchParams.delete("sslmode");
const db = new Client({
  connectionString: url.toString(),
  ssl: { ca: fs.readFileSync(".qa-supabase-root.crt", "utf8"), rejectUnauthorized: true, servername: url.hostname },
});
await db.connect();
try {
  await db.query("begin");
  const active = await db.query(
    `select s.id, s.provider_order_id, s.final_amount_minor, s.currency, p.provider_payment_id
       from organizations o
       join ai_education_premium_subscriptions s on s.org_id=o.id
       join ai_education_premium_payments p on p.subscription_id=s.id and p.status='captured'
      where o.name=$1 and s.status='active'
      order by p.paid_at desc limit 1`,
    [SCHOOL_NAME],
  );
  if (!active.rows[0]) throw new Error("No captured QA payment is available for replay validation.");
  const row = active.rows[0];
  const before = await db.query(
    `select (select count(*) from ai_education_premium_payments where subscription_id=$1)::int as payments,
            (select count(*) from ai_education_premium_entitlements where subscription_id=$1)::int as entitlements`,
    [row.id],
  );
  const replay = await db.query(
    "select premium_settle_payment($1,$2,$3,$4,null) as subscription_id",
    [row.provider_order_id, row.provider_payment_id, row.final_amount_minor, row.currency],
  );
  assert.equal(replay.rows[0].subscription_id, row.id, "Replay should resolve the existing subscription.");
  const after = await db.query(
    `select (select count(*) from ai_education_premium_payments where subscription_id=$1)::int as payments,
            (select count(*) from ai_education_premium_entitlements where subscription_id=$1)::int as entitlements`,
    [row.id],
  );
  assert.deepEqual(after.rows[0], before.rows[0], "Replay must not create payment or entitlement rows.");
  await db.query("rollback");
  console.log("PASS: duplicate captured-payment settlement is idempotent; QA transaction rolled back.");
} catch (error) {
  await db.query("rollback").catch(() => {});
  throw error;
} finally {
  await db.end();
}
