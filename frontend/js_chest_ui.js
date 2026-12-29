// =========================================================================
// FILE: js_chest_ui.js | S16 V9.0 (Ruong Nhiem Vu 0 ban tien, +600V, 9k/20k VIP, Ruong Dai Gia)
// =========================================================================

var CHEST_PROB_FALLBACK_S16 = {
  daily: [
    { pct: 45, tier: 'Thường', rarity: 'COMMON', desc: 'Quà Vàng Chuyên Cần (+200V đến +400V)' },
    { pct: 40, tier: 'Học Tập', rarity: 'COMMON', desc: 'Kính Lúp / Thêm 45s / Chuông Đỡ Phạt hoặc 🎟️ Phiếu Co-Pay 40–50% (48h)' },
    { pct: 15, tier: 'Hiếm', rarity: 'RARE', desc: 'Mảnh Combo hoặc 🗝️ 1 Chìa Khóa Rương!' }
  ],
  quest: [
    { name: 'Bậc 1 — Cơ Bản', rarity: 'COMMON', v0: 45, v1: 35, v2: 22, v3: 0, desc: '🎟️ Phiếu Co-Pay 40–50% (48h) / Hoãn Thuế 72h / +1.200V / Mảnh Combo' },
    { name: 'Bậc 2 — Cao Cấp', rarity: 'COMMON', v0: 40, v1: 43, v2: 48, v3: 55, desc: 'Gương Soi Đề / Phản Đòn / Linh Đan 25p / Bình An 1N / Phiếu 45%' },
    { name: 'Bậc 3 — Hiếm', rarity: 'RARE', v0: 12, v1: 17, v2: 23, v3: 33, desc: 'Bình An 3N / Thánh Chỉ / Mảnh Combo + Phiếu Co-Pay 50% (48h)' },
    { name: 'Bậc 4 — Siêu Hiếm', rarity: 'EPIC', v0: 3, v1: 5, v2: 7, v3: 12, desc: 'Bình An 7N (5 Giáp) / Cặp Học Bá / 👑 Kim Nguyên Bảo +6.000V!' }
  ],
  vip2: [
    { pct: 55, tier: 'Bộ Đôi Phú Hào', rarity: 'RARE', desc: 'Gương Soi Đề + Linh Đan 25p + 🎟️ Phiếu Co-Pay 45% (48h)' },
    { pct: 30, tier: 'Bộ Đôi Hộ Mệnh', rarity: 'RARE', desc: 'Bình An 3N + Thánh Chỉ + 1 Chìa Khóa' },
    { pct: 15, tier: '👑 Siêu Phẩm Phú Hào', rarity: 'EPIC', desc: 'Bình An 7N (5 Giáp) + Gương Soi Đề + Phiếu Giảm 50% (48h)!' }
  ],
  vip3: [
    { pct: 50, tier: 'Gói 3 Món Đế Vương', rarity: 'RARE', desc: '2 Gương Soi Đề + Linh Đan 25p + Thánh Chỉ + Phiếu 50% (48h)' },
    { pct: 35, tier: '👑 Siêu Phẩm Hoàng Kim', rarity: 'EPIC', desc: 'Gói Phản Đòn 7N (4 lần) + Bình An 7N (5 Giáp) + Gương Soi Đề!' },
    { pct: 15, tier: '👑 ĐỘC QUYỀN CHÍ TÔN', rarity: 'LEGEND', desc: '👑 CHIẾN GIÁP ĐẾ VƯƠNG 14N (6 Giáp 85% + 4 Phản Đòn) + Cặp Săn Điểm 10!' }
  ]
};

function getChestStateFE_(pv) {
  var st = pv && pv.chestState;
  if (st) return st;
  var inv = (AppState.profile && AppState.profile.inventory) || {};
  return {
    daily: (parseInt(inv._cDaily, 10) || 0) + (parseInt(inv._freeChest, 10) || 0), dailyCap: getRuleNum('CHEST_DAILY_CAP', 5),
    quest: parseInt(inv._cQuest, 10) || 0, questCap: getRuleNum('CHEST_QUEST_CAP', 5),
    tycoon: parseInt(inv._cTycoon, 10) || 0,
    vip2Bag: parseInt(inv._cVip2, 10) || 0, vip3Bag: parseInt(inv._cVip3, 10) || 0,
    keys: parseInt(inv._keys, 10) || 0, vip2Used: 0, vip2Max: getRuleNum('CHEST_VIP2_MAX_DAY', 2),
    vip3Used: 0, vip3Max: getRuleNum('CHEST_VIP3_MAX_DAY', 1),
    dailyGot: false, streak: 0, l1HighStreak: 0, revFixWk: 0, probTables: CHEST_PROB_FALLBACK_S16
  };
}

