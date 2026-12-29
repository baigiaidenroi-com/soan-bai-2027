// =========================================================================
// FILE: js_pvp_boss_tet.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261223-S16-V10.0-P3)
// MO TA: Giao dien & Xu ly Phase 3:
//        1. Boss The Gioi Tu Bao Bon (Dot Kich 2 Cap + Chong Roi Tab + Bi Mat 20% + So Quy Live).
//        2. Cong-Thu PvP (Binh An 3 Goi HP, Pha Giap Hoa Tien, Phan Chan 7 Ngay, Mat Tham 2 Chieu).
//        3. Su Kien Don Tet (Hai Loc Dau Xuan + 3 Qua Tet Limited).
//        4. Popup Cap Bao SOS (Ec Ec Ec Web Audio 0 KB) + Che Do Yen Tinh Tuyet Doi Khi Thi.
// =========================================================================

var _bossRaidState = null, _bossRaidTid = null, _tetLocId = '';

function playSosAlertTone_() {
  if (S16Local.getItem('s16_mute_sos') === '1' || AppState.liteMode) return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var ctx = new AC(), t = ctx.currentTime;
    [0, 0.22, 0.44].forEach(function (off) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(880, t + off);
      o.frequency.linearRampToValueAtTime(520, t + off + 0.16);
      g.gain.setValueAtTime(0.14, t + off); g.gain.exponentialRampToValueAtTime(0.001, t + off + 0.18);
      o.connect(g); g.connect(ctx.destination); o.start(t + off); o.stop(t + off + 0.19);
    });
  } catch (e) {}
}

var _seenSosIds = {};
function isSosLiveMuted_() { return S16Local.getItem('s16_mute_sos') === '1'; }

function queueOrShowPvpAlerts(alerts) {
  if (!Array.isArray(alerts) || !alerts.length) return;
  if (AppState.pvpState && Array.isArray(AppState.pvpState.unreadAlerts)) AppState.pvpState.unreadAlerts = [];
  if (isSosLiveMuted_()) {
    ApiClient.post({ mode: 'bossTetAction', action: 'markAlertsRead', studentId: AppState.studentId }).catch(function () {});
    return;
  }
  AppState.pendingAlerts = AppState.pendingAlerts || [];
  var hasNewSos = false;
  alerts.forEach(function (a) {
    if (!a || !a.eventId || _seenSosIds[a.eventId]) return;
    _seenSosIds[a.eventId] = true;
    AppState.pendingAlerts.unshift(a);
    if (a.kind === 'SOS') hasNewSos = true;
  });
  AppState.pendingAlerts = AppState.pendingAlerts.slice(0, 4);
  if (hasNewSos && !isBusyInStudyScreen()) playSosAlertTone_();
  if (!isBusyInStudyScreen() && AppState.screen === 'dashboard') renderCurrentScreen();
}

function clearBossRaidTimer_() { if (_bossRaidTid) { clearInterval(_bossRaidTid); _bossRaidTid = null; } }

async function launchBossRaid_(tier) {
  if (typeof openBossBuyModal_ === 'function') { openBossBuyModal_(tier); return; }
  await execStartBossRaidNow_(tier);
}
async function execStartBossRaidNow_(tier) {
  var r = await ApiClient.post({ mode: 'bossTetAction', action: 'startBossRaid', studentId: AppState.studentId, tier: tier });
  if (!r || r.status !== 'ok') { AppUI.toast((r && r.message) || 'Không thể bắt đầu Đột Kích!'); return; }
  syncGoldAndInvFromRes(r);
  _bossRaidState = { raidId: r.raidId, words: r.words || [], timeLeft: r.timeSec || 25, aborted: false, submitted: false };
  renderBossRaidModal_();
  clearBossRaidTimer_();
  _bossRaidTid = setInterval(function () {
    if (!_bossRaidState || _bossRaidState.submitted) { clearBossRaidTimer_(); return; }
    _bossRaidState.timeLeft--;
    var tE = document.getElementById('s16RaidTimer');
    if (tE) { tE.textContent = _bossRaidState.timeLeft + 's'; tE.classList.toggle('urgent', _bossRaidState.timeLeft <= 6); }
    if (_bossRaidState.timeLeft <= 0) { clearBossRaidTimer_(); submitBossRaidNow_(true); }
  }, 1000);
}

