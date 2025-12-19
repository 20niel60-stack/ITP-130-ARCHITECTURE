# How to Start the Services

## Prerequisites
- Node.js installed
- npm installed

## Starting the Services

You need to start the services in the following order:

### 1. Start the Auth Service (Port 4001)
Open a terminal and run:
```bash
cd "services/auth-service"
npm install
npm run dev
```

### 2. Start the API Gateway (Port 4000)
Open a **new** terminal and run:
```bash
cd "services/api-gateway"
npm install
npm run dev
```

### 3. Start the Frontend (Port 3000)
Open a **new** terminal and run:
```bash
cd "frontend"
npm install
npm run dev
```

## Verification

1. Check Auth Service: http://localhost:4001/health
2. Check API Gateway: http://localhost:4000/health
3. Check Frontend: http://localhost:3000

## Troubleshooting

### "Cannot connect to server" error
- Make sure both Auth Service (4001) and API Gateway (4000) are running
- Check that the ports are not already in use
- Verify the services started without errors

### Login/Signup not working
- Ensure the Auth Service is running on port 4001
- Ensure the API Gateway is running on port 4000
- Check the browser console for detailed error messages
- Check the terminal logs for both services

### Port already in use
If a port is already in use, you can either:
1. Stop the process using that port
2. Change the port in the service's config file

## Quick Start Script (Windows)

You can create a batch file to start all services:

```batch
@echo off
start "Auth Service" cmd /k "cd services\auth-service && npm run dev"
timeout /t 3
start "API Gateway" cmd /k "cd services\api-gateway && npm run dev"
timeout /t 3
start "Frontend" cmd /k "cd frontend && npm run dev"
```

Save this as `start-all.bat` in the project root and double-click to start all services.







