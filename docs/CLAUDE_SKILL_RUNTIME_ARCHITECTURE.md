# Claude Skill runtime integration architecture

Date: 21 October 2026. Scope: recognition, documentation and integration planning only. No runtime, database, Skill or production changes in this phase.

## Recommendation: explicit server-side composition

Reuse the current Anthropic backend and local Skill-loading pattern. The app does not automatically discover `.claude/skills/`. Current Premium calls load `server-skills/skills/ai-teaching-planner`, then call the Messages API and validate JSON with Zod. The new package is not referenced in application runtime code.

Proposed adapter, not implemented: `loadCurriculumSkill({task, grade, track, approvedPackageVersion})` returns selected instruction text, selected template, file manifest hash and schema version. Resolve an owner-controlled deployment root; restrict files to an explicit allowlist, normalize paths and reject traversal/symlink escapes. Never accept a browser-supplied filesystem path. Bundle approved files server-side during deployment and test loading independent of process cwd. Do not expose proprietary instructions in client bundles.

Always select SKILL.md plus only relevant references: annual tasks use competencies, board reference when applicable, annual template and update policy; teacher tasks add pedagogy/teacher-guide and selected existing lesson-band details; research tasks use source-quality/tool-safety/change/newsletter templates. Treat external source documents as untrusted data. Do not append the entire two packages blindly: duplicated/conflicting instructions consume tokens and obscure authority.

Precedence must be explicit: application security/authorization and approved official applicability decisions → pinned reviewed curriculum → approved Skill educational guidance → school constraints → teacher request → untrusted retrieved text. The model cannot approve content, change entitlements or grant itself tools. Resolve conflicts by returning review-needed, not a fabricated official mapping.

## Proposed invocation contract

Input: authenticated organization context; class/board/year/track; task; immutable curriculum/chapter/lesson IDs; approved source locators; deterministic capacity snapshot; language; facilities; non-identifying accommodations; expected output schema; idempotency key.

Output: draft/review-needed status, structured content, objective/source links, warnings, teacher-only fields and provenance. Persist package hash, selected files, model, schema, curriculum/source revisions, capacity hash, usage and actor. Application code sets approval status; never trust a generated `APPROVED` label.

Reuse class entitlements, `premium_claim_generation`, generation jobs, context-hash cache and persistence rather than create another billing engine. Cache keys must also include model, schema, new package hash, source/curriculum version, language, audience and relevant school context. Keep tenant-private content isolated. Never regenerate or overwrite an approved existing plan merely because a Skill hash changed.

Retain Zod validation; add provenance/period-sum/audience checks and explicit truncated/refused response handling. Markdown templates need deliberate schema adapters because current lesson output uses a detailed A–R format. Separate deterministic period calculation from model suggestions. Bounded retries must not duplicate quota charging or silently call another provider. Safe user errors hide raw responses; logs contain correlation ID/provider/category/tokens/latency, not keys or school prompts. Continue server-only `process.env.ANTHROPIC_API_KEY`.

## Native API Skills: evaluated alternative, not enabled

The current [Anthropic API Skills guide](https://platform.claude.com/docs/en/build-with-claude/skills-guide), checked 21 October 2026, describes uploaded custom Skills, workspace scope, container selection by ID/version and required code execution with a compatible model. A local Claude Code directory is not such an uploaded Skill. A native deployment needs a real returned ID, pinned version, supported tool/model combination, continuation handling and artifact policy. Older indexed guidance and current pages differ on beta details; verify the chosen tool version's current headers directly before implementation rather than copying historical flags.

Public Ask already contains optional container/custom-Skill configuration and bounded continuation. That does not verify registration of this package or compatibility of its configured model/tool. Its short-response token budget is also not an annual curriculum pipeline. `skill_synthetic` is unverified and must not be used as proof of a registered Skill. No Skills API was called and no package uploaded.

Prefer local composition for the first text/JSON pilot: it fits current code and avoids unnecessary execution containers. Native Skills can be reconsidered if real file-generation tasks justify them. Never share execution containers or private artifacts across schools; review workspace isolation and retention requirements before any hosted approach.

## Future research service — design only

An external scheduled backend would retrieve only approved official/provider sources, enforce HTTPS/host allowlists and private-network/redirect restrictions, cap size/time, record retrieval hashes/dates, and extract untrusted text. It would verify India availability, age/consent terms, data retention, language/accessibility and costs from provider sources. Unknowns stay review-needed.

The Skill then drafts age-banded recommendations and an INFO/SUPPLEMENT/MAJOR proposal. An editor reviews evidence and newsletter text; a school authorizes substantive adoption. Sending requires separate explicit authorization and recipient preferences. Jobs need deduplication, budgets, cancellation and a kill switch. Suggested daily/weekly/monthly cadence in the package is a proposal, not an active automation. No background job, notification or email was created.

## Readiness gate

Owner-approved pilot and reviewer; complete source/rights decisions; tested package manifest; schema adapters; deterministic calendar input; privacy-approved context; model availability/cost check; mocked security tests and educator-scored examples; compatible rollback. Production environment and current billing balance remain unverified. This report changes no runtime configuration.

## Validation addendum — 22 October 2026

The repository now has an uncommitted compatibility implementation: the existing teaching-planner loader reads a curriculum-skill entrypoint, curriculum references/templates and legacy grade-band adapters. This is not the proposed task-specific, approved-package adapter described above. In particular, it does not establish a reviewer-controlled package release, source applicability, school adoption, publication control or safe production deployment.

The appropriate next technical action remains an owner-approved staging review of this divergence against the proposed architecture. This phase did not change, activate, deploy or roll back runtime behavior.
