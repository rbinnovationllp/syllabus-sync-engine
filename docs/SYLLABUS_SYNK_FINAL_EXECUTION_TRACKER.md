# Final Execution Tracker

| ID | Task | Priority | Status | Evidence / blocker |
|---|---|---:|---|---|
| A1 | Real QA JWT authentication | P0 | PASS | 2026-11-29: seven synthetic accounts established real QA-issued sessions; credentials/JWTs not logged. |
| A2 | Real QA RLS/cross-school operations | P0 | IN PROGRESS | JWT establishment complete; permitted/denied API operations remain. |
| B1 | Isolated authenticated browser suite | P0 | PENDING | Depends on A1 and local QA server. |
| C1 | Mock external-service suite | P1 | PENDING | Mock configuration required. |
| D1 | Fresh technical gates | P0 | PENDING | Run sequentially and capture exits. |
| E1 | Production migration compatibility | P0 | BLOCKED | Owner-run read-only metadata export required; script prepared at `docs/qa/PRODUCTION_READ_ONLY_SCHEMA_INSPECTION.sql`. |
| F1 | Release-candidate inventory | P0 | PENDING | Depends on A-D; excludes QA secrets. |
