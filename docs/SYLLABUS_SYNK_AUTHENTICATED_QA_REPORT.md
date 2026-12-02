# Syllabus Synk Authenticated QA Report

**Status:** BLOCKED — isolated Auth/PostgREST environment unavailable.  
**Scope:** Synthetic accounts only; never production identities or data.

## Environment feasibility

| Prerequisite | Result | Evidence |
| --- | --- | --- |
| Docker Desktop / Docker Engine | BLOCKED | `docker` and `docker-compose` are absent. |
| WSL 2 distribution | BLOCKED | `wsl.exe` is present but no Linux distribution is installed. |
| Supabase CLI | BLOCKED | `supabase` is absent. |
| PostgreSQL client | BLOCKED | `psql` is absent. |
| Repository config | PASS | `supabase/config.toml` exists with a project identifier; it must not be used to connect tests to production. |
| Disk | PASS | C: has approximately 23.7 GiB free. |

The recommended test environment is local Supabase with Docker Desktop/WSL 2 and the Supabase CLI. It is free for local use; no paid cloud service is needed. A separate free Supabase cloud project is only a fallback if local virtualisation cannot be enabled; it must be an independently created project with test-only credentials and no production links.

## Required role scenarios

| Role | Required checks | Current status |
| --- | --- | --- |
| Platform super admin without school | Sign-in, `/ai-education-premium` platform workspace, Admin, Company CRM, no school-scoped data. | NOT TESTED in browser; focused local resolver test PASS. |
| School admin | Onboarding, programme setup, Class 3/12 scheduling, persistence/reopen/reschedule, subscriptions/read-only checkout, reporting. | NOT TESTED in browser. |
| Assigned teacher | Read assigned plans; training/delivery/evidence/portfolio/assessment only for assigned school/grade. | NOT TESTED in browser. |
| New no-school user | Sign-in and working onboarding path; no false retry/dead-end. | NOT TESTED in browser; focused local resolver test PASS. |
| Unauthorised / other-school user | Admin denial, known-ID cross-school read/write denial, organisation move denial, retired endpoints denied. | NOT TESTED with JWT; disposable PGlite tests PASS. |

## Browser evidence required after stack setup

Capture non-sensitive screenshots and console/network summaries for registration/login, navigation, persistence, all named role actions, Classes 3 and 12, Class 1–2 denials, 51 legacy handler denials, Ask Synk mocked-provider response/error handling, e-book catalogue coming-soon buttons, and payment sandbox/no-charge validation. Record browser/version, migrations applied, synthetic account labels only, request status codes, and resulting database state.

## Resume commands after prerequisites are installed

```powershell
cd C:\Users\HP\Syllabus-Synk
supabase start
supabase db reset
```

Run only against the local stack, seed fictional users/data, then execute the role matrix. Do not run `supabase link`, `supabase db push`, or use production environment values.

See [local infrastructure assessment](SYLLABUS_SYNK_LOCAL_SUPABASE_SETUP.md) before enabling WSL, Docker or the Supabase CLI.

**Revised environment:** cloud QA is preferred because local virtualisation was declined. Browser tests remain BLOCKED until a separate free QA project is approved, created and configured with fictional users. The production project reference must be rejected by all QA bootstrap/migration scripts.

QA configuration guard added: `scripts/assert-qa-supabase-target.mjs` accepts only project `fkkbsehmjemlgjiayxny` and rejects production before any QA script proceeds.

## Cloud QA update — 2026-11-29

Database infrastructure is now **PASS**: strict TLS-connected QA PostgreSQL, replayed schema and RLS metadata are available. Browser/JWT role scenarios remain **NOT TESTED** until fictional Auth accounts are seeded and the local application is started using `npm run build:qa` / `npm run start:qa`. Do not treat the migration rehearsal as a substitute for browser or real-session isolation proof.

## Cloud QA execution update — 2026-12-02

**PASS:** fictional accounts are now seeded in the isolated project and real-JWT tests confirm own-school access, School A/B cross-school denial, teacher administrative-write denial, direct superadmin school-data denial, anonymous denial, session recreation/refresh, and paid Classes 3–5-only access after reauthentication. The QA guard, Session-pooler host, certificate chain and hostname checks restrict tests to `fkkbsehmjemlgjiayxny`; temporary test configuration links are removed after candidate runs.

**PASS (owner-operated browser):** sign-in/workspace and captured-payment receipt/PDF verification have been completed on the isolated QA URL. **PENDING:** public-browser Print receipt/Close receipt interaction and the 5/15/30-minute multi-tab idle-session matrix. **NOT EXECUTED:** live AI-provider generation; provider-free Ask Synk and Teacher Planner contracts pass separately. Do not interpret these results as production evidence.
