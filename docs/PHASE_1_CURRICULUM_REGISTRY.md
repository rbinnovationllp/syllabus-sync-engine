# Phase 1 curriculum registry — local implementation

21 October 2026. Local engineering foundations only; no production deployment or database migration has been performed.

## Delivered

- An authenticated, school-member source catalog within the existing `/curriculum-mapping` page.
- Separate board-aligned/supplementary track identities and board/year/class/revision selectors.
- An additive migration for source metadata, editions, chapter metadata and source citations. Existing mapping, billing and curriculum rows are untouched.
- Classes III–VIII mapping backlog records and one Class VI chapter pilot, all explicitly awaiting review. Class IX records the unresolved applicability conflict.
- No automatic academic approvals, copied textbook content, invented official periods or new AI calls.
- Server-side `CURRICULUM_REGISTRY_ENABLED` flag, disabled unless exactly `true`. Missing database setup returns a neutral unavailable state and leaves existing mappings usable.
- User-scoped database reads with membership checks and RLS; no browser writes to global curriculum records.

## Evidence and pilot

Metadata was checked on 21 October 2026 against the [CBSE catalog](https://cbseacademic.nic.in/ct-ai.html), [Class VI student resource](https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri6SH_2026-27.pdf) and [teacher resource](https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri6TH_2026-27.pdf). The pilot chapter is listed at printed page 11 in each handbook. The metadata is catalogued, not fully verified for classroom reuse: document fingerprints, precise objective mapping, usage rights and academic sign-off remain outstanding.

The review blocker helper is preparatory logic for a later teaching workflow. It is not currently wired into legacy generators, and this change does not claim to constrain their existing topic-based outputs. No new generation endpoint is exposed by this phase. Future server generation must re-fetch and enforce this contract rather than trust UI eligibility.

## Local/staging setup

1. Verify the selected database is local or approved staging, with synthetic data and the normal prerequisite schema (`auth.users`, `org_members`, roles).
2. Review and apply only `supabase/migrations/20261021000100_curriculum_source_registry.sql` through the normal migration process. Do not run all historical migrations blindly; an earlier retirement migration is destructive.
3. Set `CURRICULUM_REGISTRY_ENABLED=true` in the local/staging server environment and restart that development instance.
4. Sign in as a school member, open Curriculum Mapping, and inspect Class VI / CBSE / 2026-27 / Track A. The chapter must display pending-review and rights/source verification blockers.
5. Confirm Classes III–V and VII–VIII show mapping backlog, Class IX shows unresolved applicability, and Track B does not imply a government-prescribed or published curriculum.

The seed contains public metadata only and uses normal immutable primary keys. It is a single-run transactional migration, not a reusable seed importer. Generated Supabase types should be refreshed from staging after migration; the new read adapter currently isolates the untyped table boundary.

## Review backlog

| Scope | Required next action | Responsible capability | Status |
|---|---|---|---|
| Class VI pilot | Fingerprint sources, verify chapter objectives and scope, review adaptation rights | Academic lead + rights reviewer | Owner appointment pending |
| Classes III–V, VII–VIII | Verify paired books and editions; map chapter locators and objectives | Curriculum reviewers | Unassigned; not ready for teaching |
| Class IX | Resolve circular/syllabus applicability for the target cohort | Academic lead | Conflict unresolved |
| English/Hindi lesson resources | Original activity, answer guide, terminology/accessibility review | Academic + Hindi editors | Later teaching/publishing phase |
| School adoption | Confirm pilot school/year and available periods | School coordinator | Not selected |

## Validation and limitations

Run `node scripts/test-curriculum-registry.mjs` from the project root. It uses mocked server reads and in-memory PGlite: selection mismatch, pending/withdrawn/conflicting reviews, missing source/rights/hash, unsafe URL, disabled flag, absent membership, sanitized errors, SQL checks and read-only access. No external database, credentials or paid provider is used.

The catalog is global public metadata shared among school members; it contains no private school material. Tests do not substitute for staging RLS checks against the deployed membership schema or browser/screen-reader review. Catalog size limits fail closed rather than presenting a silently truncated corpus. Pagination is deferred until this small pilot grows.

Rollback: disable the server flag and revert the UI/API addition if needed. Keep additive tables and metadata; do not drop existing data or replay old migrations. Production migration, enabling the flag, publishing content, pricing changes and Skill changes remain separately gated.
