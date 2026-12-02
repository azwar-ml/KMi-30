# NS-AFIA engineering instructions

NS-AFIA is a PSX research prototype with a Next.js/React terminal, NestJS REST API, Prisma/PostgreSQL, optional Redis and a Gemini memo adapter. Python intelligence, ingestion and workers are scaffolds. The target is a commercial autonomous neuro-symbolic financial intelligence system for decision support.

## Sources and preflight

1. Inspect `git status --short` and applicable instructions. Preserve existing work.
2. Use actual source and runtime evidence to establish current behavior. Use the [product blueprint](docs/product/NS-AFIA_MASTER_PRODUCT_BLUEPRINT.md) for intended behavior and approved [architecture decisions](docs/decisions/) for engineering direction. The [architecture specification](docs/architecture/NS-AFIA-Master-Architecture.md) describes the target. Report conflicting evidence.
3. Use [README](README.md) for operational commands, the [repository map](docs/development/REPOSITORY_MAP.md) for exact paths and this file for engineering workflow. Treat the [Phase 00 audit](docs/audit/MASTER_REPOSITORY_AUDIT.md) as a historical snapshot with pre-move paths.
4. Trace entry points, callers, tests, dependencies, side effects and financial/security implications before editing. Choose the smallest compatible change. Obtain approval for destructive operations and architectural boundary changes.

## Ownership and implementation

- [Web](apps/web/src/) owns routes, components, client state and API adapters. Trace requests through [API client](apps/web/src/lib/api.ts), [hooks](apps/web/src/hooks/useApi.ts), and [types](apps/web/src/types/api.ts). Keep database access behind the API. Handle loading, empty, error and success states. Verify accessibility, responsive layouts, route behavior, real form actions and data provenance.
- [API](apps/api/src/) owns request validation, authentication, authorization, data access and domain orchestration. Follow the [module index](docs/development/REPOSITORY_MAP.md#api-modules-and-integrations). Keep DTOs and response contracts aligned across the controller, service and consuming web code.
- [Services](services/) and [shared packages](packages/) are scaffolds. Put cross-language boundaries behind explicit versioned contracts. Preserve existing module boundaries unless a justified architecture decision calls for a split.
- [Database](database/) owns schema, migrations and seeds. [Infrastructure](infrastructure/) and [Compose](docker-compose.yml) own deployment config. Use [docs](docs/) for operating instructions and [tests](tests/) for cross-app verification. Keep credentials, raw datasets, logs and model binaries in approved storage with appropriate access and retention.
- Use meaningful names, types, explicit validation and errors, dependency injection where useful, and reusable domain logic. Preserve required compatibility. Fix underlying errors rather than suppressing diagnostics.

## Financial, AI and security requirements

- Specify formulas, units, currency, period, timestamp, source, sector assumptions and missing-value/zero-denominator behavior. Reproduce calculations with controlled cases. Keep synthetic data labeled and segregated, and prevent fixture sync from overwriting genuine prices. Require sufficient evidence for compliance ratings and valuations.
- Ground AI outputs in traceable evidence, include uncertainty, validate structured outputs and record model/prompt versions. Use time-aware evaluation to prevent leakage and look-ahead bias. Require authorized deployment, controlled retraining, rollback, restricted tools and prompt-injection defenses. Agents must have explicit authorization before changing financial rules or deploying models.
- Enforce JWT validity, roles and resource ownership on the backend. Use approved password hashing, input validation, safe CORS, rate limiting and auditable access. Tenant-owned data needs scoped queries and isolation tests. Redact passwords, hashes, tokens, credentials, keys, private account details and connection strings.
- Verify the database target before any operation. Prefer read-only checks and disposable databases for tests. Review transaction safety, constraints, indexes, lineage, tenant isolation, backups and migration rollback. Obtain explicit approval before resets, destructive migrations and replacing seeds.
- Document configuration precedence and public versus private values. Use environment files and configurable ports. Prefer pnpm installs and the existing script entry points. Obtain approval before major dependency changes. Keep manifests and lockfiles reproducible.
- Use structured, correlated logs for requests, provider and pipeline outcomes, and AI execution. Keep dependency health truthful and label simulated status explicitly.

## Validation and completion

| Scope | Required evidence where applicable |
| --- | --- |
| Web | `pnpm --dir apps/web run type-check`, relevant build, and a route/interaction smoke test with working data, loading, and failure cases. |
| API | `pnpm --dir apps/api run type-check`, `pnpm run build:backend`, `pnpm --dir apps/api test --runInBand --no-cache`, relevant HTTP contract and negative auth tests. |
| DB | `pnpm run prisma:generate` after schema changes. Validate migrations and transaction behavior on an approved disposable target. |
| Financial, AI and workers | Check controlled financial inputs and edge cases. For new models/pipelines, validate provenance, chronological splits, failure/retry behavior, permissions, approval and rollback. |
| End to end | Use [the launcher](scripts/start-dev.ps1) and the README smoke checks. Verify request URL, status, role, data lineage and failure handling without issuing unauthorized writes. |

Validate the affected path and distinguish fresh results, historical results and unexecuted checks. Phase 01B baseline: both type checks, builds and linters passed, and Jest passed 45 controlled cases. See the [stabilization report](docs/development/PHASE_01B_STABILIZATION.md). A build pass alone cannot establish runtime behavior. Update current docs for moved code, API/config/schema changes, workflow and user-facing changes. Preserve historical audit findings.

A task is done when applicable checks support the requested behavior, boundaries and contracts hold, failure states and documentation are addressed, and remaining limitations are explicit. In the handoff list completion, files inspected and changed, decisions, commands and results, baseline and new failures, applicable security/financial implications, blockers and next steps.
