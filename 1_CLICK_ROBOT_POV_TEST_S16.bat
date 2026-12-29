@echo off
chcp 65001 >nul
title S16 V9.0 - ROBOT POV 2 CHE DO SONG SONG - TRUC QUAN VA AUTO NGAM
color 0B
cd /d "%~dp0"
echo ================================================================================
echo   S16 V9.0 - ROBOT KIEM DINH 2 CHE DO SONG SONG - COVER 100 PERCENT A-Z
echo   - [D] Mac dinh 4s: TRUC QUAN 2 CUA SO T1-T2 - FULL 9 MAN TUONG TAC V9.0
echo   - [A] TRUC QUAN  : CHAY FULL 9 NHOM G1..G9 TU A DEN Z
echo   - [N] AUTO NGAM  : CHAY NGAM FULL 3 TANG A-Z - 0 CUA SO - SIEU NHE RAM
echo   - [L] LOC NHOM   : MO BANG LOC 9 NHOM G1..G9 TREN TRINH DUYET
echo   - [S] LUOT PASS  : CHI CHAY LAI CAC BUOC CHUA DAT
echo ================================================================================
echo.
if not exist "robot_pov_s16.cjs" goto ERR_MISSING
if not exist "pov_director_ui.cjs" goto ERR_MISSING
if not exist "pov_gsheets_live.cjs" goto ERR_MISSING
if not exist "pov_scenarios_full.cjs" goto ERR_MISSING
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
echo [OK] Cai dat xong!
echo.
:ENGINE_OK
set "DEFAULT_URL=https://tra-bai-chua-lanh-git-staging-bai-giai-den-roi.vercel.app/sandbox.html?sb=1"
if exist ".s16_pov_url.txt" set /p DEFAULT_URL=<".s16_pov_url.txt"
set "GROUPS_SEL=G1,G2,G3,G4,G5,G6,G7,G8,G9"
set "OPEN_FLT=0"
set "SKIP_MODE=0"
set "RESET_CACHE=0"
echo [LINK APP TEST] %DEFAULT_URL%
echo.
choice /c DANLSC /t 4 /d D /n /m "Chon: [D]=2 Cua So 9 Man | [A]=Full 9 Nhom | [N]=Auto Ngam 3 Tang | [L]=Loc Web | [S]=Luot | [C]=Doi Link: "
if errorlevel 6 goto CHANGE_URL
if errorlevel 5 goto MODE_SKIP
if errorlevel 4 goto MODE_FILTER
if errorlevel 3 goto MODE_SILENT
if errorlevel 2 goto MODE_ALL
goto MODE_DUAL
:MODE_SILENT
echo [CHE DO 2] Chuyen sang AUTO TEST NGAM FULL 3 TANG A-Z...
call "1_CLICK_AUTO_TEST_NGAM_A_Z.bat"
exit /b %ERRORLEVEL%
:MODE_DUAL
set "GROUPS_SEL=G7,G9"
set "SKIP_MODE=0"
echo [CHE DO 1] TRUC QUAN 2 CUA SO T1-T2 - FULL 9 MAN V9.0 + TS10 2027!
goto RUN_NOW
:MODE_FILTER
set "OPEN_FLT=1"
echo [CHE DO 1] MO BANG LOC 9 NHOM G1..G9 NGAY TREN BANG DAO DIEN!
goto RUN_NOW
:MODE_ALL
set "GROUPS_SEL=G1,G2,G3,G4,G5,G6,G7,G8,G9"
set "RESET_CACHE=1"
echo [CHE DO 1] CHAY FULL 9 NHOM G1..G9 TU A DEN Z TRUC QUAN!
goto RUN_NOW
:MODE_SKIP
set "GROUPS_SEL=G1,G2,G3,G4,G5,G6,G7,G8,G9"
set "SKIP_MODE=1"
echo [CHE DO 1] LUOT QUA CAC BUOC DA PASS!
goto RUN_NOW
:CHANGE_URL
set "NEW_URL="
set /p NEW_URL="Dan link Web S16 muon Robot test roi bam Enter: "
if not "%NEW_URL%"=="" set "DEFAULT_URL=%NEW_URL%"
if not "%NEW_URL%"=="" >".s16_pov_url.txt" echo %DEFAULT_URL%
goto MODE_FILTER
:RUN_NOW
set "S16_POV_URL=%DEFAULT_URL%"
set "S16_SILENT_MODE=0"
set "S16_GROUPS=%GROUPS_SEL%"
set "S16_OPEN_FILTER=%OPEN_FLT%"
set "S16_SKIP_PASSED=%SKIP_MODE%"
set "S16_RESET_PASS_CACHE=%RESET_CACHE%"
echo.
echo [BAT DAU] Nhom=%GROUPS_SEL% - Mo bang loc=%OPEN_FLT% ... Bam [F8] de TAM DUNG!
echo.
node "robot_pov_s16.cjs"
set "POV_RC=%ERRORLEVEL%"
echo.
if not "%POV_RC%"=="0" echo [CANH BAO] Robot ket thuc voi ma loi %POV_RC%. Xem bao cao ben duoi!
echo [HOAN TAT] Ho So Forensic HTML va Full Log TXT luu tai: _BAO_CAO_ROBOT_POV\
pause
exit /b %POV_RC%
:ERR_MISSING
echo [LOI] Thieu file thanh phan cua Robot POV V9.0!
pause
exit /b 1
:ERR_NO_NODE
echo [CHUA CAI NODE.JS] Hay vao https://nodejs.org tai ban LTS cai Next den het roi chay lai.
pause
exit /b 1
:ERR_NPM
popd
echo [LOI] Khong tai duoc playwright-core. Kiem tra mang Internet roi chay lai!
pause
exit /b 1
