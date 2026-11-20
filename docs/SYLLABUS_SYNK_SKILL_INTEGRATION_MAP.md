# Syllabus Synk Skill integration map

Date: 21 October 2026. Scope: recognition, documentation and integration planning only. No runtime, database, Skill or production changes in this phase.

## Classification

“Implemented” means inspected local code exists; it does not certify live deployment. Earlier safe mocked tests passed, but production parity and full end-to-end educational quality remain unverified. No application files were modified in this phase.

| Existing module / evidence | Classification | Relevant Skill responsibility | Safe integration boundary |
|---|---|---|---|
| `capacity-engine.ts`, `ai-generation.functions.ts` annual/subject planning | Implemented; enhancement required | Annual plan, prerequisites, real period accounting | Keep deterministic engine authoritative; pass its snapshot to generation |
| `ai-education-premium.functions.ts` + `ai-education-premium-generation.server.ts` | Implemented; suitable primary pilot | Curriculum and teacher guide | Add optional versioned context adapter after approval; preserve old requests and outputs |
| `ai-teaching-planner-skill.server.ts` | Implemented local loader | Selected educational rules/templates | Reuse loading/hash conventions; do not repoint existing root to an incompatible package |
| `anthropic-teaching-planner.server.ts` | Implemented Claude/Zod generation | Structured drafts | Map Markdown templates to explicit schemas, retain runtime validation |
| `ai-help.functions.ts`, `ask-synkai-provider.server.ts` | Implemented public guidance | Limited approved education summaries | Keep public product support separate; do not inject private school context or entire research package |
| `teaching-assistant.functions.ts` | Implemented, provider/format enhancement needed | Explanations, demonstrations, worksheets | Existing OpenAI paths must be analyzed/migrated explicitly, not duplicated |
| `v2.functions.ts` copilot/content/assessment | Partial; suitable for later integration | Assessment, teacher guide | Retain draft labels; add reviewer criteria and common adapter later |
| `curriculum-mapping.functions.ts` | Implemented generic mapping; enhancement required | Official-source mapping and coverage | School approval is not global academic approval; require year/source evidence |
| New `curriculum-registry.*` and migration `20261021000100` | Local Phase 1 foundation, disabled and not deployed | Track, edition, source metadata | Read pending metadata; do not call it a published curriculum or applied migration |
| `curriculum-versions.functions.ts` | Existing snapshots/restore | Curriculum changes/version diffs | Preserve historical records; add proposal/adoption semantics only after design approval |
| `academic-execution.functions.ts` and governance routes | Implemented progress/roles | Delivery evidence, period impact | Link immutable lesson/version identities; do not reschedule from a research finding |
| Principal/coordinator and V2 intelligence | Partial; some heuristic/placeholder values | Reviewed implementation summaries | Derive metrics from real teaching evidence; Skill output is not student mastery data |
| CRM, school administration, subscriptions and payment services | Implemented; not a Skill replacement target | Context and entitlement constraints only | Retain roles, billing, accounts and payment authority |
| AI Future Force legacy tables | Retirement migration exists; runtime state unknown | Supplementary curriculum identity | Inspect migration history/backups before future reuse; never recreate or overwrite blindly |
| Approved student e-book publishing | Not established end to end | Student-chapter template | Later publishing workflow, rights and audience separation required |
| Autonomous research/newsletter sending | Not implemented by this package; intentionally inactive | Research/tool evaluation/newsletter drafts | Future separately authorized service and editorial approval; no jobs now |

Other generators use a Lovable/Gemini policy; `teaching-assistant.functions.ts` and `v2.functions.ts` contain OpenAI integration. Recognizing a Claude Skill does not change those providers. Existing Premium class entitlements and quotas remain the gate for paid school generation.

## Workflow mapping

**Annual:** choose class, board, year and track → validate membership/entitlement → resolve approved framework and capacity snapshot → select annual template/competency references → retrieve compatible cache or generate → validate → save a new draft → academic review → school adoption approval → publish an authorized revision. No draft replaces a school's current plan.

**Teacher guide:** select approved chapter/lesson version → pedagogy + teacher-guide template + existing detailed lesson schema → timed draft with explanation/demo/no-device option → teacher review → attach to the selected curriculum revision.

**Student material:** approved objectives → student template → original age-appropriate draft → academic, language, accessibility and rights review → student-only artifact. Answer guidance stays in the teacher guide.

**Assessment:** selected competencies → assessment template → diagnostic/formative/project draft → answer/rubric review → teacher assignment. Do not publish unreviewed marking keys or infer grades from unsupported model confidence.

**Update:** verified finding → change-proposal template → structured diff and period/assessment impact → INFO/SUPPLEMENT/MAJOR review → explicit adoption decision. Newsletter drafting is separate from sending and from changing schedules.

## Decisions still required

Approve the exact pilot task, authoritative reconciled competency version, curriculum reviewer, data policy and runtime budget. Existing functionality should remain the default until the new adapter passes staged evaluation. The intended central educational reference is not yet a central runtime engine.

## Validation addendum — 22 October 2026

Routing is now documented as follows: `syllabus-synk-ai-curriculum` leads curriculum, teaching materials, classroom activities, student materials, educational assessments, research proposals and newsletters; application test scripts and any separately supplied software-testing skill lead QA, regression and release validation. Educational assessment design is not software testing.

`ai-testing-planner` remains unresolved because no package with that name was found. Do not rename the education-focused `ai-teaching-planner` folder to fill that gap. Its current uncommitted compatibility-loader changes are observed runtime state only and require owner review before any release.
