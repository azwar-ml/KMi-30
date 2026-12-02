# Deployment and DevOps

Local prototype with incomplete deployment scaffolding. Compose defines PostgreSQL 16, Redis 7, API and frontend. Backend Dockerfile uses Node 18 Alpine, npm ci, Nest build, Prisma generate and a /health probe. Build context is ./backend while Dockerfile COPY instructions assume repository root. Frontend Dockerfile is absent. Lockfiles are ignored and npm ci depends on them. The API service mounts the host dist over image output, allowing stale host artifacts to control startup. Compose starts dependencies without a DB readiness condition. Health status can report healthy despite degraded dependencies.

No tracked CI/CD, migrations directory, proxy/TLS config, backup/restore runbook, separate environments, release tags or deployment evidence was found. Git history is a single initial commit. Existing docs are historical claims. The local installed environment includes artifacts under dist and .next whose provenance is not established. Docker was unavailable in PATH. No deployment or migration was attempted.

Prisma schema verification attempted to fetch a missing engine through the sandbox proxy and was blocked. Existing generated Prisma client could be loaded for the isolated startup probe.
