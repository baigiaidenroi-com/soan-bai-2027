@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo =============================================================
echo   S16 V9.0 - 1-CLICK XU LY KHO OCR TS10 TP.HCM 2027
echo =============================================================
if not exist "RAW_OCR_TS10\01_CHO_XU_LY" mkdir "RAW_OCR_TS10\01_CHO_XU_LY"
if not exist "RAW_OCR_TS10\02_DA_NHAP_APP" mkdir "RAW_OCR_TS10\02_DA_NHAP_APP"
if not exist "RAW_OCR_TS10\03_LOI_CAN_XEM" mkdir "RAW_OCR_TS10\03_LOI_CAN_XEM"
echo [BUOC 1] Dang quet SHA-256, kiem dinh Reading va gop JSON TS10...
python scripts\ts10_ocr_pipeline.py
if errorlevel 1 goto :ERR_STOP
echo [BUOC 2] Dang dong bo BUILD_MANIFEST.json va HTML...
python scripts\build_s16_html.py
if errorlevel 1 goto :ERR_STOP
echo.
echo HOAN TAT 100 PERCENT! Kiem tra thu muc 02_DA_NHAP_APP hoac 03_LOI_CAN_XEM.
echo Bam 1_CLICK_UP_GITHUB_S16.bat de day kho TS10 moi len Staging/Live.
pause
exit /b 0
:ERR_STOP
echo.
echo CO LOI XAY RA! Vui long xem dong bao loi phia tren.
pause
exit /b 1
