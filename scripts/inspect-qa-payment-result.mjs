import fs from "node:fs";
import { Client } from "pg";

const QA_REF = "fkkbsehmjemlgjiayxny";
const SCHOOL_NAME = "QA Payment Lifecycle School";
const values = Object.fromEntries(
  fs
    .readFileSync(".env.qa", "utf8")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      return match ? [[match[1], match[2].replace(/^['"]|['"]$/g, "")]] : [];
    }),
);
if (
  values.QA_MODE !== "true" ||
  values.QA_SUPABASE_PROJECT_REF !== QA_REF ||
  values.RAZORPAY_ENV !== "test" ||
  !values.RAZORPAY_KEY_ID?.startsWith("rzp_test_") ||
  !values.RAZORPAY_KEY_SECRET
) {
  throw new Error("Refusing non-QA or non-Test-Mode payment inspection.");
}
const url = new URL(values.QA_DATABASE_URL);
if (
  url.hostname !== "aws-0-ap-southeast-2.pooler.supabase.com" ||
  url.port !== "5432" ||
  decodeURIComponent(url.username) !== `postgres.${QA_REF}`
) {
  throw new Error("Refusing unexpected QA database connection.");
}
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
  const result = await pg.query(
    `select s.id, s.status, s.billing_interval, s.currency, s.base_amount_minor,
            s.tax_amount_minor, s.final_amount_minor, s.provider_order_id, s.starts_at,
            s.renews_at, s.metadata->>'package_code' as package_code,
            coalesce(array_agg(distinct p.status) filter (where p.subscription_id is not null), '{}') as payment_statuses,
            min(p.provider_payment_id) filter (where p.status='captured') as provider_payment_id,
            bool_or(p.provider_order_id=s.provider_order_id) filter (where p.status='captured') as payment_order_linked,
            min(p.paid_at) filter (where p.status='captured') as paid_at,
            coalesce(array_agg(distinct e.grade) filter (where e.status='active' and e.ends_at>now()), '{}') as active_grades
       from organizations o
       join ai_education_premium_subscriptions s on s.org_id=o.id
       left join ai_education_premium_payments p on p.subscription_id=s.id
       left join ai_education_premium_entitlements e on e.subscription_id=s.id
      where o.name=$1
      group by s.id
      order by s.created_at desc`,
    [SCHOOL_NAME],
  );
  const summaries = [];
  for (const row of result.rows) {
    let provider = null;
    if (row.provider_order_id) {
      const encoded = Buffer.from(
        `${values.RAZORPAY_KEY_ID}:${values.RAZORPAY_KEY_SECRET}`,
      ).toString("base64");
      const response = await fetch(
        `https://api.razorpay.com/v1/orders/${encodeURIComponent(row.provider_order_id)}`,
        { headers: { Authorization: `Basic ${encoded}` } },
      );
      const payload = await response.json().catch(() => ({}));
      provider = {
        http_status: response.status,
        status: payload.status ?? null,
        amount: payload.amount ?? null,
        currency: payload.currency ?? null,
        attempts: payload.attempts ?? null,
        amount_paid: payload.amount_paid ?? null,
      };
      if (row.provider_payment_id) {
        const paymentResponse = await fetch(
          `https://api.razorpay.com/v1/payments/${encodeURIComponent(row.provider_payment_id)}`,
          { headers: { Authorization: `Basic ${encoded}` } },
        );
        const payment = await paymentResponse.json().catch(() => ({}));
        provider.payment = {
          http_status: paymentResponse.status,
          status: payment.status ?? null,
          captured: payment.captured ?? null,
          amount: payment.amount ?? null,
          currency: payment.currency ?? null,
          order_matches_local: payment.order_id === row.provider_order_id,
        };
      }
    }
    summaries.push({
      subscription_status: row.status,
      package_code: row.package_code,
      billing_interval: row.billing_interval,
      currency: row.currency,
      base_amount_minor: row.base_amount_minor,
      tax_amount_minor: row.tax_amount_minor,
      final_amount_minor: row.final_amount_minor,
      starts_at: row.starts_at,
      renews_at: row.renews_at,
      payment_statuses: row.payment_statuses,
      payment_order_linked: row.payment_order_linked ?? false,
      paid_at: row.paid_at,
      active_grades: row.active_grades,
      provider,
    });
  }
  console.log(
    JSON.stringify({ qa_project: QA_REF, school: SCHOOL_NAME, subscriptions: summaries }, null, 2),
  );
} finally {
  await pg.end();
}
