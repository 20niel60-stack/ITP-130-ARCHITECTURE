@echo off
echo Starting Campus Event Hub Services...
echo.

echo [1/5] Starting Auth Service on port 4001...
start "Auth Service - Port 4001" cmd /k "cd /d %~dp0services\auth-service && npm run dev"
timeout /t 2 /nobreak >nul

echo [2/5] Starting User Service on port 4002...
start "User Service - Port 4002" cmd /k "cd /d %~dp0services\user-service && npm run dev"
timeout /t 2 /nobreak >nul

echo [3/5] Starting Event Service on port 4003...
start "Event Service - Port 4003" cmd /k "cd /d %~dp0services\event-service && npm run dev"
timeout /t 2 /nobreak >nul

echo [4/5] Starting Feedback Service on port 4004...
start "Feedback Service - Port 4004" cmd /k "cd /d %~dp0services\feedback-service && npm run dev"
timeout /t 2 /nobreak >nul

echo [5/5] Starting API Gateway on port 4000...
start "API Gateway - Port 4000" cmd /k "cd /d %~dp0services\api-gateway && npm run dev"
timeout /t 3 /nobreak >nul

echo [6/6] Starting Frontend on port 3000...
start "Frontend - Port 3000" cmd /k "cd /d %~dp0frontend && npm run dev"
timeout /t 2 /nobreak >nul

echo.
echo All services are starting...
echo.
echo - Auth Service: http://localhost:4001/health
echo - User Service: http://localhost:4002/health
echo - Event Service: http://localhost:4003/health
echo - Feedback Service: http://localhost:4004/health
echo - API Gateway: http://localhost:4000/health
echo - Frontend: http://localhost:3000
echo.
echo Press any key to exit this window (services will continue running)...
pause >nul


