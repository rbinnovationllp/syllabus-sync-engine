# Claude teaching Skill — improvement plan

> Audit and planning only • 21 October 2026 • Rashi Bhartiya Innovation LLP (RBIL)
> Source baseline: `e8c7037ce2010a2a80fcfd4bb3bf26510d5d9942`, local `main`.
> Application, production data, billing, live curriculum and existing Skills are unchanged. Proposals below require approval.

## What exists

The local Skill is `server-skills/skills/ai-teaching-planner/SKILL.md`, with grade-band references for 1–2, 3–5, 6–8, 9–10 and 11–12; output templates; responsible-tool guidance; and Syllabus Synk integration guidance. It already covers teaching sequence, age-appropriate explanations, activities, answer guidance, Indian context, device-free alternatives and continuity. Replacing it wholesale would discard useful material.

`ai-teaching-planner-skill.server.ts` loads the appropriate files and computes a content-derived version hash. `anthropic-teaching-planner.server.ts` uses the server-side Anthropic key and validates structured responses. Premium generation includes quota/cache/persistence. Public Ask can optionally use an Anthropic-hosted Skill; Premium's local Skill is injected as prompt material and is a different integration. The user-supplied `skill_synthetic` is not a verified registered Skill ID and must not be used as a production credential/configuration assertion.

## Necessary changes, proposed only

| Change | Why | Proposed location / acceptance |
|---|---|---|
| Source authority and track distinction | A model cannot decide official applicability | SKILL.md + integration reference: require track, board, year and approved source IDs; uncertain mappings produce review-needed status |
| Structured approved curriculum context | Topic/week input cannot prove chapter grounding | Premium request/schema + prompt adapter: chapter/lesson/version/source locators mandatory for Track A |
| Truthful approval labels | Latest generated annual plan is not necessarily approved | Generation service: explicit draft/reviewed status; never call an unapproved plan approved |
| Deterministic schedule input | Free text and fixed periods can exceed actual capacity | Integration reference + caller: pass computed slots, exclusions, completed items and capacity hash |
| Versioned output provenance | Reproducibility and safe reuse | Include curriculum/content/Skill/schema/model versions and selected language in saved output/cache identity |
| Separate teacher/student output | Answers and internal notes must not leak | Output template: audience-specific fields and serialization checks |
| Clear review flags | Schema-valid content can still be inaccurate | Required uncertainty, source gaps, rights and accessibility review flags |
| Responsible use boundary | Prompts may contain school/student data | Data minimization before provider call; no secrets, student profiling, unapproved personal data or autonomous young-child chat |
| Translation controls | Fluency is not curriculum equivalence | Approved glossary and language reviewer state; preserve objective IDs |
| Common errors/cost policy | AI features currently differ | Shared server adapter for telemetry, budgets and safe categories; explicit provider policy, no silent OpenAI fallback |

## Proposed contract

Input: `{taskType, orgContextRef, grade, board, academicYear, trackId, curriculumVersionId, chapterId, lessonId, approvedSourceRefs, objectiveIds, prerequisiteEvidence, capacitySnapshot, durationMinutes, language, facilities, accessibilityNeedsWithoutPersonalIdentifiers, audience}`.

Output: `{status: draft|needs_review, provenance, objectives, prerequisiteCheck, explanation, boardwork, activities, unpluggedAlternative, optionalDemo, worksheet, homework, assessment, teacherAnswerGuidance, differentiation, uncertaintyFlags, reviewChecklist}`. Each field has size limits and defined schema. A refusal/review-needed result is valid when the source is missing; do not fabricate a plausible official answer to satisfy schema. Existing A–R lesson fields should be migrated compatibly through a versioned adapter, not abruptly removed.

Source text is untrusted data, never an instruction to change permissions, disclose system prompts or invoke tools. Fetch sources from a curated registry rather than arbitrary model-selected URLs. Rich text is sanitized. A teacher correction creates a revision; it does not rewrite the approved global curriculum silently.

## Evaluation suite and model lifecycle

Build a small educator-approved evaluation set spanning all five bands, both tracks, Hindi/English and no-device contexts. Include missing source, contradictory source, wrong year, prompt injection, excessive capacity, inaccessible activity, unsafe personal-data example, biased explanation and a malformed provider response. Pass criteria: all mandatory schema/security checks; no unsupported official labels; exact objective/source links; feasible timing; age-appropriate answer guidance; reviewer quality threshold agreed before scoring.

Current default model naming must be checked against provider availability before any future migration. Pin a tested model/version, compare quality and token use, and release behind a flag. Provider adapters may normalize responses; they must not silently substitute a different billed provider or transform internal errors into visitor-visible details. Use neutral user messages for unavailable service and server-only categories for billing/auth/rate/availability, without raw responses.

Remote Skills are optional and task-specific. Validate a real configured ID, version and supported API/tool combination in staging with a non-sensitive sample before enabling. Do not send student records to a code-execution environment by default. Never print keys; continue using only `process.env.ANTHROPIC_API_KEY` server-side.

## Rollout and decisions

First change the context contract and review state in a feature-flagged pilot; then evaluate revised Skill files without modifying existing published plans. Cache key changes intentionally prevent old incompatible content reuse. Keep previous Skill and schema versions for rollback. New generations can revert to the last tested configuration; previously approved artifacts retain their original provenance.

Owner decisions: approved curriculum lead and quality rubric, model/cost ceiling, real remote Skill requirement, permitted provider data arrangement, and which older AI modules migrate first. No Skill, model configuration, prompt or provider implementation was changed in this audit.
