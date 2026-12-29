// =========================================================================
// FILE: js_v9_charter_live.js | S16 V9.0
// MO TA: 1. Hien Chuong Nhan Van (10 Cam Ket Bao Ve & Cong Bang Hoc Sinh).
//        2. Vi Nhip RAM livePulse (2.8s Boss / 9s Sanh / tam dung khi Thi) + WOW FX.
//        3. Modal Mua Ve Boss Tu Bao Bon (Bang Phan Tich A-Z) & 3 Tang Bom PvP.
//        4. Mat Bao Giang Ho (Khoi 7-9) & Bo dinh tuyen handleV9UiClick.
// =========================================================================

var CHARTER_10_S16 = [
  { n: 1, ic: '🎓', t: 'Học Giỏi Là Giáp Mạnh Nhất (Kim Thân Học Bá 24h · 0V)', b: 'Chỉ cần đạt >= 9.5đ ở 1 bài Thi L1 thật, bạn tự động nhận miễn nhiễm 100% PvP suốt 24 giờ — không tốn 1 đồng Vàng nào!' },
  { n: 2, ic: '✅', t: 'Đúng Câu Nào, Cộng Vàng Câu Đó (100% Công Bằng)', b: 'Mọi nỗ lực học thật đều được ghi nhận +700V/câu đúng ở Thi L1 (tuyệt đối không cắt Vàng của bạn dưới 5.0đ).' },
  { n: 3, ic: '⏳', t: 'Đủ 3 Ngày Thuộc Bài Mới Mở Thi L1', b: 'Khi thầy mở Unit mới, 72 giờ đầu chỉ mở Tàng Kinh Các (Flashcard) để bạn ôn chắc từ vựng trước — không ép thi vội mất điểm oan.' },
  { n: 4, ic: '🛡️', t: 'Ví Bảo Hộ Học Sinh Mới (< 30.000V)', b: 'Ví dưới 30.000V được Triều Đình bảo vệ tuyệt đối, không ai có thể tấn công rút Vàng của bạn.' },
  { n: 5, ic: '✨', t: 'Chống Đánh Hội Đồng (Kim Thân Hộ Pháp 12h)', b: 'Chịu đủ 2/2 đòn mất Vàng trong ngày, hệ thống tự bật giáp bất tử 100% trong 12 giờ — chặn đứng mọi hành vi quấy rối tập thể.' },
  { n: 6, ic: '⚖️', t: 'Tự Động Bảo Vệ Bạn Ví Nhỏ Trước Đại Gia', b: 'Bơm Lực Tầng 3 (3.900–6.000V) nếu cố đánh bạn ví nhỏ (40.000V, thu tối đa +3.400V) sẽ tự lỗ vốn → đại gia tự nhiên chỉ săn đại gia (>= 100.000V)!' },
  { n: 7, ic: '⚖️', t: 'Luật Phá Giới Công Bằng (Không Bắn Trộm Từ Lồng Bất Tử)', b: 'Đang có Học Bá 24h / Kim Thân 12h / Ẩn Thân 72h mà chủ động đi đánh bạn khác → hệ thống tự hủy ngay lớp bất tử của chính người đánh.' },
  { n: 8, ic: '💚', t: 'Chữa Lành Sổ Đen 0 Mất Máu', b: 'Học sinh ví <= 0V hoặc được bạn tặng Bùa Mộc - Cứu Bạn được ôn sửa toàn bộ Sổ Đen mà không bị phạt -600V/câu sai.' },
  { n: 9, ic: '🕊️', t: 'Tôn Trọng Danh Dự & Quyền Riêng Tư', b: 'Đột kích Boss Tụ Bảo Bồn gõ sai 0 sát thương tuyệt đối KHÔNG nêu tên công khai (ẩn danh 100%). Bùa Thủy - Soi Mặt chỉ soi kẻ đánh lén, vĩnh viễn bảo mật danh tính ân nhân tặng quà/cứu bạn và hoàn 100% Bùa nếu soi không ra ai!' },
  { n: 10, ic: '🕊️', t: 'Chế Độ Khối 6 Hòa Bình & Minh Bạch 100% Dòng Tiền', b: 'Khối 6 tắt hoàn toàn PvP đối kháng, chỉ giữ học tập, hợp sức đánh Boss chung và Giao Lưu Đấu Trí; mọi khoản thuế 15% PvP/Phản Đòn/1v1 đều chảy 100% vào Tụ Bảo Bồn để cả lớp cùng hưởng!' }
];

