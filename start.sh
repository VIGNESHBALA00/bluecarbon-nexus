#!/bin/bash
# Quick Start Script for Blue Carbon Dashboard

echo "🚀 Blue Carbon Dashboard - Quick Start"
echo "======================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi

# Check pnpm
if ! command -v pnpm &> /dev/null; then
    echo "⚠️  pnpm not found, installing globally..."
    npm install -g pnpm
fi

# Start backend
echo "🔌 Starting Backend Server (Port 5000)..."
cd "blue-carbon-backend" || exit
npm start &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"
echo ""

# Wait for backend to start
sleep 2

# Start frontend
echo "🎨 Starting Frontend Server (Port 3000)..."
cd ../blue-carbon-dashboard || exit
echo "📦 Installing dependencies if needed..."
pnpm install --quiet
echo "🚀 Starting development server..."
pnpm dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
