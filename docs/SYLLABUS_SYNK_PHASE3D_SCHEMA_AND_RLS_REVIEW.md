# Phase 3D schema and RLS review

The existing source registry is metadata/citation governance only; it is not suitable as an academic approval or school-adoption registry. The unapplied proposal `20261022000100_curriculum_governance_PROPOSED.sql` adds immutable version governance, school adoption and capacity records.

| Capability | Proposed table | Authorized action |
|---|---|---|
| Version lifecycle/audit | `curriculum_version_governance` plus required audit events | RBIL academic authority reviews/approves/publishes; author cannot approve own content |
| School adoption | `school_curriculum_adoptions` | School admin/principal adopts a published, matching version only |
| Capacity history | `school_ai_teaching_capacity` | School admin/principal sets 1–7 periods and 20–180 minutes |

Actual roles found are global `super_admin`, `admin`, `teacher`, `coordinator`, `viewer`, plus organization membership roles. “Principal” and distinct RBIL academic reviewer are not presently verified database roles; they require an approved authority mapping, not a browser label.

Required RLS: school rows select only through `private.is_org_member(org_id)`; mutation only through narrowly scoped RPCs using `private.is_org_admin` plus a verified reviewer/academic-authority function; global curriculum read only for published entries; no authenticated direct insert/update/delete to approval/adoption/capacity tables. Every RPC must write an append-only audit event, validate matching edition board/grade/track/year, reject self-approval and retire rather than delete history.

Migration order: source registry review → governance tables/audit → private authorization functions → RLS/revokes/RPCs → indexes/constraints → generated types → disposable staging RLS tests. Rollback cannot safely erase adopted/history rows; disable feature flags and retire/revoke records instead. Static SQL is not proof of live RLS security.
