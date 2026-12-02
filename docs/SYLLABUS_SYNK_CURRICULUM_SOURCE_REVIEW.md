# Syllabus Synk Curriculum Source Review

**Status:** preliminary repository review only — **not an academic validation**.  
**Scope:** local Classes 3–12 draft registry, 30 November 2026.

## What the application currently serves

`src/lib/ai-curriculum-registry.ts` is the local application source of truth for the class catalogue. It defines `AI_CURRICULUM_VERSION = "2026-27-draft-1"`, Classes 3–12, and each course’s chapters, outcome and prerequisite. Every course is marked:

- `reviewStatus: "draft_pending_academic_approval"`; and
- `referenceStatus: "supplementary_syllabus_synk_draft"`.

The programme UI repeats that it is a draft structure for academic review and does not claim board approval/certification.

## Source-registry state

`src/components/CurriculumSourceRegistry.tsx` displays a safe unavailable/disabled state when the configured registry has no approved records. `src/lib/curriculum-registry.ts` separates `board_aligned` from `supplementary`, requires recorded source URL, locator, verified checksum, rights status, edition/chapter approval and applicability before a chapter can pass its blocker checks.

That design is useful provenance scaffolding, but the local code alone is not evidence that any cited board or international framework has been independently verified for every chapter.

## Required source-review evidence before publication or external claims

For each source, publish and verify title, publisher, official URL, edition/date, applicable class/subject/academic year, exact section/page, rights status, review owner and review date. Then map only the supported learning outcomes/chapters. Keep these categories distinct:

1. board curriculum alignment;
2. national policy context;
3. international competency benchmark; and
4. supplementary Syllabus Synk content.

Use “mapped to” or “informed by” only for recorded, reviewed mappings. Do not use “approved”, “certified”, “endorsed” or “accredited” unless documentary evidence supports it.

## Current publication conclusion

The local curriculum is appropriate to show as a **draft Syllabus Synk supplementary programme for Classes 3–12**, subject to academic review. It is not yet supported as a verified CBSE or international standards-aligned publication pack.
