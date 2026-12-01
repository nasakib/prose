#!/usr/bin/env pwsh
# Create Secret Manager secrets for Firebase App Hosting.
#
# Secrets are NOT stored in this file. Provide them as environment variables or
# in scripts/.secrets.local.json (gitignored; see .secrets.local.example.json).
#
# Run: pwsh -File scripts/create-secrets.ps1

$ErrorActionPreference = "Stop"
$PROJECT = "spotlight-local-4whxz"

$secretNames = @(
    "GEMINI_API_KEY",
    "STRIPE_SECRET_KEY",
    "STRIPE_RESTRICTED_KEY",
    "TICKETMASTER_API_KEY",
    "TICKETMASTER_SECRET_KEY",
    "OPENWEATHERMAP_API_KEY",
    "NEXT_PUBLIC_MESSAGE_CONTENT_ENCRYPTION_KEY",
    "NEXT_PUBLIC_PREVIOUS_MESSAGE_CONTENT_ENCRYPTION_KEYS",
    "GOOGLE_MAPS_API_KEY",
    "FIREBASE_PHONE_TEST_TOKEN"
)

$secrets = @{}
$localFile = Join-Path $PSScriptRoot ".secrets.local.json"
if (Test-Path $localFile) {
    $parsed = Get-Content $localFile -Raw | ConvertFrom-Json
    $parsed.PSObject.Properties | ForEach-Object { $secrets[$_.Name] = [string]$_.Value }
}
foreach ($name in $secretNames) {
    if (-not $secrets.ContainsKey($name)) {
        $value = [Environment]::GetEnvironmentVariable($name)
        if ($value) { $secrets[$name] = $value }
    }
}

if ($secrets.Count -eq 0) {
    throw "No secrets found. Set the variables above or create $localFile (see .secrets.local.example.json)."
}

foreach ($name in $secrets.Keys) {
    $value = $secrets[$name]
    Write-Host "Creating secret: $name ..." -ForegroundColor Cyan

    $tmpFile = [System.IO.Path]::GetTempFileName()
    [System.IO.File]::WriteAllText($tmpFile, $value)

    try {
        npx firebase-tools@latest apphosting:secrets:set $name --project $PROJECT --data-file $tmpFile --non-interactive --force 2>&1
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  SKIPPED - create '$name' in Firebase Console / Secret Manager" -ForegroundColor Yellow
        } else {
            Write-Host "  OK: $name" -ForegroundColor Green
        }
    } finally {
        Remove-Item $tmpFile -ErrorAction SilentlyContinue
    }
}

Write-Host ""
Write-Host "Done. Grant access to the App Hosting service account:" -ForegroundColor Magenta
Write-Host "  npx firebase-tools@latest apphosting:secrets:grantaccess --project $PROJECT --backend studio" -ForegroundColor White
