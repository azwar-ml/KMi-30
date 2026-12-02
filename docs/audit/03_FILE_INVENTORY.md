# File inventory

| Path | Status | Purpose | Language | Lines | Imports | Symbols | Database / API calls |
| --- | --- | --- | --- | --- | --- | --- | --- |
| .env | ignored | Configuration, assignment names only |  |  |  | 0 |  |
| .env.example | tracked | Configuration, assignment names only | example |  |  | 0 |  |
| .gitignore | tracked | Supporting repository file |  |  |  | 0 |  |
| API_REFERENCE.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| BACKEND_IMPLEMENTATION.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| COMPLETION_REPORT.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| DEVELOPMENT.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| FUNCTIONS_BREAKDOWN.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| MyTXT.txt | untracked | Supporting repository file | txt |  |  | 0 |  |
| NS-AFIA-Master-Architecture.md | untracked | Documentation or target specification | md |  |  | 0 |  |
| NS-AFIA_MASTER_PRODUCT_BLUEPRINT.md | untracked | Documentation or target specification | md |  |  | 0 |  |
| New Text Document.txt | tracked-deleted | Supporting repository file | txt |  |  | 0 |  |
| QUICK_STATUS.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| README.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| SYSTEM_TEST_REPORT.md | tracked | Documentation or target specification | md |  |  | 0 |  |
| backend/.dockerignore | tracked | Supporting repository file |  |  |  | 0 |  |
| backend/.env | ignored | Configuration, assignment names only |  |  |  | 0 |  |
| backend/Dockerfile | tracked | Container or service configuration |  |  |  | 0 |  |
| backend/dist/ | ignored | Generated output, excluded recursively |  |  |  | 0 |  |
| backend/node_modules/ | ignored | Installed dependencies, excluded recursively |  |  |  | 0 |  |
| backend/package-lock.json | ignored | Local npm dependency resolution | json |  |  | 0 |  |
| backend/package.json | tracked | npm manifest | json |  |  | 0 |  |
| backend/prisma/schema.prisma | tracked | Persistence and seed tooling | prisma |  |  | 0 |  |
| backend/prisma/seed-with-data.ts | tracked | Persistence and seed tooling | TypeScript | 268 | @prisma/client | 7 | prisma.price.deleteMany, prisma.companyFundamental.deleteMany, prisma.shariaCompliance.deleteMany, prisma.kMI30Index.deleteMany, prisma.company.deleteMany, prisma.kMI30Index.create, prisma.price.create, prisma.companyFundamental.create, prisma.shariaCompliance.create, prisma.company.create, prisma.$disconnect |
| backend/prisma/seed.ts | tracked | Persistence and seed tooling | TypeScript | 138 | @prisma/client | 3 | prisma.company.upsert, prisma.company.findUnique, prisma.kMI30Index.upsert, prisma.user.upsert, prisma.$disconnect |
| backend/src/app.controller.ts | tracked | Supporting repository file | TypeScript | 13 | @nestjs/common, ./app.service | 3 |  |
| backend/src/app.module.ts | tracked | Supporting repository file | TypeScript | 45 | @nestjs/common, @nestjs/config, @nestjs/schedule, @nestjs/throttler, ./app.controller, ./app.service, ./prisma/prisma.module, ./auth/auth.module, ./stocks/stocks.module, ./health/health.module, ./cache/cache.module | 1 |  |
| backend/src/app.service.ts | tracked | Supporting repository file | TypeScript | 9 | @nestjs/common | 2 |  |
| backend/src/auth/auth.controller.ts | tracked | Credentials, JWT or role enforcement | TypeScript | 22 | @nestjs/common, ./auth.service | 4 |  |
| backend/src/auth/auth.module.ts | tracked | Credentials, JWT or role enforcement | TypeScript | 28 | @nestjs/common, @nestjs/passport, @nestjs/jwt, @nestjs/config, ./jwt.strategy, ./roles.guard, ./auth.service, ./auth.controller, ../prisma/prisma.module | 2 |  |
| backend/src/auth/auth.service.ts | tracked | Credentials, JWT or role enforcement | TypeScript | 99 | @nestjs/common, ../prisma/prisma.service, @nestjs/jwt, bcrypt | 5 | this.prisma.user.findUnique, this.prisma.user.create |
| backend/src/auth/jwt-auth.guard.ts | tracked | Credentials, JWT or role enforcement | TypeScript | 6 | @nestjs/common, @nestjs/passport | 1 |  |
| backend/src/auth/jwt.strategy.ts | tracked | Credentials, JWT or role enforcement | TypeScript | 34 | passport-jwt, @nestjs/passport, @nestjs/common, @nestjs/config | 3 |  |
| backend/src/auth/roles.guard.ts | tracked | Credentials, JWT or role enforcement | TypeScript | 33 | @nestjs/common, @nestjs/core | 3 |  |
| backend/src/cache/cache.module.ts | tracked | Cache configuration | TypeScript | 47 | @nestjs/common, @nestjs/cache-manager, @nestjs/config, cache-manager-redis-yet | 3 |  |
| backend/src/health/health.controller.ts | tracked | Operational status | TypeScript | 20 | @nestjs/common, ./health.service, ../auth/jwt-auth.guard | 4 |  |
| backend/src/health/health.module.ts | tracked | Operational status | TypeScript | 13 | @nestjs/common, @nestjs/axios, ./health.service, ./health.controller, ../prisma/prisma.module | 1 |  |
| backend/src/health/health.service.ts | tracked | Operational status | TypeScript | 95 | @nestjs/common, ../prisma/prisma.service, @nestjs/axios | 5 | this.prisma.user.count, this.prisma.geminiPingLog.create |
| backend/src/main.ts | tracked | Supporting repository file | TypeScript | 37 | @nestjs/core, @nestjs/common, @nestjs/config, helmet, ./app.module | 1 |  |
| backend/src/prisma/prisma.module.ts | tracked | Persistence and seed tooling | TypeScript | 9 | @nestjs/common, ./prisma.service | 1 |  |
| backend/src/prisma/prisma.service.ts | tracked | Persistence and seed tooling | TypeScript | 23 | @nestjs/common, @prisma/client | 4 | this.$connect, this.$disconnect |
| backend/src/stocks/data-engine.service.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 374 | @nestjs/common, @nestjs/cache-manager, cache-manager, @nestjs/axios, @nestjs/config, ../prisma/prisma.service, rxjs, fs, path, jszip | 12 | this.prisma.scraperLog.create, this.prisma.company.findUnique, this.prisma.price.upsert, this.prisma.company.upsert, this.prisma.kMI30Index.upsert, this.httpService.get |
| backend/src/stocks/data-sources.service.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 323 | @nestjs/common, @nestjs/config, @nestjs/axios, rxjs, ../prisma/prisma.service | 12 | this.httpService.get |
| backend/src/stocks/intelligence.service.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 366 | @nestjs/common, @nestjs/config, ../prisma/prisma.service, @nestjs/axios, rxjs | 9 | this.prisma.company.findUnique, this.prisma.aIMemo.create, this.prisma.aIMemo.findFirst, this.httpService.post |
| backend/src/stocks/mock-psx-api.service.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 242 | @nestjs/common, @nestjs/config, @nestjs/axios, rxjs | 8 | this.httpService.get |
| backend/src/stocks/shariah.service.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 287 | @nestjs/common, ../prisma/prisma.service | 9 | this.prisma.company.findUnique, this.prisma.shariaCompliance.upsert, this.prisma.kMI30Index.findMany, this.prisma.shariaCompliance.findMany, this.prisma.shariaCompliance.count |
| backend/src/stocks/stocks.controller.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 144 | @nestjs/common, ./stocks.service, ../auth/jwt-auth.guard, ../auth/roles.guard | 15 |  |
| backend/src/stocks/stocks.module.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 17 | @nestjs/common, @nestjs/axios, ./stocks.service, ./stocks.controller, ./data-engine.service, ./intelligence.service, ./shariah.service, ./data-sources.service, ../prisma/prisma.module | 1 |  |
| backend/src/stocks/stocks.service.ts | tracked | Market data, ingestion or financial analysis | TypeScript | 339 | @nestjs/common, ./data-engine.service, ./intelligence.service, ./shariah.service, ./data-sources.service, ../prisma/prisma.service | 21 | this.prisma.kMI30Index.findMany, this.prisma.company.findMany, this.prisma.company.count, this.prisma.company.findUnique, this.prisma.scraperLog.findMany, this.prisma.aPILog.findMany |
| backend/tsconfig.json | tracked | Supporting repository file | json |  |  | 0 |  |
| docker-compose.yml | tracked | Container or service configuration | yml |  |  | 0 |  |
| frontend/.env | ignored | Configuration, assignment names only |  |  |  | 0 |  |
| frontend/.next/ | ignored | Generated output, excluded recursively |  |  |  | 0 |  |
| frontend/next-env.d.ts | tracked | Supporting repository file | TypeScript | 6 |  | 0 |  |
| frontend/next.config.js | tracked | Supporting repository file | JavaScript | 30 |  | 1 |  |
| frontend/node_modules/ | ignored | Installed dependencies, excluded recursively |  |  |  | 0 |  |
| frontend/package-lock.json | ignored | Local npm dependency resolution | json |  |  | 0 |  |
| frontend/package.json | tracked | npm manifest | json |  |  | 0 |  |
| frontend/postcss.config.js | tracked | Supporting repository file | JavaScript | 7 |  | 0 |  |
| frontend/src/app/(auth)/login/page.tsx | tracked | Routing or application composition | TypeScript | 228 | react, next/navigation, react-hook-form, @hookform/resolvers/zod, zod, framer-motion, lucide-react, @/context/AuthContext | 3 |  |
| frontend/src/app/(auth)/register/page.tsx | tracked | Routing or application composition | TypeScript | 291 | react, next/navigation, react-hook-form, @hookform/resolvers/zod, zod, framer-motion, lucide-react, @/context/AuthContext | 4 |  |
| frontend/src/app/(dashboard)/admin/page.tsx | tracked | Routing or application composition | TypeScript | 216 | react, framer-motion, @/components/admin/pulse-widget, @/hooks/useApi, lucide-react | 8 |  |
| frontend/src/app/(dashboard)/ai-committee/page.tsx | tracked | Routing or application composition | TypeScript | 102 | framer-motion, @/hooks/useApi, @/components/memo/intelligence-memo, react, framer-motion | 3 |  |
| frontend/src/app/(dashboard)/faq/page.tsx | tracked | Routing or application composition | TypeScript | 80 | framer-motion, @/components/ui/faq-accordion | 1 |  |
| frontend/src/app/(dashboard)/health/page.tsx | tracked | Routing or application composition | TypeScript | 149 | framer-motion, @/hooks/useApi, @/components/admin/pulse-widget, react | 2 |  |
| frontend/src/app/(dashboard)/layout.tsx | tracked | Routing or application composition | TypeScript | 36 | @/components/auth/ProtectedRoute, @/components/layout/sidebar, @/components/market/top-ticker | 1 |  |
| frontend/src/app/(dashboard)/markets/page.tsx | tracked | Routing or application composition | TypeScript | 222 | framer-motion, react, lucide-react, @/hooks/useApi, @/lib/utils, lucide-react, @/types/api | 7 |  |
| frontend/src/app/(dashboard)/news/page.tsx | tracked | Routing or application composition | TypeScript | 194 | framer-motion, @/hooks/useApi, lucide-react, react | 8 |  |
| frontend/src/app/(dashboard)/page.tsx | tracked | Routing or application composition | TypeScript | 125 | react, framer-motion, @/components/market/stock-data-table, @/components/memo/intelligence-memo, @/components/analysis/dcf-slider-lab, @/components/analysis/macro-risk-matrix, @/components/ui/neomorphic-scorecard, @/components/ui/shariah-badge, @/hooks/useApi | 1 |  |
| frontend/src/app/(dashboard)/shariah/page.tsx | tracked | Routing or application composition | TypeScript | 125 | framer-motion, @/hooks/useApi, @/components/ui/shariah-badge, lucide-react | 2 |  |
| frontend/src/app/error.tsx | tracked | Routing or application composition | TypeScript | 114 | react, framer-motion, lucide-react | 3 |  |
| frontend/src/app/globals.css | tracked | Routing or application composition | css |  |  | 0 |  |
| frontend/src/app/layout.tsx | tracked | Routing or application composition | TypeScript | 48 | next, next/font/google, ./globals.css, @/lib/query-provider, @/context/AuthContext | 1 |  |
| frontend/src/app/page.tsx | tracked | Routing or application composition | TypeScript | 117 | react, next/navigation, @/context/AuthContext, @/components/auth/ProtectedRoute, @/components/layout/sidebar, @/components/market/top-ticker, react, framer-motion, @/components/market/stock-data-table, @/components/memo/intelligence-memo, @/components/analysis/dcf-slider-lab, @/components/analysis/macro-risk-matrix, @/hooks/useApi | 2 |  |
| frontend/src/components/admin/pulse-widget.tsx | tracked | Presentation and interaction | TypeScript | 130 | framer-motion, @/hooks/useApi, @/lib/utils | 2 |  |
| frontend/src/components/analysis/dcf-slider-lab.tsx | tracked | Presentation and interaction | TypeScript | 187 | react, framer-motion, @/lib/utils | 7 |  |
| frontend/src/components/analysis/macro-risk-matrix.tsx | tracked | Presentation and interaction | TypeScript | 142 | framer-motion, recharts | 2 |  |
| frontend/src/components/auth/ProtectedRoute.tsx | tracked | Presentation and interaction | TypeScript | 39 | @/context/AuthContext, next/navigation, react | 2 |  |
| frontend/src/components/charts/CandlestickChart.tsx | tracked | Presentation and interaction | TypeScript | 224 | react, lightweight-charts, framer-motion | 8 |  |
| frontend/src/components/error/WidgetErrorBoundary.tsx | tracked | Presentation and interaction | TypeScript | 103 | react, framer-motion, lucide-react | 8 |  |
| frontend/src/components/layout/sidebar.tsx | tracked | Presentation and interaction | TypeScript | 256 | react, next/link, framer-motion, next/navigation, lucide-react | 7 |  |
| frontend/src/components/market/stock-data-table.tsx | tracked | Presentation and interaction | TypeScript | 231 | react, framer-motion, @/hooks/useApi, @/hooks/useListOptimization, @/lib/utils, lucide-react, @/types/api | 12 |  |
| frontend/src/components/market/top-ticker.tsx | tracked | Presentation and interaction | TypeScript | 121 | react, framer-motion, @/hooks/useApi, @/lib/utils, lucide-react, @/components/ui/DataFreshnessIndicator | 8 |  |
| frontend/src/components/memo/intelligence-memo.tsx | tracked | Presentation and interaction | TypeScript | 184 | react, framer-motion, @/hooks/useApi, @/lib/utils, lucide-react, @/types/api | 10 |  |
| frontend/src/components/news/market-news-widget.tsx | tracked | Presentation and interaction | TypeScript | 140 | framer-motion, @/hooks/useApi, lucide-react | 5 |  |
| frontend/src/components/ui/DataFreshnessIndicator.tsx | tracked | Presentation and interaction | TypeScript | 83 | react, framer-motion | 4 |  |
| frontend/src/components/ui/faq-accordion.tsx | tracked | Presentation and interaction | TypeScript | 197 | react, framer-motion, lucide-react | 4 |  |
| frontend/src/components/ui/neomorphic-scorecard.tsx | tracked | Presentation and interaction | TypeScript | 131 | react, framer-motion | 5 |  |
| frontend/src/components/ui/shariah-badge.tsx | tracked | Presentation and interaction | TypeScript | 131 | framer-motion, lucide-react, @/lib/utils | 2 |  |
| frontend/src/context/AuthContext.tsx | tracked | Session state | TypeScript | 173 | react, next/navigation | 11 | fetch |
| frontend/src/hooks/useApi.ts | tracked | Client state and data fetching | TypeScript | 279 | @tanstack/react-query, @/lib/api, @/types/api | 38 | stocksAPI.getKMI30, stocksAPI.getStockDetails, stocksAPI.getMemo, stocksAPI.getAllCompanies, stocksAPI.getMarketNews, stocksAPI.getMacroIndicators, stocksAPI.getShariaStatus, stocksAPI.getNonCompliant, healthAPI.getHealth, healthAPI.pingGemini, adminAPI.getScraperLogs, adminAPI.getLatencyLogs, adminAPI.syncLivePrices, adminAPI.syncHistorical, adminAPI.syncPSXHeader, adminAPI.auditShariah |
| frontend/src/hooks/useListOptimization.ts | tracked | Client state and data fetching | TypeScript | 152 | react | 17 |  |
| frontend/src/lib/api.ts | tracked | Client infrastructure and helpers | TypeScript | 99 | axios | 20 | api.get, api.post |
| frontend/src/lib/query-provider.tsx | tracked | Client infrastructure and helpers | TypeScript | 52 | react, @tanstack/react-query | 4 |  |
| frontend/src/lib/utils.ts | tracked | Client infrastructure and helpers | TypeScript | 135 |  | 11 |  |
| frontend/src/types/api.ts | tracked | Type contracts | TypeScript | 226 |  | 0 |  |
| frontend/tailwind.config.ts | tracked | Supporting repository file | TypeScript | 145 | tailwindcss, tailwindcss/defaultTheme | 1 |  |
| frontend/tsconfig.json | tracked | Supporting repository file | json |  |  | 0 |  |
| node_modules/ | ignored | Installed dependencies, excluded recursively |  |  |  | 0 |  |
| package-lock.json | ignored | Local npm dependency resolution | json |  |  | 0 |  |
| package.json | tracked | npm manifest | json |  |  | 0 |  |

