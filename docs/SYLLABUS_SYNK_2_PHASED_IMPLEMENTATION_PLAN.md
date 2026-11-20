# Syllabus Synk 2.0 — phased implementation and approval plan

> Audit and planning only • 21 October 2026 • Rashi Bhartiya Innovation LLP (RBIL)
> Source baseline: `e8c7037ce2010a2a80fcfd4bb3bf26510d5d9942`, local `main`.
> Application, production data, billing, live curriculum and existing Skills are unchanged. Proposals below require approval.

## Current state and delivery principle

Phase 0 documentation is complete at the local baseline, with explicit production-access and academic-applicability gaps. Existing planners, mapping, Skill, subscriptions and progress functions support incremental work. The platform is not yet a reviewed twelve-class publishing/training system. Complete and validate one teaching workflow before bulk generation.

Recommended pilot: one willing school, Class VI, CBSE Track A, one verified chapter, English and a reviewed Hindi counterpart, with a printable alternative. Keep student identities out of initial AI calls; use teacher-entered non-personal evidence. The school and curriculum lead must confirm the selection.

## Phases, gates and estimates

Estimates are planning ranges in **engineering person-weeks**, not delivery promises. They assume access to staging, a curriculum lead and timely review. Editorial work is additional and may dominate elapsed time.

| Phase | Scope and reusable base | Engineering estimate | Exit gate |
|---|---|---:|---|
| 0 — audit | Nine reports, code/schema/Skill review, safe tests, evidence register | Completed documentation | Owner accepts scope and explicitly approves next work |
| 1 — CBSE III–VIII mapping plan | Source registry, track/year identities, applicability review; first pilot mapping using current mapping system | 3–5 | Pilot fully traced/approved; remaining six-class mapping backlog assigned; IX–XII conflict not silently resolved |
| 2 — teaching workflow | Class→board→track→chapter→lesson; approved context; calendar adapter; reviewed lesson/worksheet/rubric | 4–7 | Teacher can select, generate, review, teach and record evidence; tenant/security tests pass |
| 3 — publishing | One student chapter + paired guide first, then approved edition assembly and download controls | 4–6 | Academic/rights/Hindi/accessibility review and classroom pilot pass before expansion |
| 4 — Classes I–XII supplementary | Refine class plans, content authoring and approved guide production | 5–9 platform effort | Class-by-class editorial release; do not wait to generate every class at once |
| 5 — inclusion/languages/offline | Foundational accessibility starts earlier; expand regional languages and safe offline use | 4–8 | Target-school/device validation, reviewed translations, privacy-safe offline controls |
| 6 — monitoring/training/institutions | Existing progress dashboards, real competency events, training completion, staged scale | 5–9 | Reconciled metrics, training issuer clarity, restore/load tests and institutional pilot acceptance |

Total platform work is roughly 25–44 engineering person-weeks across later phases, excluding content production and unresolved rework. Two engineers do not halve all elapsed time because phases, academic approvals and school trials have dependencies. A narrow Phases 1–3 pilot may take approximately 8–12 calendar weeks with two engineers and available reviewers; re-estimate after Phase 1. Nationwide rollout requires additional operations, contracts and support planning.

## Pilot backlog and definition of done

1. **Source mapping:** register the exact approved chapter/source version and rights; resolve official/supplementary labels. Acceptance: reviewer can trace every objective and see unverified items blocked.
2. **Context contract:** add approved curriculum revision and deterministic capacity inputs to existing Premium service. Acceptance: wrong year, wrong school, unavailable class and excess capacity fail safely.
3. **Teacher UI:** extend an existing teaching entry point. Acceptance: the requested selector sequence works on mobile/keyboard and explains unavailable choices.
4. **Generation/review:** revise the local Skill only after approval, pin provenance and store a draft. Acceptance: teacher correction/review is required before shared publication; retries do not duplicate billing.
5. **Teaching pack:** one original activity, worksheet, answer guide, rubric and no-device option. Acceptance: academic, language and rights sign-offs attach to the exact revision.
6. **Delivery evidence:** use existing academic execution records. Acceptance: completed/pending status reconciles and a closure reschedule preserves completed learning.
7. **Pilot evaluation:** observe teacher preparation time, usability and competency evidence. Acceptance: educator-approved rubric and issue review; no efficacy claim from a tiny sample.

## Testing and release discipline

Preserve the passing mocked Ask/Premium tests and repair stale test imports before expanding CI. Add contract/RLS/authorization tests for each new resource, reviewed-source fixtures, capacity tests, provider timeout/auth/rate/invalid-output cases, payment/entitlement regression tests and one end-to-end teacher journey. Accessibility and academic review require human evidence alongside automation.

Use synthetic staging data. Verify backups and restore procedure before any later migration. Review SQL for destructive operations, especially historical AI Future Force retirement. Release additive migrations and backward-compatible code behind pilot flags; observe errors, quotas and support reports. Rollback disables the feature and returns to the previous reviewed artifact/provider configuration without removing learner records or changing subscriptions. Production deployment requires separate explicit approval after staging evidence is available.

## Owner approval decisions

| ID | Decision requested | Recommended boundary |
|---|---|---|
| D1 | Approve Phase 1 implementation in local/staging only; choose pilot school/grade/year | One Class VI CBSE chapter; expand III–VIII mapping after source review |
| D2 | Confirm two-track names and legacy data policy | Separate board-aligned and supplementary identities; inspect backups before touching retired data |
| D3 | Appoint academic, Hindi/accessibility and rights reviewers | Human approval required before publication; documented role separation |
| D4 | Approve data-handling policy and adviser review | No student personal data sent to AI until arrangements and permissions are approved |
| D5 | Approve engineering/editorial budget and AI spend cap | Pilot ceiling first; no bulk generation or new paid infrastructure without scope approval |
| D6 | Decide future packaging after pilot | Preserve every existing price, trial and entitlement now |
| D7 | Approve later staging-to-production release separately | Evidence-based release/rollback review; no deployment in this execution |
| D8 | Decide remote Anthropic Skill need and valid configured identity | Local Skill remains reusable; do not adopt `skill_synthetic` as a real production Skill |

Codex can implement approved engineering work, tests, tooling, source metadata structures and draft content scaffolds. Only authorized people can approve academic applicability, content rights, school consent/processor arrangements and publication. Stop here until the owner approves a bounded next phase.
