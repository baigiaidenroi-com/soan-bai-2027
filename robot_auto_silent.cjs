'use strict';
// =========================================================================
// FILE: robot_auto_silent.cjs | S16 V9.0 — AUTO-TEST NGAM 3 TANG FULL A-Z
// MO TA: Chay ngam 100% (0 cua so Chrome, 0 cuop chuot/ban phim, ~280MB RAM):
//   - Tang 0: Local Static QA (9 Cong, R2 Unit 29/29, Syntax, TS10 JSON 11 tep)
//   - Tang 1: Live SANDBOX API Matrix (Pure HTTPS, 0 MB Chrome RAM!)
//   - Tang 2: Full 9 Nhom Headless UI E2E (G1..G9, 1 Chromium · 2 Context)
// Xuat 1 bao cao tong hop duy nhat: TONG_KET_AUTO_TEST_V9.html + AI_FIX_PROMPT.txt
// =========================================================================
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');

const ROOT = __dirname;
const MODE = String(process.env.S16_AUTO_MODE || 'FULL').toUpperCase(); // FULL | QUICK01 | UI_ONLY
const TARGET_URL = process.env.S16_POV_URL || 'https://tra-bai-chua-lanh-git-staging-bai-giai-den-roi.vercel.app/sandbox.html?sb=1';
const GROUPS = process.env.S16_GROUPS || 'G1,G2,G3,G4,G5,G6,G7,G8,G9';
const STAMP = (() => {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
})();

const REPORT_ROOT = path.join(ROOT, '_BAO_CAO_ROBOT_POV');
const RUN_DIR = path.join(REPORT_ROOT, `AUTO_SILENT_${STAMP}`);
fs.mkdirSync(RUN_DIR, { recursive: true });
const START_MS = Date.now();

function escHtml(s) {
  return String(s || '').split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
}
function findPython() {
  for (const [cmd, args] of [['py', ['-3']], ['python', []], ['python3', []]]) {
    const r = cp.spawnSync(cmd, [...args, '--version'], { encoding: 'utf8', windowsHide: true });
    if (r.status === 0) return { cmd, args };
  }
  return null;
}
function logT(tag, msg) {
  const clr = tag === 'FAIL' ? '\x1b[31m' : (tag === 'PASS' ? '\x1b[32m' : (tag === 'WARN' ? '\x1b[33m' : '\x1b[36m'));
  console.log(`${clr}[${tag}] ${msg}\x1b[0m`);
}