function buildNewChestAndLottoHtml(pv) {
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) {
    return '<div class="grid-3">' +
      '<div class="neo-card" style="margin:0;background:#f0fdf4;border-color:#16a34a;"><div class="chest-card-head"><b style="color:#166534;">🟢 RƯƠNG CHUYÊN CẦN</b>' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_daily', 'chest-art-img', 'Rương Chuyên Cần', '🟢') : '') + '</div><div style="font-size:12px;margin:6px 0;">Mở miễn phí 0V!</div><button class="btn btn-sm" data-act="openChestProb" data-kind="daily">XEM %</button></div>' +
      '<div class="neo-card" style="margin:0;background:#fefce8;border-color:#d97706;"><div class="chest-card-head"><b style="color:#9a3412;">🟡 RƯƠNG NHIỆM VỤ</b>' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_quest', 'chest-art-img', 'Rương Nhiệm Vụ', '🟡') : '') + '</div><div style="font-size:12px;margin:6px 0;">Chỉ rơi từ học thật — mở bằng 1 Chìa hoặc bán nhanh +600V!</div><button class="btn btn-sm" data-act="openChestProb" data-kind="quest">XEM % VIP</button></div>' +
      '<div class="neo-card" style="margin:0;background:linear-gradient(155deg,#faf5ff,#fef08a);border-color:#7c3aed;"><div class="chest-card-head"><b style="color:#581c87;">👑 RƯƠNG VIP &amp; ĐẠI GIA</b>' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_vip', 'chest-art-img', 'Rương VIP', '👑') : '') + '</div><div style="font-size:12px;margin:6px 0;">Phú Hào (VIP 2), Đế Vương (VIP 3) &amp; Rương Đại Gia!</div><button class="btn btn-sm" data-act="openChestProb" data-kind="vip">XEM %</button></div></div>';
  }
  var st = getChestStateFE_(pv), vip = (typeof getClientVipInfo === 'function') ? getClientVipInfo() : { tier: 0 };
  var gold = (AppState.profile && AppState.profile.gold) || 0, keyBase = getRuleNum('KEY_ROYAL_COST', 2400);
  var keyPr = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(keyBase, true, true, 'KEY_ROYAL') : { finalPrice: keyBase, usedFlash: false };
  var keyTag = (typeof fmtPriceTagFE === 'function') ? fmtPriceTagFE(keyBase, true, true, 'KEY_ROYAL') : ('<b>' + fmtGold(keyBase) + 'V</b>');
  var cashV = getRuleNum('CHEST_QUEST_CASH', 600), cV2 = getRuleNum('CHEST_VIP2_COST', 9000), cV3 = getRuleNum('CHEST_VIP3_COST', 20000);
  var v2Bag = st.vip2Bag || 0, v3Bag = st.vip3Bag || 0, tyBag = st.tycoon || 0;
  var v2Rem = Math.max(0, st.vip2Max - st.vip2Used - v2Bag), v3Rem = Math.max(0, st.vip3Max - st.vip3Used - v3Bag);
  var totChests = (st.daily || 0) + (st.quest || 0) + v2Bag + v3Bag + tyBag;

  var bagBar = '<div class="neo-card" style="background:#0f172a;color:#fff;padding:10px 12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
      '<span class="pill" style="background:#eab308;color:#111;">🟡 Nhiệm Vụ: ' + st.quest + '</span>' +
      (tyBag > 0 ? '<span class="pill" style="background:#dc2626;color:#fef08a;">👑 Đại Gia: ' + tyBag + '</span>' : '') +
      '<span class="pill" style="background:#9333ea;color:#fef08a;">💎 VIP: ' + (v2Bag + v3Bag) + '</span>' +
      '<span class="pill" style="background:#1e40af;color:#fef08a;">🗝️ Chìa: ' + st.keys + '</span></div>' +
    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span style="font-size:12px;">' + keyTag + '</span><button class="btn btn-sm ' + (gold < keyPr.finalPrice ? 'btn-disabled' : 'btn-yellow') + '" data-act="buyRoyalKey">🛒 MUA CHÌA</button><button class="btn btn-sm btn-purple" data-act="openBaloChests">🎒 BALO (' + totChests + ')</button></div></div>';

  var chImg = function (nm, mega, alt, fb) { return typeof s16ArtImg === 'function' ? s16ArtImg(nm, 'chest-hero-img' + (mega ? ' mega' : ''), alt, fb) : ('<div style="font-size:56px;">' + fb + '</div>'); };

  var card1 = '<div class="neo-card" style="margin:0;background:linear-gradient(155deg,#fff7ed,#fef3c7);border-color:#c2410c;border-left:7px solid #c2410c;display:flex;flex-direction:column;justify-content:space-between;">' +
    '<div><div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;"><b style="font-size:14px;color:#9a3412;">🟡 1. RƯƠNG NHIỆM VỤ</b><span class="pill" style="background:#111;color:#facc15;">0 BÁN TIỀN · CHỈ RƠI TỪ HỌC</span></div>' +
    '<div class="chest-hero-wrap">' + chImg('chest_quest', false, 'Rương Nhiệm Vụ', '🟡') + '</div>' +
    '<div style="font-size:12px;color:#334155;font-weight:700;line-height:1.45;"><b>🎯 Nhận miễn phí:</b> Điểm danh có học &ge;1 bài/N, Flashcard lần đầu, 10/10 L1, Boss!<br><b>🔑 Đang có:</b> <b>' + st.quest + ' Rương</b> · Mở bằng 1 Chìa hoặc bán nhanh <b>+' + fmtGold(cashV) + 'V</b>!</div></div>' +
    '<div style="margin-top:9px;display:flex;gap:5px;"><button class="btn btn-sm" style="background:#fff;" data-act="openChestProb" data-kind="quest">XEM %</button>' +
    (st.quest > 0 ? '<button class="btn btn-sm btn-yellow" style="flex:1;" data-act="openQuestChestKey">🗝️ MỞ RƯƠNG (' + st.quest + ')</button><button class="btn btn-sm" style="background:#fff;" data-act="openQuestChestCash">+' + fmtGold(cashV) + 'V</button>' : '<button class="btn btn-sm btn-disabled" style="flex:1;" disabled>HỌC ĐỂ NHẬN RƯƠNG</button>') + '</div></div>';

  var card2 = '<div class="neo-card" style="margin:0;background:linear-gradient(155deg,#f0fdf4,#fef08a);border-color:#16a34a;border-left:7px solid #16a34a;display:flex;flex-direction:column;justify-content:space-between;">' +
    '<div><div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;"><b style="font-size:14px;color:#14532d;">👑 2. RƯƠNG ĐẠI GIA &amp; CHUYÊN CẦN</b><span class="pill" style="background:#16a34a;color:#fff;">MỞ 0 CHÌA</span></div>' +
    '<div class="chest-hero-wrap">' + chImg('chest_daily', false, 'Rương Chuyên Cần & Đại Gia', '🎁') + '</div>' +
    '<div style="font-size:12px;color:#334155;font-weight:700;line-height:1.45;">• <b>👑 Rương Đại Gia (x' + tyBag + '):</b> Tự tặng khi chi 30N chạm <b>60k / 120k / 200kV</b> (rơi Phiếu Co-Pay 40–50% &amp; mảnh Combo)!<br>• <b>🟢 Chuyên Cần (x' + (st.daily || 0) + '):</b> Mở miễn phí 0V!</div></div>' +
    '<div style="margin-top:9px;display:flex;gap:5px;"><button class="btn btn-sm" style="background:#fff;" data-act="openChestProb" data-kind="daily">XEM %</button>' +
    (tyBag > 0 ? '<button class="btn btn-sm btn-red" style="flex:1;" data-act="openTycoonChest">👑 MỞ ĐẠI GIA (x' + tyBag + ')</button>' : (st.daily > 0 ? '<button class="btn btn-sm btn-green" style="flex:1;" data-act="openDailyChest">🟢 MỞ CHUYÊN CẦN (x' + st.daily + ')</button>' : '<button class="btn btn-sm btn-disabled" style="flex:1;" disabled>CHƯA CÓ RƯƠNG</button>')) + '</div></div>';

  var v2Lock = vip.tier < 2, v3Lock = vip.tier < 3;
  var card3 = '<div class="neo-card chest-vip2-card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;">' +
    '<div><div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;"><b style="font-size:14.5px;color:#0369a1;">💎 3. RƯƠNG PHÚ HÀO (VIP 2)</b><span class="pill" style="background:#0284c7;color:#fff;">MAX 2/NGÀY</span></div>' +
    '<div class="chest-hero-wrap">' + chImg('chest_vip2', true, 'Rương Phú Hào VIP 2', '💎') + '</div>' +
    '<div style="font-size:12px;color:#0c4a6e;font-weight:800;line-height:1.45;">Còn <b>' + v2Rem + '/' + st.vip2Max + ' suất</b> hôm nay · Trong Balo: <b>x' + v2Bag + '</b>.<br>Chắc chắn nổ bộ đôi siêu phẩm + Phiếu Co-Pay 45–50%!</div></div>' +
    '<div style="margin-top:9px;display:flex;gap:5px;"><button class="btn btn-sm" style="background:#fff;" data-act="openChestProb" data-kind="vip">XEM %</button>' +
    (v2Bag > 0 ? '<button class="btn btn-sm btn-purple" style="flex:1;" data-act="openVipChestFromBalo" data-tier="VIP2">MỞ BALO (x' + v2Bag + ')</button>' : '<button class="btn btn-sm ' + (v2Lock || !v2Rem || gold < cV2 ? 'btn-disabled' : 'btn-blue') + '" style="flex:1;" ' + (v2Lock || !v2Rem ? 'disabled' : 'data-act="buyVipChest" data-tier="VIP2"') + '>' + (v2Lock ? '🔒 VIP 2+' : (!v2Rem ? 'HẾT SUẤT' : ('🛒 MUA (' + fmtGold(cV2) + 'V)'))) + '</button>') + '</div></div>';

  var card4 = '<div class="neo-card chest-vip3-card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;">' +
    '<div><div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;"><b style="font-size:14.5px;color:#9a3412;">👑 4. SIÊU RƯƠNG ĐẾ VƯƠNG (VIP 3)</b><span class="pill" style="background:#dc2626;color:#fef08a;">MAX 1/NGÀY</span></div>' +
    '<div class="chest-hero-wrap">' + chImg('chest_vip', true, 'Siêu Rương Đế Vương VIP 3', '👑') + '</div>' +
    '<div style="font-size:12px;color:#78350f;font-weight:800;line-height:1.45;">Còn <b>' + v3Rem + '/' + st.vip3Max + ' suất</b> hôm nay · Trong Balo: <b>x' + v3Bag + '</b>.<br><b>Độc quyền rơi 👑 Chiến Giáp Đế Vương 14N</b> (6 Giáp 85% + 4 Phản Đòn)!</div></div>' +
    '<div style="margin-top:9px;display:flex;gap:5px;"><button class="btn btn-sm" style="background:#fff;" data-act="openChestProb" data-kind="vip">XEM %</button>' +
    (v3Bag > 0 ? '<button class="btn btn-sm btn-green" style="flex:1;" data-act="openVipChestFromBalo" data-tier="VIP3">MỞ BALO (x' + v3Bag + ')</button>' : '<button class="btn btn-sm ' + (v3Lock || !v3Rem || gold < cV3 ? 'btn-disabled' : 'btn-red') + '" style="flex:1;" ' + (v3Lock || !v3Rem ? 'disabled' : 'data-act="buyVipChest" data-tier="VIP3"') + '>' + (v3Lock ? '🔒 VIP 3' : (!v3Rem ? 'HẾT SUẤT' : ('🛒 MUA (' + fmtGold(cV3) + 'V)'))) + '</button>') + '</div></div>';

  var tks = pv.myTickets || [], maxTk = getRuleNum('LOTTO_MAX_WEEK', 3), lastD = pv.lastLottoDraw || null;
  var stubHtml = tks.length ? ('<div style="display:flex;gap:7px;flex-wrap:wrap;margin:8px 0;">' + tks.map(function (t) { return '<span class="lotto-stub">🎫 PHIẾU #' + escapeHtml(t.number) + '</span>'; }).join('') + '</div>') : '<div style="font-size:12px;color:var(--muted);margin:6px 0;">Chưa chốt phiếu nào tuần này (tối đa ' + maxTk + ' phiếu/tuần).</div>';
  var lastDrawHtml = lastD ? ('<div style="margin-top:8px;padding:7px 10px;background:#eff6ff;border:2px dashed #2563eb;border-radius:8px;font-size:12px;font-weight:800;">📣 Kỳ gần nhất: Số trúng <b style="color:#dc2626;">[' + escapeHtml(lastD.winNum) + ']</b> · Quỹ ' + fmtGold(lastD.pool) + 'V</div>') : '';
  var lottoBox = '<div class="neo-card" style="border-color:#b45309;background:linear-gradient(155deg,#fffbeb,#eff6ff);margin-top:10px;"><div class="lotto-hero-row">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ev_lotto', 'lotto-wheel-img', 'Thiên Cơ', '🎫') : '') + '<div style="flex:1;"><b style="font-size:15px;color:#9a3412;">KIM BẢNG THIÊN CƠ TUẦN (00–99)</b> <span class="pill" style="background:#dc2626;color:#fef08a;">QUỸ: ' + fmtGold(pv.lottoPool || 0) + 'V</span><div style="font-size:12px;color:#334155;font-weight:700;">Cuối tuần Thầy quay số 00–99 (60% chảy vào Tụ Bảo Bồn)!</div></div></div>' + stubHtml + '<div style="display:flex;gap:8px;margin-top:6px;"><input id="s16LottoNum" maxlength="2" class="inp" style="width:90px;text-align:center;" placeholder="00-99"><button class="btn btn-sm" data-act="randLotto">🎲 NGẪU NHIÊN</button><button class="btn btn-blue" style="flex:1;" data-act="buyLotto">CHỐT PHIẾU (' + fmtGold(getRuleNum('LOTTO_COST', 1500)) + 'V)</button></div>' + lastDrawHtml + '</div>';

  return bagBar + '<div class="chest-grid-4">' + card1 + card2 + card3 + card4 + '</div>' + lottoBox;
}

