# Syllabus Synk 2.0 — Existing system audit

> Audit and planning only • 21 October 2026 • Rashi Bhartiya Innovation LLP (RBIL)
> Source baseline: `e8c7037ce2010a2a80fcfd4bb3bf26510d5d9942`, local `main`.
> Application, production data, billing, live curriculum and existing Skills are unchanged. Proposals below require approval.

## Scope and evidence standard

Repository: `C:\Users\HP\Syllabus-Synk`; remote `https://github.com/rbinnovationllp/syllabus-sync-engine.git`. This is a repository-wide inventory and targeted implementation, schema, prompt and test audit, not a line-by-line security certification. “Implemented” means code exists and was inspected, not that every production configuration is verified. “Partial” identifies an incomplete requested workflow. “Not evidenced” means no complete implementation was established in the inspected paths. The inventory appendix records tracked paths to make the scope reproducible.

The VPS's running commit, applied migrations, backups, PM2 working directory and Nginx upstream remain unverified: prior SSH access was denied. Earlier production Ask Synk verification returned a Claude response, but that is not proof of deployment parity across modules. No production database or student records were accessed in this audit.

## Architecture and reusable capabilities

The project uses React 19, TypeScript, TanStack Start/Router, Vite, React Query, Tailwind and Radix. Server functions validate inputs with Zod. Supabase provides authentication, PostgreSQL and row-level security; some server functions use a privileged client after application authorization. S3 supports school files. Razorpay/Stripe and subscription catalogs already exist. This is not a Next.js application: production builds are `dist/server` and `dist/client`, not `.next`.

| Capability | Status | Evidence and practical limitation |
|---|---|---|
| Academic onboarding and calendars | Implemented | `src/lib/capacity-engine.ts`, country/subject/holiday catalogs; deterministic exclusions and buffer calculations. Reuse this engine. |
| Annual and subject planning | Implemented, integration partial | `ai-generation.functions.ts`: annual calendar, subject curriculum, recalculation, artifact retrieval and usage. Different AI path from Premium. |
| Curriculum mapping | Partial | `curriculum-mapping.functions.ts`, migration `20260717000100_curriculum_mapping_framework.sql`: source references, mapping runs, chapter mappings, review statuses and teacher confirmation. Not a complete verified 2026–27 CT&AI catalog. |
| Versions and restore | Implemented | `curriculum-versions.functions.ts`: annual/subject snapshots, list/get and admin restore. Reuse; these snapshots do not themselves establish approved publication editions. |
| Premium AI education | Implemented, requested workflow partial | `ai-education-premium.functions.ts` and generation service support grades 1–12, annual plans, lessons, entitlements, quotas, caching and persistence. Missing explicit board/track/chapter/revision identifiers. |
| Local Claude teaching Skill | Implemented | `server-skills/skills/ai-teaching-planner/`: grade-band references, structured outputs, Indian context, responsible AI and calendar integration guidance. Actual caller supplies less structured curriculum context than the Skill anticipates. |
| Public Ask Synk | Implemented | `ai-help.functions.ts` → `ask-synkai-provider.server.ts`; Anthropic, sanitized provider errors and bounded retries. Public guidance is separate from authenticated teaching support. |
| Authenticated teaching support | Implemented, duplicated | `teaching-assistant.functions.ts`: teaching support types, saved material, allocations and context. Still has OpenAI-compatible generation paths and local scaffolds. |
| V2 copilot/content/assessment | Partial | `v2.functions.ts`: generated drafts and local fallbacks; another OpenAI path. Review wording is not an enforced publication approval. |
| Academic progress and governance | Implemented, extension needed | `academic-execution.functions.ts`, progress logs and assignment ownership. Use these for planned/completed lesson monitoring. |
| Student intelligence and digital twin | Partial / placeholder | `v2.phase2.functions.ts`: some real counts and heuristic summaries; homework cohort uses a fixed 18. Do not market as measured student mastery or validated prediction. |
| Training | Partial | Roadmap/support generation exists. Verified course completion, moderated practice teaching and an RBIL certificate lifecycle were not established. |
| Portfolios and team projects | Not evidenced end to end | Assignments are a foundation; a complete competency-linked student portfolio, moderation, consent and exhibition workflow needs design. |
| CRM and administration | Implemented | Existing company/school CRM, accounts, leads, partner, admin and governance routes. Preserve roles and organization boundaries. |
| Subscriptions and payments | Implemented | Premium catalog, signed settlement/replay protections, class entitlements and trial controls; other feature-gating mechanisms also exist. No new commercial policy authorized. |
| Exports and storage | Partial for publishing | PDF/DOCX dependencies and export workflows, S3 school storage. Not a reviewed, versioned, accessible student-book/teacher-guide publishing pipeline. |
| Multilingual and offline | Partial | Language request fields and Skill guidance exist; reviewed translations and app-wide localization were not established. Print exports help, but offline application synchronization is not evidenced. |
| Accessibility | Unverified | Component library alone does not prove keyboard, screen-reader, contrast, Hindi font or PDF accessibility. |

