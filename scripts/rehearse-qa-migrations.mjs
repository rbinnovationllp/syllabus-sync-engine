import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Client } from 'pg';

const qaProjectRef = 'fkkbsehmjemlgjiayxny';
const productionProjectRef = 'cpldkanbxcyzcedzvaoa';
const qaPoolerHost = 'aws-0-ap-southeast-2.pooler.supabase.com';
const migrationDirectory = path.resolve('supabase/migrations');
const certificatePath = path.resolve('.qa-supabase-root.crt');
const excludedMigrations = new Set([
  '20261022000100_curriculum_governance_PROPOSED.sql',
]);

function loadEnvironment(file = '.env.qa') {
  if (!fs.existsSync(file)) throw new Error('QA configuration file is missing.');
  return Object.fromEntries(fs.readFileSync(file, 'utf8').split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    return match ? [[match[1], match[2].replace(/^['"]|['"]$/g, '')]] : [];
  }));
}

function validatedConnectionConfig(environment) {
  const rawUrl = environment.QA_DATABASE_URL;
  if (!rawUrl) throw new Error('QA_DATABASE_URL is missing.');
  if (environment.QA_MODE !== 'true' || environment.QA_SUPABASE_PROJECT_REF !== qaProjectRef) {
    throw new Error('Refusing migration: QA mode or expected project reference is not configured.');
  }
  if (rawUrl.includes(productionProjectRef)) throw new Error('Refusing migration: production project reference detected.');

  const target = new URL(rawUrl);
  if (!['postgres:', 'postgresql:'].includes(target.protocol)
    || target.hostname !== qaPoolerHost
    || target.port !== '5432'
    || decodeURIComponent(target.username) !== `postgres.${qaProjectRef}`
    || target.pathname !== '/postgres'
    || target.searchParams.get('sslmode') !== 'require'
    || !target.password) {
    throw new Error('Refusing migration: QA database URI does not match the approved Session-pooler target.');
  }
  if (!fs.existsSync(certificatePath)) throw new Error('Refusing migration: QA root certificate is missing.');

  // sslmode in a node-postgres connection string would overwrite the explicit
  // CA settings. TLS is instead configured below with strict verification.
  const connectionUrl = new URL(target);
  connectionUrl.searchParams.delete('sslmode');
  return {
    connectionString: connectionUrl.toString(),
    ssl: {
      ca: fs.readFileSync(certificatePath, 'utf8'),
      rejectUnauthorized: true,
      servername: target.hostname,
    },
  };
}

function migrationFiles() {
  return fs.readdirSync(migrationDirectory)
    .filter((name) => name.endsWith('.sql'))
    .sort()
    .filter((name) => !excludedMigrations.has(name))
    .map((name) => ({
      name,
      // PostgreSQL does not accept a UTF-8 BOM before SQL. Preserve source
      // files but normalise that transport marker for execution/checksums.
      // Keep ledger hashes stable on Windows and Linux. Git may check these
      // migration files out as CRLF locally while the original QA rehearsal
      // recorded LF bytes; SQL semantics remain unchanged.
      sql: fs.readFileSync(path.join(migrationDirectory, name), 'utf8')
        .replace(/^\uFEFF/, '')
        .replace(/\r\n/g, '\n'),
    }));
}

function hasOuterTransaction(sql) {
  const firstStatement = sql
    .replace(/^\uFEFF/, '')
    .replace(/^(?:\s|--[^\n]*(?:\n|$))*/, '')
    .trimStart()
    .toLowerCase();
  return firstStatement.startsWith('begin;') || firstStatement.startsWith('begin transaction;');
}

async function ensureLedger(client) {
  await client.query(`
    create schema if not exists qa_verification;
    create table if not exists qa_verification.migration_rehearsal_ledger (
      filename text primary key,
      sha256 text not null,
      applied_at timestamptz not null default now()
    );
  `);
}

async function recordMigration(client, filename, sha256) {
  const inserted = await client.query(
    'insert into qa_verification.migration_rehearsal_ledger(filename, sha256) values ($1, $2) on conflict (filename) do nothing returning filename',
    [filename, sha256],
  );
  if (inserted.rowCount) return;

  const existing = await client.query(
    'select sha256 from qa_verification.migration_rehearsal_ledger where filename = $1',
    [filename],
  );
  if (existing.rows[0]?.sha256 !== sha256) {
    throw new Error(`Migration checksum changed after rehearsal: ${filename}`);
  }
}

async function main() {
  const apply = process.argv.includes('--apply');
  const files = migrationFiles();
  if (!apply) {
    console.log(`PLAN: ${files.length} QA migration files; excluded=${[...excludedMigrations].join(', ')}; use --apply to execute.`);
    return;
  }

  const client = new Client({
    ...validatedConnectionConfig(loadEnvironment()),
    connectionTimeoutMillis: 15000,
    query_timeout: 60000,
  });

  try {
    await client.connect();
    const identity = await client.query('select current_database() as database, current_user as db_user');
    if (identity.rows[0]?.database !== 'postgres' || identity.rows[0]?.db_user !== 'postgres') {
      throw new Error('Refusing migration: unexpected authenticated database identity.');
    }
    await ensureLedger(client);

    const applied = new Map((await client.query('select filename, sha256 from qa_verification.migration_rehearsal_ledger')).rows.map((row) => [row.filename, row.sha256]));
    let executed = 0;
    let skipped = 0;
    for (const migration of files) {
      const digest = crypto.createHash('sha256').update(migration.sql).digest('hex');
      if (applied.has(migration.name)) {
        if (applied.get(migration.name) !== digest) throw new Error(`Migration checksum changed after rehearsal: ${migration.name}`);
        skipped += 1;
        continue;
      }

      try {
        if (hasOuterTransaction(migration.sql)) {
          await client.query(migration.sql);
          await recordMigration(client, migration.name, digest);
        } else {
          await client.query('begin');
          await client.query(migration.sql);
          await recordMigration(client, migration.name, digest);
          await client.query('commit');
        }
      } catch (error) {
        try { await client.query('rollback'); } catch {}
        const code = error?.code ? ` (${error.code})` : '';
        throw new Error(`Migration failed at ${migration.name}${code}: ${error.message}`);
      }
      executed += 1;
      console.log(`APPLIED: ${migration.name}`);
    }
    console.log(`PASS: QA migration rehearsal complete; applied=${executed}; previously_verified=${skipped}; excluded=${excludedMigrations.size}.`);
  } finally {
    await client.end().catch(() => {});
  }
}

main().catch((error) => {
  console.error(`STOP: ${error.message}`);
  process.exitCode = 1;
});
