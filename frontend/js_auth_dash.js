// =========================================================================
// FILE: js_auth_dash.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-V8.3)
// MO TA: Dang nhap Hoang Gia 3 buoc, Binh phong Tu Huyet 5s (Zero Lag),
//        Sanh Chinh FULL giao dien goc (Bong Loc nhay so + Mua xu vang,
//        Kho Bac Tong, Top Phu Hao, Tien Do Tri Thuc, 8 nut mau, Ghi chu,
//        Quan Tinh Cap Bao, 2 Sanh Lon) & Thanh Hoa Than chuyen nhanh 6 SIM.
// =========================================================================
function renderCurrentScreen() {
  var root = document.getElementById('s16MainView'); if (!root) return;
  try {
    if (typeof closeVK === 'function') closeVK();
    AppUI.destroyActiveChart();
    document.body.classList.toggle('admin-wide', AppState.screen === 'admin');
  document.body.classList.toggle('dash-wide', AppState.screen === 'dashboard' && !AppState.liteMode);
    document.body.classList.toggle('login-mode', AppState.screen === 'login');
    if (AppState.screen === 'login') renderLoginScreen(root);
    else if (AppState.screen === 'dashboard') renderDashboardScreen(root);
    else if (AppState.screen === 'arena') renderArenaScreen(root);
    else if (AppState.screen === 'flashcard') renderFlashcardScreen(root);
    else if (AppState.screen === 'exam') renderExamScreen(root);
    else if (AppState.screen === 'result') renderResultScreen(root);
    else if (AppState.screen === 'parent' && typeof renderParentScreen === 'function') renderParentScreen(root);
    else if (AppState.screen === 'ts10' && typeof renderTs10Screen === 'function') renderTs10Screen(root);
    else if (AppState.screen === 'admin' && typeof renderAdminSuiteScreen === 'function') renderAdminSuiteScreen(root);
    else renderDashboardScreen(root);
  } catch (err) {
    if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('RENDER_ERR', 'Lỗi hiển thị màn hình ' + AppState.screen, err && (err.stack || err.message));
    root.innerHTML = '<div class="neo-card" style="background:#fef2f2;border-color:#dc2626;color:#991b1b;"><b>LỖI HIỂN THỊ MÀN HÌNH (' + escapeHtml(AppState.screen) + '):</b> ' + escapeHtml(err && err.message) + '<div style="margin-top:8px;display:flex;gap:6px;"><button class="btn btn-sm btn-yellow" data-act="reloadApp">TẢI LẠI TRANG</button></div></div>';
  }
}
function goScreen(name) {
  if (AppState.screen === 'exam' && AppState.exam && !AppState.exam.finished) {
    AppUI.confirm('ĐANG TRONG PHÒNG THI', 'Thoát ra bây giờ sẽ tự động Đầu hàng (0 điểm). Vẫn thoát?', 'ĐẦU HÀNG', 'Ở LẠI THI').then(function (ok) {
      if (ok) finishExamSession(true);
    });
    return;
  }
  if (typeof clearExamTimer === 'function') clearExamTimer();
  if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('SCREEN', name);
  AppState.screen = name;
  renderCurrentScreen();
}
function buildImpersonateBarHtml() {
  if (!AppState.impersonating) return '';
  var isRo = !!AppState.impReadOnly;
  var simPills = (AppState.grade === 'SANDBOX') ? ['SIM_01', 'SIM_02', 'SIM_03', 'SIM_04', 'SIM_05', 'SIM_06'].map(function (id) {
    return '<button class="btn btn-sm ' + (AppState.studentId === id ? 'btn-red' : 'btn-purple') + '" data-act="admImp" data-id="' + id + '">' + id + '</button>';
  }).join('') : '';
  return '<div class="imp-bar">' +
    '<div>HÓA THÂN: <b>' + escapeHtml(AppState.studentName) + ' (' + escapeHtml(AppState.studentId) + ' • L' + escapeHtml(AppState.grade) + ')</b></div>' +
    '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">' + simPills +
      '<button class="btn btn-sm ' + (isRo ? 'btn-dark' : 'btn-green') + '" data-act="toggleImpMode">' + (isRo ? 'CHỈ ĐỌC (BẤM MỞ TEST)' : 'TEST THẬT: BẬT') + '</button>' +
      '<button class="btn btn-sm btn-red" data-act="exitImp">QUAY LẠI ADMIN</button>' +
    '</div></div>';
}
function renderLoginScreen(root) {
  var royalGrades = [
    { g: '6', t: 'TƯỚC ĐIỂU', s: '(LỚP 6)' }, { g: '7', t: 'MỘC LANG', s: '(LỚP 7)' },
    { g: '8', t: 'HỎA KÌ LÂN', s: '(LỚP 8)' }, { g: '9', t: 'CHÂN LONG', s: '(LỚP 9)' }
  ];
  var gBtns = royalGrades.map(function (it) {
    var bIc = typeof s16ArtImg === 'function' ? s16ArtImg('grade_' + it.g, 'grade-beast-ic', it.t, '🐉') : '';
    return '<button class="btn grade-btn-vltk ' + (AppState.grade === it.g ? 'btn-red' : '') + '" data-act="pickGrade" data-val="' + it.g + '">' + bIc + '<div class="grade-txt-wrap"><div class="grade-title">' + it.t + '</div><div class="grade-sub">' + it.s + '</div></div></button>';
  }).join('');
  var showSb = S16_CONFIG.ENV_MODE === 'SANDBOX' && (AppState.showSbBtn || /[?&](sb|admin)=1/i.test(window.location.search) || AppState.grade === 'SANDBOX');
  var sbBtn = showSb
    ? '<button class="btn btn-sm ' + (AppState.grade === 'SANDBOX' ? 'btn-purple' : 'btn-yellow') + '" style="width:100%;margin-top:8px;" data-act="pickGrade" data-val="SANDBOX">🧪 KHO THỬ NGHIỆM (SANDBOX GIÁO VIÊN)</button>' : '';
  var petsHtml = PETS_S16.map(function (p, idx) {
    var pArt = (typeof s16ArtImg === 'function' && p.img) ? s16ArtImg(p.img, 'pet-art-img', p.name, p.icon) : p.icon;
    return '<div class="pet-btn ' + (AppState.petName === p.name ? 'selected' : '') + '" data-act="pickPet" data-idx="' + idx + '" title="' + escapeHtml(p.name) + '">' + pArt + '</div>';
  }).join('');
  var storageTip = S16StorageUnavailable ? '<div class="neo-card">Trình duyệt đang chặn lưu trữ. Bản nháp chỉ còn trong thẻ này; không đóng thẻ khi chưa nộp bài.</div>' : '';
  var zaloTip = isZaloWebView() ? '<div class="neo-card" style="background:#fef3c7;border-color:#d97706;font-size:12px;font-weight:800;color:#92400e;">Mẹo máy yếu trên Zalo: Bấm dấu ba chấm góc trên chọn Mở bằng Chrome hoặc Safari để mượt gấp 3 lần!</div>' : '';
  root.innerHTML =
    '<div class="royal-frame">' +
      '<div class="ticker-bar"><div class="ticker-inner">Đang hóng hớt tin tức thị phi từ Hoàng Cung... Chúc các sĩ tử Học Kỳ 2 học thật mượt, đạt trọn 10 điểm!</div></div>' +
      '<div class="royal-header">' +
        '<div><div style="font-size:18px;font-weight:900;line-height:1.1;">TRẢ BÀI CHỮA LÀNH</div><div style="font-size:11px;font-weight:800;color:#b91c1c;font-style:italic;">Dò từ không quạu, Gia đạo bình an</div></div>' +
        '<div style="display:flex;gap:5px;align-items:center;">' +
          '<button class="btn btn-sm ' + (AppState.liteMode ? 'btn-green' : '') + '" data-act="toggleLite">' + (AppState.liteMode ? 'MÁY YẾU: BẬT' : 'MÁY YẾU') + '</button>' +
        '</div></div>' +
      (typeof renderTetCoupletMobHtml === 'function' ? renderTetCoupletMobHtml() : '') + '<div class="royal-body">' + zaloTip + storageTip +
        '<div class="thanhchi-hero">' + (typeof s16ArtImg === 'function' ? s16ArtImg('banner_thanhchi', 'thanhchi-img', 'Thánh Chỉ Khai Điện', '📜') : '') +
          '<div class="thanhchi-overlay"><div class="thanhchi-kicker">✦ MỜI TIỂU CHỦ LÊN ĐIỆN! ✦</div><div class="thanhchi-brand">BaiGiaiDenRoi.com</div><div class="thanhchi-sub">TẤT CẢ NHỮNG GÌ BẠN CẦN CHO TIẾNG ANH TRUNG HỌC</div></div></div>' +
        '<div style="text-align:center;font-weight:900;font-size:13.5px;margin-bottom:9px;letter-spacing:0.3px;">1. PHẨM GIAI CỦA NGƯỜI:</div>' +
        '<div class="grade-grid-4">' + gBtns + '</div>' + sbBtn +
        '<div style="text-align:center;font-weight:900;font-size:13px;margin:16px 0 8px 0;">2. LINH VỆ SĨ HỘ MỆNH:</div>' +
        '<div class="pet-grid">' + petsHtml + '</div>' +
        '<div style="margin:10px 0 14px 0;padding:8px 10px;border:2px dashed #475569;border-radius:9px;text-align:center;font-size:12px;font-weight:800;color:' + (AppState.petName ? '#b91c1c' : '#475569') + ';background:rgba(255,255,255,0.7);">' + (AppState.petName ? ('<div style="display:inline-flex;align-items:center;gap:8px;justify-content:center;">' + (typeof s16ArtImg === 'function' && AppState.petImg ? s16ArtImg(AppState.petImg, 'ev-card-ic', AppState.petName, AppState.petIcon) : escapeHtml(AppState.petIcon)) + '<span>Linh Vệ Sĩ đã chọn: <b>' + escapeHtml(AppState.petName) + '</b></span></div>') : 'Bạn chưa chọn Linh Vệ Sĩ! Hãy nhấp vào 1 chân dung bên trên.') + '</div>' +
        '<div style="border-top:2px dashed #111;padding-top:12px;text-align:center;font-weight:900;font-size:13.5px;color:var(--red);margin-bottom:8px;">3. CĂN CƯỚC TIẾN CUNG!</div>' +
        '<div class="login-submit-row"><input id="s16LoginId" class="inp" style="text-align:center;text-transform:uppercase;height:50px;font-size:15px;" placeholder="Nhập Mã HS (VD: 91, 92...)" value="' + escapeHtml(AppState.studentId) + '" autocomplete="off">' +
        '<input id="s16LoginCode" class="inp" type="password" autocomplete="current-password" placeholder="Mã đăng nhập riêng do thầy cấp" aria-label="Mã đăng nhập học sinh">' +
        '<button id="s16BtnLogin" class="btn btn-red" style="width:100%;height:50px;font-size:15px;" data-act="doLogin">TIẾP CHỈ LÊN ĐIỆN!</button></div>' +
        '<div style="text-align:center;margin-top:10px;font-size:10px;font-weight:800;color:var(--muted);letter-spacing:0.3px;"><span data-act="toggleSbBtn" style="cursor:pointer;" title="Khu vực Giáo viên">' + escapeHtml(S16_CONFIG.CLIENT_VERSION) + '</span></div>' +
      '</div></div>';
}
function openApiUrlModal() {
  var html = '<p style="margin-top:0;font-size:13px;font-weight:700;">Dán đường link Web App (/exec) duy nhất của dự án <b>TRA_BAI_S16_MASTER_BRAIN</b>:</p>' +
    '<input id="s16ApiInp" class="inp" style="font-size:13px;" value="' + escapeHtml(getApiUrl()) + '" placeholder="https://script.google.com/macros/s/.../exec">';
  AppUI.openModal('CÀI ĐẶT LINK MASTER BRAIN', html, '#facc15', '#111', '<button class="btn btn-green" data-act="saveApiUrl">LƯU LINK API</button>');
}
var _preInit = {};
function prewarmGradeInit(grade) {
  var g = String(grade || '').trim(); if (!g || !getApiUrl()) return;
  var slot = _preInit[g];
  if (slot && (slot.pending || (slot.data && Date.now() - slot.ts < 45000))) return;
  var p = ApiClient.get('init', { grade: g }, 35000).then(function (res) {
    if (res && res.status === 'ok') _preInit[g] = { data: res, ts: Date.now(), pending: null };
    else delete _preInit[g];
    return res;
  }).catch(function () { delete _preInit[g]; return null; });
  _preInit[g] = { data: null, ts: 0, pending: p };
}
function applyInitPayload_(init, id) {
  AppState.fleetStatus = init.fleetStatus || 'LIVE';
  AppState.semesterStartUnit = init.semesterStartUnit || 7;
  AppState.maxUnit = init.maxUnit || AppState.semesterStartUnit; AppState.targetUnit = init.targetUnit || AppState.maxUnit;
  AppState.vocabVersion = init.vocabVersion || 'V16_1';
  AppState.baoBai = init.baoBai || ''; AppState.noteManual = init.noteManual || '';
  AppState.deadlines = init.deadlines || []; AppState.students = init.students || [];
  AppState.rules = init.rules || {}; AppState.adminAuthRequired = !!init.adminAuthRequired;
  AppState.pvpAttackOn = init.pvpAttackOn !== false; AppState.goldPerVnd = init.goldPerVnd || 10;
  AppState.studentId = id;
}
async function performLogin() {
  var id = String((document.getElementById('s16LoginId') || {}).value || '').trim().toUpperCase();
  var loginCode = String((document.getElementById('s16LoginCode') || {}).value || '');
  if (!id) { AppUI.toast('Bước 3: Hãy nhập Mã Học Sinh!'); return; }
  if (!AppState.grade && (id === 'T11' || id === 'T1' || id === 'T2')) AppState.grade = 'SANDBOX';
  if (!AppState.grade) { AppUI.toast('Bước 1: Hãy chọn Khối Lớp trước!'); return; }
  if ((id === 'T11' || id === 'T1' || id === 'T2') && !AppState.petIcon) { AppState.petIcon = id === 'T11' ? '👑' : '🐉'; AppState.petImg = id === 'T11' ? 'av_tier4' : (id === 'T1' ? 'av_tier4' : 'av_tier2'); AppState.petName = id === 'T11' ? 'Thái Phó Admin' : (id === 'T1' ? 'Minh Chủ Đế Vương' : 'Thiếu Hiệp Giang Hồ'); }
  if (!AppState.petIcon) { AppUI.toast('Bước 2: Hãy chọn 1 Linh Vệ Sĩ hộ mệnh!'); return; }
  try { S16Local.setItem('s16_last_grade', AppState.grade); } catch (e) {}
  var btn = document.getElementById('s16BtnLogin');
  if (btn) { btn.disabled = true; btn.textContent = id === 'T11' ? 'ĐANG VÀO ADMIN...' : 'ĐANG VÀO SẢNH CHÍNH...'; }
  try {
    var slot = _preInit[AppState.grade], init = null, sync = null;
    var hasWarm = !!(slot && ((slot.data && Date.now() - slot.ts < 45000) || slot.pending));
    if (id === 'T11') {
      init = (slot && slot.data && Date.now() - slot.ts < 45000) ? slot.data : (slot && slot.pending ? await slot.pending : await ApiClient.get('init', {}, 35000));
      if (typeof EpochGuard !== 'undefined' && EpochGuard.reloading) return;
      if (!init || init.status !== 'ok') { AppUI.toast((init && init.message) || 'Lỗi kết nối khởi tạo!'); return; }
      await SeasonGuard.check(AppState.grade, init.seasonId);
      applyInitPayload_(init, 'T11');
      AppState.profile = { id: 'T11', name: 'Thầy Tiến (Admin)', gold: 0 }; AppState.studentName = 'Thầy Tiến (Admin)';
      if (typeof enterAdminSuite === 'function') await enterAdminSuite();
      return;
    }
    if (hasWarm) {
      init = slot.data || (await slot.pending);
      if (typeof EpochGuard !== 'undefined' && EpochGuard.reloading) return;
      if (init && init.status === 'maintenance') { AppUI.alert('THÔNG BÁO BẢO TRÌ', init.message); return; }
      if (!init || init.status !== 'ok') init = null;
    }
    if (init) {
      sync = await ApiClient.get('loginSync', { studentId: id, loginCode: loginCode, deviceId: AppState.deviceId, token: AppState.sessionToken, adminToken: AppState.adminToken || '', fast: '1' }, 35000);
    } else {
      var bun = await ApiClient.get('loginFast', { studentId: id, loginCode: loginCode, deviceId: AppState.deviceId, token: AppState.sessionToken, adminToken: AppState.adminToken || '' }, 35000);
      if (typeof EpochGuard !== 'undefined' && EpochGuard.reloading) return;
      if (bun && bun.status === 'maintenance') { AppUI.alert('THÔNG BÁO BẢO TRÌ', bun.message); return; }
      if (!bun || bun.status !== 'ok') { AppUI.toast((bun && bun.message) || 'Đăng nhập thất bại!'); return; }
      init = bun.init; sync = bun.sync;
    }
    if (typeof EpochGuard !== 'undefined' && EpochGuard.reloading) return;
    if (sync && sync.status === 'maintenance') { AppUI.alert('THÔNG BÁO BẢO TRÌ', sync.message); return; }
    if (!sync || sync.status !== 'ok') { AppUI.toast((sync && sync.message) || 'Đăng nhập thất bại!'); return; }
    await SeasonGuard.check(AppState.grade, init.seasonId);
    applyInitPayload_(init, id);
    AppState.studentToken = sync.studentToken || ''; AppState.parentToken = '';
    AppState.profile = sync.profile; AppState.studentName = (sync.profile && sync.profile.name) || id;
    AppState.recentLogs = sync.recentLogs || []; AppState.totalLogs = sync.totalLogsCount || 0;
    AppState.dashboardCache = sync.dashboardCache || {}; AppState.pvpState = sync.pvpState || null; AppState.previewDoneCount = parseInt(sync.previewDoneCount, 10) || 0;
    AppState.loginNotice = { att: sync.attendance, tax: sync.tax };
    var bKey = 'bank_' + AppState.grade + '_' + AppState.vocabVersion, cachedBank = await IDBStore.get(bKey);
    if (cachedBank) { AppState.bank = cachedBank; AppState._bankPromise = null; }
    else {
      AppState._bankPromise = ApiClient.get('getBank', {}, 30000).then(function (bRes) {
        if (bRes && bRes.status === 'ok') { AppState.bank = bRes.bank || {}; IDBStore.set(bKey, AppState.bank); if (AppState.screen === 'dashboard' || AppState.screen === 'parent') renderCurrentScreen(); }
      }).catch(function () {}).finally(function () { AppState._bankPromise = null; });
    }
    var isPrevIn = !!(sync.previewMode || (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()));
    if (!isPrevIn) {
      AppState._pvpPromise = ApiClient.get('getPvpState', { studentId: id }, 25000).then(function (pv) {
        if (pv && pv.status === 'ok') { AppState.pvpState = pv; if (pv.pvpAttackOn !== undefined) AppState.pvpAttackOn = pv.pvpAttackOn !== false; if (Array.isArray(pv.targets) && pv.targets.length && (!AppState.students || !AppState.students.length)) { AppState.students = pv.targets.map(function (t) { return { id: t.id, name: t.name, status: 'ACTIVE', gold: 0 }; }); } if (AppState.screen === 'dashboard') renderCurrentScreen(); }
      }).catch(function () {}).finally(function () { AppState._pvpPromise = null; });
    } else { AppState._pvpPromise = null; }
    HeartbeatMgr.start(); if (!isPrevIn && typeof LivePulseMgr !== 'undefined') LivePulseMgr.start();
    if (!isPrevIn && Number(AppState.rules.TU_HUYET_GATE_ON) === 1) { openTuHuyetGate(sync.attendance, sync.tax); return; }
    AppState.playGoldFx = !isPrevIn; AppState.screen = 'dashboard'; renderCurrentScreen(); if (!isPrevIn) checkPendingDraftAndGhost();
  } catch (e) { AppUI.toast('Lỗi kết nối: ' + e.message); }
  finally { if (btn) { btn.disabled = false; btn.textContent = 'TIẾP CHỈ LÊN ĐIỆN!'; } }
}
function openTuHuyetGate(att, tax) {
  var thList = (AppState.dashboardCache && AppState.dashboardCache.tuHuyet) || [];
  var thHtml = thList.length ? thList.map(function (t) { return '<div style="background:#fff;border:2px solid #cbd5e1;padding:10px;border-radius:8px;margin-bottom:8px;font-size:12px;font-weight:800;color:#b91c1c;">' + escapeHtml(t) + '</div>'; }).join('') : '<div style="background:#fff;border-radius:8px;font-size:13px;font-weight:800;color:#16a34a;padding:12px;text-align:center;">Chúc tiểu chủ một buổi ôn bài thật tập trung!</div>';
  var sec = 5;
  AppUI.openModal('HỒ SƠ TỬ HUYỆT', '<div style="text-align:center;margin-bottom:8px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ic_tuhuyet', 'res-hero-img', 'Hồ Sơ Tử Huyệt', '📜') : '') + '</div><div style="background:#0f172a;padding:14px;border-radius:10px;border:3px solid #38bdf8;">' + thHtml + '</div>', '#0f172a', '#38bdf8', '<button id="s16GateBtn" class="btn btn-dark" style="width:100%;" disabled>ĐỌC TỬ HUYỆT TRONG: ' + sec + 'S</button>');
  var tid = setInterval(function () {
    sec--; var b = document.getElementById('s16GateBtn'); if (!b) { clearInterval(tid); return; }
    if (sec <= 0) { clearInterval(tid); b.disabled = false; b.className = 'btn btn-green'; b.textContent = 'XUẤT QUAN VÀO SẢNH!'; b.onclick = function () { AppUI.closeModal(); AppState.playGoldFx = true; AppState.screen = 'dashboard'; renderCurrentScreen(); checkPendingDraftAndGhost(); }; }
    else b.textContent = 'ĐỌC TỬ HUYỆT TRONG: ' + sec + 'S';
  }, 1000);
}
function checkPendingDraftAndGhost() {
  var draft = DraftExamStore.load();
  if (draft) {
    AppUI.confirm('PHÁT HIỆN BÀI THI CHƯA NỘP', 'Có 1 bài thi trước đó bị rớt mạng chưa gửi được. Bấm GỬI LẠI NGAY để không mất điểm nhé!', 'GỬI LẠI NGAY', 'BỎ QUA').then(function (ok) {
      if (ok) submitExamPayloadToServer(draft); else DraftExamStore.clear();
    });
    return;
  }
  if (AppState.pvpState && AppState.pvpState.ghostCount > 0 && typeof openGhostQuestModal === 'function') setTimeout(openGhostQuestModal, 700);
}
function calcBankVocabStats() {
  var b1 = 0, b2 = 0, cl = 0;
  Object.keys(AppState.bank || {}).forEach(function (k) {
    (AppState.bank[k] || []).forEach(function (w) {
      var lv = String(w.cefr || 'B1').toUpperCase();
      if (lv === 'C1' || lv === 'C2' || lv === 'C') cl++; else if (lv === 'B2') b2++; else b1++;
    });
  });
  return { total: b1 + b2 + cl, b1: b1, b2: b2, c: cl };
}
// SANH CHINH FULL GIAO DIEN HOANG GIA GOC (BONG LOC + KHO BAC + TOP PHU HAO + TRI THUC + 8 NUT + GHI CHU + DEADLINE + 2 SANH)
function renderDashboardScreen(root) {
  var isPrev = (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode());
  var p = AppState.profile || { gold: 0, blackbook: { errors: [] }, inventory: {}, memoryBox: { vocab: [], prep: [], wordform: [] } };
  var pv = AppState.pvpState || {}, bf = pv.activeBuffs || {}, dc = AppState.dashboardCache || {};
  var avHtml = (typeof s16PetAvatarHtml === 'function') ? s16PetAvatarHtml(bf.prankPet, 'dash-pet-medallion') : ('<span style="font-size:28px;">' + escapeHtml((bf.prankPet && bf.prankPet.icon) || AppState.petIcon) + '</span>');
  var vipD = (typeof getClientVipInfo === 'function') ? getClientVipInfo() : { active: false };
  var myNick = (p.inventory && p.inventory._nickname && (parseInt(p.inventory._nickExp, 10) || 0) > Date.now()) ? (' [' + p.inventory._nickname + ']') : '';
  var elixExp = (p.farmState && (parseInt(p.farmState.elixirUntil, 10) || 0) > Date.now()) ? parseInt(p.farmState.elixirUntil, 10) : 0;
  var fCd = typeof fmtCountdownFE_ === 'function' ? fmtCountdownFE_ : function () { return ''; };
  var bIc = function (nm) { return typeof s16ArtImg === 'function' ? s16ArtImg(nm, 'buff-ic-sm', nm, '') : ''; };
  var pTierIc = (bf.peaceShield && bf.peaceShield.tier === 'PEACE_14D') ? 'it_peace_14d' : ((bf.peaceShield && bf.peaceShield.tier === 'PEACE_7D') ? 'it_peace_7d' : ((bf.peaceShield && bf.peaceShield.tier === 'PEACE_1D') ? 'it_peace_1d' : 'it_peace_3d'));
  var elixTag = elixExp ? ('<span class="pill buff-chiu-chiu buff-pill-vltk" data-exp="' + elixExp + '" style="background:#15803d;color:#fef08a;">' + bIc('it_itm2') + '<span>TỤ KHÍ · <b class="s16-cd">' + fCd(elixExp) + '</b></span></span>') : '';
  var peaceTag = (bf.peaceShield && bf.peaceShield.hp > 0 && bf.peaceShield.expMs > Date.now()) ? ('<span class="pill buff-chiu-chiu buff-pill-vltk" data-exp="' + bf.peaceShield.expMs + '" style="background:#0369a1;color:#fff;">' + bIc(pTierIc) + '<span>BÌNH AN ' + bf.peaceShield.hp + '/' + bf.peaceShield.maxHp + ' · <b class="s16-cd">' + fCd(bf.peaceShield.expMs) + '</b></span></span>') : '';
  var hardTag = (bf.hardProtectUntil && bf.hardProtectUntil > Date.now()) ? ('<span class="pill buff-chiu-chiu buff-pill-vltk" data-exp="' + bf.hardProtectUntil + '" style="background:#b45309;color:#fef08a;">' + bIc('buff_hard_protect') + '<span>HỘ PHÁP 100% · <b class="s16-cd">' + fCd(bf.hardProtectUntil) + '</b></span></span>') : '';
  var ref7Tag = (bf.reflect7dUntil && bf.reflect7dUntil > Date.now()) ? ('<span class="pill buff-chiu-chiu buff-pill-vltk" data-exp="' + bf.reflect7dUntil + '" style="background:#6d28d9;color:#fef08a;">' + bIc('it_sp_reflect7d') + '<span>PHẢN CHẤN · <b class="s16-cd">' + fCd(bf.reflect7dUntil) + '</b></span></span>') : '';
  var petSub = (bf.prankPet && bf.prankPet.title) ? ('Đang bị hóa phép: ' + bf.prankPet.title) : ('Tùy tùng: ' + AppState.petName);

  var bbCnt = isPrev ? 0 : ((p.blackbook && p.blackbook.errors) ? p.blackbook.errors.length : 0);
  var baloCnt = isPrev ? 0 : countBaloItems(p.inventory);
  var memObj = p.memoryBox || { vocab: [], prep: [], wordform: [] };
  var memCnt = (memObj.vocab || []).length + (memObj.prep || []).length + (memObj.wordform || []).length;
  var unreadMail = isPrev ? 0 : (pv.inbox || []).filter(function (m) { return m.fromTeacher && m.state === 'UNREAD'; }).length;
  var hotPvp = isPrev ? 0 : ((pv.pendingDuels || []).length + (pv.activeRains || []).filter(function (r) { return !r.alreadyClaimed; }).length);
  var cSt = (!isPrev && typeof getChestStateFE_ === 'function') ? getChestStateFE_(pv) : { daily: 0, quest: 0, vip2Bag: 0, vip3Bag: 0, tycoon: 0 };
  var chestCnt = (cSt.daily || 0) + (cSt.quest || 0) + (cSt.vip2Bag || 0) + (cSt.vip3Bag || 0) + (cSt.tycoon || 0);
  var fsNow = (typeof getFlashSaleStateFE_ === 'function') ? getFlashSaleStateFE_() : { active: false };

  var thArr = (dc.tuHuyetByUnit && dc.tuHuyetByUnit.length) ? dc.tuHuyetByUnit : (dc.tuHuyet || []);
  var tkLine1 = isPrev ? '🚀 CHẾ ĐỘ KHỞI ĐỘNG APP MỚI — Học sinh vào Tàng Kinh Các học Flashcard, lưu ❤️ Hộp Ký Ức & tham quan giao diện mới trước ngày Khai Trương!' : (thArr.length ? thArr.join('   ❖   ') : '📚 TOP TỬ HUYỆT TOÀN LỚP: Chưa có từ sai nào — giữ vững phong độ 10 điểm nhé!');
  var allSh = (pv.tickerMsgs || []).slice(-10).reverse(), shRow1 = [], shRow2 = [];
  allSh.forEach(function (m, i) { (i % 2 === 0 ? shRow1 : shRow2).push('📣 ✨ [' + m.senderName + ']: ' + m.msg + ' ✨'); });
  var vipTickerHtml = isPrev ? '' : ((shRow1.length ? '<div class="ticker-vip-row"><div class="ticker-vip-inner">' + escapeHtml(shRow1.join('   ✦   ')) + '</div></div>' : '') +
    (shRow2.length ? '<div class="ticker-vip-row row-alt"><div class="ticker-vip-inner">' + escapeHtml(shRow2.join('   ✦   ')) + '</div></div>' : ''));

  var allStu = (AppState.students || []).filter(function (s) { return s.id !== 'T11' && s.status !== 'PAUSED'; }).slice().sort(function (a, b) { return b.gold - a.gold; });
  var top5 = allStu.length ? allStu.slice(0, 5) : (dc.topGold || []);
  var myRank = allStu.findIndex(function (s) { return s.id === AppState.studentId; }) + 1;
  var topHtml = isPrev ? '<div style="padding:16px;text-align:center;font-size:13.5px;font-weight:800;color:#9f1239;">🔒 Bảng Top Phú Hào sẽ mở công khai vào ngày Khai Trương chính thức!</div>' : (top5.map(function (s, idx) {
    var bg = idx === 0 ? '#facc15' : (s.id === AppState.studentId ? '#bae6fd' : '#fff');
    return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:2.5px solid #111;border-radius:9px;margin-bottom:7px;background:' + bg + ';color:#111;font-size:13px;font-weight:900;"><span>#' + (idx + 1) + ' ' + escapeHtml(s.name) + '</span><span style="color:#b91c1c;">' + fmtGold(s.gold) + '</span></div>';
  }).join('') || '<div style="font-size:12px;color:var(--muted);">Đang cập nhật Top Phú Hào...</div>');
  if (!isPrev && (myRank > 5 || myRank === 0)) {
    topHtml += '<div style="border-top:2px dashed #111;margin:8px 0;"></div><div style="display:flex;justify-content:space-between;padding:8px 10px;border:2.5px solid #2563eb;border-radius:9px;background:#dbeafe;color:#1e3a8a;font-size:12px;font-weight:900;"><span>' + (myRank ? ('Hạng ' + myRank + ': ') : '') + escapeHtml(AppState.studentName) + ' (BẠN)</span><span>' + fmtGold(p.gold) + '</span></div>';
  }
  var vst = calcBankVocabStats();

  var liveTodoRows = [], ln = AppState.loginNotice;
  if (!isPrev) {
    if ((pv.ghostCount || 0) > 0) liveTodoRows.push({ txt: (typeof s16ArtImg === 'function' ? s16ArtImg('ev_ghost', 'ev-mini-ic', 'Sổ Tay Thù Vặt', '👻') : '👻 ') + '<b>Sổ Tay Thù Vặt (' + pv.ghostCount + ' từ):</b> Tới hạn trả bài khảo bất ngờ!', btn: '<button class="btn btn-sm btn-red" data-act="openGhostQuest">TRẢ BÀI NGAY</button>' });
    if (ln && ((ln.att && (ln.att.awarded || ln.att.chestOnStudy)) || (ln.tax && (ln.tax.taxed || ln.tax.floorProtected || ln.tax.vaultFee > 0 || ln.tax.guardResting)))) {
      var nb = [];
      if (ln.att && ln.att.awarded) nb.push('🎉 Điểm danh: +' + fmtGold(ln.att.amount) + 'V');
      else if (ln.att && ln.att.chestOnStudy) nb.push('🟡 Điểm danh hôm nay: học >= 1 bài thật nhận +1 Rương Nhiệm Vụ!');
      if (ln.tax && ln.tax.amount > 0) nb.push('⚠️ Thuế Sổ Đen: -' + fmtGold(ln.tax.amount) + 'V');
      else if (ln.tax && ln.tax.floorProtected) nb.push('🛡️ Phanh sàn: ' + fmtGold(ln.tax.floorGold) + 'V');
      if (ln.tax && ln.tax.vaultFee > 0) nb.push('🛡️ Phí Bảo Hiểm Ngân Khố (>300kV): -' + fmtGold(ln.tax.vaultFee) + 'V (VIP giảm tới 65%)');
      if (ln.tax && ln.tax.guardResting) nb.push('⚔️ Linh Vệ Sĩ tạm nghỉ (chưa đủ lương tuần, 0 trừ âm ví)');
      liveTodoRows.push({ txt: nb.join(' · '), btn: '<button class="btn btn-sm" data-act="dismissLoginNotice">ẨN</button>' });
    }
    if (chestCnt > 0) liveTodoRows.push({ txt: '🎁 <b>Rương chờ mở trong Balo:</b> ' + (cSt.daily ? ('🟢 ' + cSt.daily + ' Chuyên Cần ') : '') + (cSt.quest ? ('🟡 ' + cSt.quest + ' Nhiệm Vụ ') : '') + (cSt.tycoon ? ('👑 ' + cSt.tycoon + ' Đại Gia ') : '') + ((cSt.vip2Bag || cSt.vip3Bag) ? ('💎 ' + ((cSt.vip2Bag || 0) + (cSt.vip3Bag || 0)) + ' Rương VIP') : ''), btn: '<button class="btn btn-sm btn-yellow" data-act="openBaloChests">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ic_balo', 'sub-ic-sm', 'Balo', '') + ' ' : '') + 'MỞ BALO</button>' });
    if (hotPvp > 0) liveTodoRows.push({ txt: '⚔️ <b>Võ Lâm tin nóng:</b> ' + (pv.pendingDuels || []).length + ' Chiến Thư · ' + (pv.activeRains || []).filter(function (r) { return !r.alreadyClaimed; }).length + ' Mưa Lì Xì', btn: '<button class="btn btn-sm btn-purple" data-act="openVoLamHub">MỞ NGAY</button>' });
    if (pv.amnesty && pv.amnesty.active) {
      var am = pv.amnesty.active, ready = am.fcDone && am.fixedNow >= am.fixedNeed;
      liveTodoRows.push({ txt: (typeof s16ArtImg === 'function' ? s16ArtImg('ev_amnesty', 'ev-mini-ic', 'Ân Xá', '🌱') : '🌱 ') + '<b>Ân Xá Hoàn Lương:</b> Flashcard (' + (am.fcDone ? 'Xong' : 'Chưa') + ') · Hình Bộ (' + am.fixedNow + '/' + am.fixedNeed + ')', btn: ready ? '<button class="btn btn-sm btn-green" data-act="claimAmnesty">NHẬN ÂN XÁ</button>' : '<button class="btn btn-sm btn-yellow" data-act="openBB">VÀO HÌNH BỘ</button>' });
    } else if (pv.amnesty && pv.amnesty.eligible) {
      liveTodoRows.push({ txt: (typeof s16ArtImg === 'function' ? s16ArtImg('ev_amnesty', 'ev-mini-ic', 'Hoàn Lương', '🌱') : '🌱 ') + '<b>Cơ hội Hoàn Lương:</b> Xóa nợ về 0V + tặng vốn!', btn: '<button class="btn btn-sm btn-red" data-act="startAmnesty">NHẬN NHIỆM VỤ</button>' });
    }
  }
  var hk2q = (!isPrev && p.inventory) ? p.inventory._hk2Quest : null;
  var hk2Box = '';
  if (hk2q && hk2q.active) {
    var g1 = getRuleNum('HK2_AMNESTY_STG1_GOLD', 1500), g2 = getRuleNum('HK2_AMNESTY_STG2_GOLD', 2500), g3 = getRuleNum('HK2_AMNESTY_STG3_GOLD', 2000), dCnt = Array.isArray(hk2q.days) ? hk2q.days.length : 0;
    hk2Box = '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;color:#166534;font-size:12px;"><b>🌱 CHUỖI HOÀN LƯƠNG U' + AppState.semesterStartUnit + '+ (+' + fmtGold(g1 + g2 + g3) + 'V):</b> C1 Flashcard (' + (hk2q.stg1 ? '✅' : 'Chưa') + ') · C2 Thi L1>=7đ (' + (hk2q.stg2 ? '✅' : 'Chưa') + ') · C3 ' + dCnt + '/3 ngày!</div>';
  }
  var doneMap = (dc.classSummary && dc.classSummary.attendanceDoneMap) || {};
  var missDl = (AppState.deadlines || []).filter(function (dl) {
    var up = 'Unit ' + dl.unit + (dl.part !== '0' ? (' - P' + dl.part) : '');
    var doneLocal = AppState.recentLogs.some(function (lg) { return lg.subj === dl.type && lg.unit === up && (lg.anXa || (lg.secStatus !== 'SURRENDER' && lg.secStatus !== 'ABORT')); });
    return !doneLocal && !doneMap[AppState.studentId + '|' + dl.type + '|' + up];
  });
  var noteBody = AppState.noteManual || 'BÍ KÍP V9.0 (10V = 1 VNĐ): Ôn Flashcard 3 ngày đầu Unit mới, Thi L1 đúng câu nào +700V câu đó, >= 9.5đ tự bật Kim Thân Học Bá 24h (0V), đạt 10/10 thưởng +2.000V + 1 Rương, nộp sớm >= 24h đạt >= 8.0đ nhận Early Bird +3.000V!';
  var vipFrameCls = vipD.active && vipD.tier >= 2 ? (' vip-frame-' + vipD.tier) : '';
  var vipCrestHtml = vipD.active ? ('<span class="vip-crest vip-crest-' + vipD.tier + ' buff-pill-vltk">' + bIc('it_vip' + vipD.tier) + '<span>' + escapeHtml(vipD.label.replace(/^[^\w\u00C0-\u1EF9]+\s*/, '')) + ' (-' + vipD.discPct + '%)</span></span>') : '';
  var buffsHtml = vipCrestHtml ? ('<div class="buff-ribbon">' + vipCrestHtml + '</div>') : '';
  var topHudBar = (typeof renderTopUnifiedStatusBarHtml_ === 'function') ? renderTopUnifiedStatusBarHtml_(p, pv, bf, vipD, isPrev) : '';

  var dockIc = function (nm, fb) { return typeof s16ArtImg === 'function' ? s16ArtImg(nm, 'dock-art-img', nm, fb) : fb; };
  var cpL = typeof renderTallCoupletCol_ === 'function' ? renderTallCoupletCol_('left') : '';
  var cpR = typeof renderTallCoupletCol_ === 'function' ? renderTallCoupletCol_('right') : '';
  var t1Html = typeof renderTier1AssetsAndTodoHtml_ === 'function' ? renderTier1AssetsAndTodoHtml_(p, pv, isPrev, missDl, liveTodoRows) : '';
  var qtHtml = typeof renderQuanTinhCapBaoHtml_ === 'function' ? renderQuanTinhCapBaoHtml_(missDl, isPrev) : '';
  var t2Html = typeof renderTier2StudyStationHtml_ === 'function' ? renderTier2StudyStationHtml_(isPrev) : '';
  var t3Html = typeof renderTier3EightTilesHtml_ === 'function' ? renderTier3EightTilesHtml_(bbCnt, hotPvp, chestCnt, memCnt, isPrev, !!fsNow.active) : '';
  var t4aHtml = typeof renderTier4EventCardHtml_ === 'function' ? renderTier4EventCardHtml_(isPrev) : '';
  var t4bHtml = typeof renderTier4RoyalBoardHtml_ === 'function' ? renderTier4RoyalBoardHtml_(isPrev, topHtml, vst) : '';
  var t5Html = (isPrev && typeof renderPreviewEducateCardHtml === 'function')
    ? renderPreviewEducateCardHtml()
    : ('<details class="neo-card" style="background:#eff6ff;border-color:#2563eb;padding:11px 13px;"><summary style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:900;font-size:13.5px;color:#1d4ed8;"><span style="display:inline-flex;align-items:center;gap:6px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ic_note_mentor', 'ev-mini-ic', 'Ghi Chú Thái Phó', '📜') : '📜') + 'GHI CHÚ TỪ THÁI PHÓ</span><span class="pill" style="background:#2563eb;color:#fff;">▼ BẤM XEM</span></summary><div style="margin-top:8px;padding-top:8px;border-top:2px dashed #60a5fa;font-size:13px;font-weight:700;white-space:pre-wrap;line-height:1.55;">' + escapeHtml(noteBody) + '</div></details>');
  var testBanner = (!isPrev && typeof renderPreviewHeroHtml === 'function') ? renderPreviewHeroHtml() : '';

  root.innerHTML = buildImpersonateBarHtml() + '<div class="pc-dash-stage">' + cpL + '<div class="pc-center-col"><div class="royal-frame' + vipFrameCls + '">' +
      '<div class="ticker-bar"><div class="ticker-inner">' + escapeHtml(tkLine1) + '</div></div>' + vipTickerHtml +
      '<div class="royal-header dash-header">' +
        '<div class="dash-brand-col">' + avHtml + '<div style="min-width:0;flex:1;"><div style="font-size:15.5px;font-weight:900;line-height:1.15;display:flex;align-items:center;gap:5px;flex-wrap:wrap;"><span>TRẢ BÀI CHỮA LÀNH</span><span style="font-size:9.5px;font-weight:900;background:#111;color:#facc15;padding:2px 6px;border-radius:5px;">' + escapeHtml(S16_CONFIG.CLIENT_VERSION) + '</span></div><div style="font-size:12px;font-weight:800;color:#b91c1c;margin-top:2px;">' + escapeHtml(AppState.studentName + myNick) + ' (' + escapeHtml(AppState.studentId) + ') — ' + escapeHtml(petSub) + '</div>' + buffsHtml + '</div></div>' +
        '<div class="dash-action-dock">' +
          '<button class="btn btn-sm dock-btn" style="background:#dcfce7;color:#14532d;" data-act="goParent" title="Cổng Phụ Huynh — Học Bạ & Sổ Viết Phạt">' + dockIc('ic_ph', '🎓') + '<span class="dock-lbl">PH</span></button>' +
          '<button id="s16TopBaloBtn" class="btn btn-sm dock-btn' + ((typeof BaloVltkState !== 'undefined' && BaloVltkState.justBoughtId) ? ' balo-pulse' : '') + '" style="background:#f3e8ff;color:#581c87;" data-act="openBalo" title="Balo Hành Trang: ' + baloCnt + ' Pháp Bảo · ' + chestCnt + ' Rương">' + dockIc('ic_balo', '🎒') + '<span class="dock-lbl">BALO</span>' + (baloCnt ? '<span class="dock-badge">' + baloCnt + '</span>' : '') + (chestCnt ? '<span class="dock-chest-dot">' + chestCnt + '</span>' : '') + '</button>' +
          '<button class="btn btn-sm dock-btn" style="background:#ffe4e6;color:#9f1239;" data-act="openMail" title="Hòm Thư Bí Mật">' + dockIc('ic_mail', '✉️') + '<span class="dock-lbl">THƯ</span>' + (unreadMail ? '<span class="dock-badge">' + unreadMail + '</span>' : '') + '</button>' +
          '<button class="btn btn-sm dock-btn" style="background:#ffedd5;color:#9a3412;" data-act="openBugReport" title="Báo Lỗi 1 Chạm">' + dockIc('ic_bug', '🐞') + '<span class="dock-lbl">LỖI</span></button>' +
          '<button class="btn btn-sm dock-btn" style="background:' + (AppState.liteMode ? '#bbf7d0;color:#14532d;' : '#e0f2fe;color:#0c4a6e;') + '" data-act="toggleLite" title="' + (AppState.liteMode ? 'Máy Yếu: ĐANG BẬT' : 'Bật Chế Độ Máy Yếu') + '">' + dockIc('ic_lite', '⚡') + '<span class="dock-lbl">' + (AppState.liteMode ? 'NHẸ' : 'LITE') + '</span></button>' +
          '<button class="btn btn-sm dock-btn" style="background:#fef9c3;color:#111;" data-act="logout" title="Đăng Xuất">' + dockIc('ic_exit', '🚪') + '<span class="dock-lbl">THOÁT</span></button>' +
        '</div></div>' +
      topHudBar +
      (typeof renderTetCoupletMobHtml === 'function' ? renderTetCoupletMobHtml() : '') +
      '<div class="royal-body">' + testBanner + (typeof renderMatBaoBannerHtml_ === 'function' ? renderMatBaoBannerHtml_(pv, isPrev) : '') + t1Html + qtHtml + hk2Box + t2Html + t3Html + t4aHtml + t4bHtml + t5Html + '<div class="charter-foot-link"><button class="btn btn-sm" style="background:#f0fdf4;color:#14532d;border-color:#16a34a;" data-act="openCharter">🛡️ Hiến Chương Nhân Văn — 10 Cam Kết Bảo Vệ &amp; Công Bằng Học Sinh</button></div></div>' +
    '</div></div>' + cpR + '</div>' +
    '<button id="s16FloatTopBtn" class="float-top-btn" data-act="scrollTop" title="Lên đầu trang">▲</button>';

  if (typeof startDashBuffClock_ === 'function') startDashBuffClock_();
  if (AppState.playGoldFx && !isPrev) {
    AppState.playGoldFx = false;
    setTimeout(function () { animateGoldRoll('s16GoldMain', p.gold, true); }, 60);
  }
  if ((pv.ghostCount || 0) > 0 && !AppState._ghostPrompted && typeof openGhostQuestModal === 'function') { AppState._ghostPrompted = true; setTimeout(openGhostQuestModal, 650); }
  if (pv.unreadAlerts && pv.unreadAlerts.length && typeof queueOrShowPvpAlerts === 'function') {
    queueOrShowPvpAlerts(pv.unreadAlerts); pv.unreadAlerts = [];
  }
}
function showSkullKickOverlay(sid) {
  var exK = AppState.exam;
  if (AppState.screen === 'exam' && exK && !exK.finished && !exK.isSpy && !exK.isReviewOnly) {
    exK.finished = true;
    var durK = Math.max(1, Math.round((Date.now() - exK.startMs) / 1000));
    var pK = (exK.mode === 'revenge') ? { mode: 'studyAction', action: 'submitRevenge', studentId: sid, txId: 'REV_' + sid + '_' + exK.startMs, fixedKeys: [], wrongKeys: [], durationSec: durK, kicked2Dev: true }
      : { mode: 'studyAction', action: 'submitTest', studentId: sid, txId: 'TST_' + sid + '_' + exK.startMs, subject: exK.subj, unitPart: exK.unitPart, isOfficial: exK.isOfficial, totalCount: exK.qs.length, correctCount: 0, maxCombo: 0, tabWarnings: 3, kicked2Dev: true, durationSec: durK, errorEntries: [] };
    ApiClient.post(pK, 12000).catch(function () {});
  }
  if (typeof clearExamTimer === 'function') clearExamTimer();
  if (typeof closeVK === 'function') closeVK();
  AppUI.closeModal();
  if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('SECURITY', 'KICKED 2 DEVICES: ' + sid);
  var old = document.getElementById('s16SkullKick'); if (old) old.remove();
  var ov = document.createElement('div');
  ov.id = 's16SkullKick';
  ov.style.cssText = 'position:fixed;inset:0;background:#000;color:#fff;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;';
  var sec = 4;
  ov.innerHTML =
    '<div style="margin-bottom:12px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('it_sp_spy_check', 'res-hero-img', 'Cẩm Y Vệ', '☠️') : '<div style="font-size:88px;">☠️</div>') + '</div>' +
    '<div style="background:#dc2626;color:#fef08a;border:3px solid #fef08a;border-radius:10px;padding:6px 16px;font-size:16px;font-weight:900;letter-spacing:0.6px;margin-bottom:12px;">CẢNH BÁO AN NINH — 2 THIẾT BỊ CÙNG LÚC!</div>' +
    '<div style="max-width:460px;font-size:15px;font-weight:800;line-height:1.5;color:#f8fafc;margin-bottom:14px;">Tài khoản <b style="color:#facc15;">' + escapeHtml(sid || '') + '</b> vừa được đăng nhập trên một thiết bị khác!<br>Hệ thống tự động đá văng phiên này về màn hình Đăng Nhập để bảo vệ công bằng.</div>' +
    '<div id="s16SkullSec" style="font-size:13px;font-weight:900;color:#f87171;margin-bottom:18px;">Tự động quay về Đăng Nhập sau ' + sec + ' giây...</div>' +
    '<button id="s16SkullBtn" class="btn btn-red" style="padding:12px 24px;font-size:14px;border-color:#fff;">VỀ MÀN HÌNH ĐĂNG NHẬP NGAY</button>';
  document.body.appendChild(ov);
  var done = false;
  var finishKick = function () {
    if (done) return; done = true; clearInterval(tid);
    if (ov.parentNode) ov.remove();
    AppState.studentId = ''; AppState.studentName = ''; AppState.profile = null; AppState.exam = null; AppState.pvpState = null;
    AppState.screen = 'login'; renderCurrentScreen();
  };
  var btnK = document.getElementById('s16SkullBtn'); if (btnK) btnK.onclick = finishKick;
  var tid = setInterval(function () {
    sec--;
    var elS = document.getElementById('s16SkullSec');
    if (sec <= 0) finishKick();
    else if (elS) elS.textContent = 'Tự động quay về Đăng Nhập sau ' + sec + ' giây...';
  }, 1000);
}
var BALO_ITEM_KEYS_S16 = ['COMBO_TEN', 'COMBO_REV', 'COMBO_PVP', 'ITM1', 'ITM2', 'ITM3', 'ITM4', 'ITM5', 'LOUPE', 'STREAK', 'SP_DAIXA', 'SP_KIM1', 'SP_KIM2', 'SP_KIM3', 'SP_MOC1', 'SP_MOC2', 'SP_MOC3', 'SP_THUY1', 'SP_THUY2', 'SP_THUY3', 'SP_HOA1', 'SP_HOA2', 'SP_HOA3', 'SP_THO1', 'SP_THO2', 'SP_THO3', 'PEACE_1D', 'PEACE_3D', 'PEACE_7D', 'PEACE_14D', 'SP_REFLECT7D', 'SP_BREAK', 'SP_SPY_CHECK'];
function countBaloItems(inv) {
  var tot = 0, o = inv || {};
  BALO_ITEM_KEYS_S16.forEach(function (k) { tot += Math.max(0, parseInt(o[k], 10) || 0); });
  return tot;
}
function svgIcon_(name) {
  var base = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">';
  if (name === 'parent') return base + '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
  if (name === 'balo') return base + '<path d="M5 10a7 7 0 0 1 14 0v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9Z"/><path d="M9 6V4a3 3 0 0 1 6 0v2"/><rect x="8" y="13" width="8" height="4" rx="1"/></svg>';
  if (name === 'mail') return base + '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  if (name === 'bug') return base + '<rect x="8" y="6" width="8" height="13" rx="4"/><path d="M9 6V4m6 2V4M3 10h5m8 0h5M3 15h5m8 0h5M5 19l3-2m11 2-3-2"/></svg>';
  if (name === 'bolt') return base + '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
  if (name === 'leaf') return base + '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>';
  return base + '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
}
