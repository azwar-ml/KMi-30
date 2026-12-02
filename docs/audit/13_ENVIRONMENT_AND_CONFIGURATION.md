# Environment and configuration

| Variable | Present by name | Consumers | Required / optional | Sensitive |
| --- | --- | --- | --- | --- |
| API_URL | .env.example, .env, backend/.env, frontend/.env | backend/src/main.ts:33 | Conditional or runtime default | false |
| WEB_URL | .env.example, .env, backend/.env, frontend/.env | backend/src/main.ts:17 | Conditional or runtime default | false |
| PORT | .env.example, .env, backend/.env, frontend/.env | backend/src/main.ts:30 | Conditional or runtime default | false |
| NEXT_PUBLIC_API_URL | .env.example, .env, backend/.env, frontend/.env | frontend/src/context/AuthContext.tsx:64, frontend/src/context/AuthContext.tsx:98, frontend/src/lib/api.ts:3 | Conditional or runtime default | false |
| DATABASE_URL | .env.example, .env, backend/.env, frontend/.env | backend/prisma/schema.prisma:9 | Required by Prisma | true |
| JWT_SECRET | .env.example, .env, backend/.env, frontend/.env | backend/src/auth/auth.module.ts:18, backend/src/auth/jwt.strategy.ts:21 | Conditional or runtime default | true |
| JWT_EXPIRATION | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| GEMINI_API_KEY | .env.example, .env, backend/.env, frontend/.env | backend/src/health/health.service.ts:48, backend/src/stocks/intelligence.service.ts:38 | Conditional or runtime default | true |
| GEMINI_MODEL | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| PSX_API_URL | .env.example, .env, backend/.env, frontend/.env | backend/src/stocks/mock-psx-api.service.ts:171 | Conditional or runtime default | false |
| PSXDATA_API_URL | .env.example, .env, backend/.env, frontend/.env | backend/src/stocks/data-engine.service.ts:129 | Conditional or runtime default | false |
| NEWS_API_KEY | .env.example, .env, backend/.env, frontend/.env | backend/src/stocks/data-engine.service.ts:262, backend/src/stocks/data-sources.service.ts:37 | Conditional or runtime default | true |
| IMF_API_URL | .env.example, .env, backend/.env, frontend/.env | backend/src/stocks/data-sources.service.ts:38 | Conditional or runtime default | false |
| LOG_LEVEL | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| NODE_ENV | .env.example, .env, backend/.env, frontend/.env | frontend/src/app/error.tsx:63 | Conditional or runtime default | false |
| ENABLE_SCRAPER | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| ENABLE_ML_TRAINING | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| ENABLE_GEMINI_MEMOS | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| ENABLE_SHARIAH_AUDIT | .env.example, .env, backend/.env, frontend/.env |  | No application consumer found | false |
| REDIS_URL | .env.example, .env, backend/.env, frontend/.env | backend/src/cache/cache.module.ts:16 | Conditional or runtime default | true |
| REDIS_HOST |  | backend/src/cache/cache.module.ts:30 | Conditional or runtime default | false |
| REDIS_PORT |  | backend/src/cache/cache.module.ts:31 | Conditional or runtime default | false |
| REDIS_PASSWORD |  | backend/src/cache/cache.module.ts:32 | Conditional or runtime default | true |

Nest loads ../.env relative to its working directory (app.module.ts:18). Compose injects a separate environment. Next exposes NEXT_PUBLIC_API_URL to browser bundles. Axios supplies a localhost fallback while AuthContext interpolates the variable directly. JWT uses an unsafe fallback and hard-coded expiry. REDIS_URL selects the Redis branch, otherwise memory is used. The example config declares feature flags without corresponding runtime checks. GEMINI_MODEL is declared while the generation endpoint hard-codes its model. IMF_API_URL is read but the fetch URL is hard-coded. No separate verified test, staging, or production environment was found. dotenv files contain shared configuration names across frontend/backend. Use of the frontend copies for server credentials is unnecessary.

## Purpose and defaults

| Variable | Purpose | Default behavior | Applies to |
| --- | --- | --- | --- |
| API_URL | API location advertised in backend log | localhost default | Backend, infrastructure or template only |
| WEB_URL | Allowed UI origin | localhost frontend | Backend, infrastructure or template only |
| PORT | Nest listener port | 3000 | Backend, infrastructure or template only |
| NEXT_PUBLIC_API_URL | Browser API base | Axios localhost; AuthContext none | Browser build and runtime |
| DATABASE_URL | Prisma connection | none in schema | Backend, infrastructure or template only |
| JWT_SECRET | Bearer signing and validation | built-in development fallback | Backend, infrastructure or template only |
| JWT_EXPIRATION | Intended signing lifetime | Auth module uses fixed 24h | Backend, infrastructure or template only |
| GEMINI_API_KEY | Gemini credentials and ping gating | absent disables real generation or triggers fallback | Backend, infrastructure or template only |
| GEMINI_MODEL | Intended model selector | provider URL uses fixed model | Backend, infrastructure or template only |
| PSX_API_URL | Optional bridge URL | local bridge | Backend, infrastructure or template only |
| PSXDATA_API_URL | Historical API base | fixed provider URL | Backend, infrastructure or template only |
| NEWS_API_KEY | News provider credentials | empty or skipped depending on service | Backend, infrastructure or template only |
| IMF_API_URL | Intended macro API base | configuration ignored by hardcoded endpoint | Backend, infrastructure or template only |
| LOG_LEVEL | Intended runtime configuration | No active consumer seen | Backend, infrastructure or template only |
| NODE_ENV | Development-only error details | framework supplied | Backend and frontend framework mode |
| ENABLE_SCRAPER | Intended feature toggle | No active consumer seen | Backend, infrastructure or template only |
| ENABLE_ML_TRAINING | Intended feature toggle | No active consumer seen | Backend, infrastructure or template only |
| ENABLE_GEMINI_MEMOS | Intended feature toggle | No active consumer seen | Backend, infrastructure or template only |
| ENABLE_SHARIAH_AUDIT | Intended feature toggle | No active consumer seen | Backend, infrastructure or template only |
| REDIS_URL | Select Redis cache | memory branch | Backend, infrastructure or template only |
| REDIS_HOST | Redis host field in Redis branch | localhost | Backend, infrastructure or template only |
| REDIS_PORT | Redis port field in Redis branch | 6379 | Backend, infrastructure or template only |
| REDIS_PASSWORD | Redis credentials | optional unset | Backend, infrastructure or template only |