## AI flow and duplication

1. **Public Ask:** local price/storage answers or approved knowledge lookup, then provider service. `PROJECT_STATUS.md` fallback content requires an explicit public-content approval boundary. The provider uses only server-side `ANTHROPIC_API_KEY`, optional remote Skill configuration, bounded continuation/retry, and safe error categories. A complete public abuse-control/PII-redaction policy was not established from this path.
2. **Premium:** authenticated organization and class entitlement → grade-band local Skill → request/context hash → cache → atomic generation claim/quota → Claude → Zod validation → persisted plan/job. The annual schema fixes two periods/week; a free-text calendar is not a deterministic capacity contract. Lessons select modules from the latest matching annual plan. The prompt's “approved” description does not prove a reviewer approved that plan.
3. **Teacher/V2:** separate OpenAI-compatible calls and scaffold fallbacks remain. Changing the public assistant did not migrate all AI features.
4. **General structured generators:** `ai-policy.server.ts` uses a Lovable gateway and Gemini policy. Escalation defaults deserve review; raw provider error aggregation can leak internal detail outside the hardened public path.

Consolidate shared authorization, safe error categories, quotas, provenance and telemetry behind an internal adapter. Keep the public and teacher experiences distinct. Do not replace existing plans or switch every provider without a staged compatibility review.

## Data and deployment risks

- Built-in mapping examples include older subject chapter references; they are not proof of the current board edition. Add verified source/year identities before describing material as board-aligned.
- `20260908000100_retire_discontinued_ai_module.sql` drops legacy AI Future Force tables and school fields. Whether production applied it is unknown. Never replay, reverse or rename those records blindly. A new supplementary track needs a documented compatibility decision and backups.
- `plan-entitlements.ts` selects a first organization membership in one path. Multi-school users need explicit, validated organization context. Existing entitlements must remain authoritative.
- RLS exists, but privileged server-client calls require both membership and resource authorization. Inspect every new query, storage key and worker job accordingly.
- `hostinger-server.mjs` loads missing environment values, imports `dist/server/server.js`, serves client assets, and defaults to port 3000. Hashed assets receive long immutable caching; other static files have shorter caching. Actual proxy/CDN/browser caching was not audited here.
- Both npm and Bun lockfiles exist. npm is used by the inspected workflow; select and document one authoritative lockfile before changing dependencies. No CI workflow or general package test script was established.

## Verification performed

Safe local tests were inspected before execution and use mocked providers/in-memory data:

