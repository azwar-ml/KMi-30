# Repository structure

Branch **main**, single commit **a51531c**. Initial local changes were deletion of New Text Document.txt and three untracked text/spec files. Git metadata, dependency trees and generated files are represented by directory boundaries. Ignored dotenv files were inspected by assignment name only. No standalone database, financial dataset, model artifact, or first-party log file was found in the source scope.

~~~text
KMI-30/
  .git/ [Git metadata]
  .env [ignored] Configuration, assignment names only
  .env.example [tracked] Configuration, assignment names only
  .gitignore [tracked] Supporting repository file
  API_REFERENCE.md [tracked] Documentation or target specification
  BACKEND_IMPLEMENTATION.md [tracked] Documentation or target specification
  COMPLETION_REPORT.md [tracked] Documentation or target specification
  DEVELOPMENT.md [tracked] Documentation or target specification
  FUNCTIONS_BREAKDOWN.md [tracked] Documentation or target specification
  MyTXT.txt [untracked] Supporting repository file
  NS-AFIA-Master-Architecture.md [untracked] Documentation or target specification
  NS-AFIA_MASTER_PRODUCT_BLUEPRINT.md [untracked] Documentation or target specification
  New Text Document.txt [tracked-deleted] Supporting repository file
  QUICK_STATUS.md [tracked] Documentation or target specification
  README.md [tracked] Documentation or target specification
  SYSTEM_TEST_REPORT.md [tracked] Documentation or target specification
  backend/
    .dockerignore [tracked] Supporting repository file
    .env [ignored] Configuration, assignment names only
    Dockerfile [tracked] Container or service configuration
    dist [ignored] Generated output, excluded recursively
    node_modules [ignored] Installed dependencies, excluded recursively
    package-lock.json [ignored] Local npm dependency resolution
    package.json [tracked] npm manifest
    prisma/
      schema.prisma [tracked] Persistence and seed tooling
      seed-with-data.ts [tracked] Persistence and seed tooling
      seed.ts [tracked] Persistence and seed tooling
    src/
      app.controller.ts [tracked] Supporting repository file
      app.module.ts [tracked] Supporting repository file
      app.service.ts [tracked] Supporting repository file
      auth/
        auth.controller.ts [tracked] Credentials, JWT or role enforcement
        auth.module.ts [tracked] Credentials, JWT or role enforcement
        auth.service.ts [tracked] Credentials, JWT or role enforcement
        jwt-auth.guard.ts [tracked] Credentials, JWT or role enforcement
        jwt.strategy.ts [tracked] Credentials, JWT or role enforcement
        roles.guard.ts [tracked] Credentials, JWT or role enforcement
      cache/
        cache.module.ts [tracked] Cache configuration
      health/
        health.controller.ts [tracked] Operational status
        health.module.ts [tracked] Operational status
        health.service.ts [tracked] Operational status
      main.ts [tracked] Supporting repository file
      prisma/
        prisma.module.ts [tracked] Persistence and seed tooling
        prisma.service.ts [tracked] Persistence and seed tooling
      stocks/
        data-engine.service.ts [tracked] Market data, ingestion or financial analysis
        data-sources.service.ts [tracked] Market data, ingestion or financial analysis
        intelligence.service.ts [tracked] Market data, ingestion or financial analysis
        mock-psx-api.service.ts [tracked] Market data, ingestion or financial analysis
        shariah.service.ts [tracked] Market data, ingestion or financial analysis
        stocks.controller.ts [tracked] Market data, ingestion or financial analysis
        stocks.module.ts [tracked] Market data, ingestion or financial analysis
        stocks.service.ts [tracked] Market data, ingestion or financial analysis
    tsconfig.json [tracked] Supporting repository file
  docker-compose.yml [tracked] Container or service configuration
  frontend/
    .env [ignored] Configuration, assignment names only
    .next [ignored] Generated output, excluded recursively
    next-env.d.ts [tracked] Supporting repository file
    next.config.js [tracked] Supporting repository file
    node_modules [ignored] Installed dependencies, excluded recursively
    package-lock.json [ignored] Local npm dependency resolution
    package.json [tracked] npm manifest
    postcss.config.js [tracked] Supporting repository file
    src/
      app/
        (auth)/
          login/
            page.tsx [tracked] Routing or application composition
          register/
            page.tsx [tracked] Routing or application composition
        (dashboard)/
          admin/
            page.tsx [tracked] Routing or application composition
          ai-committee/
            page.tsx [tracked] Routing or application composition
          faq/
            page.tsx [tracked] Routing or application composition
          health/
            page.tsx [tracked] Routing or application composition
          layout.tsx [tracked] Routing or application composition
          markets/
            page.tsx [tracked] Routing or application composition
          news/
            page.tsx [tracked] Routing or application composition
          page.tsx [tracked] Routing or application composition
          shariah/
            page.tsx [tracked] Routing or application composition
        error.tsx [tracked] Routing or application composition
        globals.css [tracked] Routing or application composition
        layout.tsx [tracked] Routing or application composition
        page.tsx [tracked] Routing or application composition
      components/
        admin/
          pulse-widget.tsx [tracked] Presentation and interaction
        analysis/
          dcf-slider-lab.tsx [tracked] Presentation and interaction
          macro-risk-matrix.tsx [tracked] Presentation and interaction
        auth/
          ProtectedRoute.tsx [tracked] Presentation and interaction
        charts/
          CandlestickChart.tsx [tracked] Presentation and interaction
        error/
          WidgetErrorBoundary.tsx [tracked] Presentation and interaction
        layout/
          sidebar.tsx [tracked] Presentation and interaction
        market/
          stock-data-table.tsx [tracked] Presentation and interaction
          top-ticker.tsx [tracked] Presentation and interaction
        memo/
          intelligence-memo.tsx [tracked] Presentation and interaction
        news/
          market-news-widget.tsx [tracked] Presentation and interaction
        ui/
          DataFreshnessIndicator.tsx [tracked] Presentation and interaction
          faq-accordion.tsx [tracked] Presentation and interaction
          neomorphic-scorecard.tsx [tracked] Presentation and interaction
          shariah-badge.tsx [tracked] Presentation and interaction
      context/
        AuthContext.tsx [tracked] Session state
      hooks/
        useApi.ts [tracked] Client state and data fetching
        useListOptimization.ts [tracked] Client state and data fetching
      lib/
        api.ts [tracked] Client infrastructure and helpers
        query-provider.tsx [tracked] Client infrastructure and helpers
        utils.ts [tracked] Client infrastructure and helpers
      types/
        api.ts [tracked] Type contracts
    tailwind.config.ts [tracked] Supporting repository file
    tsconfig.json [tracked] Supporting repository file
  node_modules [ignored] Installed dependencies, excluded recursively
  package-lock.json [ignored] Local npm dependency resolution
  package.json [tracked] npm manifest
~~~

The tree is a baseline snapshot before audit outputs.

Baseline counts are 86 tracked-present, one tracked-deleted, three untracked and 11 ignored paths or directory boundaries. No duplicate content hashes or empty first-party directories were found in the non-generated scan. Local root/backend/frontend lockfiles are ignored, each uses npm lockfile format 3 (30 / 779 / 534 entries respectively).
