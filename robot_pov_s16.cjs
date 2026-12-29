'use strict';
// =========================================================================
// FILE: robot_pov_s16.cjs | S16 ROBOT POV MASTER V7.0 (DUAL-WINDOW LIVE!)
// MO TA: 1. Ho tro 2 CUA SO CHROME SONG SONG (Context A = T1 / Admin,
//           Context B = T2) dang nhap cung luc -> Lat qua lai 0.3s chung
//           kien TUONG TAC 2 CHIEU TRUC TIEP (Pha khien, Phan Chan, Soi Mat,
//           Mat Tham, Tang Qua/Cuu Bo An Danh, Loi Dai 1v1)!
//        2. Bo Loc Nhom Su Kien (G1..G8) ngay tren Bang Dao Dien -> Thay
//           chon dung nhom muon test lai bat ky luc nao!
// =========================================================================
const fs = require('node:fs');
const path = require('node:path');
const { exec, execFileSync, spawn } = require('node:child_process');
const { EVENT_GROUPS, DIRECTOR_INIT_SCRIPT, lookupCodeRef, buildAiFixPrompt, writeForensicReports } = require('./pov_director_ui.cjs');
const { createLiveSheetsManager } = require('./pov_gsheets_live.cjs');
const { runAllPhases } = require('./pov_scenarios_full.cjs');

let playwright;
try {
  playwright = require(path.join(__dirname, '.pov_engine', 'node_modules', 'playwright-core'));
} catch (e1) {
  try { playwright = require('playwright-core'); }
  catch (e2) {
    console.error('[LOI] Chua tim thay playwright-core! Hay chay bang 1_CLICK_ROBOT_POV_TEST_S16.bat.');
    process.exit(1);
  }
}

const TARGET_URL = process.env.S16_POV_URL || 'https://tra-bai-chua-lanh-git-staging-bai-giai-den-roi.vercel.app/sandbox.html?sb=1';
const SILENT_MODE = process.env.S16_SILENT_MODE === '1';
const NO_OPEN_REPORT = SILENT_MODE || process.env.S16_NO_OPEN_REPORT === '1';
const SKIP_PASSED = process.env.S16_SKIP_PASSED === '1';
const INIT_GROUPS = (process.env.S16_GROUPS || 'G1,G2,G3,G4,G5,G6,G7,G8,G9').split(',').map(x => x.trim().toUpperCase()).filter(Boolean);
const OPEN_FILTER_AT_START = !SILENT_MODE && process.env.S16_OPEN_FILTER === '1';
const PASS_CACHE_PATH = path.join(__dirname, '.s16_pov_pass_cache.json');

function loadPassCache() {
  if (process.env.S16_RESET_PASS_CACHE === '1') { try { fs.unlinkSync(PASS_CACHE_PATH); } catch (_) {} return {}; }
  try { if (fs.existsSync(PASS_CACHE_PATH)) { const o = JSON.parse(fs.readFileSync(PASS_CACHE_PATH, 'utf8')); if (o && typeof o === 'object') return o; } } catch (_) {}
  return {};
}
function savePassCache(o) { try { fs.writeFileSync(PASS_CACHE_PATH, JSON.stringify(o, null, 2), 'utf8'); } catch (_) {} }
const PASS_CACHE = loadPassCache();

