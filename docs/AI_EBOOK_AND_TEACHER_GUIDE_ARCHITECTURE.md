# AI e-books and teacher guides — publishing architecture

> Audit and planning only • 21 October 2026 • Rashi Bhartiya Innovation LLP (RBIL)
> Source baseline: `e8c7037ce2010a2a80fcfd4bb3bf26510d5d9942`, local `main`.
> Application, production data, billing, live curriculum and existing Skills are unchanged. Proposals below require approval.

## Existing capability and target

Existing structured lesson outputs, PDF/DOCX tooling, S3 storage and class entitlements are reusable. No complete approved class-book publishing lifecycle was established. Proposed target: twelve supplementary student editions paired with twelve teacher guides, with English/Hindi translations as separately reviewed editions. Track A resources are an implementation layer with citations and licensed/original activities, not unauthorized republishing of official textbooks.

## Canonical content model

Use structured chapter data as the source for web, print PDF and later EPUB. A chapter contains: introduction; measurable objectives; prerequisite check; explanation; Indian examples; illustration references and alt text; guided activity; unplugged exercise; optional digital exercise; practice; summary; homework/project; assessment and answer guidance. Teacher-only answers, misconceptions, pacing, board guidance, discussion prompts and adaptations live in the paired guide and must never be embedded invisibly in the student download.

Every asset needs creator, license/permission, attribution, language, review status and checksum. Avoid fabricated illustrations of scientific concepts; diagrams need subject review. Tool instructions include tested version/date and an offline equivalent. Use synthetic non-personal examples. A freely accessible source does not automatically grant commercial republication rights.

Proposed records: `content_editions` (track/version/class/language/audience), `content_chapters` (immutable revision and objective links), `content_reviews` (decision, actor, role, checklist), `publication_artifacts` (format, checksum, object key, size, license), and `publication_events`. Reuse existing curriculum versions for school schedules; link them to content revisions rather than replacing them.

## Review and publication workflow

`draft → academic_review → language_accessibility_review → rights_review → approved → published → superseded/withdrawn`.

Generation creates only a draft. Author revisions invalidate downstream approvals when affected content changes. Review decisions pin a content hash; publish verifies that exact hash. Authors cannot approve their own material under the proposed separation policy. An owner-authorized publisher releases an edition; teachers select only approved or explicitly teacher-private drafts. Withdrawal stops new access, keeps the audit record and warns about downloaded copies that cannot be remotely recalled.

| Role | Proposed permission |
|---|---|
| Content author | Create/edit drafts; request review |
| Academic reviewer | Approve learning correctness, sequence and answers |
| Language/accessibility reviewer | Approve translation, reading level, accessible alternatives |
| Rights reviewer | Approve source/asset usage |
| Publisher | Release approved immutable revision; withdraw with reason |
| School teacher | Read entitled published editions; obtain permitted downloads; create private adaptation |
| School admin | Adopt editions and view usage, not alter global approved books |
| Student/parent | Only explicitly assigned student content under approved account/consent model |

Map these capabilities onto existing roles; do not automatically grant every school admin global publishing privileges. Owners must appoint reviewers and approve separation exceptions for a small team.

## Proposed API and delivery contracts

Use existing authenticated server functions, not a second backend. `createContentDraft({curriculumVersionId, chapterId, language, audience})` returns draft/revision/job identifiers. `reviewContent({revisionId, decision, checklist, expectedHash})` requires assigned capability. `publishEdition({editionId, expectedHash})` verifies all reviews transactionally. `getPublicationDownload({artifactId})` rechecks organization/class entitlement, rights and publication status before issuing a short-lived private URL.

Server derives organization and actor; it does not trust client-provided authorization. Public/shared approved content is separated from private school adaptations. Download links are bearer access until expiry; select short expiry and audit issuance without logging URL signatures. Do not cache private pages or student work publicly. Generate files asynchronously with bounded jobs, idempotency and resource limits; allow retry without duplicate charges.

## Inclusion, translation and low bandwidth

Pilot semantic HTML and a print-friendly PDF first. Set an initial chapter download target under 2 MB without video; treat as a test budget, not a guarantee. Compress diagrams without losing labels. Include embedded licensed Devanagari fonts, correct reading order, selectable text, headings, alt descriptions and grayscale-safe charts. Test keyboard/screen reader, 200% zoom, mobile widths and printed A4 pages. A PDF export library alone does not guarantee tagged-PDF compliance; validate the chosen renderer or provide accessible HTML as the primary accessible format.

English and Hindi use a reviewed glossary and shared objective IDs. Translation changes require their own review. Preserve existing accepted languages; do not label unreviewed model output as published translation. Regional-language expansion needs editors and school validation. Teachers can download version-stamped packs before class; a no-device classroom uses the same objectives via print/tactile/oral alternatives. Later offline caching must expire permissions appropriately and avoid storing student data on shared devices.

## Tests, rollout and rollback

Acceptance: one complete chapter and paired guide pass academic/rights/language checks; student artifact contains no teacher answers; unauthorized/expired class access fails; obsolete approval hashes cannot publish; concurrent publish is idempotent; withdrawn content cannot obtain a new link; print and assistive-technology review passes agreed checks.

Test tenant boundaries, artifact path traversal, MIME/size checks, signed-link expiry, malicious rich text and prompt-derived HTML, retry accounting, Hindi rendering and wrong-audience disclosure. Storage load test should use synthetic files. Deploy additive tables and feature flags in staging first. Roll back by disabling publishing and switching the current-edition pointer to a prior approved revision; retain immutable history and private files under approved retention. Never delete schools' uploaded material as a rollback shortcut.

## Unresolved assumptions and owner decisions

Content/illustration licenses, human reviewers, audience access rules, allowed download licenses, renderer feasibility and first language pairs need approval. Bulk generation of 24 books is explicitly deferred until one chapter teaches successfully and the cost/review throughput is measured.
