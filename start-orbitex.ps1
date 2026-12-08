$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$serverDir = Join-Path $root "server"
$clientDir = Join-Path $root "client"
$envFile = Join-Path $serverDir ".env"

Write-Host "====================================================" -ForegroundColor DarkCyan
Write-Host "  Orbitex Technologies Enterprise Platform Launcher " -ForegroundColor Cyan
Write-Host "====================================================" -ForegroundColor DarkCyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js is required but was not found on PATH."
}

if (-not (Test-Path $envFile)) {
  Write-Warning "Missing server/.env file. Copy server/.env.example to server/.env and configure DATABASE_URL & JWT_SECRET first."
  exit 1
}

function Test-PortInUse {
  param([int]$Port)
  $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
  return $null -ne $conn
}

if (Test-PortInUse -Port 5050) {
  Write-Host "[OK] Orbitex Backend API already listening on port 5050." -ForegroundColor Green
} else {
  Write-Host "Starting Orbitex Backend API (port 5050)..." -ForegroundColor Cyan
  Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$serverDir'; npm run start"
}

if (Test-PortInUse -Port 5175) {
  Write-Host "[OK] Orbitex Web Client already listening on port 5175." -ForegroundColor Green
} else {
  Write-Host "Starting Orbitex Web Client (port 5175)..." -ForegroundColor Cyan
  Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$clientDir'; npm run dev"
}

Write-Host "Waiting for API & UI readiness checks..." -ForegroundColor DarkGray
$apiReady = $false
$uiReady = $false
for ($i = 0; $i -lt 25; $i++) {
  if (-not $apiReady) {
    try {
      $health = Invoke-RestMethod -Uri "http://localhost:5050/api/health" -TimeoutSec 2 -ErrorAction Stop
      if ($health.success) { $apiReady = $true }
    } catch {}
  }
  if (-not $uiReady) {
    try {
      $res = Invoke-WebRequest -Uri "http://localhost:5175/" -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
      if ($res.StatusCode -eq 200) { $uiReady = $true }
    } catch {}
  }
  if ($apiReady -and $uiReady) { break }
  Start-Sleep -Seconds 1
}

if ($apiReady) {
  Write-Host "[READY] API Health:  http://localhost:5050/api/health" -ForegroundColor Green
} else {
  Write-Warning "Backend API did not respond within 25s. Check the Backend terminal window for MySQL connection errors."
}

if ($uiReady) {
  Write-Host "[READY] Web App:     http://localhost:5175/" -ForegroundColor Green
  Write-Host "[READY] Admin CRM:   http://localhost:5175/admin/login" -ForegroundColor Green
  Start-Process "http://localhost:5175/"
} else {
  Write-Warning "Frontend dev server did not respond within 25s. Check the Frontend terminal window."
}
