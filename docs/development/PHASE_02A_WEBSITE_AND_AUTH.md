# Phase 02A website and authentication

This phase introduces public brand and marketing routes, original still and motion media, interactive demonstration, provisional pricing, an inquiry form and a premium authentication layout. Verification, passwordless sign-in, password reset, account settings, a resumable onboarding wizard and restricted admin contact/account review are integrated with NestJS and Prisma. No payment, live market ingestion, autonomous trading, or portfolio accounting was activated.

## Run and verify

- From the workspace root run pnpm install --frozen-lockfile and pnpm dev. The existing Windows default pair is frontend 3100 and API 8100.
- Verify against a disposable database by deploying Prisma migrations, generating the client and using the local outbox instructions. Use scripts/test-phase02a.cjs only against the disposable target named in its guard.
- Existing database migration and production provider activation require owner approval. The migration was not applied to the existing database.
- See [website routes and deployment](../architecture/PUBLIC_WEBSITE_ARCHITECTURE.md), [authentication](../architecture/AUTHENTICATION_ARCHITECTURE.md), [Google setup](GOOGLE_OAUTH_SETUP.md), [email setup](EMAIL_PROVIDER_SETUP.md), [design tokens](../design/DESIGN_SYSTEM.md) and [asset registry](../design/MEDIA_ASSET_REGISTRY.md).

## Implementation inventory

| Area | Files |
| --- | --- |
| Public routes and discovery | apps/web/src/app/(marketing), app/robots.ts, app/sitemap.ts, root metadata and middleware |
| Brand/media and reuse | apps/web/src/components/public-site, apps/web/src/styles/public-site.css, account.css, app/icon.svg, public/images and public/videos |
| Protected and identity pages | apps/web/src/app/(auth), (terminal)/account, (terminal)/settings, (workspace)/terminal and onboarding, admin inquiries, the shared guards and sidebar |
| Browser session and transport | apps/web/src/context/AuthContext.tsx, apps/web/src/lib/api.ts |
| API | apps/api/src/modules/auth, main.ts |
| Persistence | database/prisma/schema.prisma and 20261202010000_verified_accounts |
| Verification | apps/api/tests/http-contract.spec.js, scripts/test-phase02a.cjs, strict web type-check config |
| Documentation | README, development log, known issues, repository map, development guide, changelog, new architecture, design and provider setup records |

## Boundaries

Public market data remains a description of coverage. Portfolio, autonomy and integrated neuro-symbolic research are concepts. Account settings save preferences and provide a request path for deletion. Full account suspension and event audit management, anonymous production telemetry, legal review, plan entitlements and refresh-token rotation remain open.

## Verification

| Check | Result |
| --- | --- |
| Clean Next.js production build and loopback HTTP | Passed. All 25 public routes returned 200 and all 13 protected routes redirected to login. The poster returned 200, video byte ranges returned 206, an unknown route returned 404, and the sitemap excluded protected routes. |
| Chrome | Inspected the homepage screenshot, checked annual pricing actually updates displayed totals, and followed the anonymous terminal redirect to the rendered login form. Full breakpoint coverage and a repository screenshot set remain open. |
| Disposable PostgreSQL and NestJS | Both migrations applied, Prisma schema diff was empty, and client generation succeeded. The existing database was untouched. |
| `node scripts/test-phase02a.cjs` against the disposable API | Verified signup and local outbox, OTP expiration, resend and replay controls, passwordless sign-in, password reset, session revocation, onboarding and preferences persistence, contact storage and administrative access restrictions. |
| Provider and authenticated-browser journeys | Google-disabled behavior verified. Live Google and Resend require configured credentials. Authenticated flows were exercised at the HTTP boundary. |

Prisma generation in the working tree hit a Windows file lock on the engine DLL. Generation passed in an isolated workspace while existing services remained running.
