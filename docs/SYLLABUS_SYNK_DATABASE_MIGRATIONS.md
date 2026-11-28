# Database Migration Status

| Migration | Purpose | Remote status |
|---|---|---|
| `20261108000100_ai_classes_launch_workflows.sql` | AI programme, evidence, portfolios, assessments and RLS | Existing repository migration; passed in disposable PGlite only. |
| `20261127000100_ai_curriculum_scheduler_foundation.sql` | Additive draft curriculum/session/schedule/feasibility tables and RLS | Created locally; passed in disposable PGlite; **not applied** to any remote project. |

Use only a fresh isolated Supabase database to test the new migration. Required tests: anonymous denial; two-school cross-read/write denial; organisation-move denial; admin writes; teacher read permissions; Grade 1–2 direct-request rejection. Do not rewrite applied migration history and do not apply to a linked remote project without explicit approval.

## Local disposable-database evidence — 28 November 2026

The PGlite WASM allocation failure was resolved by starting Node with `--max-old-space-size=6144` and running tests separately rather than in a combined process. No migration was applied outside the disposable test database.

| Order | Migration | Result |
| --- | --- | --- |
| 1 | `20261108000100_ai_classes_launch_workflows.sql` | PASS — Class 1–2 profile rejection, membership separation and admin restrictions tested. |
| 2 | `20261127000100_ai_curriculum_scheduler_foundation.sql` | PASS — two synthetic schools tested sessions, schedule configurations and feasibility runs; anonymous, cross-school and organisation-move attempts were denied/no-op as appropriate under PostgreSQL RLS. |

PGlite does not replace a local Supabase Auth/PostgREST environment. Full browser/API validation with real synthetic session tokens remains pending Docker Desktop, the Supabase CLI and a local stack.
