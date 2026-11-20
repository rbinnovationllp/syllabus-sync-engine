# Phase 3D — Academic Approval, Adoption and Capacity Foundation

Date: 22 October 2026. Local implementation/design only. No database migration was applied; no deployment, production access, production data modification, paid API call, commit or push occurred.

## Inventory and authorization findings

The working tree retained all prior Phase 3A–3C changes plus unrelated registry/report work. Existing verified roles are global `super_admin`, `admin`, `teacher`, `coordinator` and `viewer`, with organization membership authorization. The requested RBIL academic reviewer, school super admin and principal are business concepts, not verified distinct database roles. This phase does not grant them new rights.

## Lifecycle, approval and adoption model

Local governance code models `draft → submitted → reviewed → approved → published → retired`, with rejection/revision paths. Approval requires RBIL academic authority and rejects self-approval; publication requires that authority. School adoption is distinct and requires a published matching version plus school-admin/principal authority. Adoption validates school, board, class, track and academic year and retains historical/superseded records rather than overwriting plans.

Teaching capacity is modeled by school/year/class/track with 1–7 weekly periods and 20–180 minutes, authorized separately and historically attributable. The synthetic resolver fail-closes on missing/mismatched adoption, version, school or capacity and returns only approved provenance for the Phase 3C composer.

## Database/RLS design and resolver status

`20261022000100_curriculum_governance_PROPOSED.sql` is an unapplied proposal, not live schema. It adds version governance, school adoption and capacity rows. It deliberately requires follow-up audit events, private authorization functions, transition RPCs, RLS/revokes, generated types and disposable staging tests before application. Existing `20261021000100_curriculum_source_registry.sql` is source metadata, not an approval registry. See [schema/RLS review](SYLLABUS_SYNK_PHASE3D_SCHEMA_AND_RLS_REVIEW.md).

The real Phase 3C resolver remains fail-closed because no trusted live repository is authorized. The local synthetic adapter is testable only and is not wired to routes, production data or feature flags.

## Tests and security results

Added `node scripts/test-curriculum-governance.mjs`: lifecycle transitions, self-approval rejection, publication authority, school isolation, invalid capacity and resolver fail-closed behavior pass. Existing two-skill/Premium tests, routing, registry, provider mocks, pricing fixtures, lint, TypeScript and diff checks remain required regression checks. Mock passing does not prove RLS, live persistence or academic quality.

## Compatibility and remaining work

Legacy Premium behavior remains unchanged with flags disabled. No subscriptions, quotas, Razorpay, authentication, roles, approved plans or school records were changed. No admin UI was built because secure server-side approval RPCs and authority mapping do not yet exist.

Phase 3E requires explicit approval for an isolated staging database migration/RLS/RPC implementation, authority-role mapping, audit schema, trusted repository adapter, generated types, feature-flagged route integration, synthetic tenant security tests and named academic reviewers. Do not apply the proposal or enable flags before that approval.