function openHumanCharterModal() {
  AppState.inMarketModal = false;
  var intro = '<div class="neo-card" style="background:linear-gradient(135deg,#f0fdf4,#fefce8);border-color:#16a34a;color:#14532d;font-size:13px;font-weight:800;line-height:1.55;">' +
    '🛡️ <b>10 CAM KẾT NHÂN VĂN &amp; CÔNG BẰNG TUYỆT ĐỐI CỦA THẦY TIẾN:</b><br>' +
    'Trả Bài Chữa Lành S16 V9.0 được thiết kế để <b>học giỏi luôn là lợi thế lớn nhất</b>, bảo vệ học sinh mới và giữ môi trường lớp học tích cực, minh bạch 100%!</div>';
  var cards = CHARTER_10_S16.map(function (c) {
    return '<div class="charter-card"><div class="charter-head"><span>' + c.ic + ' ĐIỀU ' + c.n + ': ' + escapeHtml(c.t) + '</span></div>' +
      '<div class="charter-body">' + escapeHtml(c.b) + '</div></div>';
  }).join('');
  AppUI.openModal('🛡️ HIẾN CHƯƠNG NHÂN VĂN & BẢO VỆ HỌC SINH (V9.0)', intro + cards, '#14532d', '#fef08a',
    '<button class="btn btn-sm btn-green" style="width:100%;" data-act="closeModal">💚 ĐÃ ĐỌC &amp; ĐỒNG HÀNH CÙNG THẦY</button>');
}

function renderMatBaoBannerHtml_(pv, isPrev) {
  if (isPrev || AppState.pvpAttackOn === false || (pv && pv.pvpAttackOn === false)) return '';
  var list = (pv && Array.isArray(pv.matBao)) ? pv.matBao : [];
  if (!list.length) return '';
  var txt = list.map(function (m) { return m.msg; }).join('   ❖   ');
  return '<div class="mat-bao-bar"><span class="pill" style="background:#b91c1c;color:#fef08a;flex-shrink:0;">🏮 MẬT BÁO GIANG HỒ</span>' +
    '<div class="mat-bao-scroll"><span>' + escapeHtml(txt) + '</span></div>' +
    '<button class="btn btn-sm btn-yellow" style="flex-shrink:0;padding:3px 8px;font-size:11px;" data-act="openMarketTab" data-tab="spells">SĂN NGAY</button></div>';
}

