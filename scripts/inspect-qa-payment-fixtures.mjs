import fs from "node:fs";
import { Client } from "pg";

const QA_REF = "fkkbsehmjemlgjiayxny";
const env = Object.fromEntries(
  fs
    .readFileSync(".env.qa", "utf8")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      return match ? [[match[1], match[2].replace(/^['"]|['"]$/g, "")]] : [];
    }),
);
if (env.QA_MODE !== "true" || env.QA_SUPABASE_PROJECT_REF !== QA_REF)
  throw new Error("Refusing non-QA configuration.");
const url = new URL(env.QA_DATABASE_URL);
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
  const result = await pg.query(`
    select o.name as school, s.status, s.billing_interval, s.provider,
           s.provider_order_id is not null as has_provider_order,
           coalesce(s.metadata->>'package_label', 'AI Classes') as package_label,
           s.created_at, s.renews_at,
           coalesce(array_agg(distinct e.grade)
             filter (where e.status='active' and e.starts_at<=now() and e.ends_at>now()), '{}') as active_grades
      from organizations o
      left join ai_education_premium_subscriptions s on s.org_id=o.id
      left join ai_education_premium_entitlements e on e.subscription_id=s.id and e.org_id=o.id
     where o.name in ('QA Fictional School A', 'QA Payment Lifecycle School')
     group by o.name, s.id
     order by o.name, s.renews_at desc nulls last
  `);
  console.log(JSON.stringify(result.rows, null, 2));
} finally {
  await pg.end();
}
