# Security, cost and scalability assessment

> Audit and planning only • 21 October 2026 • Rashi Bhartiya Innovation LLP (RBIL)
> Source baseline: `e8c7037ce2010a2a80fcfd4bb3bf26510d5d9942`, local `main`.
> Application, production data, billing, live curriculum and existing Skills are unchanged. Proposals below require approval.

## Evidence and limits

Repository inspection shows authenticated server functions, organization membership checks, RLS migrations, atomic Premium quota claims and private-storage signing logic. Safe mocked tests passed. This does not establish actual production RLS state, backup health, bucket settings, PM2 configuration, incident response or national-scale reliability. No student records, API secrets or production database were inspected or changed.

## Security priorities

| Risk | Existing control / gap | Proposed control and verification |
|---|---|---|
| Cross-school access | RLS and membership checks; privileged clients in server paths | Explicit active organization plus resource ownership; two-tenant negative tests for every API/job/file |
| Child/student data sent to AI | No complete outbound minimization and consent workflow established | Default synthetic/de-identified teaching context; approved processor terms and purpose; block unnecessary personal fields |
| Provider secrets/errors | Public Ask sanitized; other paths may aggregate raw errors | Server-only key access, safe categories/messages, redacted logs; scan responses/bundles and failure paths |
| Public assistant abuse | No complete application-level public rate policy verified | Request/body/token bounds, per-session/IP controls with proportionate retention, global budget and circuit breaker |
| Prompt injection | School/source text can enter prompts | Curated source registry, untrusted-data delimiters, no permission changes from content, tool allowlists |
| Unapproved publication | Prompt language is not approval | Hash-bound review, audience separation, rights check and immutable publication events |
| Files and signed URLs | School-prefixed keys and expiring links; live bucket policy unknown | Verify private bucket/CORS/IAM; MIME/size/malware controls where appropriate; no public learner uploads |
| Billing/quota regression | Premium SQL tests and atomic claims | Recheck entitlement at execution, idempotent settlement/jobs, fail closed; preserve prices and trials |
| Misleading analytics | Placeholder/heuristic V2 metrics | Replace with measured events or hide; definitions and cohort suppression; no automated high-stakes student decisions |
| Retention/backups | Documentation exists, runtime not verified | Owner-approved retention, encryption, restore rehearsal and deletion/export workflow |

The official [PIB student-data statement, 12 December 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2202901) discusses parental consent, security duties, limited educational-institution exceptions and phased implementation. Do not assume an exception for a school automatically covers its SaaS/AI vendors or that every provision has the same commencement date. A qualified adviser must check applicable final notifications, roles, lawful basis and transition dates. This report is not a legal compliance certification.

Maintain a data inventory: account contacts; school configuration; curriculum; generated teaching material; assessment/submission data; payment references; operational logs. For each set record purpose, owner, access, processor, retention, deletion/export mechanism and backup handling. No real keys/prompts should appear in logs. Use request ID, provider/model, category, token counts, latency and safe status only. Restrict support-queue text because users may enter personal data.

## Cost assumptions, not price changes

All estimates below are illustrative planning scenarios, excluding taxes and negotiated terms. A conversion of **₹85 per USD is an assumed budgeting rate**, not a live exchange quote. Existing customer prices, trials and entitlement rules remain unchanged.