// 2. VI NHIP RAM LIVEPULSE (2.8s KHI XEM BOSS / <25% HP | 9s O SANH | TAM DUNG KHI THI)
var LivePulseMgr = (function () {
  var _tid = null, _busy = false, _lastTs = 0, _lastHp = -1, _lastCycle = 0, _lastPool = -1;

  function isBossHotView_() {
    var pv = AppState.pvpState || {}, wb = pv.treasury && pv.treasury.worldBoss;
    if (wb && wb.hpPct > 0 && wb.hpPct < 25) return true;
    var el = document.getElementById('s16TbbCard');
    if (!el || AppState.tbbCollapsed) return false;
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }
  function nextDelayMs_() { return isBossHotView_() ? 2800 : 9000; }

  function spawnBossWowHit_(dmg, actor, exploded, openingStrike) {
    if (AppState.liteMode) return;
    var card = document.getElementById('s16TbbCard'); if (!card) return;
    card.classList.remove('boss-hp-shake');
    void card.offsetWidth;
    card.classList.add('boss-hp-shake');
    var pop = document.createElement('div');
    pop.className = 'boss-dmg-float' + (exploded ? ' exploded' : '');
    pop.textContent = exploded
      ? ('💥 BOSS NỔ TUNG! ' + actor + ' KẾT LIỄU!')
      : ((openingStrike ? '⚡ KHAI MÀN +15%! ' : '⚔️ ') + '-' + fmtGold(dmg) + ' HP (' + actor + ')');
    card.appendChild(pop);
    setTimeout(function () { if (pop.parentNode) pop.remove(); }, 1800);
  }

  function applyLivePayload_(live, hasAlert) {
    if (!live || typeof live !== 'object') return;
    AppState.pvpState = AppState.pvpState || {};
    var tr = AppState.pvpState.treasury = AppState.pvpState.treasury || {};
    var wb = tr.worldBoss = tr.worldBoss || { cycle: 1, hp: 20000, maxHp: 20000, hpPct: 100 };
    var prevHp = _lastHp >= 0 ? _lastHp : wb.hp;
    var prevCy = _lastCycle || wb.cycle;
    var changed = (live.pool !== undefined && live.pool !== _lastPool) || (live.hp !== undefined && live.hp !== prevHp) || (live.cycle && live.cycle !== prevCy);

    if (live.pool !== undefined) { tr.pool = live.pool; _lastPool = live.pool; }
    if (live.cycle !== undefined) { wb.cycle = live.cycle; _lastCycle = live.cycle; }
    if (live.hp !== undefined) { wb.hp = live.hp; _lastHp = live.hp; }
    if (live.maxHp !== undefined) wb.maxHp = live.maxHp;
    if (live.hpPct !== undefined) wb.hpPct = live.hpPct;
    if (live.cycleEndMs !== undefined) wb.cycleEndMs = live.cycleEndMs;
    if (live.contributorCount !== undefined) wb.contributorCount = live.contributorCount;
    if (Array.isArray(live.topContributors)) wb.topContributors = live.topContributors;

    var poolEl = document.getElementById('s16TbbPoolNum'), hpFill = document.getElementById('s16BossHpFill'), hpTxt = document.getElementById('s16BossHpTxt');
    if (poolEl && tr.pool !== undefined) poolEl.textContent = fmtGold(tr.pool) + ' VÀNG';
    if (hpFill && wb.maxHp) hpFill.style.width = Math.max(0, Math.min(100, Math.round((wb.hp * 100) / Math.max(1, wb.maxHp)))) + '%';
    if (hpTxt) hpTxt.textContent = '🐉 Máu Boss Thế Giới #' + wb.cycle + ': ' + fmtGold(wb.hp) + '/' + fmtGold(wb.maxHp) + ' HP';

    var lh = live.lastHit;
    if (lh && lh.ts && lh.ts > _lastTs) {
      _lastTs = lh.ts;
      if (lh.exploded || (lh.dmg || 0) > 0) spawnBossWowHit_(lh.dmg || 0, lh.actor || 'Đại hiệp', !!lh.exploded, !!lh.openingStrike);
      var logBtn = document.getElementById('s16TbbLogBtn');
      if (logBtn && !AppState.liteMode) { logBtn.classList.add('balo-pulse'); setTimeout(function () { logBtn.classList.remove('balo-pulse'); }, 2200); }
    } else if (changed && prevHp >= 0 && live.hp < prevHp) {
      spawnBossWowHit_(prevHp - live.hp, 'Đồng môn', false, false);
    }
    if (hasAlert && typeof refreshPvpFromServer === 'function' && !isBusyInStudyScreen()) {
      refreshPvpFromServer(true).then(function () { if (AppState.screen === 'dashboard') renderCurrentScreen(); });
    }
  }

  function tick_() {
    if (!_tid) return;
    if (document.hidden || AppState.impersonating || !AppState.studentId || AppState.studentId === 'T11' || isBusyInStudyScreen() || AppState.screen !== 'dashboard') {
      schedule_(12000); return;
    }
    if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { schedule_(30000); return; }
    if (_busy) { schedule_(nextDelayMs_()); return; }
    _busy = true;
    ApiClient.get('livePulse', { studentId: AppState.studentId }, 8000).then(function (res) {
      if (res && res.status === 'ok' && res.live) applyLivePayload_(res.live, !!res.hasAlert);
    }).catch(function () {}).finally(function () { _busy = false; if (_tid) schedule_(nextDelayMs_()); });
  }

  function schedule_(ms) {
    if (_tid) clearTimeout(_tid);
    _tid = setTimeout(tick_, ms);
  }
  function start() { stop(); _tid = setTimeout(tick_, 3200); }
  function stop() { if (_tid) { clearTimeout(_tid); _tid = null; } _busy = false; }
  return { start: start, stop: stop };
})();

