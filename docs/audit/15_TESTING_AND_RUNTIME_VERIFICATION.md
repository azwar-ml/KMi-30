# Testing and runtime verification

Environment was Windows PowerShell in KMI-30, Node 24.13.0, npm 11.6.2 and existing local dependencies. No production database, seeds, paid requests, or scraper jobs were used.

| Check | Reproduce | Exit | Result |
| --- | --- | --- | --- |
| Backend type check | `node backend/node_modules/typescript/bin/tsc -p backend/tsconfig.json --noEmit --incremental false` | 0 | Pass |
| Frontend type check | `node frontend/node_modules/typescript/bin/tsc -p frontend/tsconfig.json --noEmit --incremental false` | 1 | Ten diagnostics below |
| Existing tests | `npm.cmd --prefix backend test -- --runInBand` | 1 | Jest found zero suites. It also scanned the local generated tree. |
| Backend lint | `npm.cmd --prefix backend run lint` | 1 | ESLint 8.57.1 found no config |
| Frontend lint help | `npm.cmd --prefix frontend run lint -- --help` | 0 | CLI runnable; guided configuration can write files. Lint itself was not run. |
| Prisma validation | `node backend/node_modules/prisma/build/index.js validate --schema backend/prisma/schema.prisma` with isolated loopback DATABASE_URL | 1 | Missing local schema engine triggered a blocked download attempt to binaries.prisma.sh through the sandbox proxy |
| Synthetic finance | In-memory transpile using backend tsconfig, call StocksService.calculateChange with close [110,100] and [], and auditCompliance with Prisma stubs | 0 | +10 and 0 returned. Zero illiquid assets, zero debt and zero non-halal income with denominators 100 were converted to nulls. Compliance result incorrectly passed at 5/5. |
| Initialization with unavailable DB | Import AppModule via that transpile hook, call NestFactory.create then app.init with deliberate unavailable loopback DATABASE_URL | 0 | Probe confirmed expected PrismaClientInitializationError and closed app |
| Isolated HTTP probe | Override PrismaService.onModuleInit with no-op, disable external keys and Redis, listen on ephemeral loopback port using NestFactory.create(AppModule), then fetch paths below | 0 | GET / 200, GET /stocks/TEST/memo 401, GET /stocks/shariah/summary 404, GET /health/gemini-ping 401 |
| Root route mapping | Call installed Next normalizeAppPath for /page and /(dashboard)/page | 0 | Both normalize to / |

The isolated HTTP probe uses source modules with synthetic configuration. It bypasses database initialization and does not execute main.ts, so Helmet/CORS/global-pipe behavior is source evidence only. A separate startup probe intercepted database initialization with an explicit guard error, confirming modules reached that lifecycle hook before the controlled failure.

No first-party unit, integration, financial, extraction, API, DB, frontend, model, security, E2E or performance suites were located. Source build/type checking was exercised without emit. Full Next production build, live browser screenshots and browser–backend communication were skipped because of compiler failures, duplicate routes, existing output directories and potential font fetches. Backend production build, Redis, provider accuracy, current deployment and live database schema remain unverified. Existing historical test reports are documentation rather than new verification.

## Frontend diagnostics

~~~text
frontend/src/app/(dashboard)/admin/page.tsx(87,45): error TS2554: Expected 1-2 arguments, but got 0.
frontend/src/app/page.tsx(84,65): error TS2322: Type '{ symbol: string; details: StockDetails | undefined; }' is not assignable to type 'IntrinsicAttributes & IntelligenceMemoProps'.
  Property 'details' does not exist on type 'IntrinsicAttributes & IntelligenceMemoProps'.
frontend/src/app/page.tsx(103,35): error TS2322: Type '{ symbol: string | null; }' is not assignable to type 'IntrinsicAttributes & DCFSliderLabProps'.
  Property 'symbol' does not exist on type 'IntrinsicAttributes & DCFSliderLabProps'.
frontend/src/app/page.tsx(106,38): error TS2322: Type '{ symbol: string | null; }' is not assignable to type 'IntrinsicAttributes & MacroRiskMatrixProps'.
  Property 'symbol' does not exist on type 'IntrinsicAttributes & MacroRiskMatrixProps'.
frontend/src/components/charts/CandlestickChart.tsx(7,3): error TS2724: '"lightweight-charts"' has no exported member named 'SeriesMarkers'. Did you mean 'SeriesMarker'?
frontend/src/components/charts/CandlestickChart.tsx(57,60): error TS2352: Conversion of type '{ layout: { background: { type: "solid"; color: string; }; textColor: string; fontSize: number; fontFamily: string; }; timeScale: { textColor: string; borderColor: string; }; crosshair: { mode: 0; }; grid: { ...; }; rightPriceScale: { ...; }; }' to type 'TimeChartOptions' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.
  Type '{ layout: { background: { type: "solid"; color: string; }; textColor: string; fontSize: number; fontFamily: string; }; timeScale: { textColor: string; borderColor: string; }; crosshair: { mode: 0; }; grid: { ...; }; rightPriceScale: { ...; }; }' is missing the following properties from type 'TimeChartOptions': localization, width, height, autoSize, and 7 more.
frontend/src/components/charts/CandlestickChart.tsx(85,9): error TS1117: An object literal cannot have multiple properties with the same name.
frontend/src/components/charts/CandlestickChart.tsx(99,9): error TS2353: Object literal may only specify known properties, and 'lastPriceAnimation' does not exist in type 'DeepPartial<CandlestickStyleOptions & SeriesOptionsCommon>'.
frontend/src/components/market/stock-data-table.tsx(128,19): error TS2739: Type 'StockItem' is missing the following properties from type 'KMI30Company': ranking, sector, weight, shariaStatus, rating
frontend/src/components/memo/intelligence-memo.tsx(58,9): error TS2322: Type '{ children: Element; sticky: boolean; className: string; }' is not assignable to type 'IntrinsicAttributes & HTMLAttributesWithoutMotionProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & MotionProps & RefAttributes<...>'.
  Property 'sticky' does not exist on type 'IntrinsicAttributes & HTMLAttributesWithoutMotionProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & MotionProps & RefAttributes<...>'.
~~~