function runCmdCheck(name, cmd, args, extraEnv) {
  const t0 = Date.now();
  const r = cp.spawnSync(cmd, args, {
    cwd: ROOT, encoding: 'utf8', windowsHide: true,
    env: Object.assign({}, process.env, { PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8' }, extraEnv || {})
  });
  const ms = Date.now() - t0;
  const out = ((r.stdout || '') + '\n' + (r.stderr || '')).trim();
  const tail = out.split(/\r?\n/).slice(-8).join(' | ').slice(0, 320);
  const ok = r.status === 0;
  logT(ok ? 'PASS' : 'FAIL', `[TANG 0] ${name} (${ms}ms)`);
  return { tier: 'T0', name, status: ok ? 'PASS' : 'FAIL', ms, detail: tail || (ok ? 'OK' : `RC=${r.status}`) };
}

function runTier0Local() {
  const results = [];
  if (MODE === 'UI_ONLY') return results;
  logT('INFO', '=== TANG 0: KIEM DINH LOCAL (QA 9 CONG + R2 + SYNTAX + KHO TS10) ===');
  const py = findPython();
  if (py) {
    results.push(runCmdCheck('Build HTML & BUILD_MANIFEST', py.cmd, [...py.args, 'scripts/build_s16_html.py']));
    if (fs.existsSync(path.join(ROOT, 'assets', 'mai.webp'))) {
      results.push(runCmdCheck('Khoa SHA-256 & Dong bo GAS (check_package)', py.cmd, [...py.args, 'scripts/check_package.py']));
      results.push(runCmdCheck('9-Gate QA Auditor (Full 9 Cong)', py.cmd, [...py.args, 'scripts/qa_auditor_s16.py']));
    } else {
      results.push({ tier: 'T0', name: 'check_package / 149 WebP', status: 'WARN', ms: 0, detail: 'Khong thay thu muc assets/ cuc bo (bo qua kiem tra anh dia).' });
    }
    if (fs.existsSync(path.join(ROOT, 'tests', 'test_s16_r2_audit_fixes.py'))) {
      results.push(runCmdCheck('Unit & Regression R2 (29/29)', py.cmd, [...py.args, 'tests/test_s16_r2_audit_fixes.py']));
    }
  } else {
    results.push({ tier: 'T0', name: 'Python 3 Local Checks', status: 'WARN', ms: 0, detail: 'May chua cai Python 3 — bo qua script .py.' });
  }
  results.push(runCmdCheck('Node Syntax Check (check_syntax.cjs)', process.execPath, ['scripts/check_syntax.cjs']));
  for (const tf of ['tests/security_runtime.cjs', 'tests/integration_runtime.cjs', 'tests/deployment_runtime.cjs']) {
    if (fs.existsSync(path.join(ROOT, tf))) {
      results.push(runCmdCheck(`Node Runtime Test (${tf})`, process.execPath, [tf]));
    }
  }
  // Kiem dinh 11 tep JSON Kho TS10 + evidence_quote nguyen van
  const t0 = Date.now();
  try {
    const mfPath = path.join(ROOT, 'data', 'ts10', 'MANIFEST_TS10.json');
    const mxPath = path.join(ROOT, 'data', 'ts10', 'matrix_hcm_2027.json');
    if (!fs.existsSync(mfPath) || !fs.existsSync(mxPath)) throw new Error('Thieu MANIFEST_TS10.json hoac matrix_hcm_2027.json!');
    const mf = JSON.parse(fs.readFileSync(mfPath, 'utf8'));
    const mx = JSON.parse(fs.readFileSync(mxPath, 'utf8'));
    let qCnt = 0, badEv = 0;
    for (const tp of (mx.topics || [])) {
      const f = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'ts10', tp.file), 'utf8'));
      for (const it of (f.items || [])) {
        qCnt++;
        if (['05', '06', '08'].includes(String(it.topic)) && it.evidence_quote) {
          const pNorm = String(it.passage || '').toLowerCase().replace(/\s+/g, ' ');
          const qNorm = String(it.evidence_quote || '').toLowerCase().replace(/\s+/g, ' ').trim();
          if (!pNorm.includes(qNorm)) badEv++;
        }
      }
    }
    if (badEv > 0) throw new Error(`Phat hien ${badEv} cau Reading/Cloze lech evidence_quote!`);
    results.push({ tier: 'T0', name: 'Kho TS10 JSON 9x3 + Evidence Audit', status: 'PASS', ms: Date.now() - t0, detail: `Du 11 tep JSON · ${qCnt} cau hoi (${mf.q_hashes_count || qCnt} q_hash) · 0 loi evidence_quote!` });
    logT('PASS', `[TANG 0] Kho TS10 JSON (${qCnt} cau, 0 loi evidence)`);
  } catch (e) {
    results.push({ tier: 'T0', name: 'Kho TS10 JSON 9x3 + Evidence Audit', status: 'FAIL', ms: Date.now() - t0, detail: String(e.message || e) });
    logT('FAIL', `[TANG 0] Kho TS10 JSON: ${e.message}`);
  }
  return results;
}

async function postGas(apiUrl, body) {
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(apiUrl, {
      method: 'POST', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body), signal: ctrl.signal
    });
    const txt = await r.text();
    return JSON.parse(txt);
  } finally { clearTimeout(tid); }
}

