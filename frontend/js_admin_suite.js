// =========================================================================
// FILE: js_admin_suite.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-V8.3)
// MO TA: Trung Tam Admin 5 Tab (Phan 1/2): Xac thuc SHA-256 1 lan, Che do
//        An Si So, Hoa Than Soi HS Chi Doc, Tab 1 Tong Quan 4 Khoi & Radar
//        Giam Sat + Canh bao sut giam, Tab 2 Cau Dao Tong, Ngan Kho & Xuat Word.
// =========================================================================

var AdminState = {
  tab: 'cockpit',
  privacy: true,
  radarMode: 'DEADLINES',
  radarFilter: 'ALL',
  radarSearch: '',
  cockpit: null,
  radar: null,
  rulesSchema: null,
  rulesOrig: {},
  rulesDraft: {},
  rulesOpen: {},
  rulesSearch: '',
  simResult: null,
  simRunning: false,
  simStatusText: '',
  wsRunning: false,
  wsStatusText: '',
  simExists: false,
  p1Result: null,
  p1Running: false,
  preflight: null,
  goldGrade: '',
  goldMatches: [],
  goldLastPicked: null,
  ghRepo: S16Local.getItem('s16_gh_repo') || ''
};

async function enterAdminSuite() {
  if (!AppState.adminToken) {
    try {
      var rA = await ApiClient.post({ mode: 'verifyAdminLogin', password: '' }, 20000);
      if (rA && rA.authorized && rA.adminToken) {
        AppState.adminToken = rA.adminToken;
        try { S16Session.setItem('s16_adm_tk', AppState.adminToken); } catch (e) {}
      } else { AppUI.toast((rA && rA.message) || 'Không khởi tạo được phiên Admin T11!'); return; }
    } catch (eA) { AppUI.toast('Lỗi kết nối Admin T11: ' + eA.message); return; }
  }
  AppState.screen = 'admin';
  renderCurrentScreen();
  loadAdminTabData(false);
}

async function loadAdminTabData(force) {
  try {
    var tasks = [], fFlag = force ? '1' : '0';
    if ((!AdminState.cockpit || force) && !AdminState.cockpitLoading) {
      AdminState.cockpitLoading = true;
      tasks.push(ApiClient.get('adminAction', { cmd: 'getCockpit', force: fFlag }).then(function (ck) {
        if (ck && ck.authRequired) { AppState.adminToken = ''; S16Session.removeItem('s16_adm_tk'); if (!AdminState._reAuthTried) { AdminState._reAuthTried = true; enterAdminSuite(); } return; }
        if (ck && ck.status === 'ok') { AdminState.cockpit = ck; if (AppState.screen === 'admin') renderCurrentScreen(); }
      }).finally(function () { AdminState.cockpitLoading = false; }));
    }
    if (AdminState.tab === 'cockpit' && (!AdminState.radar || force)) {
      tasks.push(ApiClient.get('adminAction', { cmd: 'getRadar', radarMode: AdminState.radarMode, force: fFlag }).then(function (rd) {
        if (rd && rd.status === 'ok') { AdminState.radar = rd; if (AppState.screen === 'admin') renderCurrentScreen(); }
      }));
    }
    if (AdminState.tab === 'rules' && (!AdminState.rulesSchema || force)) {
      tasks.push(ApiClient.get('adminAction', { cmd: 'getDynamicRules' }).then(function (rl) {
        if (rl && rl.status === 'ok') { AdminState.rulesSchema = rl.groups || []; AdminState.rulesOrig = Object.assign({}, rl.rules || {}); AdminState.rulesDraft = Object.assign({}, rl.rules || {}); }
      }));
    }
    if (AdminState.tab === 'penalty' && typeof loadPenaltyMatrix === 'function') tasks.push(loadPenaltyMatrix(force, 0));
    if (AdminState.tab === 'sim') {
      tasks.push(ApiClient.post({ mode: 'simAction', grade: 'SANDBOX', cmd: 'checkSimsExist' }, 15000).then(function (chkS) { if (chkS && chkS.status === 'ok') AdminState.simExists = !!chkS.exists; }));
      if (typeof loadMigrationState_ === 'function') tasks.push(loadMigrationState_(force));
      if (typeof loadBetaAndCheckpoints_ === 'function') tasks.push(loadBetaAndCheckpoints_(force));
    }
    if (AdminState.tab === 'ts10' && typeof loadAdminTs10Data_ === 'function') tasks.push(loadAdminTs10Data_(force));
    if (AdminState.tab === 'deploy') {
      if (typeof loadMigrationState_ === 'function') tasks.push(loadMigrationState_(force));
      if (typeof loadBetaAndCheckpoints_ === 'function') tasks.push(loadBetaAndCheckpoints_(force));
      if (typeof loadSecretVault_ === 'function') tasks.push(loadSecretVault_(force));
    }
    if (tasks.length) await Promise.all(tasks);
    if (AppState.screen === 'admin') renderCurrentScreen();
  } catch (e) { AppUI.toast('Lỗi nạp dữ liệu Admin: ' + e.message); }
}

