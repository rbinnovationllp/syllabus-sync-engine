# AI Classes release QA

## Product boundary

The launch product is Syllabus Synk AI Classes for Classes 3–12, India first and extensible to Asia. Regular-subject planning is not part of the launch product. This document records local verification only; no deployment, production-data change, payment transaction, or backup modification was performed.

The Class 3–8 CBSE foundation named in the PRD was independently checked against Circular Acad-15/2026 and the CBSE CT&AI resource page. The product does not publish a CBSE-approved or certified claim. The source registry must contain the source URL, version, territory, rights status, review owner and next review date before any board-aligned status is displayed.

## Commands and results

| Command                                                                                  | Result | Notes                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`                                                                          | PASS   | Final local production build completed after the Class 3–12 alignment.                                                                                                                                                                                                                                            |
| `node scripts/test-ask-synkai.mjs`                                                       | PASS   | 16 synthetic provider cases passed; no real provider call or credential used.                                                                                                                                                                                                                                     |
| `node scripts/test-pricing.mjs`                                                          | PASS   | 20 pricing and entitlement test groups passed.                                                                                                                                                                                                                                                                    |
| `node scripts/test-ai-only.mjs`                                                          | PASS   | Confirms 51 retired regular-planning handler boundaries, retired navigation/cron, AI-only setup and Ask Synk scope.                                                                                                                                                                                               |
| `node node_modules/typescript/bin/tsc --noEmit`                                          | FAIL   | Full check completes through the diagnostic runner with 626 errors. The generated Supabase TypeScript model is stale relative to migrations and causes many `never`/unknown-table errors; other errors include missing `/auth` search fields, a component setter mismatch, and unsupported `nitro` config typing. |
| `node node_modules/eslint/bin/eslint.js . --format=json --output-file=lint-release.json` | FAIL   | 7,173 findings in 135 files. The report is retained locally for classification.                                                                                                                                                                                                                                   |
| Local built-app smoke test                                                               | PASS   | `GET /` returned HTTP 200 and the Class 3–12 AI positioning; `GET /api/public/cron/notifications-tick` returned HTTP 410.                                                                                                                                                                                         |

## Current Class 3–12 controls

- Visible product copy, Ask Synk AI, metadata, pricing, the curriculum-source selector and retired-page message use Classes 3–12.
- Server-side annual-plan, lesson-plan and teacher-assignment inputs accept only Classes 3–12.
- A package containing Class 1 or Class 2 is hidden and cannot start a trial or checkout through the application. Historical records remain retained.
- The curriculum-source registry is shown in AI Classes. It distinguishes board-aligned and supplementary material, and does not claim approval where sources or review status are unavailable.

## Type-check classification

The full TypeScript check is the command shown above. The earlier appearance of a stall was a long semantic-analysis pass across 211 source files, not a bypassable script failure. The diagnostic pass completed and reported 626 errors.

- AI-only/Class 3–12 changes: no full-check error attributable to the new launch-grade validation or copy changes was observed in the completed diagnostics.
- Existing worktree files touched by the refocus: legacy handler files contain existing `any` types; their type errors chiefly arise from stale generated Supabase types for tables introduced by migrations, not from the retirement guard added at their entry points.
- Unrelated baseline: the bulk of diagnostics are stale generated database types and pre-existing route/component typing defects. Regenerating the Supabase model against an approved isolated database, then resolving the remaining application errors, is required before release.

## Lint classification

- AI-only/Class 3–12 changes: lint was run after formatting the new school setup and release-boundary code. The launch-grade helper and new public copy have no outstanding lint finding.
- Pre-existing issues in touched files: changed legacy route/function files still contain explicit `any` and formatting issues that predate their new guard statements. These need focused remediation before release, but formatting unrelated legacy files merely to reduce the count is not appropriate.
- Unrelated baseline: 7,173 findings span 135 files, mostly Prettier formatting plus existing `@typescript-eslint/no-explicit-any` violations. Examples with high counts include `src/lib/plans.ts`, `src/lib/school-storage.functions.ts`, `src/lib/storage-allocation.server.ts`, `src/lib/tester-access.functions.ts`, and unrelated CRM/payment code.

## Authenticated browser testing

Not run. The repository has no configured fictional accounts, local Supabase/Docker service, test seed script, or isolated test environment credentials. Production accounts and data were not used. Required coverage remains: administrator, coordinator/teacher and student (if the role is provisioned); sign-in/out; school programme setup; entitlement display without payment; English/Hindi selection; Ask Synk scope; role navigation; legacy-route retirement; and no regular-planning action reachable to a new school.

## PRD launch gaps

The source registry exists but requires completed reviewed source data. The following PRD-required modules are not demonstrated in the current local build and remain release blockers: AI programme setup fields for board/country/language/grade activation/readiness/consent; teacher lesson delivery and activity evidence; student portfolio and assessment; teacher training and completion records; tool safety/consent/incident workflows; leadership implementation reporting; and approved country/board packs.

## Recommendation

**NOT READY FOR DEPLOYMENT.** The build and targeted regression checks pass, but full type checking, scoped lint remediation, authenticated testing, source/curriculum assurance and the listed PRD launch modules must be completed first.

## 2026-11-08 local launch-workflow implementation

The following additive, forward-only local changes implement the PRD workflow surface. They have not been applied to any shared, staging, or production database.

- `supabase/migrations/20261108000100_ai_classes_launch_workflows.sql` adds programme profile, readiness, consent, tool-safety review, teacher training, delivery-evidence, portfolio and assessment records. Every grade column or grade collection is restricted to Classes 3–12.
- `src/routes/_authenticated/ai-programme.tsx` provides the normal authenticated entry point for programme setup, readiness/consent, training/safety, delivery evidence, portfolio/assessment and the school-scoped leadership counts.
- `src/lib/ai-programme.functions.ts` applies server-side authenticated-membership checks before every write. Client-supplied school IDs are not accepted as proof of access.
- `src/components/CurriculumSourceRegistry.tsx` now shows an explicit unconfigured status instead of hiding the registry. It continues to distinguish board-aligned material from supplementary content and makes no approval/certification claim.

### Current re-run results

| Command                                                                                          | Result                | Notes                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------ | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`                                                                                  | PASS                  | Final rerun after the programme UI and RLS work completed with `✓ built in 14.96s`; pre-existing TanStack `inputValidator()` deprecation notices remain.                                                                                                                          |
| `node scripts/test-ask-synkai.mjs`                                                               | PASS                  | 16 synthetic provider cases; no credential or real provider used.                                                                                                                                                                                                                 |
| `node scripts/test-pricing.mjs`                                                                  | PASS                  | 20 synthetic pricing, entitlement and payment-binding groups.                                                                                                                                                                                                                     |
| `node scripts/test-ai-only.mjs`                                                                  | PASS                  | 51 legacy regular-planning boundaries plus Classes 3–12 package checks.                                                                                                                                                                                                           |
| `node scripts/test-curriculum-registry.mjs`                                                      | PASS                  | Registry/review/rights/safe-link guards.                                                                                                                                                                                                                                          |
| `node scripts/test-ai-programme-migration.mjs`                                                   | PASS                  | Isolated PGlite migration test: Class 1–2 rejected; school isolation and administrator controls enforced.                                                                                                                                                                         |
| `node scripts/test-ai-classes-rls.mjs`                                                           | PASS                  | Isolated fictional two-school RLS test, including effective-policy inventory.                                                                                                                                                                                                     |
| `node node_modules/eslint/bin/eslint.js . --format=json --output-file=lint-release-current.json` | FAIL                  | 6,506 errors and 7 warnings in 133 files. The new release-scope files pass their focused lint checks. The remaining baseline consists primarily of pre-existing formatting and explicit-`any` findings; no repository-wide formatting or blanket suppression was applied.         |
| `node node_modules/typescript/bin/tsc --noEmit --pretty false`                                   | FAIL / non-completing | The process remained CPU-active for several minutes without emitting output and was stopped. The prior completed diagnostic run recorded 626 errors, dominated by stale generated Supabase types plus legacy route/configuration typing. This is a release blocker, not bypassed. |