function renderBossRaidModal_() {
  var st = _bossRaidState; if (!st) return;
  var rows = st.words.map(function (w, i) {
    return '<div style="margin-bottom:9px;"><label style="font-size:13px;font-weight:900;color:#1e3a8a;display:block;margin-bottom:3px;">Từ ' + (i + 1) + ': ' + escapeHtml(w.vn) + (w.meaning ? (' <small style="color:#64748b;">[' + escapeHtml(w.meaning) + ']</small>') : '') + '</label>' +
      '<input class="inp s16-raid-inp" autocomplete="off" placeholder="Gõ đáp án Tiếng Anh..."></div>';
  }).join('');
  var body = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b style="color:#b91c1c;font-size:12px;">🚨 CẤM RỜI MÀN HÌNH — GIẢI ĐÚNG 100% ĐỂ PHÁ KHÓA!</b><span id="s16RaidTimer" class="timer-pill">' + st.timeLeft + 's</span></div>' + rows;
  AppUI.openModal('⚡ ĐỘT KÍCH BOSS TỤ BẢO BỒN', body, '#dc2626', '#fef08a', '<button class="btn btn-green" style="width:100%;" data-act="submitBossRaid">PHÁ KHÓA NGÂN KHỐ NGAY!</button>');
  var first = document.querySelector('.s16-raid-inp'); if (first) first.focus();
}

async function submitBossRaidNow_(aborted) {
  var st = _bossRaidState; if (!st || st.submitted) return;
  st.submitted = true; clearBossRaidTimer_();
  var inps = Array.prototype.slice.call(document.querySelectorAll('.s16-raid-inp'));
  var ans = inps.map(function (i) { return String(i.value || '').trim(); });
  _bossRaidState = null;
  AppUI.openModal('ĐANG ĐỐI ĐẦU CẨM Y VỆ...', '<div style="text-align:center;padding:24px;font-weight:900;color:#b45309;">Đang kiểm tra đáp án &amp; bẻ khóa Tụ Bảo Bồn...</div>', '#0f172a', '#facc15', '');
  var r = await ApiClient.post({ mode: 'bossTetAction', action: 'submitBossRaid', studentId: AppState.studentId, raidId: st.raidId, answers: ans, aborted: !!aborted });
  if (!r || r.status !== 'ok') { AppUI.closeModal(); AppUI.toast((r && r.message) || 'Lỗi Đột Kích!'); return; }
  syncGoldAndInvFromRes(r);
  if (AppState.pvpState) { AppState.pvpState.treasury = AppState.pvpState.treasury || {}; if (r.poolAfter !== undefined) AppState.pvpState.treasury.pool = r.poolAfter; if (r.hpAfter !== undefined) { AppState.pvpState.treasury.hp = r.hpAfter; if (AppState.pvpState.treasury.worldBoss) { AppState.pvpState.treasury.worldBoss.hp = r.hpAfter; if (r.cycle) AppState.pvpState.treasury.worldBoss.cycle = r.cycle; } } }
  refreshPvpFromServer(true).then(function () { renderCurrentScreen(); });
  var foot = (r.canHush && r.raidId)
    ? '<button class="btn btn-sm btn-yellow" data-act="hushRaid" data-rid="' + escapeHtml(r.raidId) + '" data-cost="' + (r.hushCost || 600) + '">🤫 TRẢ ' + fmtGold(r.hushCost || 600) + 'V BỊT MIỆNG (ẨN TÊN)</button><button class="btn btn-sm btn-dark" data-act="closeModal">CHẤP NHẬN LÊN BÁO</button>'
    : '<button class="btn btn-sm btn-green" data-act="closeModal">VỀ SẢNH XEM TỤ BẢO BỒN</button>';
  var html = '<div class="neo-card" style="background:' + (r.won || r.hitBoss ? '#dcfce7;border-color:#16a34a;color:#166534;' : '#f8fafc;border-color:#475569;color:#1e293b;') + 'font-size:13.5px;font-weight:900;white-space:pre-line;">' + escapeHtml(r.message) + '</div>' +
    '<div style="font-size:12px;font-weight:800;">🏺 Tụ Bảo Bồn: <b style="color:#dc2626;">' + fmtGold(r.poolAfter || 0) + 'V</b> · 🐉 Máu Boss #' + (r.cycle || 1) + ': <b>' + fmtGold(r.hpAfter !== undefined ? r.hpAfter : 0) + '/' + fmtGold(r.maxHp || 20000) + ' HP</b></div>';
  AppUI.openModal(r.won ? '💥 BOSS TỤ BẢO BỒN ĐÃ NỔ TUNG!' : (r.hitBoss ? '⚔️ CHÉM TRÚNG BOSS TỤ BẢO BỒN!' : '🕊️ KẾT QUẢ ĐỘT KÍCH (ẨN DANH)'), html, r.won || r.hitBoss ? '#16a34a' : '#334155', '#fff', foot);
  renderCurrentScreen();
}

