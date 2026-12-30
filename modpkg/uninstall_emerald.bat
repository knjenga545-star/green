@echo off
setlocal
title Emerald Protocol - Uninstall
echo ============================================================
echo   EMERALD PROTOCOL - UNINSTALL
echo ============================================================
echo.
set "GAMEDIR="
set /p "GAMEDIR=Drag your GTA San Andreas folder here, then press Enter: "
if not exist "%GAMEDIR%\gta_sa.exe" (
    echo [ERROR] gta_sa.exe was not found in that folder.
    pause
    exit /b 1
)
del /q "%GAMEDIR%\emerald.fxt" 2>nul
del /q "%GAMEDIR%\Emerald.ini" 2>nul
if exist "%GAMEDIR%\emerald" rmdir /s /q "%GAMEDIR%\emerald"
if exist "%GAMEDIR%\gta_sa.exe.emerald_bak" (
    copy /y "%GAMEDIR%\gta_sa.exe.emerald_bak" "%GAMEDIR%\gta_sa.exe" >nul
    echo Restored gta_sa.exe from backup.
)
echo.
echo Done. Your save files were not touched.
pause
