[CmdletBinding()]
param(
    [ValidateRange(1, 65535)]
    [int] $ApiPort = $(if ($env:API_PORT) { [int] $env:API_PORT } else { 8100 }),
    [ValidateRange(1, 65535)]
    [int] $WebPort = $(if ($env:WEB_PORT) { [int] $env:WEB_PORT } else { 3100 })
)

$ErrorActionPreference = 'Stop'
if ($ApiPort -lt 1 -or $ApiPort -gt 65535 -or $WebPort -lt 1 -or $WebPort -gt 65535) {
    throw 'API and web ports must be between 1 and 65535.'
}
if ($ApiPort -eq $WebPort) {
    throw 'Choose different ports for the API and web app.'
}

foreach ($port in @($ApiPort, $WebPort)) {
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $port)
    $listener.ExclusiveAddressUse = $true
    try {
        $listener.Start()
    } catch {
        throw "Port $port is occupied or unavailable. Use -ApiPort or -WebPort to choose a free port. Inspect netstat -ano before stopping any process."
    } finally {
        $listener.Stop()
    }
}

$npm = Get-Command npm.cmd -CommandType Application -ErrorAction SilentlyContinue
if (-not $npm) {
    throw 'npm.cmd was not found in PATH. Install Node.js 22 or later.'
}

$apiUrl = "http://localhost:$ApiPort"
$webUrl = "http://localhost:$WebPort"
$settings = @{
    API_PORT = "$ApiPort"
    PORT = "$WebPort"
    WEB_URL = $webUrl
    API_URL = $apiUrl
    NEXT_PUBLIC_API_URL = $apiUrl
    NEXT_DIST_DIR = $(if ($env:NEXT_DIST_DIR) { $env:NEXT_DIST_DIR } else { 'build/local-dev' })
}
$previous = @{}
Push-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
try {
    foreach ($name in $settings.Keys) {
        $previous[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
        [Environment]::SetEnvironmentVariable($name, $settings[$name], 'Process')
    }

    Write-Host "API  $apiUrl"
    Write-Host "Web  $webUrl"
    & $npm.Source run dev:services
    if ($LASTEXITCODE -ne 0) {
        throw "Development servers exited with code $LASTEXITCODE."
    }
} finally {
    foreach ($name in $previous.Keys) {
        [Environment]::SetEnvironmentVariable($name, $previous[$name], 'Process')
    }
    Pop-Location
}
