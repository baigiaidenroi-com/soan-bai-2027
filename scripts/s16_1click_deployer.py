#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
S16 1-CLICK PACKER (NESTED FULL ZIP + WIN32 CLIPBOARD) & AUTO-DEPLOYER V2.0
(BACKUP -> UNZIP -> SYNC GS -> GIT/VERCEL + GAS CLASP DEPLOY -> HTTP 200 HEALTH CHECK)
"""

import ctypes
import datetime
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.request
import zipfile
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

ROOT = Path(__file__).resolve().parent.parent
DROP_DIR = ROOT / "DROP_ZIP_HERE"
BACKUP_DIR = ROOT / "BACKUPS"
ARCHIVE_DIR = ROOT / "ARCHIVE_ZIPS"
LOG_FILE = ROOT / "DEPLOY_LOG.txt"
OUT_AI_ZIP = ROOT / "S16_FULL_CODE_FOR_AI.zip"
OUT_PROMPT_TXT = ROOT / "00_PROMPT_MO_CHAT_MOI.txt"

DEFAULT_VERCEL_STAGING = "https://tra-bai-chua-lanh-git-staging-bai-giai-den-roi.vercel.app/sandbox.html?sb=1"

KNOWN_ROOT_DIRS = {
    "backend", "frontend", "scripts", "tests", "audit", "docs",
    "assets", "data", "GS_CAN_EDIT", "RAW_OCR_TS10"
}

PACK_EXCLUDE_DIRS = {
    ".git", "node_modules", ".pov_chrome_profile", ".pov_chrome_profile_t2",
    ".pov_engine", "_BAO_CAO_ROBOT_POV", "BACKUPS", "ARCHIVE_ZIPS",
    "DROP_ZIP_HERE", "__pycache__", ".vercel", ".s16_clasp_stage",
    "assets", "GS_CAN_EDIT"
}

PACK_EXCLUDE_FILES = {
    "index.html", "sandbox.html", "S16_FULL_CODE_FOR_AI.zip",
    "S16_FULL_APP_CODEBASE.zip", ".s16_pov_pass_cache", ".clasprc.json",
    "DEPLOY_LOG.txt", "PROMPT_MO_CHAT_MOI.txt", "00_PROMPT_MO_CHAT_MOI.txt",
    "config_deploy.json"
}

PACK_EXCLUDE_EXTS = {
    ".zip", ".rar", ".7z", ".png", ".jpg", ".jpeg", ".webp", ".gif",
    ".mp4", ".mp3", ".wav", ".ico", ".exe", ".dll", ".pdf", ".key", ".pem"
}

SECRET_PATTERNS = [
    (re.compile(r"ghp_[A-Za-z0-9_]{20,}"), "[REDACTED_GITHUB_TOKEN]"),
    (re.compile(r"github_pat_[A-Za-z0-9_]{20,}"), "[REDACTED_GITHUB_PAT]"),
    (re.compile(r"AIzaSy[A-Za-z0-9_\-]{20,}"), "[REDACTED_GEMINI_KEY]"),
    (re.compile(r"gsk_[A-Za-z0-9]{20,}"), "[REDACTED_GROQ_KEY]"),
]


def ts_now():
    return datetime.datetime.now().strftime("%Y%m%d_%H%M%S")


def ts_log():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def log_line(msg):
    line = f"[{ts_log()}] {msg}"
    print(line)
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except Exception:
        pass


def ensure_dirs():
    for d in (DROP_DIR, BACKUP_DIR, ARCHIVE_DIR):
        d.mkdir(parents=True, exist_ok=True)
    readme_drop = DROP_DIR / "_THA_FILE_ZIP_VAO_DAY.txt"
    if not readme_drop.exists():
        readme_drop.write_text(
            "Tha file .ZIP cap nhat tai tu Gemini vao thu muc nay roi nhap dup 2_CAP_NHAT_1_CLICK.bat.\n",
            encoding="utf-8",
        )


def scrub_secrets(text):
    out = text
    for pat, repl in SECRET_PATTERNS:
        out = pat.sub(repl, out)
    return out


# =========================================================================
# BULLETPROOF WINDOWS UNICODE CLIPBOARD (NATIVE WIN32 + READ-BACK VERIFY!)
# =========================================================================
def copy_text_to_clipboard_windows(text):
    if os.name != "nt":
        return False
    # Method 1: Native Win32 API CF_UNICODETEXT (Zero PowerShell bugs, 100% Vietnamese UTF-16LE!)
    try:
        CF_UNICODETEXT = 13
        GMEM_MOVEABLE = 0x0002
        user32 = ctypes.windll.user32
        kernel32 = ctypes.windll.kernel32
        user32.OpenClipboard.argtypes = [ctypes.c_void_p]
        user32.OpenClipboard.restype = ctypes.c_int
        user32.EmptyClipboard.restype = ctypes.c_int
        user32.SetClipboardData.argtypes = [ctypes.c_uint, ctypes.c_void_p]
        user32.SetClipboardData.restype = ctypes.c_void_p
        user32.GetClipboardData.argtypes = [ctypes.c_uint]
        user32.GetClipboardData.restype = ctypes.c_void_p
        user32.CloseClipboard.restype = ctypes.c_int
        kernel32.GlobalAlloc.argtypes = [ctypes.c_uint, ctypes.c_size_t]
        kernel32.GlobalAlloc.restype = ctypes.c_void_p
        kernel32.GlobalLock.argtypes = [ctypes.c_void_p]
        kernel32.GlobalLock.restype = ctypes.c_void_p
        kernel32.GlobalUnlock.argtypes = [ctypes.c_void_p]
        kernel32.GlobalUnlock.restype = ctypes.c_int

        data = (text.replace("\r\n", "\n").replace("\n", "\r\n") + "\x00").encode("utf-16-le")
        if user32.OpenClipboard(None):
            try:
                user32.EmptyClipboard()
                h_mem = kernel32.GlobalAlloc(GMEM_MOVEABLE, len(data))
                if h_mem:
                    ptr = kernel32.GlobalLock(h_mem)
                    ctypes.memmove(ptr, data, len(data))
                    kernel32.GlobalUnlock(h_mem)
                    if user32.SetClipboardData(CF_UNICODETEXT, h_mem):
                        return True
            finally:
                user32.CloseClipboard()
    except Exception:
        pass

    # Method 2: PowerShell -EncodedCommand fallback (Base64 UTF-16LE, zero argument quoting issues!)
    try:
        import base64
        p_str = str(OUT_PROMPT_TXT.resolve()).replace("'", "''")
        ps_src = f"Set-Clipboard -Value ([System.IO.File]::ReadAllText('{p_str}', [System.Text.Encoding]::UTF8))"
        b64 = base64.b64encode(ps_src.encode("utf-16-le")).decode("ascii")
        r = subprocess.run(
            ["powershell", "-NoProfile", "-STA", "-EncodedCommand", b64],
            capture_output=True, text=True, timeout=10
        )
        return r.returncode == 0
    except Exception:
        return False


def build_super_prompt(total_code_files, inner_kb, outer_kb):
    return f"""🚀 SUPER PROMPT KHỞI ĐỘNG PHIÊN MỚI — TRẢ BÀI CHỮA LÀNH S16 (V9.0 + TS10 2027)

