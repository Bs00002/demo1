@echo off
REM Quick Setup Script for Enterprise IT Website (Windows)

echo.
echo 🚀 Setting up Enterprise IT Website...
echo.

REM Check Node.js version
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VER=%%i
echo ✓ Node.js version: %NODE_VER%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
echo Please wait, this may take a few minutes...
echo.
call npm install

if errorlevel 1 (
    echo ❌ Installation failed
    pause
    exit /b 1
)

echo.
echo ✅ Setup complete!
echo.
echo 🎯 Next steps:
echo.
echo 1️⃣  Start development server:
echo    npm run dev
echo.
echo 2️⃣  Open in browser:
echo    http://localhost:5173
echo.
echo 3️⃣  Access admin panel:
echo    Click 'Admin' in navigation or go to #/admin
echo    Email: admin@astracore.io
echo    Password: demo123
echo.
echo 4️⃣  Build for production:
echo    npm run build
echo.
echo 📚 Documentation:
echo    - README.md - Comprehensive guide
echo    - QUICK_START.md - 2-minute setup
echo    - COMPLETION_CHECKLIST.md - What's included
echo    - CHANGES_SUMMARY.md - All improvements
echo.
echo 🎉 Ready to impress clients!
echo.
pause
