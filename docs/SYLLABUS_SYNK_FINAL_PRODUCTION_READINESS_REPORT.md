# Syllabus Synk Final Production Readiness Report

**Audit date:** 28 November 2026  
**Scope:** Local repository `C:\Users\HP\Syllabus-Synk`, read-only VPS/HTTP/Supabase table-existence inspection, and owner-operated authenticated Ask Synk smoke testing.  
**Decision:** **NO-GO — NOT READY FOR DEPLOYMENT**

## 1 December 2026 — isolated QA payment update

The isolated QA environment now has evidence of one genuine Razorpay **Test Mode** Classes 3–5 monthly payment: ₹2,500 INR paid/captured, correct 18% GST split, a matching local order/payment, and active entitlement only for Classes 3–5 through 1 January 2027. The owner verified the corresponding browser receipt, including the Test Mode disclaimer and separate no-access abandoned-payment display. This evidence does not involve production, live payments or the private payment-disabled demonstration.

The QA receipt can now offer a branded downloadable PDF acknowledgement. It does not claim to be a commercial GST invoice and intentionally omits all unverified tax data. A commercial invoice facility is blocked until RBIL and its CA supply/approve the legal name, registered address, GSTIN, SAC treatment, invoice sequence and correction/refund rules. Provider-originated webhook delivery must still be confirmed in the Razorpay Dashboard, and further hosted Test Mode lifecycle payments require explicit owner approval.

The production recommendation remains **NO-GO**: dependency security migration, production schema/ledger comparison, academic approval and required final browser/security gates remain unresolved.

### Receipt-output correction — 1 December 2026

The isolated QA receipt flow now separates a one-page downloadable payment acknowledgement from a receipt-only print document. The prior full-page print result is not a product invoice and has been corrected locally. Structural QA validation confirmed one A4 PDF page for the captured ₹2,500 Test Mode fixture; final browser click-through remains pending. This is not a production commercial-invoice facility and does not alter the NO-GO decision.

### Current independent readiness evidence

The isolated dependency-migration worktree now builds and type-checks with the supported server-function API migration, but its production audit retains 7 advisories, including 2 high severity findings. It is therefore not merged or deployable. Production migration compatibility remains blocked pending the owner-run read-only schema and ledger exports already prepared in `docs/qa`. The AI curriculum source registry remains draft and requires academic approval; no official board alignment is claimed.

## Executive summary

The local application is substantially refocused on teacher-led AI education for Classes 3–12. The homepage, metadata, AI Classes catalogue, e-book catalogue, programme workspace, scheduler foundation, role boundaries and Ask Synk AI are aligned with that objective in the local codebase. The recent Super Admin dead-end was rectified locally: a platform super administrator without a school membership is now recognised as a valid state rather than treated as a failed query.

The production host is verified: it runs stale commit `74fd8cd…` from 14 October 2026 while the local committed baseline is `e51e483…`; the local Super Admin/CRM rectifications remain uncommitted. Anthropic recovery is closed and verified. The application is nevertheless not ready to deploy because mandatory AI programme and scheduler tables are absent in production, migration/RLS ledger evidence and isolated authenticated browser/API testing are incomplete, academic approval remains pending, and several workflows need staging verification. No deployment, database migration, payment, backup creation, Nginx change or Git push was performed in this audit.

## Completed rectifications

| Item | Result | Evidence |
| --- | --- | --- |
| Super Admin without school dead end | PASS locally | `src/lib/ai-education-premium-access.ts` differentiates global super admin, school member and no-school user. |
| Premium route access rendering | PASS locally | `src/routes/_authenticated/ai-education-premium.tsx` provides platform controls to an eligible super admin and School setup to a non-member. |
| Retry semantics | PASS locally | Retry is retained for actual failed requests; missing membership is now an explicit state, not an error. |
| CRM outgoing brand prompt | PASS locally | `src/lib/crm.functions.ts` now uses Syllabus Synk AI Classes wording. |
| AI scheduler save/reopen/regenerate foundation | PASS locally | `ai_timetable_periods` and atomic `save_ai_timetable` migration; previous timetable survives a rejected save in PGlite tests. |
| Classes 3–12 boundary | PASS locally | Registry, catalogue, validators and targeted tests enforce Grades 3–12. |

## Role-wise browser and access verification

| Scenario | Result | Evidence / limitation |
| --- | --- | --- |
| Platform Super Admin without school membership | PASS — unit/integration isolation | Synthetic access resolver returns `platform_super_admin`; page supplies Admin and Company CRM controls without school-scoped subscriptions. |
| School Admin with membership | PASS — unit/integration isolation | Synthetic resolver returns `school_member` with management authority. Existing premium pricing tests cover school-scoped subscription/assignment actions. |
| Newly registered user without membership | PASS — unit/integration isolation | Synthetic resolver returns `no_school`; page offers `/onboarding`. |
| Teacher with appropriate membership/assignment | PASS — database isolation; NOT TESTED in browser | Existing pricing test covers teacher assignment and cross-school denial. Local Auth/PostgREST browser session unavailable. |
| Unauthorised administrative access | PASS — database isolation; NOT TESTED in browser | PGlite tests cover anonymous, cross-school, teacher-write and organisation-move denial. |
| Live signed-in Try again, pricing disclosure and top navigation | BLOCKED | Automation could not bind the signed-in Syllabus Synk tab. No live control result is inferred. |
| Browser console and failed network requests | BLOCKED | Requires an accessible signed-in test browser with DevTools/network instrumentation or local Supabase stack. |

