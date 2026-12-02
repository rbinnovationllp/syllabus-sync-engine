# Final Execution Tracker

| ID | Task | Priority | Status | Evidence / blocker |
|---|---|---:|---|---|
| A1 | Real QA JWT authentication | P0 | PASS | 2026-11-29: seven synthetic accounts established real QA-issued sessions; credentials/JWTs not logged. |
| A2 | Real QA RLS/cross-school operations | P0 | PASS (current suite) | 2026-11-29: `node --env-file=.env.qa scripts/test-qa-jwt-rls.mjs` passed against the isolated QA project: school-admin own access allowed; cross-school access denied; teacher organisation administration denied with state unchanged; anonymous denied; direct platform-superadmin school-data access denied by least-privilege RLS. Platform-wide functions remain subject to their authorised server route, not direct table access. |
| B1 | Isolated authenticated browser suite | P0 | PENDING | Depends on A1 and local QA server. |
| C1 | Mock external-service suite | P1 | PENDING | Mock configuration required. |
| D1 | Fresh technical gates | P0 | PENDING | Run sequentially and capture exits. |
| E1 | Production migration compatibility | P0 | BLOCKED | Owner-run read-only metadata export required; script prepared at `docs/qa/PRODUCTION_READ_ONLY_SCHEMA_INSPECTION.sql`. |
| F1 | Release-candidate inventory | P0 | PENDING | Depends on A-D; excludes QA secrets. |

## 2026-11-29 — AI Classes Razorpay catalogue rectification

| ID | Task | Status | Evidence / blocker |
|---|---|---|---|
| P1 | Approved combined AI Classes catalogue offers | PASS (local + isolated QA) | Forward-only migration `20261129000100_ai_classes_combined_package_catalog.sql` adds `classes_3_8`, `classes_3_10`, and `classes_3_12` at ₹5,500/₹55,000, ₹8,500/₹85,000, and ₹11,500/₹1,15,000 respectively. QA applied it once, then replayed with `applied=0; previously_verified=83`. No historical row is modified. |
| P2 | Complete School ₹85,000 special package | PASS (local) | Existing `classes_3_12_school` remains INR annual-only; its server-side quote function rejects a monthly request and settles all ten grades only after payment verification. It uses a one-time Razorpay Order, so it cannot create automatic renewal. |
| P3 | Dedicated AI Classes payment architecture | PASS (code review) | AI Classes uses the catalogue → server quote → Razorpay Order → signature/provider verification → `premium_settle_payment` route. It is separate from the legacy generic `priceId` plan mapping. The webhook calls the Premium event handler after validating the webhook signature. |
| P4 | Pricing and entitlement regression | PASS | `node --max-old-space-size=6144 scripts/test-pricing.mjs` completed: 23 groups passed, including combined-package catalogue pricing, annual-only special-bundle checks, and a mocked signed Premium webhook-event settlement check. Focused ESLint for the payment route/modules also passed. |
| P5 | Full TypeScript / production build after pricing change | PASS | `node --max-old-space-size=6144 node_modules/typescript/bin/tsc --noEmit` and `npm run build` both exited 0 on 2026-11-29. |
| P6 | Razorpay Test Mode provider checkout/webhook test | NOT TESTED | Requires isolated QA server-only Test Mode Razorpay credentials and a deliberately initiated test payment. No live or Test Mode Razorpay API call was made in this pass. |
| P7 | Recurring subscription plan mapping | DEFERRED BY DESIGN | Current approved checkout is prepaid Order-based. Existing Razorpay Plan IDs must not be wired into the legacy `RAZORPAY_PLAN_MAP_JSON`, because that flow does not grant AI Classes entitlements. A separate approved recurring-billing design is needed before using those Plans. |
| P8 | Renewal/expiry lifecycle review | PASS (code review) | Monthly and annual Orders require manual renewal. Access is fail-closed after `renews_at` / entitlement `ends_at`. The UI displays end dates and expiry; no reminder job or automatic recurring charge exists. |
| P9 | Razorpay Test Mode credentials and target isolation | PASS | Latest owner-authorised download was validated as `rzp_test_`; only `.env.qa` received the Test key pair and `RAZORPAY_ENV=test`. QA guard passed and bounded read-only Test Mode API validation returned HTTP 200. No values were logged. |
| P10 | Genuine Razorpay Test Mode order/payment/webhook | BLOCKED | Webhook secret, temporary public HTTPS QA callback and a deliberately initiated Test Mode payment are still required. Recommended endpoint: `https://<temporary-qa-host>/api/public/razorpay/webhook`; no production domain, VPS or live plan is involved. |
| P11 | Temporary public QA callback | PASS | Owner-supplied `cloudflared` executable was verified; an ephemeral Quick Tunnel to the isolated QA server on port 3100 returned HTTPS 200. The temporary URL is not committed or documented. Dashboard webhook configuration and a server-only secret remain required. |
| P12 | Signed webhook path validation | PASS | After local QA-server restart, a harmless unknown-payment `payment.failed` payload signed with the configured QA webhook secret returned HTTP 200 both locally and through the temporary HTTPS tunnel. No entitlement/payment record was created. |
| P13 | Genuine Razorpay Test Checkout and Razorpay-originated webhook | BLOCKED | Requires interactive browser checkout with a fictional QA school administrator. Browser automation is not available in this chat; manual Test Mode checkout is required before verifying provider-originated delivery, receipt, activation, expiry and duplicate-event idempotency. |

