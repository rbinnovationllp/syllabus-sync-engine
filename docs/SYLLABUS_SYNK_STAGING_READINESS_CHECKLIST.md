# Syllabus Synk staging readiness checklist

No item below authorizes deployment. Every item must be complete and owner-approved before any staging release.

- [ ] Isolated staging project, database, storage, credentials and logs; no production connection or copied student data.
- [ ] Synthetic schools, teacher accounts and academic-reviewer accounts with least-privilege roles.
- [ ] `CURRICULUM_REGISTRY_ENABLED` remains false unless separately approved migration/RLS review is complete.
- [ ] Curriculum package manifest/hash verified in the built server path; canonical/runtime drift fails closed.
- [ ] Approved curriculum-version, board, year, track, capacity and school-authorization persistence design implemented and reviewed.
- [x] Local-only governance model and synthetic resolver validate lifecycle, separation of duties, adoption and 1–7-period capacity; no live database adapter exists.
- [ ] Apply only a separately reviewed governance migration with audit RPCs, RBIL academic authority mapping, school RLS, generated types and disposable staging RLS tests.
- [x] Fail-closed database repository contract validates resolved adoption/version/hash/capacity context; it is not connected to a live database.
- [ ] Phase 3E.1 real database validation: blocked because Docker, PostgreSQL CLI, Supabase CLI and usable WSL are unavailable; no disposable database was created or tested.
- [ ] Composer wired only behind a staging feature flag; existing Premium path remains available for controlled comparison.
- [x] Local code has an exact-string, server-side `SYLLABUS_SYNK_TWO_SKILL_PREMIUM_ENABLED` flag; missing/malformed values disable the path. It is not enabled in any environment by this work.
- [x] Local enabled path fails closed when no trusted approved-curriculum resolver is available; synthetic tests exercise one, two and three periods only.
- [ ] Variable-period annual schema/output contract approved; no implicit two-period assumption.
- [ ] Model configuration uses a restricted staging key, spend cap, rate limit, redacted logs and emergency disable switch.
- [ ] Razorpay/webhooks/payment providers disabled or sandbox-isolated; no customer charge path.
- [ ] Security tests cover tenant isolation, forged approval, cache-key separation, path traversal, manifest failure and prompt injection.
- [ ] Academic reviewers approve synthetic outputs for accuracy, age suitability, alignment, assessment validity and classroom practicality.
- [ ] Acceptance tests cover annual and lesson draft generation, A–R JSON validation, error handling, rollback and no automatic publication.
- [ ] Rollback restores the prior deployment and disables the feature flag without deleting curriculum history.
- [ ] Owner approvals recorded for staging deployment, schema scope, model spend, reviewer roster and rollback owner.
