@echo off
chcp 65001 >nul
title ELT STUDIO 2027 V10.9.11 - 1-CLICK ZERO-GIT DEPLOYER (KHONG CAN CAI GIT)
color 0A
set "SELF_BAT=%~f0"
set "WORK_DIR=%~dp0"
set "TMP_PS1=%TEMP%\elt_v3_zerogit_run.ps1"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$m='#'+'===PS_ZEROGIT_BODY==='; $t=[System.IO.File]::ReadAllText($env:SELF_BAT,[System.Text.Encoding]::UTF8); $i=$t.IndexOf($m); if($i -lt 0){Write-Host '[LOI] Khong tim thay ma PowerShell!' -ForegroundColor Red; exit 1}; $code=$t.Substring($i+$m.Length); [System.IO.File]::WriteAllText($env:TMP_PS1,$code,(New-Object System.Text.UTF8Encoding $true))"
if errorlevel 1 (
  echo [LOI] Khong khoi tao duoc bo chay PowerShell!
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%TMP_PS1%"
set "RC=%errorlevel%"
del /q "%TMP_PS1%" >nul 2>nul
echo.
pause
exit /b %RC%
#===PS_ZEROGIT_BODY===
$ErrorActionPreference = 'Stop'
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
[System.Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$workDir = $env:WORK_DIR.TrimEnd('\')
Set-Location $workDir

Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "  ELT STUDIO 2027 V10.9.11 - 1-CLICK DAY CODE LEN GITHUB (ZERO-GIT 100%)" -ForegroundColor Green
Write-Host "  Khong can cai Git for Windows | Chay thang qua GitHub API | Tu cap nhat PC+MB" -ForegroundColor Yellow
Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host ""

$cfgPath       = Join-Path $workDir ".github_deploy_config.json"
$globalCfgPath = Join-Path $env:USERPROFILE ".elt_soan_bai_2027_deploy.json"
$cfg = $null

function Try-LoadCfg([string]$p) {
  if (-not $p -or -not (Test-Path $p)) { return $null }
  try {
    $o = Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($o -and $o.repo -and $o.token -and $o.token.Trim().Length -ge 15) { return $o }
  } catch {}
  return $null
}

$cfg = Try-LoadCfg $cfgPath
if (-not $cfg) {
  $cfg = Try-LoadCfg $globalCfgPath
  if ($cfg) {
    Write-Host "[AUTO 1-CLICK] Da tu nap Repo + Token vinh vien tu Windows Profile (khong can nhap lai)!" -ForegroundColor Green
  }
}
if (-not $cfg) {
  # Tu dong quet nhanh thu muc cha, Desktop, Downloads, o D de tim file .github_deploy_config.json da luu o ban cu
  $searchRoots = @()
  try { $parentDir = Split-Path -Parent $workDir; if ($parentDir) { $searchRoots += $parentDir } } catch {}
  $searchRoots += @(
    (Join-Path $env:USERPROFILE "Desktop"),
    (Join-Path $env:USERPROFILE "Downloads"),
    (Join-Path $env:USERPROFILE "Documents"),
    "D:"
  )
  foreach ($sr in ($searchRoots | Select-Object -Unique)) {
    if (-not $sr -or -not (Test-Path $sr)) { continue }
    $directHit = Join-Path $sr ".github_deploy_config.json"
    $cand = Try-LoadCfg $directHit
    if ($cand) { $cfg = $cand; Write-Host "[AUTO 1-CLICK] Tim thay & ke thua cau hinh cu tai: $directHit" -ForegroundColor Green; break }
    try {
      $subDirs = Get-ChildItem -Path $sr -Directory -ErrorAction SilentlyContinue | Select-Object -First 60
      foreach ($sd in $subDirs) {
        $subHit = Join-Path $sd.FullName ".github_deploy_config.json"
        $c2 = Try-LoadCfg $subHit
        if ($c2 -and ($c2.repo -match "soan-bai-2027")) {
          $cfg = $c2
          Write-Host "[AUTO 1-CLICK] Tim thay & ke thua Token tu thu muc cu: $($sd.FullName)" -ForegroundColor Green
          break
        }
      }
    } catch {}
    if ($cfg) { break }
  }
}
if ($cfg) {
  $syncJson = $cfg | ConvertTo-Json -Depth 3
  try { [System.IO.File]::WriteAllText($cfgPath, $syncJson, (New-Object System.Text.UTF8Encoding $false)) } catch {}
  try { [System.IO.File]::WriteAllText($globalCfgPath, $syncJson, (New-Object System.Text.UTF8Encoding $false)) } catch {}
}

function Parse-RepoSlug([string]$inputStr) {
  $s = ($inputStr -replace '\s+', '').Trim()
  $s = $s -replace '^https?://github\.com/', ''
  $s = $s -replace '\.git$', ''
  $s = $s.Trim('/')
  return $s
}

if (-not $cfg -or -not $cfg.repo -or -not $cfg.token) {
  Write-Host "[CAU HINH LAN DAU — CHI CAN NHAP 1 LAN DUY NHAT]" -ForegroundColor Yellow
  Write-Host "Luu y: Co the dung lai chinh GitHub Token (ghp_...) cua cac app truoc!" -ForegroundColor Gray
  Write-Host ""
  $repoRaw = Read-Host "1. Dan Link Repo GitHub MOI (hoac bam Enter de dung: baigiaidenroi-com/soan-bai-2027)"
  if ([string]::IsNullOrWhiteSpace($repoRaw)) { $repoRaw = "https://github.com/baigiaidenroi-com/soan-bai-2027" }
  $repoSlug = Parse-RepoSlug $repoRaw
  if ($repoSlug -notmatch '^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$') {
    Write-Host "[LOI] Dinh dang Repo khong hop le! Phai co dang: ten-tai-khoan/ten-repo" -ForegroundColor Red
    exit 1
  }
  $tokenRaw = (Read-Host "2. Dan GitHub Personal Access Token (ghp_... hoac github_pat_...)").Trim()
  if ($tokenRaw.Length -lt 15) {
    Write-Host "[LOI] Token qua ngan hoac bi trong!" -ForegroundColor Red
    exit 1
  }
  $branchRaw = "main"
  $cfg = [PSCustomObject]@{
    repo   = $repoSlug
    branch = $branchRaw
    token  = $tokenRaw
  }
  $cfgJson = $cfg | ConvertTo-Json -Depth 3
  [System.IO.File]::WriteAllText($cfgPath, $cfgJson, (New-Object System.Text.UTF8Encoding $false))
  try { [System.IO.File]::WriteAllText($globalCfgPath, $cfgJson, (New-Object System.Text.UTF8Encoding $false)) } catch {}
  Write-Host "[OK] Da luu vinh vien vao thu muc & Windows Profile — tu lan sau chi can 1-Click!" -ForegroundColor Green
  Write-Host ""
} else {
  $repoSlug = Parse-RepoSlug $cfg.repo
  $branchRaw = if ($cfg.branch) { $cfg.branch } else { "main" }
  Write-Host "[REPO DA LUU]  https://github.com/$repoSlug (nhanh: $branchRaw)" -ForegroundColor Cyan
  Write-Host "(1-Click Tu Dong: Da luu san Repo + Token — khong can nhap lai bao gio!)" -ForegroundColor DarkGray
  Write-Host ""
}

$repoSlug = Parse-RepoSlug $cfg.repo
$branch   = if ($cfg.branch) { $cfg.branch } else { "main" }
$token    = $cfg.token.Trim()
$apiBase  = "https://api.github.com/repos/$repoSlug"
$headers  = @{
  "Authorization"        = "Bearer $token"
  "Accept"               = "application/vnd.github+json"
  "X-GitHub-Api-Version" = "2022-11-28"
  "User-Agent"           = "ELT-Master-Studio-V3-Deployer"
}

function Get-HttpErrorDetail($errRecord) {
  try {
    $resp = $errRecord.Exception.Response
    if ($null -ne $resp) {
      $stream = $resp.GetResponseStream()
      if ($null -ne $stream) {
        $reader = New-Object System.IO.StreamReader($stream)
        $bodyTxt = $reader.ReadToEnd()
        $reader.Dispose()
        if ($bodyTxt) { return $bodyTxt }
      }
    }
  } catch {}
  return $errRecord.Exception.Message
}

function Invoke-GhApi([string]$method, [string]$url, $bodyObj = $null) {
  $params = @{
    Uri         = $url
    Method      = $method
    Headers     = $headers
    ContentType = "application/json; charset=utf-8"
  }
  if ($null -ne $bodyObj) {
    $jsonBody = $bodyObj | ConvertTo-Json -Depth 10 -Compress
    $params["Body"] = [System.Text.Encoding]::UTF8.GetBytes($jsonBody)
  }
  return Invoke-RestMethod @params
}

function Get-GitBlobSha1([byte[]]$fileBytes) {
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes("blob $($fileBytes.Length)`0")
  $combined = New-Object byte[] ($headerBytes.Length + $fileBytes.Length)
  [System.Buffer]::BlockCopy($headerBytes, 0, $combined, 0, $headerBytes.Length)
  [System.Buffer]::BlockCopy($fileBytes, 0, $combined, $headerBytes.Length, $fileBytes.Length)
  $sha1 = [System.Security.Cryptography.SHA1]::Create()
  $hash = $sha1.ComputeHash($combined)
  $sha1.Dispose()
  return ([System.BitConverter]::ToString($hash) -replace '-', '').ToLowerInvariant()
}

# BUOC 1: KIEM TRA KET NOI REPO & QUYEN TOKEN
Write-Host "[1/4] Dang kiem tra ket noi toi GitHub ($repoSlug)..." -ForegroundColor White
try {
  $repoInfo = Invoke-GhApi "GET" $apiBase
  Write-Host "   -> Ket noi OK! Quyen day code: $($repoInfo.permissions.push)" -ForegroundColor Green
  if (-not $repoInfo.permissions.push) {
    Write-Host "[LOI] Token nay khong co quyen ghi (repo) len $repoSlug!" -ForegroundColor Red
    exit 1
  }
} catch {
  $errDetail = Get-HttpErrorDetail $_
  Write-Host "[LOI] Khong truy cap duoc Repo '$repoSlug'!" -ForegroundColor Red
  Write-Host "   Chi tiet: $errDetail" -ForegroundColor Yellow
  Write-Host "   Kiem tra: (1) Da bam 'Create repository' tren GitHub chua? (2) Token con han & co quyen 'repo' chua?" -ForegroundColor Yellow
  Write-Host "   Neu nhap sai, xoa file .github_deploy_config.json roi bam dup lai file nay." -ForegroundColor Cyan
  exit 1
}

# BUOC 2: TU DONG DONG DAU BUILD MOI VAO version.json DE AUTO-UPDATER PC + MOBILE CHAY NGAY
Write-Host "[2/4] Dang cap nhat buildId & gio VN moi vao version.json..." -ForegroundColor White
$verPath = Join-Path $workDir "version.json"
$nowVN   = (Get-Date).ToString("dd/MM/yyyy HH:mm:ss")
$bid     = (Get-Date).ToString("yyyyMMdd_HHmmss")
if (Test-Path $verPath) {
  $verObj = Get-Content $verPath -Raw -Encoding UTF8 | ConvertFrom-Json
} else {
  $verObj = [PSCustomObject]@{ version = "3.0.0-FINAL"; autoReloadWhenIdle = $true; note = "Cap nhat 1-Click Zero-Git" }
}
$verObj | Add-Member -NotePropertyName buildId -NotePropertyValue $bid -Force
$verObj | Add-Member -NotePropertyName updatedAtVN -NotePropertyValue $nowVN -Force
$verJson = $verObj | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText($verPath, $verJson, (New-Object System.Text.UTF8Encoding $false))
Write-Host "   -> Phien ban: V$($verObj.version) | buildId=$bid ($nowVN)" -ForegroundColor Yellow

# BUOC 3: KIEM TRA NHANH MAIN (NEU REPO MOI TRONG HOAN TOAN -> TU KHOI TAO COMMIT DAU TIEN)
Write-Host "[3/4] Dang dong bo danh sach file (Delta Sync — chi day file thay doi)..." -ForegroundColor White
$getRefUrl   = "$apiBase/git/ref/heads/$branch"
$patchRefUrl = "$apiBase/git/refs/heads/$branch"
$parentSha = $null
$baseTreeSha = $null
$remoteShaMap = @{}

try {
  $refObj = Invoke-GhApi "GET" $getRefUrl
  $parentSha = $refObj.object.sha
  $commitObj = Invoke-GhApi "GET" "$apiBase/git/commits/$parentSha"
  $baseTreeSha = $commitObj.tree.sha
  $treeObj = Invoke-GhApi "GET" "$apiBase/git/trees/$($baseTreeSha)?recursive=1"
  foreach ($item in $treeObj.tree) {
    if ($item.type -eq "blob") { $remoteShaMap[$item.path] = $item.sha }
  }
} catch {
  Write-Host "   -> Phat hien Repo moi tinh (chua co commit). Dang khoi tao nhanh '$branch'..." -ForegroundColor Yellow
  $giPath = Join-Path $workDir ".gitignore"
  $giBytes = if (Test-Path $giPath) { [System.IO.File]::ReadAllBytes($giPath) } else { [System.Text.Encoding]::UTF8.GetBytes(".github_deploy_config.json`n*.zip`n") }
  $initBody = @{
    message = "Khoi tao Repo ELT Studio 2027 V10.9.11 ($nowVN)"
    content = [System.Convert]::ToBase64String($giBytes)
    branch  = $branch
  }
  try {
    $initRes = Invoke-GhApi "PUT" "$apiBase/contents/.gitignore" $initBody
  } catch {
    $initErr = Get-HttpErrorDetail $_
    Write-Host "[LOI] Khong khoi tao duoc nhanh '$branch' tren GitHub!" -ForegroundColor Red
    Write-Host "   Chi tiet: $initErr" -ForegroundColor Yellow
    exit 1
  }
  $parentSha = $initRes.commit.sha
  $commitObj = Invoke-GhApi "GET" "$apiBase/git/commits/$parentSha"
  $baseTreeSha = $commitObj.tree.sha
  $remoteShaMap[".gitignore"] = $initRes.content.sha
}

# Loc danh sach file hop le de day len GitHub (TUYET DOI KHONG DAY TOKEN / FILE ZIP / THU MUC BAN GIAO)
$excludeNames = @(".github_deploy_config.json", "Thumbs.db", ".DS_Store")
$excludeExts  = @(".zip", ".rar", ".7z", ".bak")
$excludeDirs  = @(".git", "_BAN_GIAO_CHAT_MOI", "_BAN_GIAO_CHAT_MOI_DE_AUDIT", "node_modules")

$allLocalFiles = Get-ChildItem -Path $workDir -File -Recurse -Force | Where-Object {
  $rel = $_.FullName.Substring($workDir.Length + 1) -replace '\\', '/'
  $topDir = ($rel -split '/')[0]
  if ($excludeDirs -contains $topDir) { return $false }
  if ($excludeNames -contains $_.Name) { return $false }
  if ($excludeExts -contains $_.Extension.ToLowerInvariant()) { return $false }
  if ($_.Name -like "_backup_*") { return $false }
  return $true
}

$treeEntries = New-Object System.Collections.ArrayList
$uploadedCount = 0
$skippedCount = 0

foreach ($f in $allLocalFiles) {
  $relPath = $f.FullName.Substring($workDir.Length + 1) -replace '\\', '/'
  $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
  $localSha = Get-GitBlobSha1 $bytes

  if ($remoteShaMap.ContainsKey($relPath) -and $remoteShaMap[$relPath] -eq $localSha) {
    $skippedCount++
    continue
  }

  $b64 = [System.Convert]::ToBase64String($bytes)
  $blobRes = Invoke-GhApi "POST" "$apiBase/git/blobs" @{ content = $b64; encoding = "base64" }
  [void]$treeEntries.Add(@{
    path = $relPath
    mode = "100644"
    type = "blob"
    sha  = $blobRes.sha
  })
  $uploadedCount++
  Write-Host "   [+] Da tai len: $relPath ($([math]::Round($bytes.Length/1KB,1)) KB)" -ForegroundColor Cyan
}

# BUOC 4: CHOT DUNG 1 COMMIT DUY NHAT DE VERCEL TU DEPLOY TRONG ~20 GIAY
Write-Host "[4/4] Dang chot 1 Commit duy nhat len nhanh '$branch'..." -ForegroundColor White
if ($treeEntries.Count -eq 0) {
  Write-Host "   -> Khong co file nao thay doi so voi GitHub." -ForegroundColor Yellow
} else {
  try {
    $treeArray = [object[]]$treeEntries.ToArray()
    $newTree = Invoke-GhApi "POST" "$apiBase/git/trees" @{
      base_tree = $baseTreeSha
      tree      = $treeArray
    }
    $newCommit = Invoke-GhApi "POST" "$apiBase/git/commits" @{
      message = "Cap nhat ELT Studio 2027 V10.9.11 ($nowVN)"
      tree    = $newTree.sha
      parents = [object[]]@($parentSha)
    }
    $null = Invoke-GhApi "PATCH" $patchRefUrl @{
      sha   = $newCommit.sha
      force = $false
    }
    Write-Host "   -> Commit SHA: $($newCommit.sha.Substring(0,8)) | Tai len: $uploadedCount file | Bo qua khong doi: $skippedCount file" -ForegroundColor Green
  } catch {
    $cErr = Get-HttpErrorDetail $_
    Write-Host "[LOI] Khong chot duoc Commit len nhanh '$branch'!" -ForegroundColor Red
    Write-Host "   Chi tiet: $cErr" -ForegroundColor Yellow
    exit 1
  }
}

Write-Host ""
Write-Host "================================================================================" -ForegroundColor Green
Write-Host "  [THANH CONG 100%] DA DAY CODE LEN GITHUB (ZERO-GIT — KHONG CAN CAI GIT!)" -ForegroundColor Green
Write-Host "  - Repo GitHub: https://github.com/$repoSlug" -ForegroundColor Cyan
Write-Host "  - Vercel se tu dong build & cap nhat PC + Dien thoai sau ~20 giay!" -ForegroundColor Yellow
Write-Host "  - Neu co sua Backend: mo file Code.gs -> Ctrl+A -> dan vao Apps Script -> Deploy!" -ForegroundColor White
Write-Host "================================================================================" -ForegroundColor Green