## AI-only feature inventory and PRD comparison

| PRD requirement | Status | Evidence / gap |
| --- | --- | --- |
| AI-only public positioning, Classes 3–12 | PASS locally | `src/routes/index.tsx`, `src/routes/__root.tsx`. |
| Ten Class 3–12 e-book entries | PASS locally | `src/lib/ai-ebook-catalogue.ts`; all unconfirmed purchase links intentionally render coming-soon states. |
| Do not present unpublished e-books as purchasable | PASS locally | No Kindle/RBIL URLs are present, so no purchase button is enabled. |
| Country/board/language and programme setup | PASS locally | `ai-programme` workflow. Browser test remains blocked. |
| Curriculum registry and draft status | PASS locally | `src/lib/ai-curriculum-registry.ts`; marked pending academic approval. |
| April–March feasibility, saved timetable and shortfall | PASS locally | Scheduler implementation and PGlite atomic-save test. Live/real-auth test remains blocked. |
| Teacher preparation, evidence, portfolio, assessment/reporting | PASS locally | `ai-programme` route/functions; Auth browser test remains blocked. |
| School isolation / RLS | PASS in disposable PGlite; BLOCKED in Supabase Auth/PostgREST | Two-school tests pass, but real JWT/PostgREST test is outstanding. |
| Ask Synk AI AI-education-only scope | PASS local code review | `src/lib/ai-help.functions.ts`; no regular-subject planning requested. Provider availability/billing needs staging test. |
| Payments, receipts, subscriptions | PASS code/test suite; BLOCKED test-mode end-to-end | `scripts/test-pricing.mjs` passed 21 groups. No live or payment action was taken. |
| Legacy regular-planning access | PASS locally | `scripts/test-ai-only.mjs` verifies 51 guarded legacy handlers. |
| International adaptation | PARTIAL | Country/board/language fields and international positioning exist. Formal market-specific legal/curriculum review is still needed. |

## Remaining discrepancies

1. Historical/guarded implementation and migration files retain regular-planning or CurriculumOS strings. Their public handlers are blocked and they must remain while historical data/migration compatibility is required. They are not evidence of active functionality.
2. `src/lib/upi.ts` contains placeholder manual-UPI values, but `UpiPaymentPanel` has no active caller. It must remain inactive until correct commercial settings and a reviewed payment workflow are approved; do not enable it with placeholders.
3. Existing historical documentation includes old Classes 1–12 references. These are audit/migration records and should not be used as current public product content.
4. Current PRD is labelled a draft implementation baseline pending product and academic approval. Approval is a release blocker, not a code-only issue.

## Production version comparison

| Check | Result | Evidence |
| --- | --- | --- |
| Local branch | PASS | `main` |
| Local revision | PASS | `e51e483634a702445801f19842e1ecd473933ed6` |
| Public web server | PASS | `Server: nginx/1.24.0 (Ubuntu)` from read-only HTTPS response. |
| Production repository | PASS | `https://github.com/rbinnovationllp/syllabus-sync-engine.git`, the same `origin` configured locally. |
| Deployed commit | PASS | `74fd8cd7896a08aef47b93607ddde79ffd526779`, on `main`; committed 14 October 2026. |
| PM2 application / CWD / script | PASS | `syllabus-synk` is online (14-day uptime) and runs `/var/www/syllabus-sync/hostinger-server.mjs` with CWD `/var/www/syllabus-sync`. |
| Nginx upstream / production build directory | PASS | `/etc/nginx/sites-enabled/syllabus-synk` proxies both domains to `127.0.0.1:3100`; the entrypoint serves `/var/www/syllabus-sync/dist/client` and imports `/var/www/syllabus-sync/dist/server/server.js`. |
| Served build age | FAIL | The server build process and `dist/server/server.js` were created 14 October 2026. |
| Live UI matches local `e51e483` | FAIL — stale deployment verified | The production checkout does not contain object `e51e483634a702445801f19842e1ecd473933ed6`; the supplied screenshot is consistent with the 14 October build. This is not established as a CDN/browser-cache issue. |

### Local versus production revision

The local committed baseline is `main` at `e51e483634a702445801f19842e1ecd473933ed6`. It also has uncommitted local rectifications which are **not** part of that commit: `PROJECT_STATUS.md`, the AI Education Premium access resolver and route/function changes, the CRM wording change, this report, and the access test script. Nothing has been committed, pushed, or deployed during this verification.