## AI Classes RLS hardening

### Migration and inventory

`supabase/migrations/20261108000200_ai_classes_launch_rls_hardening.sql` is the forward migration prepared for an isolated Supabase database. It inventories and replaces the policy names created by the launch-workflow migration, plus the two legacy Premium teacher-assignment policies:

- Replaced: programme profile, readiness, consent, tool-safety, training, delivery-evidence, portfolio and assessment policies; `Org admins manage AI Education Premium teachers`; and `Teachers read own AI Education Premium assignments`.
- Retained: catalogue, subscription, entitlement, payment and generated-plan policies not replaced by the AI Classes launch scope. Their existing authorization must still be reviewed before release.
- Added database triggers protect all direct writes to Premium subscriptions, trials, assignments, entitlements and teaching plans from Class 1–2 grades. This complements—not replaces—the server-function validation.

### Permission matrix

| Resource                                         | School administrator / owner                  | Assigned teacher                                                  | Student                         | Other school / anonymous |
| ------------------------------------------------ | --------------------------------------------- | ----------------------------------------------------------------- | ------------------------------- | ------------------------ |
| Programme setup, readiness, consent, tool safety | Read/write/delete within own school           | Read only                                                         | No access                       | No access                |
| Teacher training                                 | Read/manage school records                    | Read/create/update own record only                                | No access                       | No access                |
| Teacher assignments                              | Read/manage own-school, verified members only | Read own assignment                                               | No access                       | No access                |
| Delivery evidence                                | Read/manage school records                    | Read/create/update own evidence for assigned, entitled Class 3–12 | No access                       | No access                |
| Portfolio and assessment                         | Read/manage school records                    | Read/create/update own records for assigned, entitled Class 3–12  | No direct access in this launch | No access                |
| Leadership reporting                             | Read school-scoped aggregate records          | No aggregate reporting beyond own records                         | No access                       | No access                |