## 2026-11-29 — Urgent school demonstration

| ID | Task | Status | Evidence / blocker |
|---|---|---|---|
| DEMO-1 | Production safety decision | PASS | Production deployment deliberately refused: previously verified production lacks required AI programme/scheduler/timetable schema, and production migration compatibility remains blocked. No VPS, PM2, Nginx, production database or production environment was changed. |
| DEMO-2 | Isolated HTTPS AI-only demonstration | PASS | Existing temporary QA Quick Tunnel returned HTTPS 200 after a fresh local build. Homepage confirms AI Classes 3–12, AI e-books, current positioning and no paid e-book claims. |
| DEMO-3 | Demonstration payment safety gate | PASS | `DEMO_DISABLE_ONLINE_PAYMENTS=true` is set only in Git-ignored `.env.qa`. The server quote handler rejects Order creation and the rebuilt pricing UI disables checkout with the approved onboarding/subscription-assistance message. |
| DEMO-4 | Latest isolated build | PASS | Escalated `npm run build` exited 0. The non-escalated build was blocked only by sandbox parent-directory access. Build warnings are existing TanStack deprecation notices. |
| DEMO-5 | Full TypeScript gate | FAIL — known blocker | Full `tsc --noEmit` reports numerous pre-existing stale generated Supabase/router types across unrelated CRM, governance and legacy modules. This independently confirms production remains unsuitable for an urgent cutover, but does not prevent the isolated demonstration build. |
| DEMO-6 | QA Auth asset-manifest diagnosis | PASS | Actual tunnel browser console showed the server-rendered `/auth` page referenced old hashed JavaScript chunks, each HTTP 404. This prevented browser-side authentication code from loading and explains the apparent “Failed to switch” state. It was not an RLS, user, membership or password failure. |
| DEMO-7 | Explicit QA browser build and static-asset recovery | PASS | `npm run build:qa` passed the `fkkbsehmjemlgjiayxny` target guard; the client bundle contains the QA reference and no production reference. Restarting only the local port-3100 Node process loaded the matching SSR manifest. `/auth` and all six referenced JavaScript assets returned HTTP 200 through the existing Cloudflare tunnel. |
| DEMO-8 | Actual Cloudflare sign-in and workspace flow | PASS | Playwright, via the temporary HTTPS demo URL, verified a fictional School A admin sign-in → requested pricing route; dashboard; Class 3–12 programme workspace; saved `AI Classes 2026–27` session; saved Class 3 timetable (36 scheduled, 0 unscheduled); Ask Synk AI preset response; payment-disabled pricing; sign-out; and repeat sign-in. Console errors were zero after the repair. |
| DEMO-9 | Mobile demo navigation and dashboard polish | PASS (build/HTTP/source); visual recheck pending | Small screens now retain AI Classes and Programme, with remaining navigation in an accessible More menu; bottom content padding prevents the fixed assistant from covering dashboard links. “Available trials” was removed. Focused lint and `npm run build:qa` passed; the tunnel dashboard and all ten referenced JavaScript assets returned HTTP 200. Final browser visual capture was blocked by an automation service usage limit. |

## 2026-11-30 — Resumed QA execution

| ID | Task | Status | Evidence / blocker |
|---|---|---|---|
| QA-1 | Mobile and desktop browser verification | PASS | Actual Cloudflare QA browser at 390×844: compact header exposes AI Classes, Programme, notifications and an accessible More menu; dashboard links are above the assistant. At 1440×900: full navigation and three-column dashboard remain visible. |
| QA-2 | Registration and authentication flow | PARTIAL / BLOCKED | Create-account form, required referral-source control, sign-out, redirect-safe sign-in, and real-JWT role fixtures work. Supabase rejected non-routable QA email addresses with a clear validation response; a reserved `example.com` attempt then returned a sanitized `email rate limit exceeded` response. No workaround or real school email was used. Existing no-membership/platform/school-member states pass `scripts/test-ai-education-premium-access.mjs`; real JWT RLS test passed. |
| QA-3 | Genuine Razorpay Test Mode order / checkout | PARTIAL | QA-only payment hold was disabled and the local QA server restarted. A Classes 3–5 monthly ₹2,500 GST-inclusive Razorpay **Test Mode** order reached the hosted checkout. Checkout now requires a mobile number before showing the mock payment controls. Awaiting explicit authorization of a documented synthetic contact number before transmitting it to Razorpay Test Mode. No live order or payment was created. |

## Next controlled QA session — 30 November 2026

| Priority | Work package | Handoff status |
|---:|---|---|
| P0 | Desktop/mobile visual recheck; registration, authentication and workspace switching | PENDING — QA only |
| P0 | Genuine Razorpay Test Mode checkout, signed provider webhook and payment/entitlement lifecycle | NOT TESTED — QA only; no live payment |
| P0 | Production schema/ledger metadata comparison | BLOCKED pending owner-run read-only exports; no production mutation |
| P0 | Final security, technical and authenticated-browser gates | PENDING after the preceding QA checks |
| P0 | Controlled production deployment | BLOCKED — requires every mandatory gate, forward-only migration approval and separate explicit owner approval |

