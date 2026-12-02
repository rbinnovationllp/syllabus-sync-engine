import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";

const QA_REF = "fkkbsehmjemlgjiayxny";
const PRODUCTION_REF = "cpldkanbxcyzcedzvaoa";
const POOLER_HOST = "aws-0-ap-southeast-2.pooler.supabase.com";
const MIGRATION = "20261202000100_razorpay_webhook_audit.sql";

function environment() {
  const raw = fs.readFileSync(".env.qa", "utf8");
  return Object.fromEntries(raw.split(/\r?\n/).flatMap((line) => {
    const found = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    return found ? [[found[1], found[2].replace(/^['"]|['"]$/g, "")]] : [];
  }));
}

function connection() {
  const env = environment();
  if (env.QA_MODE !== "true" || env.QA_SUPABASE_PROJECT_REF !== QA_REF || !env.QA_DATABASE_URL)
    throw new Error("Refusing migration: QA target guard failed.");
  if (env.QA_DATABASE_URL.includes(PRODUCTION_REF)) throw new Error("Refusing migration: production reference detected.");
  const url = new URL(env.QA_DATABASE_URL);
  if (url.hostname !== POOLER_HOST || url.port !== "5432" || decodeURIComponent(url.username) !== `postgres.${QA_REF}` || url.pathname !== "/postgres" || url.searchParams.get("sslmode") !== "require" || !url.password)
    throw new Error("Refusing migration: unexpected QA Session-pooler target.");
  const certificate = path.resolve(".qa-supabase-root.crt");
  if (!fs.existsSync(certificate)) throw new Error("Refusing migration: QA root certificate missing.");
  url.searchParams.delete("sslmode");
  return { connectionString: url.toString(), ssl: { ca: fs.readFileSync(certificate, "utf8"), rejectUnauthorized: true, servername: url.hostname } };
}

const sql = fs.readFileSync(path.resolve("supabase/migrations", MIGRATION), "utf8")
  .replace(/^\uFEFF/, "")
  .replace(/\r\n/g, "\n");
const sha256 = crypto.createHash("sha256").update(sql).digest("hex");
const client = new Client({ ...connection(), connectionTimeoutMillis: 15000, query_timeout: 60000 });

try {
  await client.connect();
  const identity = await client.query("select current_database() as database, current_user as db_user");
  if (identity.rows[0]?.database !== "postgres" || identity.rows[0]?.db_user !== "postgres") throw new Error("Refusing migration: unexpected authenticated identity.");
  await client.query("begin");
  await client.query("create schema if not exists qa_verification; create table if not exists qa_verification.migration_rehearsal_ledger (filename text primary key, sha256 text not null, applied_at timestamptz not null default now())");
  const recorded = await client.query("select sha256 from qa_verification.migration_rehearsal_ledger where filename=$1", [MIGRATION]);
  if (recorded.rows[0]) {
    if (recorded.rows[0].sha256 !== sha256) throw new Error("Refusing migration: audit migration checksum differs from QA ledger.");
    await client.query("rollback");
    console.log("PASS: webhook-audit migration already recorded with matching checksum.");
  } else {
    const table = await client.query("select to_regclass('public.razorpay_webhook_audit') as relation");
    if (table.rows[0]?.relation) throw new Error("Refusing migration: audit relation exists without a ledger entry.");
    await client.query("rollback"); // migration owns its explicit transaction
    await client.query(sql);
    await client.query("insert into qa_verification.migration_rehearsal_ledger(filename,sha256) values($1,$2)", [MIGRATION, sha256]);
    console.log("PASS: QA-only webhook-audit migration applied and checksum recorded.");
  }
} catch (error) {
  try { await client.query("rollback"); } catch {}
  console.error(`STOP: ${error instanceof Error ? error.message : "unknown migration failure"}`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