## Deployment blockers

- [PASS — recovered operational incident] The previous unintended PM2 restart removed the Anthropic key from the running configuration. On 28 November 2026, the approved recovery procedure validated a newly supplied key directly with Anthropic, atomically updated only `ANTHROPIC_API_KEY` in the root-protected application `.env` file without sourcing it, restarted only `syllabus-synk`, and saved PM2 only after health checks passed. Independent read-only verification confirmed the key is present in active PM2 configuration and its saved dump; values were never displayed.
- [FAIL] Production is serving stale commit `74fd8cd…`, not local committed baseline `e51e483…`; the local uncommitted super-admin rectification is also absent from production.
- [BLOCKED] Local/staging Supabase Auth and PostgREST browser/API role tests must be completed.
- [BLOCKED] Academic approval of the draft Class 3–12 curriculum.
- [BLOCKED] Test-mode payment/receipt/entitlement smoke test.
- [BLOCKED] Staging browser smoke test of the save/reopen/regenerate timetable flow.
- [BLOCKED] Review environment variables by presence only; never disclose their values.

## Deployment preparation plan — do not execute without approval

1. Create a timestamped, recoverable backup of the deployed application directory and record the current commit, PM2 ecosystem configuration and Nginx configuration.
2. Verify the migration ledger. Apply only forward migrations that the target database has not applied; do not rewrite historical migrations. Current local additions likely requiring review are `20261127000100_ai_curriculum_scheduler_foundation.sql` and `20261128000100_ai_timetable_persistence.sql`.
3. Confirm required environment variable names exist (not their values), including Supabase, Anthropic and payment settings.
4. Confirm intended Git remote/branch, fetch and fast-forward only after reviewing working-tree changes.
5. Install dependencies with the existing package manager, run production build, and capture exit status.
6. Restart `syllabus-synk` with updated environment via PM2, verify online/stable status, then save PM2 state.
7. Confirm Nginx upstream reaches the expected application port and public assets have changed.
8. Smoke-test the live domain in a fresh session: public homepage, sign-in, super admin, school admin, teacher, non-member, AI Classes, timetable, Ask Synk AI, and read-only billing view.
9. Roll back by restoring the timestamped application backup, rebuilding that exact revision if necessary, restarting PM2, and verifying the previous public asset/version. Database rollback requires a separately reviewed migration-specific plan; never restore data casually.

Estimated user-visible downtime: **typically 30–120 seconds** for build switch/restart if a prepared build is used; potentially longer if a build, migration or PM2 health check fails. Principal risks are wrong PM2 working directory, stale build, missing environment variables, unapplied forward migrations, and cached assets.

## One owner action required next

### SSH access inventory — 28 November 2026

| Check | Result | Evidence |
| --- | --- | --- |
| Windows OpenSSH client | PASS | `C:\\Windows\\System32\\OpenSSH\\ssh.exe` is available. |
| Existing usable Ed25519 pairs | PASS, not selected | Three complete Ed25519 pairs exist, but their filenames identify unrelated deployments. |
| Existing Hostinger SSH profile | FAIL | The local SSH config has an unrelated `easetalk` host only; no Hostinger/Syllabus Synk host entry or identity mapping exists. |
| Dedicated Syllabus Synk key | PASS — awaiting hPanel installation | A dedicated Ed25519 key pair was created locally after owner approval. Its private part was not displayed or transmitted. The public-key fingerprint is `SHA256:HI7VTdf5nSkoHVAQmHp1wOWd8ynR5dAeYKRjL1WYcZA`. |

**SSH verification complete:** key-based access was confirmed using read-only commands. No further production action is requested in this report. A deployment remains expressly prohibited until the owner approves a reviewed deployment plan and all release blockers are resolved.

### Immediate recovery required before any further verification

Recovery is complete. PM2 is `online`, the dump mode is `600`, the `pm2-root` startup service is enabled, `http://127.0.0.1:3100/` and `https://syllabus-synk.in/` both returned HTTP 200, and the persisted PM2 configuration contains the key by presence-only verification. The recovery script's direct credential validation and its application-configuration match check passed.

**Authenticated Ask Synk AI functional verification: PASS — owner-operated smoke test.** After recovery, the owner signed in normally and submitted the non-sensitive query, “What is one safe Class 3 classroom activity for introducing AI?” Ask Synk returned a response. This verifies the production feature path after credential recovery, but does not replace the outstanding complete role-based automated browser suite.

## Final recommendation

**NO-GO — NOT READY FOR DEPLOYMENT.** Local code/test evidence is strong, but the live site is visibly stale and required authenticated browser, real Auth/PostgREST, payment-mode and server-version evidence is incomplete. Do not deploy until every deployment blocker above is resolved and the owner explicitly authorises the production change.

## Resumed readiness audit — 28 November 2026

