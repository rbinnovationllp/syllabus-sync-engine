# Production metadata export — owner steps

These steps are **read-only**. They do not change the production database, application, users, subscriptions or payments.

1. Sign in to the Supabase Dashboard and select the production project. Confirm its reference is `cpldkanbxcyzcedzvaoa`, not QA project `fkkbsehmjemlgjiayxny`.
2. Open **SQL Editor** in the left navigation and choose **New query**.
3. Open [PRODUCTION_SCHEMA_METADATA_EXPORT.sql](PRODUCTION_SCHEMA_METADATA_EXPORT.sql) locally, copy all of it, paste it into the SQL Editor, then select **Run**.
4. The result is one cell named `production_schema_metadata`. Use the result menu to download/export JSON, or copy that one JSON value to a local file named `production-schema-metadata.json`.
5. Create another **New query**. Copy/paste/run [PRODUCTION_MIGRATION_LEDGER_EXPORT.sql](PRODUCTION_MIGRATION_LEDGER_EXPORT.sql). Export its one JSON result as `production-ledger-query.json`.
6. In `production-ledger-query.json`, copy the full text inside `approved_query`. Create a third **New query**, paste that generated text exactly, and select **Run**. It starts a read-only transaction and ends with `ROLLBACK`.
7. Export the one result cell named `production_migration_ledger` as `production-migration-ledger.json`.
8. Share only those three JSON files for comparison. Do **not** share database passwords, connection strings, API keys, service-role keys, raw migration SQL, customer exports or screenshots containing credentials.

## What the scripts return

- Schema/table/column/constraint/index metadata.
- RLS enabled/forced status and policies.
- Grants, function names/signatures, `SECURITY DEFINER`, configured `search_path`, triggers, views, sequences and custom types.
- Migration-ledger table shape, then only migration version/name/checksum fields where they exist.

They do not select customer records, Auth users, payments, subscription rows, function bodies, environment settings or migration statement text. Both scripts set a 15-second statement timeout, 5-second lock timeout, begin `READ ONLY`, and end with `ROLLBACK`.
