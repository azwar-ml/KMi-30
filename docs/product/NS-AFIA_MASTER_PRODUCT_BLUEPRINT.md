# NS-AFIA — Master Product Development Blueprint

**Neuro-Symbolic Autonomous Financial Intelligence Agent**  
Version: 1.0 | Date: 2026-12-01 | Status: Proposed architecture

> Product development only. This is a target specification, not a claim of implemented functionality. Existing KMi-30 code has not been independently audited.

## I. Product vision and scope

### 01. Core objectives
- Build a commercial, autonomous, self-improving investment intelligence SaaS platform, initially for PSX and KMI-30, expanding to all PSX and eventually international markets.
- Collect financial, market and economic information automatically; analyze company performance, valuation, opportunities and risks across investment horizons.
- Generate evidence-backed buy, sell, hold and abstain research signals; explain assumptions, uncertainty and contradictory evidence.
- Provide personalized portfolio intelligence, continuous monitoring, professional equity research and controlled learning from observed outcomes.
- Support B2C and B2B subscriptions, scalable infrastructure and human-controlled investment decisions; no autonomous real-money trading initially.

### 02. Target users
- Beginners, retail investors, value investors, active traders, analysts, equity researchers, portfolio managers, asset managers, brokerages, research organizations, institutional investors and FinTech companies.
- Equity Mechanism is a potential pilot customer, not a confirmed buyer.

## II. Master system architecture

```mermaid
flowchart TD
 A[PSX / SBP / IMF / reports / news / global markets] --> B[APIs / scrapers / scheduled jobs]
 B --> C[ETL / validation / extraction]
 C --> D[SQL / time series / graph / vector / documents]
 D --> E[Financial intelligence engines]
 E --> F[Neural models + symbolic reasoning + knowledge graph]
 F --> G[Autonomous orchestration and verification]
 G --> H[Decision engine and evidence]
 H --> I[Application APIs / auth / billing]
 I --> J[Public website]
 I --> K[User terminal and portfolios]
 I --> L[Admin portal]
 H --> M[Outcome evaluation and controlled learning]
 M --> F
```

Security, governance, audit, observability, DevOps, recovery and scalability apply across every layer.

## III. Financial data infrastructure

### 03. PSX market data engine
- API integration; listed company directory, profiles, sectors, market capitalization; KMI-30, KSE-100, KSE-30 and other supported indices.
- Historical OHLCV, intraday prices and market depth where licensed, daily open/close, volumes, market breadth, gainers/losers, trading activity.
- Historical index constituents, listings/delistings, suspensions, holidays, trading calendars, announcements, dividends, bonus shares, rights issues, splits and corporate-action adjustments.
- Shariah eligibility history and historical market snapshots.

### 04. Company report acquisition
- Discover company websites and investor relations pages; retrieve annual/quarterly reports, financial statements, announcements and investor presentations.
- Download and preserve PDFs; OCR scanned documents when needed; extract tables, financial values, management discussion, auditor reports, notes, risk disclosures and related-party transactions.
- Distinguish consolidated/standalone statements; track versions and restatements; deduplicate; detect new reports; retain original documents and page-level evidence.

### 05. Macroeconomic data
- SBP, IMF Pakistan, PBS, Ministry of Finance, World Bank and ADB sources.
- Interest rates, inflation, GDP, reserves, FX, current account, fiscal deficit, government debt, trade, imports/exports, remittances, FDI, budgets, taxes, energy tariffs, circular debt, monetary policy, forecasts and sovereign ratings.
- Preserve historical release dates and revisions.

### 06. News and alternative data
- News APIs, RSS, financial newspapers, official announcements, press releases, regulatory and international news.
- Oil, gas, gold, agricultural commodities, global indices, institutional and foreign investor flows where available, sector-specific alternative data.
- Source reliability, deduplication, event classification, company/sector identification, timestamps and multilingual processing where needed.