async function runTier1Api() {
  const results = [];
  if (MODE === 'UI_ONLY') return results;
  logT('INFO', '=== TANG 1: KIEM DINH API BIEN V9.0 TREN SANDBOX (0 MB CHROME RAM) ===');
  let apiUrl = '';
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'build-config.json'), 'utf8'));
    apiUrl = String(cfg.sandbox_api_url || '').trim();
  } catch (_) {}
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(apiUrl)) {
    results.push({ tier: 'T1', name: 'Doc sandbox_api_url', status: 'WARN', ms: 0, detail: 'Chua cau hinh sandbox_api_url hop le trong build-config.json.' });
    return results;
  }

  let adminToken = '', t1Token = '';
  const runApiCase = async (name, fn) => {
    const t0 = Date.now();
    try {
      const detail = await fn();
      const ms = Date.now() - t0;
      logT('PASS', `[TANG 1] ${name} (${ms}ms)`);
      results.push({ tier: 'T1', name, status: 'PASS', ms, detail: String(detail || 'OK') });
    } catch (e) {
      const ms = Date.now() - t0;
      logT('FAIL', `[TANG 1] ${name}: ${e.message}`);
      results.push({ tier: 'T1', name, status: 'FAIL', ms, detail: String(e && e.message || e) });
    }
  };

  await runApiCase('T1-01: Admin T11 Login (0 mat khau) & Audit Protocol v2', async () => {
    const r = await postGas(apiUrl, { mode: 'verifyAdminLogin', grade: 'SANDBOX' });
    if (!r || r.status !== 'ok' || !r.adminToken || r.auditProtocol !== 2) throw new Error('verifyAdminLogin loi: ' + JSON.stringify(r).slice(0, 140));
    adminToken = r.adminToken;
    return `auditProtocol=2 · Token OK`;
  });

  await runApiCase('T1-02: Bao mat R2-02 — Hard-block revealSecret', async () => {
    const r = await postGas(apiUrl, { mode: 'adminAction', cmd: 'revealSecret', grade: 'SANDBOX', adminToken, key: 'GH_TOKEN' });
    if (r && r.status === 'ok') throw new Error('LO HONG R2-02: revealSecret van tra status=ok!');
    return `Chan cung thanh cong: ${(r && r.message) || 'blocked'}`;
  });

  await runApiCase('T1-03: Student T1 Login (0 mat khau) + livePulse RAM', async () => {
    const rL = await postGas(apiUrl, { mode: 'loginFast', grade: 'SANDBOX', studentId: 'T1', deviceId: 'AUTO_SILENT_T1' });
    if (!rL || rL.status !== 'ok' || !rL.studentToken) throw new Error('loginFast T1 loi: ' + JSON.stringify(rL).slice(0, 140));
    t1Token = rL.studentToken;
    const tLp = Date.now();
    const rP = await postGas(apiUrl, { mode: 'livePulse', _request: 'GET', grade: 'SANDBOX', studentId: 'T1', studentToken: t1Token, deviceId: 'AUTO_SILENT_T1' });
    if (!rP || rP.status !== 'ok' || !rP.live) throw new Error('livePulse loi: ' + JSON.stringify(rP).slice(0, 140));
    return `livePulse ${Date.now() - tLp}ms · Boss #${rP.live.cycle} (${rP.live.hp}/${rP.live.maxHp} HP) · Pool=${rP.live.pool}V`;
  });

  await runApiCase('T1-04: getPvpState V9.0 (VaultFee >300kV, Guard 5 Cap, Tycoon, Boss 20k)', async () => {
    const r = await postGas(apiUrl, { mode: 'getPvpState', _request: 'GET', grade: 'SANDBOX', studentId: 'T1', studentToken: t1Token, deviceId: 'AUTO_SILENT_T1' });
    if (!r || r.status !== 'ok' || !r.guardState || !r.tycoonState || !r.treasury) throw new Error('Thieu truong V9.0 trong getPvpState!');
    return `Guard Lv${r.guardState.lv} (+${r.guardState.l1Pct}%) · Tycoon=${r.tycoonState.total}V · Boss=${r.treasury.worldBoss ? r.treasury.worldBoss.maxHp : '?'}HP`;
  });

  await runApiCase('T1-05: TS10 API (getState T1 + getAdminRadar T11)', async () => {
    const rS = await postGas(apiUrl, { mode: 'ts10Action', action: 'getState', _request: 'GET', grade: 'SANDBOX', studentId: 'T1', studentToken: t1Token, deviceId: 'AUTO_SILENT_T1' });
    if (!rS || rS.status !== 'ok' || !Array.isArray(rS.missions) || rS.missions.length !== 3) throw new Error('ts10Action:getState thieu 3 nhiem vu!');
    const rA = await postGas(apiUrl, { mode: 'ts10Action', cmd: 'getAdminRadar', _request: 'GET', grade: 'SANDBOX', targetGrade: 'SANDBOX', adminToken });
    if (!rA || rA.status !== 'ok' || !Array.isArray(rA.topicStats) || rA.topicStats.length !== 9) throw new Error('ts10Action:getAdminRadar thieu 9 chuyen de!');
    return `Countdown=${rS.daysLeft}N · 3 NV thich ung · Admin Radar 9/9 chuyen de (${rA.totalStudents} HS)`;
  });

  await runApiCase('T1-06: Khoi 6 Hoa Binh API Guard (PVP_ATTACK_ON=0 -> chan SP_KIM1 -> khoi phuc 1)', async () => {
    try {
      await postGas(apiUrl, { mode: 'adminAction', cmd: 'saveGradeConfig', grade: 'SANDBOX', adminToken, pvpAttackOn: 0, requestId: 'AS_P0_' + Date.now() });
      const rBlk = await postGas(apiUrl, { mode: 'pvpAction', action: 'castSpell', grade: 'SANDBOX', studentId: 'T1', studentToken: t1Token, deviceId: 'AUTO_SILENT_T1', spellId: 'SP_KIM1', targetId: 'T2', boostTier: 1, fromBalo: true, requestId: 'AS_ATK_' + Date.now() });
      if (rBlk && rBlk.status === 'ok') throw new Error('LO HONG: Van phong duoc SP_KIM1 khi PVP_ATTACK_ON=0!');
      return `Chan cung thanh cong: ${(rBlk && rBlk.message) || 'Blocked'}`;
    } finally {
      await postGas(apiUrl, { mode: 'adminAction', cmd: 'saveGradeConfig', grade: 'SANDBOX', adminToken, pvpAttackOn: 1, requestId: 'AS_P1_' + Date.now() }).catch(() => {});
    }
  });

  return results;
}

