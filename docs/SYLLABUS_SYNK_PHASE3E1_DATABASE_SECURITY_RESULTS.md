# Phase 3E.1 database security results

## Result: blocked before database execution

No verified disposable database was available, so no migration, RLS policy, RPC, audit or persistent-resolver database test ran. This is not a passing database-security result.

| Test group | Expected | Actual | Evidence |
|---|---|---|---|
| Isolated database identity | local, disposable `syllabus_synk_phase3e1_test` | unavailable | Docker, `psql`, Supabase CLI unavailable; WSL status exited 50 |
| Governance migration | applies only to isolated DB | not run | no safe executor/connection |
| RLS: anonymous/cross-school/direct write | denied | not run | requires real PostgreSQL session/JWT claims |
| RPC authority/self-approval/lifecycle | denied where unauthorized | not run | proposed migration is incomplete and unapplied |
| Audit append-only/rollback | enforced | not run | audit table/RPCs not implemented in a DB |
| Adoption/capacity constraints | enforced | not run | requires applied constraints/RLS |
| Persistent resolver | queries real protected records and fails closed | not run | only repository contract/synthetic tests exist |

## Safe prerequisites

Install **one** approved local stack, then rerun this phase without linking to a remote project:

1. Docker Desktop with Linux containers, then install the Supabase CLI, or install a local PostgreSQL 15+ server and `psql`.
2. Confirm Docker reports a local engine and `supabase status` reports only local container endpoints, or confirm `psql` host is `localhost` and database is exactly `syllabus_synk_phase3e1_test`.
3. Create no database until its host, name, ownership and synthetic-only status are verified in the execution report.
4. Never supply production URL, service-role key, access token or linked-project reference. Use an untracked local `.env` file.
5. Apply governance SQL only after completing the missing RPC/RLS/audit migration, then run tests as ordinary authenticated synthetic roles—not the owner/service role.

The existing `supabase/config.toml` and migrations folder are not a local running database configuration by themselves.