### 07. Data engineering and ETL
- Scheduled/event-driven ingestion, batch/streaming where appropriate, incremental synchronization and historical backfills.
- Cleaning, missing-value handling, duplicates, outliers, unit/currency normalization, identifier mapping, schema validation and statement reconciliation.
- Freshness, source conflicts, lineage, point-in-time storage, versioning, retries, dead-letter queues, quality scoring and licensing controls.
- Every material value retains source, publication/observation dates, currency, unit and transformation history.

### 08. Storage infrastructure
- PostgreSQL, time-series storage, object storage, knowledge graph, vector search, Redis, historical archives, user/organization data, transaction ledgers, ML features/artifacts, reports, prediction/decision history and audit logs.
- Backups, migrations, retention policies and access controls.

## IV. Financial intelligence engines

### 09. Fundamental analysis
- Balance sheet, income statement, cash flow and reconciliation; revenue, gross/operating/net profit, EPS, EBIT, EBITDA, operating cash flow, FCF, capex and working capital.
- ROE, ROA, ROIC, ROCE; gross/operating/net margins; current, quick and cash ratios; debt/equity, interest coverage and debt servicing.
- Asset/inventory/receivables turnover, cash conversion cycle, dividend payout and sustainability, earnings quality, revenue/earnings growth, CAGR, QoQ/YoY, multi-year trends, common-size statements, DuPont, peer and sector benchmarks.

### 10. Valuation
- DCF, FCFF, FCFE, WACC, CAPM, cost of equity/debt, terminal value, DDM, Gordon growth, residual income, earnings power value, asset-based/NAV and sum-of-parts.
- Comparables, P/E, P/B, P/S, PEG, EV/EBITDA, EV/EBIT, EV/Sales, historical multiples and sector-adjusted valuation.
- Intrinsic value, margin of safety, fair-value ranges, upside/downside, reverse DCF, sensitivity, bull/base/bear cases, Monte Carlo, assumption management and sector-specific model selection.

### 11. Investment methodologies
- Buffett: business quality, intrinsic value and margin of safety; Graham: defensive value; Lynch: growth at reasonable price; Fisher: long-term quality; Greenblatt: earnings yield and return on capital.
- Piotroski F-Score, Altman Z-Score, Beneish M-Score, Bogle diversification, Markowitz MPT, Fama-French factors, Black-Litterman.
- Compare methodologies; custom strategies and criteria; quality, value, growth, dividend, momentum, factor, defensive and Shariah investing; multi-factor scores, historical evaluation and applicability checks.
- Quantitative approximations inspired by these methods, not exact reproductions of investor judgment.

### 12. Sector-specific intelligence
- Banking, Islamic banking, oil/gas exploration and marketing, power, cement, fertilizer, textile, technology, pharmaceuticals, automobile, steel, consumer goods, insurance, real estate, telecom, chemicals, sugar and other PSX sectors.
- Specialized ratios, valuation models, risks, growth drivers, regulatory/commodity/currency exposure, economic sensitivity, competitive positioning and rules. Banks require capital adequacy, NPL and margin metrics rather than generic industrial ratios.

### 13. Technical analysis
- SMA, EMA, WMA, MACD, RSI, stochastic, ADX, ATR, Bollinger Bands, Fibonacci, VWAP, OBV, MFI, CCI, ROC, Ichimoku, Donchian, Keltner and Parabolic SAR.
- Support/resistance, trendlines, breakouts, candlestick patterns, price-volume relationships, momentum, trend strength, volatility, multiple timeframes, signal aggregation and historical evaluation.

### 14. Quantitative finance
- Returns/log returns, distributions, historical/annualized volatility, correlation, covariance, regression, beta, alpha, factors, Z-scores, significance, stationarity, cointegration, mean reversion, momentum and statistical arbitrage research.
- Market regimes, quantitative ranking, factor screening, Monte Carlo, probabilistic scenarios and strategy evaluation.