// 3. MODAL MUA VE BOSS TU BAO BON (BANG PHAN TICH A-Z)
function openBossBuyModal_(defaultTier) {
  AppState.inMarketModal = false;
  var pv = AppState.pvpState || {}, tr = pv.treasury || {}, wb = tr.worldBoss || { cycle: 1, hp: 20000, maxHp: 20000, userCapHp: 4000, myDmg: 0, myPct: 0, totalDmg: 0 };
  var pool = tr.pool || 0, capHp = wb.userCapHp || getRuleNum('BOSS_USER_CAP_HP', 4000), remCap = Math.max(0, capHp - (wb.myDmg || 0));
  var vip = (typeof getClientVipInfo === 'function') ? getClientVipInfo() : { tier: 0 };
  var disc = vip.tier === 3 ? 25 : (vip.tier === 2 ? 15 : 0);
  var cStd = Math.round(getRuleNum('BOSS_RAID_STD_COST', 6000) * (100 - disc) / 100);
  var cVip = Math.round(getRuleNum('BOSS_RAID_VIP_COST', 11000) * (100 - disc) / 100);
  var estPoolAfter = pool + cVip, estShareVip = Math.round(estPoolAfter * 0.75 * Math.min(1, ((wb.myDmg || 0) + 2800) / Math.max(2800, (wb.totalDmg || 0) + 2800)));
  var gold = (AppState.profile && AppState.profile.gold) || 0;

  var html =
    '<div class="neo-card" style="background:linear-gradient(135deg,#fffbeb,#fef08a);border-color:#b45309;font-size:13px;font-weight:800;">' +
      '🏺 <b>TỤ BẢO BỒN BOSS #' + wb.cycle + ':</b> <b style="color:#dc2626;font-size:16px;">' + fmtGold(pool) + 'V</b> · Máu còn: <b>' + fmtGold(wb.hp) + '/' + fmtGold(wb.maxHp) + ' HP</b><br>' +
      '⚔️ Công lao của bạn: <b>' + fmtGold(wb.myDmg || 0) + '/' + fmtGold(capHp) + ' HP</b> (còn đánh thêm tối đa <b>' + fmtGold(remCap) + ' HP</b> · ' + (disc ? ('👑 Đã giảm VIP -' + disc + '%') : 'VIP 2/3 giảm -15%/-25%') + ')</div>' +
    '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Hạng Mục</th><th>⚡ Vé Thường</th><th style="background:#7c3aed;color:#fef08a;">🔥 Vé Đại Gia</th></tr></thead><tbody>' +
      '<tr><td style="text-align:left;"><b>Giá vé thực trả</b></td><td><b style="color:#b91c1c;">' + fmtGold(cStd) + 'V</b></td><td style="background:#faf5ff;"><b style="color:#7c3aed;">' + fmtGold(cVip) + 'V</b></td></tr>' +
      '<tr><td style="text-align:left;"><b>Số từ &amp; Thời gian</b></td><td>3 từ Unit HK2 · 25 giây</td><td style="background:#faf5ff;"><b>5 từ Unit HK2 · 35 giây</b></td></tr>' +
      '<tr><td style="text-align:left;"><b>Sát thương tối đa</b></td><td><b>1.400 HP</b> (400 / 850 / 1.400)</td><td style="background:#faf5ff;"><b style="color:#dc2626;">2.800 HP</b> (gấp đôi!)</td></tr>' +
      '<tr><td style="text-align:left;"><b>Hiệu suất HP / 1kV</b></td><td>~' + Math.round(1400 / Math.max(1, cStd / 1000)) + ' HP / 1kV</td><td style="background:#faf5ff;"><b style="color:#15803d;">~' + Math.round(2800 / Math.max(1, cVip / 1000)) + ' HP / 1kV (LỜI HƠN!)</b></td></tr>' +
    '</tbody></table></div>' +
    '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;font-size:12.5px;font-weight:700;line-height:1.55;margin-top:9px;">' +
      '<b>📋 PHÂN TÍCH CƠ CHẾ A–Z (MINH BẠCH 100%):</b><br>' +
      '• <b>0 chặn lượt/ngày</b> &amp; <b>0% trùng từ</b> trong cùng chu kỳ · Trần công lao <b>20% = ' + fmtGold(capHp) + ' HP/HS</b>.<br>' +
      '• <b>Nổ trước hạn 14 ngày:</b> Chia tự động <b>75% Hũ</b> theo % sát thương (ước tính của bạn nếu trúng Vé Đại Gia: ~<b>+' + fmtGold(estShareVip) + 'V</b>) + <b>+2 🟡 Rương</b> cho Top 1 MVP &amp; Đòn Kết Liễu (giữ 25% mồi Boss sau). Hết hạn 14N chưa nổ: rơi 45%, giữ 55%.<br>' +
      '• <b>Đua Kill Cuối an toàn (Atomic Rollover):</b> Nếu Boss vừa nổ lúc bạn đang gõ, sát thương tự giáng lên Boss mới kèm <b>+15% Đòn Khai Màn</b> — 0% mất vé!<br>' +
      '• <b>🕊️ Bảo vệ danh dự:</b> Gõ sai 0 sát thương <b>tuyệt đối ẩn danh 100%</b>, không nêu tên công khai!</div>';

  var foot =
    '<button class="btn btn-sm ' + (remCap <= 0 || gold < cStd ? 'btn-disabled' : 'btn-red') + '" style="flex:1;" ' + (remCap <= 0 ? 'disabled' : 'data-act="confirmBossBuy" data-tier="STD"') + '>⚡ MUA VÉ THƯỜNG (' + fmtGold(cStd) + 'V)</button>' +
    '<button class="btn btn-sm ' + (remCap <= 0 || gold < cVip ? 'btn-disabled' : 'btn-purple') + '" style="flex:1;" ' + (remCap <= 0 ? 'disabled' : 'data-act="confirmBossBuy" data-tier="VIP"') + '>🔥 MUA VÉ ĐẠI GIA (' + fmtGold(cVip) + 'V)</button>';
  AppUI.openModal('🐉 PHÂN TÍCH A–Z & MUA VÉ ĐỘT KÍCH BOSS', html, '#991b1b', '#fef08a', foot);
}

