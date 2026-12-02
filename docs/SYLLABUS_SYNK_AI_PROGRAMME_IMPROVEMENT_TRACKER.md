# Syllabus Synk AI Programme Improvement Tracker

| ID | Improvement | Status | Evidence / next gate |
| --- | --- | --- | --- |
| AP-01 | Keep schedule preview dates identical to the dates currently displayed to the administrator. | **Implemented locally** | `AiCurriculumCatalogue.tsx`; regression in `scripts/test-ai-curriculum-foundations.mjs`. |
| AP-02 | Make teaching weekdays explicit instead of assuming Monday–Friday. | **Implemented locally** | Checkbox controls persist through the existing `save_ai_timetable` path. |
| AP-03 | Preserve prior timetable if replacement fails. | **Implemented previously; regression evidence retained** | Atomic RPC in `20261128000100_ai_timetable_persistence.sql`; scheduler migration test. |
| AP-04 | Date range/holiday calendar UI, school closures and instructional-day policy. | **Planned** | Requires approved data model and school-calendar rules. |
| AP-05 | Teacher availability, workload, room/device constraints and conflict detection. | **Planned** | Requires scheduling architecture decision. |
| AP-06 | Structured readiness, consent, tool-safety evidence and incident workflow. | **Planned** | Requires governance, retention and reviewer policy. |
| AP-07 | Leadership exception reporting, coverage dashboard and export. | **Planned** | Requires reporting specification. |
| AP-08 | Approved curriculum source records, chapter mapping and academic review. | **Blocked** | Academic owner must approve source evidence; no board-approved claim until then. |
| AP-09 | Production release readiness. | **NO-GO** | Security candidate is validated but unmerged; remaining blockers include public-browser acceptance, genuine provider delivery evidence, production ledger/schema comparison, academic approval and owner deployment approval. |