### 15. Macroeconomic intelligence
- Interest rates, inflation, FX, commodities, GDP, government policy, IMF, fiscal/monetary policy, taxation, energy, imports/exports, political/regulatory risks, sector rotation and economic cycles.
- Event detection, macro-to-sector and sector-to-company transmission, scenarios and risk scores. Treat economic relationships as conditional rather than guaranteed causal effects.

### 16. News intelligence
- Sentiment, named entities, company/sector identification, event extraction/classification, credibility, relevance, novelty, deduplication, severity, catalysts and earnings impact.
- Short/long-term impacts, contradictory news, rumor flags, historical event evaluation, event-triggered reassessment, portfolio news, daily summaries and alerts.

## V. AI architecture

### 17. Neural intelligence
- Candidate baselines: linear/logistic regression, Random Forest, XGBoost, LightGBM, CatBoost; neural networks, LSTM, GRU, TCN, time-series Transformers, TFT, financial NLP/embeddings, autoencoders, anomaly detection and ensembles.
- Return/direction/volatility/earnings forecasts, distress prediction, regime classification, sentiment, anomalies, opportunity ranking, risk probabilities, prediction intervals, uncertainty, multi-horizon forecasts, feature importance, calibration and out-of-sample evaluation.
- Select models based on measured performance, reliability and cost; do not implement every candidate blindly.

### 18. LLM intelligence
- Document understanding, Q&A, summarization, extraction, structured outputs, research planning, tool calling, comparisons, explanations, portfolio analysis, thesis/report drafting, contradiction detection and source-based reasoning.
- Context management, prompt versioning, provider abstraction, schema validation, token/cost monitoring and fallbacks. Critical calculations use verified tools, not generated arithmetic.

### 19. RAG
- Document ingestion, financial/table-aware chunking, embeddings, semantic/keyword/hybrid retrieval, metadata/company/period/point-in-time filters, reranking and graph-enhanced retrieval.
- Evidence selection, citations, page references, retrieval evaluation, unsupported claim detection, document access control and freshness.

### 20. Financial knowledge graph
- Entities: companies, subsidiaries, sectors, industries, directors, executives, shareholders, competitors, suppliers/customers where disclosed, reports, metrics, indicators, commodities, events, policies, regulators, methodologies and risks.
- Relationships: belongs to, competes with, owns, supplies, depends on, exposed to, affected by, reported in, regulated by, associated with, positive/negative correlation, potentially influences, contradicts and supports.
- Entity resolution, relationship extraction, temporal and evidence-backed edges, traversal, multi-hop reasoning, exposure mapping, event propagation, graph retrieval, consistency, confidence and snapshots.

### 21. Symbolic reasoning
- Explicit financial rules, conditional inference, constraints, formula validation, sector/methodology/risk/Shariah rules, data sufficiency, evidence requirements, contradictions, consistency, priority and conflict resolution.
- Rule versioning, reasoning traces, readable explanations, graph reasoning, scenarios, overrides and abstention.

### 22. Neuro-symbolic integration
- Integrate neural predictions, explicit financial knowledge and graph evidence in actual decisions; evaluate neural outputs against constraints; reconcile conflicting fundamental/technical/model signals.
- Detect unsupported conclusions, generate alternative scenarios, enforce evidence requirements, provide interpretable traces, calibrated confidence and abstention.
- Compare hybrid system against standalone neural and symbolic baselines. Co-location alone is not integration.

## VI. Autonomous intelligence

### 23. Agent architecture
- Supervisor: coordination; Data: retrieval/validation; Company Research: investigation; Fundamental: statements; Valuation: model selection; Quantitative: statistics/technicals; Neural: predictions; Macro: economic analysis; News: events; Knowledge: graph/document evidence; Symbolic: rules; Risk: exposures; Portfolio: holdings; Decision: integration; Verification: evidence/calculations; Reporting: research; Learning: outcomes; Monitoring: failures.
- These are logical roles, not a requirement for 18 separate LLM agents. Prefer deterministic tools where possible.

