# Syllabus Synk AI-Only PRD

**Draft implementation baseline — pending product and academic approval**

## Purpose

Syllabus Synk helps a school run a safe, feasible, teacher-led AI programme for Classes 3–12. It answers: what learners study, when it can be taught, and whether delivery is on track.

## Required launch capabilities

1. AI-only public positioning and catalogue for Classes 3–12.
2. School programme setup: country/board/language, grades, delivery model, session dates and readiness/consent.
3. A clear curriculum registry, versioned by grade, with learning outcomes, activities, assessments and source status.
4. An April–March configurable scheduler that uses holidays, teaching days, available periods, teacher capacity and contingency; it must show a shortfall rather than silently dropping content.
5. Teacher guidance, delivery evidence, portfolio and assessment workflows.
6. Leadership reporting: progress, exceptions, evidence, readiness and access controls.
7. School-isolated subscriptions, checkout, receipts and entitlements for AI Classes only.
8. Ask Synk AI limited to AI education guidance and safe, non-sensitive support.

## Non-negotiable controls

- New AI access below Class 3 is rejected server-side and in database constraints.
- The client-provided school ID is never sufficient authority; verified membership and role are required.
- Student/guardian authentication remains closed until its identity model is approved.
- Curriculum labelled draft or supplementary must not be marketed as CBSE-approved, certified, endorsed or accredited.
- No direct AI provider error, secret, provider URL, or billing detail is shown to a visitor.

## Open requirements before launch

Academic sign-off of the registry; operational schedule persistence and rescheduling; isolated RLS/Auth proof; payment-provider confirmation; full test gates; SEO/content review; and a separately authorised deployment runbook.
