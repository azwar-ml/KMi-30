# Email delivery setup

## Local development

Use the new schema against a disposable database first. Set NODE_ENV=development, AUTH_V2_ENABLED=true, a separately generated AUTH_CHALLENGE_SECRET of at least 32 characters, AUTH_MAIL_MODE=outbox, and AUTH_MAIL_OUTBOX to an absolute private non-repository directory. Keep AUTH_MAIL_API_KEY unset. The API writes one JSON file per message containing both text and HTML. Read your own code locally and remove expired outbox files using your normal private-data retention procedure. Do not publish the files, log codes, or use the outbox for production.

The integration harness is scripts/test-phase02a.cjs and is intentionally restricted to the disposable loopback database ns_afia_phase02_test. Start the API using the same environment as the harness and set API_PORT and WEB_URL. Run node scripts/test-phase02a.cjs once against a fresh fixture database. It creates synthetic accounts and inquiries, verifies mail and auth, and never uses a licensed provider.

## Authorized external delivery

Verify an approved Resend sending domain and obtain an API key. Configure AUTH_MAIL_MODE=resend, AUTH_MAIL_FROM, and AUTH_MAIL_API_KEY via private deployment secrets. Do not disable provider safeguards on shared environments without approval. Verify delivery to a controlled address, expiry/replay handling and provider-failure paths. Production delivery is unverified. The integration sends verification, passwordless, welcome, recovery and password-changed notices.

[Resend send-email documentation](https://resend.com/docs/api-reference/emails/send-email)
