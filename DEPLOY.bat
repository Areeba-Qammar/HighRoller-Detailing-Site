@echo off
cd /d "%~dp0"
echo ================================================
echo  Highroller Mobile Detailing, deploy to Vercel
echo ================================================
echo.
echo Clearing stale local build folders, Vercel builds in the cloud...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
echo.
echo Deploying to production...
call npx vercel --prod --yes
echo.
echo Done. Copy the URL above into your browser.
pause