### Anthropic incident closure

| Verification | Status | Evidence |
| --- | --- | --- |
| Credential recovery | PASS — CLOSED AND VERIFIED | The approved recovery made a bounded direct Anthropic credential validation request, updated only `ANTHROPIC_API_KEY` as data, restarted only `syllabus-synk`, and saved PM2 after health checks. |
| Persistence and permissions | PASS | PM2 dump is `600 root:root`; `pm2-root` is enabled; name-only checks confirmed the key in PM2 configuration and its saved dump. |
| Website availability | PASS | Both `127.0.0.1:3100` and `https://syllabus-synk.in` returned HTTP 200 after recovery. |
| Authenticated Ask Synk AI | PASS — owner-operated | A normal signed-in, non-sensitive Class 3 AI-education question returned a response. |
| Full automated role browser suite | BLOCKED | No local Supabase Auth/PostgREST stack or accessible synthetic authenticated sessions. |

### Final release-candidate inventory

| Candidate component | Status | Release treatment |
| --- | --- | --- |
| Local committed baseline | INCLUDE | `main` at `e51e483634a702445801f19842e1ecd473933ed6`; includes the AI-only Classes 3–12 foundation, pricing, catalogue, curriculum registry, scheduler and migrations. |
| Super Admin access resolver | INCLUDE | New `src/lib/ai-education-premium-access.ts`; distinguishes a platform super admin, school member and user with no school. |
| Premium route/function rectification | INCLUDE | `src/lib/ai-education-premium.functions.ts` and `src/routes/_authenticated/ai-education-premium.tsx`; fixes the post-login dead end without weakening school membership checks. |
| CRM brand wording correction | INCLUDE | `src/lib/crm.functions.ts`; replaces the old CurriculumOS outbound-email prompt label. |
| Focused access regression test | INCLUDE | `scripts/test-ai-education-premium-access.mjs`. |
| Living reports | INCLUDE | `PROJECT_STATUS.md` and this report document decisions/evidence; no confidential value is recorded. |
| `scripts/recover-anthropic-production.sh` | EXCLUDE from application release | Root-only, one-time operational recovery utility. It contains no embedded secret but is not application functionality and should not be committed or deployed with the product. |

No private key, API key, password, generated build output, or other credential file is in the release-candidate inventory. The uncommitted application rectifications must be reviewed and committed together before any push; the recovery utility must remain excluded.

### Local release checks

| Command/check | Status | Result |
| --- | --- | --- |
| `node --max-old-space-size=6144 node_modules/typescript/bin/tsc --noEmit` | PASS | No TypeScript diagnostics. |
| `node --max-old-space-size=6144 node_modules/eslint/bin/eslint.js .` | PASS | No lint diagnostics. |
| `node scripts/test-ai-education-premium-access.mjs` | PASS | Super admin, school admin, no-school and membership-error branches covered. |
| `node scripts/test-ai-only.mjs` | PASS | 51 retired legacy handlers remain guarded; no retired navigation was found. |
| `node --max-old-space-size=6144 scripts/test-ai-curriculum-scheduler-migration.mjs` | PASS | Disposable two-school scheduler/RLS and atomic-save checks passed. |
| `node scripts/test-pricing.mjs` | PASS | Catalogue, checkout validation, receipts, renewal and Class 3–12 boundaries passed. |
| `npm run build` with 8 GB Node heap | PASS | Production Vite build completed; one existing TanStack validator deprecation warning was emitted. |
| Authenticated local browser suite with synthetic users | BLOCKED | Docker Desktop/WSL backend, Supabase CLI and local Auth/PostgREST are unavailable on this Windows host. |

### PRD compliance matrix

The governing PRD remains explicitly a **draft implementation baseline pending product and academic approval**. It must not be presented as a final approved curriculum.

| PRD requirement | Existing implementation | Gap / required action | Status |
| --- | --- | --- | --- |
| AI-only positioning for Classes 3–12 | AI-only routes, registry, catalogue and grade guards are in local baseline. | Production is stale; academic approval is pending. | PARTIAL |
| School programme setup, readiness and consent | AI programme profile/readiness/consent workflow and forward migration exist. | Production tables are absent; local browser test is blocked. | FAIL on production / PASS local code |
| Curriculum registry, sources and draft status | Registry/source components and metadata migration exist. | Curriculum is still draft; no claim of board approval may be made. | PARTIAL |
| April–March schedule with visible shortfall | Feasibility, persistence and recovery logic are locally tested. | Scheduler tables are absent in production; real Auth/PostgREST test blocked. | FAIL on production / PASS local code |
| Teacher evidence, portfolio and assessment | Launch-workflow migration and programme functions exist. | Production workflow tables are absent. | FAIL on production / PASS local code |
| Leadership reporting and school isolation | Local RLS/PGlite two-school tests pass. | Production policy/function metadata was not safely accessible; real JWT/PostgREST proof blocked. | BLOCKED |
| AI-only subscriptions, checkout, receipts and entitlements | Premium code/tests and Class 3–12 pricing migrations exist. | Existing production table endpoints are access-restricted; migration ledger and payment-mode smoke test require staging review. | BLOCKED |
| Ask Synk AI safety | Credential recovery plus owner-authenticated smoke test passed. | Provider failure-mode/regression test should be repeated on the new release candidate. | PARTIAL |
| Ten e-book entries; purchase buttons only with valid links | Local catalogue has exactly Classes 3–12 with unavailable links rendered as coming soon. | Production is stale; listings/links require commercial confirmation before enabling. | PARTIAL |
| Retired regular planning inaccessible | Local retirement tests cover 51 guarded handlers and retired pages. | Production is old; confirm after authorised deployment. | PARTIAL |