| Command | Result | What it establishes |
|---|---|---|
| `node scripts/test-pricing.mjs` | PASS: 20 groups | Premium prices/tax/settlement/entitlement cases, local Skill hashes, schema cases and isolated SQL/RLS/quota/concurrency checks. No production DB or paid AI call. |
| `node scripts/test-ask-synkai.mjs` | PASS: 16 cases | Mocked Anthropic success/error/retry/continuation and safe response behavior. |
| Git baseline/status inspection | Clean before reports | Baseline commit above; documentation is the only planned diff. |

`src/lib/__tests__/ai-education-premium.test.ts` imports a removed default-package symbol and needs reconciliation. Bun was unavailable; do not count that suite as passed. A prior build result is not a new full regression run. Browser workflow, accessibility, production load and real multi-tenant integration testing remain open.

## Priority findings and ownership

| Priority | Finding | Proposed resolution | Owner gate |
|---|---|---|---|
| P0 before publishing | Official source applicability and rights unresolved | Source registry, chapter mapping and editorial sign-off | Curriculum lead + owner |
| P0 before student data | Consent, retention and external AI data arrangements incomplete | Data inventory, processor terms, consent/rights process | Owner + qualified adviser |
| P1 | Generated plans not enforced as approved | Immutable draft/review/publish states and version pinning | Product/editorial |
| P1 | Provider and error handling fragmented | Shared server adapter and sanitization contract | Engineering |
| P1 | Calendar represented as free text in Premium | Validated capacity snapshot and deterministic schedule | Engineering + academic lead |
| P1 | Placeholder intelligence | Remove misleading presentation or replace with measured events | Product |
| P2 | Publishing, localization, portfolio gaps | Build after the one-chapter pilot passes | Owner scope/budget |

Codex can implement approved schema/API/UI changes, tests, migration checks and publishing tooling. Codex cannot substitute for curriculum approval, legal advice, translation review, licensing decisions, or verification of inaccessible production infrastructure.

## Unresolved assumptions and decisions

Confirm pilot schools, curriculum reviewers, supported first board/year, use of legacy AI Future Force naming, content rights, production access arrangements and a cost ceiling. No claim of national board compliance, full accessibility, market leadership or production readiness follows from this audit. See the phased plan for specific approval decisions.

## Tracked implementation inventory

Paths below are inventory evidence, not a claim that every line was independently verified. Secret/environment file contents were not included.

### Routes (48 tracked paths)

```text
src/routes/README.md
src/routes/__root.tsx
src/routes/_authenticated/academic-execution.tsx
src/routes/_authenticated/account.ai-cost.tsx
src/routes/_authenticated/account.usage.tsx
src/routes/_authenticated/admin.tsx
src/routes/_authenticated/ai-education-premium.tsx
src/routes/_authenticated/assignments.tsx
src/routes/_authenticated/audit-trail.tsx
src/routes/_authenticated/company-crm.tsx
src/routes/_authenticated/crm.accounts.$id.tsx
src/routes/_authenticated/crm.tsx
src/routes/_authenticated/curriculum-mapping.tsx
src/routes/_authenticated/curriculum.$yearId.propose.tsx
src/routes/_authenticated/curriculum.$yearId.reschedule.tsx
src/routes/_authenticated/curriculum.proposals.tsx
src/routes/_authenticated/dashboard.tsx
src/routes/_authenticated/notifications.tsx
src/routes/_authenticated/onboarding.tsx
src/routes/_authenticated/partner.tsx
src/routes/_authenticated/pricing.tsx
src/routes/_authenticated/results.$yearId.tsx
src/routes/_authenticated/route.tsx
src/routes/_authenticated/school-crm.tsx
src/routes/_authenticated/school-governance.tsx
src/routes/_authenticated/school-storage.tsx
src/routes/_authenticated/school.profile.tsx
src/routes/_authenticated/seats.tsx
src/routes/_authenticated/super-admin.health.tsx
src/routes/_authenticated/tester-access.tsx
src/routes/_authenticated/v2.assessments.tsx
src/routes/_authenticated/v2.content-studio.tsx
src/routes/_authenticated/v2.copilot.tsx
src/routes/_authenticated/v2.digital-twin.tsx
src/routes/_authenticated/v2.parent-hub.tsx
src/routes/_authenticated/v2.principal.tsx
src/routes/_authenticated/v2.student-intelligence.tsx
src/routes/_authenticated/v2.teacher-intelligence.tsx
src/routes/ai-leadership-suite.tsx
src/routes/api/public/cron/health-check.ts
src/routes/api/public/cron/notifications-tick.ts
src/routes/api/public/payments/webhook.ts
src/routes/api/public/razorpay/webhook.ts
src/routes/auth.tsx
src/routes/index.tsx
src/routes/partners.tsx
src/routes/reset-password.tsx
src/routes/terms.tsx
```

