# Project Status

> **Private demo status (30 November 2026): READY FOR GUIDED DEMO.** The meeting demo is an isolated QA deployment at `https://mode-reuters-clone-old.trycloudflare.com`, built from local Git revision `c269e3a` plus the uncommitted, QA-only demo safeguards listed below. It uses only the authorised QA Supabase project (`fkkbsehmjemlgjiayxny`), fictional records, and a server-provisioned Class 3–12 demo entitlement. Production, its database, VPS, PM2, Nginx, and live payments were not accessed or changed. This is **not** a production-release decision: full production rollout remains pending.
>
> **Private-demo rehearsal — PASS:** an isolated `npm run build:demo` completed successfully on 30 November (existing deprecation warnings only), and both the local port-3101 server and the Cloudflare URL returned HTTP 200 after the controlled local refresh. A synthetic School A administrator signed in directly to the dashboard; the Classes 3–12 draft catalogue opened; a Class 6 April–March timetable was saved, survived sign-out/sign-in, reopened, and was regenerated with all teaching days unavailable. The application reported all 36 unscheduled periods. A real School B JWT could not read School A's saved configuration or timetable periods. Online payment UI is disabled, all payment server entry points reject demo requests, and the demo webhook returns HTTP 404. Ask Synk AI responded successfully and correctly stated that this private demo accepts no purchases, trials, or payments.
>
> **Handover:** use the locally stored `demo_school_admin` record in Git-ignored `.qa-test-credentials.json`; do not copy credentials into chat, email, or presentation material. The Cloudflare Quick Tunnel is ephemeral and remains available only while its local tunnel and demo server stay running. Share the URL only with meeting attendees. Razorpay Test Mode, paid-entitlement lifecycle, production migration compatibility, and production deployment are deferred.
>
> **Final production-completion phase (30 November 2026): NO-GO.** The isolated regression suite remains green for pricing/GST, entitlement expiry, signed-event settlement, class boundaries, legacy-handler retirement, and real-JWT cross-school isolation. However, the committed dependency graph has critical security advisories. A direct upgrade to the patched TanStack Start release requires Vite 8 and removes the project’s widely-used `createServerFn().inputValidator()` API, causing SSR failure; it was deliberately rolled back locally to preserve the verified demo. A planned source migration and full regression pass are required before production deployment. The genuine Razorpay Test Mode provider payment/webhook and the owner-run production schema metadata export also remain pending.
>
> **AI Programme functional audit (30 November 2026): local timetable date-range rectification PASS.** The programme catalogue previously substituted the default April–March session for an unsaved administrator-entered date range. `src/components/AiCurriculumCatalogue.tsx` now assesses the exact visible range, shows whether that range is saved or a preview, allows explicit teaching-weekday selection, and preserves the server-side atomic replacement guarantee. `node scripts/test-ai-curriculum-foundations.mjs` and focused ESLint passed. Full findings and outstanding product decisions are in `docs/SYLLABUS_SYNK_AI_PROGRAMME_FUNCTIONAL_AUDIT.md`, `docs/SYLLABUS_SYNK_AI_PROGRAMME_GAP_ANALYSIS.md`, and `docs/SYLLABUS_SYNK_AI_PROGRAMME_IMPROVEMENT_TRACKER.md`. This does not remove production NO-GO blockers.
>
> **Post-rectification checks:** the disposable two-school scheduler/RLS migration test, QA-demo isolation test and payment-lockdown test passed. A fresh local production build completed successfully (`✓ built in 12.84s`); full TypeScript completed without diagnostics. Browser interaction with the new date controls remains an isolated-QA regression task, so it is not represented as passed.
>
> **QA payment callback recovery (1 December 2026): action required before provider-payment validation.** The earlier Cloudflare Quick Tunnel URL expired, as expected for an ephemeral tunnel. The local QA and demo servers were rebuilt with the QA Supabase target guard after an asset-manifest mismatch; both local `/auth` endpoints returned HTTP 200. A fresh QA-only callback has been started and an unsigned payload received HTTP 400, confirming public reachability and signature rejection. Update the Razorpay **Test Mode** webhook URL to the current locally stored QA callback before attempting checkout. The private demo remains payment-disabled.

> **Current audit (27 November 2026):** this historic status document is superseded by the AI-only local baseline in `docs/SYLLABUS_SYNK_COMPLETE_PROJECT_AUDIT.md`. The target scope is teacher-led AI education for Classes 3–12 only. The release is **NOT READY**: academic approval, operational scheduling, isolated RLS/Auth evidence, full build/type/lint results and authorised deployment verification remain open. The historical detail below is retained as context, not as the current product claim.

## Release Evidence — 28 November 2026

**Release decision: NOT READY FOR DEPLOYMENT.** All work in this evidence set used local source and disposable PGlite data. No production service, DNS entry, remote Supabase project, payment endpoint or backup was accessed or changed.

### Commands and results

| Command | Result | Notes |
| --- | --- | --- |
| `node --max-old-space-size=6144 node_modules/typescript/bin/tsc --noEmit` | PASS | The earlier `npx tsc` attempt was blocked before TypeScript began by a PowerShell `System.OutOfMemoryException`. Direct Node invocation completed with no compiler diagnostics. |
| `node --max-old-space-size=6144 node_modules/eslint/bin/eslint.js .` | PASS | Full repository lint completed with no output/errors. |
| `npm run build` with `NODE_OPTIONS=--max-old-space-size=8192` | PASS | Vite production build completed. It needs the normal filesystem context; the restricted sandbox could not read Vite's config directory. |
| `node --max-old-space-size=6144 scripts/test-ai-programme-migration.mjs` | PASS | Disposable PGlite ran `20261108000100_ai_classes_launch_workflows.sql`; Class 1–2 profile insertion, cross-school data access and non-admin control were denied. |
| `node --max-old-space-size=6144 scripts/test-ai-curriculum-scheduler-migration.mjs` | PASS | Disposable PGlite ran `20261108000100_ai_classes_launch_workflows.sql` then `20261127000100_ai_curriculum_scheduler_foundation.sql`. |
| `node scripts/test-ai-curriculum-foundations.mjs` | PASS | Classes 3–12 are present; Class 3 and Class 12 feasible April–March schedules pass; insufficient capacity reports the complete shortfall. |
| `node scripts/test-ai-only.mjs` | PASS | 51 retired server handler boundaries, retired navigation/cron, AI-only school setup and below-Class-3 controls passed. |

### Two-school isolation evidence

Synthetic school A had an administrator and teacher; school B had an administrator. Known school-A record IDs were used in the negative checks.

| Role | Action | Expected | Actual |
| --- | --- | --- | --- |
| School A admin | Create school session, Class 3 schedule configuration and feasibility record | Allowed | Allowed. |
| School A teacher | Read school-A schedule configuration | Allowed | One record returned. |
| School A teacher | Create session or move a configuration to school B | Denied/no change | Insert denied; update affected zero rows and the record stayed in school A. |
| School B admin | Read school-A session by known ID | Denied | Zero rows returned. |
| School B admin | Insert a school-A configuration or pair school-B organisation with school-A session | Denied | RLS denied both writes. |
| School A admin | Move school-A configuration to school B | Denied/no change | `WITH CHECK` rejected the update; row remained in school A. |
| Anonymous | Read known school-A session or create a school-A session | Denied | Select returned zero rows; insert was denied. |

### Remaining blockers and required dependency

1. **Local Supabase/Auth/PostgREST browser test** — blocked. Missing dependencies: **Docker Desktop (with WSL 2 backend)** and the **Supabase CLI**; `docker`, `docker-compose`, `supabase` and `psql` are not installed on this Windows machine. After they are installed, run `supabase start` from this repository, apply the migrations only to that local stack, create synthetic users through local Auth, and rerun browser/API isolation tests with real JWTs.
2. **Operational scheduling** — the current UI is a transparent feasibility preview. Persisted school calendars, closures, sections, teacher capacity, dated schedules and rescheduling remain to be connected through authorised server functions.
3. **Academic approval** — `2026-27-draft-1` is clearly marked draft pending approval; it must not be published as an approved board curriculum.
4. **Payment/entitlement and staging checks** — still require isolated test-mode verification.

The historic status record continues below.

## Timetable Save, Reopen and Reschedule — 28 November 2026

**Status: locally implemented and database-tested; NOT READY FOR DEPLOYMENT.**

### Implementation

- `src/lib/ai-schedule-feasibility.ts` now generates dated timetable periods as well as feasibility totals. Every mandatory chapter period and contingency period is retained. When capacity is insufficient, each excess period is saved as `unscheduled` instead of being dropped.
- `src/components/AiCurriculumCatalogue.tsx` lets a school administrator save an April–March school session, save a timetable, reopen the stored timetable after workspace reload/sign-in, and regenerate it after changing periods, duration or unavailable dates. The saved view lists every unscheduled period.
- `src/lib/ai-programme.functions.ts` reads school sessions/schedules and exposes admin-only session/timetable server functions. It calculates timetable periods server-side rather than trusting client-supplied lesson rows.
- `supabase/migrations/20261128000100_ai_timetable_persistence.sql` adds `ai_timetable_periods` and an atomic `save_ai_timetable` function. A failed replacement rolls back before the prior timetable is deleted, so the previous saved timetable remains available. Its security-definer entry point verifies the signed-in administrator's school, grade range, complete period sequence, status/date consistency and session-date bounds, including when called directly through the API.

### Checks

| Command | Result |
| --- | --- |
| `node --max-old-space-size=6144 node_modules/typescript/bin/tsc --noEmit` | PASS |
| `node --max-old-space-size=6144 node_modules/eslint/bin/eslint.js .` | PASS |
| `node scripts/test-ai-curriculum-foundations.mjs` | PASS — Class 3 and Class 12 feasible scenarios; every shortfall period represented in the generated timetable. |
| `node --max-old-space-size=6144 scripts/test-ai-programme-migration.mjs` | PASS |
| `node --max-old-space-size=6144 scripts/test-ai-curriculum-scheduler-migration.mjs` | PASS — applies workflow, scheduler and timetable migrations to disposable PGlite; verifies atomic failed-save preservation and two-school RLS controls. |
| `node scripts/test-ai-only.mjs` | PASS — 51 retired handler boundaries remain blocked. |
| `npm run build` with `NODE_OPTIONS=--max-old-space-size=8192` | PASS — local Vite production build. |

### Open end-to-end prerequisite

Authenticated browser and real PostgREST testing remains blocked because this machine does not have **Docker Desktop with the WSL 2 backend**, the **Supabase CLI**, or a local **PostgreSQL/Supabase stack**. To resume: install Docker Desktop, enable its WSL 2 engine, install the Supabase CLI, then from this repository run `supabase start`, apply the migrations only to that local project, create two synthetic schools/users through local Auth, and test sign-out/sign-in reopening and API calls with their real synthetic JWTs. No remote Supabase access is requested or required.