const STAMP = (() => {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
})();
const REPORT_ROOT = path.join(__dirname, '_BAO_CAO_ROBOT_POV');
const RUN_DIR = process.env.S16_RUN_DIR ? path.resolve(process.env.S16_RUN_DIR) : path.join(REPORT_ROOT, `${SILENT_MODE ? 'SILENT_V9_' : 'RUN_V9_'}${STAMP}`);
const SHOT_DIR = path.join(RUN_DIR, 'shots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const SAMPLE_IMG_PATH = path.join(RUN_DIR, 'sample_penalty_test.png');
fs.writeFileSync(SAMPLE_IMG_PATH, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8BQz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC', 'base64'));

const SPEED_PRESETS = {
  xslow:  { readMs: 9000, stepMs: 1850, obsMs: 5500 },
  slow:   { readMs: 6000, stepMs: 1200, obsMs: 3600 },
  normal: { readMs: 4000, stepMs: 680,  obsMs: 2200 },
  fast:   { readMs: 1500, stepMs: 280,  obsMs: 900  },
  silent: { readMs: 0,    stepMs: 55,   obsMs: 0    }
};
function detectDualMonitorBounds() {
  try {
    const psScript = "Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Screen]::AllScreens | ForEach-Object { $b=$_.WorkingArea; ($b.X,$b.Y,$b.Width,$b.Height) -join ',' }";
    const out = execFileSync('powershell', ['-NoProfile', '-Command', psScript], { encoding: 'utf8', timeout: 4500, windowsHide: true }).trim();
    const screens = out.split(/\r?\n/).map(ln => ln.trim().split(',').map(Number)).filter(a => a.length === 4 && a.every(Number.isFinite)).map(([x, y, w, h]) => ({ x, y, w, h })).sort((a, b) => a.x - b.x);
    if (screens.length >= 2) {
      return { dualMonitor: true, left: screens[0], right: screens[1] };
    }
    if (screens.length === 1) {
      const s = screens[0], hw = Math.floor(s.w / 2);
      return { dualMonitor: false, left: { x: s.x, y: s.y, w: hw, h: s.h }, right: { x: s.x + hw, y: s.y, w: s.w - hw, h: s.h } };
    }
  } catch (_) {}
  return { dualMonitor: false, left: { x: 0, y: 0, w: 960, h: 1032 }, right: { x: 960, y: 0, w: 960, h: 1032 } };
}
const DUAL_BOUNDS = SILENT_MODE ? { dualMonitor: false, left: { x: 0, y: 0, w: 1366, h: 860 }, right: { x: 0, y: 0, w: 1366, h: 860 } } : detectDualMonitorBounds();

const CTRL = {
  paused: false,
  stepMode: false,
  skipReadNow: false,
  abortRequested: false,
  filterOpen: OPEN_FILTER_AT_START,
  filterWaiting: OPEN_FILTER_AT_START,
  selectedGroups: new Set(INIT_GROUPS),
  windowTag: 'T1',
  speedKey: SILENT_MODE ? 'silent' : 'slow',
  readMs: SILENT_MODE ? 0 : SPEED_PRESETS.slow.readMs,
  speedMs: SILENT_MODE ? 55 : SPEED_PRESETS.slow.stepMs,
  obsMs: SILENT_MODE ? 0 : SPEED_PRESETS.slow.obsMs,
  readWaitLeftMs: 0,
  readWaitTotalMs: 0,
  readPhaseLabel: '⏳ Đang dừng để thầy đọc',
  groupId: 'G1',
  phaseName: 'KHỞI ĐỘNG',
  stepIdx: 0,
  totalSteps: 17,
  curAccount: '🔒 KHÁCH',
  curTitle: SILENT_MODE ? '🥷 Auto-Test Ngầm S16 V9.0 (Headless Low-RAM)...' : '🎬 Đang khởi động Robot POV V9.0 (2 Cửa Sổ)...',
  curWillDo: '',
  curExpected: '',
  curAction: '',
  gsVerify: null,
  roleLeft: '🔵 T1 (PHÚ HÀO) — MÀN HÌNH TRÁI',
  roleRight: '🟣 T2 (TÂN THỦ) — MÀN HÌNH PHẢI',
  cueGuide: null,
  codeFe: '—',
  codeBe: '—',
  lastApi: 'Chưa có',
  passed: 0,
  skipped: 0,
  failed: 0,
  warned: 0
};

const TIMELINE = [];
const STEP_RESULTS = [];
const API_LOGS = [];
const CONSOLE_LOGS = [];
const TESTED_ITEMS = new Set();
const CROSS_INTERACTIONS = [];
const SHEET_HISTORY = [];
let SHOT_SEQ = 0;
let IN_FLIGHT_APIS = 0;
const START_MS = Date.now();

function nowTimeStr() {
  const d = new Date(), p = (n, l = 2) => String(n).padStart(l, '0');
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
}

function recordEvent(kind, msg, extra) {
  const line = `[${nowTimeStr()}] [${kind}] ${msg}${extra ? ' | ' + extra : ''}`;
  TIMELINE.push(line);
  const color = kind === 'FAIL' ? '\x1b[31m' : (kind === 'PASS' ? '\x1b[32m' : (kind === 'SKIP' ? '\x1b[36m' : (kind === 'WARN' ? '\x1b[33m' : (kind === 'SHEET' ? '\x1b[35m' : '\x1b[0m'))));
  console.log(`${color}${line}\x1b[0m`);
}

function copyToWindowsClipboard(text) {
  try {
    const child = spawn('powershell', ['-NoProfile', '-Command', 'Set-Clipboard -Value ([Console]::In.ReadToEnd())'], { windowsHide: true });
    child.stdin.write(String(text || ''), 'utf8');
    child.stdin.end();
  } catch (_) {}
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function placeWindowExact(ctx, pg, bounds) {
  if (SILENT_MODE || !bounds) return;
  try {
    const cdp = await ctx.newCDPSession(pg);
    const info = await cdp.send('Browser.getWindowForTarget');
    await cdp.send('Browser.setWindowBounds', { windowId: info.windowId, bounds: { windowState: 'normal' } });
    await sleep(120);
    await cdp.send('Browser.setWindowBounds', { windowId: info.windowId, bounds: { left: bounds.x, top: bounds.y, width: bounds.w, height: bounds.h } });
  } catch (_) {}
}
async function launchProfileContext(profileFolderName, bounds) {
  const { chromium } = playwright;
  const profileDir = path.join(__dirname, profileFolderName);
  fs.mkdirSync(profileDir, { recursive: true });
  const posArgs = bounds ? [`--window-position=${bounds.x},${bounds.y}`, `--window-size=${bounds.w},${bounds.h}`] : ['--start-maximized'];
  const baseOpts = {
    headless: false,
    viewport: null,
    ignoreDefaultArgs: ['--enable-automation'],
    args: [...posArgs, '--disable-infobars', '--disable-notifications']
  };
  let lastErr = '';
  for (const ch of ['chrome', 'msedge']) {
    try {
      recordEvent('BOOT', `Mở ${ch.toUpperCase()} (${profileFolderName})...`);
      return await chromium.launchPersistentContext(profileDir, { ...baseOpts, channel: ch });
    } catch (e) { lastErr = String(e && e.message || e).slice(0, 150); }
  }
  const tmpDir = path.join(__dirname, `.pov_tmp_${Date.now()}_${Math.floor(Math.random() * 999)}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  for (const ch of ['chrome', 'msedge']) {
    try { return await chromium.launchPersistentContext(tmpDir, { ...baseOpts, channel: ch }); }
    catch (e) { lastErr = String(e && e.message || e).slice(0, 150); }
  }
  throw new Error('Không mở được Chrome/Edge! ' + lastErr);
}

async function launchSilentBrowser() {
  const { chromium } = playwright;
  const args = [
    '--disable-gpu', '--disable-dev-shm-usage', '--mute-audio',
    '--disable-extensions', '--disable-background-networking',
    '--no-first-run', '--disable-default-apps'
  ];
  let lastErr = '';
  for (const ch of ['chrome', 'msedge']) {
    try {
      recordEvent('BOOT', `🥷 Khởi động ${ch.toUpperCase()} Headless Siêu Nhẹ RAM (1 tiến trình · 0 khóa Profile)...`);
      return await chromium.launch({ headless: true, channel: ch, args });
    } catch (e) { lastErr = String(e && e.message || e).slice(0, 150); }
  }
  try {
    recordEvent('BOOT', '🥷 Khởi động Chromium Headless mặc định...');
    return await chromium.launch({ headless: true, args });
  } catch (e) { throw new Error('Không khởi động được trình duyệt Headless! ' + lastErr + ' | ' + String(e && e.message || e)); }
}

const SILENT_LITE_INIT = () => {
  try { localStorage.setItem('s16_lite_mode', '1'); } catch (_) {}
  const inject = () => {
    if (document.getElementById('s16SilentStyle')) return;
    const st = document.createElement('style');
    st.id = 's16SilentStyle';
    st.textContent = '*,*::before,*::after{animation-duration:0.001ms !important;transition-duration:0.001ms !important;scroll-behavior:auto !important;}';
    (document.head || document.documentElement).appendChild(st);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
};

async function main() {
  let sharedBrowser = null;
  let ctxA = null, ctxB = null;
  let pageA = null, pageB = null, activePage = null;

  try {
    if (SILENT_MODE) {
      sharedBrowser = await launchSilentBrowser();
      ctxA = await sharedBrowser.newContext({ viewport: { width: 1366, height: 860 }, ignoreHTTPSErrors: true });
      pageA = await ctxA.newPage();
    } else {
      ctxA = await launchProfileContext('.pov_chrome_profile');
      pageA = ctxA.pages().length ? ctxA.pages()[0] : await ctxA.newPage();
    }
    activePage = pageA;

    const sheets = createLiveSheetsManager({ appPage: pageA, recordEvent, sheetHistory: SHEET_HISTORY });
    let manualShotPending = false;

    function exportSnapshotNow(isPartial, openFolderToo) {
      const durationSec = Math.round((Date.now() - START_MS) / 1000);
      const out = writeForensicReports({
        runDir: RUN_DIR, stamp: STAMP, targetUrl: TARGET_URL, durationSec, ctrl: CTRL,
        stepResults: STEP_RESULTS, apiLogs: API_LOGS, consoleLogs: CONSOLE_LOGS,
        timeline: TIMELINE, testedItems: TESTED_ITEMS, crossInteractions: CROSS_INTERACTIONS,
        sheetHistory: SHEET_HISTORY, isPartial: !!isPartial
      });
      copyToWindowsClipboard(out.aiFixPrompt);
      recordEvent('DONE', `📥 Xuất Báo Cáo HTML: ${out.htmlPath}`);
      recordEvent('DONE', `📥 Xuất Full Log + Bugs TXT: ${out.txtPath}`);
      exec(`start "" "${out.htmlPath}"`);
      if (openFolderToo) exec(`explorer.exe "${RUN_DIR}"`);
      return out;
    }

    let nextDemoRoll = '';
    async function attachPageHooks(p, winLabel) {
      if (SILENT_MODE) await p.addInitScript(SILENT_LITE_INIT);
      else await p.addInitScript(DIRECTOR_INIT_SCRIPT);
      await p.route('**/exec*', async route => {
        const req = route.request();
        if (nextDemoRoll && req.method() === 'POST') {
          try {
            const pd = JSON.parse(req.postData() || '{}');
            if ((pd.mode === 'pvpAction' && pd.spellId === 'SP_KIM1') || (pd.mode === 'bossTetAction' && pd.action === 'castArmorBreak')) {
              pd.demoRoll = nextDemoRoll;
              nextDemoRoll = '';
              await route.continue({ postData: JSON.stringify(pd) });
              return;
            }
          } catch (_) {}
        }
        await route.continue();
      });
      await p.exposeFunction('__povSendCmd', (cmd, val) => {
        if (cmd === 'togglePause') {
          CTRL.paused = !CTRL.paused; CTRL.stepMode = false;
          recordEvent('POV', CTRL.paused ? '⏸ THẦY TẠM DỪNG (F8)' : '▶ THẦY TIẾP TỤC (F8)');
        } else if (cmd === 'skipRead') {
          CTRL.skipReadNow = true; CTRL.paused = false;
        } else if (cmd === 'stepOnce') {
          CTRL.stepMode = true; CTRL.paused = false; CTRL.skipReadNow = true;
          recordEvent('POV', '⏭ CHẾ ĐỘ 1 BƯỚC');
        } else if (cmd === 'openFilter') {
          CTRL.filterOpen = true; CTRL.paused = true;
          recordEvent('POV', '🎯 Mở bảng Lọc Nhóm Sự Kiện');
        } else if (cmd === 'closeFilter') {
          CTRL.filterOpen = false; CTRL.filterWaiting = false;
        } else if (cmd === 'applyFilter' && val) {
          const arr = String(val).split(',').map(x => x.trim().toUpperCase()).filter(Boolean);
          CTRL.selectedGroups = new Set(arr);
          CTRL.filterOpen = false; CTRL.filterWaiting = false; CTRL.paused = false; CTRL.skipReadNow = true;
          if (CTRL.stepIdx > 0 && !CTRL.selectedGroups.has(CTRL.groupId)) CTRL.jumpFilterNow = true;
          recordEvent('POV', `🎯 Áp dụng bộ lọc nhóm sự kiện: [${arr.join(', ')}]`);
        } else if (cmd === 'speed' && SPEED_PRESETS[val]) {
          CTRL.speedKey = val; CTRL.readMs = SPEED_PRESETS[val].readMs; CTRL.speedMs = SPEED_PRESETS[val].stepMs; CTRL.obsMs = SPEED_PRESETS[val].obsMs; recordEvent('POV', `⚡ Đổi tốc độ: ${val.toUpperCase()} (Đọc ${CTRL.readMs/1000}s · Quan sát ${CTRL.obsMs/1000}s)`);
        } else if (cmd === 'manualShot') {
          manualShotPending = true;
        } else if (cmd === 'jumpSheet' && val) {
          sheets.quickOpen(val).catch(e => recordEvent('WARN', 'Mở Sheet lỗi', String(e.message || e)));
        } else if (cmd === 'jumpSheetAndPause' && val) {
          CTRL.paused = true;
          sheets.quickOpen(val).catch(e => recordEvent('WARN', 'Mở Sheet lỗi', String(e.message || e)));
        } else if (cmd === 'copyBugs') {
          copyToWindowsClipboard(buildAiFixPrompt(STEP_RESULTS, TARGET_URL, STAMP, true));
        } else if (cmd === 'clearPassCache') {
          Object.keys(PASS_CACHE).forEach(k => delete PASS_CACHE[k]); savePassCache(PASS_CACHE);
        } else if (cmd === 'exportNow') {
          CTRL.paused = true; exportSnapshotNow(true, true);
        } else if (cmd === 'stopNow') {
          CTRL.abortRequested = true; CTRL.paused = false; CTRL.skipReadNow = true; CTRL.filterWaiting = false;
        }
        syncHud().catch(() => {});
      });

      const reqStartMap = new WeakMap(), reqMetaMap = new WeakMap();
      p.on('request', req => {
        const u = req.url();
        if (u.includes('script.google.com') || u.includes('script.googleusercontent.com')) {
          if (!reqStartMap.has(req)) {
            IN_FLIGHT_APIS++; reqStartMap.set(req, Date.now());
            let lbl = `[${winLabel}] ${req.method()}`;
            try { const ps = new URL(u); const m = ps.searchParams.get('mode') || '', c = ps.searchParams.get('cmd') || ps.searchParams.get('action') || ''; if (m) lbl = `[${winLabel}] GET ${m}${c ? ':' + c : ''}`; } catch (_) {}
            if (req.method() === 'POST') { try { const pd = JSON.parse(req.postData() || '{}'); lbl = `[${winLabel}] POST ${pd.mode || '?'}:${pd.action || pd.cmd || ''}`; } catch (_) {} }
            reqMetaMap.set(req, lbl);
          }
        }
      });
      p.on('requestfailed', req => { if (reqStartMap.has(req)) IN_FLIGHT_APIS = Math.max(0, IN_FLIGHT_APIS - 1); });
      p.on('response', async res => {
        const u = res.url();
        if (!u.includes('script.google.com') && !u.includes('script.googleusercontent.com')) return;
        if (res.status() >= 300 && res.status() < 400) return;
        const req = res.request(); IN_FLIGHT_APIS = Math.max(0, IN_FLIGHT_APIS - 1);
        const ms = reqStartMap.has(req) ? (Date.now() - reqStartMap.get(req)) : 0;
        const label = reqMetaMap.get(req) || `[${winLabel}] GAS`;
        let bodySummary = `HTTP ${res.status()}`, ok = res.status() >= 200 && res.status() < 300;
        try {
          const txt = await res.text();
          if (txt && txt.trim().startsWith('{')) {
            const j = JSON.parse(txt); ok = j.status === 'ok';
            if (j.adminToken) sheets.captureAuthFromPage(u.split('?')[0], j.adminToken);
            bodySummary = `status=${j.status || '?'}` + (j.balance !== undefined ? ` bal=${j.balance}` : '') + (j.message ? ` msg="${String(j.message).slice(0, 95)}"` : '');
          }
        } catch (_) {}
        API_LOGS.push({ time: nowTimeStr(), label, ms, ok, summary: bodySummary });
        CTRL.lastApi = `${label} (${ms}ms) ${ok ? '✅' : '❌'}`;
        recordEvent('API', `${label} (${ms}ms)`, bodySummary);
        syncHud().catch(() => {});
      });
      p.on('console', msg => {
        if (msg.type() === 'error') {
          const txt = msg.text();
          if (txt.includes('vercel.live') || txt.includes('favicon.ico')) CONSOLE_LOGS.push({ time: nowTimeStr(), level: 'INFO', text: '[Bỏ qua] ' + txt });
          else { CONSOLE_LOGS.push({ time: nowTimeStr(), level: 'ERROR', text: `[${winLabel}] ${txt}` }); }
        }
      });
      p.on('pageerror', err => { CONSOLE_LOGS.push({ time: nowTimeStr(), level: 'PAGEERROR', text: `[${winLabel}] ${String(err && err.stack || err)}` }); });
    }

    await attachPageHooks(pageA, 'WIN1');

    let lastHudSigA = '', lastHudSigB = '';
    async function syncHud(force) {
      if (SILENT_MODE) return;
      const payload = {
        paused: CTRL.paused, speedKey: CTRL.speedKey, windowTag: CTRL.windowTag,
        filterOpen: CTRL.filterOpen, allGroups: EVENT_GROUPS, selectedGroups: Array.from(CTRL.selectedGroups),
        groupId: CTRL.groupId, phaseName: CTRL.phaseName,
        stepIdx: CTRL.stepIdx, totalSteps: CTRL.totalSteps, curAccount: CTRL.curAccount,
        curTitle: CTRL.curTitle, curWillDo: CTRL.curWillDo, curExpected: CTRL.curExpected, curAction: CTRL.curAction,
        gsVerify: CTRL.gsVerify, roleLeft: CTRL.roleLeft, roleRight: CTRL.roleRight, cueGuide: CTRL.cueGuide, codeFe: CTRL.codeFe, codeBe: CTRL.codeBe, lastApi: CTRL.lastApi,
        readWaitLeftMs: CTRL.readWaitLeftMs, readWaitTotalMs: CTRL.readWaitTotalMs, readPhaseLabel: CTRL.readPhaseLabel,
        passed: CTRL.passed, skipped: CTRL.skipped, failed: CTRL.failed, warned: CTRL.warned,
        apiCount: API_LOGS.length, elapsedSec: Math.round((Date.now() - START_MS) / 1000),
        recentSteps: STEP_RESULTS.slice(-6).map(r => ({ idx: r.idx, status: r.status, title: r.title }))
      };
      const isDualOn = !!(pageB && !pageB.isClosed());
      for (const [pg, tag] of [[pageA, 'T1'], [pageB, 'T2']]) {
        if (!pg || pg.isClosed()) continue;
        const fullP = { ...payload, windowTag: tag, dualActive: isDualOn, isActiveWin: pg === activePage, readWaitLeftMs: Math.ceil((payload.readWaitLeftMs || 0) / 500) * 500 };
        const sig = JSON.stringify({ ...fullP, elapsedSec: 0 });
        if (!force && ((tag === 'T1' && sig === lastHudSigA) || (tag === 'T2' && sig === lastHudSigB))) continue;
        if (tag === 'T1') lastHudSigA = sig; else lastHudSigB = sig;
        try { await pg.evaluate(st => { if (typeof window.__povUpdateHud === 'function') window.__povUpdateHud(st); }, fullP); } catch (_) {}
      }
    }

    // =====================================================================
    // TRUE 50/50 SIDE-BY-SIDE DUAL WINDOWS (TRÁI = T1 | PHẢI = T2 CÙNG LÚC!)
    // =====================================================================
    const LEFT_BOUNDS = DUAL_BOUNDS.left;
    const RIGHT_BOUNDS = DUAL_BOUNDS.right;

    let dualPreppedOnce = false;
    async function prepSandboxDualClean() {
      if (dualPreppedOnce) return;
      dualPreppedOnce = true;
      try {
        const apiUrl = await pageA.evaluate(() => (typeof window.getApiUrl === 'function') ? window.getApiUrl() : ((window.S16_CONFIG && window.S16_CONFIG.API_URL) || '')).catch(() => '');
        if (!apiUrl || !apiUrl.startsWith('https://script.google.com/')) return;
        recordEvent('BOOT', '🧹 Chuẩn hóa Ví T1 = 500.000V & T2 = 500.000V + Nạp đủ Pháp Bảo 5 màn Demo 2 chiều...');
        const rAdm = await fetch(apiUrl, {
          method: 'POST', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ mode: 'verifyAdminLogin', grade: 'SANDBOX' })
        });
        const jAdm = JSON.parse(await rAdm.text());
        if (!jAdm || !jAdm.adminToken) return;
        sheets.captureAuthFromPage(apiUrl, jAdm.adminToken);
        const tx = 'PREPDEMO_' + Date.now();
        const rPrep = await fetch(apiUrl, {
          method: 'POST', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ mode: 'adminAction', cmd: 'prepDualDemo', grade: 'SANDBOX', adminToken: jAdm.adminToken, requestId: tx })
        });
        const jPrep = JSON.parse(await rPrep.text());
        if (jPrep && jPrep.status === 'ok') {
          recordEvent('PASS', '🧹 Chuẩn bị SANDBOX sạch 100% trước Demo 2 chiều', jPrep.message);
        } else {
          recordEvent('INFO', 'prepDualDemo chưa triển khai trên GAS (sẽ dùng vốn hiện tại)', jPrep ? jPrep.message : '');
        }
        await sheets.refreshLinks();
      } catch (eP) {
        recordEvent('INFO', 'Bỏ qua prepDualDemo tự động', String(eP && eP.message || eP).slice(0, 100));
      }
    }

    async function callSandboxAdmin(cmd, extra) {
      const apiUrl = await pageA.evaluate(() => (typeof window.getApiUrl === 'function') ? window.getApiUrl() : ((window.S16_CONFIG && window.S16_CONFIG.API_URL) || '')).catch(() => '');
      if (!apiUrl || !apiUrl.startsWith('https://script.google.com/')) return { status: 'error', message: 'Không tìm thấy API URL!' };
      const rAdm = await fetch(apiUrl, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ mode: 'verifyAdminLogin', grade: 'SANDBOX' }) });
      const jAdm = JSON.parse(await rAdm.text());
      if (!jAdm || !jAdm.adminToken) return { status: 'error', message: 'Không lấy được adminToken SANDBOX!' };
      const payload = Object.assign({ mode: 'adminAction', cmd, grade: 'SANDBOX', adminToken: jAdm.adminToken, requestId: 'POVADM_' + Date.now() + '_' + Math.floor(Math.random() * 999) }, extra || {});
      const rCmd = await fetch(apiUrl, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      return JSON.parse(await rCmd.text());
    }

    async function clearT2HardProtectOnSandbox() {
      try {
        const apiUrl = await pageA.evaluate(() => (typeof window.getApiUrl === 'function') ? window.getApiUrl() : ((window.S16_CONFIG && window.S16_CONFIG.API_URL) || '')).catch(() => '');
        if (!apiUrl || !apiUrl.startsWith('https://script.google.com/')) return;
        const rAdm = await fetch(apiUrl, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ mode: 'verifyAdminLogin', grade: 'SANDBOX' }) });
        const jAdm = JSON.parse(await rAdm.text());
        if (!jAdm || !jAdm.adminToken) return;
        await fetch(apiUrl, {
          method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ mode: 'adminAction', cmd: 'prepDualDemo', subMode: 'CLEAR_HARD', grade: 'SANDBOX', adminToken: jAdm.adminToken, requestId: 'CLRH_' + Date.now() })
        });
      } catch (_) {}
    }

    async function setSceneRoles(roleL, roleR) {
      CTRL.roleLeft = roleL;
      CTRL.roleRight = roleR;
      await syncHud();
    }

    async function cueSpotlight(which, headline, whatNext, watchFor) {
      if (which === 'T2' && pageB && !pageB.isClosed()) { activePage = pageB; CTRL.windowTag = 'T2'; }
      else { activePage = pageA; CTRL.windowTag = 'T1'; }
      if (SILENT_MODE) { recordEvent('POV', `[SILENT:${CTRL.windowTag}] ${headline}`); return; }
      await activePage.bringToFront().catch(() => {});
      CTRL.cueGuide = { headline, whatNext, watchFor };
      CTRL.curAction = headline + ' — ' + whatNext;
      recordEvent('POV', `🎬 [SPOTLIGHT ${which}] ${headline} | ${whatNext}`);
      await syncHud();
      await countdownPause(CTRL.readMs, `👀 HÃY NHÌN MÀN HÌNH ${which === 'T2' ? 'PHẢI (T2)' : 'TRÁI (T1)'}`);
      CTRL.cueGuide = null;
      await syncHud();
    }

    async function dismissGhostIfPopup() {
      // AUTO-SOLVE SỔ TAY THÙ VẶT 100% HOÀN HẢO (5/5) NGAY LẬP TỨC KHI GẶP KHẢO BÀI BẤT NGỜ!
      const hasGhost = await activePage.evaluate(() => {
        const t = ((document.getElementById('s16ModalTitle') || {}).textContent || '');
        if (t.includes('THÁI PHÓ KHẢO BÀI') || t.includes('SỔ TAY THÙ VẶT')) return true;
        return !!((window.AppState && window.AppState.pvpState && (window.AppState.pvpState.ghostCount || 0) > 0));
      }).catch(() => false);
      if (!hasGhost) return;

      recordEvent('POV', '👻 Phát hiện [Thái Phó Khảo Bài Bất Ngờ] -> Robot tự làm liền 100% HOÀN HẢO để mở khóa sạch sẽ!');
      // Open Ghost Modal if not already open
      if (!(await activePage.locator('[data-act="startGhostQuizNow"]').isVisible().catch(() => false))) {
        await activePage.evaluate(() => { if (typeof window.openGhostQuestModal === 'function') window.openGhostQuestModal(); }).catch(() => {});
        await sleep(350);
      }
      if (await activePage.locator('[data-act="startGhostQuizNow"]').isVisible().catch(() => false)) {
        await activePage.locator('[data-act="startGhostQuizNow"]').click();
        await activePage.waitForSelector('#s16BtnCheck', { timeout: 12000 }).catch(() => {});
        for (let q = 0; q < 15; q++) {
          if (!(await activePage.locator('#s16BtnCheck').isVisible().catch(() => false))) break;
          const ansEn = await activePage.evaluate(() => {
            const ex = window.AppState && window.AppState.exam;
            if (!ex || !ex.qs || !ex.qs[ex.idx]) return '';
            return String(ex.qs[ex.idx].en || '').trim();
          }).catch(() => '');
          if (!ansEn) break;
          const inpCount = await activePage.locator('#s16InpBox input').count();
          if (inpCount > 1) {
            const parts = ansEn.split(/\s+/);
            for (let pi = 0; pi < inpCount; pi++) {
              await activePage.locator('#s16InpBox input').nth(pi).fill(parts[pi] || ansEn);
            }
          } else if (inpCount === 1) {
            await activePage.locator('#s16InpBox input').first().fill(ansEn);
          }
          await activePage.locator('#s16BtnCheck').click();
          await sleep(450);
        }
        await waitNetworkQuiet(3500);
        await sleep(700);
        if (await activePage.locator('[data-act="goDash"]').first().isVisible().catch(() => false)) {
          await activePage.locator('[data-act="goDash"]').first().click();
          await activePage.waitForSelector('#s16TopBaloBtn', { timeout: 12000 }).catch(() => {});
        }
        await closeAllModals();
        recordEvent('PASS', '👻 Đã auto hoàn thành Sổ Tay Thù Vặt 100% hoàn hảo -> Mở khóa toàn bộ Chợ Đen & Kho Rương!');
      }
    }

    async function ensureDualWindows() {
      if (!ctxA || !pageA || pageA.isClosed()) {
        ctxA = await launchProfileContext('.pov_chrome_profile', LEFT_BOUNDS);
        pageA = ctxA.pages().length ? ctxA.pages()[0] : await ctxA.newPage();
        await attachPageHooks(pageA, 'TRAI-T1');
      }
      await placeWindowExact(ctxA, pageA, LEFT_BOUNDS);
      await prepSandboxDualClean();
      activePage = pageA; CTRL.windowTag = 'T1';
      await ensureRoleActive('T1');
      await dismissGhostIfPopup();
      await refreshActiveStudentLive();
      await pageA.evaluate(() => { document.title = '👤 BÊN TRÁI: T1 (Phú Hào) — S16'; }).catch(() => {});

      if (!ctxB || !pageB || pageB.isClosed()) {
        if (SILENT_MODE) {
          recordEvent('BOOT', '🥷 Mở Context T2 cô lập trong cùng 1 tiến trình Headless (siêu nhẹ RAM)...');
          ctxB = await sharedBrowser.newContext({ viewport: { width: 1366, height: 860 }, ignoreHTTPSErrors: true });
          pageB = await ctxB.newPage();
        } else {
          recordEvent('BOOT', `🪟 Sắp xếp 2 Cửa Sổ SONG SONG (${DUAL_BOUNDS.dualMonitor ? '2 MÀN HÌNH TRÁI/PHẢI' : '50/50 CÙNG MÀN HÌNH'}): TRÁI=T1 | PHẢI=T2!`);
          ctxB = await launchProfileContext('.pov_chrome_profile_t2', RIGHT_BOUNDS);
          pageB = ctxB.pages().length ? ctxB.pages()[0] : await ctxB.newPage();
        }
        await attachPageHooks(pageB, 'PHAI-T2');
        await placeWindowExact(ctxB, pageB, RIGHT_BOUNDS);
        activePage = pageB; CTRL.windowTag = 'T2';
        await pageB.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 35000 });
        await sleep(SILENT_MODE ? 250 : 900);
        await doLoginAccount('T2', { grade: 'SANDBOX', loginCode: '' });
        await dismissGhostIfPopup();
        if (!SILENT_MODE) await pageB.evaluate(() => { document.title = '🎯 BÊN PHẢI: T2 (Tân Thủ) — S16'; }).catch(() => {});
      } else {
        await placeWindowExact(ctxB, pageB, RIGHT_BOUNDS);
      }
      activePage = pageA; CTRL.windowTag = 'T1';
      await syncHud();
    }

    async function flipTo(which, bannerNote) {
      if (which === 'T2' && pageB && !pageB.isClosed()) {
        activePage = pageB; CTRL.windowTag = 'T2';
      } else {
        activePage = pageA; CTRL.windowTag = 'T1';
      }
      if (SILENT_MODE) { if (bannerNote) recordEvent('POV', `[SILENT:${CTRL.windowTag}] ${bannerNote}`); return; }
      await activePage.bringToFront().catch(() => {});
      if (bannerNote) { CTRL.curAction = bannerNote; recordEvent('POV', `👀 ${bannerNote}`); }
      await syncHud();
      await povWait(Math.round((CTRL.obsMs || 3500) * 0.45), bannerNote || 'Chuyển tiêu điểm...');
    }
    async function refreshActiveStudentLive() {
      const a0 = API_LOGS.length;
      await activePage.evaluate(async () => {
        if (typeof window.refreshPvpFromServer === 'function') {
          try { await window.refreshPvpFromServer(true); } catch (_) {}
        }
        var pv = window.AppState && window.AppState.pvpState;
        if (pv && window.AppState && window.AppState.profile) {
          if (typeof pv.myGold === 'number') window.AppState.profile.gold = pv.myGold;
          if (pv.myInv) window.AppState.profile.inventory = pv.myInv;
        }
        if (typeof window.renderCurrentScreen === 'function') window.renderCurrentScreen();
      }).catch(() => {});
      await waitForApiAfter(a0, 12000);
      await sleep(450);
    }

    async function highlightSelector(selector, label) {
      if (SILENT_MODE) return;
      try {
        const loc = activePage.locator(selector).first();
        if (await loc.isVisible().catch(() => false)) {
          await loc.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
          await sleep(120);
          const box = await loc.boundingBox();
          if (box) await activePage.evaluate(({ r, lbl }) => window.__povHighlight && window.__povHighlight(r, lbl, false), { r: box, lbl: label });
        }
      } catch (_) {}
    }

    async function pinSheet(which, tabName, note, opts = {}) {
      const entry = await sheets.recordSheetTouch(which, tabName, note, { ...opts, stepIdx: CTRL.stepIdx, autoOpen: false });
      CTRL.gsVerify = {
        ready: true, which, fileName: entry.fileName, tabName: entry.tabName, rowNum: entry.rowNum,
        rowLabel: entry.rowNum > 1 ? `Dòng #${entry.rowNum} (mới nhất vừa ghi!)` : (opts.studentId ? `Dòng HS ${opts.studentId}` : 'Đầu bảng'),
        studentId: opts.studentId || '', expectSee: (CTRL.gsVerify && CTRL.gsVerify.expectSee) || note, url: entry.url
      };
      await syncHud();
      return entry;
    }

    async function takeShot(tag, forceShot) {
      if (SILENT_MODE && !forceShot) return '';
      SHOT_SEQ++;
      const fname = `${String(SHOT_SEQ).padStart(2, '0')}_${String(tag || 'shot').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 44)}.png`;
      const full = path.join(SHOT_DIR, fname);
      try { await activePage.screenshot({ path: full, fullPage: false }); return `shots/${fname}`; } catch (_) { return ''; }
    }

    async function captureSilentForensic(errMsg) {
      let domSnap = { screen: '?', grade: '?', user: '?', gold: '?', modalTitle: '', toast: '' };
      try {
        domSnap = await activePage.evaluate(() => {
          const as = window.AppState || {};
          const modOn = document.getElementById('s16ModalOv')?.classList.contains('show');
          return {
            screen: as.screen || '?', grade: as.grade || '?', user: as.studentId || '?',
            gold: (as.profile && as.profile.gold !== undefined) ? String(as.profile.gold) : ((document.getElementById('s16GoldMain') || {}).textContent || '?'),
            modalTitle: modOn ? ((document.getElementById('s16ModalTitle') || {}).textContent || '').trim() : 'Không có modal',
            toast: ((document.getElementById('s16Toast') || {}).textContent || '').trim()
          };
        });
      } catch (_) {}
      const recentApis = API_LOGS.slice(-5);
      let probableCause = 'Kiểm tra ảnh chụp & 5 API gần nhất.';
      if (/intercepts pointer events/i.test(errMsg)) probableCause = 'Modal bật đè lên nút đang bấm.';
      else if (/Timeout/i.test(errMsg)) probableCause = 'Timeout chờ phần tử hoặc GAS phản hồi lâu.';
      else if (recentApis.some(a => !a.ok)) probableCause = 'Lỗi từ Backend GAS — xem dòng đỏ ở API.';
      return { ...domSnap, recentApis, probableCause };
    }

    async function waitIfPaused(actionText) {
      if (actionText) CTRL.curAction = actionText;
      await syncHud();
      while ((CTRL.paused || CTRL.filterWaiting) && !CTRL.abortRequested) {
        if (manualShotPending) { manualShotPending = false; const s = await takeShot('manual_shot'); recordEvent('POV', `📸 Lưu ảnh tay: ${s}`); }
        await syncHud();
        await sleep(250);
      }
      if (CTRL.abortRequested) throw new Error('__USER_ABORT__');
      if (CTRL.jumpFilterNow) throw new Error('__JUMP_FILTER__');
    }

    async function countdownPause(totalMs, labelText) {
      if (SILENT_MODE || !totalMs || totalMs <= 0) return;
      CTRL.skipReadNow = false; CTRL.readWaitTotalMs = totalMs; CTRL.readPhaseLabel = labelText || '⏳ Đang dừng để thầy đọc';
      let left = totalMs;
      while (left > 0 && !CTRL.skipReadNow && !CTRL.abortRequested) {
        CTRL.readWaitLeftMs = left;
        await waitIfPaused(`${CTRL.readPhaseLabel} (${(left / 1000).toFixed(1)}s)...`);
        if (CTRL.skipReadNow || CTRL.abortRequested) break;
        const d = Math.min(250, left); await sleep(d); left -= d;
      }
      CTRL.readWaitLeftMs = 0; CTRL.readWaitTotalMs = 0; CTRL.skipReadNow = false;
      await syncHud();
    }

    async function povWait(ms, note) {
      if (SILENT_MODE) { const s = Math.min(Math.max(0, ms || 0), 220); if (s > 0) await sleep(s); return; }
      await waitIfPaused(note || `Chờ ${ms}ms...`);
      let left = ms;
      while (left > 0) {
        if (CTRL.abortRequested) throw new Error('__USER_ABORT__');
      if (CTRL.jumpFilterNow) throw new Error('__JUMP_FILTER__');
        if (CTRL.paused) await waitIfPaused(note);
        const d = Math.min(250, left); await sleep(d); left -= d;
      }
    }

    async function waitForApiAfter(apiIndexBefore, timeoutMs = 20000) {
      const t0 = Date.now();
      while (Date.now() - t0 < timeoutMs) {
        if (CTRL.abortRequested) throw new Error('__USER_ABORT__');
      if (CTRL.jumpFilterNow) throw new Error('__JUMP_FILTER__');
        if (API_LOGS.length > apiIndexBefore && IN_FLIGHT_APIS === 0) { await sleep(260); return true; }
        await sleep(180);
      }
      return API_LOGS.length > apiIndexBefore;
    }

    async function waitNetworkQuiet(maxMs = 2200) {
      const t0 = Date.now();
      while (IN_FLIGHT_APIS > 0 && Date.now() - t0 < maxMs) await sleep(160);
    }

    async function povClick(selector, label, opts = {}) {
      await waitIfPaused(`Chuẩn bị bấm: ${label}`);
      for (let tries = 1; tries <= 3; tries++) {
        try {
          const loc = activePage.locator(selector).first();
          await loc.waitFor({ state: 'visible', timeout: opts.timeout || 15000 });
          await loc.evaluate(el => el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }));
          await sleep(100);
          if (!SILENT_MODE) {
            const box = await loc.boundingBox();
            if (box) {
              await activePage.evaluate(({ r, lbl }) => window.__povHighlight && window.__povHighlight(r, lbl, false), { r: box, lbl: label });
              await povWait(Math.round(CTRL.speedMs * 0.55), `👉 ${label}`);
              await activePage.evaluate(({ r, lbl }) => window.__povHighlight && window.__povHighlight(r, lbl, true), { r: box, lbl: label });
              await sleep(95);
            }
          }
          await loc.click({ timeout: 10000, force: !!opts.force });
          recordEvent('CLICK', `${label} (${selector})`);
          if (!SILENT_MODE) {
            await activePage.evaluate(() => window.__povHighlight && window.__povHighlight(null)).catch(() => {});
            await povWait(opts.afterMs || Math.round(CTRL.speedMs * 0.4), `Đã bấm: ${label}`);
          } else { await sleep(Math.min(opts.afterMs || 60, 120)); }
          return;
        } catch (e) {
          if (tries < 3 && /not attached|not stable|detached/i.test(String(e && e.message || e))) { await sleep(380); continue; }
          throw e;
        }
      }
    }

    async function povType(selector, text, label) {
      await waitIfPaused(`Gõ "${text}" vào: ${label}`);
      const loc = activePage.locator(selector).first();
      await loc.waitFor({ state: 'visible', timeout: 12000 });
      await loc.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await sleep(80);
      if (SILENT_MODE) {
        await loc.fill(String(text));
        recordEvent('TYPE', `${label} <= "${text}"`);
        return;
      }
      const box = await loc.boundingBox();
      if (box) {
        await activePage.evaluate(({ r, lbl }) => window.__povHighlight && window.__povHighlight(r, lbl, false), { r: box, lbl: label });
        await povWait(Math.round(CTRL.speedMs * 0.3), `⌨️ ${label}`);
      }
      await loc.click(); await loc.fill('');
      await loc.type(String(text), { delay: CTRL.speedKey === 'fast' ? 14 : 26 });
      recordEvent('TYPE', `${label} <= "${text}"`);
      await activePage.evaluate(() => window.__povHighlight && window.__povHighlight(null)).catch(() => {});
    }

    async function getToastText() { try { return (await activePage.locator('#s16Toast').textContent() || '').trim(); } catch (_) { return ''; } }

    async function closeAllModals() {
      for (let i = 0; i < 6; i++) {
        if (await activePage.locator('#s16DialogOv.show').isVisible().catch(() => false)) {
          const ok = activePage.locator('#s16DialogOv.show #s16DlgOk');
          if (await ok.isVisible().catch(() => false)) { await ok.click().catch(() => {}); await sleep(200); continue; }
        }
        if (await activePage.locator('#s16UseDoneBtn').isVisible().catch(() => false)) { await activePage.locator('#s16UseDoneBtn').click().catch(() => {}); await sleep(200); continue; }
        if (await activePage.locator('#s16ChestClose').isVisible().catch(() => false)) { await activePage.locator('#s16ChestClose').click().catch(() => {}); await sleep(200); continue; }
        if (await activePage.locator('#s16ModalOv.show').isVisible().catch(() => false)) { await activePage.locator('#s16ModalOv [data-act="closeModal"]').first().click().catch(() => {}); await sleep(200); continue; }
        break;
      }
    }

    async function ensureCleanUi() {
      await waitNetworkQuiet(1600);
      if (await activePage.locator('#s16ModalOv.show').isVisible().catch(() => false)) await closeAllModals();
    }

    async function openBaloSafe(tabName) {
      await waitNetworkQuiet(1800); await closeAllModals();
      await povClick('#s16TopBaloBtn', 'Mở BALO HÀNH TRANG', { force: true });
      await activePage.waitForSelector('#s16ModalOv.show', { timeout: 12000 });
      if (tabName === 'chests') { const tb = activePage.locator('[data-act="baloTab"][data-tab="chests"]'); if (await tb.isVisible().catch(() => false)) await povClick('[data-act="baloTab"][data-tab="chests"]', 'Chuyển NGĂN 2: RƯƠNG'); }
      else if (tabName === 'items') { const tb = activePage.locator('[data-act="baloTab"][data-tab="items"]'); if (await tb.isVisible().catch(() => false)) await tb.click().catch(() => {}); }
      await sleep(260);
    }

    async function openBaloSelect(itemId) {
      const slot = activePage.locator(`[data-act="baloSel"][data-id="${itemId}"]`).first();
      if (!(await slot.isVisible().catch(() => false))) return false;
      await povClick(`[data-act="baloSel"][data-id="${itemId}"]`, `Chọn ô [${itemId}]`);
      return true;
    }

    async function openBaloSelectAndUse(itemId) {
      await openBaloSafe('items');
      if (!(await openBaloSelect(itemId))) { await closeAllModals(); return false; }
      const useBtn = activePage.locator(`[data-act="useBaloAnyItem"][data-id="${itemId}"]`).first();
      if (!(await useBtn.isVisible().catch(() => false))) { await closeAllModals(); return false; }
      await povClick(`[data-act="useBaloAnyItem"][data-id="${itemId}"]`, `Bấm ⚡ SỬ DỤNG [${itemId}]`);
      const cf = activePage.locator(`[data-act="confirmExecBaloUse"][data-id="${itemId}"]`).first();
      if (await cf.isVisible().catch(() => false)) {
        const a0 = API_LOGS.length;
        await povClick(`[data-act="confirmExecBaloUse"][data-id="${itemId}"]`, `Xác nhận kích hoạt [${itemId}]`);
        const t0 = Date.now();
        while (Date.now() - t0 < 22000) {
          if (await activePage.locator('#s16UseDoneBtn').isVisible().catch(() => false)) {
            await povWait(400, `Xem kết quả kích hoạt [${itemId}]...`);
            if (await activePage.locator('#s16UseDoneBtn').isVisible().catch(() => false)) {
              try { await povClick('#s16UseDoneBtn', 'Đóng sân khấu kích hoạt', { timeout: 4500, force: true }); } catch (_) {}
            }
            await waitNetworkQuiet(1200);
            return true;
          }
          if (API_LOGS.length > a0 && API_LOGS.slice(a0).some(x => x.ok) && !(await activePage.locator('#s16UseStageOv').isVisible().catch(() => false))) {
            await waitNetworkQuiet(1000);
            return true;
          }
          if (API_LOGS.length > a0 && await activePage.locator('#s16ModalOv.show').isVisible().catch(() => false)) {
            await povWait(450, `Xem báo cáo [${itemId}]...`);
            await closeAllModals();
            return true;
          }
          await sleep(220);
        }
      }
      await closeAllModals();
      return false;
    }

    async function buyItemInMarket(itemId, tabKey) {
      if (tabKey) {
        const tBtn = activePage.locator(`[data-act="swMarketTab"][data-tab="${tabKey}"]`);
        if (await tBtn.isVisible().catch(() => false)) {
          if (!(await tBtn.evaluate(el => el.classList.contains('btn-yellow')).catch(() => false))) { await tBtn.click(); await sleep(280); }
        }
      }
      const btn = activePage.locator(`#s16ModalBody [data-act="buyShopToBalo"][data-id="${itemId}"]:not(.btn-disabled)`).first();
      if (!(await btn.isVisible().catch(() => false))) return false;
      const a0 = API_LOGS.length;
      await btn.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await sleep(80); await btn.click();
      recordEvent('CLICK', `Mua Chợ Đen [${itemId}]`);
      await waitForApiAfter(a0, 15000);
      return API_LOGS.slice(a0).some(x => x.ok);
    }

    async function doLogout() {
      await closeAllModals();
      if (await activePage.locator('[data-act="logout"]').first().isVisible().catch(() => false)) {
        await povClick('[data-act="logout"]', 'Bấm THOÁT');
        await activePage.waitForSelector('#s16LoginId', { timeout: 15000 }).catch(() => {});
      }
    }

    async function doLoginAccount(sid, opts = {}) {
      const targetGrade = opts.grade || 'SANDBOX';
      if (!activePage.url().includes('vercel.app') && !activePage.url().includes('sandbox.html')) {
        await activePage.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 35000 });
        await sleep(900);
      }
      if (!(await activePage.locator('#s16LoginId').isVisible().catch(() => false))) {
        await closeAllModals();
        if (await activePage.locator('[data-act="logout"]').first().isVisible().catch(() => false)) {
          await activePage.locator('[data-act="logout"]').first().click().catch(() => {});
          await activePage.waitForSelector('#s16LoginId', { timeout: 10000 }).catch(() => {});
        }
        if (!(await activePage.locator('#s16LoginId').isVisible().catch(() => false))) {
          await activePage.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
          await activePage.waitForSelector('#s16LoginId', { timeout: 20000 });
        }
      }
      for (let attempt = 1; attempt <= 2; attempt++) {
        await activePage.waitForSelector('#s16LoginId', { timeout: 20000 });
        if (targetGrade === 'SANDBOX') {
          const sbBtn = activePage.locator('[data-act="pickGrade"][data-val="SANDBOX"]');
          if (!(await sbBtn.isVisible().catch(() => false)) && !activePage.url().includes('sb=1')) {
            await activePage.goto(activePage.url() + (activePage.url().includes('?') ? '&' : '?') + 'sb=1', { waitUntil: 'domcontentloaded' });
            await activePage.waitForSelector('#s16LoginId', { timeout: 15000 });
          }
          if (await sbBtn.isVisible().catch(() => false)) await povClick('[data-act="pickGrade"][data-val="SANDBOX"]', 'Chọn SANDBOX');
        } else {
          await povClick(`[data-act="pickGrade"][data-val="${targetGrade}"]`, `Chọn Khối ${targetGrade}`);
        }
        if (opts.pickPet !== false && await activePage.locator('[data-act="pickPet"]').first().isVisible().catch(() => false)) {
          await povClick('[data-act="pickPet"]', 'Chọn Linh Vệ Sĩ');
        }
        await povType('#s16LoginId', sid, `Nhập Mã "${sid}"`);
        if (opts.loginCode !== undefined && await activePage.locator('#s16LoginCode').isVisible().catch(() => false)) {
          await povType('#s16LoginCode', opts.loginCode, 'Nhập Mã riêng');
        }
        await activePage.evaluate(() => { const t = document.getElementById('s16Toast'); if (t) t.textContent = ''; }).catch(() => {});
        const api0 = API_LOGS.length;
        await povClick('#s16BtnLogin', `Đăng nhập ${sid}`, { afterMs: 380 });
        if (opts.expectBlocked) {
          await waitForApiAfter(api0, 16000); await sleep(400);
          return { blocked: await activePage.locator('#s16LoginId').isVisible().catch(() => false), toast: await getToastText() };
        }
        const t0 = Date.now(); let reloaded = false;
        while (Date.now() - t0 < 50000) {
          await sleep(300);
          const onDash = await activePage.locator('#s16TopBaloBtn').isVisible().catch(() => false);
          const onAdmin = await activePage.locator('[data-act="admTab"]').first().isVisible().catch(() => false);
          if (onDash || onAdmin) { await waitNetworkQuiet(1800); return { ok: true, screen: onAdmin ? 'admin' : 'dashboard' }; }
          if (!(await activePage.locator('#s16BtnLogin').isDisabled().catch(() => false))) {
            if (activePage.url().includes('_ep=') && attempt === 1) { reloaded = true; break; }
            const toast = await getToastText();
            if (toast && /không khả dụng|chưa được cho phép|sai mã/i.test(toast)) return { ok: false, toast };
          }
        }
        if (!reloaded) break;
      }
      return { ok: false, toast: await getToastText() };
    }

    async function ensureRoleActive(role) {
      if (!role || role === 'GUEST') return;
      const curState = await activePage.evaluate(() => ({ sid: (window.AppState || {}).studentId || '', screen: (window.AppState || {}).screen || '' })).catch(() => ({ sid: '', screen: '' }));
      const wantScr = role === 'T11' ? 'admin' : 'dashboard';
      if (curState.sid === role && curState.screen === wantScr) return;
      await doLoginAccount(role, { grade: 'SANDBOX', loginCode: '' });
    }

    // Boot Page A & optionally show Interactive Event Group Filter Drawer before running!
    await pageA.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 35000 });
    await sleep(1000);
    await syncHud();
    if (OPEN_FILTER_AT_START) {
      CTRL.curTitle = '🎯 Chọn Nhóm Sự Kiện Muốn Test (hoặc bấm 1 Preset bên trên!)';
      CTRL.curWillDo = 'Thầy có thể bấm [⚔️ Chỉ Tương Tác 2 Chiều T1↔T2] để test ngay màn 2 cửa sổ ping-pong, hoặc tick các nhóm mong muốn rồi bấm [▶ CHẠY NGAY]!';
      CTRL.curExpected = 'Chỉ chạy đúng các nhóm sự kiện thầy chọn, tự động đăng nhập sẵn đúng tài khoản T1 / T2 / T11.';
      await syncHud();
      await waitIfPaused('🎯 Đang chờ thầy chọn Nhóm Sự Kiện trên Bảng Lọc bên phải...');
    }

    async function runStep(cfg) {
      if (CTRL.abortRequested) return;
      // Check Group Filter!
      if (!CTRL.selectedGroups.has(cfg.groupId)) return;

      CTRL.groupId = cfg.groupId;
      CTRL.phaseName = cfg.phaseName;
      CTRL.stepIdx++;
      CTRL.curAccount = cfg.account || CTRL.curAccount;
      CTRL.curTitle = cfg.title;
      CTRL.curWillDo = cfg.willDo;
      CTRL.curExpected = cfg.expected;
      const ref = lookupCodeRef(cfg.codeKey);
      CTRL.codeFe = ref.fe; CTRL.codeBe = ref.be;

      if (SKIP_PASSED && cfg.stepId && PASS_CACHE[cfg.stepId] && PASS_CACHE[cfg.stepId].status === 'PASS') {
        CTRL.skipped++;
        recordEvent('SKIP', `⏭ LƯỚT QUA ${cfg.stepId} (đã PASS)`);
        STEP_RESULTS.push({ idx: CTRL.stepIdx, groupId: cfg.groupId, phaseName: cfg.phaseName, account: cfg.account, title: cfg.title, willDo: cfg.willDo, expected: cfg.expected, codeFe: ref.fe, codeBe: ref.be, status: 'SKIP', detail: 'Đã PASS ở lượt trước — tự lướt qua!', ms: 0, shot: '', sheetLinks: [], forensic: null });
        await syncHud();
        return;
      }

      if (cfg.gsGuide) {
        const lk = sheets.buildDeepLink(cfg.gsGuide.which, cfg.gsGuide.tabName, { studentId: cfg.gsGuide.studentId });
        CTRL.gsVerify = { ready: false, which: cfg.gsGuide.which, fileName: lk.fileName, tabName: cfg.gsGuide.tabName, rowNum: lk.rowNum || 0, rowLabel: 'Dòng mới nhất cuối bảng', studentId: cfg.gsGuide.studentId || '', expectSee: cfg.gsGuide.expectSee, url: lk.url };
      } else { CTRL.gsVerify = null; }

      await syncHud();
      await countdownPause(CTRL.readMs, '⏳ Đang dừng để thầy đọc thuyết minh');

      if (cfg.groupId !== 'G7' && cfg.stepId !== 'G1_01_OPEN_STAGING' && cfg.stepId !== 'G1_02_BLOCK_G6_AND_SIM01' && cfg.stepId !== 'G1_03_ADMIN_RESET_AND_R203' && cfg.stepId !== 'G8_01_ADMIN_FULL_6TABS_SMOKE8' && cfg.stepId !== 'G8_01_ADMIN_FULL_7TABS_SMOKE8') {
        await flipTo('T1');
        await ensureRoleActive(cfg.requireRole);
      }

      const t0 = Date.now();
      recordEvent('STEP', `=== [${cfg.groupId}:${cfg.phaseName}] BƯỚC ${CTRL.stepIdx}: ${cfg.title} ===`, `Kỳ vọng: ${cfg.expected}`);
      let status = 'PASS', detail = '', shot = '', extraShots = [], forensic = null, sheetLinks = [];
      try {
        const res = await cfg.fn();
        detail = (res && res.detail) ? res.detail : 'Đạt kỳ vọng.';
        sheetLinks = (res && Array.isArray(res.sheetLinks)) ? res.sheetLinks : [];
        extraShots = (res && Array.isArray(res.extraShots)) ? res.extraShots : [];
        if (res && res.warn) { status = 'WARN'; CTRL.warned++; forensic = await captureSilentForensic(detail); }
        else { status = 'PASS'; CTRL.passed++; if (cfg.stepId) { PASS_CACHE[cfg.stepId] = { status: 'PASS', at: nowTimeStr() }; savePassCache(PASS_CACHE); } }
        if (status === 'PASS' && cfg.gsGuide && !sheetLinks.length) {
          sheetLinks.push(await pinSheet(cfg.gsGuide.which, cfg.gsGuide.tabName, cfg.gsGuide.expectSee, { studentId: cfg.gsGuide.studentId }));
        }
        shot = (res && res.shot) ? res.shot : await takeShot(`${cfg.groupId}_s${CTRL.stepIdx}_ok`);
        recordEvent(status, `Bước ${CTRL.stepIdx}: ${cfg.title}`, `${detail} (${Date.now() - t0}ms)`);
      } catch (err) {
        if (err && err.message === '__USER_ABORT__') throw err;
        if (err && err.message === '__JUMP_FILTER__') { CTRL.jumpFilterNow = false; recordEvent('POV', '⏩ Bỏ qua bước cũ -> Nhảy thẳng tới nhóm sự kiện thầy vừa lọc!'); return; }
        status = 'FAIL'; CTRL.failed++; detail = String(err && err.message || err);
        forensic = await captureSilentForensic(detail);
        shot = await takeShot(`${cfg.groupId}_s${CTRL.stepIdx}_FAIL`, true);
        recordEvent('FAIL', `Bước ${CTRL.stepIdx}: ${cfg.title}`, `${detail} | FE=${ref.fe} | BE=${ref.be}`);
        await closeAllModals().catch(() => {});
      }

      STEP_RESULTS.push({ idx: CTRL.stepIdx, groupId: cfg.groupId, phaseName: cfg.phaseName, account: cfg.account, title: cfg.title, willDo: cfg.willDo, expected: cfg.expected, codeFe: ref.fe, codeBe: ref.be, status, detail, ms: Date.now() - t0, shot, extraShots, sheetLinks, forensic });
      await syncHud();

      if (status === 'PASS' && cfg.gsGuide && !CTRL.abortRequested) {
        await countdownPause(CTRL.readMs, '📊 ĐÃ GHI SHEET — Bấm nút xanh trên để soi (tự dừng) hoặc chờ bước tiếp');
      }
      if (CTRL.stepMode) { CTRL.paused = true; await syncHud(); }
    }

    await runAllPhases({
      getPage: () => activePage, sheets, runStep, povClick, povType, povWait, sleep,
      doLoginAccount, doLogout, closeAllModals, ensureCleanUi,
      openBaloSafe, openBaloSelect, openBaloSelectAndUse, buyItemInMarket,
      waitForApiAfter, takeShot, getToastText, syncHud, pinSheet,
      ensureDualWindows, flipTo, refreshActiveStudentLive, highlightSelector, setSceneRoles, cueSpotlight, dismissGhostIfPopup, clearT2HardProtectOnSandbox, callSandboxAdmin, setNextDemoRoll: (v) => { nextDemoRoll = String(v || ''); }, obsWait: (note) => SILENT_MODE ? Promise.resolve() : povWait(CTRL.obsMs || 3600, note), SILENT_MODE,
      markItem: id => TESTED_ITEMS.add(id),
      markCross: desc => CROSS_INTERACTIONS.push(desc),
      TARGET_URL, SAMPLE_IMG_PATH, API_LOGS, CTRL
    });

  } catch (err) {
    if (err && err.message === '__USER_ABORT__') recordEvent('POV', 'Thầy đã bấm DỪNG — đang xuất Báo Cáo V7.0...');
    else recordEvent('FAIL', 'Lỗi ngoại lệ toàn cục', String(err && err.stack || err));
  } finally {
    const durationSec = Math.round((Date.now() - START_MS) / 1000);
    const out = writeForensicReports({
      runDir: RUN_DIR, stamp: STAMP, targetUrl: TARGET_URL, durationSec, ctrl: CTRL,
      stepResults: STEP_RESULTS, apiLogs: API_LOGS, consoleLogs: CONSOLE_LOGS,
      timeline: TIMELINE, testedItems: TESTED_ITEMS, crossInteractions: CROSS_INTERACTIONS,
      sheetHistory: SHEET_HISTORY, isPartial: CTRL.abortRequested, silentMode: SILENT_MODE
    });
    if (!SILENT_MODE) copyToWindowsClipboard(out.aiFixPrompt);
    recordEvent('DONE', `HOÀN TẤT [${SILENT_MODE ? 'AUTO NGẦM' : 'TRỰC QUAN'}] TRONG ${durationSec}s | ✅ ${CTRL.passed} ĐẠT · ⏭ ${CTRL.skipped} LƯỚT · ❌ ${CTRL.failed} LỖI | 2-Chiều: ${CROSS_INTERACTIONS.length}`);
    if (!NO_OPEN_REPORT) {
      exec(`start "" "${out.htmlPath}"`);
      exec(`explorer.exe "${RUN_DIR}"`);
      await sleep(3000);
    }
    if (ctxB) await ctxB.close().catch(() => {});
    if (ctxA) await ctxA.close().catch(() => {});
    if (sharedBrowser) await sharedBrowser.close().catch(() => {});
    if (CTRL.failed > 0) process.exitCode = 1;
  }
}

main();
