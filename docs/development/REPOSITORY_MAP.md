# Repository map

Use the section for the task at hand. Paths are relative to the repository root. Next.js route groups in parentheses organize source files without adding URL segments.

- [Web routes](#web-routes) · [Web components](#web-components) · [Web state and configuration](#web-state-and-configuration)

- [API entry points](#api-entry-points) · [API modules and integrations](#api-modules-and-integrations) · [Cross-app feature paths](#cross-app-feature-paths)

- [Data and infrastructure](#data-and-infrastructure) · [Reference documents](#reference-documents)

## Web routes

| File or directory | Responsibility |
| --- | --- |
| [apps/web/src/app/page.tsx](../../apps/web/src/app/page.tsx) | / terminal home |
| [apps/web/src/app/layout.tsx](../../apps/web/src/app/layout.tsx) | Root layout, fonts and providers |
| [apps/web/src/app/error.tsx](../../apps/web/src/app/error.tsx) | App error boundary |
| [apps/web/src/app/(auth)/login/page.tsx](../../apps/web/src/app/%28auth%29/login/page.tsx) | /login |
| [apps/web/src/app/(auth)/register/page.tsx](../../apps/web/src/app/%28auth%29/register/page.tsx) | /register |
| [apps/web/src/app/(terminal)/layout.tsx](../../apps/web/src/app/%28terminal%29/layout.tsx) | Protected terminal layout |
| [apps/web/src/app/(terminal)/dashboard/page.tsx](../../apps/web/src/app/%28terminal%29/dashboard/page.tsx) | /dashboard |
| [apps/web/src/app/(terminal)/markets/page.tsx](../../apps/web/src/app/%28terminal%29/markets/page.tsx) | /markets |
| [apps/web/src/app/(terminal)/ai-committee/page.tsx](../../apps/web/src/app/%28terminal%29/ai-committee/page.tsx) | /ai-committee |
| [apps/web/src/app/(terminal)/news/page.tsx](../../apps/web/src/app/%28terminal%29/news/page.tsx) | /news |
| [apps/web/src/app/(terminal)/shariah/page.tsx](../../apps/web/src/app/%28terminal%29/shariah/page.tsx) | /shariah |
| [apps/web/src/app/(terminal)/health/page.tsx](../../apps/web/src/app/%28terminal%29/health/page.tsx) | /health |
| [apps/web/src/app/(terminal)/faq/page.tsx](../../apps/web/src/app/%28terminal%29/faq/page.tsx) | /faq |
| [apps/web/src/app/(admin)/layout.tsx](../../apps/web/src/app/%28admin%29/layout.tsx) | Protected admin layout |
| [apps/web/src/app/(admin)/admin/page.tsx](../../apps/web/src/app/%28admin%29/admin/page.tsx) | /admin |

## Web components

| File or directory | Responsibility |
| --- | --- |
| [apps/web/src/components/admin/pulse-widget.tsx](../../apps/web/src/components/admin/pulse-widget.tsx) | AdminPulseWidget — service status |
| [apps/web/src/components/analysis/dcf-slider-lab.tsx](../../apps/web/src/components/analysis/dcf-slider-lab.tsx) | DCFSliderLab — illustrative valuation |
| [apps/web/src/components/analysis/macro-risk-matrix.tsx](../../apps/web/src/components/analysis/macro-risk-matrix.tsx) | MacroRiskMatrix — macro indicators |
| [apps/web/src/components/auth/ProtectedRoute.tsx](../../apps/web/src/components/auth/ProtectedRoute.tsx) | ProtectedRoute — client authentication gate |
| [apps/web/src/components/charts/CandlestickChart.tsx](../../apps/web/src/components/charts/CandlestickChart.tsx) | CandlestickChart — OHLCV chart |
| [apps/web/src/components/error/WidgetErrorBoundary.tsx](../../apps/web/src/components/error/WidgetErrorBoundary.tsx) | WidgetErrorBoundary — widget failure UI |
| [apps/web/src/components/layout/sidebar.tsx](../../apps/web/src/components/layout/sidebar.tsx) | Sidebar — navigation |
| [apps/web/src/components/market/stock-data-table.tsx](../../apps/web/src/components/market/stock-data-table.tsx) | StockDataTable — company list |
| [apps/web/src/components/market/top-ticker.tsx](../../apps/web/src/components/market/top-ticker.tsx) | TopTicker — price strip |
| [apps/web/src/components/memo/intelligence-memo.tsx](../../apps/web/src/components/memo/intelligence-memo.tsx) | IntelligenceMemo — memo display |
| [apps/web/src/components/news/market-news-widget.tsx](../../apps/web/src/components/news/market-news-widget.tsx) | MarketNewsWidget — market headlines |
| [apps/web/src/components/ui/DataFreshnessIndicator.tsx](../../apps/web/src/components/ui/DataFreshnessIndicator.tsx) | DataFreshnessIndicator — freshness label |
| [apps/web/src/components/ui/faq-accordion.tsx](../../apps/web/src/components/ui/faq-accordion.tsx) | FAQAccordion — help content |
| [apps/web/src/components/ui/neomorphic-scorecard.tsx](../../apps/web/src/components/ui/neomorphic-scorecard.tsx) | NeomorphicScorecard — score display |
| [apps/web/src/components/ui/shariah-badge.tsx](../../apps/web/src/components/ui/shariah-badge.tsx) | ShariaHardGateBadge — compliance badge |

## Web state and configuration

| File or directory | Responsibility |
| --- | --- |
| [apps/web/src/lib/api.ts](../../apps/web/src/lib/api.ts) | Axios client and API methods |
| [apps/web/src/hooks/useApi.ts](../../apps/web/src/hooks/useApi.ts) | Queries and mutations |
| [apps/web/src/types/api.ts](../../apps/web/src/types/api.ts) | Response and domain types |
| [apps/web/src/context/AuthContext.tsx](../../apps/web/src/context/AuthContext.tsx) | Login, registration and browser session state |
| [apps/web/src/lib/query-provider.tsx](../../apps/web/src/lib/query-provider.tsx) | Query caching and retry defaults |
| [apps/web/src/hooks/useListOptimization.ts](../../apps/web/src/hooks/useListOptimization.ts) | List operations |
| [apps/web/src/lib/utils.ts](../../apps/web/src/lib/utils.ts) | Formatting and UI helpers |
| [apps/web/src/styles/globals.css](../../apps/web/src/styles/globals.css) | Global styling |
| [apps/web/next.config.js](../../apps/web/next.config.js) | Next.js config |
| [apps/web/tailwind.config.ts](../../apps/web/tailwind.config.ts) | Tailwind config |
| [apps/web/postcss.config.js](../../apps/web/postcss.config.js) | PostCSS settings |
| [apps/web/tsconfig.json](../../apps/web/tsconfig.json) | Web compiler settings and import aliases |
| [apps/web/next-env.d.ts](../../apps/web/next-env.d.ts) | Generated Next.js type declarations |
| [apps/web/package.json](../../apps/web/package.json) | Web scripts and dependencies |

## API entry points

| File or directory | Responsibility |
| --- | --- |
| [apps/api/src/main.ts](../../apps/api/src/main.ts) | Nest startup, middleware, CORS and validation |
| [apps/api/src/app.module.ts](../../apps/api/src/app.module.ts) | Module composition and dotenv loading |
| [apps/api/src/app.controller.ts](../../apps/api/src/app.controller.ts) | GET / |
| [apps/api/src/app.service.ts](../../apps/api/src/app.service.ts) | Root response |
| [apps/api/package.json](../../apps/api/package.json) | API and Prisma commands |
| [apps/api/tsconfig.json](../../apps/api/tsconfig.json) | Backend compiler settings |

## API modules and integrations

| File or directory | Responsibility |
| --- | --- |
| [apps/api/src/modules/auth/auth.controller.ts](../../apps/api/src/modules/auth/auth.controller.ts) | Registration and login routes |
| [apps/api/src/modules/auth/auth.service.ts](../../apps/api/src/modules/auth/auth.service.ts) | Password and JWT operations |
| [apps/api/src/modules/auth/auth.module.ts](../../apps/api/src/modules/auth/auth.module.ts) | Auth module wiring |
| [apps/api/src/modules/auth/jwt.strategy.ts](../../apps/api/src/modules/auth/jwt.strategy.ts) | JWT validation |
| [apps/api/src/modules/auth/jwt-auth.guard.ts](../../apps/api/src/modules/auth/jwt-auth.guard.ts) | Authentication guard |
| [apps/api/src/modules/auth/roles.guard.ts](../../apps/api/src/modules/auth/roles.guard.ts) | Role constraints |
| [apps/api/src/modules/market/stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts) | Stock, market, memo, sync and log endpoints |
| [apps/api/src/modules/market/stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts) | Company queries and market coordination |
| [apps/api/src/modules/market/stocks.module.ts](../../apps/api/src/modules/market/stocks.module.ts) | Market module wiring |
| [apps/api/src/modules/market/data-engine.service.ts](../../apps/api/src/modules/market/data-engine.service.ts) | OHLCV, constituents and storage |
| [apps/api/src/modules/market/data-sources.service.ts](../../apps/api/src/modules/market/data-sources.service.ts) | News and macro data |
| [apps/api/src/modules/market/mock-psx-api.service.ts](../../apps/api/src/modules/market/mock-psx-api.service.ts) | Optional PSX bridge and fixtures |
| [apps/api/src/modules/market/shariah.service.ts](../../apps/api/src/modules/market/shariah.service.ts) | Screening calculations and persistence |
| [apps/api/src/modules/market/intelligence.service.ts](../../apps/api/src/modules/market/intelligence.service.ts) | Gemini memo generation and fallbacks |
| [apps/api/src/modules/health/health.controller.ts](../../apps/api/src/modules/health/health.controller.ts) | Health routes |
| [apps/api/src/modules/health/health.service.ts](../../apps/api/src/modules/health/health.service.ts) | Database status and simulated Gemini check |
| [apps/api/src/modules/health/health.module.ts](../../apps/api/src/modules/health/health.module.ts) | Health module wiring |
| [apps/api/src/integrations/prisma/prisma.service.ts](../../apps/api/src/integrations/prisma/prisma.service.ts) | Database connection lifecycle |
| [apps/api/src/integrations/prisma/prisma.module.ts](../../apps/api/src/integrations/prisma/prisma.module.ts) | Database dependency injection |
| [apps/api/src/integrations/prisma/prisma-client.ts](../../apps/api/src/integrations/prisma/prisma-client.ts) | Client export used by seed scripts |
| [apps/api/src/integrations/cache/cache.module.ts](../../apps/api/src/integrations/cache/cache.module.ts) | Redis and memory cache configuration |

## Data and infrastructure

| File or directory | Responsibility |
| --- | --- |
| [database/prisma/schema.prisma](../../database/prisma/schema.prisma) | Canonical PostgreSQL data model |
| [database/prisma/migrations](../../database/prisma/migrations) | Prisma-native migration directory |
| [database/migrations](../../database/migrations) | Reserved database-wide migrations directory |
| [database/seeds/seed.ts](../../database/seeds/seed.ts) | Default seed |
| [database/seeds/seed-with-data.ts](../../database/seeds/seed-with-data.ts) | Replacing data seed |
| [scripts/dev-admin.ps1](../../scripts/dev-admin.ps1) | Prompted local administrator provisioning and recovery |
| [scripts/dev-admin.cjs](../../scripts/dev-admin.cjs) | Restricted bcrypt admin writes |
| [scripts/start-dev.ps1](../../scripts/start-dev.ps1) | Start both apps with coordinated local ports |
| [scripts/generate-prisma.cjs](../../scripts/generate-prisma.cjs) | Prisma generation wrapper |
| [.env.example](../../.env.example) | Root configuration template |
| [apps/api/.env.example](../../apps/api/.env.example) | API configuration template |
| [apps/web/.env.example](../../apps/web/.env.example) | Web configuration template |
| [docker-compose.yml](../../docker-compose.yml) | Local container composition |
| [.dockerignore](../../.dockerignore) | Default Docker context exclusions |
| [infrastructure/docker/api.Dockerfile.dockerignore](../../infrastructure/docker/api.Dockerfile.dockerignore) | API Docker context exclusions |
| [infrastructure/docker/api.Dockerfile](../../infrastructure/docker/api.Dockerfile) | API container |
| [infrastructure/docker/web.Dockerfile](../../infrastructure/docker/web.Dockerfile) | Web container |
| [package.json](../../package.json) | Root scripts and runtime versions |
| [pnpm-lock.yaml](../../pnpm-lock.yaml) | Frozen dependency versions |
| [.github/workflows/verify.yml](../../.github/workflows/verify.yml) | Non-deploying CI checks |
| [pnpm-workspace.yaml](../../pnpm-workspace.yaml) | Workspace packages |
| [turbo.json](../../turbo.json) | Task graph |
| [services/intelligence/pyproject.toml](../../services/intelligence/pyproject.toml) | Python scaffold dependencies |
| [services/intelligence/uv.lock](../../services/intelligence/uv.lock) | Python lockfile |
| [services/ingestion](../../services/ingestion) | Ingestion scaffold |
| [services/workers](../../services/workers) | Worker scaffold |
| [packages/ui](../../packages/ui) | Shared UI scaffold |
| [packages/types](../../packages/types) | Shared types scaffold |
| [packages/contracts](../../packages/contracts) | API/event contracts scaffold |
| [packages/config](../../packages/config) | Shared configuration scaffold |

## Cross-app feature paths

- **Authentication** — [AuthContext.tsx](../../apps/web/src/context/AuthContext.tsx) → [auth.controller.ts](../../apps/api/src/modules/auth/auth.controller.ts) → [auth.service.ts](../../apps/api/src/modules/auth/auth.service.ts) → [schema.prisma](../../database/prisma/schema.prisma)
- **Company lists and prices** — [stock-data-table.tsx](../../apps/web/src/components/market/stock-data-table.tsx) → [useApi.ts](../../apps/web/src/hooks/useApi.ts) → [api.ts](../../apps/web/src/lib/api.ts) → [stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts) → [stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts)
- **Data ingestion** — [stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts) → [stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts) → [data-engine.service.ts](../../apps/api/src/modules/market/data-engine.service.ts) → [schema.prisma](../../database/prisma/schema.prisma)
- **Research memos** — [intelligence-memo.tsx](../../apps/web/src/components/memo/intelligence-memo.tsx) → [useApi.ts](../../apps/web/src/hooks/useApi.ts) → [stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts) → [stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts) → [intelligence.service.ts](../../apps/api/src/modules/market/intelligence.service.ts)
- **News and macro** — [page.tsx](../../apps/web/src/app/%28terminal%29/news/page.tsx) → [useApi.ts](../../apps/web/src/hooks/useApi.ts) → [stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts) → [stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts) → [data-sources.service.ts](../../apps/api/src/modules/market/data-sources.service.ts)
- **Shariah screening** — [page.tsx](../../apps/web/src/app/%28terminal%29/shariah/page.tsx) → [useApi.ts](../../apps/web/src/hooks/useApi.ts) → [stocks.controller.ts](../../apps/api/src/modules/market/stocks.controller.ts) → [stocks.service.ts](../../apps/api/src/modules/market/stocks.service.ts) → [shariah.service.ts](../../apps/api/src/modules/market/shariah.service.ts)
- **Illustrative DCF** — [DCFSliderLab](../../apps/web/src/components/analysis/dcf-slider-lab.tsx) computes the displayed valuation in the browser.

## Reference documents

- [Local development](LOCAL_DEVELOPMENT.md) for setup and known verification gaps.
- [Phase 00 audit](../audit/MASTER_REPOSITORY_AUDIT.md) for historical evidence and inventories. Source paths reflect the pre-move repository.
- [Product blueprint](../product/NS-AFIA_MASTER_PRODUCT_BLUEPRINT.md) and [target architecture](../architecture/NS-AFIA-Master-Architecture.md) for planned capabilities.
- [Pre-migration README](LEGACY_README.md) for historical project notes.

## Phase 02A website and account architecture

See [public routes](../architecture/PUBLIC_WEBSITE_ARCHITECTURE.md), [auth and sessions](../architecture/AUTHENTICATION_ARCHITECTURE.md), and [Phase 02A verification](PHASE_02A_WEBSITE_AND_AUTH.md).