See the function registry for signatures, return locations and side-effect indicators. Build output is excluded from source conclusions.

## First-party data interfaces and active use

| Source | Role | Imported by / active use | Exports | Effect indicators | Throws |
| --- | --- | --- | --- | --- | --- |
| backend/prisma/seed-with-data.ts | Persistence and seed tooling — seed-with-data.ts | No direct importing module found |  | console.log, historicalDate.setDate, console.error |  |
| backend/prisma/seed.ts | Persistence and seed tooling — seed.ts | No direct importing module found |  | console.log, console.error |  |
| backend/src/app.controller.ts | function Object() { [native code] } | backend/src/app.module.ts | AppController |  |  |
| backend/src/app.module.ts | Supporting repository file — app.module.ts | backend/src/main.ts | AppModule |  |  |
| backend/src/app.service.ts | Supporting repository file — app.service.ts | backend/src/app.controller.ts, backend/src/app.module.ts | AppService |  |  |
| backend/src/auth/auth.controller.ts | function Object() { [native code] } | backend/src/auth/auth.module.ts | AuthController |  |  |
| backend/src/auth/auth.module.ts | Credentials, JWT or role enforcement — auth.module.ts | backend/src/app.module.ts | AuthModule |  |  |
| backend/src/auth/auth.service.ts | Hash and compare passwords, persist User, sign JWT | backend/src/auth/auth.controller.ts, backend/src/auth/auth.module.ts | AuthService |  | 20, 60, 66, 93 |
| backend/src/auth/jwt-auth.guard.ts | Credentials, JWT or role enforcement — jwt-auth.guard.ts | backend/src/health/health.controller.ts, backend/src/stocks/stocks.controller.ts | JwtAuthGuard |  |  |
| backend/src/auth/jwt.strategy.ts | function Object() { [native code] } | backend/src/auth/auth.module.ts | JwtPayload, JwtStrategy |  |  |
| backend/src/auth/roles.guard.ts | function Object() { [native code] } | backend/src/auth/auth.module.ts, backend/src/stocks/stocks.controller.ts | export const Roles = Reflector.createDecorator<string[]>();, RolesGuard |  | 21, 25 |
| backend/src/cache/cache.module.ts | Cache configuration — cache.module.ts | backend/src/app.module.ts | CacheModule | console.warn |  |
| backend/src/health/health.controller.ts | function Object() { [native code] } | backend/src/health/health.module.ts | HealthController |  |  |
| backend/src/health/health.module.ts | Operational status — health.module.ts | backend/src/app.module.ts | HealthModule |  |  |
| backend/src/health/health.service.ts | Read DB readiness and simulate external availability | backend/src/health/health.controller.ts, backend/src/health/health.module.ts | HealthService | this.logger.error |  |
| backend/src/main.ts | Start Nest with Helmet, CORS and ValidationPipe | Framework or build entry/configuration candidate |  | app.listen, logger.log |  |
| backend/src/prisma/prisma.module.ts | Persistence and seed tooling — prisma.module.ts | backend/src/app.module.ts, backend/src/auth/auth.module.ts, backend/src/health/health.module.ts, backend/src/stocks/stocks.module.ts | PrismaModule |  |  |
| backend/src/prisma/prisma.service.ts | Connect generated Prisma client during module init | backend/src/auth/auth.service.ts, backend/src/health/health.service.ts, backend/src/prisma/prisma.module.ts, backend/src/stocks/data-engine.service.ts, backend/src/stocks/data-sources.service.ts, backend/src/stocks/intelligence.service.ts, backend/src/stocks/shariah.service.ts, backend/src/stocks/stocks.service.ts | PrismaService | this.logger.log |  |
| backend/src/stocks/data-engine.service.ts | Manual quote, historical and ZIP ingestion, logging, cache and database writes | backend/src/stocks/stocks.module.ts, backend/src/stocks/stocks.service.ts | DataEngineService | this.logger.log, this.logger.error, this.logger.warn, constituents.push |  |
| backend/src/stocks/data-sources.service.ts | NewsAPI and IMF request mapping, fallback fixtures and keyword scores | backend/src/stocks/stocks.module.ts, backend/src/stocks/stocks.service.ts | DataSourcesService | this.logger.log, this.logger.error |  |
| backend/src/stocks/intelligence.service.ts | Build prompt/context, invoke Gemini, parse/store memo, select cache or fixtures | backend/src/stocks/stocks.module.ts, backend/src/stocks/stocks.service.ts | IntelligenceService | this.logger.log, this.logger.error, this.logger.warn | 49, 63, 107, 144, 216, 242, 256 |
| backend/src/stocks/mock-psx-api.service.ts | Optional configurable bridge and fallback prices, bypassed by active live sync | No direct importing module found | MockPSXApiService | this.logger.log, this.logger.warn, this.logger.error |  |
| backend/src/stocks/shariah.service.ts | Calculate, persist and query ratio-based screening | backend/src/stocks/stocks.module.ts, backend/src/stocks/stocks.service.ts | ShariaService | this.logger.log, this.logger.warn, failingCriteria.push, this.logger.error | 36, 130, 167, 187, 283 |
| backend/src/stocks/stocks.controller.ts | function Object() { [native code] } | backend/src/stocks/stocks.module.ts | StocksController |  |  |
| backend/src/stocks/stocks.module.ts | Market data, ingestion or financial analysis — stocks.module.ts | backend/src/app.module.ts | StocksModule |  |  |
| backend/src/stocks/stocks.service.ts | Wire ingestion, company queries, Shariah, memo and operational data | backend/src/stocks/stocks.controller.ts, backend/src/stocks/stocks.module.ts | StocksService | this.logger.error, this.logger.log | 51, 108, 128, 152, 164, 253, 265, 280, 295, 321, 335 |
| frontend/next-env.d.ts | Supporting repository file — next-env.d.ts | Framework or build entry/configuration candidate |  |  |  |
| frontend/next.config.js | Supporting repository file — next.config.js | Framework or build entry/configuration candidate |  |  |  |
| frontend/postcss.config.js | Supporting repository file — postcss.config.js | Framework or build entry/configuration candidate |  |  |  |
| frontend/src/app/(auth)/login/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | LoginPage | setServerError, router.push |  |
| frontend/src/app/(auth)/register/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | RegisterPage | setServerError, router.push |  |
| frontend/src/app/(dashboard)/admin/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | AdminPage | syncLive.mutate, syncHistorical.mutate, syncPSXHeader.mutate, auditShariah.mutate, setShowLogs |  |
| frontend/src/app/(dashboard)/ai-committee/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | AICommitteePage | setSelectedSymbol |  |
| frontend/src/app/(dashboard)/faq/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | FAQPage |  |  |
| frontend/src/app/(dashboard)/health/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | HealthPage | setPingGemini |  |
| frontend/src/app/(dashboard)/layout.tsx | Routing or application composition — layout.tsx | Framework or build entry/configuration candidate | ProtectedLayout |  |  |
| frontend/src/app/(dashboard)/markets/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | MarketsPage | setTimeout, setSearchTerm, setDisplayCount |  |
| frontend/src/app/(dashboard)/news/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | NewsPage |  |  |
| frontend/src/app/(dashboard)/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | DashboardPage |  |  |
| frontend/src/app/(dashboard)/shariah/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | ShariaPage |  |  |
| frontend/src/app/error.tsx | Routing or application composition — error.tsx | Framework or build entry/configuration candidate | ErrorPage | console.error |  |
| frontend/src/app/layout.tsx | Routing or application composition — layout.tsx | Framework or build entry/configuration candidate | export const metadata: Metadata = {, RootLayout |  |  |
| frontend/src/app/page.tsx | Routing or application composition — page.tsx | Framework or build entry/configuration candidate | RootPage | router.push |  |
| frontend/src/components/admin/pulse-widget.tsx | Presentation and interaction — pulse-widget.tsx | frontend/src/app/(dashboard)/admin/page.tsx, frontend/src/app/(dashboard)/health/page.tsx | AdminPulseWidget |  |  |
| frontend/src/components/analysis/dcf-slider-lab.tsx | Interactive illustrative two-stage DCF and implied upside | frontend/src/app/(dashboard)/page.tsx, frontend/src/app/page.tsx | DCFSliderLab | setTimeout, setDisplayFairValue, setGrowthRate, setWACC |  |
| frontend/src/components/analysis/macro-risk-matrix.tsx | Presentation and interaction — macro-risk-matrix.tsx | frontend/src/app/(dashboard)/page.tsx, frontend/src/app/page.tsx | MacroRiskMatrix |  |  |
| frontend/src/components/auth/ProtectedRoute.tsx | Presentation and interaction — ProtectedRoute.tsx | frontend/src/app/(dashboard)/layout.tsx, frontend/src/app/page.tsx | ProtectedRoute | router.push |  |
| frontend/src/components/charts/CandlestickChart.tsx | Render OHLCV with lightweight-charts and DOM effects | No direct importing module found | CandlestickChart | series.setData, setIsReady, console.error, setError, seriesRef.current.setData |  |
| frontend/src/components/error/WidgetErrorBoundary.tsx | function Object() { [native code] } | No direct importing module found | WidgetErrorBoundary, withWidgetErrorBoundary | console.error, this.setState |  |
| frontend/src/components/layout/sidebar.tsx | Presentation and interaction — sidebar.tsx | frontend/src/app/(dashboard)/layout.tsx, frontend/src/app/page.tsx | Sidebar | setIsOpen, setIsCollapsed |  |
| frontend/src/components/market/stock-data-table.tsx | Presentation and interaction — stock-data-table.tsx | frontend/src/app/(dashboard)/page.tsx, frontend/src/app/page.tsx | StockDataTable | setSortDirection, setSortBy |  |
| frontend/src/components/market/top-ticker.tsx | Presentation and interaction — top-ticker.tsx | frontend/src/app/(dashboard)/layout.tsx, frontend/src/app/page.tsx | TopTicker | setLastUpdated |  |
| frontend/src/components/memo/intelligence-memo.tsx | Presentation and interaction — intelligence-memo.tsx | frontend/src/app/(dashboard)/ai-committee/page.tsx, frontend/src/app/(dashboard)/page.tsx, frontend/src/app/page.tsx | IntelligenceMemo | setVisibleSections |  |
| frontend/src/components/news/market-news-widget.tsx | Presentation and interaction — market-news-widget.tsx | No direct importing module found | MarketNewsWidget |  |  |
| frontend/src/components/ui/DataFreshnessIndicator.tsx | Presentation and interaction — DataFreshnessIndicator.tsx | frontend/src/components/market/top-ticker.tsx | DataFreshnessIndicator | setInterval, setTimeago, setIsStale |  |
| frontend/src/components/ui/faq-accordion.tsx | Presentation and interaction — faq-accordion.tsx | frontend/src/app/(dashboard)/faq/page.tsx | FAQAccordion | setOpenId |  |
| frontend/src/components/ui/neomorphic-scorecard.tsx | Presentation and interaction — neomorphic-scorecard.tsx | frontend/src/app/(dashboard)/page.tsx | NeomorphicScorecard | setTimeout, setDisplayValue |  |
| frontend/src/components/ui/shariah-badge.tsx | Presentation and interaction — shariah-badge.tsx | frontend/src/app/(dashboard)/page.tsx, frontend/src/app/(dashboard)/shariah/page.tsx | ShariaHardGateBadge |  |  |
| frontend/src/context/AuthContext.tsx | Hydrate authentication state, call auth routes and store session | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx, frontend/src/app/layout.tsx, frontend/src/app/page.tsx, frontend/src/components/auth/ProtectedRoute.tsx | UserRole, User, AuthProvider, useAuth | localStorage.getItem, setToken, setUser, console.error, localStorage.removeItem, setIsLoading, localStorage.setItem, router.push | 72, 88, 106, 122, 169 |
| frontend/src/hooks/useApi.ts | Client state and data fetching — useApi.ts | frontend/src/app/(dashboard)/admin/page.tsx, frontend/src/app/(dashboard)/ai-committee/page.tsx, frontend/src/app/(dashboard)/health/page.tsx, frontend/src/app/(dashboard)/markets/page.tsx, frontend/src/app/(dashboard)/news/page.tsx, frontend/src/app/(dashboard)/page.tsx, frontend/src/app/(dashboard)/shariah/page.tsx, frontend/src/app/page.tsx, frontend/src/components/admin/pulse-widget.tsx, frontend/src/components/market/stock-data-table.tsx, frontend/src/components/market/top-ticker.tsx, frontend/src/components/memo/intelligence-memo.tsx, frontend/src/components/news/market-news-widget.tsx | export const useKMI30 = () => {, export const useStockDetails = (symbol: string &#124; null &#124; undefined) => {, export const useMemo = (symbol: string &#124; null &#124; undefined) => {, export const useAllCompanies = (skip: number = 0, take: number = 20, search: string = '') => {, export const useMarketNews = () => {, export const useMacroIndicators = () => {, export const useShariaStatus = () => {, export const useNonCompliantStocks = () => {, export const useSystemHealth = () => {, export const useGeminiPing = (enabled = false) => {, export const useScraperLogs = (enabled = false) => {, export const useLatencyLogs = (enabled = false) => {, export const useSyncLivePrices = () => {, export const useSyncHistorical = () => {, export const useSyncPSXHeader = () => {, export const useAuditShariah = () => { | console.warn | 36, 49 |
| frontend/src/hooks/useListOptimization.ts | Client state and data fetching — useListOptimization.ts | frontend/src/components/market/stock-data-table.tsx | SortDirection, StockItem, useStockListSorting, useStockListFiltering, useStockListOperations, usePriceChangeColor, useTrendDirection, useSearchInputHandler, useSortToggle | setSearchTerm |  |
| frontend/src/lib/api.ts | Client infrastructure and helpers — api.ts | frontend/src/hooks/useApi.ts | ApiResponse, ApiErrorResponse, export const stocksAPI = {, export const adminAPI = {, export const healthAPI = { | localStorage.getItem, localStorage.removeItem |  |
| frontend/src/lib/query-provider.tsx | Client infrastructure and helpers — query-provider.tsx | frontend/src/app/layout.tsx | QueryProvider |  |  |
| frontend/src/lib/utils.ts | Client infrastructure and helpers — utils.ts | frontend/src/app/(dashboard)/markets/page.tsx, frontend/src/components/admin/pulse-widget.tsx, frontend/src/components/analysis/dcf-slider-lab.tsx, frontend/src/components/market/stock-data-table.tsx, frontend/src/components/market/top-ticker.tsx, frontend/src/components/memo/intelligence-memo.tsx, frontend/src/components/ui/shariah-badge.tsx | export const formatCurrency = (value: number &#124; null &#124; undefined): string => {, export const formatPercent = (value: number &#124; null &#124; undefined, decimals = 2): string => {, export const formatPercentChange = (value: number &#124; null &#124; undefined, decimals = 2): string => {, export const formatCompactNumber = (value: number &#124; null &#124; undefined): string => {, export const getValueColor = (value: number &#124; null &#124; undefined): string => {, export const getValueBgColor = (value: number &#124; null &#124; undefined): string => {, export const formatTime = (date: Date &#124; string, format: 'date' &#124; 'time' &#124; 'datetime' = 'datetime'): string => {, export const clamp = (value: number, min: number, max: number): number => {, export const mapRange = (value: number, min: number, max: number, outMin: number, outMax: number): number => {, export const getShariaStatus = (, export const getRatingColor = (rating: number &#124; null &#124; undefined): string => { |  |  |
| frontend/src/types/api.ts | Type contracts — api.ts | frontend/src/app/(dashboard)/markets/page.tsx, frontend/src/components/market/stock-data-table.tsx, frontend/src/components/memo/intelligence-memo.tsx, frontend/src/hooks/useApi.ts | Company, Price, KMI30Company, StockDetails, Fundamentals, DCFAnalysis, Recommendation, AIMemo, ShariaComplianceStatus, ShariaCompliance, ShariaComplianceSummary, SystemHealth, GeminiPingResponse, ScraperLog, APILog, User, AuthResponse |  |  |
| frontend/tailwind.config.ts | Supporting repository file — tailwind.config.ts | Framework or build entry/configuration candidate |  |  |  |
