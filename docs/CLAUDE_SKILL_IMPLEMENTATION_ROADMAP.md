# Claude Skill implementation roadmap and costs

Date: 21 October 2026. Scope: recognition, documentation and integration planning only. No runtime, database, Skill or production changes in this phase.

## Completed now

Read the complete package, checked front matter and local references, mapped existing application integration points, added concise project agent guidance and produced five reports. Existing application and Skill content remain unchanged. Prior local Phase 1 code is preserved, not deployed by this work.

## Proposed sequence

| Step | Scope | Engineering estimate | Dependencies / exit criteria |
|---|---|---:|---|
| 1 | Approve one task/grade/track and reconcile educational reference priorities | 1–2 days | Named academic lead, valid sources, rights and agreed expected outputs |
| 2 | Task-specific server loader and deterministic package manifest | 2–4 days | No path traversal/client bundling; missing file fails safely; deploy-path tests |
| 3 | Structured adapter into existing Premium generation | 3–5 days | Schema compatibility, capacity inputs, tenant-safe cache/idempotency and quota tests |
| 4 | Review/provenance/version linkage | 4–7 days | Approved data design; preserves historical plans; no automatic adoption |
| 5 | Synthetic staging pilot and educator evaluation | 3–5 days | All ten package scenarios plus security cases; human quality sign-off |
| 6 | Controlled release preparation | 1–2 days | Separate deployment approval, rollback, measured budget and monitoring |

Total roughly 14–25 engineering days for a narrow integration, assuming the broader review/version infrastructure is available or can be minimally extended. If that infrastructure is missing, the earlier 2.0 phased plan remains the larger estimate; these figures are not additive promises or a complete national rollout budget. Academic/language review, access delays and official-source clarification add elapsed time.

Research scheduling/newsletter distribution is a later separately approved project. It is not included in this pilot or activated by package recognition.

## Testing requirements

Turn the ten Markdown scenarios into fixtures and an educator-reviewed rubric: source honesty, correct track/year, age appropriateness, no-device option, feasible timing, teacher control, Hindi equivalence and protected existing versions. Add missing files, symlink/path traversal, changed manifest, prompt injection, wrong-school cache, forged approval, unauthorized source, invalid/truncated model output, timeout/auth/rate failures and quota replay tests. Run payment/entitlement regressions because the adapter reuses paid generation infrastructure. Evaluate actual outputs only with approved non-sensitive fixtures and a bounded spend cap.

Use browser/mobile/keyboard testing for future UI changes. Before release, verify packaged Skill files from the actual built server working directory, model availability, database policies and rollback. A successful build does not prove academic correctness; a structural package check does not prove Claude Code discovered or invoked the Skill.

## Operating cost scenario

The [official pricing page](https://platform.claude.com/docs/en/about-claude/pricing), checked 21 October 2026, lists Sonnet 4.5 at $3/million input and $15/million output tokens. That is the inspected backend default, not a recommendation to retain it indefinitely; availability and current production override must be verified before runtime work.

At an assumed 12,000 input and 4,000 output tokens per draft: `0.012 × $3 + 0.004 × $15 = $0.096`. A 100-draft pilot costs about $9.60, or $11.52 with a 20% retry/revision allowance. 1,000 such drafts/month is $96, or $115.20 with that allowance. Larger book/annual outputs and repeated context increase cost. No cache discounts are assumed. Native code execution, retrieval and artifact storage may add charges; price them separately if chosen.

Local loading itself needs no additional paid API. A provisional incremental infrastructure allowance of $0–$25/month for a small text-only pilot assumes existing VPS/DB headroom; this is not a vendor quote or capacity guarantee. Human academic/language review and source licensing are separate, likely larger costs. Do not infer that existing subscription prices cover these scenarios. Set a pilot spend cap and measure tokens, rejection rate and reviewer time before expansion. No customer pricing, trials, credits or billing settings were changed.

## Verification in this phase

All 17 files were read; entrypoint metadata and referenced local paths checked. Package hashes are in the discovery report. A before/after integrity snapshot covers application source, server Skills, the new `.claude` package, migrations and scripts. This documentation-only task does not need another production build or model call; the previous full TypeScript run remains incomplete and is not represented as passing. Earlier build and mocked tests belong to the previous implementation step, not validation of new runtime integration.

## Risks and approval request

Outstanding: package not yet committed/deployed; no executable Skill tests; CBSE transition ambiguity; full handbook mapping/rights/fingerprints; source versus template naming differences; current two-period annual schema; fragmented providers; model lifecycle; actual production limits and billing; human review appointments; package release and retention policy.

Recommended next owner-approved step: implement and test only the server-side task-specific loader and structured annual-plan adapter in local/staging using synthetic Class VI supplementary data, with no live-plan overwrite and no automatic publication. Do not upload a hosted Skill, start research jobs or deploy without separate approval.

## Validation addendum — 22 October 2026

Completed in this phase: package discovery/structure verification, documentation routing correction, module inventory, and safe local structural tests. `node scripts/test-skill-routing.mjs` passed (15 synchronized files, routing/reference checks, 24 grade/mode loads and deterministic hashes). `node scripts/test-curriculum-registry.mjs` passed (selection/review/rights guards and SQL access-control checks). These are local structural tests; they do not approve academic content or production deployment.

Still pending owner direction: the filesystem location and definition of `ai-testing-planner`; a decision on whether to retain, redesign or revert the already-uncommitted runtime replacement; source/board review; staging evaluation; migration/deployment approval; and all production activation. No commit, push, deployment, paid API call, schema application or live-record change occurred in this phase.
