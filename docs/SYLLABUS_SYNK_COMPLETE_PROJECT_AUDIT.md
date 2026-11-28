# Syllabus Synk Complete Project Audit

**Status:** local evidence audit, 27 November 2026. No production system was changed.

## Product boundary

The target product is teacher-led AI education for Classes 3–12: curriculum, annual scheduling, classroom delivery, evidence, assessment, leadership reporting, and AI Classes subscriptions. It is not a general subject-planning product.

| Area | Evidence | Finding | Action/status |
| --- | --- | --- | --- |
| AI programme workflow | `src/routes/_authenticated/ai-programme.tsx`, `src/lib/ai-programme.functions.ts` | Programme profile, readiness, consent, training, delivery, portfolios, assessment and reporting are retained. | Retain. |
| Grade boundary | `src/lib/ai-programme.functions.ts`, `scripts/test-ai-only.mjs` | Server-side launch checks require Grades 3–12. | Verified by static targeted tests. |
| Draft curriculum | `src/lib/ai-curriculum-registry.ts` | Ten draft courses, 79 chapters, Grades 3–12 only. | Added locally; requires academic approval before publication. |
| Scheduling | `src/lib/ai-schedule-feasibility.ts`, `src/components/AiCurriculumCatalogue.tsx` | April–March calculation and an insufficiency warning exist locally; holidays, sections, persistence and actual rescheduling are not yet complete. | Release blocker. |
| Retired academic planning | `src/lib/regular-planning-retired.ts`, `scripts/test-ai-only.mjs` | 51 legacy server handlers are blocked and retired links render a retirement notice. Some historical implementation remains behind the boundary. | Keep guarded until dependency-led removal is complete. |
| Source registry | `supabase/migrations/20261021000100_curriculum_source_registry.sql` | Existing source metadata is partial and not a complete approved class-wise curriculum. | Do not represent draft registry as board-approved. |
| RLS | `supabase/migrations/20261108000100_ai_classes_launch_workflows.sql` | AI workflow tables have organisation-aware policies. | Isolated Auth/PostgREST verification remains open. |
| Homepage/live comparison | local `src/routes/index.tsx`; public homepage checked 27 Nov | Local page has the AI e-book changes; live HTML still contains “Academic Planning” and “Built for reality.” | A production deployment/build-cache investigation is required, but not authorised here. |

## Legacy matches retained deliberately

Historical migrations, negative tests, retirement guards and inaccessible legacy implementations can contain `Class 1`, `Class 2`, or general subject language. They are not customer-facing curriculum. They are retained only where needed to reject retired requests or preserve migration history. Any active customer journey must start at Class 3.

## Release conclusion

**NO-GO / NOT READY.** The local work proves an AI-only boundary and provides draft curriculum and feasibility foundations. It does not yet prove a full isolated Supabase/Auth run, browser workflow, production build/type/lint gate, school-calendar persistence, or reviewed academic approval.
