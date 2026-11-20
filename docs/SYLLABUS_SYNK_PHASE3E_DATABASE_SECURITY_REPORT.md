# Phase 3E database security report

## Environment

No verified disposable local PostgreSQL/Supabase host, database name or credentials were available. No SQL was executed. Therefore RLS, grants, RPC transactions, concurrency and rollback are **not validated**.

## Static/mocked matrix

| Area | Expected | Actual evidence |
|---|---|---|
| Anonymous/direct table writes | denied | proposed migration requires revoked direct privileges/RPC-only writes; not executed |
| Academic authority | explicit assignment, not `super_admin` by implication | design requirement; no live mapping exists |
| Self approval | denied | local governance test passes |
| Invalid transitions/publication | denied | local governance test passes |
| Cross-school adoption/resolver | denied | synthetic resolver/repository tests pass |
| Unapproved/retired/mismatched adoption | denied | local model/repository fail closed; database untested |
| Capacity range/duration | 1–7 / 20–180 | local model/repository tests pass |
| Audit forgery/modification | denied | schema/RPC requirement only; untested |
| Concurrent adoptions/audit rollback | atomic failure | untested; requires database transaction tests |
| Hash tampering | fail closed | repository contract test passes; immutable content snapshot still missing |

## Defects/blockers

The existing proposed migration is incomplete: it lacks academic-authority assignments, append-only audit table, secure transition RPCs, fixed search paths, RLS policies, grants/revokes, partial-active adoption constraints and immutable content storage. Do not apply it as written. The source registry is separate metadata and cannot authorize curriculum approval.