document.addEventListener('visibilitychange', function () {
  if (document.hidden && _bossRaidState && !_bossRaidState.submitted) {
    submitBossRaidNow_(true);
  }
});

async function openPublicTreasuryModalLive() {
  AppUI.openModal('📜 SỔ KÊ KHAI LỘC KHỐ TỤ BẢO BỒN', '<div style="text-align:center;padding:22px;font-weight:800;">Đang tải 20 giao dịch mới nhất từ máy chủ...</div>', '#b45309', '#fff', '');
  var r = await ApiClient.get('bossTetAction', { action: 'getTreasuryLogs' }, 20000);
  if (!r || r.status !== 'ok') { AppUI.toast('Không tải được Sổ Quỹ!'); return; }
  var st = r.treasury || { pool: 0, hp: 5, maxHp: 5 };
  var rows = (r.logs || []).map(function (lg) {
    var pos = lg.delta >= 0;
    return '<tr><td style="font-size:11px;">' + escapeHtml(lg.time.substring(0, 16)) + '</td><td style="text-align:left;"><b>' + escapeHtml(lg.actor) + '</b></td><td style="text-align:left;font-size:11px;">' + escapeHtml(lg.reason) + '</td><td style="font-weight:900;color:' + (pos ? '#16a34a' : '#dc2626') + ';">' + (pos ? '+' : '') + fmtGold(lg.delta) + 'V</td><td><b>' + fmtGold(lg.balAfter) + 'V</b></td></tr>';
  }).join('') || '<tr><td colspan="5" style="padding:12px;color:var(--muted);">Chưa có biến động quỹ nào.</td></tr>';
  var html = '<div class="neo-card" style="background:#fffbeb;border-color:#d97706;font-size:13px;font-weight:800;">Tụ Bảo Bồn hiện tại: <b style="color:#dc2626;font-size:18px;">' + fmtGold(st.pool) + ' VÀNG</b> | Lớp Khóa: <b>' + st.hp + '/' + st.maxHp + '</b>' + (st.weakened ? ' <span class="pill" style="background:#dc2626;color:#fff;">CỔNG SUY YẾU (2X)</span>' : '') + '</div>' +
    '<div class="tbl-wrap" style="max-height:320px;overflow-y:auto;"><table class="s16-tbl"><thead><tr><th>Lúc</th><th>Người Góp / Rút</th><th>Lý Do Công Khai</th><th>Biến Động</th><th>Số Dư Hũ</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  AppUI.openModal('📜 SỔ KÊ KHAI LỘC KHỐ TỤ BẢO BỒN (KHỚP 100% LEDGER)', html, '#b45309', '#fff', '');
}

