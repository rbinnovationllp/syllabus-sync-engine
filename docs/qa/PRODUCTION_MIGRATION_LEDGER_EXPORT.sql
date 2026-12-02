-- Migration-ledger query generator — run only after the schema metadata export.
-- Metadata only. It never reads migration SQL/statements or application data.
-- Export the single JSON result cell, then run the returned approved_query text
-- as a second read-only SQL Editor query to export applied versions/names/checksums.
BEGIN TRANSACTION READ ONLY;
SET LOCAL statement_timeout = '15s';
SET LOCAL lock_timeout = '5s';

WITH ledger_candidates AS (
  SELECT n.nspname AS schema_name, c.relname AS table_name,
         array_agg(a.attname ORDER BY a.attnum) FILTER (WHERE a.attnum > 0 AND NOT a.attisdropped) AS columns
  FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
  LEFT JOIN pg_attribute a ON a.attrelid=c.oid
  WHERE c.relkind IN ('r','p')
    AND n.nspname IN ('supabase_migrations','public','qa_verification')
    AND (c.relname ILIKE '%migration%' OR c.relname ILIKE '%schema_version%')
  GROUP BY n.nspname,c.relname
), selected AS (
  SELECT *,
    CASE WHEN 'version'=ANY(columns) THEN 'version'
         WHEN 'filename'=ANY(columns) THEN 'filename'
         WHEN 'migration_version'=ANY(columns) THEN 'migration_version' END AS version_column,
    CASE WHEN 'name'=ANY(columns) THEN 'name'
         WHEN 'filename'=ANY(columns) THEN 'filename' END AS name_column,
    CASE WHEN 'checksum'=ANY(columns) THEN 'checksum'
         WHEN 'sha256'=ANY(columns) THEN 'sha256'
         WHEN 'hash'=ANY(columns) THEN 'hash' END AS checksum_column
  FROM ledger_candidates
), chosen AS (
  SELECT * FROM selected WHERE version_column IS NOT NULL ORDER BY
    CASE WHEN schema_name='supabase_migrations' THEN 0 WHEN schema_name='public' THEN 1 ELSE 2 END,
    table_name LIMIT 1
)
SELECT jsonb_build_object(
  'export_kind','migration_ledger_query_generator',
  'candidates',(SELECT coalesce(jsonb_agg(jsonb_build_object('schema',schema_name,'table',table_name,'columns',columns) ORDER BY schema_name,table_name),'[]'::jsonb) FROM ledger_candidates),
  'selected_ledger',(SELECT coalesce(jsonb_build_object('schema',schema_name,'table',table_name,'version_column',version_column,'name_column',name_column,'checksum_column',checksum_column),'null'::jsonb) FROM chosen),
  'approved_query',(SELECT CASE WHEN version_column IS NULL THEN NULL ELSE format(
    'BEGIN TRANSACTION READ ONLY; SET LOCAL statement_timeout=''15s''; SET LOCAL lock_timeout=''5s''; SELECT jsonb_agg(jsonb_build_object(''version'', %1$I, ''name'', %2$s, ''checksum'', %3$s) ORDER BY %1$I) AS production_migration_ledger FROM %4$I.%5$I; ROLLBACK;',
    version_column,
    CASE WHEN name_column IS NULL THEN 'NULL' ELSE quote_ident(name_column) END,
    CASE WHEN checksum_column IS NULL THEN 'NULL' ELSE quote_ident(checksum_column) END,
    schema_name, table_name
  ) END FROM chosen),
  'historical_migrations_to_compare',jsonb_build_array('20260626000100_v2_phase1_foundation.sql','20260626000300_crm_expansion.sql')
) AS production_migration_ledger_export;
ROLLBACK;
