@echo off
echo ========================================
echo Gram Panchayat - Starting Servers
echo ========================================
echo.

echo [0/2] Releasing frontend port 3000 if already in use...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
  echo Closing process on port 3000 (PID: %%a)
  taskkill /F /PID %%a >nul 2>&1
)
echo Port check completed.
echo.

echo [1/2] Starting Backend Server on port 54112...
cd backend
start "Backend Server" cmd /k "npm.cmd start"
echo Backend server started in new window.
echo.

echo [2/2] Starting Frontend Server on port 3000...
cd ..\Gram-Panchaat_3rd _Final
start "Frontend Server" cmd /k "npm.cmd run dev"
echo Frontend server started in new window.
echo.

echo ========================================
echo Servers are starting...
echo.
echo Please wait a few seconds for servers to initialize.
echo.
echo Access the application at:
echo   - Public Website: http://localhost:3000
echo   - Admin Panel:    http://localhost:3000/admin/login
echo.
echo Backend API: http://localhost:54112
echo.
echo Press any key to close this window (servers will continue running)...
pause >nul
