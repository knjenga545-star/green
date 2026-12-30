@echo off
setlocal
title Emerald Protocol v2.4.1 - File Installer
echo ============================================================
echo   EMERALD PROTOCOL v2.4.1 - FILE INSTALLER
echo   GTA San Andreas 1.0 US + SA Essentials 2.0+
echo ============================================================
echo.
set "GAMEDIR="
set /p "GAMEDIR=Drag your GTA San Andreas folder here, then press Enter: "
if not exist "%GAMEDIR%\gta_sa.exe" (
    echo.
    echo [ERROR] gta_sa.exe was not found in:
    echo   %GAMEDIR%
    echo.
    echo Select the folder that directly contains gta_sa.exe.
    pause
    exit /b 1
)
echo.
echo [1/4] Backing up gta_sa.exe ...
if not exist "%GAMEDIR%\gta_sa.exe.emerald_bak" copy /y "%GAMEDIR%\gta_sa.exe" "%GAMEDIR%\gta_sa.exe.emerald_bak" >nul
echo [2/4] Writing Emerald.ini ...
copy /y "%~dp0Emerald.ini" "%GAMEDIR%\Emerald.ini" >nul
echo [3/4] Writing emerald.fxt ...
copy /y "%~dp0emerald.fxt" "%GAMEDIR%\emerald.fxt" >nul
echo [4/4] Copying emerald\ data folder ...
if not exist "%GAMEDIR%\emerald" mkdir "%GAMEDIR%\emerald"
xcopy /e /i /y "%~dp0emerald" "%GAMEDIR%\emerald" >nul
echo.
echo ------------------------------------------------------------
echo  DONE. Files installed to:
echo    %GAMEDIR%
echo ------------------------------------------------------------
echo.
echo  NEXT STEPS
echo   1. Merge Emerald.ini into your III.VC.SA Limit Adjuster .ini
echo      if your loader does not read Emerald.ini directly.
echo   2. Confirm SA Essentials 2.0+ is installed.
echo   3. Launch the game and watch for EMERALD PROTOCOL ONLINE.
echo.
echo  NOTE: this package does not include the compiled emerald.asi
echo  runtime. See README_FIRST.txt and BUILD_NOTES.txt.
echo.
pause