The current PRD launch does not provision a student identity/guardian model, so students deliberately have no direct portfolio or assessment policy. The UI states this limitation instead of treating it as a completed student feature.

### Isolated test evidence

`scripts/test-ai-classes-rls.mjs` creates PGlite roles and three fictional users: an administrator and assigned teacher in School A, and a teacher in School B. It applies both AI Classes migrations, reads `pg_policies` to confirm replaced policies are absent and narrowed policies exist, and verifies:

- anonymous reads are denied;
- School B cannot read School A programme records or write School A portfolios;
- a School A teacher cannot alter programme setup or move their training row to School B;
- an assigned School A teacher can create Class 3 delivery evidence;
- cross-school delivery writes are denied; and
- a direct Class 2 assignment is rejected by the database trigger.

This is an isolated PostgreSQL-compatible migration test, not an effective-policy check against a Supabase Auth/PostgREST service. `supabase` CLI, Docker, an isolated Supabase project, fictional Auth users, and test-mode payment configuration are not available in this workspace. The required pending verification is to apply both migrations only to that isolated environment and repeat the matrix through signed-in Supabase/API requests, including an attempted organisation-ID change.

## 2026-11-08 isolated Supabase verification follow-up

### Environment result

The repository contains `supabase/config.toml` and the Supabase JavaScript client, but this machine has no `supabase`, `docker`, or `psql` executable and no Docker Compose configuration. The existing environment keys target a configured project and were not read, used, or contacted because this verification must stay isolated from production. Therefore a local Supabase stack with Auth and PostgREST could not be started.

To resume the real isolated-stack checks, install Docker Desktop and the Supabase CLI, then use a new local stack or an explicitly approved staging project with only fictional accounts:

```powershell
supabase start
supabase db reset
supabase status
```

After the local stack is running, create two synthetic organisations, an administrator and assigned teacher for School A, and an unassigned teacher for School B through local Auth. Apply the migrations in chronological order, obtain only local test session tokens, and repeat the requests documented in `scripts/test-ai-classes-rls.mjs` through PostgREST and authenticated browser sessions. No production URL, service-role key, account, payment key, or school data may be used.

### Fresh and upgrade migration checks

`node scripts/test-ai-classes-rls.mjs` is the reproducible isolated PostgreSQL-compatible check. It now covers both cases:

- **Fresh install:** creates only the minimal pre-change dependency schema, then applies `20261108000100_ai_classes_launch_workflows.sql` and `20261108000200_ai_classes_launch_rls_hardening.sql` in order.
- **Upgrade:** seeds a synthetic historical Class 2 assignment and the legacy teacher-assignment policies, then applies the hardening migration. The record remains retained, the old policy name is absent afterwards, and `premium_has_class` returns false for Class 2. A new Class 2 assignment is rejected by the trigger.

