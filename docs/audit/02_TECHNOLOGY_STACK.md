# Technology stack

TypeScript and TSX implement the application. JavaScript configures Next/PostCSS. CSS and Tailwind implement styling, Prisma DSL defines PostgreSQL schema, and JSON/YAML/Dockerfile configure projects and deployment. No first-party Python bridge, standalone SQL migration, or shell automation was found. Node 24.13.0 and npm 11.6.2 were available. The backend container targets Node 18. Static import locations indicate use in source. Entries without direct imports may be tooling, transitive/configured dependencies or merely declared.

## .

| Package | Manifest | Installed | First-party direct imports |
| --- | --- | --- | --- |
| concurrently | ^8.2.2 | 8.2.2 | None found |

## backend

| Package | Manifest | Installed | First-party direct imports |
| --- | --- | --- | --- |
| @nestjs/axios | ^3.0.1 | 3.1.3 | backend/src/health/health.module.ts, backend/src/health/health.service.ts, backend/src/stocks/data-engine.service.ts, backend/src/stocks/data-sources.service.ts, backend/src/stocks/intelligence.service.ts, backend/src/stocks/mock-psx-api.service.ts, backend/src/stocks/stocks.module.ts |
| @nestjs/cache-manager | ^2.1.0 | 2.3.0 | backend/src/cache/cache.module.ts, backend/src/stocks/data-engine.service.ts |
| @nestjs/common | ^10.3.0 | 10.4.22 | backend/src/app.controller.ts, backend/src/app.module.ts, backend/src/app.service.ts, backend/src/auth/auth.controller.ts, backend/src/auth/auth.module.ts, backend/src/auth/auth.service.ts, backend/src/auth/jwt-auth.guard.ts, backend/src/auth/jwt.strategy.ts, backend/src/auth/roles.guard.ts, backend/src/cache/cache.module.ts, backend/src/health/health.controller.ts, backend/src/health/health.module.ts, backend/src/health/health.service.ts, backend/src/main.ts, backend/src/prisma/prisma.module.ts, backend/src/prisma/prisma.service.ts, backend/src/stocks/data-engine.service.ts, backend/src/stocks/data-sources.service.ts, backend/src/stocks/intelligence.service.ts, backend/src/stocks/mock-psx-api.service.ts, backend/src/stocks/shariah.service.ts, backend/src/stocks/stocks.controller.ts, backend/src/stocks/stocks.module.ts, backend/src/stocks/stocks.service.ts |
| @nestjs/config | ^3.2.0 | 3.3.0 | backend/src/app.module.ts, backend/src/auth/auth.module.ts, backend/src/auth/jwt.strategy.ts, backend/src/cache/cache.module.ts, backend/src/main.ts, backend/src/stocks/data-engine.service.ts, backend/src/stocks/data-sources.service.ts, backend/src/stocks/intelligence.service.ts, backend/src/stocks/mock-psx-api.service.ts |
| @nestjs/core | ^10.3.0 | 10.4.22 | backend/src/auth/roles.guard.ts, backend/src/main.ts |
| @nestjs/jwt | ^10.2.0 | 10.2.0 | backend/src/auth/auth.module.ts, backend/src/auth/auth.service.ts |
| @nestjs/passport | ^10.0.3 | 10.0.3 | backend/src/auth/auth.module.ts, backend/src/auth/jwt-auth.guard.ts, backend/src/auth/jwt.strategy.ts |
| @nestjs/platform-express | ^10.3.0 | 10.4.22 | None found |
| @nestjs/schedule | ^4.1.0 | 4.1.2 | backend/src/app.module.ts |
| @nestjs/throttler | ^5.1.0 | 5.2.0 | backend/src/app.module.ts |
| @prisma/client | ^5.22.0 | 5.22.0 | backend/prisma/seed-with-data.ts, backend/prisma/seed.ts, backend/src/prisma/prisma.service.ts |
| @types/bcrypt | ^6.0.0 | 6.0.0 | None found |
| axios | ^1.7.2 | 1.16.1 | None found |
| bcrypt | ^6.0.0 | 6.0.0 | backend/src/auth/auth.service.ts |
| cache-manager | ^5.4.0 | 5.7.6 | backend/src/stocks/data-engine.service.ts |
| cache-manager-redis-yet | ^4.1.2 | 4.2.0 | backend/src/cache/cache.module.ts |
| class-transformer | ^0.5.1 | 0.5.1 | None found |
| class-validator | ^0.14.1 | 0.14.4 | None found |
| dotenv | ^16.4.5 | 16.6.1 | None found |
| helmet | ^7.1.0 | 7.2.0 | backend/src/main.ts |
| jszip | ^3.10.1 | 3.10.1 | backend/src/stocks/data-engine.service.ts |
| jwt-decode | ^4.0.0 | 4.0.0 | None found |
| passport | ^0.7.0 | 0.7.0 | None found |
| passport-jwt | ^4.0.1 | 4.0.1 | backend/src/auth/jwt.strategy.ts |
| reflect-metadata | ^0.1.14 | 0.1.14 | None found |
| rxjs | ^7.8.1 | 7.8.2 | backend/src/stocks/data-engine.service.ts, backend/src/stocks/data-sources.service.ts, backend/src/stocks/intelligence.service.ts, backend/src/stocks/mock-psx-api.service.ts |
| uuid | ^9.0.1 | 9.0.1 | None found |
| @nestjs/cli | ^10.3.2 | 10.4.9 | None found |
| @nestjs/schematics | ^10.0.3 | 10.2.3 | None found |
| @nestjs/testing | ^10.3.0 | 10.4.22 | None found |
| @types/express | ^4.17.21 | 4.17.25 | None found |
| @types/jest | ^29.5.11 | 29.5.14 | None found |
| @types/node | ^20.11.5 | 20.19.41 | None found |
| @types/passport-jwt | ^4.0.1 | 4.0.1 | None found |
| @typescript-eslint/eslint-plugin | ^6.17.0 | 6.21.0 | None found |
| @typescript-eslint/parser | ^6.17.0 | 6.21.0 | None found |
| eslint | ^8.56.0 | 8.57.1 | None found |
| jest | ^29.7.0 | 29.7.0 | None found |
| prisma | ^5.22.0 | 5.22.0 | None found |
| ts-jest | ^29.1.1 | 29.4.9 | None found |
| ts-loader | ^9.5.1 | 9.5.7 | None found |
| ts-node | ^10.9.2 | 10.9.2 | None found |
| typescript | ^5.3.3 | 5.9.3 | None found |