The precise continuation instructions are in `docs/QA_TOMORROW_CONTINUATION.md`. Preserve the existing working tree; do not reset, clean, stash, commit, push, deploy, or modify production as part of the handoff.

## 2026-11-30 — Isolated guided-demo release

| ID | Task | Status | Evidence |
|---|---|---|---|
| GD-1 | Demo target and fixture safety | PASS | `scripts/assert-qa-supabase-target.mjs`, `scripts/verify-qa-demo-fixture.mjs`, and the QA migration rehearsal verified only project `fkkbsehmjemlgjiayxny`; two fictional schools, a demo administrator, and an active server-provisioned Classes 3–12 entitlement are present. No production target was contacted. |
| GD-1a | Isolated demo build and serving check | PASS | `npm run build:demo` completed after its QA-target guard. Existing TanStack deprecation warnings remain non-blocking. The local port-3101 demo and the Cloudflare URL both returned HTTP 200 after restarting only the local demo process. |
| GD-2 | Payment disablement | PASS | Demo-only `.env.demo` strips `RAZORPAY_*`, sets `DEMO_DISABLE_ONLINE_PAYMENTS=true`, and sets mock payment mode. `npm run test:demo-lockdown` passed. The live demo disables checkout; every premium payment mutation is server-blocked; `POST /api/public/razorpay/webhook` returned HTTP 404. |
| GD-3 | Meeting workflow rehearsal | PASS | On the Cloudflare demo URL, the demo administrator reached the dashboard without the school-profile dead end, opened the draft Class 3–12 programme catalogue, saved/reopened an April–March Class 6 timetable, and regenerated it at zero capacity. The result displayed 0 scheduled and all 36 unscheduled periods. |
| GD-4 | Cross-school isolation | PASS | `npm run test:demo-isolation` used a real School B JWT and was denied read access to known School A timetable configuration and period IDs. |
| GD-5 | Ask Synk AI demo scope | PASS | On the deployed demo URL, Ask Synk responded to a purchase question by explicitly declining payments, trials, and purchases, then offered Class 3–12 curriculum/lesson guidance. |
| GD-6 | Demo readiness decision | PASS | **READY FOR GUIDED DEMO** only. The local base revision is `0a347ad` with uncommitted QA-demo safeguards; production rollout stays pending. |
| GD-7 | Deferred commercial and production gates | DEFERRED | Genuine Razorpay Test Mode settlement/webhook lifecycle, paid-entitlement expiry/renewal, production schema-ledger comparison, final production technical gates, academic approval, and owner-approved deployment remain outside this demo release. |

## 2026-11-30 — Final production-completion pass

| ID | Task | Status | Evidence / release effect |
|---|---|---|---|
| FP-1 | Recoverable local checkpoint | PASS | Local stash `checkpoint: QA demo safeguards 2026-11-30` exists and the working tree was retained. No commit, push, or production change was made. |
| FP-2 | Isolated pricing, entitlement, curriculum and RLS regression | PASS | `test-pricing`, `test-ai-only`, `test-ai-curriculum-foundations`, `test:demo-lockdown`, and `test:demo-isolation` passed. These cover GST-inclusive approved prices, immutable quote/payment checks, expiry fail-closed behaviour, Classes 3–12 boundary, 51 retired operations, and real-JWT cross-school timetable denial. Refund reversal implementation is present but still awaits a provider-originated Test Mode event. |
| FP-3 | Full TypeScript and lint gate | PASS | Full TypeScript and ESLint runs completed without diagnostics after sufficient memory/time. |
| FP-4 | Production build | PASS | Local production build completed before QA artifacts were restored; isolated QA build then completed and both port 3100 (payment QA) and 3101 (payment-disabled demo) returned HTTP 200. |
| FP-5 | Dependency security audit | FAIL — production blocker | The original committed graph reports critical advisories. A non-forced update removed them, but its required TanStack Start/Vite change broke SSR because `inputValidator()` is removed. The experiment was rolled back. A planned source migration to the supported API, dependency update, and full regression validation are mandatory before production. |
| FP-6 | Separate Razorpay Test Mode callback | READY / MANUAL STEP PENDING | A separate isolated HTTPS QA callback is healthy at `https://kit-citysearch-lid-blades.trycloudflare.com/api/public/razorpay/webhook`. It is distinct from the private demo. Razorpay dashboard configuration and one deliberately initiated Test Mode payment remain necessary for provider-originated webhook evidence. |
| FP-7 | Production schema compatibility | BLOCKED | Owner-run read-only schema and migration-ledger exports are still required. No production database connection or metadata mutation was attempted. |
| FP-8 | Readiness decision | NO-GO | Do not deploy. The demo remains READY FOR GUIDED DEMO, but production requires the dependency migration, genuine QA payment lifecycle evidence, production schema comparison, and academic/owner approvals. |

