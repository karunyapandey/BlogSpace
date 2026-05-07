@echo off
REM Blog Project Startup Script - Windows Batch
REM Starts backend and frontend servers simultaneously

color 0B
echo.
echo ========================================
echo     BlogSpace Project Startup
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "BlogSpace Backend" cmd /k "cd /d d:\blog-project\backend && npm start"

timeout /t 2 /nobreak

echo [2/2] Starting Frontend Server...
start "BlogSpace Frontend" cmd /k "cd /d d:\blog-project\frontend && npm start"

timeout /t 2 /nobreak

echo.
echo ========================================
echo [✓] Both servers are starting!
echo ========================================
echo.
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:3000
echo.
echo Note: Close the new windows to stop servers.
echo.
pause