function runTier2SilentUi() {
  if (MODE === 'QUICK01') return { skipped: true, summary: null, results: [] };
  logT('INFO', `=== TANG 2: FULL UI E2E HEADLESS NGAM (${GROUPS} · 1 CHROMIUM · ~280MB RAM) ===`);
  const uiDir = path.join(RUN_DIR, 'ui_headless');
  fs.mkdirSync(uiDir, { recursive: true });
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, 'robot_pov_s16.cjs')], {
    cwd: ROOT, stdio: 'inherit',
    env: Object.assign({}, process.env, {
      S16_SILENT_MODE: '1',
      S16_NO_OPEN_REPORT: '1',
      S16_POV_URL: TARGET_URL,
      S16_GROUPS: GROUPS,
      S16_RUN_DIR: uiDir,
      S16_RESET_PASS_CACHE: '1',
      S16_SKIP_PASSED: '0'
    })
  });
  const jsonPath = path.join(uiDir, 'RESULTS.json');
  let summary = null;
  if (fs.existsSync(jsonPath)) {
    try { summary = JSON.parse(fs.readFileSync(jsonPath, 'utf8')); } catch (_) {}
  }
  const results = (summary && Array.isArray(summary.steps))
    ? summary.steps.map(s => ({ tier: 'T2', name: `[${s.groupId}] #${s.idx} ${s.title}`, status: s.status, ms: s.ms || 0, detail: s.detail || '', shot: s.shot ? path.join('ui_headless', s.shot) : '' }))
    : [{ tier: 'T2', name: 'Headless UI Runner', status: r.status === 0 ? 'PASS' : 'FAIL', ms: 0, detail: `Exit code=${r.status} (khong doc duoc RESULTS.json)` }];
  return { skipped: false, summary, results };
}