### 24. Orchestration
- Planning, decomposition, dynamic tool selection, tool registry, typed schemas, sequential/parallel execution, dependencies, workflow state, communication, context, task/research memory, checkpoints, retries, timeouts, recovery and cancellation.
- Resource/token/cost budgets, permissions, human approvals, traces, replay and performance monitoring.

### 25. Autonomous pipeline
- Observe markets → collect → validate → analyze → reason → verify → publish → observe outcomes → evaluate → improve.
- Scheduled synchronization, report discovery, event-triggered analysis, metric/valuation recalculation, forecasts, risk/portfolio monitoring, graph and thesis updates, morning/end-of-day/weekly/monthly reports, notifications, recovery, source health and outcome evaluation.

## VII. Investment decision infrastructure

### 26. Signal engine
- Buy/sell candidates, hold/review and abstain; fundamental, valuation, technical, macro, news, neural, quality, risk-adjusted and sector-relative scores.
- Composite ranking, horizons, calibrated confidence, expiry, versioning, change detection, history, conflict resolution, user constraints and thesis invalidation.
- Weights and thresholds must be empirically calibrated, not arbitrary production defaults.

### 27. Explainable investment output
- Company/ticker, price/timestamp, financial period, signal/horizon, fair value range, upside/downside, assumptions, fundamentals, technicals, forecast, macro, catalysts, risks, supporting and contradictory evidence, uncertainty, triggered rules, model versions, freshness, invalidation conditions and sources.
- Example (fictional): price PKR 200; fair value PKR 235–260; upside 17.5–30%; 12-month horizon; buy candidate subject to cash-flow and financing assumptions. Not actual investment advice.

### 28. Risk intelligence
- Company, market, liquidity, credit, FX, rate, inflation, commodity, political, regulatory, operational, distress, concentration, counterparty and model risks.
- Historical/parametric VaR, CVaR, drawdown, Sharpe, Sortino, Calmar, downside deviation, stress tests, historical/hypothetical scenarios, Monte Carlo and threshold alerts.

## VIII. Self-learning and evaluation

### 29. Controlled learning
- Store predictions/recommendations, collect actual outcomes, measure errors, evaluate signals/models/methodologies and market regimes.
- Detect data/concept drift and degradation; trigger candidate retraining, hyperparameter optimization, feature selection, ensemble weighting and confidence recalibration.
- Verified analyst feedback, champion/challenger, registry, versioning, shadow deployment, approval, rollback and audit history.
- Never freely rewrite production rules/code or deploy unvalidated models.

### 30. Backtesting
- Historical strategy/signal replay, point-in-time data, historical constituents, corporate actions, fees, slippage, liquidity and realistic execution.
- Rebalancing, walk-forward/rolling/out-of-sample testing, benchmarks and buy-and-hold, returns, risk-adjusted returns, drawdown, turnover, trade statistics and reports.
- Prevent survivorship bias, look-ahead bias, leakage and overfitting.

### 31. Evaluation framework
| Component | Metrics |
|---|---|
| Data | Accuracy, completeness, freshness |
| Finance | Numerical correctness against references |
| Forecasts | MAE, RMSE, directional accuracy |
| Classification | Precision, recall, F1 |
| Probabilities | Calibration, Brier score |
| Retrieval | Recall@K, precision@K |
| LLM | Factual accuracy, evidence support |
| Rules | Consistency, violations |
| Graph | Entity/relationship accuracy |
| Signals | Benchmark-adjusted returns, drawdown |
| Agents | Success, retries, latency |
| Learning | Out-of-sample improvement |
| Platform | Availability, throughput, latency |
| Commercial | Analyst time saved, retention |

## IX. Customer-facing application

### 32. Public website
- Premium animated homepage, floating dashboard previews, interactive charts, feature showcases, demo videos/player, interactive walkthrough, how-it-works, intelligence/portfolio/AI feature pages, enterprise solutions, pricing, insights/blog, about, contact, demo booking, FAQs/help, newsletter/waitlist, genuine testimonials, privacy/terms/risk disclosures, responsive design, SEO, social metadata, analytics and accessibility.

