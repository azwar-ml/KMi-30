# Public website architecture

The public site lives in apps/web/src/app/(marketing) using Next App Router. Public pages share a sticky header, mobile navigation, contrast-aware theme control, footer and design CSS. Content pages use an explicit static slug inventory. Pricing, contact and demos are small client components. The homepage is independent of private terminal data and does not redirect anonymous users.

## Routes

- Marketing: /, /product, /features, /technology, /solutions, /solutions/investors, /solutions/analysts, /solutions/institutions, /solutions/researchers, /markets, /pricing, /demo, /about, /contact, /faq, /resources, /privacy, /terms and /risk-disclosure.
- Account entry: /login, /register, /verify-email, /passwordless, /forgot-password and /reset-password.
- Private: /terminal, /dashboard, /market-overview, /support, /news, /shariah, /health, /ai-committee, /onboarding, /account and /settings.
- Admin: /admin and /admin/inquiries. Backend authorizes inquiry and account reviews independently.

The original root terminal is available at /terminal. Interactive market data moved to /market-overview, and the prior terminal FAQ moved to /support. Public /markets describes coverage without inventing live quotes. /faq supplies public FAQs. Real portfolio, watchlist and billing routes are reserved for future implementations.

## Data and discovery

Showcase charts and portfolio concepts use original static fixtures and are labeled illustrative. Pricing is provisional and has no payments. Contact uses POST /public/inquiries, server validation, consent, throttling, and a hidden spam field. It reports success only after the database accepts the record. Production should configure NEXT_PUBLIC_SITE_URL for canonical URLs, sitemap and Open Graph metadata. Private routes are noindex and excluded from sitemap. With no configured public site origin, robots defaults to disallowing crawling. Legal notices are drafts.
