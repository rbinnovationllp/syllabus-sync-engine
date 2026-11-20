# Syllabus Synk Skill Compatibility and Runtime Change Review

Date: 22 October 2026  
Scope: local inspection and safe, non-production validation only. No runtime code, migrations, Git history, deployment configuration, payment configuration, production database, commits or remote state were changed by this review.

## Executive finding

`syllabus-synk-ai-curriculum` and `ai-teaching-planner` are demonstrably different educational skills. They overlap, but neither name nor content supports treating `ai-testing-planner` as an alias for `ai-teaching-planner`. No `ai-testing-planner` package was found in the authorized project or installed local Codex skill directories.

The current uncommitted implementation copies the curriculum skill into the existing teaching-planner runtime directory and changes the existing loader to concatenate both curricula. This improves evidence, safety and review instructions, but it removes the original teaching planner's independent entrypoint and combines incompatible output assumptions. It should be **revised, not released as-is**. The recommended architecture preserves both educational skills as separately named, separately versioned packages and composes them intentionally by task.

## 1. Skills actually found

| Identity | Location | Evidence-based purpose | Status |
|---|---|---|---|
| `syllabus-synk-ai-curriculum` | `.claude/skills/syllabus-synk-ai-curriculum/` | Educational governance: curriculum framework, board/source evidence, Tracks A/B, annual planning, version/change proposals, review gates, teacher/student/assessment templates and tool/research safety | Canonical local package; 17 files; untracked |
| `ai-teaching-planner` (original) | `HEAD:server-skills/skills/ai-teaching-planner/` | Classroom-ready Class 1–12 delivery: ELI/grade calibration, daily teaching sequence, A–R lesson format, capacity-aware annual mode, lesson continuity and low-resource delivery | Committed runtime package; its original entrypoint remains available in Git history |
| `ai-teaching-planner` (current working tree) | `server-skills/skills/ai-teaching-planner/` | Compatibility directory containing the curriculum skill entrypoint plus old grade-band/output references and copied curriculum references/templates | Uncommitted, changed runtime state |
| `ai-testing-planner` | Not found in project or `C:\Users\HP\.codex\skills` | No definition, metadata, references or integration exists to inspect | Unresolved; do not invent or substitute it |

The original teaching planner's name, metadata and content explicitly concern teaching, lessons, curricula and assessments—not software QA. Its original package existed before this review, and therefore the absent testing skill cannot be established as a mistaken name by evidence. A path or installation source is required to investigate it further.

## 2. Educational-skill comparison

| Area | `syllabus-synk-ai-curriculum` | Original `ai-teaching-planner` | Routing recommendation |
|---|---|---|---|
| Primary purpose | Evidence-led curriculum design and governance | Classroom delivery and teacher usability | Keep both |
| Trigger | Board/AI Future Force framework, annual curriculum, source mapping, versions, research, newsletters, approved-material development | Daily lesson, worksheet, chapter, activity, lesson plan, teaching from supplied topic, teaching calendar/continuity | Curriculum skill first for what/why/version; teaching planner for how/today |
| Annual curriculum | Tracks A/B, sources, period accounting, review and approval | Capacity-aware sequencing at one/two periods weekly | Curriculum skill owns framework and approval inputs; teaching planner converts an approved framework into teaching sequence |
| Teacher support | Teacher-guide requirements, pedagogy, safety, accommodations | Detailed ELI explanations, scripts, A–R lesson package, timing, activities, continuation | Teaching planner leads after curriculum/version selection |
| Assessments | Competencies, rubric template, review status, curriculum impact | Classroom question types, answer key/rubric and age calibration | Curriculum skill defines competency/approval; teaching planner drafts classroom delivery artifacts |
| Unique capabilities | Board/source honesty, school-plan protection, curriculum change classification, research/newsletter controls, student-material rights/safety | Five grade bands, ELI6–18 calibration, A–R format, course continuity, scheduled-lesson mode and detailed Indian/offline lesson delivery | Preserve these unique capabilities; do not overwrite either package |
| Existing dependencies | No committed application dependency before current uncommitted change | `loadTeachingPlannerSkill` → Premium annual/lesson generation → Anthropic/Zod schemas | Add an explicit curriculum dependency only after approval |

Shared capabilities include Class 1–12 coverage, annual planning, teacher guides, assessments, responsible AI, age appropriateness, accessibility and no-device alternatives. The overlap is real but not contradictory when framework governance is separated from lesson delivery.

## 3. Uncommitted changes affecting skills, curriculum or teacher planning