function renderAdminSuiteScreen(root) {
  var gBtns = ['SANDBOX', '6', '7', '8', '9'].map(function (g) {
    var cls = AppState.grade === g ? 'btn-red' : '';
    return '<button class="btn btn-sm ' + cls + '" data-act="admGrade" data-val="' + g + '">' + (g === 'SANDBOX' ? 'SB' : ('L' + g)) + '</button>';
  }).join('');

  var tabs = [
    { k: 'cockpit', n: '1. 4 KHỐI & GIÁM SÁT' },
    { k: 'penalty', n: '2. VIẾT PHẠT & AI' + ((typeof PenaltyState !== 'undefined' && PenaltyState.inbox && PenaltyState.inbox.unreadCount) ? (' (' + PenaltyState.inbox.unreadCount + ')') : '') },
    { k: 'ops', n: '3. TÁC VỤ & NGÂN KHỐ' },
    { k: 'rules', n: '4. LUẬT 7 ACCORDION' },
    { k: 'sim', n: '5. LAB 6 SĨ TỬ E2E' },
    { k: 'deploy', n: '6. GITHUB & HK2' },
    { k: 'ts10', n: '7. 🎯 KHO TS10' }
  ];

  var body = '';
  if (AdminState.tab === 'cockpit') body = renderAdmTabCockpit_();
  else if (AdminState.tab === 'penalty' && typeof renderAdmTabPenalty_ === 'function') body = renderAdmTabPenalty_();
  else if (AdminState.tab === 'ops') body = renderAdmTabOps_();
  else if (AdminState.tab === 'rules' && typeof renderAdmTabRules_ === 'function') body = renderAdmTabRules_();
  else if (AdminState.tab === 'sim' && typeof renderAdmTabSim_ === 'function') body = renderAdmTabSim_();
  else if (AdminState.tab === 'deploy' && typeof renderAdmTabDeploy_ === 'function') body = renderAdmTabDeploy_();
  else if (AdminState.tab === 'ts10' && typeof renderAdmTabTs10_ === 'function') body = renderAdmTabTs10_();

  root.innerHTML =
    '<div class="top-bar">' +
      '<div><h2 style="margin:0;font-size:18px;font-weight:900;color:var(--red);">TRUNG TÂM ĐIỀU HÀNH ADMIN S16 (KHỐI ' + escapeHtml(AppState.grade) + ')</h2>' +
      '<div style="font-size:11px;color:var(--muted);font-weight:800;">Build: ' + S16_CONFIG.BUILD_ID + ' | Phiên bản: ' + S16_CONFIG.CLIENT_VERSION + '</div></div>' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">' + gBtns +
        '<button class="btn btn-sm ' + (AdminState.privacy ? 'btn-dark' : 'btn-green') + '" data-act="admPrivacy">' + (AdminState.privacy ? 'ẨN SĨ SỐ: BẬT' : 'HIỆN SĨ SỐ') + '</button>' +
        '<button class="btn btn-sm btn-blue" data-act="dlFullLog">📥 TẢI ALL LOG (.TXT)' + ((typeof S16FlightLog !== 'undefined' && S16FlightLog.getErrorCount()) ? (' [' + S16FlightLog.getErrorCount() + ' LỖI]') : '') + '</button>' +
        '<button class="btn btn-sm btn-yellow" data-act="admRefresh">LÀM MỚI</button>' +
        '<button class="btn btn-sm" data-act="logout">THOÁT</button>' +
      '</div></div>' +
    (typeof renderErrorDigestBannerHtml === 'function' ? renderErrorDigestBannerHtml() : '') +
    (typeof renderVaultTopAlertBannerHtml === 'function' ? renderVaultTopAlertBannerHtml() : '') +
    '<div class="tab-bar">' + tabs.map(function (t) {
      return '<button class="btn btn-sm ' + (AdminState.tab === t.k ? 'btn-yellow' : 'btn-dark') + '" data-act="admTab" data-val="' + t.k + '">' + t.n + '</button>';
    }).join('') + '</div>' + body;
}

