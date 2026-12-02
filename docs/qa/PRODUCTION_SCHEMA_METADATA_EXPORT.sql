-- Production schema metadata export — no application data or function bodies.
-- Run in Supabase SQL Editor. Export the single JSON result cell.
BEGIN TRANSACTION READ ONLY;
SET LOCAL statement_timeout = '15s';
SET LOCAL lock_timeout = '5s';

WITH relevant_schemas AS (
  SELECT unnest(ARRAY['public','auth','storage','supabase_migrations','qa_verification']) AS schema_name
),
relations AS (
  SELECT n.nspname AS schema_name, c.relname AS relation_name, c.oid, c.relkind,
         c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced
  FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
  JOIN relevant_schemas rs ON rs.schema_name = n.nspname
  WHERE c.relkind IN ('r','p','v','m','S')
),
ledger_candidates AS (
  SELECT r.schema_name, r.relation_name, r.oid,
         array_agg(a.attname ORDER BY a.attnum) FILTER (WHERE a.attnum > 0 AND NOT a.attisdropped) AS columns
  FROM relations r LEFT JOIN pg_attribute a ON a.attrelid = r.oid
  WHERE r.relkind IN ('r','p')
    AND (r.relation_name ILIKE '%migration%' OR r.relation_name ILIKE '%schema_version%')
  GROUP BY r.schema_name, r.relation_name, r.oid
)
SELECT jsonb_build_object(
  'export_kind', 'production_schema_metadata',
  'tables', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',schema_name,'table',relation_name,'rls_enabled',rls_enabled,'rls_forced',rls_forced) ORDER BY schema_name,relation_name),'[]'::jsonb) FROM relations WHERE relkind IN ('r','p')),
  'columns', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',c.table_schema,'table',c.table_name,'column',c.column_name,'type',c.data_type,'udt',c.udt_schema||'.'||c.udt_name,'nullable',c.is_nullable,'default_present',c.column_default IS NOT NULL) ORDER BY c.table_schema,c.table_name,c.ordinal_position),'[]'::jsonb) FROM information_schema.columns c JOIN relevant_schemas rs ON rs.schema_name=c.table_schema),
  'constraints', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',n.nspname,'table',c.relname,'name',con.conname,'type',con.contype,'definition',pg_get_constraintdef(con.oid)) ORDER BY n.nspname,c.relname,con.conname),'[]'::jsonb) FROM pg_constraint con JOIN pg_class c ON c.oid=con.conrelid JOIN pg_namespace n ON n.oid=c.relnamespace JOIN relevant_schemas rs ON rs.schema_name=n.nspname),
  'indexes', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',schemaname,'table',tablename,'name',indexname,'definition',indexdef) ORDER BY schemaname,tablename,indexname),'[]'::jsonb) FROM pg_indexes i JOIN relevant_schemas rs ON rs.schema_name=i.schemaname),
  'rls_policies', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',schemaname,'table',tablename,'name',policyname,'command',cmd,'roles',roles,'permissive',permissive) ORDER BY schemaname,tablename,policyname),'[]'::jsonb) FROM pg_policies p JOIN relevant_schemas rs ON rs.schema_name=p.schemaname),
  'table_grants', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',table_schema,'table',table_name,'grantee',grantee,'privilege',privilege_type) ORDER BY table_schema,table_name,grantee,privilege_type),'[]'::jsonb) FROM information_schema.role_table_grants g JOIN relevant_schemas rs ON rs.schema_name=g.table_schema),
  'functions', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',n.nspname,'name',p.proname,'arguments',pg_get_function_identity_arguments(p.oid),'result_type',pg_get_function_result(p.oid),'security_definer',p.prosecdef,'search_path',coalesce((SELECT string_agg(setting,',') FROM unnest(coalesce(p.proconfig,ARRAY[]::text[])) setting WHERE setting LIKE 'search_path=%'),''),'execute_grants',coalesce((SELECT jsonb_agg(jsonb_build_object('grantee',rp.grantee,'privilege',rp.privilege_type) ORDER BY rp.grantee) FROM information_schema.routine_privileges rp WHERE rp.specific_schema=n.nspname AND rp.routine_name=p.proname),'[]'::jsonb)) ORDER BY n.nspname,p.proname,pg_get_function_identity_arguments(p.oid)),'[]'::jsonb) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace JOIN relevant_schemas rs ON rs.schema_name=n.nspname),
  'triggers', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',trigger_schema,'table',event_object_table,'name',trigger_name,'timing',action_timing,'event',event_manipulation,'orientation',action_orientation) ORDER BY trigger_schema,event_object_table,trigger_name),'[]'::jsonb) FROM information_schema.triggers t JOIN relevant_schemas rs ON rs.schema_name=t.trigger_schema),
  'views', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',table_schema,'view',table_name,'updatable',is_updatable) ORDER BY table_schema,table_name),'[]'::jsonb) FROM information_schema.views v JOIN relevant_schemas rs ON rs.schema_name=v.table_schema),
  'sequences', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',sequence_schema,'sequence',sequence_name,'type',data_type,'start',start_value,'increment',increment) ORDER BY sequence_schema,sequence_name),'[]'::jsonb) FROM information_schema.sequences s JOIN relevant_schemas rs ON rs.schema_name=s.sequence_schema),
  'custom_types', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',n.nspname,'name',t.typname,'kind',t.typtype) ORDER BY n.nspname,t.typname),'[]'::jsonb) FROM pg_type t JOIN pg_namespace n ON n.oid=t.typnamespace JOIN relevant_schemas rs ON rs.schema_name=n.nspname WHERE t.typtype IN ('e','d','c')),
  'migration_ledger_candidates', (SELECT coalesce(jsonb_agg(jsonb_build_object('schema',schema_name,'table',relation_name,'columns',columns) ORDER BY schema_name,relation_name),'[]'::jsonb) FROM ledger_candidates),
  'release_critical_inventory', (SELECT jsonb_build_object('public_tables',coalesce((SELECT jsonb_agg(relation_name ORDER BY relation_name) FROM relations WHERE schema_name='public' AND relkind IN ('r','p')),'[]'::jsonb),'public_functions',coalesce((SELECT jsonb_agg(p.proname ORDER BY p.proname) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public'),'[]'::jsonb)))
) AS production_schema_metadata;
ROLLBACK;
