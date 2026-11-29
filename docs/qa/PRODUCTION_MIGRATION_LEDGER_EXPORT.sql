-- First run PRODUCTION_SCHEMA_METADATA_EXPORT.sql. This template is valid
-- only after confirming a ledger with columns version, name and checksum.
BEGIN TRANSACTION READ ONLY;
SET LOCAL statement_timeout='15s'; SET LOCAL lock_timeout='5s';
-- After inspecting Part 1, replace the identifiers and choose only columns
-- that exist. Example for a standard ledger: version, name, checksum.
SELECT jsonb_agg(jsonb_build_object('version', version, 'name', name, 'checksum', checksum) ORDER BY version)
  AS production_migration_ledger
FROM <LEDGER_SCHEMA>.<LEDGER_TABLE>;
-- Identify the corrected local historical migrations in the exported rows:
-- 20260626000100_v2_phase1_foundation.sql
-- 20260626000300_crm_expansion.sql
ROLLBACK;
