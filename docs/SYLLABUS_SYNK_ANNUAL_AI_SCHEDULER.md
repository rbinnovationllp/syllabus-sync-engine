# Annual AI Scheduler

## Local foundation

`src/lib/ai-schedule-feasibility.ts` provides a deterministic feasibility calculation. The default session is 1 April through 31 March. Inputs are session dates, teaching weekdays, periods per week, period length, unavailable dates and a 0–40% contingency. It reports required periods, available periods, a shortfall where present, and an action-oriented recommendation. It never silently removes required chapters.

The local AI Programme page displays this in `src/components/AiCurriculumCatalogue.tsx` as a planning preview for Grades 3–12.

## Persistence foundation

`supabase/migrations/20261127000100_ai_curriculum_scheduler_foundation.sql` is an additive, un-applied migration. It adds draft curriculum versions/chapters, school sessions, schedule configurations and feasibility runs. School rows use organisation-member reads and organisation-admin writes, including `WITH CHECK` membership conditions to prevent cross-school moves.

## Still required

- Apply and test the migration in an isolated Supabase stack.
- Add authorised server functions for saving session/setup data.
- Connect school holidays, closures, exams, teacher availability, section-level calendars and timetable conflicts.
- Generate dated lesson schedules, handle cancellations and reschedule only affected lessons while retaining a permanent audit trail.
- Present teacher workload and principal exception views.

Until these are complete and tested, the scheduler is a **local feasibility preview**, not an operational timetable.
