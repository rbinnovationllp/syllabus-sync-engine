# Syllabus Synk 2.0 — technical architecture

> Audit and planning only • 21 October 2026 • Rashi Bhartiya Innovation LLP (RBIL)
> Source baseline: `e8c7037ce2010a2a80fcfd4bb3bf26510d5d9942`, local `main`.
> Application, production data, billing, live curriculum and existing Skills are unchanged. Proposals below require approval.

## Existing foundation and proposed shape

Retain TanStack Start, React, TypeScript, Supabase/PostgreSQL, S3 and current payment integrations. Extend the existing application rather than introducing an independent learning platform. Existing annual/subject versioning, mapping approval, academic execution, organization membership and Premium entitlements are foundations. Full publishing, verified source editions, reviewed translations and competency portfolios remain proposals.

```mermaid
flowchart TD
  T[Teacher selects class, board, track, chapter, lesson] --> A[Authenticated server function]
  A --> E[Existing membership and entitlement checks]
  E --> C[Approved curriculum revision and capacity snapshot]
  C --> J[Atomic quota reservation and generation job]
  J --> P[Server provider adapter and local teaching Skill]
  P --> V[Schema and provenance validation]
  V --> D[Teacher draft and review]
  D --> L[Approved teaching material]
  L --> X[Existing academic execution and assessments]
  L --> B[Reviewed publication artifacts in private storage]
```

## Proposed data changes (additive)

| Domain | Proposed entities/links | Constraints |
|---|---|---|
| Authority | `curriculum_sources`, source revisions and applicability decisions | Exact board/year/locator/hash; rights and verification states; no generated official titles |
| Tracks | `curriculum_tracks`, curriculum edition/version, chapter/lesson/objective nodes | Separate official-aligned and supplementary identity; immutable approved revisions |
| School adoption | `school_curriculum_adoptions` | org/year/class and edition; adoption cannot exceed existing entitlements |
| Teaching | Extend Premium plan metadata to pin nodes, review status and capacity hash | Backward-compatible nullable fields for historical rows; new Track A flow requires validated links |
| Scheduling | Capacity snapshot linked to existing academic year/plan version | Engine authoritative; preserve completed lessons; explicit shortage outcome |
| Publishing | Editions, chapter revisions, reviews and artifacts | Approval hash, audience separation, rights, language and version |
| Assessment | Rubric/competency links, submissions, teacher evaluations | Organization and assignment ownership; minimal student identity |
| Training | Course versions, enrolments, attempts and verified completions | Distinguish participation, quiz completion and assessed teaching practice |
| Monitoring | Derived completion/competency views over real events | No synthetic counts presented as observations; suppress small-cohort disclosures |

These are conceptual names pending schema reconciliation, not migration instructions. Do not create a duplicate of an existing equivalent table. Audit legacy AI Future Force retirement before choosing any names or importing historical data. Proposed source/global content rows may be shared read-only; school adaptations, jobs and learner records are tenant-scoped.

## Server-function contracts

| Contract | Input → output | Authorization / acceptance |
|---|---|---|
| `listTeachingChoices` | class, board, year, track → entitled approved chapters/lessons | Verified active org membership; unresolved mapping shown unavailable |
| `generateTeachingSupport` | curriculum/lesson revision, capacity snapshot, language, facilities, idempotency key → job ID | Teacher scope and class entitlement checked before quota reservation |
| `getGenerationJob` | job ID → status and safe draft reference | Same organization; no provider raw response or hidden prompts |
| `reviewTeachingDraft` | revision, decision, expected hash → review state | Assigned teacher/reviewer capability; stale versions rejected |
| `recordLessonDelivery` | assigned lesson/version, outcome, date → progress event | Existing academic-execution ownership; duplicate event handling |
| `submitProject` / `evaluateProject` | assignment, artifact references / rubric evidence → submission/evaluation | Authorized learner/teacher model; file access scoped; no implicit public sharing |
| `completeTrainingStep` | enrolment, version, attempt → progress | Server validates actual requirements; cannot self-award privileged certification |
| `getAcademicSummary` | year/class/filter → aggregates with definitions | Coordinator/principal scope; small cohorts protected |

Use existing server-function transport and Zod conventions. These names describe contracts, not newly deployed REST URLs. Client-supplied org IDs are selectors only and must be verified; resolve resource ownership independently. Return typed safe errors and correlation IDs.

## Permissions and commercial compatibility

Visitors see approved public guidance only. Teachers see assigned/entitled classes and their school records. Coordinators review within delegated scope. School admins manage adoption and school access. RBIL content reviewers/publishers have explicit global-content capabilities, without routine access to private learner data. Super-admin actions require audited purpose and narrow permissions. Students/parents remain deferred until identity, consent and sharing policies are approved.

Reuse existing subscription catalogs and class entitlement RPCs. Define capability-to-entitlement mappings as a proposal for owner approval; do not infer that a new route grants free access or creates a billable upgrade. Preserve prices, trials, payment settlement and existing customer rights. Resolve first-membership ambiguity before supporting a multi-school switcher.

## Generation reliability and performance

A generation key includes org, content/source revision, Skill/schema/model versions, language, audience and relevant capacity/facility inputs. No cross-school cache of private context. Use atomic reserve/complete/release semantics and bounded concurrency; provider calls happen outside long database transactions. Jobs use idempotency and leases so worker restarts do not double charge. Persist usage counters without sensitive prompts. Handle provider timeouts, invalid structured output and cancellation explicitly.

Index tenant/year/class and foreign-key lookups, paginate content lists, and defer heavy render work. Reuse existing generation-job primitives before adding a queue service. Introduce a worker only when measured request duration and volume justify it. No national-scale throughput guarantee exists without representative load tests.

## Feature acceptance, tests and rollback

| Feature | Acceptance / automated checks | Release / rollback |
|---|---|---|
| Source/track mapping | Wrong-year and unapproved source rejected; source traceability complete for pilot | Additive schema, flag off; retain old route/data |
| Teacher selector/generation | Six-step flow works; entitlement/RLS/idempotency/schema/calendar tests | Pilot org allowlist; revert flag and adapter version |
| Review/publishing | Approval pins hash; wrong audience/tenant denied; print/Hindi checks | Disable new release; restore prior edition pointer |
| Assessment/portfolio | Rubric evidence linked; teacher ownership and student isolation tested | Disable new submissions, preserve evidence and export |
| Training | Completion derived from requirements; certificate issuer explicit | Disable new issuance; retain verifiable records |
| Dashboards | Real events reconcile to source; no hardcoded cohort metric | Hide faulty metric, keep underlying records |
| Offline/localization | No private shared-device cache; revision visible; translations reviewed | Disable sync/download feature, retain readable approved packs |

All UI changes require mobile, keyboard, screen-reader and loading/error-state checks. Deployment later requires staging restore rehearsal, migration preview, backup verification, build/test completion, controlled production approval and monitoring. Rollback must be application-compatible with additive schema; never drop user data to roll back. Actual PM2/Nginx/database configuration still needs authorized access verification.

## Open decisions

Choose pilot scope, reviewer capabilities, identity/consent model, explicit organization selector, source rights, entitlement packaging and service budgets. Exact schema names, queue choice and offline synchronization are unresolved until measured requirements justify them. No architecture implementation occurred in this audit.
