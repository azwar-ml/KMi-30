# Portfolio, SaaS and administration

AuthController and AuthService provide registration and login over Prisma, bcrypt and JWT. JwtStrategy supplies the request identity from bearer payload and RolesGuard evaluates route role metadata. Frontend Zod handles form input checks. There is no password reset, MFA, refresh/revocation, OAuth, verified identity or server session store. Browser storage holds the token and user state. No organization or tenant dimension was located.

Subscription records and tier enum exist in Prisma. No entitlement enforcement, Stripe, checkout, payment webhook, invoicing or billing management found. SavedMemo and UserAlert schema show persistence intent with no corresponding API/UI workflows. Admin page supports ingestion triggers, audit and log UX. There is no account or organization admin CRUD, content tooling, model administration, pipeline controls or immutable administrative audit trail. Scraper logs and latency read handlers provide operational telemetry.

No portfolio creation, ownership, holdings, trades, cash, cost basis, realized/unrealized P&L, dividend ledger, performance attribution, benchmark comparison, risk, imports, transactions or institutional workspaces were found. Dashboard numbers and company views do not establish portfolio accounting.
