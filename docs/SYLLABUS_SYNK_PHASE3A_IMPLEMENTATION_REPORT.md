# Phase 3A — Two-Skill Separation and Local Prototype

Date: 22 October 2026. Scope: local-only prototype; no deployment, commit, push, paid model call, production data access, migration application, registry activation, payment, authentication or role change.

## Initial working-tree inventory

At start: three tracked modifications (`server-skills/skills/ai-teaching-planner/SKILL.md`, `src/lib/ai-teaching-planner-skill.server.ts`, and `src/routes/_authenticated/curriculum-mapping.tsx`) and 56 untracked paths. Prior work included the canonical `.claude` curriculum package, curriculum registry/UI/migration, reports, tests, and copied curriculum files in the teaching-planner directory. The registry remains disabled; its migration was not applied. Unrelated changes were preserved.

## Implemented local prototype

- Restored `server-skills/skills/ai-teaching-planner/SKILL.md` from `HEAD` without a Git reset, preserving five grade bands, ELI6–18, A–R lessons, daily sequence, offline delivery, continuity and capacity-aware annual-planning guidance.
- Created `server-skills/skills/syllabus-synk-ai-curriculum/` as a separate runtime copy of the 17-file canonical curriculum package.
- Added `manifest.json` (`schemaVersion`, package version, explicit file allowlist and deterministic aggregate SHA-256 content hash).
- Added `src/lib/syllabus-synk-ai-curriculum-skill.server.ts`: explicit allowlisted, task-specific curriculum loading; manifest/integrity checking; grade, approval, version and variable-period context validation.
- Restored `src/lib/ai-teaching-planner-skill.server.ts` to load only classroom-delivery material.
- Added `src/lib/ai-education-skill-composer.server.ts` as an isolated prototype for curriculum-only, annual-combined and lesson-combined routing. It requires school identity and approved curriculum context and marks combined results draft-only. Existing Premium generation contracts, persistence, entitlement, quota and cache behavior were not changed.
- Updated skill-routing validation and added `scripts/test-two-skill-composition.mjs` using synthetic Class 6 AI Future Force data, three weekly periods and mock/local loading only.

## Architecture and output compatibility

Curriculum work routes to `syllabus-synk-ai-curriculum`; teaching delivery routes to `ai-teaching-planner`. Combined workflows first require an approved curriculum version, school/board/year/track/grade and variable weekly capacity, then provide teaching-planner output. Curriculum Markdown templates remain governance/reference material; the existing teaching planner preserves its JSON-compatible A–R delivery contract. No database/API contract was changed.

## Safeguards and deferred work

The prototype rejects absent/unapproved curriculum context and invalid periods, keeps combined output draft-only, does not publish or overwrite plans, and has no production registry dependency. A future approved phase must connect reviewed curriculum provenance and variable capacity to persistent authorized records, reconcile the fixed existing annual Zod contract, add school/year/board/track mismatch persistence checks, and conduct qualified academic review. `ai-testing-planner` remains absent and was not created, renamed or substituted.

## Tests

Passed locally:

- `node scripts/test-two-skill-composition.mjs` — independent identities, canonical/runtime integrity, deterministic manifest hash, synthetic Class 6 variable capacity and approval guard.
- `node scripts/test-skill-routing.mjs` — separate package integrity plus 24 teaching grade/mode loads and stable hashes.
- `node scripts/test-curriculum-registry.mjs` — source selection/review/rights guards, disabled feature flag and SQL access-control fixtures.
- `node scripts/test-ask-synkai.mjs` — 16 mocked provider cases; no credential or real API request.
- `node scripts/test-pricing.mjs` — existing Premium lesson/annual loading, mocked Claude failure/validation behavior and pricing/entitlement fixtures; its displayed 429 is an intentional mock error-path case.
- `npm run lint` and `npx tsc --noEmit` — no reported diagnostics.
- `git diff --check` — no whitespace errors in tracked changes.

These technical checks are not proof of educational quality. No automated test establishes board compliance, curriculum correctness, teacher usability or academic approval; qualified human review remains required.

## Next phase requiring approval

Approve a staging-only integration that maps persistent, reviewer-approved curriculum provenance and school capacity into the existing generation workflow, revises schemas only where approved, and runs educator-scored synthetic evaluations under a defined model-spend cap. Separately approve any registry migration/RLS activation, model invocation, deployment or production rollout.

No deployment, production-data change, commit or push occurred.
