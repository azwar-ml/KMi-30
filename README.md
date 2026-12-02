# NS-AFIA · Neuro-Symbolic Autonomous Financial Intelligence Agent

NS-AFIA (repository KMI-30) is a Level 1 research prototype for Pakistan Stock Exchange equities, intended for individual investors, analysts and, eventually, institutional research teams. The target is a commercial, autonomous neuro-symbolic financial intelligence platform for decision support. Real-money order execution is outside the intended workflow. The [product blueprint](docs/product/NS-AFIA_MASTER_PRODUCT_BLUEPRINT.md) and [target architecture](docs/architecture/NS-AFIA-Master-Architecture.md) describe the roadmap.

[Phase 02A website and auth](docs/development/PHASE_02A_WEBSITE_AND_AUTH.md) covers public routes, verified signup, onboarding, and provider configuration. Existing database activation remains subject to approval.
## Current capabilities and target

| Capability | Status and evidence |
| --- | --- |
| KMI-30, company lists and quote details | Implemented but runtime-unverified. Nest reads company and price records. The terminal selects a company inline. |
| Historical prices and market sync | Partial. Historical OHLCV and index ZIP paths exist. Live sync is disabled. Historical ingest is disabled until a verified provider is approved, then inserts validated batches without overwriting stored rows. |
| Financial analysis and Shariah | Partial. Client DCF uses illustrative inputs. Screening applies deterministic ratios, but incomplete or invalid evidence cannot produce a pass. |
| News and macro | Optional news adapter. Verified macro data is unavailable and the API reports 503. |
| Gemini research memos | Implemented but provider-unverified. Server-side generation and fallback exist. Health reports provider configuration without claiming live availability. |
| Accounts and admin | Implemented login, registration and JWT role guards, with partial admin UI. A local ADMIN row was verified read-only. Account login and privileged workflows were unverified. |
| Web terminal | Partial. Routes and API components exist. Strict type check and production build pass. The Shariah summary route requires JWT. |
| Python, ingestion and workers | Scaffolds. No installed Python financial runtime or registered autonomous jobs were established. |
| Commercial platform | Planned: licensed ingestion, fundamentals and valuation, quantitative and neural forecasts, symbolic rules and graphs, news/macro intelligence, agents and controlled learning, backtests, portfolio/risk, marketing and terminal, tenancy, billing, admin, security and observability. |

## Architecture and repository

```mermaid
flowchart LR
  Browser --> Next["Next.js web"]
  Next --> Nest["NestJS REST API"]
  Nest --> Auth["Auth and JWT role guards"]
  Nest --> Market["Stocks, Shariah and memos"]
  Auth --> Prisma
  Market --> Prisma --> PG[(PostgreSQL)]
  Market --> Cache["Redis or memory"]
  Market -. "request or admin trigger" .-> Providers["PSX ZIP, history, NewsAPI, IMF, Gemini"]
  Market -. "future integration" .-> Scaffolds["Python intelligence, ingestion, worker scaffolds"]
```
Browser calls use the [web API client](apps/web/src/lib/api.ts) or [auth context](apps/web/src/context/AuthContext.tsx). Nest routes through controllers and services. Ingestion is manually triggered and memo generation is on demand. Scheduler configuration exists, with no active background job found.
```text
apps/
  web/                       Next App Router, components, hooks, styles and API client
    public/, tests/          Public media assets and web test directory
  api/                       Nest auth, health, market modules and Prisma/cache integrations
    tests/                   Placeholder. Other domain modules have scaffold directories
services/                    intelligence/src/*, ingestion/ and workers/ scaffolds
packages/                    ui, types, contracts and config package shells
database/                    prisma/schema.prisma, migration placeholders, seeds/
scripts/                     start-dev.ps1 and generate-prisma.cjs
infrastructure/              Dockerfiles, deployment and monitoring placeholders
docs/                        product, architecture, API, development, audit and decisions
.github/workflows/, tests/   Placeholders
data/, logs/, artifacts/     Local storage placeholders. No repository dataset or trained model found
node_modules/                Local dependencies (also installed per app)
apps/api/dist/, apps/web/.next/  Generated API and web outputs
```
Use the [exact repository map](docs/development/REPOSITORY_MAP.md), the [web root layout](apps/web/src/app/layout.tsx), [Nest bootstrap](apps/api/src/main.ts), [module wiring](apps/api/src/app.module.ts), and [canonical schema](database/prisma/schema.prisma).

## Stack and prerequisites