## 2026-11-30 — AI Programme functional audit and timetable rectification

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| AP-01 | Audit programme setup, catalogue, scheduling, readiness, training, delivery, portfolios, leadership and source registry | PASS (local evidence) | Functional inventory and roles documented in `docs/SYLLABUS_SYNK_AI_PROGRAMME_FUNCTIONAL_AUDIT.md`. Larger workflow gaps are separated in the gap analysis rather than represented as completed functionality. |
| AP-02 | Correct unsaved timetable date-range substitution | PASS | A December 2026–March 2027 preview previously assessed the default April 2026–March 2027 year. `AiCurriculumCatalogue.tsx` now uses the exact visible range, states its source and supports explicit teaching weekdays. |
| AP-03 | Regression/lint/build for the timetable correction | PASS | `node scripts/test-ai-curriculum-foundations.mjs`; focused ESLint on changed `AiCurriculumCatalogue.tsx` and the regression test completed without diagnostics; fresh production build completed (`✓ built in 12.84s`); full TypeScript completed without diagnostics. |
| AP-03a | Scheduler persistence, RLS and demo safety regression | PASS | `scripts/test-ai-curriculum-scheduler-migration.mjs` verified two-school RLS and atomic schedule persistence; `test-demo-timetable-isolation.mjs` verified a School B real JWT cannot read a known School A timetable; `test-demo-payment-lockdown.mjs` verified demo payments are blocked and Razorpay credentials absent. |
| AP-04 | Classroom/browser regression of revised date controls | PENDING | Requires isolated-QA browser execution with a fictional school administrator; no production or payment activity is authorised. |
| AP-05 | Calendar/holiday import, teacher constraints, conflict detection, structured governance evidence and leadership reporting | PLANNED | Requires the product/academic/governance decisions in `docs/SYLLABUS_SYNK_AI_PROGRAMME_GAP_ANALYSIS.md`. |

## 2026-12-01 — Continued QA payment and dependency-security rectification

| ID | Task | Status | Evidence / blocker |
| --- | --- | --- | --- |
| RP-01 | QA Test Mode configuration and webhook signature boundary | PASS | QA target guard passed for `fkkbsehmjemlgjiayxny`; QA config has Test Mode Razorpay credentials and webhook secret without value disclosure. Local unsigned webhook request returned HTTP 400. |
| RP-02 | QA browser asset/configuration recovery | PASS | Generic build had embedded a non-QA Supabase endpoint, causing browser sign-in DNS failure. Rebuilding with `npm run build:qa` passed the target guard; local QA/demo `/auth` endpoints returned HTTP 200. |
| RP-03 | Public webhook callback availability | ACTION REQUIRED | The former Quick Tunnel URL expired. Fresh QA-only callback is publicly reachable and rejects unsigned payloads. Owner must update the Razorpay **Test Mode** webhook URL to the current callback held in Git-ignored `.qa-payment-tunnel-url.txt` before provider-originated delivery can be tested. |
| DS-01 | Security migration isolation | PASS | Created separate local worktree `C:/Users/HP/Documents/Codex/syllabus-synk-security-migration-20261130` and checkpoint `30f34bbe…`; verified demo checkout is not modified. |
| DS-02 | Server-function API migration | PASS (isolated worktree) | Mechanically replaced 134 `inputValidator()` calls in 39 source files with the supported `validator()` API; isolated TypeScript and lint completed without diagnostics. |
| DS-03 | Patched dependency build / SSR regression | IN PROGRESS | Isolated worktree upgraded TanStack Start/Router, Vite and Zod. Validation continues separately; no dependency change has been applied to the demo/main worktree. |

## 2026-12-01 — QA overlapping-entitlement checkout rectification

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-03 | Public webhook callback availability | PASS (preflight) | Owner updated only the Razorpay **Test Mode** callback to the current isolated QA tunnel. HTTPS `/auth` returned 200 after the QA server rebuild. Provider-originated webhook evidence remains pending a Test Mode payment. |
| RP-04 | School A checkout rejection investigation | PASS | The rejection is correct: `QA Fictional School A` has the server-seeded, active `Demo access — Classes 3–12` annual entitlement through 30 Nov 2027. Classes 3–5 therefore overlap. The quote RPC rejects overlap before provider order creation. A separate pending Classes 3–5 Test Mode order was already present from 29 Nov 2026; it was not created by the later rejected overlap attempt. No record was deleted. |
| RP-05 | Checkout recovery and explanation | PASS (local QA build) | `PremiumPricing` now leaves **Reset checkout and try again** usable while checkout is busy. The server message now identifies the active package, covered grades, expiry, renewal path and whether any grades in the requested package remain eligible. QA TypeScript and QA build completed successfully. |
| RP-06 | Clean payment lifecycle fixture | PASS | `scripts/seed-qa-payment-school.mjs` created/reused a separate fictional QA administrator and `QA Payment Lifecycle School`. Independent TLS-verified database checks confirmed one active admin membership and zero subscriptions, entitlements, trials and provider orders. A repeat seed remained clean. Credentials remain only in Git-ignored `.qa-test-credentials.json`. |
| RP-07 | Hosted checkout / provider settlement | READY FOR MANUAL QA | The clean account can now create a new ₹2,500 GST-inclusive Classes 3–5 monthly Test Mode order without overlap. Manual hosted checkout must stop before final payment submission until the owner gives an immediate Test Mode confirmation. |