function renderSpyCheckReportModal_(r) {
  var wCost = r.wipeCost || getRuleNum('SP_WIPE_TRACE_COST', 4000);
  var rows = (r.report || []).map(function (it) {
    var stPill = it.revealed ? '<span class="pill" style="background:#dc2626;color:#fff;">⚠️ ĐÃ BỊ LẬT MẶT!</span>'
      : (it.wiped ? '<span class="pill" style="background:#64748b;color:#fff;">ĐÃ XÓA DẤU VẾT</span>' : '<span class="pill" style="background:#dcfce7;color:#166534;">VẪN AN TOÀN</span>');
    var actB = (!it.revealed && !it.wiped) ? ('<button class="btn btn-sm btn-red" data-act="wipeTrace" data-ev="' + escapeHtml(it.eventId) + '">XÓA DẤU 24H (' + fmtGold(wCost) + 'V)</button>') : (it.revealed ? '<button class="btn btn-sm btn-blue" data-act="openMarketTab" data-tab="spells">MUA BÌNH AN NGAY!</button>' : '');
    return '<div class="neo-card" style="padding:9px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><div><b>Nạn nhân: ' + escapeHtml(it.targetName) + '</b><div style="font-size:11px;color:var(--muted);">' + escapeHtml(it.time) + ' • ' + stPill + '</div></div>' + actB + '</div>';
  }).join('');
  AppUI.openModal('🕵️ BÁO CÁO MẬT THÁM NGẦM', rows || '<div style="padding:14px;">Chưa có mật án nào.</div>', '#0f172a', '#facc15', '');
}
async function openSpyCheckModal_() {
  var cost = getRuleNum('SP_SPY_CHECK_COST', 1600);
  if (!(await AppUI.confirm('MẬT THÁM NGẦM', 'Chi ' + fmtGold(cost) + ' Vàng để kiểm tra xem các nạn nhân 72h qua đã dùng Thủy Kính lật mặt bạn hay chưa?', 'THUÊ MẬT THÁM', 'THÔI'))) return;
  var r = await ApiClient.post({ mode: 'bossTetAction', action: 'spyCheck', studentId: AppState.studentId });
  if (!r || r.status !== 'ok') { AppUI.toast((r && r.message) || 'Không thể kiểm tra!'); return; }
  syncGoldAndInvFromRes(r); renderSpyCheckReportModal_(r); renderCurrentScreen();
}
function renderArmorBreakList_(qRaw) {
  var box = document.getElementById('s16AbListBox'); if (!box) return;
  var q = stripVN(qRaw).trim(), list = ((AppState.pvpState && AppState.pvpState.targets) || []).filter(function (t) { return !q || stripVN(t.name).indexOf(q) > -1; });
  var protMin = fmtGold(getRuleNum('PVP_PROTECT_MIN_GOLD', 30000));
  list.sort(function (a, b) { return (a.protectedGold ? 1 : 0) - (b.protectedGold ? 1 : 0); });
  box.innerHTML = list.map(function (t) {
    var note = t.protectedGold ? ('🛡️ Ví Bảo Hộ (< ' + protMin + 'V — Miễn bị Phá Giáp)') : t.note;
    return '<div style="border:2px solid #111;border-radius:8px;padding:8px 10px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;' + (t.protectedGold ? 'opacity:0.55;background:#f8fafc;' : 'background:#fff;') + '"><div><b>' + escapeHtml(t.name) + '</b><div style="font-size:11px;color:var(--muted);font-weight:800;">' + escapeHtml(note) + '</div></div>' +
      '<button class="btn btn-sm ' + (t.protectedGold ? 'btn-disabled' : 'btn-red') + '" ' + (t.protectedGold ? 'disabled' : 'data-act="execArmorBreak" data-id="' + escapeHtml(t.id) + '"') + '>PHÓNG!</button></div>';
  }).join('') || '<div style="padding:14px;text-align:center;">Không tìm thấy bạn phù hợp!</div>';
}
function openArmorBreakPicker_() {
  var html = '<div style="font-size:12px;font-weight:800;margin-bottom:8px;">Xuyên thẳng 60% Bùa Bình An &amp; bào mòn ngay -2 Lớp Giáp!' + (AppState.usingFromBalo ? ' <span class="pill" style="background:#dcfce7;color:#166534;">🎒 Dùng từ Balo (0V)</span>' : '') + '</div>' +
    '<input id="s16AbSearch" class="inp" style="margin-bottom:10px;font-size:13px;" placeholder="Gõ tên bạn (không dấu cũng được) để tìm nhanh..."><div id="s16AbListBox"></div>';
  AppUI.openModal('🚀 CHỌN BẠN: PHÁ GIÁP HỎA TIỄN', html, '#dc2626', '#fef08a', '');
  renderArmorBreakList_('');
  var inp = document.getElementById('s16AbSearch'); if (inp) inp.oninput = function () { renderArmorBreakList_(inp.value); };
}