### Production database compatibility — read-only assessment

The database was queried only through zero-row REST requests. No rows, credentials, or policy definitions were displayed. A `404` below is strong evidence that the table is absent; `403` means the legacy table endpoint exists but its metadata/policy state cannot be inferred from this safe method.

| Migration | Production evidence | Assessment / required action |
| --- | --- | --- |
| `20261021000100_curriculum_source_registry.sql` | Not present in production checkout; table/policy metadata not safely verified. | BLOCKED — review/apply only after migration-ledger and staging proof. |
| `20261022000100_curriculum_governance_PROPOSED.sql` | Marked proposal-only in source. | DO NOT APPLY. It needs the security/RLS prerequisites stated in its header. |
| `20261108000100_ai_classes_launch_workflows.sql` | All eight programme/evidence/portfolio/assessment tables returned `404`. | REQUIRED before release; additive tables, RLS and grants need isolated Supabase testing. |
| `20261108000200_ai_classes_launch_rls_hardening.sql` | Dependent launch tables are absent; live function/policy inspection blocked. | REQUIRED after the workflow migration, subject to real JWT/PostgREST two-school tests. |
| `20261108000300_retire_pre_class_3_ai_packages.sql` | Catalogue endpoint exists but is access-restricted (`403`). | REQUIRED to ensure retired lower-grade offers cannot return to sale; verify actual catalogue snapshot before apply. |
| `20261108000400_ai_classes_3_to_12_pricing.sql` | Legacy premium tables exist but restricted (`403`). | REQUIRED for approved new Class 3–12 prices/bundle; it preserves historical payments/terms by design, but needs isolated migration/receipt tests. |
| `20261127000100_ai_curriculum_scheduler_foundation.sql` | All five scheduler/registry/session tables returned `404`. | REQUIRED before the scheduler feature can work in production. |
| `20261128000100_ai_timetable_persistence.sql` | `ai_timetable_periods` returned `404`; dependency tables absent. | REQUIRED after scheduler foundation; test atomic rollback in staging. |

**Conclusion: database migration is required for the final AI-only release.** The applied-migration ledger, functions and effective RLS policies remain **BLOCKED** because the VPS has no Supabase CLI, `psql`, `pg_dump`, or safe management-metadata channel. Do not infer policy safety from `403`; obtain controlled read-only Supabase project access or validate on an isolated clone before authorising production migrations.

### Capacity, backup and rollback plan — do not execute

| Item | Read-only finding | Deployment implication |
| --- | --- | --- |
| VPS capacity | 1 vCPU, 3.8 GiB RAM, 44 GiB free disk, no swap. | Disk is sufficient for a parallel release directory; CPU/RAM are modest and a VPS build can fail or be slow. Build locally or add temporary controlled swap only with separate approval. |
| Current application footprint | `/var/www/syllabus-sync` is approximately 667 MiB. | A parallel release directory plus backup fits comfortably on disk. |
| PM2 state | Single process, `syllabus-synk`; dump `600 root:root`; startup service enabled. | Preserve dump and verify restrictive mode after any approved cutover. |
| Nginx | Proxies both domains to `127.0.0.1:3100`. | Do not edit it for this release unless a separately reviewed cutover requires a port change. |

Recommended rollback-safe approach:

1. Record current revision `74fd8cd…`, copy the current app directory, `dist`, PM2 dump, Nginx site file, and environment file as root-only data backups; take a database backup through an approved Supabase mechanism.
2. Create a separate timestamped release directory. Never overwrite `/var/www/syllabus-sync` in place.
3. Verify intended Git commit, dependency lockfile, required variable *names* and forward migration ledger before cutover.
4. Build and smoke-test the candidate in the separate directory against staging/isolated data. Apply only reviewed forward migrations after a recoverable database backup.
5. At approved cutover, redirect only `syllabus-synk` to the prepared entrypoint, retain the previous directory and PM2 dump, then verify local/public HTTP, role flows and Ask Synk AI.
6. Roll back immediately on startup failure, HTTP failure, failed authentication/tenant isolation, failed payment/entitlement checks, AI provider failure, or migration error. Restore the previous PM2 process definition and application directory first; database rollback requires the migration-specific approved recovery plan, not a blind restore.