### 33. Authentication and accounts
- Signup, verification, login, password recovery/reset, Google and optional Microsoft login, MFA, sessions/devices/logout, profiles/images, preferences, notifications, investment preferences, risk questionnaire, horizon, onboarding/tour, export/deletion, consent, RBAC, organizations and security history.

### 34. Investment terminal
- Personalized dashboard, indices, live/delayed data with timestamps, heatmap, sectors, breadth, gainers/losers, active stocks, search, command palette, watchlists, news, economic/corporate calendars, opportunities, risk alerts, AI summaries, customizable widgets/layouts, charts, comparison tables, dark/light and mobile/tablet support.

### 35. Company workspace
- Overview, business/profile, management/shareholders, historical performance/charts, statement explorer (income/balance/cash flow), ratios/trends, strength/quality, intrinsic value and comparisons, technicals, forecasts, news/macro exposure, dividends, announcements, sector/peers, graph, risks, thesis, signals, original report viewer, AI assistant and downloadable research.

### 36. Stock screener
- Fundamental, technical, quantitative, valuation, dividend, growth, value, quality, momentum and risk filters; sector, market cap and Shariah filters; Buffett/Graham/Piotroski presets, custom criteria, rankings, saved screeners, alerts, historical evaluation and exports.

### 37. Valuation lab
- Interactive DCF, growth/margin assumptions, WACC/cost of capital, terminal growth, dividend/comparables, model comparison, bull/base/bear, sensitivity, Monte Carlo, intrinsic value visualization, margin of safety, reverse DCF, saved scenarios/history and exports.

### 38. Quant and backtesting lab
- Strategy builder, indicators/fundamental/factor filters, dates, benchmark, capital, costs, rebalance frequency, execution, performance, equity/drawdown curves, trades, risk, comparisons, saved strategies, walk-forward and exports.

### 39. AI research assistant
- Chat and floating assistant, company/portfolio-aware conversations, natural language, comparisons, deep research, documents, calculation tools, macro/news, theses, risk, citations, progress/status, structured responses, history, saved sessions, reports/exports, feedback and plan limits.

## X. Personal and institutional portfolios

### 40. Portfolio management
- Multiple named portfolios, cash balance/deposits/withdrawals, manual buy/sell, historical CSV/Excel import, editing/reconciliation, holdings, average cost/cost basis, value, realized/unrealized P&L, daily/history, time- and money-weighted returns.
- Dividends/reinvestment, fees, corporate actions, cash/sector/company/asset allocation, benchmarks, charts, journal/notes, permissioned sharing, paper portfolios, simulation and exports.

### 41. AI portfolio intelligence
- Personalized analysis, company quality, health score, diversification, concentration, correlations, sector/macro/FX/commodity exposures, risk-adjusted performance, stress tests, dividend projections.
- Optimization, efficient frontier, minimum variance, maximum Sharpe, risk parity, Black-Litterman, user constraints, rebalancing suggestions, scenarios, goals, event impacts, personalized research, alerts and automated reviews.

### 42. Institutional workspace
- Organizations, members, admins/analysts/managers/read-only roles, shared portfolios/watchlists/reports, collaborative research/notes, review/approval, settings, custom rules/templates, API access, usage reporting, billing, tenant isolation and enterprise audits.

## XI. Reports and communication

### 43. Research reports
- Daily/weekly/monthly market research; company, fundamental, valuation, technical, macro, sector, opportunities, portfolio performance/risk, backtest, event impact, earnings, dividends and custom institutional reports.
- Branded PDF, Excel/CSV, scheduling, versions, citations, approval and email delivery.

### 44. Alerts
- Price/volume/technical/valuation, announcements/reports/dividends, signal changes, portfolio risk/concentration, macro/IMF/SBP, watchlists/screeners, reports, subscriptions and system alerts.
- In-app, email, browser push and optional mobile push; frequency preferences, deduplication and history.

## XII. SaaS business infrastructure