## AI Classes Post-login Access — 28 November 2026

**Status: local fix complete; NOT READY FOR DEPLOYMENT.**

### Root cause

`getAiEducationPremium` called `getPrimaryOrgId()` before checking global roles. The configured owner address is bootstrapped as `super_admin` in `20260712000300_master_super_admin_bootstrap.sql`, but a platform super administrator does not necessarily have an `org_members` row. That expected no-school state raised `Create or join a school profile first.` and was rendered as a generic query failure. The screenshot's visible “Super administrator: pricing configuration” section is consistent with the global super-admin role query succeeding while the separate school-membership lookup failed.

### Fix and verification

- Added `src/lib/ai-education-premium-access.ts`, which classifies authenticated users as `platform_super_admin`, `school_member`, or `no_school`; membership query failures remain actual retryable errors.
- `src/lib/ai-education-premium.functions.ts` now returns an explicit access state before school-scoped reads.
- `src/routes/_authenticated/ai-education-premium.tsx` shows a usable platform-administrator landing state for a super admin without a school, including authorised links to platform administration and Company CRM. A regular user without membership gets an active School setup path. `Try again` remains only for transient query failures.
- `node scripts/test-ai-education-premium-access.mjs` passed for synthetic platform super admin, school admin, no-school user and membership-query denial; it also asserts the UI contains both explicit access-state branches.
- Regression suite passed: `node scripts/test-pricing.mjs` (21 groups, including subscription isolation, entitlement expiry, quote validation and retired-grade rejection), `node scripts/test-ai-only.mjs`, full TypeScript, and full ESLint.

### Read-only live inspection

- `https://syllabus-synk.in` returned `Server: nginx/1.24.0 (Ubuntu)`, consistent with the Hostinger VPS.
- The local branch head is `e51e483634a702445801f19842e1ecd473933ed6`, but the deployed revision is **not verified**. Non-interactive SSH to `root@187.127.187.175` was denied (`publickey,password`), and public asset hashes do not identify a Git revision.
- The available browser automation session did not expose the signed-in Syllabus Synk tab for safe control interaction. Consequently, live Try again, pricing disclosure, top navigation, console and network observations are **blocked**, not assumed passed.
- Local `src/routes/auth.tsx` redirects successful sign-in to `/dashboard` unless a validated `redirect` query parameter is supplied. The code does not automatically send every login to `/ai-education-premium`; the observed URL therefore came from a preserved requested route or subsequent navigation, which requires the live network/session trace to distinguish.
- The screenshot navigation is the older broad CurriculumOS menu, whereas commit `e51e483` contains the reduced `Syllabus Synk` AppShell with AI Classes and Programme links. Taken together, the screenshot is evidence that the live page does not match the local `e51e483` UI; the exact deployed commit remains unverified without read-only server access.

To complete read-only live verification, provide SSH-key access for the existing VPS user or open the signed-in Syllabus Synk tab in a browser session that Codex can bind. Needed read-only server commands: `pm2 show syllabus-synk`, `git -C <PM2 cwd> rev-parse HEAD`, and Nginx upstream inspection. No production modification is required.

## Final Local Production Readiness Audit — 28 November 2026

**Decision: NO-GO — NOT READY FOR DEPLOYMENT.** The complete evidence, PRD comparison, role-test classification, production-version gap, deployment plan and owner decision are recorded in `docs/SYLLABUS_SYNK_FINAL_PRODUCTION_READINESS_REPORT.md`.

Fresh local checks passed after the Super Admin access fix and Syllabus Synk CRM prompt correction:

- `node scripts/test-ai-education-premium-access.mjs`
- `node scripts/test-pricing.mjs` (21 groups)
- `node scripts/test-ai-only.mjs` (51 retired handler boundaries)
- `node --max-old-space-size=6144 node_modules/typescript/bin/tsc --noEmit`
- `node --max-old-space-size=6144 node_modules/eslint/bin/eslint.js .`
- `NODE_OPTIONS=--max-old-space-size=8192 npm run build`

Production is served by Nginx on the VPS, but the exact running revision, PM2 script/CWD, build directory and Nginx upstream remain blocked without read-only SSH-key access. The supplied live screenshot is visibly older than the local AI-only AppShell, so a stale or incorrect deployment is suspected. Authenticated browser/API tests remain blocked by the absence of a local/staging Supabase Auth/PostgREST environment; no production account, role, payment or database record was changed.

Date: 2026-07-17

Project: CurriculumOS / Syllabus Synk

Overall status: Active development. The target product is AI Classes for Classes 3–12; it is not production-ready until the documented release gates are closed.

This file is the living project record. Update it after every minor or major product change so the homepage AI Help Assistant can stay aligned with current capabilities, known gaps, and recent amendments. The detailed release-gate checklist lives in `PRODUCTION_READINESS_REVIEW.md`; keep both documents aligned when production blockers change.

## Current Product Positioning

Syllabus Synk is a school AI Classes product for Classes 3–12. It retains school setup, staff access, curriculum references, teacher-guided planning and delivery, assessment evidence, reporting, and prepaid AI Classes subscriptions.

It is best described for schools as a cloud-based, web-based software platform / web-based application. It helps schools prepare capacity-aware syllabus plans, track teacher progress, monitor syllabus completion, manage academic workflows, and support future-ready AI education programs through secure online dashboards.

The project uses AI assistant and agent-style capabilities in several areas, though not every part is a fully autonomous agent. Main AI/agent-style areas include Ask Synk AI, AI Curriculum Generation, AI Leadership Suite, AI Future Force / AI Future Workforce, AI Teaching Assistant, Teacher Credit Recommendation Engine, and Ask SynkAI Knowledge Sync. The next higher level can include autonomous agents for syllabus-delay recovery, daily teacher progress checks, principal reports, post-deployment knowledge refresh, and lead/support-ticket follow-up.

Teachers can access their dashboard from mobile phones, tablets, or computers through a browser. This is useful when teachers are not expected or allowed to carry laptops into classrooms. Teachers can use mobile phones for daily lesson status updates, topics taught, syllabus progress, and quick AI teaching support. For the best experience, school administrators should use laptops or desktops for larger planning, reporting, setup, and review tasks.

Book-content positioning: Syllabus Synk does not require schools to upload full textbooks for syllabus planning and must not claim access to all publisher book content on the internet. It plans from official curriculum frameworks, NCERT/state-board resources where officially available, school-entered book details, chapter lists, unit structures, learning objectives, prescribed syllabus outlines, teaching periods, holidays, exams, and teacher inputs. For private publisher books, schools can enter book name, publisher, class, subject, chapter list, and unit structure. The Curriculum Mapping Module maps private-publisher chapter lists against recognized/open curriculum-style references where available, assigns confidence/status, estimates periods, and asks for summary/objectives/topics/key concepts only when a chapter cannot reasonably be mapped. If deeper chapter-specific teaching assistance is needed, teachers may upload or paste only the relevant permitted section for internal academic support. Syllabus Synk plans from curriculum structure and chapter lists, not from copyrighted textbook scraping.

## Current Product Scope

Implemented or partially implemented areas include:
- Public marketing website, demo lead capture, partner/referral landing page, visitor proof counters, AI Leadership Suite messaging, and AI Future Workforce homepage section.
- Floating homepage visitor assistant renamed to Ask Synk AI, with local fallback answers, optional AI-provider answers, approved knowledge-index loading, and support-ticket escalation for unknown questions.
- Ask Synk AI can describe Syllabus Synk as a cloud-based/web-based school software platform, explain AI assistant/agent-style capabilities, and clarify mobile teacher-dashboard usage.
- Authentication with email/password, Google sign-in, reset-password flow, invitation preview, and invitation acceptance.
- Authenticated dashboard and app shell navigation.
- Institution onboarding for school profile, board, fees, textbooks, teaching matrix, calendar, holidays, events, exams, and teacher training days.
- Tutor/coaching onboarding for retail single-access users with one class, one subject, textbook, class duration, holidays, and exams.
- Capacity-aware academic planning that subtracts holidays, vacations, weekly offs, exams, events, training days, and buffer days.
- AI annual calendar generation, per-subject curriculum generation, schedule recalculation, AI credit accounting, run history, PDF/DOCX exports, demo watermarking, version history, and soft-delete/recycle-bin foundations.
- Curriculum Mapping Module for copyright-safe private publisher planning: chapter-level mapping, recognized/open curriculum comparison, confidence scoring, unique-chapter information requests, school approval, and approved mapping use inside syllabus generation.
- Teacher curriculum proposal workflow for proposed changes, AI review, finalization, teacher acknowledgement, and admin review.
- AI Leadership Suite V2: principal dashboard, teacher copilot, content studio, assessment generator, academic digital twin, teacher intelligence, student intelligence, and parent communication drafts.
- AI Teaching Assistant / Teacher Copilot for activity-based learning, demonstrations, stories, role-play, project ideas, local examples, visual learning, interactive exercises, syllabus-aware daily lesson help, school-controlled AI Teaching Credits, and reusable AI Teaching Innovation Library.
- AI Teaching Resource Studio / Content Studio for chapter-list mapped teaching packs, activity-based lesson packs, worksheets, quizzes, answer keys, flashcards, question banks, revision notes, slide outlines, projects, experiments/demonstrations, real-life example banks, diagram-labeling activities, timeline activities, concept maps, interactive classroom templates, remedial practice packs, teacher micro-training modules, and AI Future Force lab activities.
- Tata ClassEdge gap-closer positioning: Syllabus Synk is being strengthened toward a richer teaching-learning ecosystem, but base subscription prices remain unchanged; normal usage is adjusted through included monthly AI credits and optional AI credit top-ups for high-volume generation.
- AI Future Workforce / AI Future Force add-on with a web-based Class 1-12 curriculum planner, grade-wise AI curriculum previews, one/two weekly AI class planning, one-month demo plan request flow, monthly releases, foundation module for late-session enrollment, teacher enablement messaging, and future-career positioning.
- Academic Execution module for daily teacher progress logging, expanded lesson/session statuses, principal/school-admin monitoring, daily exception reports, and Teacher Credit Distribution Recommendations.
- Teacher assignment management.
- School Governance module for official School Super Admin declaration, delegated authority visibility, school data privacy/security assurance, session registry foundation, and recycle-bin governance.
- Seat invitations and member management with role assignment and subscription seat limits.
- School Profile read-only source of truth for academic setup and audit visibility.
- School Storage backed by AWS S3 signed upload/download URLs, with Supabase metadata, subscription storage quotas, Super Admin storage analytics, threshold alerts, additional storage allocation support, and academic-session archive metadata.
- School CRM for contacts, admissions enquiries, admission stage updates, and open follow-ups.
- Company CRM for super-admin operations, school accounts, subscriptions, support/onboarding tickets, plan catalog, visitor conversion, acquisition/referral attribution, and pipeline metrics.
- Admin & CRM dashboard for leads, clients, subscriptions, usage, AI usage, AI model settings, schools, admin access, partner enforcement, curriculum reviews, and audit logs.
- Partner program with referral code/link, statistics, commission records, and enforcement workflow.
- Notifications and cron foundations for reminders, curriculum risk, disruption notices, unread counts, and mark-read/delete actions.
- Platform health, audit logs, activity records, AI model policy/settings, and review-confirmation logs.
- Pricing and billing screens for USD/INR monthly and annual plans, Razorpay-first India checkout, future-ready Stripe international checkout/portal, optional UPI panel, add-ons, AI credit top-ups, extra seats, extra campuses, and separately quoted services.
- Paid Pilot Subscription Benefit workflow for approved pilot schools, Company Super Admin refund/credit approval, Razorpay refund initiation, and school credit-ledger tracking.

