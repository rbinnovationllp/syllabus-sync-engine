# Syllabus Synk Database Migration Plan

**Status:** Draft — do not apply to production.  
**Audit date:** 28 November 2026  
**Scope:** AI-only Classes 3–12 release.

## Evidence and safety boundary

Production is at application commit `74fd8cd…`. Zero-row read-only Supabase REST checks confirmed that the November programme and scheduler tables return `404`. Existing Premium endpoints returned `403`; that proves neither their effective RLS policies nor the applied migration ledger. No production SQL, migration, backup, or data query was run.

All migration work must be rehearsed first against a synthetic isolated database. Take and verify a recoverable production database backup before any future production migration. Application rollback does not reverse schema or data changes.

## Execution order and assessment

| Order | Migration | Classification | Main objects / controls | Compatibility, risk and recovery |
| ---: | --- | --- | --- | --- |
| 1 | `20261021000100_curriculum_source_registry.sql` | Additive metadata | `curriculum_sources`, editions and associated source metadata. | Does not change existing billing/identity rows. Validate references and RLS on staging. Forward recovery: correct metadata with a follow-up migration. |
| — | `20261022000100_curriculum_governance_PROPOSED.sql` | **Do not apply** | Proposed governance/adoption/capacity tables. | Header explicitly requires security review, supporting functions, RLS and rollback design. Exclude from this release. |
| 2 | `20261108000100_ai_classes_launch_workflows.sql` | Additive | Programme profiles, readiness, consent, tool-safety reviews, teacher training, classroom evidence, portfolios and assessments; RLS enabled and membership/admin policies created. | Production tables are absent. Depends on existing `organizations`, `schools`, `org_members`, `auth.users` and Premium teaching plans. No historical rows are rewritten. Test privileges, foreign keys and all role writes. |
| 3 | `20261108000200_ai_classes_launch_rls_hardening.sql` | Security-changing / forward only | Class 3–12 functions and triggers, `premium_has_class`, policy replacements for launch tables and Premium teacher assignments. | Requires workflow tables and existing Premium tables/functions. Historical Class 1–2 records remain stored but must not create new access. RLS mistakes are a release blocker; test anonymous, cross-school, teacher and organisation-move denial using real JWTs. Recovery is a reviewed corrective migration, never policy removal by guesswork. |
| 4 | `20261108000300_retire_pre_class_3_ai_packages.sql` | Data update, non-destructive | Marks catalogue packages containing Class 1 or 2 inactive and unfeatured. | Historical subscriptions, receipts, entitlements and package rows remain. Locks may occur while updating the catalogue; take a catalogue snapshot and test renewal/entitlement behaviour. Forward recovery: a reviewed targeted catalogue correction, not restoration of retired offers. |
| 5 | `20261108000400_ai_classes_3_to_12_pricing.sql` | Additive plus controlled catalogue updates | Adds permitted billing-interval column/constraint, approved INR band prices, `classes_3_12_school` annual INR bundle, quote/trial validation functions. | Depends on Premium catalogue/subscription tables and migration 4. Designed to preserve paid terms, receipt metadata and historical payments. Test quote, checkout rejection for invalid bundle interval/currency, receipt snapshot and renewal with synthetic rows. Potential catalogue-row locks only. |
| 6 | `20261127000100_ai_curriculum_scheduler_foundation.sql` | Additive | Curriculum versions/chapters, school sessions, schedule configurations and feasibility runs; member/admin RLS. | Production scheduler tables are absent. Grades constrained 3–12. Depends on organisations/membership helpers. Test existing application compatibility because old production app lacks these tables. |
| 7 | `20261128000100_ai_timetable_persistence.sql` | Additive plus scheduler data normalization | `ai_timetable_periods`, RLS, atomic `save_ai_timetable` function; normalises null `section_name` in scheduler configurations. | Must follow migration 6. The `section_name` update/NOT NULL change can lock scheduler configuration rows; those tables are currently absent in production, reducing legacy-row risk but requiring staging proof. Atomic save preserves the old timetable on validation failure. |

## Required rehearsal data and assertions

Use only synthetic records:

- Two schools; a platform super admin with no school; one school admin; assigned and unassigned teachers; a new non-member; and an unauthorised user.
- Current-style Premium catalogue, subscription, entitlement, assignment, quote, payment and receipt rows, including historical Class 1–2/mixed-package rows.
- Classes 3 and 12 schedule/lesson data, plus rejected Class 1–2 attempts.

Assert table/function creation; RLS policy effects with actual Auth/PostgREST JWTs; quote/receipt snapshot preservation; historical records unchanged; atomic failed timetable save; cross-school read/write denial; and old-app compatibility only where schema calls are additive.

## Production decision gate

Production migration remains **BLOCKED** until all of these are available: a confirmed applied-migration ledger; controlled database backup/restore procedure; successful isolated rehearsal timings and logs; approved forward migration list; RLS/JWT evidence; and an owner-authorised maintenance/cutover plan.

### 2026-12-02 — Webhook audit and ledger compatibility finding

`20261202000100_razorpay_webhook_audit.sql` is an additive, forward-only candidate migration. It creates a payload-minimised, RLS-forced webhook audit relation and must be ordered after the Premium billing base migration. It does not mutate subscriptions, payments, entitlements or historical provider records.

The full QA rehearsal encountered a recorded checksum mismatch for `20260626000100_v2_phase1_foundation.sql`. A separate earlier mismatch was proven to be Windows CRLF versus LF bytes only and the rehearsal runner now hashes/executed normalized LF content; the 20260626 mismatch remains unresolved and must **not** be reconciled by modifying historical migration files or ledger rows. The production read-only exports must establish the actual ledger version/checksum before any forward-only production sequence is approved.

The local rehearsal prerequisite assessment is recorded in [SYLLABUS_SYNK_LOCAL_SUPABASE_SETUP.md](SYLLABUS_SYNK_LOCAL_SUPABASE_SETUP.md). Do not link a local CLI to production.

The approved direction is now a separate free Supabase Cloud QA project, not local Docker. Before every QA migration, assert the exact QA project reference and reject the production reference `cpldkanbxcyzcedzvaoa`; use synthetic data only.

## 2026-11-29 QA rehearsal evidence

**PASS.** The isolated `fkkbsehmjemlgjiayxny` database was verified over the Session pooler with the Supabase root certificate, strict hostname verification and read-only identity query before execution. `scripts/rehearse-qa-migrations.mjs` replayed 82 approved files with checksum recording in QA-only schema `qa_verification`; proposal-only `20261022000100_curriculum_governance_PROPOSED.sql` was excluded. A second run reported `applied=0; previously_verified=82`.

Required launch tables, their RLS flags, policy metadata and `save_ai_timetable`, `premium_has_class`, `is_org_member`, and `has_role` were verified. Two repository defects were corrected for replay: a leading UTF-8 BOM in `20260626000100_v2_phase1_foundation.sql`, and a trailing comma before `ON CONFLICT` in `20260626000300_crm_expansion.sql`. Role/JWT RLS proof, synthetic historical-record preservation, and browser workflow proof remain required before any production consideration.
