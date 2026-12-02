# Troubleshooting

## Startup and browser calls

Inspect `netstat -ano -p tcp`, then `Get-Process -Id <PID>`. Do not stop processes you do not own. Use `.\scripts\start-dev.ps1 -ApiPort 8100 -WebPort 3100` if standard ports are occupied. To avoid contention with another Next process, set `$env:NEXT_DIST_DIR = 'build/local-dev'` before launching. Next embeds the public browser API URL at build time. A production build and start must use the same output directory and a matching API URL.

On the API URL reported by the launcher, request `/` and `/health`. Health confirms PostgreSQL reachability, and its Gemini field is configuration status. Redis is optional. For Failed to fetch inspect URL, method, CORS, preflight and response status. A 401 clears an expired bearer session on protected requests. A 403 means the recognized role is insufficient. Use `NODE_OPTIONS=--trace-deprecation` in a controlled shell to trace Node warnings without suppressing them.

## Prisma and account recovery

Never apply a baseline or replacement seed to an unverified database. Compare the existing schema with the datamodel and take a backup before any approved baseline action. For a newly created disposable schema, use the steps in [local development](LOCAL_DEVELOPMENT.md).

The development-only administrator command takes the exact intended email and prompts for the password without displaying or logging it. OWNER approval is required for an actual reset. Keep the password local. Sign in again afterward so the role and session token are fresh. See the [README](../../README.md) for the wrapper command.

## Assets

The current app contains no hero video requesting component. If the historical URL appears in a browser, capture DevTools Network Initiator, check the served URL and build output, and confirm the page source first.

For the normal Windows setup, `pnpm dev` coordinates ports 3100/8100. If this reaches a conflicting listener, use the PowerShell port parameters. To isolate fixture workflows, explicitly disable provider execution with `NS_AFIA_DISABLE_EXTERNAL_PROVIDERS=true` and use a disposable database.