## 2026-12-01 — QA Razorpay Test Mode captured-payment verification

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-13 | Genuine Test Mode order and provider payment | PASS | Read-only Razorpay Test Mode and TLS-verified QA inspection agree: the clean payment school has one INR ₹2,500 Classes 3–5 monthly Order with amount paid ₹2,500, one captured payment, and a matching local order/payment link. The Test Key prefix is `rzp_test_`; no real money was debited. |
| RP-14 | GST, subscription period and entitlement activation | PASS | The immutable QA quote records ₹2,118.64 before GST, ₹381.36 GST (18%), and ₹2,500 total. The active term starts 1 Dec 2026 and ends 1 Jan 2027. Active grades are exactly 3, 4 and 5. A real QA JWT was allowed for Classes 3–5 and denied for Classes 6–12. |
| RP-15 | Pending checkout audit record | PASS | The second Classes 3–5 record is a separate provider Order in `attempted` state with one attempt and ₹0 paid. It has no local captured payment, entitlement, start date or renewal date. It is an abandoned/failed checkout audit record, not a duplicate paid subscription. The QA UI now renders it under **Unfinished payment attempts** rather than alongside active coverage. |
| RP-16 | Duplicate-settlement protection | PASS | `scripts/test-qa-payment-replay.mjs` invoked the existing captured payment settlement inside a QA-only transaction and rolled it back. It resolved the existing subscription and created no additional payment or entitlement rows. |
| RP-17 | Browser receipt and provider-originated webhook delivery | PARTIAL / PENDING | The active card exposes **View payment receipt** and the rebuilt UI labels QA receipts as Test Mode, not commercial/GST tax invoices. Browser rendering still needs a manual click after the local server restart. The application callback and signature code are present, but an independent Razorpay Dashboard delivery-log confirmation is still required before classifying provider-originated webhook delivery/signature validation as PASS. |
| RP-18 | Teaching-plan timetable data integration | GAP RECORDED | The paid Teacher Planner can be opened, but its academic year, term, topic, week/session and duration fields are presently manual. It does not auto-populate from a saved timetable. This remains in the AI Programme improvement tracker and is not represented as complete functionality. |

## 2026-12-01 — QA session persistence and post-payment refresh investigation

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| AUTH-08 | Session persistence after application restart / hard refresh | PASS (isolated QA) | The browser client is configured with local storage, `persistSession: true` and `autoRefreshToken: true`. `scripts/test-qa-session-persistence.mjs` used the real QA payment administrator to persist a Supabase session, recreate the client (the browser-equivalent refresh boundary), restore the session, call `getUser`, and refresh the token successfully. No session-bypass or reduced-expiry setting was added. |
| AUTH-09 | Paid access after sign-out / sign-in | PASS (isolated QA) | `scripts/test-qa-paid-entitlements.mjs` signed the paid QA administrator out, signed in again, and reconfirmed Class 3 access. The active subscription and captured payment were unchanged. |
| AUTH-10 | Reported hard-refresh sign-in redirect | NO DEFECT REPRODUCED | A local QA server restart cannot invalidate a Supabase session stored in the browser's origin-scoped local storage. A Quick Tunnel hostname change, an InPrivate window close, explicit sign-out, browser storage clearing, or an expired/revoked refresh token legitimately requires sign-in. The reported redirect had no corresponding server error and could not be reproduced by the isolated session persistence test. Manual browser confirmation remains required. |
| AUTH-11 | Premature redirect hardening | PASS (QA build) | The authenticated route previously treated a transient network error from `auth.getUser()` as proof of sign-out. It now restores the persisted session first and invokes normal Supabase refresh only within 30 seconds of actual expiry. Sanitised console diagnostics record only `session_missing`, restore/refresh error, or near-expiry refresh—never tokens. Server-side bearer validation remains unchanged. Full TypeScript, focused ESLint and `npm run build:qa` passed; only the local QA server was restarted and both local/public `/auth` returned HTTP 200. |
| AUTH-12 | Browser refresh/navigation/idle matrix | PENDING MANUAL BROWSER EVIDENCE | The build-level correction and real session tests pass, but this chat cannot automate a user authentication dialog. Normal refresh, Ctrl+F5, route navigation, receipt return, another-tab and 5/15/30-minute idle checks remain to be observed in the existing signed-in browser session. |

## 2026-12-01 — Browser receipt evidence and acknowledgement-PDF facility

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-23 | Browser receipt and abandoned-order presentation | PASS (owner-operated QA browser) | Owner confirmed the active Classes 3–5 receipt displays payment reference, ₹2,118.64 before GST, ₹381.36 GST, ₹2,500 total, 1 Dec 2026–1 Jan 2027 coverage, and the QA Test Mode disclaimer. The unpaid attempt appears separately without entitlement. |
| RP-24 | Receipt PDF download | PASS (QA build) | Added a branded Syllabus Synk/RBIL payment-acknowledgement PDF. It displays verified payment values and explicitly identifies QA Test Mode documents as non-commercial. It deliberately omits GSTIN, address, SAC, and invoice numbering. Full TypeScript, focused lint and `npm run build:qa` passed; only the QA server was restarted and local/public `/auth` returned HTTP 200. Browser download/print/close interaction remains a final manual UI check. |
| RP-25 | Commercial receipt / GST invoice readiness | BLOCKED BY VERIFIED RBIL/CA DATA | `docs/SYLLABUS_SYNK_COMMERCIAL_RECEIPT_GST_INVOICE_READINESS.md` defines the required legal/tax data. No GSTIN, registered address, SAC code, invoice number or tax-invoice claim has been invented. |
| RP-26 | Provider-originated webhook delivery evidence | PENDING | Local signed callback/path validation and captured payment reconciliation pass. Razorpay Dashboard delivery log for the captured Test Mode payment remains the required independent evidence of genuine delivery; do not mark this PASS until that record is observed. |

