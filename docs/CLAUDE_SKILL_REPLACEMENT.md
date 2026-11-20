# Skill replacement and responsibility clarification

Updated 22 October 2026. Local changes only; no deployment, database changes or destructive actions.

## Names and purpose

- `syllabus-synk-ai-curriculum` is the primary educational Skill for Classes 1–12 curricula, AI classes, course structures, lessons, teacher guides, student material, assessments and curriculum revisions. Canonical package: `.claude/skills/syllabus-synk-ai-curriculum/`.
- `ai-teaching-planner` (teaching, not testing) was the original classroom-planning Skill. Its committed definition was inspected with `git show HEAD:server-skills/skills/ai-teaching-planner/SKILL.md`. It describes age-calibrated educational material and annual planning, not software QA. Its responsibilities overlap the primary curriculum Skill.
- No separate `ai-testing-planner` was found in the project, `C:\Users\HP\.codex\skills`, or available `C:\Users\HP\.claude` location. This does not establish that it cannot exist elsewhere. No testing Skill was removed or disabled. Supply its path if a different package is intended.

## Completed replacement

The previous explicit replacement request replaced only the old runtime entrypoint content with the canonical curriculum `SKILL.md` and copied its seven references and seven templates. The deployment directory name remains `server-skills/skills/ai-teaching-planner/` to preserve loader and environment-root compatibility. The conventional filename remains `SKILL.md`; the front-matter name is `syllabus-synk-ai-curriculum`.

The existing grade-band, output-template and integration reference files remain. They supply supplementary age calibration and legacy JSON/output compatibility, not independent authority to change curriculum. The server loader explicitly loads the primary entrypoint, task template and applicable supporting references. A runtime adapter states precedence, JSON output compatibility, draft status and research limitations. Its hash includes the selected files and adapter, invalidating incompatible future cache reuse without overwriting saved plans.

## Routing

| Request | Route |
|---|---|
| AI curriculum/class/course design or update | Primary curriculum Skill |
| Teacher explanation, lesson plan, student assessment | Primary curriculum Skill with supporting grade-band/template references |
| Software test plan, regression, API/RLS/payment validation | Existing automated scripts and a real testing Skill if available; not the educational Skill |
| Research/newsletter | Primary Skill may draft only; no autonomous jobs, sending or publication |

`AGENTS.md` now makes this distinction explicit. No invented testing Skill or duplicate curriculum engine was created. The original teaching entrypoint remains recoverable from Git history; no supporting educational references were deleted.

## Dependencies and limits

Premium generation still calls `loadTeachingPlannerSkill`, uses existing Zod schemas, entitlement checks, quotas and persistence. `SYLLABUS_SYNK_SKILL_ROOT` still points to the compatibility folder; deploying only the old folder contents would miss the newly required files. Ship the complete updated folder in any separately approved deployment. The canonical and runtime copies must be kept synchronized; a regression test checks their equality.

This replacement does not register/upload a hosted Anthropic Skill or change the public assistant's remote Skill ID. It does not add source retrieval, human approval persistence, publication, school adoption or a software-testing agent. Existing annual schema constraints remain; academic source applicability and content quality still need human review. Earlier discovery/runtime-architecture reports document the pre-replacement state and should be read with this update.

## Validation

`node scripts/test-skill-routing.mjs` checks canonical/runtime equality, reference resolution, all twelve grades and both generation modes, primary-skill/QA boundaries, and version hashes. `node scripts/test-pricing.mjs` covers twenty groups including grade loading, Claude schema/error handling, payments, entitlements and isolated SQL/RLS/quota behavior. `node scripts/test-ask-synkai.mjs` covers sixteen mocked provider cases. These tests use no real AI calls or production databases. Results are recorded in the final verification report.

Remaining approval boundaries: production deployment, academic publication and any later broader generation/schema changes. No approval is needed to finish the local replacement checks already authorized. A distinct testing Skill cannot be evaluated or independently invoked until its actual path is provided.
