# Final QA Report

| Gate | Result | Evidence |
|---|---|---|
| Legacy retirement boundary | PASS | `node scripts/test-ai-only.mjs` — 51 handler boundaries verified. |
| Draft registry/feasibility unit checks | PASS | `node scripts/test-ai-curriculum-foundations.mjs`. |
| AI Programme migration test | PASS | Retried with `node --max-old-space-size=6144`; disposable PGlite applied `20261108000100_ai_classes_launch_workflows.sql` and verified Class 1–2 rejection and school separation. |
| Scheduler migration / two-school isolation | PASS | `node --max-old-space-size=6144 scripts/test-ai-curriculum-scheduler-migration.mjs` applied the workflow migration then `20261127000100_ai_curriculum_scheduler_foundation.sql`; it verified own-school permissions, anonymous denial, cross-school denial and organisation-move protection. |
| Production build | PASS | `NODE_OPTIONS=--max-old-space-size=8192 npm run build` completed successfully outside the workspace sandbox. |
| Full type check | PASS | `node --max-old-space-size=6144 node_modules/typescript/bin/tsc --noEmit` completed without diagnostics. |
| Lint | PASS | `node --max-old-space-size=6144 node_modules/eslint/bin/eslint.js .` completed without errors. |
| Production build | PASS | `npm run build` with an 8 GB V8 heap completed. |
| Isolated Supabase Auth/PostgREST | BLOCKED | Docker Desktop, Supabase CLI and `psql` are absent from this machine. PGlite is a database/RLS substitute, not browser Auth/PostgREST. |
| Authenticated two-school browser/API tests | BLOCKED | Requires the local Supabase/Auth/PostgREST stack and synthetic JWTs. |
| Academic curriculum approval | BLOCKED | Draft registry requires review/sign-off. |

**Final result: NOT READY FOR DEPLOYMENT.**