### 45. Subscriptions
- Free: limited market/research and basic portfolio; Investor: advanced valuation, portfolios and AI; Professional: full research, risk and backtesting; Enterprise: teams, custom workflows, API and support.
- Configurable monthly/annual plans, trials, feature entitlements, usage limits (AI/reports/portfolios/API/seats), upgrades/downgrades, renewals/cancellation, grace periods, coupons/discounts, custom pricing, history and billing portal.
- Earlier illustrative pricing: Investor PKR 1,999/month; Professional PKR 5,999/month; annual 20% discount; enterprise custom. Not validated pricing.

### 46. Payments
- Stripe if eligible, alternative provider abstraction, hosted checkout, confirmation, signed webhooks, idempotency, recurring billing, invoices/receipts, failures/retries, refunds, synchronization, taxes/currencies, history, revenue analytics, sandbox testing and reconciliation.
- Activate only after product validation and merchant/legal eligibility review.

## XIII. Administration

### 47. Super admin dashboard
- Users, active/new users, subscriptions, MRR/ARR, churn, growth, AI/API usage, infrastructure/database/pipeline health, model performance, failures, alerts and activity.

### 48. User and organization administration
- Directory/search/filter, activation/suspension/verification, roles/permissions, organizations/members, subscription assignment, limits, security review, activity, audit and privacy requests.

### 49. Financial data administration
- Sources/API/scraper configuration, companies/sectors/indices, reports/actions/indicators/news, quality, missing/conflicting data, correction workflows, manual sync/backfill, version history and source health.

### 50. Pipeline administration
- Workflow directory, schedules, runs, status/history, failure inspection, retry/cancel/pause/resume, queues, dependencies, logs, resource use, performance, freshness and configuration versions.

### 51. AI administration
- Model registry, performance/versions, training/evaluation/comparison, champion/challenger, drift, retraining, approval/rollback, providers/prompts/agents/tools, token/cost tracking, rules, graph, safety and feedback.

### 52. SaaS and content administration
- Plans, payments, invoices, refunds, coupons, revenue, website/homepage/features, demo videos, blog/FAQ/legal content, notification/email templates, support tickets, feedback, feature flags, global settings and audit logs.
- All released admin pages must be functional, authorized, validated and audited; no dummy actions or fabricated production metrics.

## XIV. Design system

### 53. UI/UX engineering
- Premium FinTech identity, brand colors, typography, tokens, grids, reusable components, dark/light modes, floating navigation, animated previews, smooth transitions, charts, tables, filters, search, modals, dropdowns, tooltips, metric cards.
- Skeletons, empty/error/success states, keyboard navigation, accessible forms, mobile/tablet/desktop, onboarding/tutorials, embedded demos, reduced motion and frontend performance.
- Product inspirations: Bloomberg, TradingView, Morningstar, FactSet and FinChat; not claims of equivalent scale.

## XV. Software engineering architecture

### 54. Proposed technology stack
| Layer | Candidate |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI / motion | Tailwind CSS, shadcn/ui, Motion |
| Charts | TradingView Lightweight Charts, Apache ECharts |
| Backend | Python, FastAPI, Pydantic |
| ORM / migrations | SQLAlchemy, Alembic |
| Database | PostgreSQL; TimescaleDB if justified |
| Vector / graph | pgvector; Neo4j or PostgreSQL graph representation |
| Cache / objects | Redis; S3-compatible storage |
| Orchestration / jobs | Prefect; Celery or compatible workers |
| Scraping | Scrapy, Playwright, BeautifulSoup |
| Documents | PyMuPDF, Docling, OCR where required |
| Finance | NumPy, Pandas, SciPy, CVXPY, PyPortfolioOpt |
| ML / deep learning | scikit-learn, XGBoost, LightGBM, PyTorch |
| Agents / rules | LangGraph or custom; Python rules, graph reasoning, optional Z3 |
| Model tracking | MLflow |
| Auth / payments | Auth.js or OIDC; Stripe or supported alternative |
| Tests | Pytest, Vitest, Playwright |
| Monitoring | Prometheus, Grafana, Sentry, OpenTelemetry |
| Deployment | Docker, GitHub Actions, managed Linux/cloud, Terraform when needed |

