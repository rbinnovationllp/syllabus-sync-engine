# Phase 3C — Controlled Two-Skill Premium Integration

Date: 22 October 2026. Local-only implementation. No deployment, staging activation, commit, push, migration, registry activation, paid API call, production data access, payment/authentication change or publication occurred.

## Baseline and files

The working tree already contained Phase 3A/3B uncommitted skills, loaders, composer, registry proposal, tests and reports, plus the pre-existing modified curriculum-mapping route. All were preserved. Phase 3C modified `src/lib/ai-education-premium-generation.server.ts` and `src/lib/anthropic-teaching-planner.server.ts`, and added the server flag module and focused local test. It also updated the staging checklist.

## Feature flag and integration

`SYLLABUS_SYNK_TWO_SKILL_PREMIUM_ENABLED` is server-only and enabled only by the exact value `true`; missing, false, malformed and uppercase values disable it. Disabled generation follows the original Premium loader, prompts, cache key, two-period annual behavior, entitlement RPC, quota claim and persistence flow.

When enabled, annual and lesson generation call a trusted approved-curriculum resolver before model generation. The default resolver fails closed with `CURRICULUM_APPROVAL_UNAVAILABLE` because the project has no approved persistent curriculum source authorized for this phase. With a trusted/injected local synthetic resolver, annual composition invokes curriculum governance then teaching delivery; lesson composition does the same. Cache identity includes curriculum/teaching hashes, provenance, school scope, task, capacity and duration in the enabled path. Existing organization cache isolation remains present.

## Variable capacity and contracts

The annual Zod schema now permits positive 1–7 weekly periods. Enabled prompts require the approved context's exact period count; synthetic fixtures cover 1/2/3 periods and 40/45/60-minute durations. Legacy disabled output remains two periods weekly. A persistent school capacity/calendar source is not available, so real enabled requests fail closed rather than use client values. Lesson A–R JSON requirements and existing JSON/Zod validation remain intact. New provenance cannot be persisted without an approved migration and is therefore cache/prompt context only.

## Approval, authorization and safety

Enabled inputs require matching organization/school, grade, academic year, approved status, positive weekly periods and reasonable period duration. The public server functions retain auth middleware; Premium entitlement and quota checks occur before composition. No client `approved=true` field was added. The registry remains disabled and no migration was applied. Remaining blocker: actual trusted approval/version/board/track authorization requires a separately approved persistent/RLS-backed source.

## Tests and results

Passed locally: `node scripts/test-two-skill-premium-integration.mjs`, `test-two-skill-composition`, `test-skill-routing`, `test-curriculum-registry`, `test-ask-synkai`, `test-pricing`, `npm run lint`, `npx tsc --noEmit`, and `git diff --check`. Provider/Premium tests use mocks; the reported 429 is an intentional mocked error path. Automated tests validate structure and guards, not academic quality or actual model output.

## Academic evaluation checklist

Before staging reviewers must assess factual AI accuracy, class appropriateness, approved-objective alignment, annual progression/capacity, teacher usability, offline/accessibility alternatives, assessment and rubric validity, privacy/responsible-AI guidance, source applicability, multilingual suitability and required human-review labeling. Passing tests do not academically approve content.

## Limitations and Phase 3D

The enabled code path is intentionally fail-closed outside synthetic/injected test contexts. It cannot be used for real schools until an owner approves schema/RLS-backed curriculum provenance, capacity/calendar storage, reviewer/adoption states, cache provenance persistence, a feature-flag rollout and staged academic/model evaluation. Phase 3D should implement those only in isolated staging with synthetic tenants, a spend cap, payment isolation, rollback ownership and named reviewers.
