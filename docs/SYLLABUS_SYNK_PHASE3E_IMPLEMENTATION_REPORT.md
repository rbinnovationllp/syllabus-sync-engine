# Phase 3E — Secure Governance Database Preparation

Date: 22 October 2026. Local-only work. No migration, deployment, production/shared database connection, paid API call, production access, commit or push occurred.

## Initial inventory and authority model

All Phase 3A–3D modifications remained uncommitted and were preserved. Verified roles are `super_admin`, `admin`, `teacher`, `coordinator`, `viewer` plus organization membership. No verified RBIL academic-authority assignment exists, so this phase did not treat global/school admins as automatic approvers or seed an authority user.

## Implementation

Added `curriculum-governance-repository.server.ts`, a server-only repository contract that resolves only trusted adoption/version/capacity context and fails closed for missing, cross-school, unapproved, hash-invalid, capacity-invalid or empty-objective data. It is intentionally isolated from Premium routes until database/RLS validation exists. Added local tests using synthetic data only.

The Phase 3D SQL proposal was inspected and found incomplete, not safe to apply. It remains unapplied. Required future migration additions are academic-authority assignments, immutable curriculum-content snapshots, append-only audit events, fixed-search-path security-definer transition/adoption/capacity RPCs, RLS/revokes, grants, partial unique/exclusion constraints, indexes, generated types and disposable database tests.

## Lifecycle/RLS/RPC status

Local governance tests cover lifecycle, self-approval rejection, publication authority, school adoption isolation and capacity validation. They are not database authorization evidence. The required database lifecycle must be RPC-only and atomic: submit, review, approve/reject, publish, retire, adopt/supersede, configure/revise capacity and history reads; each must derive actor from `auth.uid()`, verify explicit academic or organization authority, write an audit event and fail fully on audit failure. See [database security report](SYLLABUS_SYNK_PHASE3E_DATABASE_SECURITY_REPORT.md).

## Database validation environment

Blocked: neither `psql` nor Supabase CLI/local connection identity was available, and no environment variable established a local disposable database. No destructive command or migration execution was attempted. Static review and mock tests cannot prove RLS, grants or transactional security.

## Premium/feature-flag status

Legacy Premium stays unchanged when the exact server-side two-skill flag is disabled. The enabled integration remains fail-closed until a real repository implements the new contract. No real school can use it, and no automatic publication/adoption is possible.

## Tests and next phase

`node scripts/test-curriculum-governance-repository.mjs` passes for trusted context and fail-closed cases. Existing governance/two-skill/Premium mock, lint, TypeScript and diff checks remain required regressions. Phase 3F requires owner approval for a named disposable database, complete migration/RPC/RLS implementation, genuine SQL security matrix, authority-assignment process, immutable snapshots, generated types and isolated staging evaluation.
