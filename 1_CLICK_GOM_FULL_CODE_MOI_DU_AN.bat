@echo off
chcp 65001 >nul
title ELT MASTER STUDIO V3 FINAL — 1 CLICK GOM FULL CODE & XUAT SUPER PROMPT BAN GIAO
color 0B

echo ================================================================================
echo   ELT MASTER STUDIO V3 FINAL — 1 CLICK GOM FULL CODE & XUAT SUPER PROMPT
echo ================================================================================
echo.

set "ROOT_DIR=%~dp0"
set "OUT_DIR=%ROOT_DIR%_BAN_GIAO_CHAT_MOI"
if not exist "%OUT_DIR%" mkdir "%OUT_DIR%"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference = 'Stop'; " ^
  "$root = (Resolve-Path '%ROOT_DIR%').Path; " ^
  "$outDir = (Resolve-Path '%OUT_DIR%').Path; " ^
  "$nowVN = (Get-Date).ToString('dd/MM/yyyy HH:mm:ss'); " ^
  "$includeNames = @('index.html','Code.gs','version.json','vercel.json','manifest.json','.gitignore','PROGRESS_LOG.md'); " ^
  "$files = New-Object System.Collections.Generic.List[System.IO.FileInfo]; " ^
  "Get-ChildItem -Path $root -File -Force | Where-Object { " ^
  "  ($includeNames -contains $_.Name) -or ($_.Name -like 'HUONG_DAN*.txt') -or ($_.Name -like '1_CLICK*.bat') " ^
  "} | Sort-Object Name | ForEach-Object { $files.Add($_) }; " ^
  "function Redact-Secrets([string]$txt) { " ^
  "  $txt = [regex]::Replace($txt, 'AIza[0-9A-Za-z_-]{20,}', '[DA_AN_GEMINI_API_KEY]'); " ^
  "  $txt = [regex]::Replace($txt, 'AQ\.[0-9A-Za-z_-]{20,}', '[DA_AN_VERTEX_API_KEY]'); " ^
  "  $txt = [regex]::Replace($txt, 'ghp_[0-9A-Za-z]{20,}', '[DA_AN_GITHUB_TOKEN]'); " ^
  "  return $txt; " ^
  "} " ^
  "$treeLines = @(); $funcMapLines = @(); " ^
  "foreach ($f in $files) { " ^
  "  $raw = Get-Content -Path $f.FullName -Raw -Encoding UTF8; " ^
  "  if ($null -eq $raw) { $raw = '' }; " ^
  "  $linesCnt = ($raw -split \"`n\").Count; " ^
  "  $treeLines += ('- ' + $f.Name + ' (' + $linesCnt + ' dong | ' + [math]::Round($f.Length/1KB,1) + ' KB)'); " ^
  "  if ($f.Name -in @('index.html','Code.gs')) { " ^
  "    $matches = [regex]::Matches($raw, '(?:async\s+)?function\s+([A-Za-z0-9_]+)\s*\('); " ^
  "    $fnNames = @(); foreach ($m in $matches) { $fnNames += $m.Groups[1].Value }; " ^
  "    $funcMapLines += ('### ' + $f.Name + ' (' + $fnNames.Count + ' ham):'); " ^
  "    $funcMapLines += (($fnNames | Select-Object -Unique) -join ', '); " ^
  "  } " ^
  "} " ^
  "$progressTxt = if (Test-Path (Join-Path $root 'PROGRESS_LOG.md')) { Get-Content (Join-Path $root 'PROGRESS_LOG.md') -Raw -Encoding UTF8 } else { '(Chua co PROGRESS_LOG.md)' }; " ^
  "$superPrompt = @(); " ^
  "$superPrompt += '# SUPER PROMPT BAN GIAO DU AN — ELT MASTER STUDIO V3 FINAL (CHUAN 100% KHONG SOT DU LIEU)'; " ^
  "$superPrompt += ('Thoi diem gom code (Gio VN): ' + $nowVN); " ^
  "$superPrompt += ''; " ^
  "$superPrompt += '## 1. YEU CAU KHOA CUNG VOI AI MOI'; " ^
  "$superPrompt += '- Du an: ELT MASTER STUDIO V3.0.0-FINAL (Repo GitHub moi + Vercel Auto-Updater via version.json/vercel.json/manifest.json + 1 file index.html + 1 file Code.gs Google Apps Script + Google Drive + 18 Gemini API Keys + Multi-Acc NotebookLM).'; " ^
  "$superPrompt += '- 100% TIENG VIET CO DAU CHUAN tren toan bo UI, log, chu thich, huong dan (0 ky tu tieng Hoa).'; " ^
  "$superPrompt += '- Header Ban Hoc Sinh tuy chinh Ten Thay/Lop (#studentHeaderInput) + Footer Ban Hoc Sinh in SO TRANG can giua OOXML PAGE field chuan Word.'; " ^
  "$superPrompt += '- Full 4 Phase da hoan thien: Loi OCR 3 Tang (Docling + OpenDataLoader Triage + XY-Cut++ + MinerU Fallback + SAHI + IndexedDB 1450px) + Ban So Sanh Zero-Lag 0ms (<u> gach chan + tai quet 1 trang + luu de Drive) + RESUME FOR ALL theo Me/Trang + Giam sat 18 Key truc tiep khi OCR + Mobile 375x794.'; " ^
  "$superPrompt += ''; " ^
  "$superPrompt += '## 2. TRANG THAI TIEN DO (PROGRESS_LOG.md)'; " ^
  "$superPrompt += $progressTxt; " ^
  "$superPrompt += ''; " ^
  "$superPrompt += '## 3. DANH SACH FILE HIEN CO'; " ^
  "$superPrompt += ($treeLines -join \"`r`n\"); " ^
  "$superPrompt += ''; " ^
  "$superPrompt += '## 4. BAN DO HAM HIEN CO (FUNCTION INDEX)'; " ^
  "$superPrompt += ($funcMapLines -join \"`r`n\"); " ^
  "$superPrompt += ''; " ^
  "$superPrompt += '## 5. LENH BAT DAU NGAY'; " ^
  "$superPrompt += 'Hay doc file GOI_BAN_GIAO_FULL_DU_AN.zip (hoac FULL_CODE_SNAPSHOT_DONG_GOI.txt) dinh kem va thuc hien ngay yeu cau tiep theo cua toi!'; " ^
  "$spText = ($superPrompt -join \"`r`n\"); " ^
  "$spPath = Join-Path $outDir 'SUPER_PROMPT_DAN_CHAT_MOI.txt'; " ^
  "[System.IO.File]::WriteAllText($spPath, $spText, (New-Object System.Text.UTF8Encoding $false)); " ^
  "$bundle = New-Object System.Text.StringBuilder; " ^
  "[void]$bundle.AppendLine($spText); " ^
  "[void]$bundle.AppendLine(\"`r`n====================================================================\"); " ^
  "[void]$bundle.AppendLine('TOAN BO MA NGUON DU AN (DA AN TOAN HOA API KEYS)'); " ^
  "[void]$bundle.AppendLine('===================================================================='); " ^
  "foreach ($f in $files) { " ^
  "  $raw = Redact-Secrets (Get-Content -Path $f.FullName -Raw -Encoding UTF8); " ^
  "  [void]$bundle.AppendLine(\"`r`n########## BAT DAU FILE: \" + $f.Name + ' ##########'); " ^
  "  [void]$bundle.AppendLine($raw); " ^
  "  [void]$bundle.AppendLine('########## KET THUC FILE: ' + $f.Name + ' ##########'); " ^
  "} " ^
  "$fullPath = Join-Path $outDir 'FULL_CODE_SNAPSHOT_DONG_GOI.txt'; " ^
  "[System.IO.File]::WriteAllText($fullPath, $bundle.ToString(), (New-Object System.Text.UTF8Encoding $false)); " ^
  "$zipOut = Join-Path $outDir 'GOI_BAN_GIAO_FULL_DU_AN.zip'; " ^
  "if (Test-Path $zipOut) { Remove-Item $zipOut -Force }; " ^
  "$toZip = @(); foreach ($f in $files) { $toZip += $f.FullName }; " ^
  "Compress-Archive -Path $toZip -DestinationPath $zipOut -Force; " ^
  "Set-Clipboard -Value $spText; " ^
  "Write-Host ('[THANH CONG] Da xuat vao: ' + $outDir) -ForegroundColor Green; " ^
  "Write-Host '1. SUPER_PROMPT_DAN_CHAT_MOI.txt  -> DA TU COPY VAO CLIPBOARD (Chi can Ctrl+V)!' -ForegroundColor Yellow; " ^
  "Write-Host '2. FULL_CODE_SNAPSHOT_DONG_GOI.txt -> Full ma nguon da an API Key!' -ForegroundColor Cyan; " ^
  "Write-Host '3. GOI_BAN_GIAO_FULL_DU_AN.zip    -> File nen gon keo tha thang vao AI moi!' -ForegroundColor Cyan;"

echo.
explorer "%OUT_DIR%"
pause
