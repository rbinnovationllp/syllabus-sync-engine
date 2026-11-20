# Phase 3B — Independent Validation and Staging Readiness

Date: 22 October 2026. This was local inspection and mock/local-test planning only. No deployment, commit, push, migration, registry activation, paid API call, production data access or commercial/authentication change occurred.

## Baseline and Phase 3A verification

Working tree contains the Phase 3A package/loader/composer/test/report additions, prior registry work, and unrelated untracked documentation. The tracked modifications at review start were `src/lib/ai-teaching-planner-skill.server.ts` and the existing curriculum-mapping route; all were preserved. Phase 3A's two independent skill packages and separate runtime curriculum directory are present. The stale `AGENTS.md` description of the old replacement was corrected to match the actual separated state.

## Package and composer results

`ai-teaching-planner` has its original identity, ELI6–18 guidance, five grade bands and A–R classroom-delivery contract. `syllabus-synk-ai-curriculum` has a distinct identity in both canonical and runtime locations. Runtime package manifest file allowlisting plus deterministic aggregate hashing are implemented; loaders fail for invalid approval/context, missing root, invalid manifest or integrity mismatch. The curriculum loader selects only task-relevant allowed references. `ai-testing-planner` remains absent and was neither created nor substituted.

The composer is **prototype-only**. Curriculum-only routes only curriculum context. Combined annual/lesson paths load an approved curriculum context first, then the appropriate teaching context, return `draftOnly`, and retain curriculum provenance in memory. It requires school ID, grade, board, year, track, version, approval and positive weekly periods. It does not persist/verify an actual school curriculum record, inspect board/class compatibility beyond supplied context, or invoke a model. Synthetic Class 6/three-period tests establish technical routing only, not output quality.

## Premium integration status

Premium is **not integrated** with the composer. `ai-education-premium-generation.server.ts` still directly uses `loadTeachingPlannerSkill`; annual output remains `periods_per_week: 2` under the existing Zod schema; cache/persistence use only the teaching skill hash and existing annual-plan context. Existing entitlement RPC checks, quota claims, organization-scoped cache hashes, Zod parsing, error mapping and draft persistence remain untouched. This protects current behavior but means curriculum version, source identity, variable capacity and reviewer approval are not part of real Premium generation.

## Security and data-integrity findings

- Positive: loaders use fixed roots, file allowlists, integrity hashes and no browser filesystem path; composer requires an approval flag and school ID; existing Premium cache keys include `orgId`.
- Blockers: approval status/version, board/track/year compatibility and teaching capacity are caller-supplied prototype values rather than authorized persistent records; composer is not bound to entitlement/RLS; package integrity does not protect against an authorized local edit followed by manifest update; production prompt-injection/source governance requires approved retrieval/persistence design.
- Registry remains disabled. Future registry work requires its proposed source/edition/chapter/citation tables, indexes, tenant-safe RLS, reviewer/publication permissions, source-hash validation, migration backup/rollback and generated type refresh. None was applied.

## Academic-quality coverage

Technical fixtures verify identity, selected references, grade band, Class 6 synthetic approval, three weekly periods, draft-only signaling and A–R instruction preservation. They do not generate model output. Required human review covers factual accuracy, board applicability, progression, age suitability, teaching clarity, low-resource alternatives, multilingual appropriateness, assessment/answer-key validity, privacy/tool safety and classroom practicality.

## Test status

Previously executed local checks remain passing: `test-two-skill-composition`, `test-skill-routing`, `test-curriculum-registry`, `test-ask-synkai`, `test-pricing`, ESLint, TypeScript and `git diff --check`. Provider/Premium tests are mocked/local; intentional simulated error cases make no external calls. Passing checks establish technical behavior, not readiness or academic approval.

## Release blockers and Phase 3C recommendation

Do not stage or release until persistent approved-curriculum provenance, school/role authorization, variable capacity, board/year/track compatibility, composer-to-Premium feature-flag integration, cache provenance, schema/RLS review, academic evaluation and rollback tests are approved. Phase 3C should be a separately approved staging-only integration using synthetic records, a disabled-by-default feature flag, restricted model spend, security regression tests and named academic reviewers. See [staging checklist](SYLLABUS_SYNK_STAGING_READINESS_CHECKLIST.md).

Required owner approvals: schema/RLS scope; persistent approval model; staging environment and synthetic accounts; feature flag; model key/spend cap; payment isolation; reviewer roster/acceptance rubric; rollback owner; and any eventual deployment.