## Recent Work Completed

Recent changes completed through 2026-07-17:
- Repositioned public homepage and Ask Synk AI school-benefit messaging around the project's primary USP: accessible, software-first, age-appropriate AI education from Classes 1-12. Academic planning and syllabus-completion monitoring are positioned as the connected execution layer that helps schools introduce AI learning without losing visibility or control over regular academics. The public copy expressly avoids claiming mandatory or proprietary robotics-lab infrastructure.
- Added a public school-facing "The school advantage" section and Ask Synk AI starter/answer path that explain only current, defensible benefits: capacity-aware planning, early leadership visibility, teacher-facing syllabus-aware support, and the optional AI Education Premium pathway. This is a presentation upgrade only; it does not claim proprietary third-party content, robotics hardware, or unimplemented individual learner analytics.
- Added Curriculum Mapping Module foundation: Supabase tables for curriculum standard references, mapping runs, chapter mappings, and unique-chapter information requests; server-side mapping engine; authenticated school mapping page; AppShell navigation; and syllabus-generation integration with approved mappings.
- Added copyright-safe book-content policy across planning, homepage positioning, onboarding, pricing/status docs, and Ask Synk AI: no full textbook upload required, NCERT/state/open resources used only where officially available, and private publisher planning uses chapter lists, unit structure, and permitted extracts only.
- Expanded AI Content Studio into AI Teaching Resource Studio positioning with chapter-list mapped teaching packs, activity-based lesson packs, worksheets, quizzes, answer keys, slide outlines, interactive classroom templates, teacher micro-training modules, and AI Future Force lab activities.
- Added base-price-protection policy for Tata-style teaching-support enhancements: current subscription prices remain unchanged, normal usage consumes included monthly AI credits, and optional AI credit top-ups handle heavy AI generation.
- Updated Ask Synk AI knowledge and project positioning so it can answer questions about Syllabus Synk as a cloud-based/web-based software platform, the project's AI assistant/agent-style workflows, future autonomous-agent opportunities, and teacher dashboard access from mobile phones.
- Fixed homepage public visitor proof counter instability: removed the artificial `currentOpen` addition and replaced fallback numeric counts with loading placeholders so the count no longer flashes from the baseline value such as 177 to the live database value after refresh.
- Added AI Teaching Assistant premium workflow inside the Teacher Copilot page: teachers can ask "How can I teach this topic effectively?" for any chapter, topic, sub-topic, or learning objective and receive activity-based teaching methods, classroom demonstrations, practical examples, stories, role-play, group activities, projects, local environment examples, real-world applications, visual ideas, and interactive exercises.
- Added multi-subject support for teaching suggestions across Science, Mathematics, Social Science, English, Hindi, languages, Computer Science, Environmental Studies, Commerce, Economics, Geography, History, Physics, Chemistry, Biology, and future subjects.
- Added AI Teaching Credits as a separate school-controlled premium credit model with a monthly school credit pool, purchased-credit extension field, teacher allocation controls, and request costs: Simple Activity Suggestion = 1 credit, Detailed Activity Plan = 2 credits, Complete Teaching Toolkit = 5 credits, Project-Based Learning Plan = 5 credits, and Multi-Day Activity Module = 10 credits.
- Added School Super Admin credit allocation controls in the teaching assistant workspace, including teacher-wise monthly allocation, increase/reduction within used-credit limits, and consumption monitoring.
- Added teacher-facing credit visibility: available credits, used credits, monthly allocation, estimated cost before generation, and credit transaction history.
- Added AI Teaching Innovation Library so teachers can bookmark, search, save, and reuse effective teaching methods without consuming additional credits.
- Added syllabus-aware Daily Teaching Assistant integration inside Academic Execution: teachers see today's planned topics derived from assigned class/subject and generated subject curriculum week, then can request Explain Full Topic, Explain Selected Portion, Generate Activity, Real-Life Examples, Teacher Notes, Student Question Help, Beyond Textbook Explanation, or Revision Summary without re-entering class, subject, board, book, chapter, topic, objectives, or academic calendar context.
- Added daily planned-topic AI help generation with AI Teaching Credit deduction, teacher assignment validation, syllabus context metadata, and storage in the teaching-generation history.
- Added Supabase migration `20260716000200_ai_teaching_assistant_credits.sql` for teaching credit allocations, teaching credit transactions, generated teaching suggestions, and reusable library items with tenant-aware RLS and service-role controls.
- Updated Ask Synk AI knowledge so it can explain the AI Teaching Assistant, AI Teaching Credits, credit costs, School Super Admin allocation controls, and reuse-without-credit library behavior.
- Added Paid Pilot Subscription Benefit workflow: Company Super Admin can mark schools as Approved Pilot School with MOU reference/link, pilot dates, approved plan, monthly base subscription amount, GST, gateway/bank/other charges, total paid, GST treatment, eligibility status, and internal notes.
- Added school-side pilot benefit request controls in School Governance: School Super Admin can choose Continue Subscription and Claim Pilot Credit or Discontinue Subscription and Request Refund; refund requests require the original Razorpay payment ID.
- Added Company CRM Pilot Benefits tab for pending refund/credit approvals, MOU/payment visibility, server-side calculation review, secure admin-code approval, mandatory deduction reasons, reject/hold/return actions, credit ledger visibility, and Razorpay refund tracker.
- Added Supabase pilot workflow tables: `pilot_programs`, `pilot_benefit_requests`, `school_credit_ledger`, `refund_transactions`, and `credit_adjustments`, with tenant-aware RLS, service-role controls, permanent records, indexes, and audit-friendly metadata.
- Added server-side refund/credit calculations with configurable GST treatment, non-refundable gateway/bank/other deductions, Company Super Admin adjustment support, idempotent request keys, audit logs, school notifications, company notifications, Razorpay refund initiation, and future-invoice credit ledger support.
- Updated Ask Synk AI knowledge so it explains paid pilot subscription benefits accurately and avoids calling the two-month pilot a free trial.
- Reversed the Google Workspace / Google Drive storage direction and restored AWS S3 as the primary storage provider for school files; removed the Google-specific provider registry migration, Company CRM storage-provider panel, provider-allocation dashboard, and Google storage messaging.
- Updated Ask Synk AI storage-pricing knowledge and added deterministic priority handling so storage price questions bypass AI-provider drift and always state exact additional storage add-on prices: 25 GB Rs. 250/month, 50 GB Rs. 500/month, 100 GB Rs. 900/month, 250 GB Rs. 2,000/month, 500 GB Rs. 3,500/month, and 1 TB+ custom enterprise pricing via support.
- Added Razorpay-first payment strategy for Indian operations while keeping provider-independent hooks for future Stripe/international gateways.
- Added automatic additional-storage allocation: verified Razorpay payment events now activate purchased storage packs for India, record CRM allocation events, notify School Super Admins, write audit logs, and create urgent Company CRM support tickets plus company notifications if allocation fails; Stripe hooks remain future-ready for international markets.
- Added Ask SynkAI Knowledge Base Auto-Update architecture: indexed knowledge sources, validation status, critical-update approval, sync-run history, Company Super Admin refresh/review/approve controls, and approved-index loading for assistant answers.
- Added Ask SynkAI unknown-question escalation: when the assistant lacks approved knowledge, it gives a passive non-guessing response and creates a Company CRM support-review ticket for admin@syllabus-synk.in follow-up.
- Added School Data Privacy, Security & Confidentiality Framework covering school data ownership, tenant isolation, role-based access, company admin support access, encryption expectations, audit logging, backups, secure exports, and confidentiality commitments.
- Added school-facing privacy/security assurance content to Terms and School Governance.
- Added School Super Admin Storage Management controls: allocated/used/available storage metrics, largest files, file-type breakdown, category breakdown, user-wise usage, fair usage policy display, enterprise storage options, and academic-session archive controls.
- Added storage threshold handling for 80%, 90%, and 100% usage; uploads are blocked when quota is reached unless storage is freed, archived, or additional storage is purchased.
- Added Company Super Admin server support to allocate additional storage packs and extended storage metadata for archived academic-session records.
- Added Teacher Credit Distribution Recommendations in Academic Execution for School Super Admin review, including advisory workload scores, balanced/moderate/high-overload/underutilized indicators, and recommendation text.
- Added additional storage pricing policy: 25 GB, 50 GB, 100 GB, 250 GB, 500 GB monthly storage add-ons, 1 TB custom pricing, storage add-on checkout catalog entries, and organization-level `extra_storage_gb` quota support.
- Added daily syllabus progress exception reporting: assigned-vs-completed comparison, automatic exception reports, delay duration, syllabus target impact, corrective recommendations, pending-portion tracking, and in-app alerts for incomplete/rescheduled/not-started teacher updates.
- Fixed the `/auth` page tab wiring so Sign in and Create account are separate forms with the correct submit handlers; signup now has its own name, email, password, and acquisition-source fields.
- Added `ONE_PAGE_PRICING.md`, a concise one-page subscription pricing sheet aligned with the current plan catalog, storage quotas, add-ons, AI Future Force pricing, and paid services.
- Added a permanent Master Super Admin bootstrap for `rbinnovationllp@gmail.com` / Rajesh Kumar Khare, granting the global `super_admin` role whenever that Supabase Auth user exists or is created later.
- Updated the homepage floating Ask Synk AI launcher to display the name "Ask Synk AI" directly instead of showing only a chat symbol on small screens.
- Fixed public visitor counting by rendering `SiteVisitTracker` in the root application layout.
- Added a Supabase migration for `site_page_views` permissions, safe public insert policy, super-admin read policy, and security-definer aggregate/recording functions so visitor analytics can work without exposing raw page-view rows.
- Updated visitor analytics server functions to use controlled database RPCs first, with direct table access as a fallback for older deployments.
- Renamed the public floating assistant to "Ask Synk AI" across the visitor widget, greeting, prompts, and assistant system guidance.
- Confirmed and documented the web-based AI Future Force Curriculum Planner for age-appropriate Classes 1-12 AI education courses.
- Added a one-month AI Future Force demo-plan explanation on the homepage with once-a-week and twice-a-week delivery framing.
- Added a homepage demo request option: "Request a One-Month AI Future Force Course Demo Plan."
- Added conditional homepage fields for classes required, preferred frequency, available periods during the month, and contact person details; these are appended into the lead message for sales follow-up without requiring a database migration.
- Updated Ask Synk AI knowledge so it can explain Syllabus Synk features, AI Future Force, sample monthly plans, pricing, implementation without disrupting regular classes, dashboards, FAQs, and demo-plan requests.
- Added public-assistant guardrails: Ask Synk AI may explain internal dashboards, but authenticated curriculum monitoring, teacher tracking, progress analysis, and management reporting remain inside Syllabus Synk dashboards.
- Expanded teacher progress tracking statuses to Not Started, In Progress, Completed, Partially Completed, and Rescheduled while preserving legacy Not Covered records.
- Expanded teacher progress update fields to include portion completed, student participation, activity/assessment conducted, reason for delay, and next planned topic, stored in the existing remarks trail.
- Added principal/school-admin monitoring summary signals for delayed/rescheduled lessons, missed progress updates, monthly completion status, and AI-class schedule visibility placeholder.
- Expanded the homepage AI Help Assistant knowledge base to cover AI Future Workforce / AI Future Force, AI Leadership Suite, onboarding, planning, execution, governance, CRM, storage, seats, payments, admin, partner, notifications, and support flows.
- Added runtime loading of this `PROJECT_STATUS.md` into AI-provider assistant answers, so future amendments to the project status become part of the assistant's guidance automatically.
- Updated assistant starter prompts and greeting to include AI Future Workforce and teacher preparation.
- Added a dedicated AI Future Workforce homepage section explaining grade-wise learning paths, teacher professional development, curriculum update commitment, and future career awareness.
- Updated homepage feature and workflow labels from AI Future Force to public-facing AI Future Workforce wording where appropriate.
- Added explicit messaging that Computer Science and Technology teachers should continuously upgrade AI knowledge and skills as part of lifelong professional development.
- Added explicit curriculum commitment messaging that the AI Future Workforce Team monitors global AI developments and updates senior-student curriculum with new tools, industry practices, and workforce requirements.
- Fixed a Company CRM issue where the visitor conversion report component referenced an undefined `conversion` query.
- Preserved the existing AI Future Force implementation language in authenticated product areas while aligning public/assistant wording around AI Future Workforce.
- Earlier July work added `PRODUCTION_READINESS_REVIEW.md`, created the initial `PROJECT_STATUS.md`, fixed homepage visitor proof calculations, cleaned contact-form typing, corrected typed `/auth` route usage, and ran focused checks on touched files.

