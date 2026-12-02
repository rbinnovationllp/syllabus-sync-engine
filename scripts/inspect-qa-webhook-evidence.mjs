import fs from "node:fs";
import pg from "pg";

const QA_REF = "fkkbsehmjemlgjiayxny";
const PAYMENT_REFERENCE = "pay_U6oupPPuuAeL7S";
const env = Object.fromEntries(
  fs.readFileSync(".env.qa", "utf8").split(/\r?\n/).flatMap((line) => {
    const entry = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    return entry ? [[entry[1], entry[2].replace(/^['\"]|['\"]$/g, "")]] : [];
  }),
);

if (
  env.QA_MODE !== "true" ||
  env.QA_SUPABASE_PROJECT_REF !== QA_REF ||
  env.SUPABASE_URL !== `https://${QA_REF}.supabase.co` ||
  env.SUPABASE_URL.includes("cpldkanbxcyzcedzvaoa") ||
  !env.QA_DATABASE_URL
) {
  throw new Error("Refusing to inspect a non-QA database target.");
}

// pg's connection-string parser lets sslmode override an explicit `ssl` object.
// Remove that URI option so this client always uses our pinned QA root certificate
// and hostname verification, rather than silently degrading the TLS configuration.
const databaseUrl = new URL(env.QA_DATABASE_URL);
databaseUrl.searchParams.delete("sslmode");
const client = new pg.Client({
  connectionString: databaseUrl.toString(),
  ssl: {
    rejectUnauthorized: true,
    ca: fs.readFileSync(".qa-supabase-root.crt", "utf8"),
    servername: databaseUrl.hostname,
  },
});

function isAuditCandidate(name) {
  return /(webhook|payment|order|event)/i.test(name);
}

try {
  await client.connect();
  await client.query("begin read only");
  await client.query("set local statement_timeout = '10s'");
  await client.query("set local lock_timeout = '2s'");

  const tables = await client.query(
    `select table_name
       from information_schema.tables
      where table_schema = 'public'
        and table_type = 'BASE TABLE'
      order by table_name`,
  );
  const candidates = tables.rows.map(({ table_name }) => table_name).filter(isAuditCandidate);
  console.log(`qa_target=${QA_REF}; audit_candidate_tables=${candidates.join(",") || "none"}`);

  for (const tableName of candidates) {
    const columns = await client.query(
      `select column_name
         from information_schema.columns
        where table_schema = 'public' and table_name = $1
        order by ordinal_position`,
      [tableName],
    );
    const names = columns.rows.map(({ column_name }) => column_name);
    const matchColumns = names.filter((name) => /(payment|provider|order|event|reference)/i.test(name));
    console.log(`${tableName}: columns=${names.join(",")}`);
    if (!matchColumns.length) continue;

    const predicate = matchColumns.map((name, index) => `cast(${pg.escapeIdentifier(name)} as text) = $${index + 1}`).join(" or ");
    const result = await client.query(
      `select row_to_json(t) as record
         from (select * from public.${pg.escapeIdentifier(tableName)} where ${predicate} limit 5) t`,
      matchColumns.map(() => PAYMENT_REFERENCE),
    );
    if (!result.rows.length) {
      console.log(`${tableName}: matching_payment_reference=none`);
      continue;
    }
    // Report only non-sensitive audit status/timing fields, never IDs, payloads, or signatures.
    const summary = result.rows.map(({ record }) => ({
      table: tableName,
      status: record.status ?? record.processing_status ?? null,
      event: record.event_type ?? record.event ?? null,
      received_at: record.received_at ?? record.created_at ?? record.updated_at ?? null,
      response_status: record.response_status ?? record.http_status ?? null,
      signature_valid: record.signature_valid ?? record.signature_verified ?? null,
      outcome: record.outcome ?? record.processing_outcome ?? null,
    }));
    console.log(JSON.stringify(summary));
  }
  await client.query("rollback");
} finally {
  await client.end();
}