The same test queries `pg_policies` after migration, confirming the legacy delivery policy and legacy teacher-assignment read policy are removed and narrowed replacement policies are active. Its direct role-scoped checks verify anonymous denial; School B read/write denial; unassigned/foreign-teacher denial; rejection of a teacher attempting to move a training record; no state change after an attempted assignment organisation move; and allowed Class 3 delivery for an assigned teacher. The existing programme migration check also verifies the Class 3/12 boundary. The Class 12 direct-entitlement path still requires the local Supabase/Auth stack because the production entitlement RPC and its dependencies are not reproduced in PGlite.

### Storage scope

No AI Classes programme, delivery, portfolio, or assessment code currently writes to Supabase Storage or `storage.objects`; evidence is text metadata in the RLS-protected programme tables. `school_storage_objects` belongs to a separate existing storage workflow and is not a launch evidence object. If files become part of portfolio evidence, a separate storage bucket, object-key convention, and object-level RLS policy must be designed and verified before enabling uploads.

### Compiler and lint follow-up

The exact full compiler command was time-boxed locally:

```powershell
node node_modules/typescript/bin/tsc --noEmit --pretty false --extendedDiagnostics
```

It consumed approximately 1.54 GB of working memory and CPU for the 120-second time box, produced zero stdout/stderr diagnostics, and the controller ended the process. This is a compiler non-completion/environment-scale failure, not evidence of a clean type check. The separate per-file diagnostic runner remains the source of the prior 626 diagnostics; regenerating database types against the approved isolated schema remains required.

The current lint report groups the 6,506 errors and 7 warnings as follows: 5,950 Prettier findings, 551 `@typescript-eslint/no-explicit-any`, 7 React refresh findings, 2 React hook findings, and one each for irregular whitespace, unnecessary escape, and `prefer-const`. Focused lint for the launch workflow, RLS test, curriculum registry and programme server/UI files passes. No blanket suppression or unrelated repository formatting was applied.

## 2026-11-08 controlled verification continuation

### Gate results

| Gate                                          | Result                                                    | Evidence / exact action needed                                                                                                                                                                                             |
| --------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Isolated Supabase Auth and PostgREST          | BLOCKED                                                   | This Windows 10 machine has no Docker Desktop, Docker Engine, Supabase CLI, PostgreSQL client, or installed WSL distribution. Install the prerequisites below, then run the local-stack commands with fictional data only. |
| Clean isolated migration                      | PASS (PostgreSQL-compatible) / BLOCKED (Supabase service) | `node scripts/test-ai-classes-rls.mjs` applies both launch migrations to a clean PGlite fixture. Repeat against local Supabase/PostgREST after the stack is available.                                                     |
| Synthetic pre-upgrade migration               | PASS (PostgreSQL-compatible) / BLOCKED (Supabase service) | The same test seeds a historical Class 2 assignment and replaced policies; migration preserves the row, removes legacy policies, and makes `premium_has_class(...,'2',...)` false. Repeat through local Auth/PostgREST.    |
| Signed-in browser and direct PostgREST checks | BLOCKED                                                   | Requires local Auth accounts and local session tokens. Do not use configured production environment values.                                                                                                                |
| Staff-only consent, portfolio and assessment  | BLOCKED                                                   | The code and PGlite RLS test permit staff records, but browser/API proof needs the local stack. Student and guardian sign-in remains closed pending an approved identity and access model.                                 |
| Release-scope TypeScript                      | PASS                                                      | `node scripts/typecheck-release-scope.mjs` passes for the generated route tree, programme UI/functions, curriculum registry and Premium launch guards.                                                                     |
| Full TypeScript                               | FAIL                                                      | Controlled per-file diagnostic run completed with 626 diagnostics. Regenerate Supabase types from the isolated schema and remediate the legacy diagnostics before release.                                                 |
| Full repository lint                          | FAIL                                                      | 6,506 errors and 7 warnings remain; focused release files pass. Resolve release-critical changed files and establish an approved disposition for unrelated baseline failures.                                              |

### Exact Windows prerequisite and resume steps

