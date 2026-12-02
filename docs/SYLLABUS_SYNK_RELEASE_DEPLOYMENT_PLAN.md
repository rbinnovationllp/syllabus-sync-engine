# Syllabus Synk Release Deployment Plan

**Status:** Preparation only — no execution authorised.  
**Current live revision:** `74fd8cd…`  
**Candidate baseline:** `e51e483…` plus the reviewed uncommitted Super Admin/CRM rectifications.

## Recommended strategy

Choose **Option A: build in a compatible Linux environment outside the VPS, transfer a verified artefact to a parallel VPS release directory, and perform a PM2-only cutover after staged checks.**

The VPS has 1 vCPU, 3.8 GiB RAM, no swap and 44 GiB free. Its disk can hold a parallel release and backup, but a full production build there is unnecessarily slow/risky. Do not transfer Windows `node_modules`; build in Linux with the locked dependency set or install Linux dependencies in the new VPS release directory only after separate approval. VPS upgrade is not required for this deployment method.

## Future approved sequence

1. Review/commit only the application rectifications, tests and reports. Exclude keys, `.env`, generated output, recovery utility and unrelated files. Push the immutable approved commit.
2. Verify isolated migration rehearsal, production migration ledger and database backup/restore plan. Apply no migration until separately authorised.
3. On the VPS, create root-only timestamped backups of the current application directory, build, PM2 dump, Nginx site file and environment file **as data**. Keep PM2 dump/secret backups mode `600`. Record the current commit.
4. Create a new timestamped release directory. Clone/transfer the approved commit or Linux-built artefact. Verify checksums, entrypoint and environment-variable names only; never source `.env`.
5. Install Linux dependencies or place a Linux-compatible build in that release directory. Verify local HTTP without replacing the running PM2 application.
6. Apply only reviewed forward database migrations in the recorded order after verified database backup. Stop on any failure; application rollback does not roll back schema.
7. During an approved window, update only PM2 `syllabus-synk` to use the prepared entrypoint. Confirm PM2 online, dump `600`, localhost/public HTTP 200 and Anthropic variable presence without printing it.
8. Run role-based authenticated smoke tests, AI Classes 3–12, retired-route denial, checkout view without payment, e-book links, and Ask Synk AI. Save PM2 only after all checks pass.

## Rollback triggers and actions

Trigger application rollback for PM2 failure, HTTP failure, missing Anthropic configuration, broken login/role isolation, failed Class 3–12 guard, retired route access, or failed Ask Synk response. Restore the prior PM2 definition/application directory and verify both HTTP endpoints. Database migration failure requires its own pre-approved forward-recovery or restored-backup procedure; never assume an application rollback reverses database changes.

Expected prepared cutover interruption: roughly 30–120 seconds. Migration time is unknown until the isolated rehearsal records it.

The owner selected a separate free Supabase Cloud QA project rather than local Docker. It is a pre-production validation environment only and must never be repurposed as production.

### 2026-12-02 readiness update

Cloud QA migration/JWT/RLS/payment-receipt rehearsal is now materially complete, including the new forward-only webhook-audit migration. This does not clear deployment: the production migration ledger/schema metadata export is still required, and the QA full runner has an unresolved historical checksum difference at `20260626000100_v2_phase1_foundation.sql`. Treat that as a forward-migration compatibility blocker until the production export determines its ledger state.

Before any approved cutover, merge only an owner-reviewed security candidate, remove tracked operational PID/tunnel files in a separate approved hygiene change, verify browser acceptance/AI generation evidence, obtain academic review, then follow the existing backup/cutover/rollback sequence. No production command is authorised by this plan.
