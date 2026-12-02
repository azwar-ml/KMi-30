# Security and technical debt

This was a static defensive review plus synthetic local checks.

| Priority | Finding and evidence | Consequence |
| --- | --- | --- |
| Critical for financial use | DataEngineService.fetchLivePrices/storePrices feeds hardcoded current-date quotes to the same unique keys as history | Synthetic records can contaminate historical calculations. |
| Critical for financial use | ShariaService.auditCompliance computes truthiness-based null ratios and passes them | Reproduced incorrect compliant result for zero illiquid assets. |
| High | JWT fallback in auth.module.ts:18 and jwt.strategy.ts:21, local auth token in AuthContext and Axios | Weak deployment configuration and risk of credential exposure through browser script access. |
| High | AuthController and StocksController use inline body types erased at runtime, with loose query parsing | Global ValidationPipe gives insufficient assurance for request shapes and bounds. |
| High | AppModule configures throttling without a discovered guard binding. Memo GET may call Gemini and write a record | Quota, cost and resource pressure. |
| High | Historical requests have no explicit service timeout, ZIP unpacking and rows lack limits, and writers swallow batch failures | Unbounded latency and partial results. |
| Medium | HealthService reports fixed aggregate status, placeholders and simulated external success | Readiness can be inaccurate. Public health can cause DB writes when key present. |
| Medium | External error objects logged in DataSources, DataEngine and Intelligence | HTTP configuration and request secrets could be logged. No raw local secrets were reproduced. |
| Medium | Free-form Gemini input/output with loose parsing and no evidence-backed provenance | Untrusted input can steer output or yield unsupported claims. |
| Medium | Separate route/response declarations, unconstrained any types and mismatched client shapes | Repeated contract drift. |

Helmet and configured CORS exist. Prisma query APIs are used in reviewed paths and no raw SQL entry point was identified. No confirmed XSS, CSRF, SQL injection, SSRF or cross-user access exploit was tested. ZIP handling parses in memory and no file extraction to disk was found. Dependency advisory status was not verified online. No centralized structured logs, rotation, metrics, tracing, alerting, security tests or tamper-evident audit logs were found. Some log tables lack matching producers in reviewed paths.
