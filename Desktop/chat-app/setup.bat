@echo off
REM Chat App Setup Script for Windows

echo 🚀 Starting Chat App Setup...

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Setup backend .env
if not exist backend\.env (
    echo 📝 Creating backend/.env file...
    copy backend\.env.example backend\.env
    echo ⚠️  Please edit backend\.env with your database credentials
)

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo ✅ Setup complete!
echo.
echo 📖 Next steps:
echo 1. Edit backend\.env with your database credentials
echo 2. Make sure MySQL is running
echo 3. Initialize the database by running: mysql -u root -p ^< database/schema.sql
echo 4. Run 'npm run electron-dev' to start the app in development mode
echo 5. Build with 'npm run build-exe' for production
echo.

pause
