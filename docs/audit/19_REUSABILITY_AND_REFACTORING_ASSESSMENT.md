# Reusability and refactoring assessment

| Area | Reusable evidence | Dependency to preserve or issue to resolve |
| --- | --- | --- |
| Frontend | Terminal layout, query provider, sidebar, auth forms, visualization components | Restore route uniqueness, align API types and test loading/error/empty interactions. |
| Backend | Nest modules, controllers, Prisma DI and auth boundaries | Preserve routes or version them deliberately. Validate guards, request payloads and status contracts. |
| Market data | Service split between fetching, storage and presentation | Preserve source/date semantics explicitly. Keep simulated values out of production data and verify official provider coverage. |
| Financial rules | Three existing ratio checks and isolated DCF component | Confirm authoritative standards, periods, sector scope and unknown handling before reuse in decisions. |
| AI | Gemini adapter and stored memo concept | Establish provenance, grounded outputs, validation, quota control and repeatable evaluation. |
| Persistence | Company, membership, price, account and log schema | Preserve relational identities and date uniqueness during any later migration. Decide period/version lineage and migration strategy first. |

Frontend and backend are physically distinct. Ingestion, rules, memo generation and orchestration are colocated under stocks, with database access repeated across services. No independently organized workers, dataset or model layer, and root documentation mixes implementation claims with targets. Consider source contract and test baselines before moving files. These are decisions for a later phase.
