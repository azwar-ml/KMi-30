# Open questions and blockers

- Which market data and corporate reporting providers are authorized for historical acquisition, attribution and redistribution?
- Which Shariah standard and effective dates apply, and how should missing data, sector differences and official eligibility be represented?
- Which deployed schema and seed history exist beyond the Prisma file? An isolated local database and Redis would enable read-only contract and readiness checks.
- Where did the existing dist and .next artifacts originate? Establish build reproducibility from tracked dependencies.
- What are the expected provider schemas, limits, timeouts and auditability requirements for PSX, news, macro and Gemini?
- What is the desired canonical dashboard URL and client contract? Both roots currently resolve to the same URL.
- What additional operational documentation, validation fixtures or licensed source samples exist outside the repo?
- Browser visual verification, Redis/PostgreSQL integration and external provider behavior remain unverified. No dependency installation, migration or external job was required to record these limitations.