### Deployment procedure — preparation only

1. Review and commit only the listed application rectifications, tests and documentation; exclude the recovery script. Push only after owner approval.
2. On a protected staging/isolated Supabase database, apply migrations in timestamp order except the explicitly proposal-only `20261022000100` file; verify fresh install and upgrade with two synthetic schools and real JWTs.
3. Obtain a controlled production migration-ledger and metadata export; reconcile it against the migration table above and create approved backups.
4. Prepare a parallel release directory from the approved immutable commit and preserve `ANTHROPIC_API_KEY` by verifying name/presence only; never source `.env`.
5. Install dependencies with the repository package manager and build. Given 1 vCPU/4 GB RAM/no swap, prefer a locally verified artefact or schedule sufficient build time; do not perform an unreviewed memory workaround.
6. Conduct isolated pre-cutover HTTP and role checks. During an owner-approved window, switch only PM2 process `syllabus-synk`, confirm dump mode `600`, and run public/authenticated smoke tests.
7. Test platform super admin, school admin, teacher, no-school user, unauthorised user, AI Programme, scheduling, Class 3/12 boundary, checkout view without payment, e-book coming-soon states, retired routes, and Ask Synk AI.
8. Save PM2 only after all smoke checks pass. Record deployed commit and asset timestamps. Expected interruption is 30–120 seconds after a prepared build; migration/build failure is the principal uncertainty.

### Owner decisions required

1. Approve the exact final release commit after review of the six uncommitted candidate files; do not include the operational recovery script.
2. Approve installation of a local isolated Supabase stack (Docker Desktop with WSL 2 backend and Supabase CLI), or provide a controlled staging environment, for required authenticated role tests.
3. Provide a controlled read-only Supabase metadata/migration-ledger path and an approved database-backup plan before production migration review.
4. Obtain academic sign-off for the draft Classes 3–12 curriculum and commercial confirmation for e-book purchase links/pricing before release.

## Revised final recommendation

**NO-GO — NOT READY FOR DEPLOYMENT.** Anthropic recovery is closed and verified, and the local release candidate passes type, lint, build and targeted tests. However, production is stale, mandatory workflow/scheduler tables are absent, production migration/RLS metadata is incomplete, authenticated browser tests require isolated Auth/PostgREST, and academic/commercial approvals remain open. No deployment or production mutation is authorised.

### 2026-12-01 — QA receipt public-build evidence

**PASS (asset verification):** the guarded QA build at 22:00:33 IST emitted `ai-education-premium-ke93G5Ms.js`. The exact public Cloudflare asset and local output have the same SHA-256 (`576A55BE031DCD65F5495B70C4AAFDAB0CF5BDD9A66882697E3E79C636CEF7FD`) and include all three intended controls: Download PDF, Print receipt and Close receipt. The local source has no service-worker registration; the public immutable asset is therefore versioned by its content hash, not a stale same-name file.

**NOT VERIFIED (authenticated UI click-through):** this session's computer-use safety boundary could not confirm the current Windows browser URL and stopped browser automation. It would be unsafe to bypass that boundary. The sole remaining receipt acceptance check is owner-operated: open the captured payment receipt on the existing QA URL, confirm all three buttons, and download the one-page PDF. This does not affect the release NO-GO decision.

### 2026-12-01 — Receipt download acceptance completed

**PASS (authenticated public QA browser):** the owner completed the formerly pending receipt acceptance check. Download PDF generated and the owner independently inspected a single-page A4 pdf-lib acknowledgement for the captured ₹2,500 QA Test Mode payment. Required branding, school/subscription identity, payment reference/status, GST breakdown, coverage dates and Test Mode/non-commercial disclaimer were correct; unrelated page content, fabricated commercial tax fields and layout defects were absent. Print-receipt isolation and Close-receipt interaction remain separate browser checks. This evidence is strictly QA/Test Mode and does not authorise live payments or production deployment.

### 2026-12-01 — Current dependency audit

**FAIL — release blocker:** a fresh production-only dependency audit reports 6 critical and 7 high advisories (19 total). This replaces the earlier stale count. The remediation requires a controlled framework/dependency upgrade in an isolated worktree followed by complete regression, not an unreviewed `npm audit fix` in the active QA payment/demo tree. Production remains NO-GO.

### 2026-12-02 — Security remediation candidate

**PASS — isolated candidate, not yet merge-ready:** an isolated worktree has removed all critical, high and moderate production audit findings through a controlled TanStack/Vite/Zod upgrade and reviewed transitive overrides. TypeScript, ESLint and production build passed; the remaining audit count is four low AI SDK findings. This is not yet a production remedy: isolated QA auth, RLS, payment, PDF and browser regression must pass before any merge, and deployment remains NO-GO.

### 2026-12-02 — Final local regression refresh