## Ask Synk AI Knowledge Maintenance

Ask Synk AI now uses three knowledge layers:
- Static product knowledge in `src/lib/ai-help.functions.ts` for core workflows and safe local fallback answers.
- Managed approved knowledge index in `ask_synkai_knowledge_sources`, refreshed from project documentation, pricing, production-readiness notes, support policy, and school privacy/security framework.
- Fallback dynamic living project context from `PROJECT_STATUS.md` if approved indexed knowledge is not yet available.

Company Super Admin controls:
- Trigger manual Ask SynkAI knowledge refresh in Company CRM.
- Review indexed knowledge sources, validation status, critical flags, previews, and sync-run history.
- Approve critical or changed knowledge sources before they are published into assistant answers.
- Monitor pending critical knowledge and synchronization status.

Maintenance rule:
- After any minor or major feature change, update this file in the same work session.
- After updating this file or pricing/security/curriculum documents, Company Super Admin should run Ask SynkAI knowledge refresh and approve critical pending sources.
- If a feature is added, renamed, moved, gated by plan, or still prototype/partial, record that here.
- If pricing, plan limits, support policy, payment behavior, or AI Future Workforce curriculum details change, update both the relevant source file and this document.
- If a production blocker is completed or newly discovered, update both this file and `PRODUCTION_READINESS_REVIEW.md`.
- The assistant should clearly distinguish implemented features from prototypes, blocked areas, and planned work.
- If Ask SynkAI cannot answer from approved knowledge, it should avoid guessing and create a support-review ticket for the team at admin@syllabus-synk.in.

## Module Status

### Public Website and Lead Capture

Status: Implemented with ongoing content refinement.

Working:
- Marketing homepage, feature sections, board/curriculum support messaging, testimonials, contact/demo form, public visitor counters, partner page, and AI Future Workforce homepage visibility.
- Lead capture saves school, contact, board, country, message, acquisition source, and partner/referral context.

Needs work:
- Final client-approved copy review.
- Apply the latest visitor analytics Supabase migration in production and verify that live visitor counters increase after deployment.
- Visual QA across mobile and desktop after every homepage amendment.

### Ask Synk AI

Status: Implemented and expanded.

Working:
- Floating visitor assistant on the homepage/root layout.
- Starter prompts, conversation history, local fallback answers, AI-provider answer path, safety rules, and support escalation.
- Knowledge now covers major product modules and AI Future Workforce.
- AI-provider answers load approved indexed knowledge first, with `PROJECT_STATUS.md` as fallback living context.
- Company CRM includes Ask SynkAI knowledge refresh, indexed-source review, critical approval, and sync-run monitoring.
- Unknown or out-of-knowledge questions create support-review tickets for admin@syllabus-synk.in follow-up.
- Renamed to Ask Synk AI.
- Guides visitors to the one-month AI Future Force demo-plan request option.
- Explains internal dashboards without operating authenticated monitoring or reporting from public chat.
- Explains the School Data Privacy, Security & Confidentiality Framework in visitor-safe language.

Needs work:
- Add automated regression tests for common user questions.
- Add a scheduled/CI-triggered knowledge refresh job so production deployments can refresh the index automatically after approved releases.
- Ensure every future feature change amends this status file and gets refreshed/approved in the Ask SynkAI knowledge panel.
- If true lead capture inside the chat widget is required later, add a dedicated chat-to-lead submission flow with explicit consent.

### Authentication and Access Control

Status: Partially implemented.

Working:
- Email/password login and signup.
- Google sign-in.
- Password recovery.
- Protected authenticated routes.
- Invitation preview and acceptance.
- Basic global and organization roles.

Needs work:
- Complete role matrix for Company Super Admin, School Super Admin, Principal, Coordinator, Teacher, Administrative Staff, and Viewer.
- Granular module-wise and feature-wise permissions.
- Consistent audit logging for access denials and admin actions.
- End-to-end tests for login, logout, recovery, expired invitations, and role access.

### Onboarding, Capacity, and Curriculum Planning

Status: Implemented core workflow.

Working:
- Institution and tutor onboarding flows.
- School profile, board, region, fee tier, textbooks, teaching matrix, calendar dates, weekly offs, school timings, grade-subject rows, teachers, completed chapters, holidays, vacations, events, exam windows, and training days.
- Capacity calculation and results dashboard.
- Annual calendar generation, subject curriculum generation, recalculation, exports, AI credit balance, and generation history.
- 30-day preview for unpaid users and paid full-year generation path.

Needs work:
- More automated tests for edge cases such as unusual calendars, overlapping holidays/exams/events, and multiple boards.
- Full QA of export formatting and watermarks.
- Confirm generated Supabase types are current for all newer tables.

### AI Leadership Suite

Status: Prototype to partially implemented depending on module.

Working:
- Principal Dashboard.
- AI Teaching Assistant / Teacher Copilot with activity-based teaching suggestions, premium AI Teaching Credits, admin allocation controls, and reusable teaching library.
- AI Teaching Resource Studio / Content Studio with expanded resource types for chapter-list mapped teaching packs, worksheets, quizzes, activity packs, slide outlines, interactive templates, teacher micro-training modules, and AI Future Force lab activities.
- Assessment Generator.
- Academic Digital Twin.
- Teacher Intelligence.
- Student Intelligence placeholder/cohort guidance.
- Parent Communication Hub.
- Human review confirmation before downloads in V2 generator.

Needs work:
- Harden assessment generation so it only uses approved syllabus coverage.
- Add full review/approval/lock/export audit workflow for assessments.
- Connect Student Intelligence to real student, attendance, homework, and assessment datasets.
- Broaden tests around plan gates and V2 output persistence.

### AI Future Workforce / AI Future Force

Status: Implemented as optional add-on with current naming alignment in progress.

Working:
- Authenticated module under AI Future Force.
- Public and assistant messaging now uses AI Future Workforce.
- Grade bands: Classes 1-5, 6-8, 9-12, and Enterprise Classes 1-12.
- One or two AI classes per week.
- World-class AI Future Force Curriculum Planner positioning for Classes 1-12.
- One-month sample course-plan request path on the homepage.
- Curriculum preview with objectives, outcomes, projects, activities, tools, and examples.
- Monthly release model and foundation module for final-month enrollment.
- Teacher enablement and lifelong AI professional development messaging.
- Curriculum-update commitment based on global AI developments and emerging technology trends.

Needs work:
- Decide whether to rename authenticated route/UI from AI Future Force to AI Future Workforce everywhere, or keep Force as internal module name.
- Add payment lifecycle for the add-on if not fully wired to checkout/webhooks.
- Add content governance for monthly releases and senior-student update review.

### Academic Execution and Governance

Status: Partially implemented.

Working:
- Teachers can record daily teaching progress against assignments.
- Teachers can mark lessons/sessions as Not Started, In Progress, Completed, Partially Completed, or Rescheduled.
- Teacher update details include topic taught, date/period, portion completed, student participation, activity/assessment, delay reason, and next planned topic.
- Principals and school admins can monitor class-wise, subject-wise, teacher-wise completion, delayed/rescheduled lessons, missed updates, and monthly completion status.
- Daily Syllabus Exception Reports compare assigned work with completed work, show pending portion, delay duration, syllabus completion impact, and corrective recommendation.
- Incomplete, not-started, rescheduled, or not-covered teacher updates create in-app alerts for school leadership roles using notification dedupe keys.
- Teacher Credit Distribution Recommendations give School Super Admins advisory workload scores based on assigned classes, subjects, weekly periods, responsibilities, duties, projects, and recent teaching activity.
- Workload indicators identify balanced, moderate overload, high overload, and underutilized teachers with recommendation text; final decisions remain with school management.
- School Super Admin declaration and member authority visibility.
- School Data Privacy, Security & Confidentiality Framework is documented in Terms, School Governance, Ask SynkAI knowledge, and database seed policy.
- Session registry foundation and recycle-bin governance display.

