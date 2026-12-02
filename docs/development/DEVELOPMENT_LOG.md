# Development log

## 2026-12-02 — Phase 01B

- F01–F02: Contained fixture price writes, established provider and evidence checks, and verified controlled numerical/storage cases. Read the existing catalogue and price rows without modifying them.
- F03–F04: Default launch refused a busy port. A traced run exposed Nest’s stale nested entry point. Updated start scripts and verified the paired 8100/3100 session plus real loopback CORS and browser credential rejection.
- F05: Generated and validated baseline, compared local schema, then applied to a disposable cluster. Tested admin create, duplicate refusal and bcrypt reset in a second disposable cluster.
- F06–F09: Traced the missing asset to no current source requester, fixed viewport and web contracts, enabled both linters and added regression/HTTP suites. Traced Node warnings without dependency upgrades.
- See the [stabilization report](PHASE_01B_STABILIZATION.md) for route-by-route and endpoint-by-endpoint evidence and [known issues](KNOWN_ISSUES.md) for outstanding approvals and limitations.

## Command evidence

| Command or probe | Outcome |
| --- | --- |
| `npm.cmd --prefix apps/api run type-check`, `npm.cmd --prefix apps/web run type-check` | API and web passed after fixing the ten baseline web diagnostics. |
| `npm.cmd --prefix apps/api run lint`, `npm.cmd --prefix apps/web run lint -- --no-cache` | Passed with the existing ESLint tooling after fixing lint findings. |
| `npm.cmd --prefix apps/api test -- --runInBand --no-cache` | Two suites covering HTTP and financial safeguards. 45 passed (exit 0). |
| `npm.cmd run build:backend` and `npm.cmd run build:frontend` with `NEXT_DIST_DIR=build/phase01b-production` | API and isolated web build passed. The first web build using the shared .next output failed collecting page data while another web process existed. |
| `npm.cmd run prisma:generate`; Prisma `validate`, `migrate diff`, `migrate deploy` | Client generated. Schema valid. Live read-only diff found no difference. Deploy ran only on disposable clusters. |
| `netstat -ano -p tcp`, `Get-Process`, `Get-CimInstance Win32_Process` | Identified listeners and executables. The default CIM probe was denied; the approved retry returned sanitized Next.js/Python classifications. |
| `.\scripts\start-dev.ps1` and custom 8100/3100 launch | Default exited 1 at busy 8000, custom recovered after fixing stale Nest entry point. Browser and endpoint probes used the custom session. |
| Direct PowerShell parser and `node --check scripts/dev-admin.cjs` | Parsed successfully. The CJS implementation passed database-backed disposable account checks. |

## 2026-12-02 — Phase 01C

- Verified the local schema and private backup catalog, then marked baseline metadata with owner approval.
- Added frozen workspace installation, a GitHub verification workflow, Windows root startup, provider isolation and clearer admin/session handling.
- See the [operational closure report](PHASE_01C_OPERATIONAL_CLOSURE.md) for command outcomes and owner-dependent checks.

## Phase 02A

Separated public and terminal routes, built the brand and media system, and added verified accounts, onboarding, recovery, and inquiry storage. See [Phase 02A](PHASE_02A_WEBSITE_AND_AUTH.md).
