@echo off
title Our Lady of Mercy - Parish Management Software
echo =========================================================
echo   OUR LADY OF MERCY CATHOLIC CHURCH - SOFTWARE LAUNCHER
echo   Maintained for Parish Priest Rev. Fr. Oscar
echo =========================================================
echo.
echo [1/2] Starting local SQLite database and backend server...

:: Start server in background or current window
start /min cmd /c "node server.js"

:: Wait 2 seconds for server port 3000 to be ready
timeout /t 2 /nobreak > nul

echo [2/2] Opening application window...

:: Attempt to open Edge or Chrome in Native Software Window Mode (--app)
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="http://localhost:3000"
) else if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="http://localhost:3000"
) else (
    start "" "http://localhost:3000"
)

echo.
echo Software running smoothly! Do not close this command window while using the software.
