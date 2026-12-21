@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. https://nodejs.org adresinden LTS surumunu kurun.
  pause
  exit /b 1
)
if not exist node_modules (
  call npm install
  if errorlevel 1 goto hata
)
call npm run build
if errorlevel 1 goto hata
call npm start
:hata
pause
