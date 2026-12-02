# Changelog

## Unreleased

- Added the NS-AFIA marketing website, original branded visuals, verified account flows, personalized onboarding and restricted inquiry review. See [Phase 02A](development/PHASE_02A_WEBSITE_AND_AUTH.md).

- Phase 01C adds frozen pnpm installs, CI, coordinated startup and clearer admin and session behavior. See [operational closure](development/PHASE_01C_OPERATIONAL_CLOSURE.md).

- Phase 01B contained synthetic quote writes, corrected Shariah evidence handling, and stabilized startup, authentication and web contracts.
- Added a verified Prisma baseline, explicit local administrator tooling and controlled financial and HTTP tests. See [Phase 01B](development/PHASE_01B_STABILIZATION.md).

- Moved the Next.js and NestJS applications into `apps/` and centralized the Prisma schema and seed scripts under `database/`.
- Added workspace, service, shared package and infrastructure directories for NS-AFIA.
- Resolved the conflicting root routes by keeping the terminal at `/` and exposing the alternate dashboard at `/dashboard`.