| Change | Original behavior | Current behavior | Apparent reason/evidence | Benefit | Risk / test coverage | Recommendation |
|---|---|---|---|---|---|---|
| `server-skills/skills/ai-teaching-planner/SKILL.md` | Entrypoint was `ai-teaching-planner`, with ELI grade bands, daily teaching workflow and A–R format | Entrypoint metadata/content replaced by `syllabus-synk-ai-curriculum` | `docs/CLAUDE_SKILL_REPLACEMENT.md` describes intentional compatibility-folder replacement | Adds source/review/version safeguards | Removes independent planner identity and its direct invocation rules; remaining loader still requires legacy A–R output. Routing test checks copied-file equality, not teaching quality or compatibility | **Revise**: restore an independently named teaching entrypoint and add a separately named curriculum runtime package/manifest; do not ship the replacement as the permanent split |
| `src/lib/ai-teaching-planner-skill.server.ts` | Loaded entrypoint, a selected grade band, output template, tool guidance, and annual integration reference | Also loads six curriculum references and a selected curriculum template; prepends an adapter; hash changes | New files and adapter explicitly state curriculum skill is primary | Makes draft/review/source constraints available to Premium prompts; changes cache version | No task selector or approved package/version selector; loads overlapping instructions; lesson schema still requires A–R, annual schema still hard-codes two periods/week; `test-skill-routing` validates loads/hashes only | **Revise** into task-specific composition with explicit approved curriculum version, selected references and separate teaching delivery context |
| `.claude/skills/syllabus-synk-ai-curriculum/**` | Absent from committed tree | Adds canonical 17-file curriculum package | Package/readme and documentation identify it as canonical educational reference | Valuable self-contained curriculum specification | Untracked/not deployed; manual scenarios only; no package manifest/release pin | **Retain** as canonical source, subject to academic review and release/version governance |
| copied curriculum references/templates under `server-skills/skills/ai-teaching-planner/` | Only legacy grade-band/output/integration references existed | Adds seven references and seven templates copied from canonical package | `test-skill-routing.mjs` asserts synchronization | Lets current loader resolve added files | Duplicate source of truth; its 15-file synchronization check excludes README/test scenario and does not verify approved release identity | **Revise**: place under a distinct curriculum runtime root, generate/package from a manifest, and test full manifest equality |
| `src/components/CurriculumSourceRegistry.tsx`, `src/lib/curriculum-registry*.ts`, mapping-page import | Mapping page did not render source registry | Feature-flagged, read-only registry UI is rendered; disabled unless `CURRICULUM_REGISTRY_ENABLED=true` | Names, copy and migration show source/review evidence objective | Good separation: disabled state returns null and UI warns that mapping approval is not academic approval | Depends on a new uncommitted migration and generated types; it does not gate Premium generation yet. Registry test is local/mock structural coverage | **Retain separately for review**, not as proof of runtime skill integration or as an approved migration |
| `supabase/migrations/20261021000100_curriculum_source_registry.sql` | No registry tables | Proposes source, edition, chapter and citation tables/RLS/seed records | Migration comments and source-registry code | Supports a future evidence catalog | Schema/data/RLS change remains uncommitted and unapplied; out of this review's deployment authority | **Hold for separate schema/security approval** |
| `scripts/test-skill-routing.mjs`, `scripts/test-curriculum-registry.mjs` and routing docs | No corresponding uncommitted checks/docs | Adds local structural tests and routing instructions | Test assertions/documentation | Fast regression checks; no API calls | Tests validate structure, not model output, source accuracy, end-to-end authorization or runtime deployment; pricing test retains old assumptions | **Retain and extend** after architecture decision |

No uncommitted change was found to the Anthropic request client, model name, payment logic, subscriptions, or production API key handling. The changed loader is consumed by `src/lib/ai-education-premium-generation.server.ts`, so it changes the prompt and cache version for Premium annual and lesson generation once deployed.

## 4. Original versus modified runtime behavior

Original Premium generation loaded the original teaching planner plus exactly the selected grade-band instruction; annual generation added its legacy Syllabus Synk integration reference. It requested a fixed JSON annual plan with exactly two periods per week or a detailed lesson with A–R sections, validated through Zod, then used the existing entitlement/quota/cache/persistence path.

The working tree retains that same call graph, entitlement/quota/cache/persistence path and Zod schemas. Its loader now injects the curriculum-skill entrypoint, six additional policy/reference files, and a template into every relevant prompt. It adds an adapter declaring curricula to be drafts and legacy grade-band topic lists non-authoritative. Cache keys change because the loader hash changes.

This is an improvement in pedagogical guardrails, but not a complete curriculum-runtime integration. It does not select a reviewed curriculum edition, validate board applicability, persist curriculum provenance, enforce school adoption, adapt the fixed two-period schema to actual capacity, or separate teacher-facing response formatting from curriculum governance. Consequently it should not be described as a finished production integration.

## 5. Compatibility risks

1. **Identity loss:** the compatibility folder still has the teaching-planner path but announces a different skill in metadata, so direct skill discovery and maintenance can select the wrong responsibility.
2. **Conflicting response contracts:** the curriculum package supplies Markdown templates, while existing generation requires strict JSON and A–R/fixed-two-period schemas.
3. **Authority ambiguity:** the adapter says legacy topic lists cannot override approved curriculum, but no reviewed-curriculum selector or adoption check supplies the asserted authority.
4. **Duplicate drift:** canonical and runtime copies can diverge; the current check does not cover README, scenarios or a signed/approved manifest.
5. **Cache invalidation without release process:** the new combined text changes `skill_version` and therefore generation cache keys, without a package approval/release record.
6. **Database/UI scope creep:** the new registry is disabled by default, but enabling it requires migration, RLS, seed-source and generated-type review; it is not coupled to generation authorization.
7. **No testing-skill route:** software QA remains served by local scripts only until an actual `ai-testing-planner` package is located and verified.