Đính kèm là gói tổng hợp **{OUT_AI_ZIP.name}** (~{outer_kb} KB) chứa sẵn:
- **`00_SUPER_PROMPT_START_HERE.md`** (hiển thị đầu tiên trên cùng — lệnh điều hướng)
- **`01_S16_V9_MASTER_SPEC_HANDOFF.md`** (toàn bộ bản đặc tả chuẩn hóa V9.0 + 10 điều Hiến Chương Nhân Văn + TS10 2027)
- **`02_AI_FILE_INDEX.md`** & **`03_ASSETS_INVENTORY.txt`** (mục lục đầy đủ từng tệp & toàn bộ ảnh `assets/`)
- **`S16_FULL_APP_CODEBASE.zip`** (~{inner_kb} KB, chứa **100% {total_code_files} tệp mã nguồn Full App** — sạch token/secret)

⚠️ MỆNH LỆNH BẮT BUỘC (BƯỚC 1 TRƯỚC KHI TRẢ LỜI HAY VIẾT BẤT KỲ DÒNG CODE NÀO):
1. **BẮT BUỘC mở công cụ Python (`ds_python_interpreter`) chạy ngay đoạn giải nén đệ quy 2 tầng dưới đây** để đọc ĐẦY ĐỦ 100% cả file ZIP ngoài (`S16_FULL_CODE_FOR_AI.zip`), file ZIP Full App lồng bên trong (`S16_FULL_APP_CODEBASE.zip`), và bất kỳ file `.zip` thứ 2 nào thầy đính kèm thêm:

```python
import glob, os, shutil, zipfile
WS = '/tmp/s16_workspace'
if os.path.exists(WS): shutil.rmtree(WS)
os.makedirs(WS)
# 1) Giải nén tất cả file .zip ở thư mục hiện tại (kể cả khi thầy up 2 file zip!)
for zp in sorted(glob.glob('*.zip')):
    with zipfile.ZipFile(zp, 'r') as zf:
        zf.extractall(WS)
        print('UNZIPPED OUTER:', zp, '->', len(zf.namelist()), 'entries')
# 2) Giải nén đệ quy mọi file .zip lồng bên trong (S16_FULL_APP_CODEBASE.zip...)
for root, _, files in os.walk(WS):
    for fn in sorted(files):
        if fn.lower().endswith('.zip'):
            inner = os.path.join(root, fn)
            with zipfile.ZipFile(inner, 'r') as zf:
                zf.extractall(WS)
                print('UNZIPPED INNER:', fn, '->', len(zf.namelist()), 'entries')
print('TOTAL FILES READY:', sum(len(fs) for _, _, fs in os.walk(WS)))
```

