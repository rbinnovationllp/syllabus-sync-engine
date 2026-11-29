# Syllabus Synk Local Supabase Setup

**Status:** Preparation only — installation is not approved.

## Compatibility assessment — 28 November 2026

| Check | Finding | Status |
| --- | --- | --- |
| Windows | Windows 10 Pro, build 19045, 64-bit | PASS — matches Docker Desktop's supported Windows 10 22H2 build requirement. |
| Processor | Intel Core i5-6200U, 2 cores / 4 logical processors | PARTIAL — suitable only for light, one-project-at-a-time testing. |
| Memory | 7.89 GiB total; about 1.29 GiB free | FAIL for comfortable concurrent Docker, Supabase, app and browser testing. Docker's minimum is 8 GB total. |
| Disk | C: 237.83 GiB total, 24.07 GiB free | PARTIAL — retain 15–20 GiB free for images, volumes and build cache. |
| Virtualisation | Hypervisor detected; firmware virtualisation and VM monitor extensions reported false | BLOCKED — confirm/enable Intel VT-x in BIOS/UEFI before WSL 2/Docker. |
| WSL | `wsl.exe` exists; no Linux distribution installed | BLOCKED. |
| Docker/Supabase/PostgreSQL clients | Docker Desktop, Compose, Supabase CLI and `psql` absent | BLOCKED. |
| Current privileges | Not elevated administrator | EXPECTED — enabling WSL/virtualisation requires administrator approval. |

## Decision

This computer is **not currently suitable for comfortable simultaneous Docker Desktop, local Supabase, Syllabus Synk and browser testing**. It can become suitable for light testing after BIOS virtualisation, WSL 2/Ubuntu and Docker Desktop are installed, memory-heavy applications are closed, and disk headroom is retained.

A separate free Supabase cloud test project is the fallback if local virtualisation is impractical. It must have test-only credentials and fictional data; it must never be linked to production. No paid service is required.

## Revised infrastructure decision — Supabase Cloud QA

The owner has declined WSL 2, Ubuntu and Docker Desktop installation. Use a separate **free** Supabase Cloud QA project instead, proposed name `Syllabus-Synk-QA`.

Current official Free-plan limits are: two active free projects across organizations, 500 MB database per project, shared 500 MB RAM, 50,000 MAUs, 5 GB egress, 1 GB storage and unlimited API requests. Auth, the PostgREST-backed Data API, PostgreSQL/RLS and SQL migrations are supported. Free projects can pause after approximately seven days of low activity; data/settings remain restorable for one year, but a paused project cannot run tests until resumed. See [Supabase pricing](https://supabase.com/pricing), [billing/free-project allowance](https://supabase.com/docs/guides/platform/billing-on-supabase), [project pausing](https://supabase.com/docs/guides/platform/free-project-pausing), [REST API](https://supabase.com/docs/guides/api) and [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

The existing account's active-project count cannot be read without dashboard access, so availability is **BLOCKED pending owner dashboard confirmation**. This QA workload should fit the free plan if the migration rehearsal stays below 500 MB and uses only fictional data. No paid plan or cloud project has been created.

### Cloud-QA isolation safeguards

- Create a separate project reference and use only its generated QA URL, publishable key, service-role key and database credentials.
- Store QA settings only in a new Git-ignored `.env.qa` file; reject production project reference/URL/key values in test bootstrap scripts.
- Use fictional users, schools, subscriptions and historical Class 1–2 rows. Disable real SMTP, payment, webhooks and notifications; use mocked AI/payment endpoints.
- Do not run `supabase link` against production. When a QA project is approved, link only from a dedicated QA terminal/profile after asserting the expected project reference.
- Add an explicit `QA_SUPABASE_PROJECT_REF` allow-list assertion before migrations, seed scripts, browser tests or destructive test cleanup.

The repository now includes `.env.qa.example` and `scripts/assert-qa-supabase-target.mjs`. The guard requires QA reference `fkkbsehmjemlgjiayxny`, rejects production reference `cpldkanbxcyzcedzvaoa`, requires QA mode plus mocked AI/payment and disabled email, and verifies all required credentials are present without printing their values.

Use `npm run build:qa` followed by `npm run start:qa` for the isolated application. These commands validate the fixed QA project reference before starting and load only `.env.qa`; the production `npm run build` and `npm run start` behaviour is unchanged.

For cloud-QA migrations, use `npm run qa:migrations:plan` then `npm run qa:migrations:apply`. The runner refuses every target except the fixed QA Session pooler, requires `sslmode=require` plus `.qa-supabase-root.crt`, excludes the proposal-only governance migration, and records checksums for repeatability.

## Docker Desktop eligibility and cost

Docker Desktop is free for small businesses with fewer than 250 employees **and** less than US$10 million annual revenue, as well as personal, education and non-commercial open-source use. RBIL eligibility cannot be inferred from the repository; the owner must confirm those thresholds. See [Docker Windows requirements](https://docs.docker.com/desktop/setup/install/windows-install/) and [Docker Personal eligibility](https://www.docker.com/products/personal/).

## Installation plan — do not execute until approved

1. In an Administrator PowerShell window, run `wsl --install -d Ubuntu`. A restart is normally required. Complete the Ubuntu first-launch account setup, then verify with `wsl --version` and `wsl --list --verbose`. If virtualisation is unavailable, enable Intel VT-x in BIOS/UEFI first. Follow [Microsoft's WSL guide](https://learn.microsoft.com/windows/wsl/install).
2. Download Docker Desktop only from [Docker's official Windows installer page](https://docs.docker.com/desktop/setup/install/windows-install/). Use the WSL 2 backend and per-user installation unless RBIL IT policy requires all-users installation. Do not enable Kubernetes.
3. Verify `docker version` and `docker compose version` after Docker Desktop starts.
4. Install the CLI using [official Supabase CLI instructions](https://supabase.com/docs/guides/local-development/cli/getting-started). Never run `supabase link` or provide production keys.
5. Only after all checks pass, run `supabase start` from `C:\Users\HP\Syllabus-Synk`.

## Isolation rules

- Never use production Supabase URLs/keys, payment keys, Anthropic keys or real customer data.
- Keep a test-only, Git-ignored local environment file. Do not overwrite existing environment files.
- Do not configure real SMTP, webhooks, payments or notifications.
- Use fictional schools, users, subscriptions and historical Class 1–2 records only.
- Give each RBIL application unique compose project names, ports, volumes and credentials.
