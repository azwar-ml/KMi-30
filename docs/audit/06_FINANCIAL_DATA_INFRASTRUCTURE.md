# Financial data infrastructure

| Acquisition | Inputs and response assumptions | Persistence and cadence | Verification and limitations |
| --- | --- | --- | --- |
| Live, DataEngineService.fetchLivePrices (39) | Ten hardcoded symbol/OHLCV records timestamped now | Cache 60s, ScraperLog, manual sync daily Price upsert | MOCK. Invalid OHLC examples include opens outside high/low. Source logged as PSX API. |
| Optional bridge, MockPSXApiService.fetchLivePrices (178) | Configured URL, expects price payload with fallback fixtures | No independently verified bridge, and active DataEngine live path reads its own fixture | EXPERIMENTAL. No first-party Python files. |
| Historical, DataEngineService.fetchHistoricalData (125) | Configurable base plus /historical, symbol and days (365 default), expects array of OHLCV and dates | Synchronous per-symbol manual sync, log and per-company/date upsert | IMPLEMENTED_UNVERIFIED. No response schema, market calendar, timezone or corporate-action adjustment. |
| Constituents, DataEngineService.fetchPSXHeaderZip (178) | PSX downloadable ZIP, binary HTTP response, member names resembling KMI-30 or KSE-30, split rows and first three fields | Manual, upserts Company and first 30 as KMI-30 with rank and equal weight | PARTIAL. Mixes index candidates and assumes simple CSV. No membership history. |
| Company/sector and indices | Company static/schema fields and ranked membership | Prisma reads for list/detail. KSE30Index declared | PARTIAL. No verified comprehensive profile coverage or official weights. |
| News and macro | DataSourcesService request and fallback logic | Request-time, no dedicated persistence | See analysis below. |

Source and endpoint shapes above describe repository code. Endpoint availability, actual history, license and redistribution rights remain unverified. No licensed live source, dividend or corporate-action feed, historical constituents, market calendar, announcements feed or market cap acquisition was found. No scheduled update, provider backoff, generic row schema validation or quarantining. The price writer normalizes using host-local date, skips unknown companies and catches whole-batch failures, potentially leaving partial writes while the caller reports a fetched count. Source and adjustment metadata are absent from Price.

## Report acquisition and statement processing

No company website discovery, investor-relations crawler, annual or quarterly report fetcher, PDF storage, OCR, statement/note or table extraction, report deduplication or versioning was located. The ZIP parser handles index lists. CompanyFundamental contains finance fields but no report ID, period lineage, page or extraction confidence. Seed or manually loaded figures cannot be traced to filing pages through the schema.

## News and macro

DataSourcesService.fetchPSXNews (44) calls NewsAPI /v2/everything with PSX and selected sector terms, newest first, English, page size 20 and a key. Maps articles to headline, description, source, URL, publication date, sentiment and relevance, with literal articles on failure. Frontend useMarketNews adds another fallback. fetchIMFIndicators (82) attempts a Pakistan indicators request with GDP/CPI/trade identifiers. Both branches return constants and success can assign the current timestamp to static values. DataEngineService.syncMacroData (241) logs around a placeholder, and syncNewsHeadlines (258) can fetch but discards results. No SBP, RSS, authenticated source credibility, entity resolution, economic causal rules, event-driven workflow, persistent news history, or verified regulator, FX, interest-rate, commodity or global market feed was found.