## 6. Tests run

| Check | Result | What it establishes | Limit |
|---|---|---|---|
| `node scripts/test-skill-routing.mjs` | Pass | 15 synchronized runtime/canonical files, paths, 24 grade/mode loads and deterministic hashes | Not model/educator/end-to-end validation |
| `node scripts/test-curriculum-registry.mjs` | Pass | Selection/review/rights guards, safe links, feature flag, error behavior and SQL access-control fixtures | Does not apply migration or access production data |
| `node scripts/test-pricing.mjs` | Pass: 20 groups | Legacy lesson/annual loading, mocked Claude parsing/errors, quotas and isolated migration/RLS fixtures | It still asserts legacy annual-reference expectations; no paid model call |
| `node scripts/test-ask-synkai.mjs` | Pass: 16 provider cases | Mocked provider configuration/retry/continuation handling | No credentials or API calls; unrelated to Premium curriculum composition |
| `npm run lint` | Pass | ESLint found no reported violations | Static only |
| `npx tsc --noEmit` | Pass | TypeScript compilation completed with no diagnostics | Static only |

The simulated 429 shown by the mocked Claude test is an intentional error-handling test case, not a real provider response. No paid API call or production record access occurred.

## 7. Recommended skill-routing architecture

1. Treat `.claude/skills/syllabus-synk-ai-curriculum/` as the canonical curriculum package. It leads framework selection, board/source evidence, annual outcomes, Track A/B boundaries, assessment competency criteria, versions, changes and editorial review.
2. Restore `ai-teaching-planner` as a distinct classroom-delivery package. It leads approved-topic translation into grade-calibrated daily lessons, ELI explanations, activities, teacher guidance, A–R JSON-compatible delivery and continuity.
3. For annual generation: require an approved curriculum/version/capacity snapshot from the curriculum layer; use the teaching planner only to transform those approved objectives into period/lesson delivery. Preserve existing plans unless a human authorizes adoption.
4. For lesson generation: require selected approved curriculum/chapter/lesson identity where available; apply teaching-planner delivery guidance. Do not infer approval from an unreviewed latest plan.
5. Route software QA to project test scripts and, only if it is later located and validated, `ai-testing-planner`. Educational assessments remain curriculum/teaching outputs, not QA.
6. Use an explicit server-side task composer with a fixed allowlist and approved package manifest/hash. It must choose the minimum references required by task and must not concatenate all packages blindly.

## 8. Exact files requiring change for the recommended implementation (not changed now)

| File or new path | Required future action |
|---|---|
| `server-skills/skills/ai-teaching-planner/SKILL.md` | Restore its original classroom-delivery definition or move that exact definition to a separately named preserved package before any release |
| New `server-skills/skills/syllabus-synk-ai-curriculum/` (or approved packaged equivalent) | Add a separately versioned runtime package copied from the canonical curriculum source through an approved manifest/build step |
| `src/lib/ai-teaching-planner-skill.server.ts` | Limit to teaching-delivery references or replace with an explicit teaching-context loader |
| New `src/lib/syllabus-synk-ai-curriculum-skill.server.ts` | Add approved package-manifest loading and task-specific curriculum-context selection |
| `src/lib/ai-education-premium-generation.server.ts` | Compose curriculum and teaching contexts by annual/lesson task; include reviewed curriculum/version/capacity provenance in cache/persistence; preserve entitlement logic |
| `src/lib/anthropic-teaching-planner.server.ts` | Reconcile schemas with approved variable capacity and separate governance versus classroom-delivery output fields |
| `scripts/test-skill-routing.mjs` | Test two separate packages, full manifests, task routing and failed/missing approved-version behavior |
| New curriculum composition/evaluation fixtures | Add authorization, school isolation, board/year/track mismatch, source applicability, no-auto-adoption and educator-scored output tests |
| `AGENTS.md` and relevant `docs/*.md` | Update routing language after the owner selects the architecture; do not call the replacement already approved |
| `supabase/migrations/20261021000100_curriculum_source_registry.sql` and generated Supabase types | Change only under separately approved schema/RLS review; no migration is needed merely to preserve the two skills |

## 9. Recommended next phase and required owner approvals

Recommended next phase: a local/staging-only **skill separation prototype** using synthetic Class VI supplementary data. Preserve the original teaching-planner content, package the curriculum skill separately, build a task-specific composer, and test annual/lesson paths without deployment, live-plan writes, source retrieval or paid model calls.

Owner approvals required before implementation:

1. Confirm the two-skill architecture and whether to restore the original teaching entrypoint before adding a separate curriculum package.
2. Provide the filesystem location or installation source for `ai-testing-planner`, if it exists.
3. Name the academic reviewer and approve the curriculum package/version and source applicability process.
4. Approve the staging data policy, proposed schemas/output contract, test spend cap if any model evaluation is later desired, and migration/RLS design if the registry is to be enabled.
5. Separately approve any runtime behavior change, database migration, deployment, package release, API use or production rollout.