**PASS:** local pricing/payment regression (23 groups), AI Classes RLS, AI curriculum/timetable feasibility, TypeScript, ESLint and guarded QA build all passed. The active payment-school JWT continues to grant only Classes 3–5 and deny Classes 6–12 after reauthentication. These results preserve the payment and private demo unchanged.

**Open acceptance gates:** provider Dashboard delivery evidence, public-browser Print/Close and 5/15/30-minute session observations, a deliberately approved live-or-mocked Teacher Planner generation, production metadata exports, academic curriculum-source approval, and merge/regression of the isolated security-remediation candidate. These prevent a production-ready declaration.

### 2026-12-02 — Webhook evidence boundary

**PASS:** owner verified correct enabled QA Test Mode webhook configuration, including secret and relevant payment event types. **NOT VERIFIED:** historic genuine provider delivery for the captured payment. Razorpay's retained dashboard history no longer includes it; the QA database preserves a captured settlement record but has no delivery audit, signature result or HTTP-response field, and local logs have no matching reference. Existing signed-event and duplicate-settlement tests are simulated local evidence only. This limitation keeps provider-delivery acceptance open and does not affect the preserved captured subscription.

### 2026-12-02 — Candidate security integration revalidation

**PASS — isolated candidate only:** current candidate code is rebased from `d9dfa64`, retains the receipt/session/payment corrections, and passes full typecheck, ESLint, production build, guarded QA build, real-JWT RLS, session persistence, paid-entitlement, pricing/lifecycle, and curriculum/scheduler suites. Its latest production dependency audit is **0 critical, 0 high, 0 moderate, 4 low**. Static checks found no deprecated `inputValidator` source references and no Node filesystem/path imports in the emitted browser bundle.

This evidence removes the obsolete candidate-runtime block but does **not** authorise a merge, deployment, or production change. Remaining mandatory release gates include public browser Print/Close and long-duration session observations, Teacher Planner/Ask Synk generation evidence, genuine provider webhook-origin delivery evidence, academic review of the draft curriculum, production metadata exports and compatibility review, and final owner deployment approval. The recommendation remains **NO-GO**.

### 2026-12-02 — Webhook-audit candidate evidence

**PASS (QA-only candidate):** an additive webhook-audit migration and server-side audit path now record minimal signature/processing evidence for future callbacks. Controlled local-candidate fixtures against the authorised QA database proved valid HMAC/no-op processing, repeat-body deduplication, invalid-signature rejection and no change to the captured-payment count. The candidate was then stopped and all temporary QA configuration links were removed.

**Still NOT VERIFIED:** the original Razorpay Test Mode payment’s provider-originated callback. The new audit table did not exist at that time and no historical replay is permitted. The full QA migration rehearsal also flags an unresolved historical checksum difference at `20260626000100_v2_phase1_foundation.sql`; this reinforces that production migration compatibility remains blocked pending owner-run read-only ledger/schema exports. No production resource was read or changed.

### 2026-12-02 — Post-audit regression result

**PASS (isolated candidate):** following the webhook-audit implementation, the candidate completed all 23 local payment/pricing groups plus AI Classes RLS, curriculum/scheduler and receipt-PDF tests. Real QA JWT checks reconfirmed tenant/RBAC isolation, session recreation/refresh and Classes 3–5-only paid access after reauthentication. The candidate has no copied QA configuration files and was not merged, committed, pushed, served publicly, or deployed.

### 2026-12-02 — Provider-free AI/Teacher Planner regression

**PASS (no external AI request):** the Ask Synk provider contract passed 16 synthetic cases, including redacted failure handling. Teacher Planner integration passed feature-flag, fail-closed academic-approval, variable-period, schema and cache-context checks. This supports safe server-side behaviour but does not substitute for a live provider response or authenticated browser generation; those remain separate, unexecuted release gates.

### 2026-12-02 — Independent release decisions

| Scope | Decision | Mandatory conditions / blockers |
| --- | --- | --- |
| Updated public homepage | **GO for owner-approved scoped deployment** | Deploy only the locally prepared static exact-root landing artifact after VPS/Nginx backup and public desktop/mobile/link smoke test. It has no database/API/payment dependency and its rollback restores the previous exact-root Nginx route. |
| Restricted functional school demonstration on original domain | **NO-GO** | Retain the verified private QA demo. Do not expose QA data/accounts or deploy application functionality to production until production schema/ledger compatibility and candidate merge review pass. |
| Razorpay Live Mode commercial payments | **NO-GO** | Test Mode remains separate. Live KYC, credentials, live webhook, CA-approved invoices, refund/reconciliation controls and production application/schema readiness are absent. |
| Full commercial production release | **NO-GO** | Production metadata exports, historical checksum assessment, academic approval, outstanding browser checks, reviewed candidate merge/cutover and owner approval remain required. |

#### Security-candidate low findings

