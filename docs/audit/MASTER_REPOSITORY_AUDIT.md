# NS-AFIA Phase 00 repository audit

KMI-30 Alpha is an early **Level 1 financial data and analytics prototype**. This classification reflects its source-level market terminal, relational model, ingestion paths and deterministic analytics. Overall runtime readiness remains unverified. The repository provides a TypeScript Next.js/React frontend and a NestJS REST backend using Prisma/PostgreSQL and optional Redis. A single backend process handles user requests, manual ingestion and memo generation.

- **Verified locally** — Backend TypeScript check passed. A controlled price change returned +10% and empty input returned zero. Nest initialized modules with database initialization deliberately intercepted.
- **Verified defects** — Frontend type checking failed in ten locations. Zero illiquid assets received a five-star compliant result in an isolated Shariah audit fixture. Backend Jest found zero tests and ESLint lacked configuration.
- **Partial** — Company lists, historical-price acquisition, Shariah screening, accounts and role guards, admin triggers, Gemini memo generation and local container definitions exist. Production data, external responses and the complete application workflow were unverified.
- **Simulated** — The active live feed returns hardcoded quotes, IMF figures are literal data, and the Gemini health check simulates success. Some valuation and AI views can present illustrative results.
- **Missing** — Report acquisition and extraction, point-in-time financials, predictive model training/inference, neural-symbolic integration, autonomous workflows, portfolio accounting, billing and institutional tenancy.
- **Immediate decisions** — Establish source provenance and simulation labels, verify the compliance policy and period/unit conventions, reconcile frontend routes and API contracts, and define a reproducible local release baseline before restructuring.

The most consequential risks are synthetic data entering price history and incomplete financial inputs receiving a passing compliance score. The current evidence supports neither predictive AI maturity nor commercial SaaS readiness.

## Detailed audit documents

- [Executive summary](00_EXECUTIVE_SUMMARY.md)
- [Repository structure](01_REPOSITORY_STRUCTURE.md)
- [Technology stack](02_TECHNOLOGY_STACK.md)
- [File inventory](03_FILE_INVENTORY.md)
- [Function and class registry](04_FUNCTION_AND_CLASS_REGISTRY.md)
- [Current system architecture](05_CURRENT_SYSTEM_ARCHITECTURE.md)
- [Financial data infrastructure](06_FINANCIAL_DATA_INFRASTRUCTURE.md)
- [Financial intelligence audit](07_FINANCIAL_INTELLIGENCE_AUDIT.md)
- [AI, ML and autonomy](08_AI_ML_AND_AUTONOMY_AUDIT.md)
- [Database and storage](09_DATABASE_AND_STORAGE.md)
- [Backend and API inventory](10_BACKEND_AND_API_INVENTORY.md)
- [Frontend and UI](11_FRONTEND_AND_UI_AUDIT.md)
- [Portfolio, SaaS and administration](12_PORTFOLIO_SAAS_AND_ADMIN_AUDIT.md)
- [Environment and configuration](13_ENVIRONMENT_AND_CONFIGURATION.md)
- [Security and technical debt](14_SECURITY_AND_TECHNICAL_DEBT.md)
- [Testing and runtime verification](15_TESTING_AND_RUNTIME_VERIFICATION.md)
- [Deployment and DevOps](16_DEPLOYMENT_AND_DEVOPS.md)
- [Capability status matrix](17_CAPABILITY_STATUS_MATRIX.md)
- [Target architecture gap analysis](18_TARGET_ARCHITECTURE_GAP_ANALYSIS.md)
- [Reusability and refactoring assessment](19_REUSABILITY_AND_REFACTORING_ASSESSMENT.md)
- [Audit execution log](20_AUDIT_EXECUTION_LOG.md)
- [Open questions and blockers](21_OPEN_QUESTIONS_AND_BLOCKERS.md)

## Machine-readable inventories

- [api_inventory.json](api_inventory.json)
- [capability_matrix.json](capability_matrix.json)
- [environment_variables.json](environment_variables.json)
- [file_inventory.json](file_inventory.json)
- [function_registry.json](function_registry.json)

Baseline branch **main**, commit **a51531c**. Scope is the repository and the target document copies found in it. The runtime report identifies controlled checks and unverified behavior. Source changes, deployment and implementation belong to later phases.