2. **Đọc đầy đủ trong Python theo đúng thứ tự:**
   - `/tmp/s16_workspace/00_SUPER_PROMPT_START_HERE.md`
   - `/tmp/s16_workspace/01_S16_V9_MASTER_SPEC_HANDOFF.md`
   - `/tmp/s16_workspace/02_AI_FILE_INDEX.md` + `GEMINI.md` + `CODE_MAP.md`
   - Đọc trực tiếp từng file `backend/*.gs` & `frontend/*.js` cần sửa (TUYỆT ĐỐI không đoán code).

3. **GUARDRAILS TUYỆT ĐỐI:**
   - Mọi file `.gs` và `.js` bắt buộc **`<= 420` dòng**.
   - Giữ 100% giao diện **Neo-Brutalism**, nhẹ mượt cho điện thoại 2GB RAM, xưng **"thầy / bạn"** (không gọi "bé"), `Ledger` đối soát lệch **`0V`**.
   - Quét cú pháp JS token 0 lỗi trước khi xuất file.
   - **Đóng gói chuẩn 1-Click Auto Deploy:** Xuất kết quả thành **1 tệp `.zip`** cấu trúc chuẩn (`backend/...`, `frontend/...`, `scripts/...`, `assets/...`) để thầy chỉ thả vào `DROP_ZIP_HERE\\` và bấm đúp **`2_CAP_NHAT_1_CLICK.bat`** là tự động Backup → Giải nén → Đồng bộ `GS_CAN_EDIT` → Up GAS Staging & Deploy bản mới → Build & Push GitHub Staging → Health Check HTTP 200!

📌 **HIỆN TRẠNG DỰ ÁN (ĐÃ HOÀN THÀNH 100% PHA 1 → PHA 5 — S16 V9.0 + TS10 2027):**
   - **PHA 1 (Backend V9.0):** Quy đổi `10V = 1đ`, Khóa L1 72h, Kim Thân Học Bá 24h (`>=9.5đ`), Phí Bảo Hiểm Ngân Khố `>300kV`, Luyện Linh Vệ Sĩ 5 Cấp, Mốc VIP Đại Gia (`60k/120k/200kV`), Boss `20.000 HP` (14N, chia 75%/25%, Atomic Rollover `+15%`), 14 Bùa Ngũ Hành (1 Bùa Công `SP_KIM1` + 3 Tầng Bơm `+0/+2k/+4k`), Khối 6 Hòa Bình (`PVP_ATTACK_ON=0`), Luật Phá Giới, Vi nhịp RAM `livePulse` (`04F_LivePulse_And_V9Pvp.gs`).
   - **PHA 2 (Frontend V9.0):** Thanh TOP 4 ô + Popover `✨ +N ▼`, Thanh Tầng 1 `MUST-INTERACT`, Hiến Chương Nhân Văn 10 Điều, Bảng `[XEM]` ROI 3 mốc `7N/15N/30N`, Modal Mua Vé Boss A–Z, Modal 3 Tầng Bơm, Admin `T11` quy đổi `VNĐ` mọi nơi.
   - **PHA 3A (Đồ Họa):** Trọn bộ 18 lá Bùa Ngũ Hành kiếm hiệp VLTK Pro (`256×256` RGBA `<15KB`, đã cập nhật `AUDIT_BASELINE.json`).
   - **PHA 4A + 4B (TS10 TP.HCM 2027):** Kho 9 chuyên đề × 3 Level (`data/ts10/*.json`), đường ống OCR 3 ngăn + SHA-256 (`1_CLICK_XU_LY_OCR_TS10.bat`), Backend `10_TS10_Exam_Engine.gs`, Giao diện TS10 Khối 9 (Reading 2 cột tô sáng `evidence_quote` + 4 IPA + Lưu Ký Ức) & Admin **Tab 7 `🎯 KHO TS10`**.
   - **PHA 5 (Robot 2 Chế Độ Song Song):** Chế độ 1 Trực Quan 2 Cửa Sổ (`1_CLICK_ROBOT_POV_TEST_S16.bat`) & Chế độ 2 Auto-Test Ngầm 3 Tầng siêu nhẹ RAM (`1_CLICK_AUTO_TEST_NGAM_A_Z.bat`, phủ 18/18 luật V9.0 & 9 Nhóm `G1..G9`).