Needs work:
- Full AI-class schedule integration for "today's scheduled AI classes."
- Student assessment result integration in the execution dashboard.
- Timetable-driven cron alerts for completely missed teacher updates before any progress record exists.
- Forced logout/session management policy.
- Expand audit coverage for every sensitive export, permission change, company-admin support access event, and large-scale data transfer.
- Validate tenant isolation and role-based access through automated tests across all modules.
- More granular permission delegation.
- School-level audit logs and activity monitoring.
- Stronger linkage between execution logs and generated curriculum schedule.

### Seats and Teacher Assignments

Status: Partially implemented.

Working:
- Invite admins, coordinators, teachers, and viewers.
- Copy/revoke invitations.
- Remove members.
- Enforce seat availability from plan plus extra seats.
- Assign/revoke teacher access to grade/section/subject.

Needs work:
- User suspension/reactivation.
- Granular permission grants per module.
- Better guardrails around removing critical admins.

### School CRM

Status: Useful prototype.

Working:
- Contacts for parents, admissions, vendors, alumni, and other relationships.
- Admissions enquiries with stage updates.
- Open follow-up display and completion.

Needs work:
- Interaction creation UI expansion.
- Student/parent/teacher/staff workflows.
- Communication history and deeper academic follow-up flows.
- Granular CRM permissions.

### Company CRM and Admin

Status: Partially implemented; one issue fixed on 2026-07-11.

Working:
- Company CRM for super admins.
- School accounts, active subscriptions, support tickets, plan catalog, acquisition attribution, visitor conversion, storage automation reporting, and pipeline metrics.
- Admin dashboard for leads, clients, subscriptions, usage, AI usage, AI model settings, schools, admin access, partners, proposals, and audit logs.
- Company CRM visitor conversion query bug fixed.

Needs work:
- Verify Company CRM after build/runtime because this area had an undefined query issue.
- Complete operational CRM workflows for renewals, onboarding, training, support, usage analytics, revenue, and account management.
- Dedicated Company Super Admin role separate from school/org super admin.
- Secret PIN/security-code challenge for private admin access.
- Full audit logging for failed admin access attempts.

### Payments, Plans, and Usage

Status: Partially implemented.

Working:
- Plan catalog and pricing for retail, primary, middle, high, and enterprise tiers.
- USD/INR monthly and annual pricing.
- AI credit limits and action costs.
- Add-ons for AI credits, extra users, extra campus, and AI Future Force bands.
- Razorpay-first subscription, recurring add-on, one-time add-on, and webhook status-update infrastructure for Indian operations.
- Stripe checkout/portal infrastructure retained for future international activation.
- UPI panel placeholder/path.
- Usage and AI credit reporting.

Needs work:
- Payment failure handling.
- Invoice storage and invoice UI.
- Renewal and failure audit trail.
- Webhook idempotency/replay tracking.
- End-to-end payment lifecycle tests across Razorpay, UPI fallback, add-ons, plan changes, and future Stripe international activation.

### Storage

Status: Implemented with Super Admin management controls; production storage operations still need hardening.

Working:
- AWS S3 signed upload/download flow.
- File metadata in Supabase.
- Quota display based on plan.
- Delete action.
- Allocated, used, and available storage dashboard.
- Largest files, category usage, file-type breakdown, and user-wise usage analytics.
- 80%, 90%, and 100% storage usage alerts through dashboard and notification records.
- Upload blocking when storage quota is reached.
- Add-on storage packs and Company Super Admin server function for manual storage allocation.
- Automatic storage allocation after verified Razorpay storage add-on payment for Indian operations, with provider-independent support retained for future international gateways.
- CRM storage automation reporting for recent upgrades, storage sold, storage revenue, school-wise usage, and failed/pending allocation events.
- Exception handling creates urgent Company CRM support tickets, company notifications, platform audit logs, and failed allocation events.
- Fair usage policy and enterprise dedicated storage options displayed.
- Academic session archive action marks previous-session records for archive/deep-archive storage class and updates session status.

Needs work:
- S3 CORS and production bucket validation.
- Actual background compression/lower-cost object-tier transition job for archived files.
- More complete file category/retention policies.
- Granular file permissions and audit trail.
- Automated tests for cross-school file isolation, quota enforcement, archive behavior, and storage permissions.
- End-to-end webhook tests for automatic storage add-on allocation, duplicate payment events, failed allocation recovery, and CRM reports.

### Partner and Referral Program

Status: Partially implemented.

Working:
- Partner onboarding.
- Referral code/link.
- Partner statistics and commission records.
- Admin enforcement workflow.
- Acquisition attribution in leads and Company CRM.

Needs work:
- Complete payout workflow.
- Full fraud/review process.
- Partner communications and reporting polish.

## Production Readiness Summary

Production readiness is currently blocked.

Primary blockers:
- Company Super Admin is not yet separated from School Super Admin as a dedicated role.
- Company Super Admin does not yet have centralized, audited, subscription-independent bypass access across every module.
- Controlled role-assumption/troubleshooting access is not implemented.
- Hidden company admin login exists only as a protected route; it does not yet require a separate secret PIN/security code.
- Failed company admin access attempts are not fully logged.
- Razorpay integration still needs complete invoice records, renewals, replay-safe webhook auditing, and complete payment lifecycle tests.
- Assessment/question-paper generation is still a draft generator and does not yet enforce approved syllabus coverage.
- School Super Admin delegation is not granular module-wise and feature-wise.
- Full tenant-isolation, export-permission, company-admin support-access audit, and security/privacy regression tests are still required before presenting the framework as independently verified compliance.
- School CRM and Company CRM are useful prototypes but not complete operational systems.
- Supabase generated TypeScript types are stale for newer CRM, analytics, and subscription tables.
- Full TypeScript/build checks still fail or cannot complete cleanly in the current sandbox environment.

See `PRODUCTION_READINESS_REVIEW.md` for the detailed requirement-by-requirement checklist.

## Technical Health

Known issues:
- Full Vite build is blocked in the sandbox by parent-folder access during config loading.
- A full `tsc --noEmit` run hung in this environment and had to be stopped manually.
- Generated Supabase types appear stale for newer tables.
- Some route/search typing and broader lint/type issues may remain outside the recently touched files.
- Company CRM should receive runtime QA after the newly added visitor conversion query.

Recent focused checks:
- Focused syntax transpile passed for the visitor analytics server function and root layout after wiring `SiteVisitTracker` into the app.
- `git diff --check` passed after the visitor analytics permission and tracker updates.
- Focused syntax transpile passed for files edited on 2026-07-12: Ask Synk AI widget, assistant knowledge, homepage, academic execution UI, and academic execution server functions.
- Focused syntax transpile passed for edited files after the AI Future Workforce homepage and assistant updates.
- Earlier focused lint and filtered TypeScript checks passed for previously changed files.

## Documentation Relationship

`PROJECT_STATUS.md`:
- Living high-level project record.
- Current module status.
- Recent work completed.
- AI assistant knowledge context.
- Technical health snapshot.

`PRODUCTION_READINESS_REVIEW.md`:
- Mandatory production-readiness checklist.
- Requirement-by-requirement validation.
- Release blockers and acceptance criteria.

These files are intentionally related, but not duplicates.

## 2026-11-09 AI Classes-only cleanup status

The active curriculum Skill and the retained classroom-delivery Skill now use Classes 3–12 competency maps, and their runtime loader rejects grades below 3. The obsolete authenticated planning, assignment, legacy curriculum workflow, and V2 placeholder routes were removed after confirming that they were detached from navigation and rendered only a retirement notice. Retained workflows are school onboarding and roles, AI programme setup, teacher assignment and delivery, curriculum references, AI Classes subscription/checkout/receipts, and school isolation.

The release remains **NOT READY FOR DEPLOYMENT**: the completed local skill, catalogue and handler checks do not replace a completed post-cleanup build, full TypeScript and lint remediation, or isolated Supabase Auth/PostgREST two-school verification.

## 2026-11-28 SSH access preparation

Read-only inspection confirmed that Windows OpenSSH is installed. Complete Ed25519 key pairs exist locally, but they are named for unrelated projects, and the SSH configuration contains no Hostinger/Syllabus Synk profile. Following owner approval, a new dedicated Ed25519 pair was created locally and validated without displaying or transmitting its private component. Its public key was added in Hostinger hPanel and read-only access succeeded. Production remains unchanged.

### Production read-only verification completed

The Hostinger key was added and read-only SSH access verified. Production is online under PM2 process `syllabus-synk`, executing `/var/www/syllabus-sync/hostinger-server.mjs` from `/var/www/syllabus-sync`. Nginx proxies `syllabus-synk.in` and `www.syllabus-synk.in` to `127.0.0.1:3100`, which serves that directory's `dist/client` and `dist/server/server.js` output.

The server checkout is clean `main` at `74fd8cd7896a08aef47b93607ddde79ffd526779`, committed 2026-10-14, whereas the local committed baseline is `e51e483634a702445801f19842e1ecd473933ed6`; the server does not contain that object. The October server build is therefore conclusively stale. Local post-login rectifications are additionally uncommitted and have not been pushed or deployed. No production service, configuration, database, role, payment, or build was changed during inspection.

### 2026-11-28 production verification incident

During a schema-existence probe, the production `.env` file was mistakenly sourced as a shell script. It contained commands that restarted and saved the PM2 process. The process is online and localhost returned HTTP 200, but a read-only name-only check found `ANTHROPIC_API_KEY` absent from PM2 afterwards. This is a release-blocking operational incident: Ask Synk AI must be treated as unavailable until the owner restores the variable through the approved secure interactive process. No database contents, migration, Nginx file, application source, role, payment, or deployment was changed.

### Anthropic recovery completed — 2026-11-28

The owner approved and completed the secure recovery procedure through hidden terminal input. It created restrictive backups of the PM2 dump and application environment file, made a bounded minimal Anthropic credential validation request, updated only `ANTHROPIC_API_KEY` as data without sourcing the `.env` file, restarted only `syllabus-synk`, verified PM2 configuration/persistence and public service health, then saved PM2. Independent read-only verification confirmed: PM2 online; key present in active PM2 configuration and saved dump (presence only); dump mode `600`; `pm2-root` enabled; localhost and public URL both HTTP 200. No deployment, database change, Git operation, Nginx change, or VPS reboot occurred.

The recovery proves provider credentials and service availability. The owner subsequently completed a normal signed-in, non-sensitive Ask Synk AI smoke test and confirmed that a response was received. Complete role-based automated browser coverage remains an independent release gate.

## Resumed production readiness audit — 2026-11-28

