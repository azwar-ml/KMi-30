# Phase 01C operational closure

Verification date: 2026-12-02 (Asia/Karachi). Phase 00, 01A and 01B are historical references.

## Runtime and environment

| Area | Observation |
| --- | --- |
| 3000 | Final inspection: Next.js Node PID 6072, no KMI-30 path in its command. Left running. |
| 8000 | Final inspection: Python PID 20696, no KMI-30 or Uvicorn marker in its command. Left running. |
| 3100 / 8100 | Windows root `pnpm dev` launched the real Next and Nest apps. Final inspection: Next PID 21004 and Nest PID 28588, both tied to KMI-30. /login returned 200 and /health returned 200 CONNECTED. Use `./scripts/start-dev.ps1 -ApiPort 8100 -WebPort 3100` in PowerShell for an explicit start. |
| 5432 / 6379 | PostgreSQL 16.14 was confirmed on 5432 (final PID 8512). Redis was optional with no observed listener. |
| Environment | The launcher exports paired listener ports, exact CORS origin and public API URL. Nest reads process variables, then root dotenv, then API dotenv. Next uses its process environment plus app dotenv files. The launcher isolates Next output under ignored `build/local-dev`. |
| Toolchain | Node 24.13.0 and pnpm 10.11.0 used locally. Use patched Node 22 LTS for parity with CI and Docker. Next 14.2.35, React 18 and Prisma 5.22.0 remain the application stack. |

Stop the foreground launcher with Ctrl+C and answer Y if Windows prompts. Leave unrelated processes alone. In fixture or CI runs, use a disposable database, a test-only JWT secret, `NS_AFIA_IGNORE_ENV_FILES=true`, and `NS_AFIA_DISABLE_EXTERNAL_PROVIDERS=true`. The isolation mode also explicitly guards provider service entry points because skipping Nest dotenv does not guarantee subprocesses or Prisma will leave process variables unset. Staging and production should inject private values externally and configure their own origins and provider approvals.

## Administrator recovery and permissions

The local account was identified by a read-only query. README publishes the local login email and masked-prompt command at the owner's request. The owner approved the reset. Determination of whether the existing password record changed is recorded in the verification summary below. No SUPERADMIN was created. The account role, existing financial records and unrelated users are outside the reset operation.

| Role | Current permissions |
| --- | --- |
| Anonymous | Login, registration, public quote/news/macro reads and public readiness. Protected web routes redirect after session hydration. |
| USER | Signed-in terminal, company memo, Shariah review/summary and Gemini configuration. No admin navigation or protected admin API privileges. Direct admin route renders an access message. |
| ADMIN | USER access plus admin dashboard, latency logs, index sync, historical sync when explicitly approved, and Shariah audit. Live sync remains disabled. Scraper activity is restricted. |
| SUPERADMIN | ADMIN permissions plus scraper activity. The controlled HTTP suite verifies this role with a fixture JWT. An existing local SUPERADMIN is unnecessary for that test. |

Registration grants USER. The recovery script creates or resets ADMIN only for named loopback development databases. It never promotes a USER or provisions SUPERADMIN. Authorization trusts signed role claims until JWT expiry. Browser logout clears the local token and query cache. It cannot invalidate a copied bearer token. Immediate role revocation needs a future server-side session strategy.

## Database closure

Read-only Prisma diff detected zero drift. The owner approved a local backup and migration-history mark. A custom archive was created outside Git in the local user profile, and its catalog was checked for User and Price table data. No full restore was attempted. Prisma marked `20261202000000_baseline` applied and verified one successful history entry and all 300 existing price rows. The baseline SQL was also applied to an empty disposable cluster in this phase. No seed ran against the existing database. The default seed is reference-only. Replacing fixtures require a separate loopback fixture database.

The 300 existing price rows lack authoritative per-row provenance. The absence of exact legacy fixture signatures is insufficient to claim market authenticity. Historical writes remain disabled by default. Controlled tests verify fixture rejection, validation, append-only persistence, disabled live sync, and correct Shariah treatment of zero and missing evidence.

## Phase 01C web and API verification

