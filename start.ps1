# Blog Project Startup Script
# Starts backend and frontend servers simultaneously

Write-Host "🚀 Starting BlogSpace Project..." -ForegroundColor Cyan
Write-Host ""

# Start Backend
Write-Host "▶ Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList {
  Set-Location "d:\blog-project\backend"
  npm start
} -NoNewWindow

Start-Sleep -Seconds 2

# Start Frontend
Write-Host "▶ Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList {
  Set-Location "d:\blog-project\frontend"
  npm start
} -NoNewWindow

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Note: Close the new terminal windows to stop the servers." -ForegroundColor Gray
Write-Host ""
