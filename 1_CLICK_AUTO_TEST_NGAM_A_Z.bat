@echo off
chcp 65001 >nul
title S16 V9.0 - AUTO TEST NGAM FULL A-Z - 0 CUA SO - SIEU NHE RAM
color 0A
cd /d "%~dp0"
echo ================================================================================
echo   S16 V9.0 - CHE DO 2: AUTO TEST NGAM FULL A-Z - KHONG MO CUA SO CHROME
echo   - Tang 0: Local QA 9 Cong + Unit R2 + Syntax + Kho TS10 JSON
echo   - Tang 1: API Bien V9.0 tren SANDBOX - 0 MB Chrome RAM
echo   - Tang 2: Full 9 Nhom UI Headless G1..G9 - 1 Chromium duy nhat ~280MB RAM
echo   - [F] Mac dinh 4s: Chay FULL 3 Tang A-Z
echo   - [Q] Nhanh 30s  : Chi chay Tang 0 + Tang 1 - 0 Chrome
echo   - [U] Chi UI     : Chi chay Tang 2 Headless G1..G9
echo   - [P] Chi PvP+TS : Chi chay Tang 2 Headless G7 + G9
echo ================================================================================
echo.
if not exist "robot_auto_silent.cjs" goto ERR_MISSING
where node >nul 2>&1
if errorlevel 1 goto ERR_NO_NODE
if exist ".pov_engine\node_modules\playwright-core\package.json" goto ENGINE_OK
echo [LAN DAU DUY NHAT] Dang cai dong co nhe playwright-core khoang 5MB...
if not exist ".pov_engine" mkdir ".pov_engine"
pushd ".pov_engine"
if not exist "package.json" echo {"name":"s16-pov-engine","private":true}> package.json
call npm install playwright-core --no-audit --no-fund
if errorlevel 1 goto ERR_NPM
popd
:ENGINE_OK
set "DEFAULT_URL=https://tra-bai-chua-lanh-git-staging-bai-giai-den-roi.vercel.app/sandbox.html?sb=1"
if exist ".s16_pov_url.txt" set /p DEFAULT_URL=<".s16_pov_url.txt"
set "S16_AUTO_MODE=FULL"
set "S16_GROUPS=G1,G2,G3,G4,G5,G6,G7,G8,G9"
echo [LINK TEST] %DEFAULT_URL%
choice /c FQUPC /t 4 /d F /n /m "Chon che do ngam: [F]=Full 3 Tang | [Q]=Nhanh T0+T1 | [U]=Full UI G1..G9 | [P]=G7+G9 | [C]=Doi Link: "
if errorlevel 5 goto CHG_URL
if errorlevel 4 goto M_PVP
if errorlevel 3 goto M_UI
if errorlevel 2 goto M_QUICK
goto M_FULL
:M_FULL
set "S16_AUTO_MODE=FULL"
set "S16_GROUPS=G1,G2,G3,G4,G5,G6,G7,G8,G9"
goto RUN_SILENT
:M_QUICK
set "S16_AUTO_MODE=QUICK01"
goto RUN_SILENT
:M_UI
set "S16_AUTO_MODE=UI_ONLY"
set "S16_GROUPS=G1,G2,G3,G4,G5,G6,G7,G8,G9"
goto RUN_SILENT
:M_PVP
set "S16_AUTO_MODE=UI_ONLY"
set "S16_GROUPS=G7,G9"
goto RUN_SILENT
:CHG_URL
set "NEW_URL="
set /p NEW_URL="Dan link Staging sandbox.html roi bam Enter: "
if not "%NEW_URL%"=="" set "DEFAULT_URL=%NEW_URL%"
if not "%NEW_URL%"=="" >".s16_pov_url.txt" echo %DEFAULT_URL%
goto M_FULL
:RUN_SILENT
set "S16_POV_URL=%DEFAULT_URL%"
echo.
echo [BAT DAU CHAY NGAM] Thay cu lam viec khac thoai mai, khong mo cua so lam phien!
echo.
node "robot_auto_silent.cjs"
set "RC=%ERRORLEVEL%"
echo.
if "%RC%"=="0" echo [KET QUA] DAT 100 PERCENT - 0 LOI!
if not "%RC%"=="0" echo [KET QUA] CO MUC LOI - Xem bao cao HTML hoac AI_FIX_PROMPT.txt!
set "LAST_RPT="
if exist "_BAO_CAO_ROBOT_POV\LATEST_AUTO_SILENT_REPORT.txt" set /p LAST_RPT=<"_BAO_CAO_ROBOT_POV\LATEST_AUTO_SILENT_REPORT.txt"
if "%LAST_RPT%"=="" goto END_WAIT
choice /c OX /t 15 /d X /n /m "Bam [O] de mo Bao Cao HTML ngay bay gio, hoac [X] de dong: "
if errorlevel 2 goto END_EXIT
start "" "%LAST_RPT%"
goto END_EXIT
:END_WAIT
pause
:END_EXIT
exit /b %RC%
:ERR_MISSING
echo [LOI] Khong tim thay robot_auto_silent.cjs!
pause
exit /b 1
:ERR_NO_NODE
echo [LOI] May chua cai Node.js LTS!
pause
exit /b 1
:ERR_NPM
popd
echo [LOI] Khong cai duoc playwright-core!
pause
exit /b 1