function writeMasterReport(t0, t1, t2Obj) {
  const all = [...t0, ...t1, ...(t2Obj.results || [])];
  const passC = all.filter(x => x.status === 'PASS').length;
  const warnC = all.filter(x => x.status === 'WARN').length;
  const failC = all.filter(x => x.status === 'FAIL').length;
  const durSec = Math.round((Date.now() - START_MS) / 1000);
  const fails = all.filter(x => x.status === 'FAIL' || x.status === 'WARN');

  const aiPrompt = fails.length === 0
    ? `AUTO-TEST NGAM S16 V9.0 (${STAMP}): DAT 100%! ${passC} PASS · 0 FAIL (${durSec}s).`
    : [
        `BAO CAO LOI AUTO-TEST NGAM 3 TANG S16 V9.0 (${STAMP} | MODE=${MODE})`,
        `URL: ${TARGET_URL}`,
        `TONG KET: ${passC} PASS | ${warnC} WARN | ${failC} FAIL (${durSec}s)`,
        `HAY PHAN TICH & VA CHINH XAC CAC MUC SAU:`,
        ...fails.map((f, i) => `${i + 1}. [${f.tier}][${f.status}] ${f.name}\n   - Chi tiet: ${f.detail}`),
        (t2Obj.summary && t2Obj.summary.aiFixPrompt) ? ('\n--- CHI TIET FORENSIC TANG 2 ---\n' + t2Obj.summary.aiFixPrompt) : ''
      ].join('\n');

  const rowsHtml = all.map((r, i) => {
    const cls = r.status === 'PASS' ? 'pass' : (r.status === 'WARN' ? 'warn' : 'fail');
    const ic = r.status === 'PASS' ? '✅ PASS' : (r.status === 'WARN' ? '⚠️ WARN' : '❌ FAIL');
    const sh = r.shot ? `<a href="${escHtml(r.shot)}" target="_blank">📸 Xem lỗi</a>` : '—';
    return `<tr class="r-${cls}"><td>${i + 1}</td><td><b>${escHtml(r.tier)}</b></td><td><b>${escHtml(r.name)}</b></td><td><span class="b ${cls}">${ic}</span></td><td>${(r.ms / 1000).toFixed(1)}s</td><td>${escHtml(r.detail)}</td><td>${sh}</td></tr>`;
  }).join('');

  const uiLink = (t2Obj.summary && t2Obj.summary.htmlPath)
    ? `<a href="ui_headless/${escHtml(path.basename(t2Obj.summary.htmlPath))}" target="_blank" style="display:inline-block;background:#2563eb;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;margin-left:8px;">🔍 MỞ BÁO CÁO CHI TIẾT TẦNG 2 (FORENSIC UI)</a>`
    : '';

  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>TỔNG KẾT AUTO-TEST NGẦM S16 V9.0 (${STAMP})</title>
<style>
  body{font-family:'Segoe UI',Arial,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:22px;}
  .wrap{max-width:1360px;margin:0 auto;}
  .hero{background:${failC ? '#991b1b' : '#14532d'};color:#fff;border-radius:14px;padding:18px 22px;margin-bottom:16px;}
  .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:16px;}
  .kpi{background:#fff;border:2px solid #cbd5e1;border-radius:10px;padding:12px;} .kpi b{font-size:26px;display:block;margin-top:4px;}
  .card{background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:16px;margin-bottom:16px;overflow-x:auto;}
  table{width:100%;border-collapse:collapse;font-size:13.5px;} th,td{border:1px solid #cbd5e1;padding:8px 10px;text-align:left;vertical-align:top;} th{background:#0f172a;color:#fff;}
  tr.r-fail{background:#fef2f2;} tr.r-warn{background:#fffbeb;}
  .b{padding:2px 8px;border-radius:6px;font-weight:700;font-size:12px;white-space:nowrap;}
  .b.pass{background:#dcfce7;color:#14532d;} .b.warn{background:#fef9c3;color:#92400e;} .b.fail{background:#fee2e2;color:#991b1b;}
  textarea{width:100%;box-sizing:border-box;background:#0f172a;color:#f8fafc;border-radius:8px;padding:12px;font-family:Consolas,monospace;font-size:12.5px;}
  .btn{background:#0f172a;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;margin-right:6px;}
</style></head><body><div class="wrap">
  <div class="hero"><h1 style="margin:0 0 6px 0;font-size:21px;">🥷 TỔNG KẾT AUTO-TEST NGẦM 3 TẦNG S16 V9.0 (${MODE})</h1><div>URL: ${escHtml(TARGET_URL)} · Thời điểm: ${STAMP} · Tổng thời gian: ${durSec}s</div></div>
  <div class="kpis">
    <div class="kpi" style="background:#f0fdf4;"><span>✅ TỔNG PASS</span><b style="color:#15803d;">${passC}</b></div>
    <div class="kpi" style="background:#fffbeb;"><span>⚠️ CẢNH BÁO</span><b style="color:#d97706;">${warnC}</b></div>
    <div class="kpi" style="background:#fef2f2;"><span>❌ THẤT BẠI</span><b style="color:#dc2626;">${failC}</b></div>
    <div class="kpi"><span>⏱️ THỜI LƯỢNG</span><b>${durSec}s</b></div>
  </div>
  <div class="card">
    <div style="margin-bottom:10px;">
      <button class="btn" onclick="filt('ALL')">Tất cả (${all.length})</button>
      <button class="btn" style="background:#dc2626;" onclick="filt('fail')">❌ Chỉ Lỗi (${failC})</button>
      <button class="btn" style="background:#d97706;" onclick="filt('warn')">⚠️ Cảnh báo (${warnC})</button>
      <button class="btn" style="background:#16a34a;" onclick="filt('pass')">✅ Đạt (${passC})</button>
      ${uiLink}
    </div>
    <table id="mTbl"><thead><tr><th>#</th><th>Tầng</th><th>Hạng Mục Kiểm Định</th><th>Kết Quả</th><th>Giây</th><th>Chi Tiết</th><th>Ảnh</th></tr></thead><tbody>${rowsHtml}</tbody></table>
  </div>
  <div class="card">
    <h2 style="margin:0 0 8px 0;font-size:16px;">📋 PROMPT FIX LỖI CHO AI (1-CLICK COPY)</h2>
    <button class="btn" style="background:#2563eb;margin-bottom:8px;" onclick="navigator.clipboard.writeText(document.getElementById('pBox').value);this.textContent='✅ ĐÃ COPY!';">📋 COPY PROMPT FIX LỖI</button>
    <textarea id="pBox" rows="9" readonly onclick="this.select()">${escHtml(aiPrompt)}</textarea>
  </div>
</div><script>function filt(c){document.querySelectorAll('#mTbl tbody tr').forEach(function(tr){tr.style.display=(c==='ALL'||tr.classList.contains('r-'+c))?'':'none';});}</script></body></html>`;

  const htmlPath = path.join(RUN_DIR, 'TONG_KET_AUTO_TEST_V9.html');
  const jsonPath = path.join(RUN_DIR, 'AUTO_TEST_SUMMARY.json');
  const txtPath  = path.join(RUN_DIR, 'AI_FIX_PROMPT.txt');
  fs.writeFileSync(htmlPath, html, 'utf8');
  fs.writeFileSync(jsonPath, JSON.stringify({ stamp: STAMP, mode: MODE, durationSec: durSec, passC, warnC, failC, htmlPath, txtPath, results: all }, null, 2), 'utf8');
  fs.writeFileSync(txtPath, aiPrompt, 'utf8');
  fs.writeFileSync(path.join(REPORT_ROOT, 'LATEST_AUTO_SILENT_REPORT.txt'), htmlPath, 'utf8');

  console.log('\n========================================================================');
  console.log(`  TONG KET AUTO-TEST NGAM S16 V9.0 [${MODE}] (${durSec}s)`);
  console.log(`  PASS: ${passC}  |  WARN: ${warnC}  |  FAIL: ${failC}`);
  console.log(`  Bao cao HTML : ${htmlPath}`);
  console.log(`  Prompt AI Fix: ${txtPath}`);
  console.log('========================================================================');
  return failC;
}

async function main() {
  const t0 = runTier0Local();
  const t1 = await runTier1Api();
  const t2 = runTier2SilentUi();
  const failC = writeMasterReport(t0, t1, t2);
  process.exit(failC > 0 ? 1 : 0);
}

main().catch(e => { console.error('[LOI HE THONG]', e); process.exit(1); });