| Area | Verified or declared version and role |
| --- | --- |
| Runtime and tools | Root requires Node >=22. Local Node 24.13.0, npm 11.6.2, Git 2.52.0 and Windows PowerShell 5.1 were observed. Node 24 passes API type checking here, with full runtime compatibility unverified. Use a patched Node 22 LTS for parity with both Dockerfiles. [Node releases](https://nodejs.org/en/about/previous-releases) · [Prisma 5 requirements](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v5) |
| Web | Installed Next 14.2.35 and React 18.3.1. Tailwind 3.4.19, Framer Motion 10.18.0, Lucide 0.377.0, lightweight-charts 4.2.3 and TanStack Query 5.100.10 support the terminal. |
| API and data | Installed Nest 10.4.22, Nest CLI 10.4.9, Prisma 5.22.0, bcrypt 6.0.0 and TypeScript 5.9.3 in both apps, with JavaScript tooling. PostgreSQL 16.14 verified locally, Compose targets PostgreSQL 16 and optional Redis 7. Gemini 1.5 Flash is the model named in the adapter, with availability unverified. |
| Tooling | Configured pnpm 10.11.0, Turbo ^2.5 in the manifest, npm wrappers, Jest 29.7.0 and ESLint 8.57.1. Local ignored npm lockfiles and a legacy lock exist. A root pnpm lockfile and verification workflow are checked in. |
| Optional | Docker with Compose v2 for containers. Python >=3.11 and uv for the scaffold (uv 0.13.10 observed). Python web framework/runtime and container builds were unverified. |

## Windows quick start

```powershell
git clone https://github.com/azwar-ml/KMi-30.git
Set-Location KMi-30
pnpm install --frozen-lockfile
if (!(Test-Path .env)) { Copy-Item .env.example .env }
if (!(Test-Path apps/web/.env)) { Copy-Item apps/web/.env.example apps/web/.env }
pnpm run prisma:generate
.\scripts\start-dev.ps1
```
Set a private JWT secret and the connection for an isolated running PostgreSQL database before startup. Initialize a fresh disposable schema separately as described below. Use pnpm for dependency installation and invoke existing scripts with pnpm. Those scripts and the PowerShell launcher internally call npm, which ships with Node. The current monorepo changes are local to this working tree, so a clone needs the corresponding revision once published.

## Environment and ports

Nest process values override the root dotenv, which overrides `apps/api/.env`. Next reads its process environment, then applicable app-specific `.env.<mode>.local`, `.env.local` (except tests), `.env.<mode>` and `.env` files. Web `.env.local` was absent. Root, API and web `.env` files were present. Python has a template only. Compose injects its own container values. Start and build the web app with the intended public API URL.
| Variable | Consumer, default and sensitivity |
| --- | --- |
| `API_PORT`, `PORT`, `WEB_PORT` | Nest port 8000, Next process port 3000, launcher/Compose web-host port 3000. Optional and public. Nest ignores generic PORT in current source. |
| `WEB_URL`, `NEXT_PUBLIC_API_URL` | Optional public CORS origin and browser API base. Defaults are `http://localhost:3000` and `http://localhost:8000`. Never put secrets in public variables. |
| `DATABASE_URL`, `JWT_SECRET` | Prisma connection required, and private JWT signing secret required for safe use. Use a disposable loopback database and a generated secret. Set an explicit secret for every environment. |
| `REDIS_URL`, `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD` | Optional cache. Unset URL selects memory. Host/port defaults localhost/6379 on the Redis branch. Treat URL and password as private. |
| `GEMINI_API_KEY`, `NEWS_API_KEY` | Optional private API keys. Omit for isolated work. Demo memos are labeled. News reports unavailability. `GEMINI_MODEL` is template-only while the model URL is hardcoded. |
| `ENABLE_VERIFIED_HISTORICAL_INGESTION`, `PSXDATA_API_URL`, `PSX_API_URL` | Historical writes require explicit true approval and a verified HTTPS base URL; live ingestion remains disabled. The default bridge address is localhost:8000/api/prices and can collide with the Nest listener. The verified macro feed is unavailable. Use approved endpoints and keep embedded credentials private. |
| `NODE_ENV`, `API_URL`, `JWT_EXPIRATION`, `LOG_LEVEL`, `ENABLE_*` | Framework mode is active. Other listed template controls have no effective current consumer in the inspected paths. JWT signing sets 24h in code. |
| `POSTGRES_PASSWORD`, `COMPOSE_DATABASE_URL`, `COMPOSE_REDIS_URL` | Compose database secret and private database connection (host `db`) are required by Compose interpolation. Redis connection is optional. |
See [.env.example](.env.example), [API template](apps/api/.env.example), [web template](apps/web/.env.example), [Nest loading](apps/api/src/app.module.ts), and [Compose](docker-compose.yml).

## Commands and local routes

Run from the root unless the table says otherwise. In Windows PowerShell use `npm.cmd` for npm commands if execution policy blocks the npm PowerShell shim.
| Task | Exact command and expected result |
| --- | --- |
| Start or stop both | `.\scripts\start-dev.ps1` starts labeled apps. `.\scripts\start-dev.ps1 -ApiPort 8100 -WebPort 3100` sets matching CORS and browser URL. Press Ctrl+C in that terminal and confirm the batch prompt if shown. |
| Start independently | `pnpm run dev:backend` starts Nest watch mode with a database. `pnpm run dev:frontend` starts Next. For overrides set API_PORT and WEB_URL for Nest, PORT and NEXT_PUBLIC_API_URL for Next before startup. |
| Build and serve | `pnpm run build:backend` writes API dist. `pnpm run start:backend` serves that output. `pnpm run build:frontend` writes .next if compilation succeeds, then `npm.cmd --prefix apps/web start` serves it. |
| Types and lint | `pnpm --dir apps/api run type-check` and `pnpm --dir apps/web run type-check` emit no files. API passed and web both passed. `pnpm --dir apps/api run lint` passed. `pnpm --dir apps/web run lint` passed. |
| Tests | `pnpm --dir apps/api test --runInBand --no-cache` runs Jest (45 passed in Phase 01B). `pnpm --dir apps/api run test:watch` watches tests. No web/E2E suite was identified. Validate financial inputs with isolated fixtures and API/auth against a disposable schema. |
| Database tools | `pnpm run prisma:generate` generates a client without applying schema. `pnpm run prisma:studio` opens a DB editor, so use only an approved disposable target for edits. Migration and seed change the DB. |
| Compose and logs | After setting Compose variables, `docker compose up -d db` starts PostgreSQL and `docker compose up -d redis` starts optional Redis. `docker compose up --build` builds the stack and needs an initialized schema. `docker compose logs --tail 50 backend` inspects API logs. Local logs appear in the launcher. |
| Python | `uv --no-cache lock --offline --check --project services/intelligence` checks metadata. The scaffold has no service start command. |
| Smoke checks | `Test-NetConnection localhost -Port 8000`, `Invoke-RestMethod http://localhost:8000/`; use `/health` for database reachability and Gemini configuration. Open `http://localhost:3000/login`. |
Open **Portfolio** on the homepage to sign in with an existing account. `/portfolio` sends users to `/dashboard` and administrators to `/admin` according to the role returned by the API. The public portfolio preview uses illustrative data. The protected research terminal is at `/terminal`. See the Phase 02A report for the route inventory.

Windows `pnpm dev` and the PowerShell launcher prefer API 8100/web 3100. Existing listeners occupied 8000 and 3000. Redis had no observed listener.

## Database and admin access

- For a new disposable schema, review the target and apply the checked-in baseline with `pnpm --dir apps/api exec prisma migrate deploy --schema ../../database/prisma/schema.prisma` after exporting the disposable DATABASE_URL, then generate the client. This writes schema and migration history and can prompt for a reset on drift. Stop at any unexpected reset prompt. Production deployment needs a reviewed baseline and migration procedure. The existing local database was backed up and its baseline was marked applied in Phase 01C.
- [Default seed](database/seeds/seed.ts) runs via `pnpm run prisma:seed`. It upserts company/index reference fixtures only. This is optional and independent of schema setup and administrator provisioning.
- [Replacing fixture seed](database/seeds/seed-with-data.ts) has no root shortcut. It deletes Price, CompanyFundamental, ShariaCompliance, KMI30Index and Company records then recreates fixtures, including randomized history. It creates no users. Both scripts use the configured database and neither fetches a provider in the inspected code. The replacing seed requires the separately named loopback `ns_afia_fixtures` database with NODE_ENV=development.
- Local development administrator: `admin@kmi30.local`. Sign in at [localhost:3100/login](http://localhost:3100/login), then open [localhost:3100/admin](http://localhost:3100/admin). Registration uses bcrypt and the schema defaults to USER. Backend privileged operations require ADMIN or SUPERADMIN, with SUPERADMIN alone for scraper logs. The admin layout checks authentication; the API enforces roles. Tokens carry the role at issue time, so sign in again after an authorized role change.
- Read-only PostgreSQL inspection found one ADMIN and four USER rows, with no SUPERADMIN row. No usable disposable demo password was established. Password hashes are one-way. After owner approval, use `.\scripts\dev-admin.ps1 -Action reset -Email admin@kmi30.local`. Use `-Action create` only for authorized new local accounts. The script prompts for the password and accepts named loopback development databases only.

## API inventory

All rows are source-confirmed. Phase 01B verified auth with isolated accounts and exercised sync dispatch with mocks. Controller and service keys link to current code: [root controller](apps/api/src/app.controller.ts) / [root service](apps/api/src/app.service.ts), [auth controller](apps/api/src/modules/auth/auth.controller.ts) / [auth service](apps/api/src/modules/auth/auth.service.ts), [health controller](apps/api/src/modules/health/health.controller.ts) / [health service](apps/api/src/modules/health/health.service.ts), [stocks controller](apps/api/src/modules/market/stocks.controller.ts) / [stocks service](apps/api/src/modules/market/stocks.service.ts).
| Method and path | Purpose · auth · module |
| --- | --- |
| GET / | API response · public · root |
| POST /auth/register; POST /auth/login | Create standard account; issue JWT · public · auth |
| GET /health; GET /health/gemini-ping | Dependency summary; Gemini configuration status · public summary, JWT ping · health |
| GET /stocks/kmi-30; GET /stocks/all/paginated; GET /stocks/:symbol | Membership, company query and details · public · stocks |
| GET /stocks/:symbol/memo | Cached, generated or fixture memo · JWT · stocks |
| POST /stocks/sync/live; POST /stocks/sync/historical; POST /stocks/sync/psx-header | Live disabled; validated history or index writes · ADMIN/SUPERADMIN · stocks |
| POST /stocks/audit/shariah | Persist screening results · ADMIN/SUPERADMIN · stocks |
| GET /stocks/market/news; GET /stocks/market/macro | News and macro responses · public · stocks |
| GET /stocks/shariah/summary; GET /stocks/shariah/non-compliant | Screening summary and review list · JWT · stocks |
| GET /stocks/admin/logs/scraper; GET /stocks/admin/logs/latency | Scraper logs: SUPERADMIN. Latency logs: ADMIN/SUPERADMIN · stocks |

## Troubleshooting, integrity and roadmap

| Symptom | Safe diagnostic and next repair |
| --- | --- |
| EADDRINUSE or startup failure | Use `netstat -ano -p tcp` and `Get-Process -Id <PID>`. Current source selects API_PORT or 8000. The prior API attempt inherited PORT from Next because Nest selected a stale nested build. Current start scripts select dist/main.js. Confirm owners before choosing alternate launcher ports. |
| Failed to fetch, wrong URL or CORS | Inspect DevTools Network for the actual URL, method, status and origin. Login is POST /auth/login, register is POST /auth/register. A refused/blocked request differs from HTTP 401 or 404. Check the API root, launcher, public base URL and CORS. Rebuild a web production bundle after changing its public URL. |
| PostgreSQL, Prisma, missing tables or accounts | Confirm listener and target without printing secrets. Check client generation and catalog before any migration. A Nest compile pass does not exercise DB startup. Missing users require authorized provisioning. |
| Login, invalid JWT or admin denial | Confirm browser API URL and route first. Reauthenticate with a provisioned account and check the server guard response. Use fresh role claims. Avoid logging tokens or passwords. |
| Missing hero media | Check `/images/psx-research.webp` and `/videos/psx-research-motion.mp4`. The still image loads directly and the video loads when a visitor selects Play motion. |
| Browserslist or DEP0190 | Trace with process-local `NODE_OPTIONS=--trace-deprecation` in a controlled run. Nest CLI uses shell-mode spawn and is a candidate. Review the caller before dependency changes. [Node.js deprecation reference](https://nodejs.org/api/deprecations.html#dep0190-passing-args-to-nodechild_process-execfilespawn-with-shell-option) |
| Type errors, duplicate routes or provider health | Run app-specific type checks. Current route paths are unique by inspection. Distinguish missing Shariah summary from failed networking. Gemini health reports configuration and does not ping the provider. Confirm Redis config and reachability before enabling it. |
Protect data provenance, timestamp and period semantics, missing vs. zero values, reproducible valuation and licensing. Keep synthetic quotes in isolated storage. Treat generated memos as fallible, preserve traceability, and enforce server-side tenant/portfolio boundaries as those features are built.
Review the remaining [known issues](docs/development/KNOWN_ISSUES.md) before using shared data. The [Phase 01C report](docs/development/PHASE_01C_OPERATIONAL_CLOSURE.md) records verification, limits and readiness. Next: complete approved recovery and provenance work, then System Design V2.

## Documentation and project metadata

[Agent instructions](AGENTS.md) · [Development guide](docs/development/LOCAL_DEVELOPMENT.md) · [Repository map](docs/development/REPOSITORY_MAP.md) · [Phase 00 audit](docs/audit/MASTER_REPOSITORY_AUDIT.md) · [Historical API notes](docs/api/API_REFERENCE.md) · [Historical test report](docs/development/SYSTEM_TEST_REPORT.md) · [Contribution guide](docs/CONTRIBUTING.md) · [Changelog](docs/CHANGELOG.md). See the [historical development status](docs/development/QUICK_STATUS.md). Architecture decision records and operational runbooks are planned. The API manifest declares MIT. No root license, independent ownership statement or verified academic affiliation was found. See the [repository remote](https://github.com/azwar-ml/KMi-30).