**Anthropic incident: CLOSED AND VERIFIED.** PM2, saved PM2 state, application environment configuration, local/public HTTP health and an owner-operated authenticated Ask Synk response were verified without exposing the key. The recovery script is an operational artifact and must not be included in an application release.

**Final release candidate:** committed baseline `e51e483634a702445801f19842e1ecd473933ed6`, plus uncommitted Super Admin route/function/resolver corrections, the CRM branding correction, their focused test and updated reports. Exclude `scripts/recover-anthropic-production.sh` from any application commit/release. Full TypeScript, lint, production build, AI-only retirement, pricing, access and disposable scheduler/RLS tests passed locally.

**Production schema finding:** zero-row read-only checks confirmed that the November AI programme workflow, curriculum/scheduler and timetable tables are absent. The AI-only release therefore requires reviewed forward migrations; policy/function/ledger inspection remains blocked pending controlled Supabase metadata access. The proposal-only `20261022000100_curriculum_governance_PROPOSED.sql` must not be applied.

**VPS capacity:** 1 vCPU, 3.8 GiB RAM, 44 GiB free disk and no swap. Disk is sufficient for parallel-directory staging/backup, but a VPS production build may be slow or memory-constrained. The deployment plan must use a separate release directory, root-only backups, preserved Anthropic configuration, reviewed forward migrations and a PM2-only cutover after isolated staging tests.

**Decision remains: NO-GO — NOT READY FOR DEPLOYMENT.** Main blockers are stale production revision, absent required database tables/migrations, missing controlled RLS/ledger evidence, lack of local authenticated Supabase browser tests, curriculum approval, and e-book commercial/link approval.

## Final blocker preparation — 2026-11-28

The isolated Supabase feasibility assessment is **BLOCKED** locally: Docker Desktop, Docker Compose, Supabase CLI, PostgreSQL client and a WSL Linux distribution are not installed. The local repository has `supabase/config.toml`, but it must not be linked to or used against production. C: has approximately 23.7 GiB free. A local Docker/Supabase stack is the recommended no-cost test path; a separate free cloud project is only a fallback and requires owner approval.

Detailed artefacts created: `docs/SYLLABUS_SYNK_DATABASE_MIGRATION_PLAN.md`, `docs/SYLLABUS_SYNK_AUTHENTICATED_QA_REPORT.md` and `docs/SYLLABUS_SYNK_RELEASE_DEPLOYMENT_PLAN.md`. They document the required forward migration order, real-JWT role-test matrix, and separate-directory Linux artefact deployment/rollback plan. No production action was performed.

## Local Supabase compatibility assessment — 2026-11-28

Windows 10 Pro build 19045 meets Docker's OS baseline, but the current machine is not ready for comfortable concurrent local Supabase testing: Intel i5-6200U (2 cores/4 logical processors), 7.89 GiB RAM with about 1.29 GiB free, 24.07 GiB free C: disk, no installed WSL distribution, no Docker/Supabase/PostgreSQL tooling, and virtualisation requires BIOS/UEFI confirmation. No installation was performed. The complete safe setup plan is `docs/SYLLABUS_SYNK_LOCAL_SUPABASE_SETUP.md`; local testing remains BLOCKED until owner approval and prerequisites are installed.

### Revised QA infrastructure decision

The owner declined WSL/Docker installation to protect normal work and other RBIL projects. The new recommended path is a separate free Supabase Cloud QA project named `Syllabus-Synk-QA`, pending confirmation that the existing account has one of Supabase's two active free-project slots and explicit approval to create it. It will use a separate project reference, credentials, users and Git-ignored QA configuration; production reference `cpldkanbxcyzcedzvaoa`, real customer data, live payments and real notifications are prohibited. Free-plan pausing after low activity is an operational limitation, not a security exception.

### QA project created

The owner created the separate healthy free QA project `fkkbsehmjemlgjiayxny` in RBIL-QA. Local safeguards now include `.env.qa.example` and `scripts/assert-qa-supabase-target.mjs`; the guard accepts only that QA reference and explicitly rejects production reference `cpldkanbxcyzcedzvaoa`. No credential was supplied, no project was linked, and no database mutation has occurred.

### Cloud QA migration rehearsal — 2026-11-29

**PASS:** strict TLS certificate-chain and hostname verification, QA PostgreSQL authentication and target isolation succeeded using the Session pooler only. `.env.qa` and the root certificate remain Git-ignored. The guarded `scripts/rehearse-qa-migrations.mjs` replayed all 82 approved migration files, excluded `20261022000100_curriculum_governance_PROPOSED.sql`, and recorded SHA-256 checksums in the QA-only `qa_verification` ledger. A repeat run applied zero migrations. Required AI programme, scheduler and timetable tables are present with RLS enabled, policies, and `save_ai_timetable`, `premium_has_class`, `is_org_member`, and `has_role` functions.

The rehearsal identified and locally corrected two source defects: a leading UTF-8 BOM in `20260626000100_v2_phase1_foundation.sql`, and a trailing comma before `ON CONFLICT` in `20260626000300_crm_expansion.sql`. Production remains untouched. Authenticated browser/JWT role testing, fictional account seeding, isolated mocked-provider verification, and captured fresh technical-gate output remain open. Release decision: **NO-GO — NOT READY FOR DEPLOYMENT**.

## 2026-11-29 — AI Classes Razorpay catalogue rectification

The local catalogue now has the approved Classes 3–8, Classes 3–10, and ordinary Classes 3–12 packages through forward migration `20261129000100_ai_classes_combined_package_catalog.sql`. They are priced at ₹5,500/₹55,000, ₹8,500/₹85,000, and ₹11,500/₹1,15,000 monthly/annual respectively, GST-inclusive. The ₹85,000 Complete School package remains a separate annual-only, non-renewing special offer. The pricing regression suite completed 23 test groups successfully, including mocked signed Premium webhook settlement; fresh TypeScript validation and a production build also exited successfully.

AI Classes checkout is intentionally based on server-created Razorpay **Orders**, not the legacy generic `priceId` subscription mapping. This is required to preserve immutable quote snapshots, payment/receipt checks and the special package's no-automatic-renewal rule. Pre-created Razorpay Plan IDs are not used by the active AI Classes entitlement path and must not be inserted into `RAZORPAY_PLAN_MAP_JSON`. A live/Test Mode gateway payment and webhook exercise remains **NOT TESTED** until isolated QA Test Mode credentials are configured. The release stays **NOT READY FOR DEPLOYMENT**.

The isolated real-JWT RLS suite was also rerun successfully: same-school administrator access passed; cross-school access, teacher administrative writes, anonymous access, and direct platform-superadmin school-table access were denied. Test Mode payment validation remains blocked only by missing isolated Test Mode gateway configuration, not by production access.

### Razorpay Test Mode credentials — 2026-11-29

The owner-authorised Razorpay Test Mode credential download was validated without displaying either value. The Test Key ID was confirmed to have the `rzp_test_` prefix, and only the Git-ignored `.env.qa` received the Test Key ID, Test Key Secret, and `RAZORPAY_ENV=test`. The QA Supabase target guard passed and a bounded read-only Razorpay Test Mode API request returned HTTP 200. No order, payment, Plan, webhook, production file, or live credential was created or modified. Genuine Test Mode payment/webhook validation remains blocked until a temporary public HTTPS QA callback and server-only webhook secret are configured.

## Urgent school demonstration — 2026-11-29

The principal demonstration is using the isolated QA environment, not production. The existing temporary HTTPS QA tunnel served the current AI-only homepage successfully after a fresh build. Online payment was explicitly disabled in both the client and server purchase paths with the approved professional contact message; no Test or live payment can be created through the demonstration. The QA-only switch is stored in Git-ignored `.env.qa` and no production configuration changed.

Production deployment was intentionally not attempted: production schema compatibility remains incomplete and the full TypeScript check exposes unrelated stale generated types. The isolated Vite production build passed; the full type gate remains a release blocker for production but not a reason to risk an unsafe urgent cutover.

### Urgent QA demonstration authentication recovery — 2026-11-29

**PASS (isolated QA only):** the apparent authentication failure at the temporary Cloudflare demonstration URL was traced to a stale in-memory local Node server after a fresh asset build. The server-side renderer returned an older asset manifest while `dist/client/assets` contained newly hashed files; every referenced JavaScript chunk consequently returned HTTP 404. The static sign-in form rendered, but its client code could not run.

The QA build was rebuilt with `npm run build:qa`; the QA target guard passed and the browser bundle contains the QA project reference only (not the production reference). Restarting only the local port-3100 QA Node process loaded the matching server bundle. The tunnel then returned HTTP 200 for `/auth` and all referenced JavaScript assets returned HTTP 200.

Playwright verification through the actual temporary Cloudflare URL passed for the fictional School A administrator: sign-in, requested-route redirection, dashboard, Classes 3–12 programme workspace, saved 2026–27 session, persisted Class 3 timetable (36 scheduled, 0 unscheduled), pricing display with online payments explicitly disabled, Ask Synk AI preset response, sign-out, and subsequent sign-in. The synthetic programme now has Classes 3–12 selected. No production service, database, credentials or payment setting changed.

### QA mobile demonstration polish — 2026-11-29

The QA-only demonstration header now keeps AI Classes and Programme immediately available on small screens, while Governance, Admin, Seats, Plans and Sign out move to an accessible More menu instead of forcing horizontal navigation scrolling. The main content has a mobile bottom safe area so the fixed Ask Synk AI control does not conceal dashboard links. The inaccurate dashboard phrase “available trials” was removed because trials are not enabled for this demonstration. Focused lint passed, `npm run build:qa` passed its target guard, and the temporary dashboard URL plus all ten referenced JavaScript assets returned HTTP 200. A final automated mobile visual capture was blocked by the browser automation service usage limit; it remains a manual visual check only. No production change was made.

### Tomorrow's controlled QA continuation

The complete ordered handoff, exact starting commands, current baseline (`b49d80a`), local-change preservation requirements, remaining blockers, and the production-safety boundary are recorded in `docs/QA_TOMORROW_CONTINUATION.md`. This repository remains **NOT READY FOR DEPLOYMENT**.

### 2026-12-01 — QA payment entitlement correction

The apparent Classes 3–5 checkout failure on the School A QA account was not a Razorpay error. That school intentionally holds the active server-seeded **Demo access — Classes 3–12** entitlement through 30 November 2027, so the database correctly rejects overlapping Classes 3–5 coverage before any provider call. A separate Classes 3–5 pending Test Mode order predates the rejected attempt (29 November 2026); it was preserved and no subscription/payment record was deleted.