// 4. CHON 3 TANG BOM XAC SUAT KHI PHONG BUA KIM - RUT VANG VAO MUC TIEU
function openBoostAttackModal_(targetId, targetName) {
  var pv = AppState.pvpState || {}, tg = (pv.targets || []).find(function (x) { return x.id === targetId; }) || { id: targetId, name: targetName, hasShield: false, shieldHp: 0, shieldBlockPct: 70 };
  var vip = (typeof getClientVipInfo === 'function') ? getClientVipInfo() : { tier: 0, discPct: 0 };
  var fromB = !!AppState.usingFromBalo;
  var baseRaw = getRuleNum('SP_KIM1_COST', 2000), basePay = fromB ? 0 : (typeof getEffectivePriceFE === 'function' ? getEffectivePriceFE(baseRaw, true, true, 'SP_KIM1').finalPrice : baseRaw);
  var b2Pay = typeof getEffectivePriceFE === 'function' ? getEffectivePriceFE(getRuleNum('SP_BOOST2_COST', 2000), true, false).finalPrice : 2000;
  var b3Pay = typeof getEffectivePriceFE === 'function' ? getEffectivePriceFE(getRuleNum('SP_BOOST3_COST', 4000), true, false).finalPrice : 4000;
  var blk = tg.shieldBlockPct || 70, p1 = Math.max(5, 100 - blk), p2 = Math.min(95, p1 + 35), p3 = Math.min(95, p1 + 65);
  var bf = pv.activeBuffs || {}, now = Date.now();
  var hasImm = (bf.hocusUntil > now) || (bf.hardProtectUntil > now) || (bf.shieldUntil > now);
  var warnImm = hasImm ? '<div class="neo-card" style="background:#fef2f2;border-color:#dc2626;color:#991b1b;font-size:12px;font-weight:900;">⚖️ CẢNH BÁO LUẬT PHÁ GIỚI: Bạn đang có giáp bất tử (Học Bá 24h / Kim Thân 12h / Ẩn Thân). Chủ động đi đánh sẽ TỰ HỦY lớp bất tử của bạn ngay lập tức!</div>' : '';

  var tiersHtml = !tg.hasShield
    ? '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;font-size:13px;font-weight:800;color:#166534;">🎯 <b>' + escapeHtml(tg.name) + ' đang 0 GIÁP!</b><br>• Tỷ lệ trúng: <b>100%</b> · Rút 6% ví (2.500–6.000V, thuế 15% vào Tụ Bảo Bồn → thực thu tối đa +5.100V).<br>• Chi phí phóng: <b>' + (fromB ? '0V (Dùng từ Balo)' : (fmtGold(basePay) + 'V')) + '</b>.</div>' +
      '<button class="btn btn-red" style="width:100%;" data-act="execBoostAttack" data-id="' + escapeHtml(tg.id) + '" data-tier="1">🗡️ PHÓNG BÙA RÚT VÀNG NGAY!</button>'
    : '<div class="neo-card" style="background:#fffbeb;border-color:#d97706;font-size:12.5px;font-weight:800;color:#78350f;">🛡️ <b>' + escapeHtml(tg.name) + ' đang có Khiên (' + tg.shieldHp + ' Giáp · chặn ' + blk + '%)!</b><br>Chọn 1 trong 3 Tầng Bơm Xác Suất (giảm VIP -' + (vip.discPct || 0) + '% áp dụng cho cả tiền bơm · Bẫy Phản Đòn ẩn sẽ nổ trước Khiên!):</div>' +
      '<div class="boost-tier-card" style="border-color:#64748b;background:#f8fafc;"><div><b>Tầng 1 — 🗡️ Phóng Thường (+0V)</b><div style="font-size:11.5px;color:#475569;font-weight:700;">Xuyên <b>' + p1 + '%</b> · Bào -1 Giáp · Rút tối đa 6.000V (thu +5.100V)</div></div><button class="btn btn-sm btn-dark" data-act="execBoostAttack" data-id="' + escapeHtml(tg.id) + '" data-tier="1">PHÓNG (' + fmtGold(basePay) + 'V)</button></div>' +
      '<div class="boost-tier-card" style="border-color:#ea580c;background:#fff7ed;"><div><b style="color:#c2410c;">Tầng 2 — 🔥 Bơm Phá Giáp (+' + fmtGold(b2Pay) + 'V)</b><div style="font-size:11.5px;color:#7c2d12;font-weight:700;">+35% → Xuyên <b>' + p2 + '%</b> · Bào -2 Giáp · Rút tối đa 8.000V (thu +6.800V)</div></div><button class="btn btn-sm btn-yellow" data-act="execBoostAttack" data-id="' + escapeHtml(tg.id) + '" data-tier="2">BƠM T2 (' + fmtGold(basePay + b2Pay) + 'V)</button></div>' +
      '<div class="boost-tier-card" style="border-color:#dc2626;background:#fef2f2;"><div><b style="color:#b91c1c;">Tầng 3 — 💥 Kích Nổ Xuyên (+' + fmtGold(b3Pay) + 'V)</b><div style="font-size:11.5px;color:#991b1b;font-weight:700;">+65% → Xuyên <b>' + p3 + '%</b> · Bào -3 Giáp · Rút tối đa 10.000V (thu +8.500V)</div></div><button class="btn btn-sm btn-red" data-act="execBoostAttack" data-id="' + escapeHtml(tg.id) + '" data-tier="3">KÍCH NỔ (' + fmtGold(basePay + b3Pay) + 'V)</button></div>';

  AppUI.openModal('🗡️ BÙA KIM - RÚT VÀNG → ' + tg.name, warnImm + tiersHtml, '#991b1b', '#fef08a', '<button class="btn btn-sm" style="background:#fff;" data-act="closeModal">THÔI</button>');
}

