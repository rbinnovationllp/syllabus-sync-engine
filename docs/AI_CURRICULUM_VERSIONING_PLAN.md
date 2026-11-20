# AI curriculum versioning and school protection

Date: 21 October 2026. Scope: recognition, documentation and integration planning only. No runtime, database, Skill or production changes in this phase.

## Existing foundation

Existing curriculum snapshots/restore, mapping-run approval, Premium generation hashes/jobs and teaching-progress records are reusable. The local Phase 1 registry adds proposed edition/source metadata but its migration is not deployed. None of these alone establishes a complete global editorial approval and school-adoption lifecycle. No schema or record changes were made in this documentation phase.

## Separate identities

Maintain distinct identifiers for educational package release, official source revision, global curriculum edition, generated draft, school-adopted version, lesson artifact and actual delivery event. Pin board, class, track, academic year and language. A new model/Skill release must not silently alter any school adoption pointer. Preserve old outputs and the provenance needed to explain them.

## Proposed states and authorization

`proposed → draft → academic_review → rights/language/accessibility_review → approved → published`.

Rejected drafts retain feedback; changes after approval create a new revision and invalidate affected approvals. Approval signs the exact content hash and actor/time. Published editions are immutable; corrected material becomes another edition. Withdrawal blocks new adoption and warns authorized users without deleting historical teaching records. These state rules are proposed server enforcement, not model instructions alone.

RBIL academic reviewers approve educational correctness and source applicability. Rights/language reviewers approve their respective scope. Authorized publishers release globally approved material. School admins/coordinators select compatible versions within existing role restrictions and entitlements. Teachers may adapt drafts within school policy but cannot mutate global approved material. A model cannot assume any of those roles.

## Change classes

| Level | Effect | Required action |
|---|---|---|
| INFO | Verified informational update; no lesson changes | Editorial review only; separate permission for distribution |
| SUPPLEMENT | Optional activity/tool/resource | Academic/safety/rights review and school choice; no automatic timetable insertion |
| MAJOR | Objectives, board alignment, assessment or periods change | Full content approval, impact diff, school-admin adoption authorization and transition plan |

Every proposal records rationale, dated evidence, old/new versions, affected grades/years/tracks, added/removed objectives, before/after lessons, period deltas, assessment effects, cost/privacy implications, reviewer decisions and rollback. Contradictory board sources block official applicability claims until the curriculum lead resolves them.

## Protect current schools

New drafts are saved independently of current annual plans. Compare against the school's pinned version, not simply the latest generated row. Completed lessons and assessments retain their original version. A midyear adoption affects only explicitly approved future work; show any prerequisite gaps and capacity shortage. Recompute proposed dates with the deterministic engine, then require school confirmation. Use transactional optimistic concurrency to reject adoption if the current plan changed while it was under review.

New schools may be offered the latest approved compatible edition, but adoption remains an explicit action with the school's calendar. Existing schools retain their chosen version until authorized change. Keep private school adaptations separate from global templates. Existing billing and class rights remain unchanged.

## Comparison and rollback

Display semantic diffs for objectives, source references, timing, assessment and student-facing language; do not rely solely on text diffs. Classify source/tool updates as material or editorial and explain the impact. Store who approved what and when, without sensitive prompts in operational logs.

Rollback changes an adoption pointer to a previously approved compatible edition and reconciles future lessons; it never erases delivered records. Preserve the withdrawn edition and review trail. Restoring old objectives midyear can itself require school approval. Database backup/restore is separate from curriculum version rollback and needs a tested operational procedure.

## Required tests before implementation release

Wrong-year/board/track rejection; unauthorized school adoption; cross-tenant draft isolation; no automatic adoption after new Skill release; approval invalidated by content changes; concurrent adoption conflict; retained historical lesson IDs; completed periods unaffected; material-change review; teacher/student answer separation; rollback compatibility; deleted/withdrawn source handling. Use synthetic data and staging only until separately approved.

## Owner decisions

Appoint reviewers, choose pilot school/class/year, define delegated approval roles, retention and withdrawal communications, reconcile competing supplementary drafts, and approve a migration design before coding schema changes. This plan is not an instruction to run an existing restore function or modify live plans.

## Validation addendum — 22 October 2026

No curriculum records, approvals, schedules or production databases were changed during this validation. The currently uncommitted source-registry and runtime-skill work remains outside this plan's authorization boundary. Before any runtime curriculum output is used, it must enter the draft → educational review → school adoption → authorized publication lifecycle described here; a generated `APPROVED` label or a skill-package update has no authority to replace an existing school plan.