The inspected default uses Claude Sonnet 4.5. The [provider pricing page](https://platform.claude.com/docs/en/about-claude/pricing), accessed 21 October 2026, lists a baseline $3 per million input tokens and $15 per million output tokens for that model. Model availability/lifecycle and actual production override must be checked before future use. Estimates exclude cache discounts, tools, storage, extra continuations and unusually long contexts; measure these rather than assuming them free.

Formula: `cost = input_tokens/1,000,000 × input_rate + output_tokens/1,000,000 × output_rate + applicable tool/service charges`.

| Example workload | Assumed usage | Estimated model cost |
|---|---|---:|
| One lesson | 12,000 input + 4,000 output | $0.096 ≈ ₹8.16 |
| 200 lessons/school/month | Same per-lesson assumption | $19.20 ≈ ₹1,632 |
| 500 short assistant turns/month | 3,000 input + 600 output each | $9.00 ≈ ₹765 |
| Combined monthly usage + 20% contingency | 200 lessons + 500 turns | $33.84 ≈ ₹2,876/school |
| 12 annual plans, one-time | 15,000 input + 8,000 output each | $1.98 ≈ ₹168 |
| Supplementary corpus first draft | 12 classes × 6 chapter bundles × 2 languages; 20,000 input + 12,000 output per student/guide bundle | $34.56 ≈ ₹2,938 |
| Same corpus, two full generation passes | 144 bundles × $0.24 × 2 | $69.12 ≈ ₹5,875 |

These corpus numbers cover the six-unit planning scenario only, not finished books or a production estimate. If authors split units into twelve chapters, model and review volume roughly doubles under the same assumptions. Existing Skill/context sizes may exceed these inputs; long outputs may need multiple bounded calls. Real token telemetry and editorial rejection rates must calibrate budgets. Shared approved content should be generated once and reused under its license rather than regenerated for every school.

Human editorial work will likely exceed token cost. At **3–6 review/editing hours per class-unit-language bundle**, 144 bundles require 432–864 hours. At an assumed ₹800–₹1,500/hour, this is **₹3.46–₹12.96 lakh**. This allowance includes academic/language editing assumptions, but not extensive original illustrations, full accessibility remediation, legal licensing, classroom trials or project management. Review effort must be measured during the pilot; do not treat these rates as vendor quotes.

Infrastructure budgeting allowances (not current vendor prices): incremental hosting/DB/storage/monitoring **₹5,000–₹20,000/month for a small pilot deployment**, subject to existing-plan headroom and availability requirements. Storage model: 24 final student/teacher files × 2 languages × 20 MB ≈ 0.96 GB per retained edition; five editions ≈ 4.8 GB before source/assets/backups. 100 schools downloading a 40 MB pack once uses about 4 GB transfer. Obtain actual S3/DB/VPS and egress quotes before purchasing. Student media portfolios can dominate storage and should have separate caps/retention.

School onboarding allowance: 4–8 staff hours × assumed ₹500–₹1,000/hour = **₹2,000–₹8,000 per school**, excluding travel/hardware. Include timetable setup, teacher orientation, one supervised lesson and support follow-up. A print-only option still incurs printing/distribution costs.

At 100 schools under the monthly usage scenario, model spend alone is approximately $3,384/₹2.88 lakh monthly. This is a scenario, not a forecast or proof existing subscription prices cover it. Owner must compare measured usage and margins before expanding access. No subscription changes are proposed for automatic execution.

## Cost controls and scalability

Reuse atomic generation claims; add per-school/day and global token/spend ceilings, concurrency limits, bounded retry, maximum output, idempotent billing and transparent exhaustion messages. Cache only compatible approved revisions and tenant-safe drafts. Separate human-approved reusable content from conversational generation. Never silently switch to OpenAI after an Anthropic failure.

Pilot with 1–3 schools, then 10, then 100 only after gates pass. Load-test synthetic workloads at expected peak concurrency; monitor p50/p95 latency, queue age, timeout rate, quota reconciliation, DB contention, egress and backup restore duration. Proposed initial targets: cached reading p95 under 1 second on the agreed network profile; async generation status remains responsive; zero cross-tenant failures. Final SLOs require measured infrastructure and owner approval. Mobile/low-bandwidth field tests cannot be replaced by a fast desktop benchmark.

## Remaining requirements and decisions

Production billing sufficiency, provider limits, current model availability and infrastructure settings remain unverified in this audit. There is no new evidence establishing an Anthropic billing blocker; model-cost projections do not establish account credit balance. Owner must approve budget caps, data-handling/legal review, retention, recovery objectives and initial scale. Do not purchase credits, change plans, run destructive migrations or deploy based on this planning report alone.