## frontend

| Package | Manifest | Installed | First-party direct imports |
| --- | --- | --- | --- |
| @hookform/resolvers | ^3.3.4 | 3.10.0 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx |
| @radix-ui/react-dialog | ^1.0.5 | 1.1.15 | None found |
| @radix-ui/react-dropdown-menu | ^2.0.5 | 2.1.16 | None found |
| @radix-ui/react-popover | ^1.0.6 | 1.1.15 | None found |
| @radix-ui/react-tabs | ^1.0.4 | 1.1.13 | None found |
| @tanstack/react-query | ^5.28.0 | 5.100.10 | frontend/src/hooks/useApi.ts, frontend/src/lib/query-provider.tsx |
| axios | ^1.7.2 | 1.16.1 | frontend/src/lib/api.ts |
| class-transformer | ^0.5.1 | 0.5.1 | None found |
| class-validator | ^0.14.1 | 0.14.4 | None found |
| clsx | ^2.1.0 | 2.1.1 | None found |
| date-fns | ^2.30.0 | 2.30.0 | None found |
| framer-motion | ^10.16.16 | 10.18.0 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx, frontend/src/app/(dashboard)/admin/page.tsx, frontend/src/app/(dashboard)/ai-committee/page.tsx, frontend/src/app/(dashboard)/faq/page.tsx, frontend/src/app/(dashboard)/health/page.tsx, frontend/src/app/(dashboard)/markets/page.tsx, frontend/src/app/(dashboard)/news/page.tsx, frontend/src/app/(dashboard)/page.tsx, frontend/src/app/(dashboard)/shariah/page.tsx, frontend/src/app/error.tsx, frontend/src/app/page.tsx, frontend/src/components/admin/pulse-widget.tsx, frontend/src/components/analysis/dcf-slider-lab.tsx, frontend/src/components/analysis/macro-risk-matrix.tsx, frontend/src/components/charts/CandlestickChart.tsx, frontend/src/components/error/WidgetErrorBoundary.tsx, frontend/src/components/layout/sidebar.tsx, frontend/src/components/market/stock-data-table.tsx, frontend/src/components/market/top-ticker.tsx, frontend/src/components/memo/intelligence-memo.tsx, frontend/src/components/news/market-news-widget.tsx, frontend/src/components/ui/DataFreshnessIndicator.tsx, frontend/src/components/ui/faq-accordion.tsx, frontend/src/components/ui/neomorphic-scorecard.tsx, frontend/src/components/ui/shariah-badge.tsx |
| lightweight-charts | ^4.1.0 | 4.2.3 | frontend/src/components/charts/CandlestickChart.tsx |
| lucide-react | ^0.377.0 | 0.377.0 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx, frontend/src/app/(dashboard)/admin/page.tsx, frontend/src/app/(dashboard)/markets/page.tsx, frontend/src/app/(dashboard)/news/page.tsx, frontend/src/app/(dashboard)/shariah/page.tsx, frontend/src/app/error.tsx, frontend/src/components/error/WidgetErrorBoundary.tsx, frontend/src/components/layout/sidebar.tsx, frontend/src/components/market/stock-data-table.tsx, frontend/src/components/market/top-ticker.tsx, frontend/src/components/memo/intelligence-memo.tsx, frontend/src/components/news/market-news-widget.tsx, frontend/src/components/ui/faq-accordion.tsx, frontend/src/components/ui/shariah-badge.tsx |
| next | ^14.1.0 | 14.2.35 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx, frontend/src/app/layout.tsx, frontend/src/app/page.tsx, frontend/src/components/auth/ProtectedRoute.tsx, frontend/src/components/layout/sidebar.tsx, frontend/src/context/AuthContext.tsx |
| react | ^18.3.1 | 18.3.1 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx, frontend/src/app/(dashboard)/admin/page.tsx, frontend/src/app/(dashboard)/ai-committee/page.tsx, frontend/src/app/(dashboard)/health/page.tsx, frontend/src/app/(dashboard)/markets/page.tsx, frontend/src/app/(dashboard)/news/page.tsx, frontend/src/app/(dashboard)/page.tsx, frontend/src/app/error.tsx, frontend/src/app/page.tsx, frontend/src/components/analysis/dcf-slider-lab.tsx, frontend/src/components/auth/ProtectedRoute.tsx, frontend/src/components/charts/CandlestickChart.tsx, frontend/src/components/error/WidgetErrorBoundary.tsx, frontend/src/components/layout/sidebar.tsx, frontend/src/components/market/stock-data-table.tsx, frontend/src/components/market/top-ticker.tsx, frontend/src/components/memo/intelligence-memo.tsx, frontend/src/components/ui/DataFreshnessIndicator.tsx, frontend/src/components/ui/faq-accordion.tsx, frontend/src/components/ui/neomorphic-scorecard.tsx, frontend/src/context/AuthContext.tsx, frontend/src/hooks/useListOptimization.ts, frontend/src/lib/query-provider.tsx |
| react-dom | ^18.3.1 | 18.3.1 | None found |
| react-hook-form | ^7.48.0 | 7.76.0 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx |
| react-hot-toast | ^2.4.1 | 2.6.0 | None found |
| recharts | ^2.10.3 | 2.15.4 | frontend/src/components/analysis/macro-risk-matrix.tsx |
| tailwind-merge | ^2.2.1 | 2.6.1 | None found |
| zod | ^3.22.4 | 3.25.76 | frontend/src/app/(auth)/login/page.tsx, frontend/src/app/(auth)/register/page.tsx |
| zustand | ^4.4.1 | 4.5.7 | None found |
| @tailwindcss/forms | ^0.5.7 | 0.5.11 | None found |
| @types/node | ^20.11.5 | 20.19.41 | None found |
| @types/react | ^18.2.48 | 18.3.28 | None found |
| @types/react-dom | ^18.2.18 | 18.3.7 | None found |
| autoprefixer | ^10.5.0 | 10.5.0 | None found |
| eslint | ^8.56.0 | 8.57.1 | None found |
| eslint-config-next | ^14.1.0 | 14.2.35 | None found |
| postcss | ^8.5.14 | 8.5.14 | None found |
| tailwindcss | ^3.4.19 | 3.4.19 | frontend/tailwind.config.ts |
| typescript | ^5.3.3 | 5.9.3 | None found |