The local QA checkout now gives the school administrator the active package, covered grades, expiry, renewal option and remaining eligible classes rather than a generic overlap message. **Reset checkout and try again** is also usable if a checkout attempt does not open. A separate fictional QA Payment Lifecycle School has been created with one active administrator membership and no subscriptions, entitlements, trials, pending renewals or provider orders. Its credentials are stored only in the Git-ignored QA credentials file. QA target guarding, TLS-verified fixture inspection, repeatable seeding, full TypeScript and QA build passed. The isolated Test Mode callback is reachable; a genuine provider-originated payment, webhook, settlement, expiry/refund and duplicate-event test is still pending. Production remains **NO-GO / NOT READY FOR DEPLOYMENT**.

### 2026-12-01 — QA recovery after power interruption

All completed QA source changes, isolated fixtures and credentials survived the local power interruption. Only the isolated QA payment server was restarted on port 3100. Its target guard confirmed `fkkbsehmjemlgjiayxny`, Test Mode Razorpay variables were present without value disclosure, the clean payment school still had zero commercial records, and the new public QA `/auth` endpoint returned HTTP 200. The payment-disabled private demo was not altered. A Quick Tunnel URL necessarily changes after a restart; the owner must update Razorpay **Test Mode** before the provider-originated webhook test can resume. Production remains untouched and **NOT READY FOR DEPLOYMENT**.

### 2026-12-01 — QA Razorpay failed-payment result

The clean QA Payment Lifecycle School produced the intended ₹2,500 Classes 3–5 monthly Test Mode order and opened Razorpay hosted checkout. Its card-authorisation page timed out before settlement. Read-only QA/Test Mode inspection verified one provider attempt, ₹0 paid, no local payment record, no active entitlement, and no start or renewal date. The pending quote was deliberately retained for auditability. This is a successful failed-payment protection check, not a successful payment or webhook result. A signed provider webhook, receipt, activation, expiry/refund and duplicate-event check remain pending. Production remains **NO-GO / NOT READY FOR DEPLOYMENT**.

The owner then dismissed checkout and confirmed the QA UI returned to **Continue to secure payment**. The checkout busy/loading state therefore resets correctly after a failed provider attempt. No production or demo environment changed.

### 2026-12-01 — QA Razorpay Test Mode captured-payment verification

**PASS (isolated QA only):** the subsequent ₹2,500 Classes 3–5 monthly checkout was completed through Razorpay **Test Mode**. Independent read-only provider and QA-database inspection confirmed an INR ₹2,500 Order paid in full, a captured provider payment, correct local order/payment linkage, and one active Classes 3–5 monthly subscription. The immutable quote shows ₹2,118.64 before GST plus ₹381.36 GST (18%), totalling ₹2,500. Its term begins 1 December 2026 and ends 1 January 2027. A real JWT test grants only Classes 3, 4 and 5 and denies Classes 6–12. A QA-only replay of the already captured settlement was idempotent: it resolved the existing subscription without creating another payment or entitlement, and the transaction was rolled back.

The additional Classes 3–5 **Awaiting payment** entry is a separate earlier Test Mode Order in `attempted` state with one attempt and ₹0 paid. It has no captured payment, dates or entitlements, so it cannot activate access and is retained as a payment-audit record. The rebuilt QA UI now displays such records separately as unfinished/unpaid attempts and labels Test Mode receipt output as non-commercial and not a GST tax invoice. Browser verification of the receipt rendering and independent Razorpay Dashboard confirmation of the provider-originated webhook delivery remain pending. The Teacher Planner still requires manual academic-year, term, topic, session and duration input; it does not yet populate these from a saved timetable. The private payment-disabled demonstration and production were not changed. **Production remains NO-GO / NOT READY FOR DEPLOYMENT.**

### 2026-12-01 — QA post-refresh authentication investigation

**PASS (isolated QA):** no session persistence defect was reproduced. The browser Supabase client uses origin-scoped local storage with `persistSession: true` and `autoRefreshToken: true`. A real QA administrator session persisted through client recreation, was accepted by `getUser`, and refreshed successfully under normal Supabase controls. A separate real-QA test signed the paid administrator out and in again; the captured payment, active Classes 3–5 entitlement and Classes 6–12 denials remained unchanged. The local port-3100 QA application restart did not produce a server-side authentication error.

The reported sign-in redirect is therefore not confirmed as an application defect. It is expected if the InPrivate window was closed, browser storage was cleared, the Quick Tunnel hostname changed (sessions are origin-scoped), the user explicitly signed out, or a Supabase refresh token was legitimately expired/revoked. The current QA tunnel hostname remained healthy after the restart. Receipt-rendering and one normal/hard-refresh browser confirmation remain manual QA checks. No production authentication, roles, sessions or configuration were changed.

### 2026-12-01 — QA authenticated-route correction

**RECTIFIED AND BUILT (isolated QA only):** the authenticated route had one real resilience defect: it used `auth.getUser()` as its sole route decision, so a transient client-to-Supabase validation failure was indistinguishable from an intentional sign-out and redirected the browser to `/auth`. The route now restores the persisted local session first, performs only normal Supabase refresh-token rotation when a session is within 30 seconds of expiry, and redirects only when session restoration/refresh actually yields no usable session. Protected server functions continue to validate the bearer token independently; expiry was not extended and no access-control guard was disabled.

Full TypeScript, focused ESLint and a fresh QA build passed. Only the isolated port-3100 QA process was restarted; the existing public QA tunnel and local `/auth` returned HTTP 200. Sanitised browser console diagnostics now distinguish missing persisted session, restore/refresh failure, and normal near-expiry refresh without recording tokens. Actual signed-in browser refresh, navigation, receipt-return, another-tab and idle-duration observations remain pending. Production and the private demonstration were not touched.

### 2026-12-01 — Payment lifecycle regression evidence

**PASS (simulated local QA regression, not additional Razorpay transactions):** the 23-group pricing/lifecycle suite passed on a disposable local test database. It verifies captured-only entitlement activation; manipulated-payment rejection; signed-event settlement logic; abandoned payment no-access; duplicate settlement idempotency; expiry fail-closed access; queued annual transition after a monthly term; cancellation-at-term-end behaviour; cross-school denial; the three combined packages; and the ₹85,000 Complete School annual-only package. Supporting curriculum/timetable and AI Classes RLS regression suites also passed.

This does not replace provider evidence for renewal, annual checkout, cancellation, refund, or provider-originated webhooks. No further Test Mode transaction was started without owner confirmation. The active QA subscription remains unchanged and the private demo remains payment-disabled.

### 2026-12-01 — Browser receipt confirmation and PDF acknowledgement

**PASS (owner-operated QA browser):** the active payment receipt shows the correct Classes 3–5 subscription, payment reference, ₹2,118.64 pre-GST amount, ₹381.36 GST, ₹2,500 total, 1 December 2026–1 January 2027 coverage, QA Test Mode disclaimer, and a separate unpaid-attempt display with no entitlement.

**IMPLEMENTED (isolated QA build):** receipt output now includes a branded Syllabus Synk/RBIL PDF payment acknowledgement. It is explicitly non-commercial in Test Mode and contains no invented GSTIN, registered address, SAC code or tax-invoice number. A commercial GST invoice remains blocked pending written RBIL/CA-approved legal and tax details; required inputs are documented in `docs/SYLLABUS_SYNK_COMMERCIAL_RECEIPT_GST_INVOICE_READINESS.md`. The QA server was restarted only after TypeScript, focused lint and QA-build success. Razorpay Dashboard delivery-log evidence, browser Print/Close/PDF click-through, and extended browser idle checks remain open. Production and the private demo remain unchanged.

### 2026-12-01 — Receipt-only print and standalone PDF correction

The owner correctly identified that the original **Print receipt** button invoked the browser’s full-page print operation. It has been replaced with an isolated A4 receipt document; navigation, pricing, abandoned-payment records, Teacher Planner and Ask Synk AI are excluded. **Download PDF** remains a separate action and now generates a one-page A4 acknowledgement containing Syllabus Synk/RASHI BHARTIYA INNOVATION LLP branding, website, authorised school name, package, billing cycle, captured payment status, payment reference/date, GST breakdown, total, and coverage dates.

The standalone-PDF test passed against the captured ₹2,500 QA fixture and verified exactly one A4 page. Because portable standard PDF fonts cannot encode the rupee glyph safely, the PDF writes `INR 2,500.00`; the browser receipt retains ₹ formatting. QA Test Mode/non-commercial wording remains prominent and no GSTIN, address, SAC or commercial invoice number was added. TypeScript, focused lint and a QA build passed before restarting only the port-3100 QA server; local and public QA auth URLs returned HTTP 200. Final browser click-through of Print, Close and Download remains pending. No production or private-demo change occurred.

### 2026-12-01 — Public QA receipt-build verification

**PASS (compiled/public asset):** a fresh guarded QA build at **01 December 2026 22:00:33 IST** produced `ai-education-premium-ke93G5Ms.js`. Its SHA-256 is identical locally and at the existing public QA tunnel, and the public asset contains **Download PDF**, **Print receipt** and **Close receipt**. It contains neither the old whole-page `window.print()` handler nor any service-worker registration was found in application source. The Cloudflare tunnel remains mapped only to `127.0.0.1:3100`; no hostname, payment, private demonstration, QA records, or production service was changed.

The receipt controls render only after the tenant-scoped **View payment receipt** request succeeds. The existing active Payment Lifecycle School administrator is authorised for that request and the three controls are not separately hidden by package, entitlement, or payment status. The active captured QA Test Mode ₹2,500 Classes 3–5 subscription and its 01 December 2026–01 January 2027 coverage were not changed. **NOT VERIFIED (browser interaction):** automated authenticated browser inspection is unavailable in this session because the computer-use safety layer could not reliably determine the current Windows browser URL; no attempt was made to bypass it. One owner-operated public-browser confirmation remains required.

After the fresh build, only the QA payment server was restarted so its server-side route manifest matched the new client build. It is now PID 9548 on port 3100; both local and public `/auth` returned HTTP 200. The existing Cloudflare hostname was retained.

### 2026-12-01 — Final public QA PDF acknowledgement acceptance

**PASS (owner-operated authenticated public QA browser and independent document inspection):** the existing captured Test Mode payment's **Download PDF** control produced a standalone, one-page A4 payment acknowledgement. The inspected PDF uses pdf-lib; shows Syllabus Synk and RASHI BHARTIYA INNOVATION LLP branding, the authorised school and subscription, captured payment reference/status, ₹2,118.64 before GST, ₹381.36 GST, `INR 2,500.00` total, and unambiguous 01 December 2026–01 January 2027 coverage. It carries the QA Test Mode/non-commercial disclaimer, contains no unrelated application page content, invented GST details, layout defect, or text overlap. This is a QA payment acknowledgement—not a commercial tax invoice. The active payment and entitlement were preserved unchanged.

### 2026-12-01 — Dependency-security baseline refreshed