### Server/library modules (73 tracked paths)

```text
src/lib/__tests__/ai-education-premium.test.ts
src/lib/__tests__/org-errors.test.ts
src/lib/academic-execution.functions.ts
src/lib/acquisition.functions.ts
src/lib/acquisition.ts
src/lib/admin.functions.ts
src/lib/ai-education-premium-generation.server.ts
src/lib/ai-education-premium-payment.server.ts
src/lib/ai-education-premium.functions.ts
src/lib/ai-education-premium.ts
src/lib/ai-gateway.server.ts
src/lib/ai-generation.functions.ts
src/lib/ai-help.functions.ts
src/lib/ai-policy.server.ts
src/lib/ai-policy.ts
src/lib/ai-settings.functions.ts
src/lib/ai-teaching-planner-skill.server.ts
src/lib/ai-usage.functions.ts
src/lib/anthropic-teaching-planner.server.ts
src/lib/api/example.functions.ts
src/lib/ask-synkai-knowledge.functions.ts
src/lib/ask-synkai-provider.server.ts
src/lib/assignments.functions.ts
src/lib/aws-storage.server.ts
src/lib/billing-receipts.server.ts
src/lib/capacity-engine.ts
src/lib/company-crm.functions.ts
src/lib/config.server.ts
src/lib/crm.functions.ts
src/lib/curriculum-mapping.functions.ts
src/lib/curriculum-versions.functions.ts
src/lib/default-holidays.ts
src/lib/disruptions.functions.ts
src/lib/enforcement.functions.ts
src/lib/error-capture.ts
src/lib/error-page.ts
src/lib/exports.functions.ts
src/lib/governance.functions.ts
src/lib/health.functions.ts
src/lib/lovable-error-reporting.ts
src/lib/notifications.functions.ts
src/lib/onboarding-schema.ts
src/lib/onboarding.functions.ts
src/lib/org-errors.ts
src/lib/partner.functions.ts
src/lib/payments.functions.ts
src/lib/pilot-benefits.functions.ts
src/lib/plan-entitlements.ts
src/lib/plans.ts
src/lib/proposal.functions.ts
src/lib/razorpay.functions.ts
src/lib/razorpay.webhook.server.ts
src/lib/referral-webhook.server.ts
src/lib/referral.functions.ts
src/lib/referral.ts
src/lib/regional-benchmarks.ts
src/lib/school-crm.functions.ts
src/lib/school-profile.functions.ts
src/lib/school-storage.functions.ts
src/lib/seats.functions.ts
src/lib/site-analytics.functions.ts
src/lib/storage-allocation.server.ts
src/lib/stripe.server.ts
src/lib/stripe.ts
src/lib/subject-catalog.ts
src/lib/subscription-gate.ts
src/lib/teaching-assistant.functions.ts
src/lib/tester-access.functions.ts
src/lib/upi.ts
src/lib/usage.functions.ts
src/lib/utils.ts
src/lib/v2.functions.ts
src/lib/v2.phase2.functions.ts
```

### Database migrations (75 tracked paths)