// TAB 1: MULTI-GRADE COCKPIT + RADAR GIAM SAT + CANH BAO SOM SUT GIAM
function getAdminGoldRate_() {
  var r = (AdminState.cockpit && AdminState.cockpit.goldPerVnd) || (AppState.goldPerVnd) || Math.max(1, Math.round(getRuleNum('EXCHANGE_GOLD_PER_1K_VND', 10000) / 1000));
  return Math.max(1, parseInt(r, 10) || 10);
}
function fmtAdminGoldVnd_(gold) {
  var g = Math.round(parseFloat(gold) || 0), vnd = Math.round(g / getAdminGoldRate_());
  return fmtGold(g) + 'V (≈ ' + fmtGold(vnd) + 'đ)';
}

function renderAdmTabCockpit_() {
  var priv = AdminState.privacy, ck = AdminState.cockpit, rd = AdminState.radar;
  var ckRows = (ck && ck.grades) ? ck.grades.map(function (g) {
    var stBg = g.status === 'LIVE' ? '#dcfce7;color:#166534;' : (g.status === 'PREVIEW' ? '#e0e7ff;color:#3730a3;' : (g.status === 'EXAM_LOCK' ? '#fef3c7;color:#92400e;' : '#fee2e2;color:#b91c1c;'));
    var openLink = (g.sheetUrl ? (' <a href="' + escapeHtml(g.sheetUrl) + '" target="_blank" class="btn btn-sm btn-blue" style="text-decoration:none;">MỞ SHEET</a>') : '') + ' <button class="btn btn-sm btn-green" data-act="admBeautifyG" data-g="' + escapeHtml(g.grade) + '" title="Làm đẹp & Sắp xếp VocabBank khối ' + escapeHtml(g.grade) + '">🎨 ĐẸP SHEET</button>';
    var pBadge = g.pvpAttackOn === false ? ' <span class="pill" style="background:#dcfce7;color:#14532d;font-size:9.5px;">🕊️ HÒA BÌNH</span>' : '';
    var gVndCell = '<b>' + fmtGold(g.totalGold || 0) + 'V</b><br><small style="color:#15803d;font-weight:900;">≈ ' + fmtGold(g.totalVnd !== undefined ? g.totalVnd : Math.round((g.totalGold || 0) / getAdminGoldRate_())) + 'đ</small>';
    var info = g.connected ? ('<td><span class="pill" style="background:' + stBg + '">' + escapeHtml(g.status) + '</span>' + pBadge + '</td><td>' + escapeHtml(g.seasonId) + '</td><td>' + (priv ? '•••' : g.students) + '</td><td>' + gVndCell + '</td><td>U' + g.maxUnit + '/U' + g.targetUnit + '</td><td>' + g.logs + '</td><td>' + g.unreadMail + ' | <b style="color:' + (g.newPenalties ? '#dc2626' : '#64748b') + ';">' + (g.newPenalties || 0) + ' phạt</b>' + openLink + '</td>') : '<td colspan="7" style="color:var(--muted);">Chưa tạo — Vào Tab 6 bấm Tạo 5 Kho!</td>';
    return '<tr style="' + (AppState.grade === g.grade ? 'background:#fef9c3;' : '') + '"><td><button class="btn btn-sm ' + (AppState.grade === g.grade ? 'btn-red' : '') + '" data-act="admGrade" data-val="' + g.grade + '">' + (g.grade === 'SANDBOX' ? 'SANDBOX' : ('KHỐI ' + g.grade)) + '</button></td>' + info + '</tr>';
  }).join('') : '<tr><td colspan="8">Đang tải tổng quan 4 khối...</td></tr>';

  var sum = (rd && rd.summary) || { total: 0, critical: 0, warning: 0, clean: 0, missingStudents: 0, bbStudents: 0, bbTotalWords: 0, declining: 0 };
  var tot = Math.max(1, sum.total);
  var pct = function (n) { return priv ? (Math.round((n / tot) * 100) + '%') : n; };

  var list = (rd && rd.students) ? rd.students.filter(function (s) {
    var f = AdminState.radarFilter;
    if (f === 'CRITICAL' && s.alertLevel !== 'CRITICAL') return false;
    if (f === 'MISSING' && s.missCount <= 0) return false;
    if (f === 'BLACKBOOK' && s.bbCount <= 0) return false;
    if (f === 'DECLINING' && !(s.declineDrop > 0)) return false;
    if (f === 'CLEAN' && s.alertLevel !== 'CLEAN') return false;
    var q = stripVN(AdminState.radarSearch).trim();
    return !q || stripVN(s.name).indexOf(q) > -1 || stripVN(s.id).indexOf(q) > -1;
  }) : [];

  var rRows = list.map(function (s, idx) {
    var bg = s.alertLevel === 'CRITICAL' ? '#fef2f2' : (s.alertLevel === 'WARNING' ? '#fffbeb' : '#f0fdf4');
    var missTxt = s.missCount ? ('Thiếu ' + s.missCount + ': ' + s.missingList.slice(0, 4).join(', ')) : 'Đủ 100%';
    var trend = s.unitDelta !== null ? (' (' + (s.unitDelta >= 0 ? '+' : '') + s.unitDelta + 'đ)') : '';
    return '<tr style="background:' + bg + ';"><td>' + (priv ? '•' : (idx + 1)) + '</td><td style="text-align:left;"><b>' + escapeHtml(s.id) + '</b> — ' + escapeHtml(s.name) + '<br><small style="color:var(--muted);">Online: ' + escapeHtml(s.lastActiveStr) + trend + '</small></td>' +
      '<td style="text-align:left;font-size:11px;"><b>' + s.progressPct + '%</b> — ' + escapeHtml(missTxt) + '</td>' +
      '<td><span class="pill" style="background:' + (s.bbCount >= 10 ? '#fecaca' : (s.bbCount ? '#e9d5ff' : '#dcfce7')) + ';">' + s.bbCount + ' từ</span></td>' +
      '<td style="text-align:left;font-size:11px;">' + escapeHtml(s.alerts.join(' | ') || 'An toàn') + '</td>' +
      '<td><b>' + fmtGold(s.gold) + 'V</b><br><small style="color:#15803d;font-weight:900;">≈ ' + fmtGold(s.vnd !== undefined ? s.vnd : Math.round((s.gold || 0) / getAdminGoldRate_())) + 'đ</small></td>' +
      '<td style="white-space:nowrap;">' +
        '<button class="btn btn-sm btn-red" data-act="admRemind" data-id="' + escapeHtml(s.id) + '" data-name="' + escapeHtml(s.name) + '">Nhắc</button> ' +
        '<button class="btn btn-sm btn-purple" data-act="admImp" data-id="' + escapeHtml(s.id) + '">Soi</button> ' +
        '<button class="btn btn-sm btn-blue" data-act="admAudit" data-id="' + escapeHtml(s.id) + '">KT</button> ' +
        '<button class="btn btn-sm btn-yellow" data-act="admUnlock" data-id="' + escapeHtml(s.id) + '">Mở PT</button> ' +
        '<button class="btn btn-sm btn-green" data-act="admPin" data-id="' + escapeHtml(s.id) + '">PIN</button>' +
      '</td></tr>';
  }).join('') || '<tr><td colspan="7">Không có học sinh nào trong bộ lọc này.</td></tr>';

  var grandBanner = (ck && ck.grandTotalGold !== undefined) ? ('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;background:#fefce8;border:2px solid #ca8a04;border-radius:9px;padding:7px 11px;margin-bottom:8px;font-size:12.5px;font-weight:900;color:#78350f;"><span>💰 TỔNG NGÂN SÁCH 4 KHỐI LIVE (10V = 1 VNĐ): <b style="color:#dc2626;font-size:14.5px;">' + fmtAdminGoldVnd_(ck.grandTotalGold) + '</b></span><span>TB/HS: <b>' + fmtAdminGoldVnd_(ck.grandTotalStudents ? Math.round(ck.grandTotalGold / ck.grandTotalStudents) : 0) + '</b></span></div>') : '';
  var radVndBar = (sum && sum.totalGold !== undefined) ? ('<div style="font-size:12px;font-weight:900;color:#14532d;background:#f0fdf4;border:2px dashed #16a34a;border-radius:8px;padding:6px 10px;margin-bottom:8px;">💵 TỔNG VÍ KHỐI ' + escapeHtml(AppState.grade) + ': <b>' + fmtAdminGoldVnd_(sum.totalGold) + '</b> (Tỷ giá chuẩn V9.0: ' + getAdminGoldRate_() + ' Vàng = 1 VNĐ)</div>') : '';
  return '<div class="neo-card"><div style="font-weight:900;font-size:13px;margin-bottom:8px;">TỔNG QUAN SỨC KHỎE 4 KHỐI + SANDBOX (QUY ĐỔI VNĐ 10V = 1Đ)</div>' + grandBanner +
    '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Kho</th><th>Trạng Thái</th><th>Học Kỳ</th><th>HS</th><th>Tổng Ví (VNĐ)</th><th>Unit</th><th>Logs</th><th>Thư / Phạt Mới</th></tr></thead><tbody>' + ckRows + '</tbody></table></div></div>' +
    '<div class="kpi-grid">' +
      '<div class="kpi-card" style="background:#fef2f2;"><div style="font-size:10px;font-weight:900;color:#b91c1c;">BÁO ĐỘNG ĐỎ</div><div style="font-size:20px;font-weight:900;color:#dc2626;">' + pct(sum.critical) + '</div></div>' +
      '<div class="kpi-card" style="background:#fffbeb;"><div style="font-size:10px;font-weight:900;color:#b45309;">CHƯA XONG BÀI</div><div style="font-size:20px;font-weight:900;color:#d97706;">' + pct(sum.missingStudents) + '</div></div>' +
      '<div class="kpi-card" style="background:#faf5ff;"><div style="font-size:10px;font-weight:900;color:#6b21a8;">KẸT HÌNH BỘ</div><div style="font-size:18px;font-weight:900;color:#7c3aed;">' + (priv ? (sum.bbTotalWords + ' từ') : (sum.bbStudents + ' HS')) + '</div></div>' +
      '<div class="kpi-card" style="background:#fee2e2;"><div style="font-size:10px;font-weight:900;color:#991b1b;">SỤT GIẢM L1</div><div style="font-size:20px;font-weight:900;color:#ef4444;">' + pct(sum.declining) + '</div></div>' +
      '<div class="kpi-card" style="background:#f0fdf4;"><div style="font-size:10px;font-weight:900;color:#166534;">SẠCH SẼ 100%</div><div style="font-size:20px;font-weight:900;color:#16a34a;">' + pct(sum.clean) + '</div></div>' +
    '</div>' +
    '<div class="neo-card">' + radVndBar +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">' +
        '<button class="btn btn-sm ' + (AdminState.radarMode === 'DEADLINES' ? 'btn-green' : 'btn-yellow') + '" data-act="admRadMode">' + (AdminState.radarMode === 'DEADLINES' ? 'THEO DEADLINE' : 'SOI ĐỦ 6 PHẦN') + '</button>' +
        ['ALL', 'CRITICAL', 'MISSING', 'BLACKBOOK', 'DECLINING', 'CLEAN'].map(function (f) {
          var lb = { ALL: 'Tất cả', CRITICAL: 'Đỏ', MISSING: 'Thiếu bài', BLACKBOOK: 'Hình Bộ', DECLINING: 'Sụt giảm', CLEAN: 'Sạch' }[f];
          return '<button class="btn btn-sm ' + (AdminState.radarFilter === f ? 'btn-dark' : '') + '" data-act="admRadFilt" data-val="' + f + '">' + lb + '</button>';
        }).join('') +
        '<input class="inp" data-in="admRadSearch" value="' + escapeHtml(AdminState.radarSearch) + '" style="flex:1;min-width:150px;padding:6px 10px;font-size:12px;" placeholder="Tìm tên/Mã HS...">' +
        '<button class="btn btn-sm btn-blue" data-act="admCopyMiss">COPY DS ĐÔN ĐỐC</button>' +
      '</div>' +
      '<div class="tbl-wrap" style="max-height:56vh;overflow-y:auto;"><table class="s16-tbl"><thead><tr><th>#</th><th>Mã HS &amp; Họ Tên</th><th>Tiến Độ</th><th>Hình Bộ</th><th>Cảnh Báo</th><th>Ví (VNĐ)</th><th>Thao Tác Nhanh</th></tr></thead><tbody>' + rRows + '</tbody></table></div></div>';
}