## 2026-12-01 — Receipt isolation correction

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-27 | Full-page print defect | RECTIFIED | The owner correctly identified that the former `window.print()` printed the entire application page. **Print receipt** now opens a separate receipt-only A4 document, so navigation, pricing, pending attempts, Teacher Planner and Ask Synk AI cannot be printed. |
| RP-28 | Standalone downloadable PDF | PASS (structural QA) | **Download PDF** now creates a single-page A4 branded acknowledgement with the authorised school name, package, billing cycle, captured status, reference, long-format dates, INR GST breakdown, total, coverage and QA disclaimer. `scripts/test-payment-receipt-pdf.mjs` loaded the generated document and verified exactly one A4 page for the ₹2,500 captured QA fixture. |
| RP-29 | Portable INR rendering | PASS | The test exposed that PDF built-in fonts cannot encode the ₹ glyph. The downloadable PDF now writes `INR 2,500.00`, avoiding malformed output; the on-screen receipt continues to render ₹. |
| RP-30 | Print/Close/Download browser click-through | PENDING MANUAL BROWSER CONFIRMATION | Server receipt access remains tenant-scoped by subscription ID and organisation ID. The rebuilt QA server/tunnel is healthy; the final browser actions need one owner-operated confirmation. |
| RP-31 | Public compiled receipt asset | PASS | Fresh guarded QA build: `ai-education-premium-ke93G5Ms.js`, 01 Dec 2026 22:00:33 IST. Local and public QA SHA-256 both `576A55BE031DCD65F5495B70C4AAFDAB0CF5BDD9A66882697E3E79C636CEF7FD`; the public bundle contains Download PDF, Print receipt and Close receipt. The tunnel process targets only `127.0.0.1:3100`. |
| RP-32 | Public authenticated receipt click-through | NOT VERIFIED — computer-use boundary | Browser automation could not safely determine the current Windows browser URL, so no authenticated UI interaction was attempted. Owner confirmation of the three buttons and Download PDF remains the only receipt UI acceptance step. |
| RP-33 | QA route-manifest reload | PASS | After the 22:00 IST QA build, only the isolated port-3100 QA server was restarted (PID 9548) to load its current server manifest. Local and public `/auth` both returned HTTP 200; the Cloudflare hostname and private demo were not changed. |
| RP-34 | Public Download PDF and document inspection | PASS (owner-operated browser) | The active captured Classes 3–5 payment produced a single-page A4 pdf-lib acknowledgement. Owner independently confirmed branding, authorised school/subscription, captured reference/status, INR 2,500.00 total with ₹2,118.64/₹381.36 breakdown, 01 Dec 2026–01 Jan 2027 coverage, prominent Test Mode/non-commercial wording, no unrelated webpage content, and no layout defects. |
| DS-06 | Fresh production dependency audit | FAIL — release blocker | `npm audit --omit=dev --json` now reports 19 advisories: 6 critical, 7 high, 1 moderate, 5 low. Direct TanStack Start, Vite, Zod and AI SDK chains require a controlled upgrade. A dry-run remediation made no file or package change and yielded no safely reviewable automatic plan. |
| DS-07 | Isolated dependency remediation | PASS — unmerged candidate | Upgrade worktree uses TanStack Start 1.170.0, Vite 8.4.0, Zod 4.6.7 and reviewed transitive overrides (`browserslist` 4.29.6, `js-yaml` 5.5.0). `npm audit --omit=dev --json`: 0 critical, 0 high, 0 moderate, 4 low. TypeScript, ESLint and production build passed. QA/payment/browser regression and explicit merge approval remain required. |
| DS-08 | Upgrade-worktree QA runtime isolation | PASS (safeguard) / BLOCKED (runtime regression) | The worktree has no QA env, certificate or synthetic credentials. Its guard refuses injected variables without local `.env.qa`; no credential copy/link was made. Static gates pass, but QA-runtime regression awaits an approved isolated configuration mechanism. |
| QA-35 | Pricing/payment local regression | PASS | `scripts/test-pricing.mjs`: 23 groups pass, including immutable quote/GST math, captured-only settlement, tamper rejection, signed settlement, replay protection, expiry fail-closed, transitions, cancellation and approved combined/Complete School packages. |
| QA-36 | AI Classes RLS and scheduler regression | PASS | `scripts/test-ai-classes-rls.mjs` denies anonymous/cross-school/unassigned/Class 1–2 direct requests. `scripts/test-ai-curriculum-foundations.mjs` verifies draft Classes 3–12 scope, feasible Class 3/Class 12 scenarios and every shortfall period. |
| QA-37 | Active QA static gates | PASS | Full TypeScript, ESLint and guarded `npm run build:qa` passed. QA guard confirmed only `fkkbsehmjemlgjiayxny` and rejected the production target. |
| RP-35 | Receipt Print/Close browser actions | PENDING MANUAL BROWSER EVIDENCE | The downloadable PDF is accepted. Print isolation and Close behaviour require public authenticated UI observation; browser automation remains unavailable under the computer-use safety boundary. |
| RP-36 | Provider webhook delivery-log evidence | PENDING OWNER DASHBOARD EXPORT | Local callback signature/reconciliation tests pass; a Razorpay Test Mode Dashboard delivery entry for the captured payment is still required to establish genuine provider-originated delivery evidence. |
| RP-37 | Razorpay Test Mode webhook configuration | PASS (owner Dashboard review) | Correct QA Cloudflare URL is enabled; secret configured; 33 event types active, including payment.captured, order.paid and payment.failed. |
| RP-38 | Historical provider-delivery evidence | BLOCKED BY RETENTION / NO AUDIT LOG | Dashboard shows no delivery history beyond its documented retention window. Certificate-verified read-only QA inspection finds the payment captured at 2026-12-01T14:46:37.963361Z, but no webhook-audit table or signature/HTTP result fields exist; local QA logs contain no payment reference. Settlement is proven; provider-originated delivery is not. No replay was performed under the explicit no-replay restriction. |
| AUTH-13 | 5/15/30-minute browser session matrix | PENDING MANUAL BROWSER EVIDENCE | JWT/session unit and sign-out/sign-in persistence tests pass. Public-browser idle/refresh/tab observations remain necessary and cannot be inferred. |
| TP-01 | Paid Teacher Planner live provider generation | NOT EXECUTED — provider-cost boundary | Paid Class 3 access and Classes 6–12 denial pass using a real QA JWT. Live generation was not automatically invoked because it can use the configured AI provider; owner browser action or explicitly approved mock mode is required. |

