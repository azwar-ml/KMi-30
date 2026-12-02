# Authentication architecture

The Next.js frontend uses the existing NestJS identity service. Passwords are hashed with bcrypt. Nest issues a 30-minute HS256 JWT held in a host-only HttpOnly SameSite=Lax cookie, with Secure required in production. The web client sends requests with credentials and hydrates account state via GET /auth/session. Passwords, OTPs and JWTs are excluded from browser storage and routine logs. Nest enforces role and, for current JWTs, checks account version and current role in the database. Login, recovery and cookie writes reject a different browser origin. Deploy web and API on the same site and configure the exact web origin. A same-host Next middleware redirects anonymous users before protected content loads. The client also checks the session and onboarding state.

## Registration and challenges

POST /auth/register requires explicit terms acceptance and stores a bcrypt hash in a pending AuthProfile. The User password stays unusable until verification succeeds. VERIFY, SIGN_IN and RESET challenges are distinct. Codes use a cryptographic generator, keyed HMAC storage, eight-minute expiry, a 60-second resend cooldown, five verification attempts, IP throttling, and conditional atomic consumption. Password reset updates the account version and deletes other challenges. Recovery request responses are generic. Outbox content is secret and belongs in a private local folder. The current rate limiter is process-local. Use shared rate limiting at the gateway before running multiple instances.

## Signed-in access

Email checks and enrollment use optional additive models. Existing rows and roles are retained. Existing password users can sign in without an invented verification timestamp. New verified users complete onboarding before entering the web terminal. The backend remains authoritative for JWT authorization and privileged operations. Normal sign-out clears the local cookie. Sign out all devices invalidates previous account-version tokens. Sessions have a fixed expiry. Persistent refresh-token rotation, per-device revocation and a security-event ledger remain future work. Bearer verification exists for trusted clients. Browser login returns the user and sets the cookie rather than exposing the token in JSON.

Google uses OAuth authorization code with PKCE, a signed HttpOnly state cookie and nonce, Google JWKS signature validation, issuer, audience, expiry and verified email checks. Existing emails cannot be auto-linked from a sign-in attempt. The linking route requires active account and Google identity proof. New Google registrations require consent and default to USER.

## Deployment and migration

The additive migration creates AuthProfile, VerificationChallenge and ContactInquiry. Apply it only after explicit owner approval, verified backup, and target confirmation. Start with AUTH_V2_ENABLED=false on an unmigrated database. Existing password access remains available while new signup and account operations fail closed. Enabling the flag requires migrated data structures and a securely generated challenge key. No legacy account is automatically marked verified. Some older identities cannot use email reset/passwordless until linked to provider-verified identity. Phase 02A tested a fresh disposable PostgreSQL database only.