The current isolated candidate reports four low dependency findings: `ai` and `@ai-sdk/openai-compatible` bring in `@ai-sdk/gateway`/`@ai-sdk/provider-utils`, whose advisory describes uncontrolled resource consumption. Existing generation quotas, provider timeouts and no-browser-secret boundaries reduce exposure, but the dependency chain must be monitored and re-audited before a full release. It does not change the NO-GO conclusion for the full platform.

## Final-blocker resolution preparation — 28 November 2026

| Gate | Status | Result |
| --- | --- | --- |
| Local isolated Supabase feasibility | BLOCKED | Docker Desktop, Docker Compose, Supabase CLI, PostgreSQL client and installed WSL distribution are absent. C: has about 23.7 GiB free; local Supabase remains the recommended free option once prerequisites are installed. |
| Migration inventory | PASS — planning | [Migration plan](SYLLABUS_SYNK_DATABASE_MIGRATION_PLAN.md) identifies order, dependencies, risks and recovery requirements. |
| Authenticated QA plan | BLOCKED | [Authenticated QA report](SYLLABUS_SYNK_AUTHENTICATED_QA_REPORT.md) records the exact prerequisite gap and role matrix. |
| Deployment strategy | PASS — planning | [Release deployment plan](SYLLABUS_SYNK_RELEASE_DEPLOYMENT_PLAN.md) recommends Linux-compatible artefact staging in a separate VPS directory, not Windows `node_modules` or VPS build-first deployment. |

The release remains **NO-GO** until the isolated rehearsal, production migration-ledger review, database backup plan, authenticated browser suite and approval gates are complete.

### Local Supabase infrastructure assessment

**BLOCKED.** Windows 10 Pro build 19045 meets Docker's OS baseline, but this computer has 8 GB total RAM with only about 1.3 GB free, no WSL Linux distribution, no Docker Desktop/Supabase CLI/PostgreSQL client, and virtualisation requires BIOS/UEFI confirmation. The detailed no-install plan is in [SYLLABUS_SYNK_LOCAL_SUPABASE_SETUP.md](SYLLABUS_SYNK_LOCAL_SUPABASE_SETUP.md). Docker Desktop is free only if RBIL meets Docker's small-business eligibility thresholds; owner confirmation is required before installation.

### Revised QA infrastructure decision

The owner declined local WSL/Docker installation. A separate free Supabase Cloud QA project is the recommended replacement. Official plan limits support the intended rehearsal (two active free projects across organizations, 500 MB database, 50,000 MAUs, Auth, PostgREST/Data API, RLS and SQL migrations), subject to the account having a free-project slot. Free projects can pause after roughly seven days of low activity. QA must use a separate project reference, keys, users and Git-ignored configuration; production reference `cpldkanbxcyzcedzvaoa` must be rejected by QA tooling. Project creation is pending explicit owner approval.

### 2026-11-29 — AI Classes payment catalogue update

Local-only forward migration `20261129000100_ai_classes_combined_package_catalog.sql` adds the approved combined AI Classes offers: Classes 3–8 (₹5,500 monthly / ₹55,000 annual), Classes 3–10 (₹8,500 / ₹85,000), and ordinary Classes 3–12 (₹11,500 / ₹1,15,000). The special Complete School Classes 3–12 package remains ₹85,000 prepaid annually, with no monthly option. All figures are GST-inclusive.

The active AI Classes flow is catalogue → server-side quote → Razorpay Order → provider/signature verification → subscription, receipt and grade entitlement settlement. It does not use the legacy generic `RAZORPAY_PLAN_MAP_JSON` mechanism. This is intentional: it prevents a second pricing authority and ensures the special package cannot auto-renew. Local pricing tests passed 23 groups, including mocked signed Premium webhook settlement; fresh TypeScript/build and focused payment-route lint checks passed. Razorpay Test Mode payment, webhook, GST-invoice and authenticated browser checkout validation remain required before any release is considered.

### 2026-11-29 — isolated QA demonstration authentication recovery

**PASS for the temporary QA demonstration; not production evidence.** The Cloudflare demonstration sign-in page initially rendered while every JavaScript chunk referenced by its stale server-rendered asset manifest returned HTTP 404. This prevented client-side Supabase authentication code from loading and was the root cause of the observed “Failed to switch” behaviour. It was not a QA user, membership, session, RLS or password defect.

The local application was rebuilt in explicit QA mode, with the QA-target guard confirming `fkkbsehmjemlgjiayxny` and rejecting the production project. Restarting only the local Node process serving port 3100 loaded the matching server manifest; `/auth` and all referenced assets then returned HTTP 200 through the existing temporary tunnel. Browser verification using a fictional School A administrator passed sign-in, dashboard, programme access, Classes 3–12 selection, a saved 2026–27 school session, a saved Class 3 timetable with 36 scheduled/zero unscheduled periods, Ask Synk AI response, pricing visibility with online payments disabled, sign-out and repeat sign-in. No production infrastructure or data changed. This does not remove the existing production **NO-GO** blockers.
