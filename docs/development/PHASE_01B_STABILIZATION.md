# Phase 01B stabilization

Verification date: 2026-12-02, Asia/Karachi. The Phase 00 and Phase 01A snapshots describe earlier behavior.

## Repair ledger

| ID | Repair and files | Evidence | Disposition |
| --- | --- | --- | --- |
| F01 | `data-engine.service.ts`, `stocks.service.ts`, `stocks.controller.ts`, environment templates, Compose and `seed-with-data.ts`. Live sync returns 503. Historical sync requires explicit provider approval and an HTTPS endpoint, validates the entire provider batch, and uses insert-only writes with batch provenance. Fixture replacement requires a separate named local fixture database. Ticker displays stored trade dates. | Historical validation, fixture marker, duplicate timestamp, no-op and storage regression tests. Live read-only aggregate found 300 prices, 0 invalid OHLCV, 0 exact matches to ten legacy fixture signatures, and 0 legacy live logs. | Contained. Existing price lineage and external provider contract remain unverified. Batch logs record candidate dates and inserted count. Row-level source lineage needs a reviewed migration. |
| F02 | `shariah.service.ts`, market summary controller, dashboard and status UI. Preserve inclusive thresholds (33%, 5%, 25%) and the existing penalty scheme. Zero is valid evidence. Missing/invalid inputs yield zero rating and an evidence reason. Legacy missing ratios are excluded from summary passes. | Controlled boundary, negative, null, undefined, zero and legacy regressions. | Resolved for current methodology. Independent methodology and source evidence review remains open. |
| F03 | `apps/api/package.json`, `main.ts`, `apps/web/package.json`, launcher. Nest CLI previously selected stale `dist/src/main.js`, which read Next’s PORT. The scripts select current `dist/main.js`. Preflight rejects collisions and both dev apps bind loopback. | Default startup stopped at busy 8000. Combined custom startup succeeded on 8100/3100; Ctrl+C stopped the verification children. | Resolved for custom launch. Live default ports remain occupied by existing processes. |
| F04 | Axios/session context, auth DTO/service and role guards. One timed browser transport, server-side DTO validation, parsed HTTP errors and expired-session clearing. Explicit JWT secret and auth-before-role order. | Browser showed Invalid credentials from a synthetic login. Real API CORS preflight returned 204. HTTP integration exercised controlled registration, duplicate email, hashes, login, expired/malformed tokens and roles. | Resolved in controlled flows. Existing-account sign-in and browser logout remain unverified. |
| F05 | Prisma baseline and separate admin tooling. Default seed is reference-only. Existing database is excluded from migration and credential writes. | Prisma generation/validation passed. Live catalog diff detected no difference and no migration history. Baseline applied to empty PostgreSQL 16 with no drift. Separate disposable admin create, duplicate refusal and bcrypt reset passed. | Baseline/recovery tools validated. Live baseline marking and credential reset await approval. |
| F06 | No hero video reference in current components or public files. | Direct legacy URL 404 reproduced. Current login screen rendered, and web source has no requester. Historical requester/build were not determined. | Documented. An old browser request may require initiator capture before any asset work. |
| F07 | Root layout exports dedicated viewport. Uses existing system font stacks instead of build-time font downloads. | Production build and HTTP route checks succeeded without viewport warning. | Resolved. |
| F08 | Node 24 trace points DEP0190 to Nest CLI StartAction shell-mode child launch and DEP0060 to concurrently’s spawn-command. Browser data warning reproduced. | Both production builds work on installed Node 24. Deployment images target Node 22. | Partial. Keep patched Node 22 LTS for deployment parity. No dependency or Browserslist data changes made. |
| F09 | Correct chart options, typed list operations and nullable contracts, admin mutation, motion props, summary endpoint and web lints. | Strict type checks, application builds, lints, summary authorization HTTP test and summary service regression. | Resolved for current checks. Full authenticated browser coverage remains open. |

## Process ownership

Initial 3000 owners were Node PIDs 12476 and 18400. A later observation showed PIDs 15216 and 18400. Port 8000 was Python PID 4896. Images were node.exe and python.exe. CIM initially denied access. An authorized read-only retry classified PID 15216 as Next.js with the KMI-30 path in its command line, PID 18400 as Next.js without that path, and PID 4896 as Python without a KMI-30 or Uvicorn command marker. Do not infer that the other processes are disposable. No existing process was stopped. Redis had no observed listener on 6379. The API health check reported CONNECTED on the existing local PostgreSQL 16.14 instance.

## Frontend verification

Unauthenticated HTTP checks on the repaired dev server returned HTML and 200 for all route shells. Protected shells enforce their client route guard after rendering. The browser verified login, registration and the admin sign-in redirect. Missing video checked directly by HTTP, not inferred from a page render.

