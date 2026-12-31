@echo off
setlocal EnableExtensions DisableDelayedExpansion
title Blaze - Local development server
cd /d "%~dp0"

rem Usage: server.bat [port] [nobrowser]
set "PORT=%~1"
if not defined PORT set "PORT=8175"
set "OPEN=--open"
if /i "%~2"=="nobrowser" set "OPEN="

rem Find a working Node.js executable, including installed NVM versions.
set "NODE_EXE="
for /f "delims=" %%N in ('where node.exe 2^>nul') do (
  if not defined NODE_EXE (
    "%%N" -e "process.exit(Number(process.versions.node.split('.')[0]) < 22)" >nul 2>nul
    if not errorlevel 1 set "NODE_EXE=%%N"
  )
)
if not defined NODE_EXE if exist "%LOCALAPPDATA%\hermes\node\node.exe" set "NODE_EXE=%LOCALAPPDATA%\hermes\node\node.exe"
if not defined NODE_EXE goto :no_node
for %%N in ("%NODE_EXE%") do set "NODE_DIR=%%~dpN"
set "PATH=%NODE_DIR%;%PATH%"

rem Vite's executable is checked directly, not just the folder.
if not exist "node_modules\vite\bin\vite.js" (
  echo Installing frontend dependencies...
  if exist "%NODE_DIR%node_modules\npm\bin\npm-cli.js" (
    if exist package-lock.json (
      "%NODE_EXE%" "%NODE_DIR%node_modules\npm\bin\npm-cli.js" ci
    ) else (
      "%NODE_EXE%" "%NODE_DIR%node_modules\npm\bin\npm-cli.js" install
    )
  ) else (
    where npm.cmd >nul 2>nul || goto :no_npm
    if exist package-lock.json (
      call npm.cmd ci
    ) else (
      call npm.cmd install
    )
  )
  if errorlevel 1 goto :failed
)

echo.
echo   Blaze - Local development server
echo   Address: http://127.0.0.1:%PORT%/
echo   Press Ctrl+C to stop.
echo.
"%NODE_EXE%" "node_modules\vite\bin\vite.js" --host 127.0.0.1 --port "%PORT%" --strictPort %OPEN%
if errorlevel 1 goto :failed
exit /b 0

:no_node
echo Node.js 22 or newer is required: https://nodejs.org/
pause
exit /b 1

:no_npm
echo npm is required to install the frontend dependencies.
pause
exit /b 1

:failed
echo.
echo Blaze could not start. Check the error above or try another port.
pause
exit /b 1