**FAIL — production release blocker:** a fresh `npm audit --omit=dev --json` reports 19 production dependency advisories: 6 critical, 7 high, 1 moderate and 5 low. The affected chain includes direct TanStack Start, Vite, Zod and AI SDK dependencies plus transitive server-serialization packages. A dry-run audit remediation made no changes and produced no safely reviewable automatic update plan. Bulk audit fixing was deliberately not run against the payment QA tree. The existing isolated dependency-upgrade worktree must be brought to a clean audit result, then undergo full type, build, RLS, payment and browser regression before any merge. This supersedes the earlier “two high” characterization.

### 2026-12-02 — Isolated dependency-security remediation

**PASS (isolated upgrade worktree; not merged):** the dedicated dependency-upgrade worktree now uses TanStack Start 1.170.0, Vite 8.4.0 and Zod 4.6.7, with narrowly scoped patched overrides for transitive `browserslist` 4.29.6 and `js-yaml` 5.5.0. A fresh production-only audit reports **0 critical, 0 high and 0 moderate** findings; four low AI SDK/provider-utils findings remain. TypeScript, ESLint and a production build passed against this locked set. This candidate must still pass QA database/payment/authenticated-browser regression before merge. The active QA payment/demo tree, provider settings, payment fixture, private demo and production were not changed.

The isolated worktree intentionally has no `.env.qa`, QA certificate, or test-credential file. Its QA guard correctly refuses an injected environment without that local file, preventing accidental shared-environment use. No credential was copied or linked merely to satisfy a test; runtime QA regression for the candidate remains blocked until a deliberately approved isolated configuration mechanism exists.

### 2026-12-02 — Regression refresh and remaining acceptance evidence

**PASS (disposable local regression):** `scripts/test-pricing.mjs` passed all 23 groups, including exact GST-inclusive catalogue pricing, captured-only entitlement activation, payment tampering rejection, signed settlement, replay idempotency, expiry fail-closed, transition/cancellation behaviour and the annual-only ₹85,000 Complete School offer. `scripts/test-ai-classes-rls.mjs` again denied anonymous, cross-school, unassigned and retired Class 1–2 access; `scripts/test-ai-curriculum-foundations.mjs` confirmed draft Classes 3–12 scheduling, exact December–March treatment and every unscheduled period on short capacity. Full TypeScript, ESLint and the guarded QA build also passed.

**Still external/manual:** receipt **Print receipt** isolation and **Close receipt** interaction require the authenticated public browser; genuine Razorpay webhook delivery requires the Test Mode Dashboard delivery log; long-duration browser session restoration requires 5/15/30-minute observations; and the production schema/migration comparison requires the owner-run read-only exports. Live QA Teacher Planner generation is intentionally not invoked automatically because it may call the configured AI provider; code/RLS and paid entitlement paths are covered by the above tests. The curriculum source registry remains draft pending named academic validation. Production remains NO-GO.

### 2026-12-02 — Razorpay Test Mode webhook evidence review

**PASS (owner Dashboard configuration review):** the QA Cloudflare callback URL is correct, enabled, protected by its configured webhook secret, and has 33 enabled event types including `payment.captured`, `order.paid`, and `payment.failed`.

**PARTIAL (read-only historical evidence):** a certificate-verified, read-only QA database inspection found the captured payment record for the authorised reference at `2026-12-01T14:46:37.963361Z`. The QA schema has no webhook-audit relation or signature-validation/HTTP-response columns, and no local QA server/tunnel log contains that payment reference. Thus the record establishes captured settlement only; it cannot prove that Razorpay delivered a webhook, that the signature was validated, or the endpoint response status. This is correctly **not PASS** for genuine provider delivery. Existing disposable-local signed-event/idempotency tests remain PASS; a QA payment replay was not run because the owner explicitly prohibited replaying webhook events.

### 2026-12-02 — Security candidate integrated-regression evidence

**PASS (isolated candidate only; not merged or deployed):** the candidate based on `d9dfa641c0a5388b8a7fd195a2010c846026c37b` applies the reviewed TanStack/Vite/Zod remediation and has passed a fresh production-only `npm audit`: **0 critical, 0 high, 0 moderate, 4 low**. Its client build contains zero `node:fs` and `node:path` references, and source has zero remaining `inputValidator` references. Full typecheck, ESLint, production build, QA build, pricing/lifecycle regression (23 groups), AI Classes RLS, curriculum/scheduler regression, real-QA JWT RLS, session persistence, and paid-entitlement checks passed.

For the candidate-only QA checks, the isolated configuration files were temporarily linked from the authorised local QA configuration and removed immediately after testing; no credential was copied into the candidate worktree. The QA guard confirmed only project `fkkbsehmjemlgjiayxny`; the production project was not contacted. This replaces the prior stale statement that candidate runtime QA regression was blocked. Public-browser Print/Close, long-duration browser-session observations, live/mocked Teacher Planner generation, provider webhook-origin evidence, academic review, production metadata exports, and owner approval to merge remain unresolved. Production remains **NO-GO**.

### 2026-12-02 — QA-only durable webhook audit rehearsal

**PASS (isolated QA candidate; no provider transaction):** forward migration `20261202000100_razorpay_webhook_audit.sql` created an RLS-forced, payload-minimised webhook audit table in the authorised QA project. It stores only a SHA-256 payload digest, event/resource metadata, signature-validity result, processing status, HTTP result, error code and timestamps—never raw bodies, secrets, card/contact data, or payment payloads. A rebuilt isolated server on local port 3102 processed one controlled signed no-op event as `processed`/HTTP 200, deduplicated the repeated body, and recorded a controlled invalid-signature fixture as `invalid_signature`/HTTP 400. The captured-payment count remained one throughout.

The original full-rehearsal runner detected a checksum difference for historical migration `20260626000100_v2_phase1_foundation.sql`; it was not reconciled or overwritten. A Windows CRLF-only difference was corrected in the runner’s hash normalisation; the historical 20260626 mismatch remains a genuine migration-history compatibility finding for the owner-run production metadata comparison. The narrow audit helper intentionally applies only the new additive migration after strict QA-target/TLS/identity/checksum checks. No historic migration, active payment, private demo, provider settings, or production resource changed.

**PASS (post-audit regression):** the candidate then reran all 23 local payment/pricing lifecycle groups, AI Classes RLS, Classes 3–12 curriculum/scheduler, and standalone receipt-PDF checks. Real QA JWT regression again passed own-school admin access, bilateral cross-school denial, teacher administrative-write denial, direct superadmin school-data denial, anonymous denial, persisted-session recreation/refresh, and paid Classes 3–5-only entitlement after sign-out/sign-in. Temporary QA links were removed again. The audited candidate remains unmerged and uncommitted; production remains **NO-GO**.

**PASS (provider-free AI regression):** `scripts/test-ask-synkai.mjs` passed 16 provider/error/secret-redaction cases with no real API request or credential use. The Teacher Planner integration test passed disabled/malformed/enabled feature-flag behavior, fail-closed academic-approval handling, synthetic 1/2/3-period inputs, annual-schema constraints and semantic cache-context hooks. A brittle whitespace-sensitive test assertion was corrected locally; it was a test defect, not product behaviour. Live Anthropic generation and its browser flow remain intentionally **NOT EXECUTED** under the no-unapproved-cost boundary.

### 2026-12-02 — Accelerated initial-public-release assessment

**Security candidate:** controlled integration remains isolated, uncommitted and unmerged. It was reviewed against `d9dfa64`, rebuilt after the public-label correction, and again passed TypeScript, focused ESLint and production build. Its dependency audit remains **0 critical / 0 high / 0 moderate / 4 low**. The lows are in the AI SDK/provider-utils chain and concern uncontrolled resource consumption; they do not expose a browser credential or alter tenant/RLS/payment controls, but must remain monitored and bounded by existing server-side quotas/timeouts.

| Release scope | Decision | Exact scope / rationale |
| --- | --- | --- |
| A. Updated public homepage | **GO FOR SCOPED DEPLOYMENT APPROVAL** | Local `release/public-homepage/index.html` is a no-JavaScript, no-Supabase, no-Razorpay static landing candidate. It truthfully presents Classes 3–12, approved GST-inclusive packages, the ₹85,000 annual-only offer, draft disclaimer and enquiry flow. It can be served only at exact `/` while retaining the current upstream elsewhere. Requires owner approval, VPS backup, static browser smoke check and exact-root Nginx change; no database migration. |
| B. Restricted functional demonstration on original domain | **NO-GO** | The working restricted demonstration remains isolated QA/private-demo only. Moving it to the original domain would couple it to production authentication, schema and data. Production ledger compatibility, merge review and synthetic-data isolation are not complete. |
| C. Razorpay Live Mode commercial activation | **NO-GO** | Test Mode evidence and future audit logging are ready, but Live credentials/webhook, KYC, commercial invoice/CA decisions, reconciliation, refunds and production schema/application compatibility remain outstanding. |
| D. Full commercial production release | **NO-GO** | Production read-only export/compatibility review, academic approval, remaining browser gates, candidate merge review, deployment backup/cutover and owner approval are still mandatory. |

The original website and production database remain untouched. The static homepage artifact has no checkout, key, API call, account, test receipt or QA reference. Its rollback is restoration of the prior exact-root Nginx behavior only.

### 2026-12-01 — Security-migration revalidation

The separate security-migration worktree completed TypeScript and production-build validation after replacing the deprecated server-function API. It is deliberately not merged into the working QA/demo tree. Its production dependency audit still reports **7** advisories (2 high, 1 moderate, 4 low; 0 critical), so dependency security remains a production release blocker. Production schema compatibility is also still blocked only by the owner-run read-only metadata and migration-ledger exports. The curriculum is still explicitly draft pending academic/source approval. No production access or modification occurred.

### Resumed QA execution — 30 November 2026

**PASS:** final responsive checks now include a real 390×844 mobile browser inspection: the compact header, More menu, navigation links and fixed assistant placement are usable. A 1440×900 desktop inspection retains the full navigation and three-card dashboard. Existing real-JWT access/RLS checks were rerun successfully.

**PARTIAL:** the real QA registration form correctly requires a referral source. Supabase rejects non-routable test addresses and currently rate-limits a reserved-address registration attempt. This is an isolated QA Auth/email configuration or quota condition; no validation or email-control bypass was introduced. The existing synthetic no-membership, school-member and platform-superadmin fixtures continue to cover the corresponding authenticated access states.

**PARTIAL:** a controlled QA-only Razorpay Test Mode order for Classes 3–5 monthly reached Razorpay Checkout. The next screen requires a contact number, which is a third-party data transmission. No payment was completed and no live Razorpay resource was accessed. Production remains **NOT READY FOR DEPLOYMENT**.