| Route | HTTP | Browser / relevant dependency |
| --- | --- | --- |
| / | 200 | Protected terminal shell. KMI-30, company details and memos. |
| /login | 200 | Chrome rendered. Synthetic invalid login showed Invalid credentials. |
| /register | 200 | Chrome rendered form. Registration was exercised in isolated HTTP tests. |
| /dashboard | 200 | Protected. Stock detail, illustration and screening badge. |
| /markets | 200 | Protected. Paginated company data. |
| /news | 200 | Protected. News provider unverified. Macro returns unavailable. |
| /shariah | 200 | Protected. Summary and review list. Service and contract covered with fixtures. |
| /ai-committee | 200 | Protected. Symbol and memo flow. No Gemini provider contact. |
| /health | 200 | Protected page. API health read checked against local DB. |
| /faq | 200 | Protected static content. |
| /admin | 200 | Chrome redirected anonymous browser to login. Authenticated UI actions unverified. |
| /video/hero-reel.mp4 | 404 | Legacy URL absent. Current source has no direct reference. |

No dedicated company or settings route exists. Authenticated interactions across all pages, browser console audit, and provider-backed workflows remain open.

## API verification

Live calls were read-only except the browser’s synthetic invalid login, which performed a lookup. Controlled HTTP tests used an ephemeral loopback server with real Nest routing, JWT/role guards and bcrypt, mocked data services and no paid network traffic. Mocked provider successes below verify dispatch and authorization rather than upstream execution.

| Route | Tested response or boundary |
| --- | --- |
| GET / | Live and controlled 200 |
| GET /health | Live 200, DB connected. Controlled disconnected and Gemini-not-checked payload verified. |
| GET /health/gemini-ping | Live anonymous 401. Controlled USER 200. |
| POST /auth/register | Controlled 201, duplicate 409, role injection 400. |
| POST /auth/login | Controlled 200/401. Live browser synthetic invalid credentials rejected. |
| OPTIONS /auth/login | Live 204 with exact permitted web origin and JSON preflight. |
| GET /stocks/kmi-30 | Live 200 and controlled 200. |
| GET /stocks/all/paginated | Live 200 and controlled 200. |
| GET /stocks/:symbol | Controlled fixture 200. |
| GET /stocks/:symbol/memo | Controlled anonymous 401 and USER 200 with mocked service. |
| POST /stocks/sync/live | Controlled ADMIN 503 and USER 403. Route uses real disabled service method. |
| POST /stocks/sync/historical | Controlled ADMIN 201 with mocked service. Separate service tests verify append/validation and default-disabled 503 behavior. |
| POST /stocks/sync/psx-header | Controlled ADMIN 201 with mocked service. |
| POST /stocks/audit/shariah | Controlled ADMIN 201 with mocked service. Formula and summary verified separately. |
| GET /stocks/market/news | Controlled mock 200. Real provider left uncalled. |
| GET /stocks/market/macro | Live 503. Controlled mock 200 verifies dispatch. |
| GET /stocks/shariah/summary | Live anonymous 401, controlled USER 200. |
| GET /stocks/shariah/non-compliant | Controlled USER 200. |
| GET /stocks/admin/logs/scraper | Controlled ADMIN 403 and SUPERADMIN 200. |
| GET /stocks/admin/logs/latency | Controlled USER 403 and ADMIN 200. Malformed/expired JWT 401. |

## Scope and readiness

The existing database was read-only for this phase. No existing record, password or migration history changed, and no destructive seed ran. Do not enable historical ingestion before approving a licensed provider and checking its payload and market-date convention. Existing records lack reliable row-level provenance and cannot be certified genuine by an exact-signature scan. No broadening of scraper-log permissions was needed. Core engineering checks support System Design V2 planning. Live credential recovery, live migration baseline marking and external financial integration remain separate operational gates.

## Files changed

