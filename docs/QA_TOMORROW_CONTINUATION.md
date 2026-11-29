# QA Continuation Checklist — 30 November 2026

Status at handoff: **QA demonstration operational; production remains NO-GO.**

## Preserve first

- Baseline commit: `b49d80a`.
- Keep the current working tree intact. Do not use `git reset`, `git checkout --`, `git clean`, or `git stash`.
- QA-only configuration and fictional credentials are Git-ignored. Do not copy their values to documentation, source code, browser bundles, or chat.
- Production Supabase, VPS, PM2, Nginx, DNS, live Razorpay, and production credentials remain out of scope unless separately approved.

## Exact starting point

Open PowerShell in `C:\Users\HP\Syllabus-Synk` and run:

```powershell
git status --short
npm run build:qa
```

If the local QA server is not already listening on port 3100, start it in a separate PowerShell window:

```powershell
Set-Location C:\Users\HP\Syllabus-Synk
npm run start:qa
```

If the temporary Cloudflare Quick Tunnel has ended, start it in another window:

```powershell
& 'C:\Users\HP\Downloads\cloudflared.exe.exe' tunnel --url http://localhost:3100
```

Use the new temporary HTTPS URL printed by Cloudflare; never configure it as a production URL.

## Ordered work list

1. **Final visual verification — QA demo**
   - Verify desktop and mobile layouts on the temporary URL.
   - Check the compact mobile header, More menu, keyboard focus, accessible labels, dashboard links, and Ask Synk AI placement.
   - Confirm no JavaScript asset is 404 and capture sanitised screenshots.

2. **Registration, authentication and workspace switching — QA only**
   - Test sign-up, confirmation/redirect behaviour, sign-in, sign-out, post-login redirect, users with and without a school membership, and the intended school/workspace selection flow.
   - Inspect console and network failures with secrets redacted.

3. **Razorpay Test Mode — genuine isolated payment**
   - Keep `DEMO_DISABLE_ONLINE_PAYMENTS=true` for the principal demo unless explicitly changing to the controlled payment-test session.
   - Use only the QA Test Mode key pair, a fictional school, and a Test Mode payment.
   - Test representative approved packages, including rejection of a monthly Complete School request.

4. **Razorpay webhook validation**
   - Confirm the temporary QA HTTPS endpoint and server-only webhook secret.
   - Verify Razorpay-originated signed webhook delivery, duplicate-event protection, failed payment handling, and tamper resistance.

5. **Entitlements and lifecycle**
   - Verify activation, grade coverage, receipt snapshot, expiry, manual renewal and fail-closed access for active, inactive and expired QA subscriptions.
   - Verify cross-school payment and entitlement isolation using real QA JWTs.

6. **Production migration compatibility — read-only owner action**
   - Have the owner run the reviewed metadata exports in the production Supabase SQL Editor:
     - `docs/qa/PRODUCTION_SCHEMA_METADATA_EXPORT.sql`
     - `docs/qa/PRODUCTION_MIGRATION_LEDGER_EXPORT.sql`
   - Analyse only metadata results locally. Do not apply a production migration.

7. **Final security and readiness gates**
   - Re-run relevant real-JWT RLS/cross-school tests, full TypeScript, ESLint, production build, pricing/entitlement tests, secret-leak checks, legacy-handler retirement tests, and the authenticated browser suite.
   - Update `PROJECT_STATUS.md`, `docs/SYLLABUS_SYNK_FINAL_EXECUTION_TRACKER.md`, and the final readiness report with PASS, FAIL, BLOCKED, or NOT TESTED evidence.

8. **Controlled production deployment — only after explicit owner approval**
   - Require every mandatory QA and migration-compatibility gate to pass first.
   - Follow `docs/SYLLABUS_SYNK_RELEASE_DEPLOYMENT_PLAN.md`; take a backup, verify the forward-only migration sequence, use a release directory, preserve secrets, smoke-test the live domain, and retain a rollback path.

## Current blockers

- Final mobile visual capture is pending because browser automation reached its usage limit; the QA build, source and HTTP asset checks passed.
- Genuine Razorpay Test Mode payment and provider-originated webhook tests remain unexecuted.
- Production migration compatibility is blocked pending the owner’s read-only production metadata exports.
- Production deployment remains unauthorised and unsafe until those gates pass.
