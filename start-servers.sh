#!/bin/bash

echo "========================================"
echo "Gram Panchayat - Starting Servers"
echo "========================================"
echo ""

echo "[1/2] Starting Backend Server on port 54112..."
cd backend
gnome-terminal -- bash -c "npm start; exec bash" 2>/dev/null || \
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"' && npm start"' 2>/dev/null || \
xterm -e "npm start" & 2>/dev/null || \
npm start &
echo "Backend server started."
echo ""

echo "[2/2] Starting Frontend Server on port 3000..."
cd ../Gram-Panchaat_3rd\ _Final
gnome-terminal -- bash -c "npm run dev; exec bash" 2>/dev/null || \
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"' && npm run dev"' 2>/dev/null || \
xterm -e "npm run dev" & 2>/dev/null || \
npm run dev &
echo "Frontend server started."
echo ""

echo "========================================"
echo "Servers are starting..."
echo ""
echo "Please wait a few seconds for servers to initialize."
echo ""
echo "Access application at:"
echo "  - Public Website: http://localhost:3000"
echo "  - Admin Panel:    http://localhost:3000/admin/login"
echo ""
echo "Backend API: http://localhost:54112"
echo ""
echo "Press Ctrl+C to stop this script (servers will continue running)"
