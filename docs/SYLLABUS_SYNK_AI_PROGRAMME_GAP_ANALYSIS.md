# Syllabus Synk AI Programme Gap Analysis

**Scope:** Phase 1–2 local audit, 30 November 2026.  
**Decision:** no gap below is silently treated as complete merely because a form or table exists.

| Priority | Gap / risk | Evidence | Recommended next action | Owner decision needed? |
| --- | --- | --- | --- | --- |
| P0 | Production release remains blocked by merge approval for the isolated security candidate, genuine provider-originated webhook evidence, production schema/ledger comparison (including historical checksum compatibility), browser acceptance, and academic approval. | `PROJECT_STATUS.md`; final execution tracker. | Complete each existing release gate before production deployment. | Yes: deployment only after evidence review. |
| P0 | The timetable date preview could differ from the dates the administrator entered. | Reproduced by a December–March regression scenario. | **Corrected locally**; execute browser/regression testing before release. | No. |
| P1 | Holiday/closure entry accepts ISO dates only; it is not a calendar/range picker and has no holiday import. | `AiCurriculumCatalogue.tsx`. | Design a calendar/range model with validation, official/local holiday provenance and audit history. | Yes: calendar scope and data source. |
| P1 | The scheduler has no teacher availability, room/device constraints, conflict detection, cancellation or affected-lesson rescheduling workflow. | Scheduler inputs are only dates, weekdays, periods, duration and unavailable dates. | Specify a scheduling domain model and conflict policy before implementation. | Yes: operational scheduling policy. |
| P1 | Readiness, consent and tool safety UI records preset statements rather than structured evidence, reviewers, renewal dates or incidents. | `ai-programme.tsx` fixed one-click actions. | Define evidence requirements, reviewer roles, retention and incident workflow. | Yes: governance/retention policy. |
| P1 | Leadership reporting is only aggregate counts. | Leadership view in `ai-programme.tsx`. | Define school-leader metrics, shortfall/exceptions, export format and access scope. | Yes: reporting specification. |
| P1 | Delivery/portfolio workflows use organisation membership, not a verified teacher-to-class assignment in the programme route. | `ai-programme.functions.ts` membership helper. | Confirm teacher assignment policy and add server-side assignment checks if required. | Yes: assignment model. |
| P1 | Source registry is disabled/unavailable until reviewed source records are configured; curriculum is still draft. | `CurriculumSourceRegistry.tsx`; `ai-curriculum-registry.ts`. | Complete source verification, rights review and academic sign-off before describing alignment externally. | Yes: academic approval. |
| P2 | No saved-search/filter/export or audit timeline for delivery/portfolio evidence. | Workspace returns lists but UI shows only counts. | Prioritise after privacy/retention requirements are approved. | Yes: reporting/data retention. |
| P2 | Teacher-facing programme guidance is mostly buttons and fields, with limited inline explanation of why each record is needed. | Current route copy. | Produce a role-specific guide and contextual help after workflows are settled. | No for draft documentation; yes for final content approval. |

## Not authorised for ad-hoc implementation

The following require a design decision and must not be solved with a local UI-only patch: making school holidays authoritative, importing calendar data, teacher availability storage, student identity/guardian access, board-alignment claims, incident handling, data retention and production migration execution.