function openChestProbModal(kind) {
  AppState.inMarketModal = false;
  var st = getChestStateFE_(AppState.pvpState || {}), tb = st.probTables || CHEST_PROB_FALLBACK_S16, html = '', title = '';
  var antiNote = '<div class="neo-card" style="background:#eff6ff;border-color:#2563eb;font-size:12px;font-weight:800;color:#1e3a8a;">⚖️ <b>Cơ chế Anti-Complete &amp; Co-Pay V9.0:</b> Khi đã có 2/3 mảnh Combo, tỷ lệ rơi mảnh thứ 3 từ Rương &lt; 2% (chuyển sang rơi 🎟️ Phiếu giảm 40–50% hạn 48h để bạn mua nốt ở Chợ Đen!).</div>';
  if (kind === 'daily') {
    title = '🟢 XÁC SUẤT MINH BẠCH — RƯƠNG CHUYÊN CẦN';
    html = '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Tỷ Lệ</th><th>Hạng Quà</th><th>Vật Phẩm Rơi Ra</th></tr></thead><tbody>' + (tb.daily || []).map(function (r) { return '<tr><td><b style="color:#16a34a;">' + r.pct + '%</b></td><td><b>' + escapeHtml(r.tier) + '</b></td><td style="text-align:left;">' + escapeHtml(r.desc) + '</td></tr>'; }).join('') + '</tbody></table></div>' + antiNote;
  } else if (kind === 'quest') {
    title = '🟡 XÁC SUẤT THEO VIP — RƯƠNG NHIỆM VỤ';
    html = '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Hạng Quà</th><th>Thường</th><th>VIP 1</th><th>VIP 2</th><th style="background:#b45309;color:#fef08a;">VIP 3</th><th>Quà Bên Trong</th></tr></thead><tbody>' + (tb.quest || []).map(function (r) { return '<tr><td style="text-align:left;"><b>' + escapeHtml(r.name) + '</b></td><td>' + r.v0 + '%</td><td><b>' + r.v1 + '%</b></td><td><b style="color:#2563eb;">' + r.v2 + '%</b></td><td style="background:#fef9c3;"><b style="color:#dc2626;">' + r.v3 + '%</b></td><td style="text-align:left;font-size:12px;">' + escapeHtml(r.desc) + '</td></tr>'; }).join('') + '</tbody></table></div>' + antiNote;
  } else {
    title = '👑 XÁC SUẤT MINH BẠCH — RƯƠNG VIP (9k / 20kV)';
    html = '<div style="font-weight:900;color:#7c3aed;margin-bottom:5px;">💎 RƯƠNG PHÚ HÀO (VIP 2+ · 9.000V · Max 2/N):</div><div class="tbl-wrap" style="margin-bottom:10px;"><table class="s16-tbl"><thead><tr><th>%</th><th>Hạng</th><th>Quà</th></tr></thead><tbody>' + (tb.vip2 || []).map(function (r) { return '<tr><td><b>' + r.pct + '%</b></td><td><b>' + escapeHtml(r.tier) + '</b></td><td style="text-align:left;">' + escapeHtml(r.desc) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div style="font-weight:900;color:#b45309;margin-bottom:5px;">👑 SIÊU RƯƠNG ĐẾ VƯƠNG (VIP 3 · 20.000V · Max 1/N):</div><div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>%</th><th>Hạng</th><th>Quà</th></tr></thead><tbody>' + (tb.vip3 || []).map(function (r) { return '<tr><td><b style="color:#dc2626;">' + r.pct + '%</b></td><td><b>' + escapeHtml(r.tier) + '</b></td><td style="text-align:left;">' + escapeHtml(r.desc) + '</td></tr>'; }).join('') + '</tbody></table></div>' + antiNote;
  }
  AppUI.openModal(title, html, '#0f172a', '#facc15', '<button class="btn btn-sm btn-yellow" data-act="openMarketTab" data-tab="lottery">← QUAY LẠI KHO RƯƠNG</button>');
}

function runNewChestAnimStage_(reqPayload, titleTxt) {
  var old = document.getElementById('s16ChestOv'); if (old) old.remove();
  var ov = document.createElement('div'); ov.id = 's16ChestOv';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.88);z-index:99998;display:flex;align-items:center;justify-content:center;padding:18px;';
  var cImg = reqPayload.action === 'openDailyChest' ? 'chest_daily' : (reqPayload.action === 'openVipChest' ? (reqPayload.tier === 'VIP2' ? 'chest_vip2' : 'chest_vip') : (reqPayload.action === 'openTycoonChest' ? 'chest_vip' : 'chest_quest'));
  var svg = (typeof s16ArtImg === 'function') ? s16ArtImg(cImg, 'chest-stage-img', 'Mở Rương', '🎁') : '<div style="font-size:80px;">🎁</div>';
  ov.innerHTML = '<div id="s16ChestBox" style="max-width:450px;width:100%;background:linear-gradient(160deg,#fefce8,#fde047);border:4px solid #111;border-radius:18px;box-shadow:0 0 34px rgba(250,204,21,0.75),8px 8px 0 #111;padding:24px 18px;text-align:center;"><div id="s16ChestIcon" class="chest-shaking">' + svg + '</div><div id="s16ChestTitle" style="font-size:19px;font-weight:900;color:#9a3412;margin-top:8px;">✨ ' + escapeHtml(titleTxt) + '</div><div id="s16ChestDesc" style="font-size:14px;font-weight:800;color:#475569;margin:8px 0 14px 0;">Đang mở khóa kho báu...</div><div id="s16ChestFoot"></div></div>';
  document.body.appendChild(ov);
  ApiClient.post(reqPayload).then(function (res) {
    setTimeout(function () {
      var bx = document.getElementById('s16ChestBox'), ic = document.getElementById('s16ChestIcon'), tt = document.getElementById('s16ChestTitle'), ds = document.getElementById('s16ChestDesc'), ft = document.getElementById('s16ChestFoot');
      if (!ic || !tt) return; ic.className = '';
      if (res && res.status === 'ok') {
        syncGoldAndInvFromRes(res); if (res.chestState && AppState.pvpState) AppState.pvpState.chestState = res.chestState;
        var rKey = res.rarity || 'COMMON';
        var th = { COMMON: { bg: 'linear-gradient(160deg,#eff6ff,#bfdbfe)', emo: '🎁', lbl: 'NHẬN QUÀ THÀNH CÔNG!' }, RARE: { bg: 'linear-gradient(160deg,#faf5ff,#d8b4fe)', emo: '💎', lbl: '✨ ĐỒ HIẾM!' }, EPIC: { bg: 'linear-gradient(160deg,#fefce8,#facc15)', emo: '👑', lbl: '🔥 SIÊU PHẨM HOÀNG KIM!' }, LEGEND: { bg: 'linear-gradient(160deg,#fef08a,#fb923c)', emo: '👑', lbl: '💥 ĐỘC QUYỀN CHÍ TÔN!' } }[rKey] || { bg: '#fff', emo: '🎁', lbl: 'NHẬN QUÀ!' };
        if (bx) bx.style.background = th.bg;
        ic.innerHTML = '<div style="font-size:76px;line-height:1;">' + th.emo + '</div>'; tt.textContent = th.lbl;
        ds.innerHTML = (res.rewards || [res.message]).map(function (rw) { return '<div style="background:#fff;border:2.5px solid #111;border-radius:10px;padding:8px 10px;margin-bottom:6px;font-size:14.5px;font-weight:900;color:#111;">' + escapeHtml(rw) + '</div>'; }).join('');
        if ((rKey === 'EPIC' || rKey === 'LEGEND' || rKey === 'RARE') && typeof spawnGoldCoinRain === 'function') spawnGoldCoinRain(14);
        renderCurrentScreen();
        if (document.getElementById('s16ModalOv').classList.contains('show')) { if (AppState.inMarketModal) renderMarketBody(); else if (typeof openBaloVltkModal === 'function' && BaloVltkState.tab === 'chests') openBaloVltkModal('chests'); }
      } else { ic.innerHTML = '<div style="font-size:64px;">🔒</div>'; tt.textContent = 'CHƯA MỞ ĐƯỢC RƯƠNG'; ds.textContent = (res && res.message) || 'Lỗi!'; }
      if (ft) ft.innerHTML = '<button id="s16ChestClose" class="btn btn-red" style="width:100%;padding:12px;">TUYỆT VỜI — CẤT VÀO BALO!</button>';
      var bc = document.getElementById('s16ChestClose'); if (bc) bc.onclick = function () { if (ov.parentNode) ov.remove(); };
    }, 60);
  }).catch(function () { if (ov.parentNode) ov.remove(); AppUI.toast('Mạng yếu — vui lòng mở lại nhé!'); });
}

function openGhostQuestModal() {
  var pv = AppState.pvpState || {}, gws = pv.ghostWords || [];
  if (!gws.length) { AppUI.toast('Sổ Tay Thù Vặt đang sạch sẽ!'); return; }
  var qs = gws.map(function (w) { var p = String(w).split('::'); return { vn: p[0] || '', en: p[1] || '', meaning: p[2] || '', type: p[3] || 'vocab' }; }).filter(function (x) { return x.vn && x.en; });
  if (!qs.length) return;
  var mustForce = !!pv.ghostMustTake || !!pv.ghostDeferred;
  var body = '<div class="neo-card" style="background:#fef2f2;border-color:#dc2626;color:#991b1b;font-size:13.5px;font-weight:800;line-height:1.55;">Bạn có <b>' + qs.length + ' từ</b> trong Sổ Tay Thù Vặt!<br>• Gõ ĐÚNG: xóa vĩnh viễn +<b>' + getRuleNum('GHOST_REWARD', 200) + 'V/từ</b>!<br>• Gõ SAI: văng ngược lại Sổ Đen!' + (mustForce ? '<div style="margin-top:8px;">⛔ Đã hết lượt xin khất! Bắt buộc trả bài ngay.</div>' : '<div style="margin-top:8px;color:#92400e;">⚠️ Chỉ được xin khất tối đa 1 lần duy nhất.</div>') + '</div>';
  var foot = '<button class="btn btn-red" style="flex:1;" data-act="startGhostQuizNow">⚔️ VÀO TRẢ BÀI NGAY</button>' + (!mustForce ? '<button class="btn btn-sm" style="background:#fff;" data-act="deferGhostOnce">🙏 XIN KHẤT 1 LẦN DUY NHẤT</button>' : '');
  AppUI.openModal('👻 KHẢO BÀI SỔ TAY THÙ VẶT (' + qs.length + ' TỪ)', body, '#b91c1c', '#fef08a', foot);
}

async function handleChestUiClick(act, el) {
  var C_WRITES = { buyRoyalKey: 1, openDailyChest: 1, openQuestChestKey: 1, openQuestChestCash: 1, openVipChest: 1, deferGhostOnce: 1 };
  if (AppState.impersonating && AppState.impReadOnly && C_WRITES[act]) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
  if (act === 'openChestProb') { openChestProbModal(el.getAttribute('data-kind') || 'quest'); return true; }
  if (act === 'buyRoyalKey') {
    var kb = getRuleNum('KEY_ROYAL_COST', 2400), pr = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(kb, true, true, 'KEY_ROYAL').finalPrice : kb;
    var oldK = el.textContent; el.disabled = true; el.textContent = '⏳ ĐANG MUA...';
    try {
      var rK = await ApiClient.post({ mode: 'chestAction', action: 'buyKey', studentId: AppState.studentId });
      if (rK && rK.status === 'ok') { syncGoldAndInvFromRes(rK); if (rK.chestState && AppState.pvpState) AppState.pvpState.chestState = rK.chestState; if (typeof spawnBuyWowFx === 'function') spawnBuyWowFx(el, -pr, '🗝️ +1'); AppUI.toast(rK.message); if (AppState.inMarketModal) renderMarketBody(); else if (typeof openBaloVltkModal === 'function') openBaloVltkModal('chests'); renderCurrentScreen(); }
      else AppUI.toast((rK && rK.message) || 'Không mua được Chìa!');
    } finally { if (el) { el.disabled = false; el.textContent = oldK; } }
    return true;
  }
  if (act === 'openDailyChest') { runNewChestAnimStage_({ mode: 'chestAction', action: 'openDailyChest', studentId: AppState.studentId }, 'MỞ RƯƠNG CHUYÊN CẦN (0V)...'); return true; }
  if (act === 'openQuestChestKey') { runNewChestAnimStage_({ mode: 'chestAction', action: 'openQuestChest', openMode: 'key', autoBuyKey: true, studentId: AppState.studentId }, 'TRA CHÌA MỞ RƯƠNG NHIỆM VỤ...'); return true; }
  if (act === 'openQuestChestCash') {
    var cv = getRuleNum('CHEST_QUEST_CASH', 600);
    if (!(await AppUI.confirm('♻️ BÁN NHANH RƯƠNG NHIỆM VỤ', 'Bán nhanh 1 Rương Nhiệm Vụ không cần Chìa để nhận ngay +' + fmtGold(cv) + 'V?', 'BÁN NGAY (+' + fmtGold(cv) + 'V)', 'GIỮ LẠI'))) return true;
    runNewChestAnimStage_({ mode: 'chestAction', action: 'openQuestChest', openMode: 'cash', studentId: AppState.studentId }, 'BÁN NHANH RƯƠNG NHIỆM VỤ...'); return true;
  }
  if (act === 'openVipChest') {
    var tV = el.getAttribute('data-tier') || 'VIP2', costV = tV === 'VIP3' ? getRuleNum('CHEST_VIP3_COST', 20000) : getRuleNum('CHEST_VIP2_COST', 9000);
    var invV = (AppState.profile && AppState.profile.inventory) || {}, bagV = parseInt(invV[tV === 'VIP3' ? '_cVip3' : '_cVip2'], 10) || 0;
    if (!(await AppUI.confirm('MỞ RƯƠNG ' + (tV === 'VIP3' ? 'ĐẾ VƯƠNG (VIP 3)' : 'PHÚ HÀO (VIP 2)'), bagV > 0 ? ('Mở từ Balo (x' + bagV + ', 0V)?') : ('Mở ngay bằng ' + fmtGold(costV) + 'V (0 cần Chìa)?'), bagV > 0 ? 'MỞ TỪ BALO (0V)' : ('MỞ NGAY (-' + fmtGold(costV) + 'V)'), 'THÔI'))) return true;
    runNewChestAnimStage_({ mode: 'chestAction', action: 'openVipChest', tier: tV, fromBalo: bagV > 0, studentId: AppState.studentId }, 'KHAI MỞ RƯƠNG VIP...'); return true;
  }
  if (act === 'deferGhostOnce') {
    var rD = await ApiClient.post({ mode: 'chestAction', action: 'deferGhostOnce', studentId: AppState.studentId });
    if (rD && rD.status === 'ok') { if (AppState.pvpState) AppState.pvpState.ghostDeferred = true; AppUI.closeModal(); AppUI.toast(rD.message, 5000); renderCurrentScreen(); } else AppUI.toast((rD && rD.message) || 'Đã hết lượt xin khất!');
    return true;
  }
  if (act === 'startGhostQuizNow') {
    var gws = (AppState.pvpState && AppState.pvpState.ghostWords) || [], qs = gws.map(function (w) { var p = String(w).split('::'); return { vn: p[0] || '', en: p[1] || '', meaning: p[2] || '', type: p[3] || 'vocab' }; }).filter(function (x) { return x.vn && x.en; });
    if (!qs.length) return true; AppUI.closeModal(); startExamEngine({ mode: 'ghost', subj: 'ghost', unitPart: 'Sổ Tay Thù Vặt', qs: qs }); return true;
  }
  return false;
}
