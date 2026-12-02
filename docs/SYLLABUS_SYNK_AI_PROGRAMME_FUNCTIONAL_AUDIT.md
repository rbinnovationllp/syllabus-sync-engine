# Syllabus Synk AI Programme Functional Audit

**Scope:** local repository review and isolated-QA evidence only, 30 November 2026.  
**Product status:** Classes 3–12 only; `2026-27-draft-1` curriculum remains **draft pending academic approval**. This audit does not certify production deployment or academic approval.

## Evidence reviewed

- `docs/SYLLABUS_SYNK_AI_ONLY_FINAL_PRD.md`
- `src/routes/_authenticated/ai-programme.tsx`
- `src/components/AiCurriculumCatalogue.tsx`
- `src/lib/ai-programme.functions.ts`
- `src/lib/ai-curriculum-registry.ts`
- `src/components/CurriculumSourceRegistry.tsx`
- `supabase/migrations/20261127000100_ai_curriculum_scheduler_foundation.sql`
- `supabase/migrations/20261128000100_ai_timetable_persistence.sql`
- Existing isolated-QA real-JWT/RLS and private-demo evidence in `docs/SYLLABUS_SYNK_FINAL_EXECUTION_TRACKER.md`.

## Functional inventory

| Area | User purpose | Roles | Persistence and control | Audit result |
| --- | --- | --- | --- | --- |
| Programme setup | Record country, board, language, delivery model, active grades and calendar context. | School administrator only. | `ai_programme_profiles`; server function resolves the organisation from verified membership, not client input. | Implemented. The form is clear but lacks a completion checklist or review history. |
| Curriculum catalogue | View the draft Class 3–12 course sequence and year-end outcome. | Authenticated school members. | Local versioned registry; server-side grade boundary remains 3–12. | Implemented and correctly labelled draft. It is not proof of board approval. |
| School session | Save an academic session for scheduling. | School administrator only. | `ai_school_sessions`; validated server-side. | Implemented. Session name and start/end native date fields are visible. |
| Timetable preview/save/reopen/regenerate | Assess feasibility, save/reopen a timetable and show every shortfall period. | Members may read; school administrators save/regenerate. | `ai_class_schedule_configs`, `ai_timetable_periods`, atomic `save_ai_timetable` RPC. | Implemented. A confirmed date-range defect was rectified in this pass; see below. |
| Readiness and consent | Record readiness milestones and consent/control states. | School administrator only. | `ai_programme_readiness_checks`, `ai_programme_consents`. | Implemented as one-click status records. It needs richer evidence/review ownership before a broad school rollout. |
| Teacher training and tool safety | Record staff training and a safe-tool review. | Any member records own training; administrator records tool review. | `ai_teacher_training_records`, `ai_tool_safety_reviews`. | Basic implementation. Current UI creates fixed demonstration values rather than collecting a structured review. |
| Delivery evidence | Record a class activity and safety note. | Authenticated school member. | `ai_classroom_delivery_evidence`, organisation-scoped RLS. | Implemented. Assignment-to-class verification is not represented in the UI/workflow. |
| Portfolio and assessment | Record pseudonymous learner evidence and rubric level. | Authenticated school member. | `ai_student_portfolios`, `ai_student_assessments`, organisation-scoped RLS. | Implemented with data-minimising student reference text. It is not a student/guardian login feature. |
| Leadership view | View aggregate delivery, portfolio and training counts. | Authenticated school member. | Calculated from the signed-in school workspace query. | Basic aggregate view only; no exception/action export, period coverage or audit report. |
| Curriculum sources | Inspect source editions/citations where configured. | Authenticated users. | Read-only registry, feature flag/configuration dependent. | Safely communicates unavailable/disabled status and avoids approval claims. Verified source data is not yet available in the current workspace. |

## Confirmed timetable discrepancy and rectification

### Root cause

The catalogue preview previously used `standardIndianSession(startYear)` whenever the administrator had not yet saved a session. A visible unsaved range of **1 December 2026–31 March 2027** was therefore assessed as **1 April 2026–31 March 2027**. This could display 53 potential weekly periods instead of the actual 18 in the selected date range.

### Local correction

`src/components/AiCurriculumCatalogue.tsx` now:

1. uses the selected saved session, or the exact visible unsaved start/end dates, as the preview input;
2. displays the active timetable date range and explicitly states whether it comes from a saved session or unsaved preview;
3. provides native calendar date fields with end-date minimum validation;
4. lets administrators choose teaching weekdays rather than silently assuming Monday–Friday; and
5. prevents save when no teaching day is selected.

The server continues to recalculate the timetable from its saved session range and rejects out-of-range, incomplete or malformed period data. `save_ai_timetable` replaces a prior timetable in one database transaction, so an error rolls back instead of leaving an incomplete replacement.

### Verification

`node scripts/test-ai-curriculum-foundations.mjs` passed after a new regression scenario verified that 1 December 2026–31 March 2027 with one teaching period per week produces 18 available periods and a shortfall, not a substituted April–March result. Focused ESLint passed for the changed component, scheduling library and test.

## Role and safety observations

- Organisation identity is resolved from `org_members` using the authenticated user, rather than a client-supplied school ID.
- The existing QA suite records cross-school denial for known timetable records and teacher denial for organisation administration.
- The current UI does not expose student or guardian sign-in, consistent with the PRD.
- The catalogue and programme screens state that draft/supplementary content is not board-approved or certified.

## Audit limits

This is not a live-production or completed classroom-process audit. The owner-run production schema export, genuine Razorpay Test Mode lifecycle proof, academic curriculum approval and full browser regression after the change remain separate gates.