### 55. Repository architecture
```text
ns-afia/
  apps/{website,terminal,admin,api}/
  packages/{ui,types,api-client,configuration}/
  backend/{core,auth,users,organizations,market,companies,financials,portfolios,subscriptions,billing,notifications,reports,admin}/
  data_platform/{connectors,scrapers,extractors,transformations,validators,pipelines}/
  intelligence/{fundamentals,valuation,technical,quantitative,macro,news,forecasting,risk,knowledge_graph,symbolic,neuro_symbolic,decisions}/
  agents/{orchestrator,workflows,tools,memory,verification}/
  learning/{features,training,evaluation,drift,registry,deployment}/
  backtesting/
  workers/
  migrations/
  infrastructure/
  monitoring/
  tests/
  scripts/
  docs/
  .github/
  docker-compose.yml
  pyproject.toml
  README.md
```
Conceptual target; consolidate boundaries after audit rather than duplicating application/backend ownership.

### 56. Financial tool registry
- Each function: ID/name/description/category, input/output schemas, required data, applicable sectors/periods, formula, assumptions, validation, errors, source requirements, tests, version, execution cost, permissions and agent tool definition.
```python
@financial_tool(name="calculate_intrinsic_value_dcf", category="valuation",
                version="1.0.0", applicable_sectors=["non_financial"])
def calculate_intrinsic_value_dcf(financial_data, growth_assumptions,
                                  discount_rate, terminal_growth):
    ...  # illustrative interface, not implemented code
```

### 57. API architecture
- Versioned REST/OpenAPI; market/company/finance/valuation/AI/portfolio/risk/backtest/report/subscription/admin APIs, webhooks, WebSocket or SSE.
- Authentication/authorization, institutional keys, rate limits, validation, pagination/filtering/sorting, consistent errors, idempotency, tracing, usage and backward compatibility.

## XVI. Security and governance

### 58. Application security
- HTTPS, password hashing, sessions, MFA, RBAC, tenant isolation, object authorization, validation, SQL injection/XSS/CSRF prevention, CORS, rate/brute-force limits, secrets, encryption at rest/in transit, upload validation, malicious documents, SSRF protection, dependency scanning, audit, security tests, encrypted backups and incident response.

### 59. AI security
- Prompt injection defenses, untrusted external documents, tool permissions, unauthorized execution prevention, financial privacy, cross-user leakage prevention, structured output validation, evidence, unsupported claims, budgets/timeouts, approvals, no autonomous production code/rule modification, validated model deployment, audit, versions, uncertainty and abstention.

### 60. Financial governance
- PSX/data/report/news licensing and redistribution; investment recommendation and SECP regulatory assessment; risk disclosures, suitability where applicable, research vs personalized advice, consent/privacy/retention, recommendation history, transparency, conflicts, subscription/payment compliance.
- No guaranteed returns or autonomous real-money trading initially. Disclaimers do not substitute for legal review.

## XVII. Testing and reliability

### 61. Testing
- Unit, financial formula/reference, extraction/validation, API/database, integration, agents/rules/graph/neural/RAG, end-to-end, frontend/browser/mobile, authentication/authorization, subscription/payment webhooks, admin, regression, performance/load/stress, security, recovery, backup restoration and user acceptance.

### 62. Observability
- Central structured logs, API latency/errors, DB/workers/queues, scraper/pipeline health, freshness, model performance, inference latency, tokens/costs, user/subscription analytics, resources, tracing, escalation, incidents, SLOs and operational dashboards.

### 63. DevOps
- Local Docker development, configuration, dev/test/staging/production, CI, tests, quality/type checks, scanning, image builds, deployments, migrations, secrets, domains/TLS, reverse proxy/CDN, backups, disaster recovery, rollback, flags, versions, health checks and infrastructure cost monitoring.

## XVIII. Scalability