function openTetItemModal_(itemId) {
  if (itemId === 'TET_FW') {
    AppUI.openModal('🧨 PHÁO HOA KHAI XUÂN (24H)', '<textarea id="s16TetMsg" maxlength="80" class="inp" style="height:84px;" placeholder="Nhập lời chúc Tết gửi toàn khối <= 80 ký tự..."></textarea>', '#b91c1c', '#fef08a', '<button class="btn btn-yellow" style="width:100%;" data-act="submitTetItem" data-id="TET_FW">BẮN PHÁO HOA (' + fmtGold(getRuleNum('TET_FIREWORK_COST', 4000)) + 'V)</button>');
  } else if (itemId === 'TET_LX') {
    var stus = (AppState.students || []).filter(function (s) { return s.id !== 'T11' && s.id !== AppState.studentId && s.status !== 'PAUSED'; });
    var opts = stus.map(function (s) { return '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.name) + '</option>'; }).join('');
    var body = '<select id="s16TetTarget" class="inp" style="margin-bottom:8px;">' + opts + '</select>' +
      '<input id="s16TetMsg" class="inp" maxlength="80" style="margin-bottom:8px;" placeholder="Lời chúc Tết gửi bạn...">' +
      '<label style="display:flex;gap:8px;align-items:center;font-size:12px;font-weight:800;"><input type="checkbox" id="s16TetAnon"> Gửi dưới tên Người Bí Ẩn</label>';
    AppUI.openModal('🧧 GỬI BAO LÌ XÌ TẾT CHO BẠN', body, '#dc2626', '#fef08a', '<button class="btn btn-yellow" style="width:100%;" data-act="submitTetItem" data-id="TET_LX">GỬI LÌ XÌ (' + fmtGold(getRuleNum('TET_LIXI_COST', 3000)) + 'V)</button>');
  }
}

async function handleBossTetClick(act, el) {
  var BT_WRITES = { startBossRaid: 1, submitBossRaid: 1, hushRaid: 1, buyPeace: 1, buyReflect7d: 1, openArmorBreak: 1, execArmorBreak: 1, openSpyCheck: 1, wipeTrace: 1, startTetHaiLoc: 1, submitTetHaiLoc: 1, buyTetItem: 1, submitTetItem: 1 };
  if (AppState.impersonating && AppState.impReadOnly && BT_WRITES[act]) { AppUI.toast('Đang khóa CHỈ ĐỌC! Bấm nút [CHỈ ĐỌC] trên thanh vàng để mở Test.'); return true; }

  if (act === 'toggleSosMute') {
    var cur = S16Local.getItem('s16_mute_sos') === '1';
    S16Local.setItem('s16_mute_sos', cur ? '0' : '1');
    if (!cur) { AppState.pendingAlerts = []; ApiClient.post({ mode: 'bossTetAction', action: 'markAlertsRead', studentId: AppState.studentId }).catch(function () {}); }
    AppUI.toast(cur ? '🔔 Đã BẬT Cảnh báo tấn công SOS trực tiếp!' : '🔕 Đã TẮT Cảnh báo SOS trực tiếp (sẽ không nhận tin tấn công Live nữa).');
    if (AppState.screen === 'dashboard') renderCurrentScreen();
    return true;
  }
  if (act === 'dismissHomeSos') {
    AppState.pendingAlerts = [];
    if (AppState.pvpState) AppState.pvpState.unreadAlerts = [];
    ApiClient.post({ mode: 'bossTetAction', action: 'markAlertsRead', studentId: AppState.studentId }).catch(function () {});
    renderCurrentScreen(); return true;
  }
  if (act === 'openTreasuryLog') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Tụ Bảo Bồn & Sổ Kê Khai Lộc Khố'); return true; } openPublicTreasuryModalLive(); return true; }
  if (act === 'startBossRaid') { launchBossRaid_(el.getAttribute('data-tier') || 'STD'); return true; }
  if (act === 'submitBossRaid') { submitBossRaidNow_(false); return true; }
  if (act === 'hushRaid') {
    var rH = await ApiClient.post({ mode: 'bossTetAction', action: 'hushRaid', studentId: AppState.studentId, raidId: el.getAttribute('data-rid') });
    if (rH && rH.status === 'ok') { syncGoldAndInvFromRes(rH); AppUI.closeModal(); AppUI.toast(rH.message); await refreshPvpFromServer(true); renderCurrentScreen(); }
    else AppUI.toast((rH && rH.message) || 'Không đủ Vàng!');
    return true;
  }
  if (act === 'buyPeace') {
    var pt = el.getAttribute('data-tier'), invP = (AppState.profile && AppState.profile.inventory) || {}, hasCpnS = Array.isArray(invP._coupons) && invP._coupons.some(function (c) { return c && c.expMs > Date.now() && (c.scope === 'SHIELD' || c.scope === 'ANY'); });
    var rP = await ApiClient.post({ mode: 'bossTetAction', action: 'buyPeace', studentId: AppState.studentId, tierId: pt, useCoupon: hasCpnS });
    if (rP && rP.status === 'ok') { syncGoldAndInvFromRes(rP); renderCurrentScreen(); await AppUI.alert('BÙA BÌNH AN HỘ MỆNH', rP.message); refreshPvpFromServer(true).then(function () { if (AppState.inMarketModal) renderMarketBody(); renderCurrentScreen(); }); }
    else AppUI.toast((rP && rP.message) || 'Không mua được!');
    return true;
  }
  if (act === 'buyReflect7d') {
    if (!(await AppUI.confirm('⚡ GÓI PHẢN ĐÒN 7N (4 LẦN · VIP 2+)', 'Kích hoạt 4 lần Phản Đòn bí mật suốt 7 ngày với giá ' + fmtGold(getRuleNum('SP_REFLECT7D_COST', 16000)) + 'V?'))) return true;
    var rR = await ApiClient.post({ mode: 'bossTetAction', action: 'buyReflect7d', studentId: AppState.studentId });
    if (rR && rR.status === 'ok') { syncGoldAndInvFromRes(rR); renderCurrentScreen(); await AppUI.alert('PHẢN CHẤN 7 NGÀY', rR.message); refreshPvpFromServer(true).then(function () { if (AppState.inMarketModal) renderMarketBody(); renderCurrentScreen(); }); }
    else AppUI.toast((rR && rR.message) || 'Lỗi!');
    return true;
  }
  if (act === 'openArmorBreak') { if (typeof openTargetPickerModal === 'function') openTargetPickerModal('SP_KIM1'); else openArmorBreakPicker_(); return true; }
  if (act === 'execArmorBreak') {
    var fromB = !!AppState.usingFromBalo; AppState.usingFromBalo = false;
    var rB = await ApiClient.post({ mode: 'bossTetAction', action: 'castArmorBreak', studentId: AppState.studentId, targetId: el.getAttribute('data-id'), fromBalo: fromB });
    if (rB && rB.status === 'ok') { syncGoldAndInvFromRes(rB); AppUI.closeModal(); renderCurrentScreen(); await AppUI.alert('KẾT QUẢ PHÁ GIÁP HỎA TIỄN', rB.message); refreshPvpFromServer(true).then(function () { renderCurrentScreen(); }); }
    else AppUI.toast((rB && rB.message) || 'Không phóng được!');
    return true;
  }
  if (act === 'openSpyCheck') { openSpyCheckModal_(); return true; }
  if (act === 'wipeTrace') {
    var rW = await ApiClient.post({ mode: 'bossTetAction', action: 'wipeTrace', studentId: AppState.studentId, eventId: el.getAttribute('data-ev') });
    if (rW && rW.status === 'ok') { syncGoldAndInvFromRes(rW); AppUI.closeModal(); await AppUI.alert('XÓA DẤU VẾT THÀNH CÔNG', rW.message); renderCurrentScreen(); }
    else AppUI.toast((rW && rW.message) || 'Lỗi!');
    return true;
  }
  if (act === 'startTetHaiLoc') {
    if (AppState.pvpState && AppState.pvpState.haiLocDoneToday) { AppUI.toast('Hôm nay bạn đã dùng hết 1 lượt Hái Lộc rồi! Hẹn sáng mai nhé.'); return true; }
    AppUI.openModal('🌸 HÁI LỘC ĐẦU XUÂN (1 LẦN/NGÀY)', '<div style="text-align:center;padding:24px;font-weight:900;color:#b91c1c;">🧧 Đang rút quẻ từ vựng may mắn...</div>', '#dc2626', '#fef08a', '');
    var rL = await ApiClient.post({ mode: 'bossTetAction', action: 'startTetHaiLoc', studentId: AppState.studentId });
    if (!rL || rL.status !== 'ok') { AppUI.closeModal(); if (AppState.pvpState && /đã dùng|đã Hái Lộc/i.test((rL && rL.message) || '')) { AppState.pvpState.haiLocDoneToday = true; renderCurrentScreen(); } AppUI.toast((rL && rL.message) || 'Chưa thể Hái Lộc!'); return true; }
    _tetLocId = rL.locId;
    var bodyL = '<div style="text-align:center;"><div style="font-size:13px;font-weight:800;color:#b91c1c;margin-bottom:6px;">Trả lời đúng từ vựng Unit HK2 để rút Quẻ Lì Xì Đầu Xuân!</div>' +
      '<div style="font-size:24px;font-weight:900;color:var(--blue);margin-bottom:8px;">' + escapeHtml(rL.vn) + '</div>' +
      (rL.meaning ? '<div style="font-size:12px;color:var(--muted);margin-bottom:8px;">[' + escapeHtml(rL.meaning) + ']</div>' : '') +
      '<input id="s16TetAns" class="inp" placeholder="Gõ đáp án Tiếng Anh..." autocomplete="off"></div>';
    AppUI.openModal('🌸 HÁI LỘC ĐẦU XUÂN (1 LẦN/NGÀY)', bodyL, '#dc2626', '#fef08a', '<button class="btn btn-yellow" style="width:100%;" data-act="submitTetHaiLoc">RÚT QUẺ LÌ XÌ NGAY!</button>');
    var ia = document.getElementById('s16TetAns'); if (ia) ia.focus();
    return true;
  }
  if (act === 'submitTetHaiLoc') {
    var inpL = document.getElementById('s16TetAns'), ansL = String((inpL || {}).value || '').trim();
    if (!ansL) { AppUI.toast('Hãy nhập đáp án Tiếng Anh trước khi bấm Rút Quẻ!'); if (inpL) inpL.focus(); return true; }
    var oldLb = el.textContent; el.disabled = true; el.textContent = '🧧 ĐANG CHẤM & MỞ BAO LÌ XÌ...';
    AppUI.toast('🧧 Đang mở Bao Lì Xì Đầu Xuân (1–2 giây)...', 6000);
    try {
      var rSL = await ApiClient.post({ mode: 'bossTetAction', action: 'submitTetHaiLoc', studentId: AppState.studentId, locId: _tetLocId, answer: ansL });
      if (rSL && rSL.keepOpen) { AppUI.toast(rSL.message || 'Hãy nhập đáp án!'); if (inpL) inpL.focus(); return true; }
      if (rSL && rSL.status === 'ok') {
        AppUI.closeModal(); syncGoldAndInvFromRes(rSL);
        if (AppState.pvpState) AppState.pvpState.haiLocDoneToday = true;
        if (rSL.won && typeof spawnGoldCoinRain === 'function') spawnGoldCoinRain(14);
        renderCurrentScreen();
        await AppUI.alert(rSL.won ? '🧧 HÁI LỘC THÀNH CÔNG!' : 'CHƯA CHÍNH XÁC', rSL.message);
      } else {
        AppUI.toast((rSL && rSL.message) || 'Mạng chậm — vui lòng bấm Rút Quẻ lại nhé!');
      }
    } finally { if (el) { el.disabled = false; el.textContent = oldLb; } }
    return true;
  }
  if (act === 'buyTetItem') {
    var tid = el.getAttribute('data-id');
    if (tid === 'TET_PA') {
      var rPa = await ApiClient.post({ mode: 'bossTetAction', action: 'buyTetItem', studentId: AppState.studentId, itemId: 'TET_PA' });
      if (rPa && rPa.status === 'ok') { syncGoldAndInvFromRes(rPa); renderCurrentScreen(); await AppUI.alert('BÙA BÌNH AN ĐẦU NĂM', rPa.message); refreshPvpFromServer(true).then(function () { if (AppState.inMarketModal) renderMarketBody(); renderCurrentScreen(); }); }
      else AppUI.toast((rPa && rPa.message) || 'Không mua được!');
    } else { openTetItemModal_(tid); }
    return true;
  }
  if (act === 'submitTetItem') {
    var tid2 = el.getAttribute('data-id'), msg2 = String((document.getElementById('s16TetMsg') || {}).value || '').trim();
    var tgEl = document.getElementById('s16TetTarget'), anEl = document.getElementById('s16TetAnon');
    var rT2 = await ApiClient.post({ mode: 'bossTetAction', action: 'buyTetItem', studentId: AppState.studentId, itemId: tid2, message: msg2, targetId: tgEl ? tgEl.value : '', anonymous: !!(anEl && anEl.checked) });
    if (rT2 && rT2.status === 'ok') { syncGoldAndInvFromRes(rT2); AppUI.closeModal(); renderCurrentScreen(); await AppUI.alert('🧧 QUÀ TẾT HOÀNG CUNG', rT2.message); refreshPvpFromServer(true).then(function () { renderCurrentScreen(); }); }
    else AppUI.toast((rT2 && rT2.message) || 'Lỗi!');
    return true;
  }
  return false;
}
function openLiteModeInfoModal() {
  var isOn = !!AppState.liteMode;
  var html = '<div class="neo-card" style="background:' + (isOn ? '#dcfce7;border-color:#16a34a;' : '#eff6ff;border-color:#2563eb;') + 'font-size:14px;font-weight:800;margin-bottom:10px;">' +
    'Trạng thái hiện tại: <b style="color:' + (isOn ? '#166534' : '#1d4ed8') + ';">' + (isOn ? '🌿 ĐANG BẬT CHẾ ĐỘ MÁY YẾU' : '⚡ CHẾ ĐỘ ĐẦY ĐỦ (MẶC ĐỊNH)') + '</b></div>' +
    '<div style="font-size:14px;font-weight:700;line-height:1.65;">Khi <b>BẬT Chế Độ Máy Yếu (LITE)</b>, App sẽ tự động tinh giản <b>6 mục sau</b> để điện thoại RAM 2GB chạy siêu mượt &amp; tiết kiệm pin:<br>' +
    '1. <b>Tắt dòng chữ chạy (Ticker)</b> trên đỉnh màn hình.<br>' +
    '2. <b>Tắt toàn bộ hiệu ứng động:</b> lấp lánh huy hiệu VIP, mưa đồng xu vàng, hiệu ứng bay vật phẩm khi mua Chợ Đen &amp; rung Tụ Bảo Bồn.<br>' +
    '3. <b>Tắt bàn phím ảo Neo-Brutalism</b> → dùng trực tiếp bàn phím gốc của máy (nhẹ RAM nhất khi làm bài thi).<br>' +
    '4. <b>Tắt âm thanh còi báo động SOS</b> (Web Audio).<br>' +
    '5. <b>Tắt đổ bóng phức tạp &amp; chuyển động lật 3D nặng</b> trên các khung thẻ.<br>' +
    '6. <b>Giữ nguyên 100% tính năng học, thi, Chợ Đen, Balo &amp; đồng bộ máy chủ</b> (không mất bất kỳ quyền lợi nào!).</div>';
  var foot = '<button class="btn ' + (isOn ? 'btn-blue' : 'btn-green') + '" style="width:100%;" data-act="confirmToggleLite">' + (isOn ? '⚡ TẮT MÁY YẾU (BẬT LẠI ĐẦY ĐỦ HIỆU ỨNG)' : '🌿 BẬT CHẾ ĐỘ MÁY YẾU NGAY') + '</button>';
  AppUI.openModal('🌿 CHẾ ĐỘ MÁY YẾU (LITE MODE)', html, isOn ? '#16a34a' : '#0284c7', '#fff', foot);
}