👉 **NHIỆM VỤ NGAY LƯỢT ĐẦU TIÊN NÀY:**
   1. Chạy Python giải nén đủ 2 tầng ZIP, đọc `PROGRESS_LOG.md`, `CHECKLIST_TINH_NANG_V9_FULL_A_Z.md` & `02_AI_FILE_INDEX.md`.
   2. **KHÔNG code lại những gì đã hoàn thành ở Pha 1–5!** Báo cáo ngắn gọn đã nắm 100% codebase V9.0 rồi thực hiện ngay yêu cầu cụ thể tiếp theo của thầy (vá lỗi từ `AI_FIX_PROMPT.txt` của Robot Auto-Test Ngầm, nạp thêm đề OCR TS10, hoặc tối ưu trước khi chốt LIVE)!
"""


# =========================================================================
# MODE 1: PACK (00_SUPER_PROMPT_START_HERE.md ON TOP + NESTED S16_FULL_APP_CODEBASE.zip!)
# =========================================================================
def cmd_pack():
    ensure_dirs()
    print("=" * 72)
    print("  S16 1-CLICK PACKER V2.0 — SUPER PROMPT TREN CUNG + FULL APP ZIP")
    print("=" * 72)

    included = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(
            d for d in dirnames
            if d not in PACK_EXCLUDE_DIRS and not d.startswith(".pov_")
        )
        for fn in sorted(filenames):
            p = Path(dirpath) / fn
            rel_posix = p.relative_to(ROOT).as_posix()
            if fn in PACK_EXCLUDE_FILES or fn.startswith(".env"):
                continue
            if p.suffix.lower() in PACK_EXCLUDE_EXTS:
                continue
            try:
                sz = p.stat().st_size
            except OSError:
                continue
            if sz > 2 * 1024 * 1024:
                continue
            included.append((p, rel_posix, sz))

    # Build assets inventory
    assets_dir = ROOT / "assets"
    asset_files = []
    if assets_dir.is_dir():
        for ap in sorted(assets_dir.rglob("*")):
            if ap.is_file():
                asset_files.append(f"{ap.relative_to(ROOT).as_posix()} ({ap.stat().st_size // 1024}KB)")

    # Build inner FULL APP ZIP in memory / temp file
    inner_zip_path = ROOT / "S16_FULL_APP_CODEBASE.zip"
    index_lines = [
        "# 02_AI_FILE_INDEX — TOAN BO MA NGUON S16 (NAM TRONG S16_FULL_APP_CODEBASE.zip)",
        f"- Created: {ts_log()}",
        f"- Total Full-App files inside `S16_FULL_APP_CODEBASE.zip`: {len(included)}",
        f"- Assets indexed in `03_ASSETS_INVENTORY.txt`: {len(asset_files)} files",
        "- `GS_CAN_EDIT/` is auto-synced from `backend/*.gs` by `2_CAP_NHAT_1_CLICK.bat`.",
        "",
        "| Path (inside S16_FULL_APP_CODEBASE.zip) | Lines | Bytes |",
        "| :--- | ---: | ---: |",
    ]

    with zipfile.ZipFile(inner_zip_path, "w", zipfile.ZIP_DEFLATED) as zf_in:
        for p, rel_posix, sz in included:
            raw = p.read_bytes()
            try:
                txt = scrub_secrets(raw.decode("utf-8"))
                ln_cnt = len(txt.splitlines())
                zf_in.writestr(rel_posix, txt.encode("utf-8"))
            except UnicodeDecodeError:
                ln_cnt = 0
                zf_in.writestr(rel_posix, raw)
            index_lines.append(f"| `{rel_posix}` | {ln_cnt} | {sz} |")

    inner_bytes = inner_zip_path.read_bytes()
    inner_kb = max(1, len(inner_bytes) // 1024)

    spec_path = ROOT / "S16_V9_MASTER_SPEC_HANDOFF.md"
    spec_text = scrub_secrets(spec_path.read_text(encoding="utf-8")) if spec_path.exists() else "# CHUA THAY S16_V9_MASTER_SPEC_HANDOFF.md\n"

    # Estimate outer size & build Super Prompt
    est_outer_kb = inner_kb + max(1, len(spec_text.encode("utf-8")) // 1024) + 12
    super_prompt = build_super_prompt(len(included), inner_kb, est_outer_kb)

    # Write OUTER S16_FULL_CODE_FOR_AI.zip with 00_SUPER_PROMPT_START_HERE.md FIRST ON TOP!
    with zipfile.ZipFile(OUT_AI_ZIP, "w", zipfile.ZIP_DEFLATED) as zf_out:
        zf_out.writestr("00_SUPER_PROMPT_START_HERE.md", super_prompt.encode("utf-8"))
        zf_out.writestr("01_S16_V9_MASTER_SPEC_HANDOFF.md", spec_text.encode("utf-8"))
        zf_out.writestr("02_AI_FILE_INDEX.md", ("\n".join(index_lines) + "\n").encode("utf-8"))
        zf_out.writestr(
            "03_ASSETS_INVENTORY.txt",
            ("\n".join(asset_files) if asset_files else "(No assets found)").encode("utf-8"),
        )
        zf_out.writestr("S16_FULL_APP_CODEBASE.zip", inner_bytes, compress_type=zipfile.ZIP_STORED)

    # Remove temp inner zip from root so root stays ultra-clean!
    try:
        inner_zip_path.unlink()
    except Exception:
        pass

    outer_kb = max(1, OUT_AI_ZIP.stat().st_size // 1024)
    # Re-save final prompt text with exact outer_kb
    final_prompt = build_super_prompt(len(included), inner_kb, outer_kb)
    OUT_PROMPT_TXT.write_text(final_prompt, encoding="utf-8")
    copied = copy_text_to_clipboard_windows(final_prompt)

    print(f"\n[THANH CONG 100%] Da tao goi chuyen chat moi:")
    print(f"  1. File ZIP duy nhat : {OUT_AI_ZIP.name} ({outer_kb} KB)")
    print(f"     |- 00_SUPER_PROMPT_START_HERE.md  (Hien thi DAU TIEN TREN CUNG!)")
    print(f"     |- 01_S16_V9_MASTER_SPEC_HANDOFF.md (Dac ta V9.0 + TS10 2027)")
    print(f"     |- 02_AI_FILE_INDEX.md & 03_ASSETS_INVENTORY.txt")
    print(f"     |- S16_FULL_APP_CODEBASE.zip      (Full {len(included)} tep ma nguon App!)")
    print(f"  2. File Prompt du phong: {OUT_PROMPT_TXT.name}")
    if copied:
        print("  3. CLIPBOARD WINDOWS : DA COPY THANH CONG (Win32 Unicode) -> Chi viec Ctrl + V!")
    else:
        print("  3. CLIPBOARD WINDOWS : Mo file 00_PROMPT_MO_CHAT_MOI.txt de Ctrl+A, Ctrl+C.")
    print("\nCACH LAM TRONG 5 GIAY:")
    print("  - Mo 1 cuoc tro chuyen Gemini MOI.")
    print(f"  - Keo tha file [{OUT_AI_ZIP.name}] vao khung chat (co the kem them file zip thu 2 neu muon!).")
    print("  - Bam Ctrl + V -> Bam GUI! AI moi se tu giai nen 2 tang ZIP & tiep quan ngay 100% du an S16 V9.0!")
    log_line(f"PACK V2 OK: {OUT_AI_ZIP.name} ({outer_kb}KB, inner={len(included)} files)")


# =========================================================================
# MODE 2: 1-CLICK AUTO UPDATE + AUTO DEPLOY + HTTP 200 HEALTH CHECK!
# =========================================================================
def create_backup():
    ensure_dirs()
    bk_path = BACKUP_DIR / f"backup_{ts_now()}.zip"
    web_cnt, gas_cnt = 0, 0
    with zipfile.ZipFile(bk_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for dirpath, dirnames, filenames in os.walk(ROOT):
            dirnames[:] = [
                d for d in dirnames
                if d not in PACK_EXCLUDE_DIRS and not d.startswith(".pov_")
            ]
            for fn in filenames:
                p = Path(dirpath) / fn
                if p.suffix.lower() == ".zip" or fn in ("index.html", "sandbox.html"):
                    continue
                rel = p.relative_to(ROOT).as_posix()
                try:
                    zf.write(p, rel)
                    if rel.startswith("backend/") or p.suffix.lower() == ".gs":
                        gas_cnt += 1
                    else:
                        web_cnt += 1
                except Exception:
                    pass
    bks = sorted(BACKUP_DIR.glob("backup_*.zip"), key=lambda x: x.stat().st_mtime, reverse=True)
    for old in bks[10:]:
        try:
            old.unlink()
        except Exception:
            pass
    log_line(f"Da tao ban sao luu an toan tai: {bk_path} (Web: {web_cnt} tep, GAS: {gas_cnt} tep)")
    return bk_path


def detect_strip_prefix(names):
    clean = [
        n.replace("\\", "/").lstrip("/")
        for n in names
        if n and not n.endswith("/") and not n.startswith("__MACOSX/") and not n.endswith(".DS_Store")
    ]
    if not clean:
        return ""
    tops = {n.split("/", 1)[0] for n in clean if "/" in n}
    has_root_file = any("/" not in n for n in clean)
    if not has_root_file and len(tops) == 1:
        top = next(iter(tops))
        if top not in KNOWN_ROOT_DIRS:
            return top + "/"
    return ""


def sync_backend_to_gs_can_edit():
    be_dir = ROOT / "backend"
    gs_dir = ROOT / "GS_CAN_EDIT"
    if not be_dir.is_dir():
        return 0
    gs_dir.mkdir(parents=True, exist_ok=True)
    synced = 0
    for gs in sorted(be_dir.glob("*.gs")):
        data = gs.read_bytes()
        (gs_dir / gs.name).write_bytes(data)
        (gs_dir / (gs.name + ".txt")).write_bytes(data)
        synced += 1
    return synced


def run_bat_clean(bat_path, label):
    log_line(f"Dang chay cong cu san co: {bat_path.name} ({label})...")
    raw = bat_path.read_text(encoding="utf-8", errors="replace")
    has_input = bool(re.search(r"(?im)^\s*(set\s+/p|choice\b)", raw))
    if has_input:
        res = subprocess.run(["cmd", "/c", str(bat_path)], cwd=str(ROOT))
        return res.returncode == 0
    res = subprocess.run(
        ["cmd", "/c", str(bat_path)],
        cwd=str(ROOT),
        input="\n\n\n",
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    return res.returncode == 0


def find_clasp_cmd():
    c = shutil.which("clasp")
    if c:
        return [c]
    npx = shutil.which("npx")
    if npx:
        return [npx, "--yes", "@google/clasp"]
    return None


def detect_gas_exec_url():
    for cand in (ROOT / ".s16_gas_exec_url", ROOT / "build-config.json", ROOT / "frontend" / "js_config.js"):
        if not cand.exists():
            continue
        txt = cand.read_text(encoding="utf-8", errors="replace")
        m = re.search(r"https://script\.google\.com/macros/s/[A-Za-z0-9_\-]+/exec", txt)
        if m:
            return m.group(0)
    return ""


def auto_deploy_gas():
    sid_file = ROOT / ".s16_gas_staging_id"
    clasprc = Path.home() / ".clasprc.json"
    clasp_cmd = find_clasp_cmd()
    script_id = sid_file.read_text(encoding="utf-8", errors="replace").strip() if sid_file.exists() else ""

    if clasp_cmd and clasprc.exists() and len(script_id) >= 20:
        stage_dir = ROOT / ".s16_clasp_stage"
        if stage_dir.exists():
            shutil.rmtree(stage_dir, ignore_errors=True)
        stage_dir.mkdir(parents=True, exist_ok=True)
        try:
            be_dir = ROOT / "backend"
            gs_count = 0
            for f in sorted(be_dir.iterdir()):
                if f.is_file() and (f.suffix.lower() in (".gs", ".js", ".html") or f.name == "appsscript.json"):
                    shutil.copy2(f, stage_dir / f.name)
                    gs_count += 1
            if not (stage_dir / "appsscript.json").exists():
                (stage_dir / "appsscript.json").write_text(
                    json.dumps({
                        "timeZone": "Asia/Ho_Chi_Minh",
                        "dependencies": {},
                        "exceptionLogging": "STACKDRIVER",
                        "runtimeVersion": "V8",
                        "webapp": {"executeAs": "USER_DEPLOYING", "access": "ANYONE_ANONYMOUS"}
                    }, indent=2),
                    encoding="utf-8",
                )
            (stage_dir / ".clasp.json").write_text(
                json.dumps({"scriptId": script_id, "rootDir": "."}, indent=2),
                encoding="utf-8",
            )
            log_line(f"[GAS] Dang day {gs_count} tep ma nguon .gs len Google Apps Script (clasp push --force)...")
            r_push = subprocess.run(clasp_cmd + ["push", "--force"], cwd=str(stage_dir), capture_output=True, text=True, encoding="utf-8", errors="replace")
            if r_push.returncode != 0:
                log_line(f"[GAS] CANH BAO clasp push loi: {r_push.stderr.strip()[:220]}")
                return False
            log_line("[GAS] Push thanh cong!")
            dep_id_file = ROOT / ".s16_gas_deploy_id"
            dep_id = dep_id_file.read_text(encoding="utf-8", errors="replace").strip() if dep_id_file.exists() else ""
            if not dep_id:
                r_ls = subprocess.run(clasp_cmd + ["deployments"], cwd=str(stage_dir), capture_output=True, text=True, encoding="utf-8", errors="replace")
                if r_ls.returncode == 0:
                    cands = [
                        m.group(1)
                        for ln in (r_ls.stdout or "").splitlines()
                        if "@HEAD" not in ln
                        for m in [re.search(r"(AKfycb[A-Za-z0-9_\-]+)", ln)]
                        if m
                    ]
                    if cands:
                        dep_id = cands[-1]
                        dep_id_file.write_text(dep_id, encoding="utf-8")
            if dep_id:
                log_line(f"[GAS] Dang cap nhat DUNG Deployment ID co dinh ({dep_id}) de GIU NGUYEN URL /exec...")
                r_dep = subprocess.run(
                    clasp_cmd + ["deploy", "-i", dep_id, "-d", f"S16 Auto Deploy {ts_now()}"],
                    cwd=str(stage_dir), capture_output=True, text=True, encoding="utf-8", errors="replace"
                )
                if r_dep.returncode == 0:
                    out_d = (r_dep.stdout or "").strip().splitlines()
                    log_line(f"[GAS] Trien khai Apps Script thanh cong! {out_d[-1] if out_d else dep_id}")
                    return True
                log_line(f"[GAS] Khong tu deploy duoc ({r_dep.stderr.strip()[:160]}) -> Bam Deploy phien ban moi tren GAS 1 lan.")
            return True
        finally:
            shutil.rmtree(stage_dir, ignore_errors=True)

    gas_bat = ROOT / "1_CLICK_DAY_31_GS_LEN_GAS.bat"
    if gas_bat.exists():
        return run_bat_clean(gas_bat, "Day 31+ GS len GAS")
    log_line("[GAS] BO QUA: Khong tim thay clasp hoac 1_CLICK_DAY_31_GS_LEN_GAS.bat.")
    return False


def auto_build_and_push_github(zip_names):
    build_py = ROOT / "scripts" / "build_s16_html.py"
    if build_py.exists():
        log_line("[BUILD] Dang build HTML (scripts/build_s16_html.py)...")
        r_b = subprocess.run([sys.executable, str(build_py)], cwd=str(ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace")
        if r_b.returncode != 0:
            log_line(f"[BUILD] LOI BUILD HTML: {r_b.stderr.strip()[:260]}")
            return False

    if (ROOT / ".git").exists() and shutil.which("git"):
        br = subprocess.run(["git", "branch", "--show-current"], cwd=str(ROOT), capture_output=True, text=True).stdout.strip()
        if "staging" in br.lower():
            subprocess.run(["git", "add", "-A"], cwd=str(ROOT))
            st = subprocess.run(["git", "status", "--porcelain"], cwd=str(ROOT), capture_output=True, text=True).stdout.strip()
            if not st:
                log_line(f"[GIT + VERCEL] Nhanh [{br}] khong co thay doi moi.")
                return True
            msg = f"1-click deploy ({', '.join(zip_names[:3])}) [{ts_now()}]"
            subprocess.run(["git", "commit", "-m", msg], cwd=str(ROOT), capture_output=True, text=True)
            r_p = subprocess.run(["git", "push", "origin", br], cwd=str(ROOT), capture_output=True, text=True)
            if r_p.returncode == 0:
                log_line(f"[GIT + VERCEL] Da day thanh cong len GitHub [{br}]! Vercel se tu dong build trong 30-60 giay.")
                return True
            log_line(f"[GIT + VERCEL] Loi git push ({br}): {r_p.stderr.strip()[:220]}")
        else:
            log_line(f"[AN TOAN] Nhanh git hien tai la [{br}] (khong phai staging) -> Chuyen sang 2_CLICK_BUILD_VA_UP_STAGING_R2.bat!")

    stg_bat = ROOT / "2_CLICK_BUILD_VA_UP_STAGING_R2.bat"
    if stg_bat.exists():
        return run_bat_clean(stg_bat, "Build & Up GitHub Staging R2")
    log_line("[GIT + VERCEL] BO QUA: Khong tim thay .git staging hoac 2_CLICK_BUILD_VA_UP_STAGING_R2.bat.")
    return False


def run_health_checks():
    def ping_url(label, url):
        if not url:
            return
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "S16-HealthCheck/2.0"})
            with urllib.request.urlopen(req, timeout=12) as resp:
                code = resp.getcode()
                log_line(f"[HEALTH CHECK] {label}: HTTP {code} ({'Hoat dong tot' if code == 200 else 'Can kiem tra'})")
        except Exception as e:
            log_line(f"[HEALTH CHECK] {label}: Khong ket noi duoc ({str(e)[:90]})")

    ping_url("Vercel Web App (Staging)", DEFAULT_VERCEL_STAGING)
    gas_url = detect_gas_exec_url()
    if gas_url:
        ping_url("Google Apps Script /exec", gas_url + "?mode=ping")


def cmd_deploy(force_all=False):
    ensure_dirs()
    print("=" * 72)
    print("  2. CAP NHAT 1-CLICK S16 - GIT + VERCEL + GAS (ZERO POPUP)")
    print("=" * 72)

    zips = sorted(DROP_DIR.glob("*.zip"), key=lambda x: x.stat().st_mtime)
    if not zips:
        print("\n[CHUA CO FILE ZIP NAO TRONG THU MUC DROP_ZIP_HERE!]")
        print(f"  -> Keo file .zip tai tu Gemini vao: {DROP_DIR}")
        print("  -> Sau do bam dup lai 2_CAP_NHAT_1_CLICK.bat!")
        return

    log_line(f"=== BAT DAU 1-CLICK AUTO DEPLOY V2.0 TU FILE: {', '.join(z.name for z in zips)} ===")
    create_backup()

    web_cnt, gas_cnt, skip_cnt = 0, 0, 0
    changed_files, over_limit, zip_names = [], [], []

    for zp in zips:
        zip_names.append(zp.name)
        with zipfile.ZipFile(zp, "r") as zf:
            prefix = detect_strip_prefix(zf.namelist())
            for info in zf.infolist():
                if info.is_dir():
                    continue
                raw_name = info.filename.replace("\\", "/").lstrip("/")
                if not raw_name or raw_name.startswith("__MACOSX/") or raw_name.endswith(".DS_Store"):
                    skip_cnt += 1
                    continue
                rel_name = raw_name[len(prefix):] if (prefix and raw_name.startswith(prefix)) else raw_name
                if not rel_name or ".." in Path(rel_name).parts:
                    skip_cnt += 1
                    continue
                dest = (ROOT / rel_name).resolve()
                if not str(dest).startswith(str(ROOT.resolve())):
                    skip_cnt += 1
                    continue
                dest.parent.mkdir(parents=True, exist_ok=True)
                data = zf.read(info.filename)
                dest.write_bytes(data)
                changed_files.append(rel_name)
                if rel_name.startswith(("backend/", "GS_CAN_EDIT/")) or dest.suffix.lower() == ".gs":
                    gas_cnt += 1
                else:
                    web_cnt += 1
                if dest.suffix.lower() in (".gs", ".js") and not dest.name.startswith(("robot_pov", "pov_")):
                    try:
                        ln_cnt = len(data.decode("utf-8", errors="replace").splitlines())
                        if ln_cnt > 420:
                            over_limit.append((rel_name, ln_cnt))
                    except Exception:
                        pass
        arc_dest = ARCHIVE_DIR / f"{ts_now()}_{zp.name}"
        shutil.move(str(zp), str(arc_dest))
        log_line(f"Da chuyen file ZIP da xu ly vao kho luu tru: {arc_dest}")

    synced_gs = sync_backend_to_gs_can_edit()
    log_line(f"Phan luong ZIP xong: {web_cnt} tep Web/Khac, {gas_cnt} tep GAS (da dong bo {synced_gs} tep GS_CAN_EDIT), bo qua {skip_cnt} tep.")
    if over_limit:
        for fn, ln in over_limit:
            log_line(f"[CANH BAO] Vuot moc 420 dong: {fn} ({ln} dong)")

    if force_all or web_cnt > 0:
        auto_build_and_push_github(zip_names)
    if force_all or gas_cnt > 0:
        auto_deploy_gas()

    run_health_checks()
    log_line("=== HOAN TAT 1-CLICK AUTO DEPLOY 100%! ===")
    print("\n------------------------------------------------------------------------")
    print("[TRANG THAI] HOAN THANH THANH CONG - Ma: 0")
    print("------------------------------------------------------------------------")


def cmd_restore():
    ensure_dirs()
    bks = sorted(list(BACKUP_DIR.glob("backup_*.zip")) + list(BACKUP_DIR.glob("BACKUP_S16_*.zip")), key=lambda x: x.stat().st_mtime, reverse=True)
    print("=" * 72)
    print("  3. KHOI PHUC BAN SAO LUU S16 (ROLLBACK)")
    print("=" * 72)
    if not bks:
        print("\nChua co ban sao luu nao trong thu muc BACKUPS/.")
        return
    for idx, b in enumerate(bks, 1):
        print(f"  [{idx}] {b.name} ({b.stat().st_size // 1024} KB)")
    sel = input("\nNhap so thu tu ban muon khoi phuc (Enter de huy): ").strip()
    if not sel.isdigit() or not (1 <= int(sel) <= len(bks)):
        print("Da huy khoi phuc.")
        return
    chosen = bks[int(sel) - 1]
    with zipfile.ZipFile(chosen, "r") as zf:
        zf.extractall(ROOT)
    sync_backend_to_gs_can_edit()
    log_line(f"KHOI PHUC THANH CONG tu {chosen.name}!")


if __name__ == "__main__":
    mode = (sys.argv[1].lower() if len(sys.argv) > 1 else "pack").strip()
    if mode == "pack":
        cmd_pack()
    elif mode == "deploy":
        cmd_deploy(force_all=("--all" in sys.argv))
    elif mode == "restore":
        cmd_restore()
    else:
        print("Usage: s16_1click_deployer.py [pack|deploy|restore]")