```text
supabase/migrations/20260614112206_77d443ef-bd4f-4432-a81a-c9dbbdd9b801.sql
supabase/migrations/20260614112237_cac4c90d-cb47-4a99-bfc5-90b8a6253eff.sql
supabase/migrations/20260614131844_c86984e1-1440-4d7e-a201-bee94a9bf045.sql
supabase/migrations/20260614131915_9969584f-b0ea-4f28-b835-b97d659e5dc4.sql
supabase/migrations/20260614133129_4db93a24-2ea0-422b-b0c2-54974f444016.sql
supabase/migrations/20260614133159_a4ad4fa7-24a5-44c7-b8c2-ea34b3200535.sql
supabase/migrations/20260614150827_8d727da6-456e-4847-a5ba-87486dded371.sql
supabase/migrations/20260614155149_e519d013-db72-4d95-aa7f-a0031e187c79.sql
supabase/migrations/20260614155222_0b1e8845-89e7-4229-8efa-2314b5b0b151.sql
supabase/migrations/20260614163519_099d2759-7a99-45fc-83e3-d3597017d110.sql
supabase/migrations/20260614173104_2405486c-29af-417e-bcd9-ed3bde1bed40.sql
supabase/migrations/20260614174216_677c2999-9e8a-425d-8881-f5952249b3ce.sql
supabase/migrations/20260614174245_22f18832-7197-4690-9ae9-11595db80461.sql
supabase/migrations/20260614175349_e3fc4034-d560-44ac-9bc8-4742c4bf5be7.sql
supabase/migrations/20260614175416_2f77f543-c85c-41aa-b597-cc5f9f10c63f.sql
supabase/migrations/20260615105421_f541e856-fa89-41f0-9d37-83d14f48e7ac.sql
supabase/migrations/20260615105843_9259c535-74ce-42ee-a492-a0dfc5304d9b.sql
supabase/migrations/20260615111139_724fc33c-a038-4c1e-beac-2a6557854dd9.sql
supabase/migrations/20260615121413_84f46626-7ed2-48fe-b8e4-6d399b91e68f.sql
supabase/migrations/20260618011029_4fbee5b9-85b6-4629-862e-921a5c63f013.sql
supabase/migrations/20260618011100_5ab14d24-184e-4178-8504-a7168a9622fd.sql
supabase/migrations/20260618011811_fafa5085-1c74-428f-a5d7-07b9da0e6c1e.sql
supabase/migrations/20260618012218_0cbf3a2b-ae9a-48be-b6f1-42624b33bd38.sql
supabase/migrations/20260618012809_1ef9205b-ca35-4905-bb51-22583cd8a6eb.sql
supabase/migrations/20260618015019_91fedf0a-2ad0-41c2-9b8a-78232ede700f.sql
supabase/migrations/20260618021427_5dedbe92-f346-4b89-9c6d-160ca7abf170.sql
supabase/migrations/20260618021508_82ab2acc-fd32-48a7-879f-9346fd19a6b2.sql
supabase/migrations/20260618022416_c9ca89a5-eaab-4e81-8b44-a203de69e552.sql
supabase/migrations/20260618023540_5d186792-6229-4b29-b41b-2fb7f840de9e.sql
supabase/migrations/20260618024007_2a1ee7be-b290-4865-8953-0526d2897445.sql
supabase/migrations/20260618041333_c437a3aa-3923-4d7c-bc98-a97468651876.sql
supabase/migrations/20260618050716_810d89c5-0649-408b-ac9f-c69b43df7569.sql
supabase/migrations/20260618120401_55ff9234-95ad-446e-92bb-0cc16def471e.sql
supabase/migrations/20260626000100_v2_phase1_foundation.sql
supabase/migrations/20260626000200_v2_phase2_foundation.sql
supabase/migrations/20260626000300_crm_expansion.sql
supabase/migrations/20260626000400_plan_entitlement_helpers.sql
supabase/migrations/20260626000500_razorpay_subscriptions.sql
supabase/migrations/20260627000100_site_visitor_analytics.sql
supabase/migrations/20260701000100_aws_s3_school_storage.sql
supabase/migrations/20260702000100_governance_audit_compliance.sql
supabase/migrations/20260702000200_tester_access_management.sql
supabase/migrations/20260702000300_lead_fraud_screening.sql
supabase/migrations/20260703000100_acquisition_source_tracking.sql
supabase/migrations/20260703000300_subscription_prices_plus_gst_policy.sql
supabase/migrations/20260703000400_academic_execution_governance.sql
supabase/migrations/20260703000500_razorpay_pending_halted_access.sql
supabase/migrations/20260710000100_ai_future_force.sql
supabase/migrations/20260710000200_ai_future_force_enterprise_continuity.sql
supabase/migrations/20260710000300_ai_future_force_optional_scheduling.sql
supabase/migrations/20260712000200_site_visitor_analytics_permissions.sql
supabase/migrations/20260712000300_master_super_admin_bootstrap.sql
supabase/migrations/20260715000100_daily_syllabus_exception_reporting.sql
supabase/migrations/20260715000200_additional_storage_pricing_policy.sql
supabase/migrations/20260715000300_storage_management_and_archive_controls.sql
supabase/migrations/20260715000400_ask_synkai_knowledge_and_privacy_framework.sql
supabase/migrations/20260715000600_automatic_storage_allocation.sql
supabase/migrations/20260715000700_razorpay_primary_gateway_defaults.sql
supabase/migrations/20260716000100_pilot_refund_credit_workflow.sql
supabase/migrations/20260716000200_ai_teaching_assistant_credits.sql
supabase/migrations/20260717000100_curriculum_mapping_framework.sql
supabase/migrations/20260905000100_ai_education_premium.sql
supabase/migrations/20260906000100_ai_education_premium_group_pricing.sql
supabase/migrations/20260906000200_ai_education_premium_teaching_plans.sql
supabase/migrations/20260906000300_ai_education_premium_billing_security.sql
supabase/migrations/20260906000400_gst_inclusive_catalog.sql
supabase/migrations/20260907000100_ai_education_premium_usd_catalog.sql
supabase/migrations/20260907000200_remove_discontinued_plus_plans.sql
supabase/migrations/20260907000400_enable_premium_usd_quotes.sql
supabase/migrations/20260907000500_clear_stale_premium_order_locks.sql
supabase/migrations/20260907000600_atomic_premium_checkout_locks.sql
supabase/migrations/20260908000100_retire_discontinued_ai_module.sql
supabase/migrations/20260908000200_ai_education_premium_trials.sql
supabase/migrations/20261001000100_atomic_school_storage_reservations.sql
supabase/migrations/20261014110000_company_partner_demo_referrals.sql
```

### Teaching Skill (10 tracked paths)

```text
server-skills/.claude-plugin/plugin.json
server-skills/skills/ai-teaching-planner/SKILL.md
server-skills/skills/ai-teaching-planner/references/classes-1-2.md
server-skills/skills/ai-teaching-planner/references/classes-11-12.md
server-skills/skills/ai-teaching-planner/references/classes-3-5.md
server-skills/skills/ai-teaching-planner/references/classes-6-8.md
server-skills/skills/ai-teaching-planner/references/classes-9-10.md
server-skills/skills/ai-teaching-planner/references/output-template.md
server-skills/skills/ai-teaching-planner/references/syllabus-synk-integration.md
server-skills/skills/ai-teaching-planner/references/tool-and-responsible-ai-guidance.md
```

### Verification scripts (5 tracked paths)

```text
scripts/preview-premium.mjs
scripts/test-ask-synkai.mjs
scripts/test-pricing.mjs
scripts/test-storage-staging-checklist.mjs
scripts/typecheck-scoped.mjs
```
