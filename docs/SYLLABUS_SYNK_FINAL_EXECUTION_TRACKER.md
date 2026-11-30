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
| GD-2 | Payment disablement | PASS | Demo-only `.env.demo` strips `RAZORPAY_*`, sets `DEMO_DISABLE_ONLINE_PAYMENTS=true`, and sets mock payment mode. `npm run test:demo-lockdown` passed. The live demo disables checkout; every premium payment mutation is server-blocked; `POST /api/public/razorpay/webhook` returned HTTP 404. |
| GD-3 | Meeting workflow rehearsal | PASS | On the Cloudflare demo URL, the demo administrator reached the dashboard without the school-profile dead end, opened the draft Class 3–12 programme catalogue, saved/reopened an April–March Class 6 timetable, and regenerated it at zero capacity. The result displayed 0 scheduled and all 36 unscheduled periods. |
| GD-4 | Cross-school isolation | PASS | `npm run test:demo-isolation` used a real School B JWT and was denied read access to known School A timetable configuration and period IDs. |
| GD-5 | Ask Synk AI demo scope | PASS | On the deployed demo URL, Ask Synk responded to a purchase question by explicitly declining payments, trials, and purchases, then offered Class 3–12 curriculum/lesson guidance. |
| GD-6 | Demo readiness decision | PASS | **READY FOR GUIDED DEMO** only. The local base revision is `0a347ad` with uncommitted QA-demo safeguards; production rollout stays pending. |
| GD-7 | Deferred commercial and production gates | DEFERRED | Genuine Razorpay Test Mode settlement/webhook lifecycle, paid-entitlement expiry/renewal, production schema-ledger comparison, final production technical gates, academic approval, and owner-approved deployment remain outside this demo release. |
