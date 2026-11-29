-- READ-ONLY production metadata inspection. Run only in Supabase SQL Editor.
-- No customer rows, application functions, or mutations are queried.
BEGIN TRANSACTION READ ONLY;
SET LOCAL statement_timeout = '15s';
SET LOCAL lock_timeout = '5s';

SELECT 'migration_ledger' AS section, table_schema, table_name
FROM information_schema.tables
WHERE table_schema IN ('supabase_migrations','public') AND table_name ILIKE '%migration%'
ORDER BY 2,3;

SELECT 'tables' AS section, table_schema, table_name
FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE' ORDER BY 2;

SELECT 'columns' AS section, table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns WHERE table_schema='public' ORDER BY table_name, ordinal_position;

SELECT 'constraints' AS section, conrelid::regclass::text AS table_name, conname, pg_get_constraintdef(oid) AS definition
FROM pg_constraint WHERE connamespace='public'::regnamespace ORDER BY 2,3;

SELECT 'indexes' AS section, tablename, indexname, indexdef FROM pg_indexes WHERE schemaname='public' ORDER BY 2,3;
SELECT 'rls_policies' AS section, tablename, policyname, cmd, roles, qual, with_check FROM pg_policies WHERE schemaname='public' ORDER BY 2,3;
SELECT 'functions' AS section, p.proname, pg_get_function_identity_arguments(p.oid) AS arguments, pg_get_function_result(p.oid) AS returns
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' ORDER BY 2,3;
SELECT 'grants' AS section, table_name, grantee, privilege_type FROM information_schema.role_table_grants WHERE table_schema='public' ORDER BY 2,3,4;
SELECT 'ai_launch_presence' AS section, v.name, to_regclass('public.'||v.name) IS NOT NULL AS present
FROM (VALUES ('ai_programme_profiles'),('ai_school_sessions'),('ai_class_schedule_configs'),('ai_schedule_feasibility_runs'),('ai_timetable_periods')) v(name);
ROLLBACK;