// TAB 2: TAC VU, CAU DAO TONG, NGAN KHO, BAO BAI & XUAT DE CUONG WORD
function renderAdmTabOps_() {
  return '<div class="neo-card">' +
      '<div style="font-weight:900;font-size:13px;margin-bottom:8px;color:var(--red);">CẦU DAO TỔNG KHẨN CẤP (KHỐI ' + escapeHtml(AppState.grade) + ' HOẶC CẢ 4 KHỐI)</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<button class="btn btn-sm btn-green" data-act="admFleetSt" data-st="LIVE">MỞ BÌNH THƯỜNG (LIVE)</button>' +
        '<button class="btn btn-sm btn-purple" data-act="admFleetSt" data-st="PREVIEW">📚 KHỞI ĐỘNG (CHỈ FLASHCARD)</button>' +
        '<button class="btn btn-sm btn-dark" style="color:#38bdf8;" data-act="admFleetSt" data-st="PREVIEW" data-all="1">📚 KHỞI ĐỘNG CẢ 4 KHỐI</button>' +
        '<button class="btn btn-sm btn-yellow" data-act="admFleetSt" data-st="EXAM_LOCK">KHÓA CHỢ ĐEN TUẦN THI</button>' +
        '<button class="btn btn-sm btn-red" data-act="admFleetSt" data-st="MAINTENANCE">BẢO TRÌ KHẨN CẤP (5 PHÚT)</button>' +
        '<button class="btn btn-sm btn-dark" data-act="admFleetSt" data-st="EXAM_LOCK" data-all="1">KHÓA TUẦN THI CẢ 4 KHỐI</button>' +
        '<button class="btn btn-sm btn-blue" data-act="admFleetSt" data-st="LIVE" data-all="1">MỞ LIVE CẢ 4 KHỐI</button>' +
      '</div></div>' +
    '<div class="neo-card">' +
      '<div style="font-weight:900;font-size:13px;margin-bottom:8px;color:var(--blue);">TÁC VỤ 1-CLICK &amp; HỌC LIỆU MS WORD (KHỐI ' + escapeHtml(AppState.grade) + ')</div>' +
      '<div class="grid-auto">' +
        '<button class="btn btn-sm btn-yellow" data-act="admExec" data-cmd="updateCache">CẬP NHẬT 4 BXH &amp; CACHE</button>' +
        '<button class="btn btn-sm btn-green" data-act="admExec" data-cmd="rewardLeaderboard">PHÁT THƯỞNG PHONG THẦN</button>' +
        '<button class="btn btn-sm btn-red" data-act="admExec" data-cmd="removeShout">GỠ NÓNG LOA PHƯỜNG</button>' +
        '<button class="btn btn-sm btn-purple" data-act="admWordOut">XUẤT ĐỀ CƯƠNG WORD (TOP 40)</button>' +
        '<button class="btn btn-sm btn-blue" data-act="admOpenPerks">DUYỆT ĐẶC QUYỀN &amp; ĐẤU GIÁ KÍN</button>' +
        '<button class="btn btn-sm btn-red" data-act="admOpenBugInbox">🐞 DUYỆT BÁO LỖI &amp; CỘNG VÀNG</button>' +
        '<button class="btn btn-sm btn-dark" data-act="admExec" data-cmd="seedTestPair">⚡ TẠO / RESET TEST T1 &amp; T2</button>' +
        '<button class="btn btn-sm btn-green" data-act="admExec" data-cmd="beautifyVocabBank">🎨 LÀM ĐẸP &amp; SẮP XẾP VOCABBANK</button>' +
      '</div></div>' +
    (function () {
      var curGG = AdminState.goldGrade || AppState.grade || 'SANDBOX';
      var gOpts = [
        ['AUTO', '🔍 Tự dò xuyên 4 Khối (Chống cộng nhầm)'],
        ['SANDBOX', 'KHỐI SANDBOX (Thử nghiệm)'],
        ['6', 'KHỐI 6'], ['7', 'KHỐI 7'], ['8', 'KHỐI 8'], ['9', 'KHỐI 9']
      ].map(function (o) { return '<option value="' + o[0] + '"' + (curGG === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('');
      var mHtml = (AdminState.goldMatches && AdminState.goldMatches.length)
        ? ('<div class="gold-match-bar">' + AdminState.goldMatches.map(function (m) {
            var isP = AdminState.goldLastPicked && AdminState.goldLastPicked.grade === m.grade && AdminState.goldLastPicked.id === m.id;
            return '<button type="button" class="gold-match-pill' + (isP ? ' picked' : '') + '" data-act="admGoldPick" data-g="' + escapeHtml(m.grade) + '" data-id="' + escapeHtml(m.id) + '">' +
              (m.grade === 'SANDBOX' ? 'SB' : ('K' + escapeHtml(m.grade))) + ' · [' + escapeHtml(m.id) + '] ' + escapeHtml(m.name) + ' (' + fmtAdminGoldVnd_(m.gold) + ')</button>';
          }).join('') + '</div>')
        : '<div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:6px;">💡 Gõ Mã HS hoặc Tên rồi bấm <b>🔍 DÒ HS</b> để xác nhận đúng Khối &amp; Ví trước khi cộng/set Vàng.</div>';
      var gTitle = AppState.grade === 'SANDBOX' ? 'SANDBOX' : ('KHỐI ' + escapeHtml(AppState.grade));
      return '<div class="grid-2">' +
        '<div class="neo-card"><div style="font-weight:900;font-size:13px;margin-bottom:8px;">PHÁT THÁNH CHỈ / NHẮC BÀI (' + gTitle + ')</div>' +
          '<input id="admMsgTarget" class="inp" style="margin-bottom:6px;padding:8px;font-size:13px;" value="ALL" placeholder="Nhập ALL hoặc Mã HS (VD: 91)">' +
          '<textarea id="admMsgBody" class="inp" style="height:82px;font-size:13px;margin-bottom:8px;" placeholder="Nội dung thông báo gửi vào Hòm Thư App..."></textarea>' +
          '<button class="btn btn-red" style="width:100%;" data-act="admSendMsg">GỬI THÁNH CHỈ (' + gTitle + ')</button></div>' +
        '<div class="neo-card"><div style="font-weight:900;font-size:13px;margin-bottom:6px;">QUẢN TRỊ NGÂN KHỐ 4 KHỐI (KHỚP 100% LEDGER)</div>' +
          '<div style="display:flex;gap:6px;margin-bottom:6px;"><select id="admGoldGrade" class="inp" style="flex:1;padding:7px;font-size:12px;font-weight:900;">' + gOpts + '</select><button class="btn btn-sm btn-yellow" data-act="admGoldLookup">🔍 DÒ HS</button></div>' +
          '<div class="grid-2" style="margin-bottom:6px;"><input id="admGoldId" class="inp" style="padding:8px;font-size:13px;" value="' + escapeHtml((AdminState.goldLastPicked && AdminState.goldLastPicked.id) || '') + '" placeholder="Mã HS, Tên hoặc ALL"><input id="admGoldAmt" type="number" class="inp" style="padding:8px;font-size:13px;" placeholder="Số Vàng (+/-)"></div>' +
          mHtml +
          '<input id="admGoldReason" class="inp" style="margin-bottom:8px;padding:8px;font-size:13px;" placeholder="Lý do thưởng / trừ / set cứng...">' +
          '<div class="grid-2"><button class="btn btn-sm btn-blue" data-act="admGold" data-mode="ADD">THƯỞNG / TRỪ</button><button class="btn btn-sm btn-red" data-act="admGold" data-mode="SET">SET VÀNG CỨNG</button></div></div>' +
      '</div>';
    })() +
    '<div class="neo-card"><div style="font-weight:900;font-size:13px;margin-bottom:8px;">CẤU HÌNH KHỐI ' + escapeHtml(AppState.grade) + ' &amp; LỊCH BÁO BÀI (TỰ TÁCH DEADLINES ISO)</div>' +
      (function () {
        var gCur = (AdminState.cockpit && AdminState.cockpit.grades || []).find(function (x) { return x.grade === AppState.grade; });
        var pvpOnCfg = gCur ? (gCur.pvpAttackOn !== false) : (AppState.grade !== '6');
        return '<div class="grid-3" style="margin-bottom:8px;"><div><label style="font-size:11px;font-weight:800;">UNIT đầu HK (HK2=7):</label><input id="admCfgStartU" type="number" class="inp" style="padding:7px;" value="' + (AppState.semesterStartUnit || 7) + '"></div><div><label style="font-size:11px;font-weight:800;">MAX_UNIT mở:</label><input id="admCfgMaxU" type="number" class="inp" style="padding:7px;" value="' + AppState.maxUnit + '"></div><div><label style="font-size:11px;font-weight:800;">UNIT chốt BXH:</label><input id="admCfgTgtU" type="number" class="inp" style="padding:7px;" value="' + AppState.targetUnit + '"></div></div>' +
          '<div class="grid-2" style="margin-bottom:8px;align-items:center;"><label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:900;background:#f0fdf4;border:2px solid #16a34a;border-radius:8px;padding:7px 9px;cursor:pointer;"><input id="admCfgPvpOn" type="checkbox" ' + (pvpOnCfg ? 'checked' : '') + ' style="width:17px;height:17px;"> ⚔️ Bật PvP Tấn Công (Bỏ tick = 🕊️ Hòa Bình Khối 6)</label>' +
          '<div><label style="font-size:11px;font-weight:800;">⏳ Ghi mốc mở Unit mới (khóa L1 72h):</label><input id="admCfgOpenU" type="number" class="inp" style="padding:6px;" placeholder="VD: 9 (bỏ trống nếu không đổi)"></div></div>';
      })() +
      '<textarea id="admCfgBaoBai" class="inp" style="height:78px;font-size:12px;margin-bottom:6px;" placeholder="VD: T7 [20/12] han chot 23h59p: UNIT 1 VOCAB phan 1+2">' + escapeHtml(AppState.baoBai) + '</textarea>' +
      '<input id="admCfgNote" class="inp" style="padding:7px;font-size:12px;margin-bottom:8px;" value="' + escapeHtml(AppState.noteManual) + '" placeholder="Ghi chú ghim lên Sảnh Chính (bỏ trống để ẩn)...">' +
      '<div class="grid-2"><button class="btn btn-blue" data-act="admSaveCfg" data-bump="0">LƯU CẤU HÌNH &amp; DEADLINES</button><button class="btn btn-green" data-act="admSaveCfg" data-bump="1">LƯU + PHÁT HÀNH TỪ MỚI</button></div></div>';
}

async function impersonateStudentReadOnly(grade, sid) {
  AppUI.toast('Đang nạp góc nhìn của ' + sid + '...');
  var isSim = sid.indexOf('SIM_') === 0;
  var res = isSim
    ? await ApiClient.post({ mode: 'simAction', grade: 'SANDBOX', cmd: 'getSimSnapshot', studentId: sid })
    : await ApiClient.get('adminAction', { grade: grade, cmd: 'getStudentDossier', studentId: sid });
  if (!res || res.status !== 'ok') { AppUI.toast((res && res.message) || 'Không tải được hồ sơ!'); return; }
  HeartbeatMgr.stop();
  AppState.impersonating = true;
  AppState.savedAdminGrade = AppState.grade;
  AppState.grade = res.grade || grade;
  AppState.impReadOnly = (AppState.grade !== 'SANDBOX');
  AppState.playGoldFx = true;
  AppState.studentId = res.profile.id;
  AppState.studentName = res.profile.name;
  AppState.profile = res.profile;
  AppState.recentLogs = res.logs || [];
  AppState.totalLogs = res.totalLogs || 0;
  AppState.dashboardCache = res.dashboardCache || {};
  AppState.pvpState = res.pvpState || null;
  AppState.targetUnit = res.targetUnit || AppState.targetUnit;
  AppState.petIcon = '🦊'; AppState.petName = 'Chế Độ Hóa Thân Chỉ Đọc';
  AppState.screen = 'dashboard';
  renderCurrentScreen();
}

function exitImpersonation() {
  AppState.impersonating = false;
  AppState.impReadOnly = false;
  AppState.studentId = 'T11';
  AppState.studentName = 'Thầy Tiến (Admin)';
  if (AppState.savedAdminGrade) AppState.grade = AppState.savedAdminGrade;
  AppState.screen = 'admin';
  renderCurrentScreen();
}