- **Ingestion, evidence and market endpoints** — [apps/api/src/modules/market/data-engine.service.ts](../../apps/api/src/modules/market/data-engine.service.ts), [apps/api/src/modules/market/data-sources.service.ts](../../apps/api/src/modules/market/data-sources.service.ts), [apps/api/src/modules/market/intelligence.service.ts](../../apps/api/src/modules/market/intelligence.service.ts), [apps/api/src/modules/market/shariah.service.ts](../../apps/api/src/modules/market/shariah.service.ts), [apps/api/src/modules/market/stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts), [apps/api/src/modules/market/stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts)
- **Authentication, startup and readiness** — [apps/api/package.json](../../apps/api/package.json), [apps/api/src/main.ts](../../apps/api/src/main.ts), [apps/api/src/modules/auth/auth.controller.ts](../../apps/api/src/modules/auth/auth.controller.ts), [apps/api/src/modules/auth/auth.module.ts](../../apps/api/src/modules/auth/auth.module.ts), [apps/api/src/modules/auth/auth.service.ts](../../apps/api/src/modules/auth/auth.service.ts), [apps/api/src/modules/auth/jwt.strategy.ts](../../apps/api/src/modules/auth/jwt.strategy.ts), [apps/api/src/modules/health/health.module.ts](../../apps/api/src/modules/health/health.module.ts), [apps/api/src/modules/health/health.service.ts](../../apps/api/src/modules/health/health.service.ts), [scripts/start-dev.ps1](../../scripts/start-dev.ps1)
- **Database baseline, reference data, fixture target and opt-in ingestion** — [database/prisma/migrations/20261202000000_baseline/migration.sql](../../database/prisma/migrations/20261202000000_baseline/migration.sql), [database/prisma/migrations/migration_lock.toml](../../database/prisma/migrations/migration_lock.toml), [database/seeds/seed.ts](../../database/seeds/seed.ts), [database/seeds/seed-with-data.ts](../../database/seeds/seed-with-data.ts), [.env.example](../../.env.example), [apps/api/.env.example](../../apps/api/.env.example), [docker-compose.yml](../../docker-compose.yml), [scripts/dev-admin.ps1](../../scripts/dev-admin.ps1), [scripts/dev-admin.cjs](../../scripts/dev-admin.cjs)
- **Web startup, layout, auth, and typed contracts** — [apps/web/next.config.js](../../apps/web/next.config.js), [apps/web/package.json](../../apps/web/package.json), [apps/web/src/app/layout.tsx](../../apps/web/src/app/layout.tsx), [apps/web/src/app/page.tsx](../../apps/web/src/app/page.tsx), [apps/web/src/app/(admin)/layout.tsx](../../apps/web/src/app/%28admin%29/layout.tsx), [apps/web/src/app/(admin)/admin/page.tsx](../../apps/web/src/app/%28admin%29/admin/page.tsx), [apps/web/src/context/AuthContext.tsx](../../apps/web/src/context/AuthContext.tsx), [apps/web/src/hooks/useApi.ts](../../apps/web/src/hooks/useApi.ts), [apps/web/src/hooks/useListOptimization.ts](../../apps/web/src/hooks/useListOptimization.ts), [apps/web/src/lib/api.ts](../../apps/web/src/lib/api.ts), [apps/web/src/types/api.ts](../../apps/web/src/types/api.ts)
- **Route rendering, review status and financial display** — [apps/web/src/app/(terminal)/ai-committee/page.tsx](../../apps/web/src/app/%28terminal%29/ai-committee/page.tsx), [apps/web/src/app/(terminal)/dashboard/page.tsx](../../apps/web/src/app/%28terminal%29/dashboard/page.tsx), [apps/web/src/app/(terminal)/faq/page.tsx](../../apps/web/src/app/%28terminal%29/faq/page.tsx), [apps/web/src/app/(terminal)/health/page.tsx](../../apps/web/src/app/%28terminal%29/health/page.tsx), [apps/web/src/app/(terminal)/markets/page.tsx](../../apps/web/src/app/%28terminal%29/markets/page.tsx), [apps/web/src/app/(terminal)/news/page.tsx](../../apps/web/src/app/%28terminal%29/news/page.tsx), [apps/web/src/app/(terminal)/shariah/page.tsx](../../apps/web/src/app/%28terminal%29/shariah/page.tsx), [apps/web/src/components/admin/pulse-widget.tsx](../../apps/web/src/components/admin/pulse-widget.tsx), [apps/web/src/components/analysis/dcf-slider-lab.tsx](../../apps/web/src/components/analysis/dcf-slider-lab.tsx), [apps/web/src/components/analysis/macro-risk-matrix.tsx](../../apps/web/src/components/analysis/macro-risk-matrix.tsx), [apps/web/src/components/charts/CandlestickChart.tsx](../../apps/web/src/components/charts/CandlestickChart.tsx), [apps/web/src/components/market/stock-data-table.tsx](../../apps/web/src/components/market/stock-data-table.tsx), [apps/web/src/components/market/top-ticker.tsx](../../apps/web/src/components/market/top-ticker.tsx), [apps/web/src/components/memo/intelligence-memo.tsx](../../apps/web/src/components/memo/intelligence-memo.tsx), [apps/web/src/components/ui/shariah-badge.tsx](../../apps/web/src/components/ui/shariah-badge.tsx)
- **Automated verification and lint setup** — [apps/api/.eslintrc.cjs](../../apps/api/.eslintrc.cjs), [apps/api/jest.config.cjs](../../apps/api/jest.config.cjs), [apps/api/tests/http-contract.spec.js](../../apps/api/tests/http-contract.spec.js), [apps/api/tests/market-safeguards.spec.js](../../apps/api/tests/market-safeguards.spec.js), [apps/web/.eslintrc.json](../../apps/web/.eslintrc.json)
- **Updated operational guidance and verification records** — [README.md](../../README.md), [AGENTS.md](../../AGENTS.md), [docs/CHANGELOG.md](../CHANGELOG.md), [docs/api/API_REFERENCE.md](../api/API_REFERENCE.md), [docs/development/DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md), [docs/development/KNOWN_ISSUES.md](KNOWN_ISSUES.md), [docs/development/LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md), [docs/development/PHASE_01B_STABILIZATION.md](PHASE_01B_STABILIZATION.md), [docs/development/REPOSITORY_MAP.md](REPOSITORY_MAP.md), [docs/development/TROUBLESHOOTING.md](TROUBLESHOOTING.md)