The chosen local Supabase setup requires **Docker Desktop with the WSL 2 backend**. It does not require a separately installed PostgreSQL server, because the local Supabase stack supplies PostgreSQL, Auth and PostgREST containers. A Supabase CLI is also required to launch and reset that stack.

1. In firmware/UEFI, enable CPU virtualisation (Intel VT-x or AMD-V) if it is disabled.
2. Open **PowerShell as Administrator**, then run:

   ```powershell
   wsl --install -d Ubuntu
   ```

   Restart Windows when requested, then open Ubuntu once to finish its initial setup.

3. Install Docker Desktop for Windows from Docker's official installer and select **Use WSL 2 instead of Hyper-V** during setup. Start Docker Desktop and wait until its status is running.
4. Install the Supabase CLI using Scoop (the official Windows package route). In a normal PowerShell window, run:

   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   irm get.scoop.sh | iex
   scoop install supabase
   ```

   Then open a fresh PowerShell and confirm:

   ```powershell
   docker version
   supabase --version
   ```

5. Resume only from `C:\Users\HP\Syllabus-Synk` with no production environment file loaded:

   ```powershell
   supabase start
   supabase db reset
   supabase status
   ```

Then create fictional Auth users for School A administrator, School A assigned teacher and School B unassigned teacher; use their local session tokens for browser and PostgREST checks. The expected checks are anonymous denial, cross-school read/write denial, denied organisation moves with unchanged database rows, Class 3 and 12 success, and retained-but-inactive legacy Class 2 assignment.

### Controlled TypeScript diagnosis

There is no `typecheck` script or CI workflow in the repository. The intended full compiler command is therefore:

```powershell
node node_modules/typescript/bin/tsc --noEmit --pretty false
```

The direct command was time-boxed with `--extendedDiagnostics`: it used about 1.54 GB before the 120-second controller ended it, emitted no stdout or stderr, and did not establish a successful exit. A controlled replacement completed with a 3 GB Node heap budget:

```powershell
node --max-old-space-size=3072 scripts/diagnose-typecheck.mjs
```

It completed all 211 source files and finished with 626 diagnostics (failure exit by the script's diagnostic-count rule). The slowest observed semantic passes included `school-storage.functions.ts` (28.5 seconds), `academic-execution.functions.ts` (29.9 seconds), `pilot-benefits.functions.ts`, and `sidebar.tsx` (10.3 seconds); peak observed working set was about 2.45 GB. The dominant codes remain TS2322 (230), TS2339 (134), TS2345 (115), and TS2769 (110), largely due to stale generated Supabase types. New release-scope files have no entry in the completed diagnostic list.

The following focused corrections were made and validated: Node types were added to `tsconfig.json`; the Premium package query boundary now accepts `PromiseLike` PostgREST builders without recursive generic instantiation; and `scripts/typecheck-release-scope.mjs` provides a reproducible narrow check. `node scripts/typecheck-release-scope.mjs` passes.

### Lint comparison

The retained baseline report has 7,166 errors and 7 warnings in 135 files (7,173 total findings): 6,611 Prettier, 550 explicit-`any`, 7 React refresh, 2 React hooks, and one each for irregular whitespace, unnecessary escape and `prefer-const`. The current report has 6,506 errors and 7 warnings in 133 files (6,513 total): 5,950 Prettier, 551 explicit-`any`, with the same smaller rule categories. The net reduction is 660 errors, almost entirely pre-existing formatting. It is not a clean gate. The one explicit-`any` increase is in existing Premium/refocus code; no blanket disable or repository-wide formatting was applied.

## 2026-11-08 customer catalogue and subscription audit

### Classes 3–12 customer boundary

`supabase/migrations/20261108000300_retire_pre_class_3_ai_packages.sql` retires every AI package whose stored grade list contains Class 1 or 2 by setting only `active=false` and `featured=false`. It does not delete or edit historical package rows, subscription records, payments, entitlements, prices, billing intervals, Razorpay mappings or customer data.

`src/routes/_authenticated/ai-education-premium.tsx` now uses the Class 3–12 launch grade list for teacher assignment. Customer subscription and trial views mask any historical lower-grade package as **Historical AI Classes package (retired)** rather than repeating a Class 1–2 offer. The underlying stored receipt metadata remains intact for audit history. `packageAvailable`, checkout validation, the Class 3–12 database trigger and `premium_has_class` continue to block new or retained Class 1–2 access.

Checked customer-facing surfaces: public landing/sign-in copy, AI Classes pricing cards and selectors, programme setup grade selectors, teacher assignment selector, checkout entry point, trial display, subscription coverage view, receipt view, curriculum registry picker, dashboard copy and Ask Synk guidance. No customer-facing Class 1–2 offering remains in those surfaces. Historical SQL migrations, tests and internal skills still contain legacy references intentionally and are not public catalogue content.

`node scripts/test-ai-catalogue-retirement.mjs` passes. It applies the new catalogue migration to fictional Class 1–5, Class 1–12 USD, Class 3–5 and Class 11–12 rows; it proves lower-grade rows retain code/label/grades/prices while becoming inactive, and Class 3/12 packages remain eligible. `node scripts/test-ai-only.mjs` and the release-scope type check also pass.

`npm run build` passed after the final catalogue UI update (`✓ built in 21.10s`). The build retains existing `inputValidator()` deprecation notices but reported no build error.

### Current AI Classes offers from repository catalogue migrations

| Customer offer    | Grade coverage | Displayed monthly | Displayed annual | Actual billing interval                              | Access unlocked                                                                                               |
| ----------------- | -------------- | ----------------: | ---------------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| INR Classes 3–5   | 3–5            |            ₹3,000 |          ₹30,000 | One prepaid Razorpay order for one month or one year | Entitlements and teacher assignment for Classes 3–5; annual/weekly AI plans and saved plans for those classes |
| INR Classes 6–8   | 6–8            |            ₹4,000 |          ₹40,000 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 6–8                                                                             |
| INR Classes 9–10  | 9–10           |            ₹5,000 |          ₹50,000 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 9–10                                                                            |
| INR Classes 11–12 | 11–12          |            ₹6,000 |          ₹60,000 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 11–12                                                                           |
| USD Classes 3–5   | 3–5            |             US$35 |           US$350 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 3–5                                                                             |
| USD Classes 6–8   | 6–8            |             US$45 |           US$450 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 6–8                                                                             |
| USD Classes 9–10  | 9–10           |             US$55 |           US$550 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 9–10                                                                            |
| USD Classes 11–12 | 11–12          |             US$65 |           US$650 | One prepaid Razorpay order for one month or one year | Equivalent access for Classes 11–12                                                                           |

The monthly figure is an actual one-month prepaid charge, not a monthly equivalent of the annual price. The annual amount is ten times the displayed monthly amount, giving two months' value as the existing annual discount. INR catalogue prices are GST-inclusive; USD prices are not marked GST-inclusive.

### Retired packages requiring no relabel

The following underlying rows include Class 1 or 2 and are retired from sale: `classes_1_2`, `classes_1_5`, `classes_1_8`, `classes_1_10`, `classes_1_12` and their `_usd` variants. They cannot be renamed as Class 3 onward packages because the original grade arrays and past entitlements cover lower grades. The full-school Class 1–12 package is therefore not a valid Classes 3–12 replacement. A commercial decision is required for a new Class 3–12 full-school bundle, including price, annual price, currency coverage, entitlement scope and any Razorpay configuration. No such price or mapping was created.

### Subscription implementation and verification status

- **Implemented AI-specific subscription:** AI Classes uses `ai_education_premium_package_catalog`, `ai_education_premium_subscriptions`, payments, entitlements and teacher assignments. It is separate from the broader legacy `subscription_plan_catalog` and generic Syllabus Synk subscription records.
- **Who can buy:** only a verified school administrator/owner/super-admin can create a quote, confirm a payment or cancel. Assigned teachers get only their entitled grades; unassigned staff do not get planner/delivery access.
- **Checkout:** the AI flow snapshots a package into an immutable quote, creates a Razorpay **order** (not a recurring Razorpay subscription), verifies the checkout signature and provider payment/order amount, then creates active grade entitlements after capture.
- **Renewal and cancellation:** there is no automatic debit. A later monthly or annual quote begins after existing paid coverage ends. Cancellation marks the term cancelled while allowing access until `renews_at`; expiry removes entitlement access. A captured refund revokes the term.
- **Failure handling:** failed/unavailable order creation leaves a pending quote and releases the checkout lock; the customer can reset checkout. A dedicated Premium failed-payment state transition was not found, so provider failure/retry webhook behaviour is not fully demonstrated.
- **Trial:** a one-time organisation-level 72-hour trial RPC exists and is guarded by the same package validation. However, `PremiumPricing` currently does not render or invoke its `onStartTrial` prop, so there is no customer-visible trial activation control. This is a catalogue/UX mismatch and remains a release decision/blocker.
- **Razorpay configuration:** credentials are read server-side. `RAZORPAY_PLAN_MAP_JSON` is used by the separate generic Razorpay subscription flow, not the AI Premium direct-order flow. The actual provider account, INR/USD capability and mapping values were not inspected or tested because only isolated, fictional test credentials are allowed.

## Remaining release blockers

- Full TypeScript validation must complete and all launch-impacting errors must be fixed; generated Supabase types must be regenerated against the approved isolated schema.
- The 6,506 lint errors require focused remediation for changed/release-critical files; unrelated legacy issues must be individually accepted or remediated before the gate can be cleared.
- No isolated Supabase Auth/PostgREST environment or fictional administrator/teacher/student accounts are available, so browser sign-in, role navigation, language switching, test-mode checkout and API-level RLS verification remain pending.
- The migration has not been applied to an isolated Supabase project, and no reviewed source editions or approved country/board packs have been loaded.
- A commercial owner must decide whether to introduce a dedicated Classes 3–12 full-school package and whether the existing server-only trial should be surfaced to customers. Student and guardian access remains closed pending an approved identity and access model.

## Recommendation

**NOT READY FOR DEPLOYMENT.** Local build and synthetic launch/RLS tests pass, but the unresolved full type check, broad lint baseline, missing isolated authenticated Supabase/browser verification, student identity decision and source-review data prevent a release decision.

## 2026-11-08 Classes 3–12 curriculum cleanup

- Removed the standalone `classes-1-2.md` teaching reference and changed the server-only teaching-planner loader to reject grades below 3 before it selects a curriculum band.
- Updated the independent teaching skill and the canonical and runtime copies of the curriculum skill to start at Classes 3–12. Their competency maps no longer contain Class 1 or 2 teaching outcomes; the Class 3 low-resource evaluation replaces the retired Class 1 scenario.
- Retained direct Class 1–2 request checks as negative tests. Retained applied migration history and its legacy package identifiers because an applied remote migration cannot safely be rewritten locally.
- `node scripts/test-pricing.mjs`, `node scripts/test-ai-only.mjs`, and `node scripts/typecheck-release-scope.mjs` pass after the cleanup. The test suite verifies Classes 3–12 planner assets and that grades 1 and 2 cannot load a teaching band.
- Fresh Supabase Auth/PostgREST installation and signed-in two-school tests remain blocked until Docker Desktop, the Supabase CLI, and fictional local Auth accounts are available. The linked remote database was not inspected or changed.

The release remains **NOT READY FOR DEPLOYMENT**. Full TypeScript, full lint, isolated browser/Auth verification, and the broader obsolete-module dependency audit remain open.

## 2026-11-08 approved AI Classes pricing implementation

### Implemented new-sale catalogue

The forward migration `supabase/migrations/20261108000400_ai_classes_3_to_12_pricing.sql` changes only the active catalogue used when a new quote is created. It does not update historical subscriptions, payments, receipt metadata, entitlements, or paid-term dates.

| Customer offer | Coverage | Monthly prepaid INR | Annual prepaid INR | Availability |
| --- | --- | ---: | ---: | --- |
| Classes 3–5 | 3, 4, 5 | ₹2,500 | ₹25,000 | INR; monthly or annual |
| Classes 6–8 | 6, 7, 8 | ₹3,000 | ₹30,000 | INR; monthly or annual |
| Classes 9–10 | 9, 10 | ₹3,000 | ₹30,000 | INR; monthly or annual |
| Classes 11–12 | 11, 12 | ₹3,000 | ₹30,000 | INR; monthly or annual |
| Complete School AI Classes · Classes 3–12 (`classes_3_12_school`) | 3 through 12 | Not offered | ₹85,000 | INR; annual only; featured |

The `available_billing_intervals` catalogue field is authoritative for the UI and server-side quote RPC. The annual-only bundle has a stored monthly value of zero solely because the pre-existing catalogue column is non-null; it is never displayed or quotable. The direct quote and hidden trial RPC both reject a monthly bundle request. The package code is fixed to INR, and no USD bundle catalogue row exists. Existing USD band prices remain unchanged.

Class 1–2 and mixed historical offers remain inactive. They cannot be sold or renewed. Historic paid terms remain intact; any retained historic entitlement is still bounded by its original stored grades and the Classes 3–12 server/database checks. Customer-facing historic labels remain **Historical AI Classes package (retired)** while underlying receipt metadata stays unchanged.

### Local validation

Commands run against local PGlite fixtures and the local build only:

```powershell
node scripts/test-pricing.mjs
node scripts/test-ai-only.mjs
node scripts/test-ai-catalogue-retirement.mjs
node scripts/typecheck-release-scope.mjs
npm run build
```

Results:

- `test-pricing.mjs`: PASS, 21 groups. Applies the historic billing migrations plus both Class 3–12 catalogue migrations. Verifies all new INR prices, invoice/quote snapshots, legacy-package rejection, rejection of a monthly bundle request, annual INR bundle quote, and ten Class 3–12 entitlements after synthetic settlement.
- `test-ai-only.mjs`: PASS. Confirms Classes 3 and 12 are valid launch grades, while Classes 1 and 2 are rejected by the application guard.
- `test-ai-catalogue-retirement.mjs`: PASS. Confirms historical lower-grade catalogue rows are retained but unavailable for sale.
- Release-scope TypeScript check: PASS (six launch entry files).
- Production build: PASS. Existing framework deprecation and chunk-size warnings remain; no pricing build error occurred.

No local Supabase Auth/PostgREST stack or test-mode Razorpay account is available, so signed-in browser checkout, real session API calls, and test-mode payment-provider verification remain BLOCKED. The pricing migration was not applied to any database outside the PGlite fixture. The full TypeScript and repository lint gates remain failed as recorded above. Release status remains **NOT READY FOR DEPLOYMENT**.

## 2026-11-09 AI Classes-only route and skill cleanup

- Removed 14 authenticated retirement-placeholder routes: Academic Execution, Assignments, curriculum proposal/rescheduling/results, and eight obsolete V2 leadership/workspace routes. These routes were already detached from navigation and rendered only `RetiredPlanningPage`; they were not used by retained AI Classes workflows.
- Retained the live AI Classes entry points: sign-in, school onboarding, governance and staff roles, `ai-programme`, `ai-education-premium`, school seats, pricing, billing/receipt flows, curriculum-source registry, and tenant isolation controls. The former curriculum-mapping route is still a retirement placeholder but contains unreachable legacy implementation code; its full removal remains a separately tracked dependency-cleanup task.
- Renamed the active competency map in the canonical skill, runtime skill, and classroom-delivery skill to `classes-3-to-12-competencies.md`. The manifest, loader allow-list and canonical/runtime integrity hash now use the new path. The curriculum loader rejects grades below 3.
- Updated educational guidance and regression checks to use the 3–12 range; direct Class 1 and 2 requests remain negative tests only.

Commands and results:

```powershell
node scripts/test-skill-routing.mjs
node scripts/test-two-skill-composition.mjs
node scripts/test-pricing.mjs
node scripts/test-ai-only.mjs
```

- Skill routing: PASS — 20 Classes 3–12 lesson/annual loads, deterministic hashes, and below-minimum denials.
- Canonical/runtime curriculum-skill integrity: PASS.
- Pricing: PASS — synthetic catalogue, entitlement and controlled provider-error scenarios completed. The provider `429` log is an intentional simulated failure-path assertion; no remote provider was contacted.
- AI-only route/handler regression: PASS — 51 retained handler boundaries, school setup, navigation and AI-only knowledge checks.
- The local build started after the removal batch but did not return a final result in that invocation; it must be rerun before this batch can be marked build-verified.

Fresh Supabase Auth/PostgREST checks remain BLOCKED by the documented local Docker Desktop/WSL/Supabase CLI prerequisite. Full TypeScript and full lint remain open release gates. **NOT READY FOR DEPLOYMENT.**