async function handleV9UiClick(act, el) {
  if (typeof handleTs10Click === 'function' && (await handleTs10Click(act, el))) return true;
  if (typeof handleAdminTs10Click === 'function' && (await handleAdminTs10Click(act, el))) return true;
  if (act === 'openCharter') { openHumanCharterModal(); return true; }
  if (act === 'toggleHudMore') {
    AppState.hudMoreOpen = !AppState.hudMoreOpen;
    var pop = document.getElementById('s16HudMorePop');
    if (pop) pop.classList.toggle('hidden', !AppState.hudMoreOpen);
    else renderCurrentScreen();
    return true;
  }
  if (act === 'openBossBuy') { openBossBuyModal_(el.getAttribute('data-tier') || 'STD'); return true; }
  if (act === 'confirmBossBuy') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    AppUI.closeModal();
    if (typeof execStartBossRaidNow_ === 'function') await execStartBossRaidNow_(el.getAttribute('data-tier') || 'STD');
    return true;
  }
  if (act === 'openBoostPicker' || act === 'retaliateTarget') {
    var tid = el.getAttribute('data-id') || '', tnm = el.getAttribute('data-name') || tid;
    if (!tid) return true;
    if (act === 'retaliateTarget') AppState.usingFromBalo = false;
    openBoostAttackModal_(tid, tnm);
    return true;
  }
  if (act === 'execBoostAttack') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    var tidA = el.getAttribute('data-id') || '', tierA = parseInt(el.getAttribute('data-tier'), 10) || 1, fromB = !!AppState.usingFromBalo;
    AppState.usingFromBalo = false;
    el.disabled = true;
    try {
      var rAtk = await ApiClient.post({ mode: 'pvpAction', action: 'castSpell', studentId: AppState.studentId, spellId: 'SP_KIM1', targetId: tidA, boostTier: tierA, fromBalo: fromB });
      if (rAtk && rAtk.status === 'ok') {
        syncGoldAndInvFromRes(rAtk); AppUI.closeModal(); renderCurrentScreen();
        await AppUI.alert('🗡️ KẾT QUẢ BÙA KIM - RÚT VÀNG', rAtk.message);
        refreshPvpFromServer(true).then(function () { renderCurrentScreen(); });
      } else AppUI.toast((rAtk && rAtk.message) || 'Không phóng được Bùa!');
    } finally { el.disabled = false; }
    return true;
  }
  if (act === 'upgradeGuard' || act === 'payGuardUpkeep') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    var useC = el.getAttribute('data-cpn') === '1';
    var msgC = act === 'upgradeGuard' ? 'Đột phá cảnh giới Linh Vệ Sĩ (cộng thẳng % Vàng Thi L1, lương tuần tự động không trừ âm ví)?' : 'Trả lương tuần để đánh thức Linh Vệ Sĩ quay lại trực chiến ngay?';
    if (!(await AppUI.confirm('⚔️ LUYỆN LINH VỆ SĨ', msgC, 'ĐỒNG Ý', 'THÔI'))) return true;
    el.disabled = true;
    try {
      var rG = await ApiClient.post({ mode: 'economyAction', action: act, studentId: AppState.studentId, useCoupon: useC });
      if (rG && rG.status === 'ok') {
        syncGoldAndInvFromRes(rG);
        if (rG.guardState && AppState.pvpState) AppState.pvpState.guardState = rG.guardState;
        AppUI.toast(rG.message);
        if (typeof spawnGoldCoinRain === 'function') spawnGoldCoinRain(12);
        renderCurrentScreen();
        if (document.getElementById('s16ModalOv').classList.contains('show') && AppState.inMarketModal) renderMarketBody();
      } else AppUI.toast((rG && rG.message) || 'Chưa thực hiện được!');
    } finally { el.disabled = false; }
    return true;
  }
  if (act === 'openTycoonChest') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    if (typeof runNewChestAnimStage_ === 'function') runNewChestAnimStage_({ mode: 'chestAction', action: 'openTycoonChest', studentId: AppState.studentId }, 'ĐANG MỞ 👑 RƯƠNG ĐẠI GIA...');
    return true;
  }
  return false;
}