### 64. Architecture evolution
- Start modular monolith with separate frontend and workers; grow distributed ingestion/document/AI/analysis workers; extract selective microservices only when justified; enterprise distributed architecture later.
- Horizontal API/worker scaling, indexes, query optimization, pooling, replicas, partitioning, caching/shared calculations, async jobs, batch/GPU inference when justified, load balancing, object storage, tenant isolation, quotas, autoscaling, multi-market/currency/language and regional deployment.
- Avoid premature Kubernetes and unnecessary distributed complexity.

## XIX. Master development roadmap
| Phase | Deliverable |
|---|---|
| 00 | Audit KMi-30; reusable code, dependencies, gaps |
| 01 | Engineering foundation, schemas, contracts, CI/CD, security |
| 02 | PSX/report data platform, ETL, validation |
| 03 | Fundamentals, valuation, methodologies, technical/quant tools |
| 04 | News, IMF, SBP, macro and exposure analysis |
| 05 | Knowledge graph, RAG, evidence |
| 06 | Neural and symbolic AI, hybrid reasoning, uncertainty |
| 07 | Autonomous orchestration, verification, reports |
| 08 | Portfolio ledger, analytics, risk and optimization |
| 09 | Backtesting, drift, evaluation, controlled retraining |
| 10 | Professional terminal, assistant, screeners and portfolio UI |
| 11 | Public website, demos, onboarding, subscription/billing |
| 12 | Functional administration |
| 13 | Production hardening, security, monitoring, recovery |
| 14 | Commercial pilot, institutional feedback and improvements |

## XX. Release strategy
| Version | Milestone |
|---|---|
| V0.0 | Existing KMi-30 |
| V0.1 | Reliable data |
| V0.2 | Fundamentals and valuation |
| V0.3 | News, macro, quant |
| V0.4 | Graph and RAG |
| V0.5 | Neuro-symbolic intelligence |
| V0.6 | Autonomous agent |
| V0.7 | Portfolio and risk |
| V0.8 | Backtesting and learning |
| V0.9 | Professional terminal |
| V1.0 | Commercial pilot-ready |
| V1.1 | Subscription/payment activation |
| V1.2 | Institutional workspace |
| V2.0 | Expanded markets and scale |

- P0: data, finance, valuation, hybrid reasoning, autonomy, evidence.
- P1: portfolio, risk, backtesting, learning, interface, core admin.
- P2: marketing, demos, subscriptions, payments, institutional workspace.
- P3: enterprise expansion and international markets.
- December target: validated end-to-end vertical slice, not all commercial features. Actual schedule depends on audit.

## XXI. Definition of done
- [ ] Defined functionality and acceptance criteria
- [ ] Working production-quality implementation
- [ ] Correct financial calculations where applicable
- [ ] Validated input/output schemas
- [ ] Real database/API integration
- [ ] Functional frontend interactions
- [ ] Authentication and authorization
- [ ] Error handling and recovery
- [ ] Evidence and traceability
- [ ] Automated tests
- [ ] Security review
- [ ] Performance evaluation
- [ ] Logging and monitoring
- [ ] Technical documentation
- [ ] Deployment verification

## Architecture decisions and next steps
- Modular monolith first; PSX first; deterministic finance before generated explanations; meaningful hybrid intelligence; controlled learning; autonomous research rather than trading; centrally shared financial intelligence; tenant boundaries and entitlements early; incremental end-to-end delivery.
- Audit existing repository: https://github.com/azwar-ml/KMi-30. Reported existing capabilities include PSX API, regular updates, listings, company report scraping, financial analysis/valuation and news/IMF integration; implementation status remains unverified.
- After audit, produce PRD, system architecture specification, database/API specification, engineering backlog and development tracker.
- Blockers: repository access, source licensing, financial regulatory review, payment merchant eligibility, empirical model validation and resource/time constraints. Full scope exceeds a one-month effort for a small team.
- All technologies, pricing, architecture boundaries, model choices and release ordering are proposals subject to audit and validation.
