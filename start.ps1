# Blue Carbon Dashboard - Quick Start (Windows)
# Run this script to start both frontend and backend

Write-Host "🚀 Blue Carbon Dashboard - Quick Start" -ForegroundColor Green
Write-Host "======================================"
Write-Host ""

# Get the script directory
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Check Node.js
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js is not installed" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Node.js found" -ForegroundColor Green

# Check pnpm
if (!(Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host "⚠️  pnpm not found, installing globally..." -ForegroundColor Yellow
    npm install -g pnpm
}

Write-Host "✅ pnpm ready" -ForegroundColor Green
Write-Host ""

# Start backend in separate process
Write-Host "🔌 Starting Backend Server (Port 5000)..." -ForegroundColor Cyan
$backendDir = Join-Path $scriptDir "..\blue-carbon-backend"
Start-Process -FilePath "node" -ArgumentList "server.js" -WorkingDirectory $backendDir -NoNewWindow

Write-Host "✅ Backend started" -ForegroundColor Green
Write-Host ""

# Wait for backend to start
Start-Sleep -Seconds 2

# Start frontend
Write-Host "🎨 Starting Frontend Server (Port 3000)..." -ForegroundColor Cyan
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
pnpm install --quiet

Write-Host "🚀 Starting development server..." -ForegroundColor Green
Write-Host ""
Write-Host "═══════════════════════════════════════" -ForegroundColor Green
Write-Host "✅ Dashboard ready!" -ForegroundColor Green
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor Green
Write-Host "🔌 Backend: http://localhost:5000" -ForegroundColor Green
Write-Host "═══════════════════════════════════════" -ForegroundColor Green
Write-Host ""

pnpm dev

# Cleanup will happen automatically on exit
