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

## 2026-12-02 authoritative reference-candidate pack

This is a research and review pack, **not** a statement of alignment, approval, endorsement or accreditation. The academic reviewer must verify the cited material, rights and exact locators before any application chapter receives a source-mapped status.

| Reference organisation | Official source | Applicable range / evidence | Candidate use | Current review status |
| --- | --- | --- | --- | --- |
| CBSE Academics | [CT&AI curriculum 2026–27](https://cbseacademic.nic.in/ct-ai.html) | Classes 3–8; student and teacher handbooks are listed per grade | Compare introductory progression, age-appropriate activities and teacher support for Classes 3–8 | Reference candidate; not chapter-mapped |
| CBSE Department of Skill Education | [Skill Education curriculum 2026–27](https://cbseacademic.nic.in/skill-education-curriculum.html) | AI 417 appears for IX/X and AI 843 for XI/XII | Compare the secondary/senior-secondary sequence and elective/skill-subject context | Reference candidate; not chapter-mapped |
| CBSE Department of Skill Education | [Class IX AI 417 syllabus, 2026–27](https://cbseacademic.nic.in/web_material/Curriculum27/sec/417-AI-IX.pdf) | Class IX: AI readiness, data/CV/NLP, project cycle, ethics, data literacy, generative AI and introductory Python | Validate any Class 9 mapping to exact outcomes; do not copy material without a rights review | Reference candidate; exact page/outcome mapping pending |
| CBSE Academics | [CBSE curriculum 2026–27](https://cbseacademic.nic.in/curriculum_2027.html) | Current curriculum index for secondary and senior secondary | Verify year, curriculum context and current official documents | Reference candidate; year verified only |
| Ministry/CBSE policy context | [CBSE CT&AI circular 2026](https://cbseacademic.nic.in/web_material/Circulars/2026/18_Circular_2026.pdf) | Describes CT&AI framework for Classes 3–8 and transition context for IX–XII | Policy-context check, not a direct chapter-level syllabus substitute | Reference candidate; policy context only |
| UNESCO | [AI competency framework for students (2024)](https://www.unesco.org/en/articles/ai-competency-framework-students) | 12 competencies, four dimensions and Understand/Apply/Create progression | Cross-cutting ethics, human-centred design, inclusion and assessment review | Reference candidate; international benchmark only |
| AI4K12 | [AI4K12 Five Big Ideas](https://ai4k12.org/) | K–12 grade-band guidance around five AI ideas | International age-band progression cross-check | Reference candidate; international benchmark only |

### Reviewer decisions required

1. Name the qualified academic reviewer(s), review date and approval authority.
2. Approve the intended mapping method for each Syllabus Synk draft chapter: source title, exact page/section, outcome, grade, rights/usage status, reviewer and decision.
3. Confirm whether schools should see “supplementary draft”, “source-mapped”, or “academically reviewed” for each class; do not use “CBSE-aligned” until a complete reviewed mapping supports it.
4. Confirm local/international adaptation boundaries, child-safety/privacy guidance, language/accessibility needs, assessment standards, and teacher-training prerequisites.

### Current conclusion after source research

The official sources support a credible **review starting point** for a Classes 3–12 progression, including current CBSE CT&AI material for Classes 3–8 and official AI skill-course material for secondary/senior-secondary classes. They do not by themselves validate every local chapter, grant reproduction rights, or constitute CBSE/NCERT/UNESCO/AI4K12 approval of Syllabus Synk. The shipped registry must remain `2026-27-draft-1` and `draft_pending_academic_approval` until the above review package is completed.
