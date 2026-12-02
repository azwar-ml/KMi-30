[CmdletBinding()]
param(
    [Parameter(Mandatory)] [ValidateSet('reset', 'create')] [string] $Action,
    [Parameter(Mandatory)] [string] $Email
)

$ErrorActionPreference = 'Stop'
if ((Read-Host "Type $Action to confirm this local development account operation") -cne $Action) {
    throw 'Account operation cancelled.'
}

$password = Read-Host 'New administrator password' -AsSecureString
$confirmation = Read-Host 'Confirm password' -AsSecureString
$passwordPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
try {
    $confirmPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($confirmation)
    try {
        $value = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPtr)
        if ($value -cne [Runtime.InteropServices.Marshal]::PtrToStringBSTR($confirmPtr)) {
            throw 'Passwords do not match.'
        }
        Push-Location -LiteralPath (Join-Path $PSScriptRoot '../apps/api')
        try {
            $inputJson = @{ action = $Action; email = $Email; password = $value } | ConvertTo-Json -Compress
            $previousEncoding = $OutputEncoding
            try {
                $OutputEncoding = [System.Text.UTF8Encoding]::new($false)
                $inputJson | node --env-file-if-exists=.env --env-file-if-exists=../../.env ../../scripts/dev-admin.cjs
                if ($LASTEXITCODE -ne 0) { throw 'No administrator operation was confirmed.' }
            } finally {
                $OutputEncoding = $previousEncoding
                $inputJson = $null
            }
        } finally {
            Pop-Location
        }
    } finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($confirmPtr)
    }
} finally {
    $value = $null
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPtr)
    $password.Dispose()
    $confirmation.Dispose()
}