| DS-09 | Security-candidate QA regression | PASS — isolated candidate, not merged | Candidate based on `d9dfa64` passed full typecheck, ESLint, production build, guarded QA build, 23 payment/pricing groups, AI Classes RLS, scheduler/curriculum regression, real-JWT QA RLS, session recreation/refresh, and paid Classes 3–5-only entitlement after reauthentication. Temporary QA config links were removed after the test; no QA credential was copied into the worktree. |
| DS-10 | Security-candidate audit and browser boundary | PASS / PARTIAL | Fresh production-only audit: 0 critical, 0 high, 0 moderate, 4 low. Browser bundle has zero `node:fs`/`node:path` references and source has zero `inputValidator` references. Authenticated public browser Print/Close, 5/15/30-minute idle observations, and live/mocked AI generation remain unverified. |
| GIT-09 | Main/repository reconciliation | PASS with hygiene follow-up | Local `HEAD` and `origin/main` both resolve to `d9dfa641c0a5388b8a7fd195a2010c846026c37b`; primary worktree is clean. The security candidate remains isolated and uncommitted. `d9dfa64` tracks QA/demo PID and tunnel-URL operational files; they contain no secret material but should be removed from version control in a separately approved hygiene change. |
| RP-39 | Durable webhook-audit migration | PASS — QA-only candidate | Additive forward migration `20261202000100_razorpay_webhook_audit.sql` applied to `fkkbsehmjemlgjiayxny` and recorded in its QA rehearsal ledger. The audit table is RLS forced, has no browser policy/grant, and retains no raw webhook payload or secret. |
| RP-40 | Controlled signature/audit fixture | PASS — simulated, no payment | Rebuilt candidate on temporary local port 3102: valid signed no-op event → 200/`processed`; repeat → 200 duplicate response without a second audit row; invalid signature → 400/`invalid_signature`. Captured-payment count stayed 1. This is not evidence of a new Razorpay-originated delivery. |
| DB-02 | Historical migration ledger mismatch | BLOCKED — compatibility review required | Full QA rehearsal correctly refuses historical checksum mismatch at `20260626000100_v2_phase1_foundation.sql`. A separate CRLF-only mismatch was resolved by normalising runner input to LF; the 20260626 difference was not altered. Owner-run production metadata/ledger exports must determine whether production carries the original or corrected history and define the safe forward-only sequence. |
| QA-38 | Post-audit local candidate regression | PASS | 23 payment/pricing lifecycle groups, AI Classes RLS, Classes 3–12 scheduler/curriculum and receipt-PDF checks all passed after the audit-route change. No provider transaction or captured-payment mutation occurred. |
| QA-39 | Post-audit real-JWT candidate regression | PASS | QA real-JWT RLS, session recreation/refresh, and paid entitlement tests passed again. Tests confirmed Classes 3–5 access only, Classes 6–12 denial, cross-school/anonymous denial and persistence after sign-out/sign-in. Temporary QA links were removed after execution. |
| AI-06 | Ask Synk provider-free contract | PASS | 16 synthetic provider cases passed without live provider calls or credentials, including redaction and safe public failure behaviour. |
| TP-02 | Teacher Planner provider-free integration | PASS | Feature flag, fail-closed curriculum approval, one/two/three-period inputs, schema and semantic cache-context tests pass. This does not replace a live provider/browser generation test. |
| REL-01 | Static homepage candidate | PASS — local artifact | `release/public-homepage/index.html` is self-contained, responsive and has no JavaScript/Supabase/Razorpay/checkout dependency. It presents Classes 3–12, approved pricing and draft disclaimers only. |
| REL-02 | Homepage-only production scope | GO FOR OWNER DEPLOYMENT APPROVAL | Proposed exact-root static Nginx location leaves the current application upstream, database, PM2 and payment routes untouched. Requires backup, public browser smoke test and separately approved Nginx deployment. |
| REL-03 | Original-domain functional demo | NO-GO | QA demo is verified; original-domain functional access remains blocked by production schema/ledger compatibility and synthetic-data isolation. |
| REL-04 | Live payments / full commercial release | NO-GO | Commercial/KYC/invoice controls, provider-originated live-safe evidence, production compatibility and owner approval remain incomplete. |