Computer Use stopped when it could not reliably determine the active Chrome URL. There is no Phase 01C screenshot, authenticated browser interaction, responsive QA, console audit, or initiator trace. The historical [Phase 01B browser evidence](PHASE_01B_STABILIZATION.md#frontend-verification) is distinct from this phase. The fixture HTTP probe used the actual application and a separate PostgreSQL database.

| Web route | Current implementation and latest evidence |
| --- | --- |
| / | Protected terminal, public landing and marketing are absent. Route build evidence; browser interactions unverified. |
| /login | Existing sign-in form. Fixture HTTP verified correct and invalid credentials. |
| /register | Existing registration form. Actual fixture HTTP created a USER and rejected duplicate email. |
| /dashboard | Protected alternate dashboard. Company result and stored prices verified via API. DCF and value score are illustrative. |
| /markets | Protected company list and search. Fixture search, details and two history rows verified via API. |
| /news | Protected news and macro. Fixture HTTP returned explicit 503 for both. |
| /shariah | Protected screening view. Authenticated fixture summary and audit succeeded. |
| /ai-committee | Protected symbol/memo view. Fixture memo returned 200 with a demo label. |
| /health | Protected page. Actual fixture health returned CONNECTED. |
| /faq | Protected static content. Route build evidence only. |
| /admin | Protected role-gated control panel. Admin and USER endpoint authorization confirmed. UI interactions unverified. |

## Administration features

| Control | Status | Evidence |
| --- | --- | --- |
| Admin page and pulse | Partial | Build and API readiness verified. Authenticated browser rendering pending. |
| Sync Live Prices | Verified unavailable | Disabled UI control. Real fixture ADMIN API returned 503. |
| Sync Historical | Verified guard; provider unverified | Action surfaces error feedback. Real fixture ADMIN API returned 503 when disabled. |
| Sync KMI-30 Index | Unverified upstream | Action remains wired. PSX ZIP fetch was excluded after enabling provider isolation. |
| Audit Shariah | API verified | Actual fixture ADMIN audit returned 201. UI interaction unverified. |
| View Logs and latency section | API verified | Real fixture requests returned anonymous 401, USER 403 and ADMIN 200. The UI distinguishes errors and empty state. Browser interaction unverified. |
| Scraper tab section | Verified role boundary | ADMIN receives 403 and UI suppresses its scraper request. Existing tests verify SUPERADMIN gets 200. |
| Additional admin pages, filters or account forms | Not implemented | The current admin area is the single /admin page. |

## CI and dependency workflow

The workspace now carries a pnpm v9-format lockfile generated by pnpm 10.11.0 from the existing version ranges. A frozen Windows install completed in a separate scratch workspace. Existing installed dependencies and legacy npm lockfiles were preserved. GitHub workflow tests Prisma, types, lint, Jest and both builds on Node 22 with synthetic configuration and no hosted database. Dockerfiles follow the same frozen lock. Docker image builds and hosted CI remain unverified.

A preliminary isolation run did reach NewsAPI and attempted Gemini. A follow-up using the explicit guard returned 503 for news and macro and the labeled demo memo, without a repeat provider call. Legacy video has no current source requester. The requested asset’s historical 404 and Node DEP0190, DEP0060 and Browserslist warnings remain documented with no warning suppression.

## System Design V2 handoff

Retain the Next/Nest/Prisma architecture, JWT endpoints and backend roles, finance regression tests, deterministic screening safeguards, controlled launcher and CI. Extend API schemas, row-level price provenance, source licensing, financial-lineage controls, generated memo constraints, immediate session revocation and monitoring after an approved design. The current design map and [Phase 01B endpoint coverage](PHASE_01B_STABILIZATION.md#api-verification) identify existing modules and APIs. Prisma has 19 models spanning users/subscriptions, companies and index membership, prices, fundamentals and DCF, compliance, memos, alerts, logs and ML placeholders. Python, workers, shared packages and institutional features remain scaffolds. Production deployment, resilience, Redis, licensed providers and full browser behavior require separate verification. This handoff supports planning and owner review only.

## Verification summary

- Read-only account verification still showed the original administrator row and no new bcrypt cost-10 credential. Owner authorization was granted, but successful masked password entry and sign-in were not observed. The current password is not documented.
- `corepack pnpm install --frozen-lockfile` passed in the isolated workspace (exit 0). Prisma generation and validation, both type checks, both linters, both builds and Jest passed locally. The final suite passed **47 tests**, including new CORS denial and provider-isolation regression cases. CI YAML and documentation links parsed successfully. Hosted GitHub CI was not run.
- `corepack pnpm dev` started the normal application pair. Standalone `npm --prefix apps/api run start:dev` and `npm --prefix apps/web run dev` passed separately on 8201/3201 against disposable PostgreSQL. The disposable combined pair used 8200/3200 and was stopped after verification.
- Actual fixture API verified both roles, valid and invalid login, registration and duplicate rejection, CORS, price history, explicit data unavailability, demo memo and a persisted screening audit. No existing financial rows were changed.
- Readiness: engineering work supports System Design V2 planning. Full operational closure awaits the owner?s password entry and confirmation plus authenticated browser coverage. Row-level provenance and production session revocation remain future design work.

## Files changed

- `package.json`, `scripts/start-dev.ps1`: Windows root launcher, matching port environment and isolated web output.
- `pnpm-lock.yaml`, `.github/workflows/verify.yml`, `infrastructure/docker/api.Dockerfile`, `infrastructure/docker/web.Dockerfile`: reproducible install and verification.
- `apps/api/src/main.ts`, `apps/api/src/app.module.ts`, `apps/api/src/config/external-providers.ts`: stricter CORS and isolated configuration.
- `apps/api/src/modules/market/data-engine.service.ts`, `data-sources.service.ts`, and `intelligence.service.ts` in the same directory: prevent provider execution in an isolated run.
- `apps/api/tests/http-contract.spec.js`, `apps/api/tests/market-safeguards.spec.js`: 47-case test baseline.
- `apps/web/src/app/(admin)/admin/page.tsx`: disabled live action, role-aware logs and clear operation feedback.
- `apps/web/src/app/layout.tsx`, `apps/web/src/components/layout/sidebar.tsx`, `apps/web/src/context/AuthContext.tsx`, `apps/web/src/lib/api.ts`, `apps/web/src/lib/query-provider.tsx`: sign-out, session/cache isolation and safer mutation retries.
- `README.md`, `docs/CHANGELOG.md`, `docs/development/LOCAL_DEVELOPMENT.md`, `REPOSITORY_MAP.md`, `DEVELOPMENT_LOG.md`, `KNOWN_ISSUES.md`, `TROUBLESHOOTING.md`, and this report: current operating guidance and verification history.
