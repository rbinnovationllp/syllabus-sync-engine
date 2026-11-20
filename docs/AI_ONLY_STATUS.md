# AI-only refocus — local implementation status

Syllabus Synk — AI Classes and AI Curriculum Platform for Schools, Classes 3–12.

Helping schools introduce age-appropriate AI education from Class 3 to Class 12 — starting in India and designed to expand across Asia.

## Implemented

- Replaced the homepage and dashboard with AI-only positioning and real AI workspace links.
- Added school setup independent of academic years and regular-subject planning. Preserves existing profiles; membership grants are limited to the authenticated organization owner.
- Retired 15 planning routes, 51 server handlers and the regular-planning notification cron. Historical notification categories are hidden, not deleted.
- AI Classes contains existing AI annual plans, lessons, teacher assignments and class subscriptions. English/Hindi generation remains available.
- Pricing routes to AI class packages. Existing billing receipts and account portal remain accessible.
- Ask Synk uses only current AI-education knowledge, not stale project documents or the historical knowledge index. Anthropic provider/error protections remain.
- Updated metadata, authentication copy, partner copy and terms. Removed active legacy header and administrator review links.

## Preservation and boundaries

Backup was only inspected; never modified. No database schema, data, environment, uploads, authentication, payment webhook or deployment changes. Legacy implementation bodies and migrations remain for history/rollback behind server rejection guards. No new student tracking or certificate capability is claimed. Previously uncommitted skill/governance work remains; no Skill is removed.

## Verification

- Final production build passed after navigation corrections (client and server bundles); see build-ai-only.log.
- Provider tests: 16 cases passed; no real provider calls.
- Pricing/payment tests: 20 groups passed, including database entitlement and concurrency checks.
- AI-only regression test passed: 51 server boundaries, shared handlers, navigation, cron, setup and knowledge constraints.
- Full lint failed with 17,881 findings. Changed-file lint after formatting still reports existing explicit-any and other issues; this is not a clean lint result. New component/server lint was separately checked; its nine school-setup formatting findings were corrected with a successful lint run.
- Full and scoped TypeScript checks stalled without diagnostics and were cancelled; neither passed. Do not interpret build success as typecheck success.
- Local built-app smoke checks passed: homepage HTTP 200 with AI positioning; retired cron HTTP 410. No authenticated browser E2E, live-domain verification, or deployment performed.

## Remaining release work

Verify school creation/retry and existing-member roles against staging; test teacher/admin class access, English/Hindi generation, payment/cancellation/receipts and mobile navigation. Review legacy checkout endpoints before releasing: old product purchase entry points were removed from UI but payment endpoints were preserved as requested. Review database-direct legacy writes/RPC permissions separately; application handler guards are not a database policy migration. Complete full typecheck and resolve lint baseline. Historical audit documents describe previous versions, not current features.

## Files in working diff

This includes preserved changes that predated the refocus; consult Git diff rather than assuming every change was introduced here.

- `scripts/typecheck-scoped.mjs`
- `src/components/AiHelpAssistantWidget.tsx`
- `src/components/AppShell.tsx`
- `src/lib/academic-execution.functions.ts`
- `src/lib/ai-education-premium-generation.server.ts`
- `src/lib/ai-generation.functions.ts`
- `src/lib/ai-help.functions.ts`
- `src/lib/ai-teaching-planner-skill.server.ts`
- `src/lib/anthropic-teaching-planner.server.ts`
- `src/lib/assignments.functions.ts`
- `src/lib/curriculum-mapping.functions.ts`
- `src/lib/curriculum-versions.functions.ts`
- `src/lib/disruptions.functions.ts`
- `src/lib/exports.functions.ts`
- `src/lib/notifications.functions.ts`
- `src/lib/onboarding.functions.ts`
- `src/lib/proposal.functions.ts`
- `src/lib/teaching-assistant.functions.ts`
- `src/lib/v2.functions.ts`
- `src/lib/v2.phase2.functions.ts`
- `src/routes/__root.tsx`
- `src/routes/_authenticated/academic-execution.tsx`
- `src/routes/_authenticated/account.ai-cost.tsx`
- `src/routes/_authenticated/account.usage.tsx`
- `src/routes/_authenticated/admin.tsx`
- `src/routes/_authenticated/ai-education-premium.tsx`
- `src/routes/_authenticated/assignments.tsx`
- `src/routes/_authenticated/company-crm.tsx`
- `src/routes/_authenticated/crm.tsx`
- `src/routes/_authenticated/curriculum-mapping.tsx`
- `src/routes/_authenticated/curriculum.$yearId.propose.tsx`
- `src/routes/_authenticated/curriculum.$yearId.reschedule.tsx`
- `src/routes/_authenticated/curriculum.proposals.tsx`
- `src/routes/_authenticated/dashboard.tsx`
- `src/routes/_authenticated/notifications.tsx`
- `src/routes/_authenticated/onboarding.tsx`
- `src/routes/_authenticated/partner.tsx`
- `src/routes/_authenticated/pricing.tsx`
- `src/routes/_authenticated/results.$yearId.tsx`
- `src/routes/_authenticated/school-crm.tsx`
- `src/routes/_authenticated/school-governance.tsx`
- `src/routes/_authenticated/school.profile.tsx`
- `src/routes/_authenticated/super-admin.health.tsx`
- `src/routes/_authenticated/v2.assessments.tsx`
- `src/routes/_authenticated/v2.content-studio.tsx`
- `src/routes/_authenticated/v2.copilot.tsx`
- `src/routes/_authenticated/v2.digital-twin.tsx`
- `src/routes/_authenticated/v2.parent-hub.tsx`
- `src/routes/_authenticated/v2.principal.tsx`
- `src/routes/_authenticated/v2.student-intelligence.tsx`
- `src/routes/_authenticated/v2.teacher-intelligence.tsx`
- `src/routes/ai-leadership-suite.tsx`
- `src/routes/api/public/cron/notifications-tick.ts`
- `src/routes/auth.tsx`
- `src/routes/index.tsx`
- `src/routes/partners.tsx`
- `src/routes/reset-password.tsx`
- `src/routes/terms.tsx`
- `src/components/AiSchoolSetup.tsx`
- `src/components/RetiredPlanningPage.tsx`
- `src/lib/ai-school.functions.ts`
- `src/lib/regular-planning-retired.ts`
- `scripts/test-ai-only.mjs`
- `docs/AI_ONLY_INVENTORY.md`