## 2026-12-01 — Dependency-security migration revalidation

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| DS-04 | Isolated framework/API upgrade validation | PASS (isolated worktree) | The separate `security/tanstack-vite-migration-20261130` worktree has no remaining `inputValidator` calls. Full TypeScript and production build completed after the controlled TanStack/Zod/Vite update. It has not been merged into the QA/demo tree. |
| DS-05 | Production dependency audit after upgrade | FAIL — release blocker | `npm audit --omit=dev --json` in that isolated worktree still reports 7 production dependency advisories (2 high, 1 moderate, 4 low; 0 critical). Do not merge/deploy the upgrade until the remaining high findings are traced, remediated and regression-tested. |
| DB-01 | Production schema and migration compatibility | BLOCKED | The owner-run read-only metadata and migration-ledger exports remain required. The approved scripts are prepared under `docs/qa`; no production connection or change was attempted. |
| AC-01 | Curriculum academic-source approval | BLOCKED | The Classes 3–12 curriculum remains draft pending named academic review/source approval. `docs/SYLLABUS_SYNK_AI_PROGRAMME_IMPROVEMENT_TRACKER.md` and `docs/SYLLABUS_SYNK_CURRICULUM_SOURCE_REVIEW.md` remain the source-review boundary; no official-alignment claim was added. |

## 2026-12-01 — Payment-lifecycle simulated regression (not additional provider transactions)

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-19 | Lifecycle and pricing regression | PASS (simulated) | `node --max-old-space-size=6144 scripts/test-pricing.mjs` passed 23 groups against a disposable local database. It covers captured-only activation, tampered amount rejection, signed-event handler behaviour, failed payment no-access, payment replay idempotency, expiry fail-closed, annual transition queued after monthly expiry, cancellation-term handling, and cross-school denial. |
| RP-20 | Approved package coverage | PASS (simulated) | The same suite verified Classes 3–8 ₹5,500/₹55,000, Classes 3–10 ₹8,500/₹85,000, Classes 3–12 ₹11,500/₹1,15,000, and the annual-only ₹85,000 Complete School package. The special bundle rejects monthly billing and grants Classes 3–12 only after captured settlement. |
| RP-21 | Curriculum/timetable and payment-boundary regression | PASS (simulated) | `scripts/test-ai-curriculum-foundations.mjs` and `scripts/test-ai-classes-rls.mjs` passed: Classes 3–12 boundaries, schedule shortfall visibility, and anonymous/cross-school/unassigned/direct Classes 1–2 requests are denied. |
| RP-22 | Further genuine Test Mode lifecycle transactions | PENDING OWNER CONFIRMATION | Monthly renewal, annual payment, transition payment, cancellation, refund, and Complete School checkout require additional hosted Test Mode submissions or provider events. They have not been initiated automatically. |

## 2026-12-01 — QA recovery after local power interruption

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-08 | Local QA recovery | PASS | Working tree changes, QA scripts, ignored QA environment and root certificate remained present after the interruption. The isolated QA server was restarted on local port 3100 only. The private payment-disabled demo was not restarted or reconfigured. |
| RP-09 | Fresh QA callback | PASS | A new Cloudflare Quick Tunnel now routes only to the isolated QA server. QA guard, TLS fixture inspection and public `/auth` health check all passed. The Razorpay Test Mode callback URL changed as expected after the power interruption and must be updated manually before provider-originated webhook validation. |
| RP-10 | Clean payment account recovery | PASS | The existing `QA Payment Lifecycle School` and its existing fictional administrator were retained. QA database inspection confirmed zero subscriptions, entitlements, trials and provider orders; no account or credential was regenerated. |

## 2026-12-01 — Razorpay Test Mode failed-payment validation

| ID | Task | Status | Evidence / release effect |
| --- | --- | --- | --- |
| RP-11 | ₹2,500 Classes 3–5 monthly order and hosted checkout | PASS | Clean QA administrator selected Classes 3–5 monthly. The rendered quote showed ₹2,118.64 base, ₹381.36 GST and ₹2,500 total. Razorpay Test Mode hosted checkout opened using the configured QA Test key. |
| RP-12 | Failed-payment handling | PASS | The Razorpay card authorisation page timed out and returned a failed-payment screen. Read-only QA and Test Mode provider inspection found one provider attempt, `amount_paid=0`, no captured payment row, no active entitlement, and a `pending_payment` quote with no start/renewal dates. This proves the failed attempt did not grant access. |
| RP-12a | Checkout recovery after failure | PASS | Owner dismissed the Razorpay checkout. The QA page restored **Continue to secure payment** rather than leaving the disabled “Opening secure checkout…” state. |
| RP-13 | Provider-originated webhook / successful settlement | PENDING | No successful payment occurred, so no signed provider webhook, receipt, settlement, expiry or duplicate-event result exists yet. Continue with a documented Test Mode success flow only after checkout recovery is confirmed. |
