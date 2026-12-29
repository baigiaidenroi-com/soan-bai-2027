// =========================================================================
// FILE: js_balo_vltk.js | S16 V9.0 (Balo 2 Ngan, 0 ban tien Ruong Nhiem Vu, Ruong Dai Gia, Phieu Co-Pay)
// =========================================================================

var ITEM_ICON_MAP_S16 = {
  COMBO_TEN: { img: 'it_combo_ten', el: 'super', elLbl: '👑 Siêu Ghép 3', useKind: 'SIT', fb: '👑', combo: 'C_TEN' },
  COMBO_REV: { img: 'it_combo_rev', el: 'super', elLbl: '⚖️ Siêu Ghép 3', useKind: 'SIT', fb: '⚖️', combo: 'C_REV' },
  COMBO_PVP: { img: 'it_combo_pvp', el: 'super', elLbl: '⚔️ Siêu Ghép 3', useKind: 'NOW', fb: '⚔️', combo: 'C_PVP' },
  ITM1: { img: 'it_itm1', el: 'study', elLbl: 'Học Tập', useKind: 'SIT', fb: '🔮', combo: 'C_TEN' },
  ITM2: { img: 'it_itm2', el: 'study', elLbl: 'Học Tập', useKind: 'NOW', fb: '🍵', combo: '' },
  ITM3: { img: 'it_itm3', el: 'study', elLbl: 'Học Tập', useKind: 'SIT', fb: '🔔', combo: 'C_REV' },
  ITM4: { img: 'it_itm4', el: 'thuy', elLbl: 'Học Tập', useKind: 'SIT', fb: '❄️', combo: '' },
  ITM5: { img: 'it_itm5', el: 'royal', elLbl: 'Hoàng Gia', useKind: 'NOW', fb: '📜', combo: '' },
  LOUPE: { img: 'it_loupe', el: 'study', elLbl: 'Học Tập', useKind: 'SIT', fb: '🔍', combo: 'C_REV' },
  STREAK: { img: 'it_streak', el: 'hoa', elLbl: 'Chuyên Cần', useKind: 'SIT', fb: '🩹', combo: '' },
  KEY_ROYAL: { img: 'it_key_royal', el: 'kim', elLbl: 'Hoàng Gia', useKind: 'CHEST', fb: '🗝️', combo: '' },
  SP_KIM1: { img: 'it_sp_kim1', el: 'kim', elLbl: 'Hành KIM', useKind: 'NOW', fb: '🗡️', combo: '' },
  SP_KIM2: { img: 'it_sp_kim2', el: 'kim', elLbl: 'Hành KIM', useKind: 'SIT', fb: '⚡', combo: 'C_PVP' },
  SP_KIM3: { img: 'it_sp_kim3', el: 'kim', elLbl: 'Hành KIM', useKind: 'SIT', fb: '🏅', combo: 'C_TEN' },
  SP_MOC1: { img: 'it_sp_moc1', el: 'moc', elLbl: 'Hành MỘC', useKind: 'NOW', fb: '🌿', combo: '' },
  SP_MOC2: { img: 'it_sp_moc2', el: 'moc', elLbl: 'Hành MỘC', useKind: 'NOW', fb: '💚', combo: '' },
  SP_MOC3: { img: 'it_sp_moc3', el: 'moc', elLbl: 'Hành MỘC', useKind: 'NOW', fb: '🔓', combo: '' },
  SP_THUY1: { img: 'it_sp_thuy1', el: 'thuy', elLbl: 'Hành THỦY', useKind: 'NOW', fb: '🪞', combo: '' },
  SP_THUY2: { img: 'it_sp_thuy2', el: 'thuy', elLbl: 'Hành THỦY', useKind: 'SIT', fb: '👁️', combo: 'C_REV' },
  SP_THUY3: { img: 'it_sp_thuy3', el: 'thuy', elLbl: 'Hành THỦY', useKind: 'NOW', fb: '❄️', combo: 'C_PVP' },
  SP_HOA1: { img: 'it_sp_hoa1', el: 'hoa', elLbl: 'Hành HỎA', useKind: 'NOW', fb: '⚔️', combo: '' },
  SP_HOA2: { img: 'it_sp_hoa2', el: 'hoa', elLbl: 'Hành HỎA', useKind: 'SIT', fb: '🔥', combo: 'C_TEN' },
  SP_HOA3: { img: 'it_sp_hoa3', el: 'hoa', elLbl: 'Hành HỎA', useKind: 'NOW', fb: '📢', combo: '' },
  SP_THO1: { img: 'it_sp_tho1', el: 'tho', elLbl: 'Hành THỔ', useKind: 'NOW', fb: '🪨', combo: '' },
  SP_THO2: { img: 'it_sp_tho2', el: 'tho', elLbl: 'Hành THỔ', useKind: 'NOW', fb: '🎭', combo: '' },
  SP_THO3: { img: 'it_sp_tho3', el: 'tho', elLbl: 'Hành THỔ', useKind: 'SIT', fb: '⏳', combo: '' },
  PEACE_1D: { img: 'it_peace_1d', el: 'tho', elLbl: 'Bình An 1N', useKind: 'NOW', fb: '🛡️', combo: 'C_PVP' },
  PEACE_3D: { img: 'it_peace_3d', el: 'moc', elLbl: 'Bình An 3N', useKind: 'NOW', fb: '🛡️', combo: 'C_PVP' },
  PEACE_7D: { img: 'it_peace_7d', el: 'royal', elLbl: 'Bình An 7N', useKind: 'NOW', fb: '🛡️', combo: 'C_PVP' },
  PEACE_14D: { img: 'it_peace_14d', el: 'kim', elLbl: 'Chiến Giáp 14N', useKind: 'NOW', fb: '👑', combo: '' },
  SP_DAIXA: { img: 'it_sp_daixa', el: 'hoa', elLbl: 'Hoàng Gia', useKind: 'NOW', fb: '📜', combo: '' },
  SP_REFLECT7D: { img: 'it_sp_reflect7d', el: 'royal', elLbl: 'Phản Đòn 7N', useKind: 'NOW', fb: '⚡', combo: '' },
  SP_BREAK: { img: 'it_sp_break', el: 'hoa', elLbl: 'Bơm Phá Giáp', useKind: 'NOW', fb: '🚀', combo: '' },
  SP_SPY_CHECK: { img: 'it_sp_spy_check', el: 'tho', elLbl: 'Mật Thám', useKind: 'NOW', fb: '🕵️', combo: '' },
  VIP1: { img: 'it_vip1', el: 'tho', elLbl: 'VIP 1 (30N)', useKind: 'ROYAL', fb: '🥉', combo: '' },
  VIP2: { img: 'it_vip2', el: 'thuy', elLbl: 'VIP 2 (30N)', useKind: 'ROYAL', fb: '🥈', combo: '' },
  VIP3: { img: 'it_vip3', el: 'kim', elLbl: 'VIP 3 (30N)', useKind: 'ROYAL', fb: '👑', combo: '' },
  AUCTION: { img: 'it_auction', el: 'kim', elLbl: 'Đấu Giá', useKind: 'ROYAL', fb: '🔨', combo: '' },
  PERK_NICK: { img: 'it_perk_nick', el: 'hoa', elLbl: 'Biệt Danh', useKind: 'ROYAL', fb: '🏷️', combo: '' },
  PERK_SEAT: { img: 'it_perk_seat', el: 'kim', elLbl: 'Chỗ Ngồi VIP', useKind: 'ROYAL', fb: '💺', combo: '' },
  PERK_HALF: { img: 'it_perk_half', el: 'hoa', elLbl: 'Giảm Phạt', useKind: 'ROYAL', fb: '📝', combo: '' },
  PERK_ALLY: { img: 'it_perk_ally', el: 'moc', elLbl: 'Cứu Bồ', useKind: 'ROYAL', fb: '🤝', combo: '' },
  TET_PA: { img: 'it_tet_pa', el: 'hoa', elLbl: 'Tết Limited', useKind: 'NOW', fb: '🛡️', combo: '' },
  TET_FW: { img: 'it_tet_fw', el: 'hoa', elLbl: 'Tết Limited', useKind: 'NOW', fb: '🧨', combo: '' },
  TET_LX: { img: 'it_tet_lx', el: 'hoa', elLbl: 'Tết Limited', useKind: 'NOW', fb: '🧧', combo: '' },
  UPSALE_TIME: { img: 'it_upsale_time', el: 'hoa', elLbl: 'Upsale 2x', useKind: 'SIT', fb: '⏱️', combo: '' },
  UPSALE_COMBO: { img: 'it_upsale_combo', el: 'hoa', elLbl: 'Upsale 2x', useKind: 'SIT', fb: '🔥', combo: '' },
  UPSALE_SHIELD: { img: 'it_upsale_shield', el: 'kim', elLbl: 'Upsale 2x', useKind: 'SIT', fb: '🔔', combo: '' }
};

function s16ItemIconHtml(itemId, cls) {
  var m = ITEM_ICON_MAP_S16[String(itemId || '').toUpperCase()];
  if (!m) return '';
  return (typeof s16ArtImg === 'function') ? s16ArtImg(m.img, cls || 'mkt-ic-img', itemId, m.fb) : ('<span>' + m.fb + '</span>');
}

var BaloVltkState = { tab: 'items', filter: 'ALL', selectedId: '', justBoughtId: '' };

function getBaloCatalog_() {
  return [
    { id: 'COMBO_TEN', noSell: true, comboTag: '🔥 Siêu Ghép 3 • Thi L1', name: '👑 Ấn Thiên Đỉnh (Siêu Ghép 3)', costKey: 'ITM1_COST', fbCost: 6800, desc: '+25% Vàng Thi L1 (trần +4.500V) + cứu 2 câu giữ Combo + đạt >= 9.5đ tặng 1 🟡 Rương + 1 🗝️ Chìa!' },
    { id: 'COMBO_REV', noSell: true, comboTag: '⚖️ Siêu Ghép 3 • Sổ Đen', name: '⚖️ Pháp Đỉnh (Siêu Ghép 3)', costKey: 'ITM3_COST', fbCost: 4800, desc: 'Đỡ 5 đòn sai Sổ Đen + 5 lượt soi gợi ý + thưởng sửa đúng +600V/từ & +1 lượt Phục Thù!' },
    { id: 'COMBO_PVP', noSell: true, comboTag: '⚔️ Siêu Ghép 3 • Thủ 3N', name: '⚔️ Thần Giáp 3N (Siêu Ghép 3)', costKey: 'PEACE_3D_COST', fbCost: 10000, desc: '4/5 Giáp Chí Tôn (85%) + 2 Phản Đòn Chí Tôn (+3.740V & tự hồi +1 Giáp) + Miễn Thuế 72h!' }
  ].concat(typeof BASIC_ITEMS_S16 !== 'undefined' ? BASIC_ITEMS_S16 : [])
    .concat(typeof SPELLS_15_S16 !== 'undefined' ? SPELLS_15_S16 : [])
    .concat([
      { id: 'LOUPE', comboTag: '⚖️ Pháp Đỉnh', name: '🔍 Kính Lúp Soi Chữ', costKey: 'LOUPE_COST', fbCost: 1200, desc: 'Gợi ý 2 chữ cái đầu + loa — dùng cả Thi L1 & Phục Thù Sổ Đen!' },
      { id: 'STREAK', name: '🩹 Bùa Vá Chuỗi Ngày', costKey: 'STREAK_FIX_COST', fbCost: 1500, desc: 'Tự nối chuỗi ngày chuyên cần khi lỡ quên học 1 ngày.' },
      { id: 'SP_DAIXA', name: '📜 Sắc Lệnh Đại Xá', costKey: 'SP_DAIXA_COST', fbCost: 24000, desc: 'Quét sạch 100% từ Sổ Đen sang Sổ Tay Thù Vặt!' },
      { id: 'PEACE_1D', comboTag: '⚔️ Thần Giáp 3N', name: '🛡️ Bùa Thổ - Bình An 1N', costKey: 'PEACE_1D_COST', fbCost: 2500, desc: '2 Giáp chặn 70% PvP (24h).' },
      { id: 'PEACE_3D', comboTag: '⚔️ Thần Giáp 3N', name: '🛡️ Bùa Thổ - Bình An 3N', costKey: 'PEACE_3D_COST', fbCost: 6000, desc: '3 Giáp chặn 75% PvP (72h).' },
      { id: 'PEACE_7D', comboTag: '⚔️ Thần Giáp 3N', name: '🛡️ Bùa Thổ - Bình An 7N', costKey: 'PEACE_7D_COST', fbCost: 12000, desc: '5 Giáp chặn 80% PvP (7 ngày).' },
      { id: 'PEACE_14D', noSell: true, name: '👑 Chiến Giáp Đế Vương 14N', costKey: 'PEACE_14D_COST', fbCost: 20000, desc: '6 Giáp (85%) + 4 Phản Đòn suốt 14 ngày (độc quyền Siêu Rương VIP 3)!' },
      { id: 'SP_REFLECT7D', name: '⚡ Gói Phản Đòn 7N (4 Lần)', costKey: 'SP_REFLECT7D_COST', fbCost: 16000, desc: '4 lần Phản Đòn bí mật suốt 7 ngày (+3.400V/lần, Hũ +600V)!' },
      { id: 'SP_SPY_CHECK', name: '🕵️ Bùa Thủy - Mật Thám', costKey: 'SP_SPY_CHECK_COST', fbCost: 1600, desc: 'Kiểm tra trạng thái lộ mặt 72h + nút Xóa Dấu 24h (4kV).' }
    ]);
}

function getBaloUseBtnLabel_(id, useKind) {
  if (id === 'COMBO_TEN') return '👑 CÁCH MANG ẤN THIÊN ĐỈNH VÀO THI L1';
  if (id === 'COMBO_REV') return '⚖️ CÁCH MANG PHÁP ĐỈNH VÀO SỔ ĐEN';
  if (id === 'COMBO_PVP') return '⚔️ KÍCH HOẠT THẦN GIÁP 3N (72H) NGAY!';
  if (useKind === 'SIT') return '📖 XEM CÁCH DÙNG & NHẢY TỚI NƠI DÙNG';
  var map = {
    ITM2: '⚡ BẬT LINH ĐAN TẬP TRUNG (25 PHÚT)', ITM5: '⚡ RÚT 3 TỪ SỔ ĐEN', SP_DAIXA: '⚡ QUÉT SẠCH 100% SỔ ĐEN',
    SP_THUY3: '❄️ BẬT HOÃN THUẾ 72H', SP_THO1: '🪨 BẬT ẨN THÂN 72H', SP_THUY1: '🪞 SOI MẶT KẺ ĐÁNH LÉN 72H',
    SP_SPY_CHECK: '🕵️ GỌI MẬT THÁM CHECK LỘ MẶT', PEACE_1D: '🛡️ BẬT BÌNH AN 1N', PEACE_3D: '🛡️ BẬT BÌNH AN 3N',
    PEACE_7D: '🛡️ BẬT BÌNH AN 7N', PEACE_14D: '👑 KHOÁC CHIẾN GIÁP 14N', SP_REFLECT7D: '⚡ BẬT PHẢN ĐÒN 7N (4 LẦN)',
    SP_HOA3: '📢 PHÁT LOA TOÀN KHỐI 48H', SP_KIM1: '🗡️ CHỌN MỤC TIÊU & 3 TẦNG BƠM', SP_MOC1: '🌿 CHỌN BẠN HỌC CHUNG 48H',
    SP_MOC2: '💚 CHỌN BẠN CỨU SỔ ĐEN', SP_HOA1: '⚔️ CHỌN BẠN ĐẤU 1V1', SP_THO2: '🎭 CHỌN BẠN HÓA HÌNH VUI'
  };
  return map[id] || '⚡ SỬ DỤNG VẬT PHẨM NÀY';
}

function openBaloVltkModal(optTab) {
  AppState.inMarketModal = false;
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { renderPreviewLockedBaloModal(); return; }
  if (optTab) BaloVltkState.tab = optTab;
  var inv = (AppState.profile && AppState.profile.inventory) || {}, pv = AppState.pvpState || {};
  var cSt = (typeof getChestStateFE_ === 'function') ? getChestStateFE_(pv) : { daily: 0, dailyCap: 5, quest: 0, questCap: 5, tycoon: 0, vip2Bag: 0, vip3Bag: 0, keys: 0, streak: 0, l1HighStreak: 0, revFixWk: 0, vip2Used: 0, vip2Max: 2, vip3Used: 0, vip3Max: 1 };
  var allMeta = getBaloCatalog_(), ownedList = [], totItems = 0;
  allMeta.forEach(function (it) {
    var qty = parseInt(inv[it.id], 10) || 0;
    if (qty > 0) { totItems += qty; ownedList.push(Object.assign({}, it, { qty: qty, ic: ITEM_ICON_MAP_S16[it.id] || { img: 'it_itm1', el: 'study', elLbl: 'Vật Phẩm', useKind: 'NOW', fb: '✨', combo: '' } })); }
  });
  var totalChests = (cSt.daily || 0) + (cSt.quest || 0) + (cSt.vip2Bag || 0) + (cSt.vip3Bag || 0) + (cSt.tycoon || 0);
  var tab = BaloVltkState.tab || 'items';
  if (BaloVltkState.justBoughtId && ownedList.some(function (x) { return x.id === BaloVltkState.justBoughtId; })) BaloVltkState.selectedId = BaloVltkState.justBoughtId;

  var vipB = (typeof getClientVipInfo === 'function') ? getClientVipInfo() : { active: false, tier: 0 };
  var baloSm = (typeof s16ArtImg === 'function') ? s16ArtImg('ic_balo', 'sub-ic-sm', 'Balo', '') : '';
  var cpns = Array.isArray(inv._coupons) ? inv._coupons.filter(function (c) { return c && c.expMs > Date.now(); }) : [];
  var cpnBar = cpns.length ? ('<div class="neo-card" style="background:#fefce8;border-color:#d97706;padding:7px 10px;font-size:12px;font-weight:900;color:#9a3412;margin-bottom:8px;">🎟️ PHIẾU CO-PAY ĐANG CÓ (' + cpns.length + '): ' + cpns.map(function (c) { return 'Giảm -' + c.pct + '% [' + c.scope + '] (còn ' + Math.max(1, Math.ceil((c.expMs - Date.now()) / 3600000)) + 'h)'; }).join(' · ') + '</div>') : '';
  var topStrip = (vipB.active ? ('<div class="neo-card" style="background:#fef08a;color:#111;padding:8px 11px;font-size:12px;font-weight:900;margin-bottom:8px;">' + vipB.label + ' • -' + vipB.discPct + '% Chợ Đen (Còn ' + vipB.daysLeft + ' ngày)</div>') : '') + cpnBar +
    ((parseInt(inv._nickSwapCredit, 10) || 0) > 0 ? '<div class="neo-card" style="background:#fef2f2;border-color:#dc2626;padding:8px 11px;display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;"><b style="font-size:12px;color:#991b1b;">🔄 Phiếu Đổi Ngang: ' + fmtGold(inv._nickSwapCredit) + 'V</b><button class="btn btn-sm btn-red" data-act="openNickSwap">ĐỔI NGAY</button></div>' : '');

  var tabsHtml = '<div class="vltk-tabs">' +
    '<button class="btn btn-sm ' + (tab === 'items' ? 'btn-purple' : 'btn-dark') + '" data-act="baloTab" data-tab="items">' + baloSm + ' NGĂN 1: BÙA &amp; VẬT PHẨM (' + totItems + ' · ∞ Ô)</button>' +
    '<button class="btn btn-sm ' + (tab === 'chests' ? 'btn-yellow' : 'btn-dark') + '" data-act="baloTab" data-tab="chests">🎁 NGĂN 2: RƯƠNG (' + totalChests + ') &amp; CHÌA (' + (cSt.keys || 0) + ')</button></div>';

  var bodyHtml = '';
  if (tab === 'items') {
    var filt = BaloVltkState.filter || 'ALL';
    var fBar = '<div class="vltk-filters">' + [['ALL', 'Tất cả (' + ownedList.length + ')'], ['NOW', '⚡ Dùng Ngay'], ['SIT', '⚔️ Dùng Trong Thi/Sổ Đen'], ['COMBO', '🔥 Siêu Ghép 3']].map(function (f) { return '<button class="btn btn-sm ' + (filt === f[0] ? 'btn-yellow' : '') + '" data-act="baloFilt" data-f="' + f[0] + '">' + f[1] + '</button>'; }).join('') + '</div>';
    var shown = ownedList.filter(function (x) { return filt === 'NOW' ? x.ic.useKind === 'NOW' : (filt === 'SIT' ? x.ic.useKind === 'SIT' : (filt === 'COMBO' ? !!x.ic.combo : true)); });
    var selObj = shown.find(function (x) { return x.id === BaloVltkState.selectedId; }) || shown[0] || null;
    if (selObj) BaloVltkState.selectedId = selObj.id;
    var activeCombo = selObj && selObj.ic.combo ? selObj.ic.combo : '';
    if (!shown.length) {
      bodyHtml = fBar + '<div class="neo-card" style="text-align:center;padding:20px;font-weight:800;color:var(--muted);">Ngăn này trống! Ghé Chợ Đen mua đồ cất vào Balo nhé.</div><div style="margin-top:10px;">' + (typeof renderComboNudgeHtml === 'function' ? renderComboNudgeHtml('balo') : '') + '</div>';
    } else {
      var slotsHtml = shown.map(function (x) {
        var isSel = selObj && selObj.id === x.id, isNew = BaloVltkState.justBoughtId === x.id, isMate = !isSel && activeCombo && x.ic.combo === activeCombo;
        return '<div class="vltk-slot el-' + x.ic.el + (isSel ? ' sel' : '') + (isMate ? ' combo-lit' : '') + '" data-act="baloSel" data-id="' + x.id + '" title="' + escapeHtml(x.name) + '">' + (x.ic.el === 'super' ? '<span class="vltk-cb-dot" style="background:#dc2626;">👑</span>' : (x.ic.combo ? '<span class="vltk-cb-dot">★</span>' : '')) + (isNew ? '<span class="vltk-new-tag">MỚI</span>' : '') + s16ItemIconHtml(x.id, 'vltk-slot-img') + '<span class="vltk-qty">x' + x.qty + '</span></div>';
      }).join('');
      for (var pad = shown.length; pad < 8; pad++) slotsHtml += '<div class="vltk-slot" style="opacity:0.32;cursor:default;border-style:dashed;background:#fff;"></div>';
      var baseC = getRuleNum(selObj.costKey, selObj.fbCost || 1200), sellP = (typeof calcSellBackPriceFE === 'function') ? calcSellBackPriceFE(baseC) : Math.floor(baseC * 0.32);
      var useBtn = '<button class="btn ' + (selObj.ic.useKind === 'SIT' ? 'btn-blue' : 'btn-red') + '" style="width:100%;padding:11px;" data-act="useBaloAnyItem" data-id="' + selObj.id + '">' + getBaloUseBtnLabel_(selObj.id, selObj.ic.useKind) + '</button>';
      var guideHtml = (typeof renderKidGuideBoxHtml_ === 'function' && KID_GUIDES_S16[selObj.id]) ? renderKidGuideBoxHtml_(selObj.id, true) : ('<div style="font-size:13px;font-weight:700;color:#334155;">' + escapeHtml(selObj.desc) + '</div>');
      var sellRow = selObj.noSell ? '<div style="font-size:11.5px;font-weight:900;color:#c2410c;">👑 Siêu phẩm quý hiếm — giữ lại dùng cực mạnh!</div>' : ('<div class="vltk-sell-sep"><span style="font-size:11px;font-weight:800;color:#64748b;">Dư không dùng hết?</span><button class="btn btn-sm btn-yellow" data-act="sellBaloItem" data-id="' + selObj.id + '" data-name="' + escapeHtml(selObj.name) + '" data-val="' + sellP + '">💰 BÁN 1 CÁI (+' + fmtGold(sellP) + 'V)</button></div>');
      var inspHtml = '<div class="vltk-insp"><div class="vltk-insp-head"><div class="vltk-insp-art">' + s16ItemIconHtml(selObj.id, 'vltk-insp-img') + '</div><div style="flex:1;min-width:0;"><div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;"><span class="pill" style="background:#111;color:#facc15;font-size:10.5px;">' + escapeHtml(selObj.ic.elLbl) + '</span><span class="pill" style="background:#dcfce7;color:#166534;font-size:10.5px;">x' + selObj.qty + '</span></div><div style="font-size:15px;font-weight:900;color:#111;">' + escapeHtml(selObj.name) + '</div></div></div>' + guideHtml + useBtn + sellRow + '</div>';
      bodyHtml = fBar + '<div class="vltk-wrap"><div class="vltk-grid">' + slotsHtml + '</div>' + inspHtml + '</div><div style="margin-top:10px;">' + (typeof renderComboNudgeHtml === 'function' ? renderComboNudgeHtml('balo') : '') + '</div>';
    }
  } else {
    var gold = (AppState.profile && AppState.profile.gold) || 0, keyBase = getRuleNum('KEY_ROYAL_COST', 2400), cashV = getRuleNum('CHEST_QUEST_CASH', 600);
    var keyPr = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(keyBase, true, true, 'KEY_ROYAL').finalPrice : keyBase;
    var cV2 = getRuleNum('CHEST_VIP2_COST', 9000), cV3 = getRuleNum('CHEST_VIP3_COST', 20000);
    var v2Bag = cSt.vip2Bag || 0, v3Bag = cSt.vip3Bag || 0, tyBag = cSt.tycoon || 0;
    var v2Rem = Math.max(0, (cSt.vip2Max || 2) - (cSt.vip2Used || 0) - v2Bag), v3Rem = Math.max(0, (cSt.vip3Max || 1) - (cSt.vip3Used || 0) - v3Bag);

    var keyStrip = '<div class="neo-card" style="background:#faf5ff;border-color:#7c3aed;padding:9px 11px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<div style="display:flex;align-items:center;gap:8px;">' + s16ItemIconHtml('KEY_ROYAL', 'mkt-ic-img') + '<div><b style="font-size:13px;color:#581c87;">🗝️ CHÌA KHÓA RƯƠNG (x' + (cSt.keys || 0) + ')</b><div style="font-size:11.5px;font-weight:700;color:#475569;">Mở Rương Nhiệm Vụ săn đồ hiếm &amp; Phiếu Co-Pay 40–50%!</div></div></div>' +
      '<button class="btn btn-sm ' + (gold < keyPr ? 'btn-disabled' : 'btn-purple') + '" data-act="buyRoyalKey">🛒 MUA CHÌA (' + fmtGold(keyPr) + 'V)</button></div>';

    var cQuestCard = '<div class="neo-card" style="margin:0;background:#fefce8;border-color:#d97706;text-align:center;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_quest', 'chest-balo-img', 'Rương Nhiệm Vụ', '🟡') : '🟡') +
      '<div style="font-weight:900;font-size:13.5px;color:#9a3412;margin-top:4px;">🟡 RƯƠNG NHIỆM VỤ</div><div class="pill" style="background:#eab308;color:#111;margin:5px 0;">Đang có: ' + (cSt.quest || 0) + ' (Chỉ rơi từ học thật)</div>' +
      (cSt.quest > 0 ? '<button class="btn btn-sm btn-yellow" style="width:100%;margin-bottom:5px;" data-act="openQuestChestKey">' + (cSt.keys > 0 ? '🗝️ DÙNG 1 CHÌA MỞ' : ('🗝️ MUA CHÌA (' + fmtGold(keyPr) + 'V) & MỞ')) + '</button><button class="btn btn-sm" style="width:100%;font-size:11px;padding:4px;background:#fff;" data-act="openQuestChestCash">♻️ Bán nhanh (+' + fmtGold(cashV) + 'V)</button>' : '<div style="font-size:11.5px;font-weight:800;color:#78350f;">Học >=1 bài/N, Flashcard lần đầu hoặc 10/10 L1 để nhận miễn phí!</div>') + '</div>';

    var cTyCard = tyBag > 0 ? ('<div class="neo-card" style="margin:0;background:linear-gradient(155deg,#fef08a,#fed7aa);border-color:#dc2626;text-align:center;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_vip', 'chest-balo-img', 'Rương Đại Gia', '👑') : '👑') + '<div style="font-weight:900;font-size:13.5px;color:#b91c1c;margin-top:4px;">👑 RƯƠNG ĐẠI GIA (MỐC 30N)</div><div class="pill" style="background:#dc2626;color:#fef08a;margin:5px 0;">Đang có: x' + tyBag + ' (0 Chìa)</div><button class="btn btn-sm btn-red" style="width:100%;" data-act="openTycoonChest">🎁 MỞ NGAY (PHIẾU 40–50% + MẢNH COMBO)</button></div>') : '';

    var cVip2Card = '<div class="neo-card chest-vip2-card" style="margin:0;text-align:center;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_vip2', 'chest-balo-img', 'Rương Phú Hào VIP 2', '💎') : '💎') + '<div style="font-weight:900;font-size:13.5px;color:#581c87;margin-top:4px;">💎 RƯƠNG PHÚ HÀO (VIP 2)</div><div class="pill" style="background:#7c3aed;color:#fef08a;margin:5px 0;">Trong Balo: x' + v2Bag + '</div>' +
      (v2Bag > 0 ? '<button class="btn btn-sm btn-purple" style="width:100%;margin-bottom:5px;" data-act="openVipChestFromBalo" data-tier="VIP2">👑 MỞ NGAY (0 CHÌA)</button>' : '') +
      (vipB.tier >= 2 && v2Rem > 0 ? '<button class="btn btn-sm ' + (gold < cV2 ? 'btn-disabled' : 'btn-blue') + '" style="width:100%;" data-act="buyVipChest" data-tier="VIP2">🛒 MUA (' + fmtGold(cV2) + 'V)</button>' : '<button class="btn btn-sm btn-dark" style="width:100%;" data-act="openMarketTab" data-tab="lottery">' + (vipB.tier < 2 ? '🔒 CẦN VIP 2' : 'HẾT SUẤT HÔM NAY') + '</button>') + '</div>';

    var cVip3Card = '<div class="neo-card chest-vip3-card" style="margin:0;text-align:center;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('chest_vip', 'chest-balo-img', 'Siêu Rương Đế Vương VIP 3', '👑') : '👑') + '<div style="font-weight:900;font-size:13.5px;color:#9a3412;margin-top:4px;">👑 SIÊU RƯƠNG ĐẾ VƯƠNG (VIP 3)</div><div class="pill" style="background:#b91c1c;color:#fef08a;margin:5px 0;">Trong Balo: x' + v3Bag + '</div>' +
      (v3Bag > 0 ? '<button class="btn btn-sm btn-red" style="width:100%;margin-bottom:5px;" data-act="openVipChestFromBalo" data-tier="VIP3">👑 MỞ SIÊU RƯƠNG (0 CHÌA)</button>' : '') +
      (vipB.tier >= 3 && v3Rem > 0 ? '<button class="btn btn-sm ' + (gold < cV3 ? 'btn-disabled' : 'btn-yellow') + '" style="width:100%;" data-act="buyVipChest" data-tier="VIP3">🛒 MUA (' + fmtGold(cV3) + 'V)</button>' : '<button class="btn btn-sm btn-dark" style="width:100%;" data-act="openMarketTab" data-tab="lottery">' + (vipB.tier < 3 ? '🔒 ĐỘC QUYỀN VIP 3' : 'HẾT SUẤT HÔM NAY') + '</button>') + '</div>';

    var bagExpandH = (typeof renderChestBagExpandCardHtml_ === 'function') ? renderChestBagExpandCardHtml_(cSt, gold) : '';
    bodyHtml = bagExpandH + keyStrip + '<div class="vltk-chest-grid">' + cQuestCard + cTyCard + cVip2Card + cVip3Card + '</div>';
  }
  var footBtn = (tab === 'chests') ? '<button class="btn btn-sm btn-yellow" data-act="openMarketTab" data-tab="lottery">🎁 SANG TAB 5 RƯƠNG &amp; QUỸ</button>' : '<button class="btn btn-sm btn-yellow" data-act="openMarket">🏪 SANG CHỢ ĐEN MUA THÊM</button>';
  AppUI.openModal('BALO HÀNH TRANG (' + totItems + ' MÓN · ' + totalChests + ' RƯƠNG)', topStrip + tabsHtml + bodyHtml, '#581c87', '#fef08a', footBtn, 'ic_balo');
  BaloVltkState.justBoughtId = '';
}

function renderMiniBaloStripHtml_(ctx) {
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) return '';
  var inv = (AppState.profile && AppState.profile.inventory) || {};
  var defs = ctx === 'l1_lobby'
    ? [{ id: 'COMBO_TEN', n: '👑 Ấn Thiên Đỉnh', tip: 'Tick bật bên dưới' }, { id: 'ITM1', n: '🔮 Gương Soi Đề', tip: 'Soi đề L1' }, { id: 'ITM2', n: '🍵 Linh Đan 25p', tip: 'Bật trước thi' }, { id: 'SP_KIM3', n: '🏅 Nhân Điểm 10', tip: 'Tick bật bên dưới' }, { id: 'SP_HOA2', n: '🔥 Giữ Chuỗi L1', tip: 'Tick bật bên dưới' }, { id: 'SP_THO3', n: '⏳ +45 Giây', tip: 'Dùng trong thi' }, { id: 'LOUPE', n: '🔍 Kính Lúp', tip: 'Soi chữ trong L1' }]
    : [{ id: 'COMBO_REV', n: '⚖️ Pháp Đỉnh', tip: 'Tick bật bên dưới' }, { id: 'ITM3', n: '🔔 Chuông Đỡ Phạt', tip: 'Đỡ 3 đòn sai' }, { id: 'LOUPE', n: '🔍 Kính Lúp', tip: 'Soi 2 chữ đầu' }, { id: 'ITM5', n: '📜 Thánh Chỉ', tip: 'Rút 3 từ' }, { id: 'SP_DAIXA', n: '📜 Đại Xá', tip: 'Quét 100% Sổ Đen' }, { id: 'SP_THUY3', n: '❄️ Hoãn Thuế 72h', tip: 'Đóng băng thuế' }];
  var owned = defs.filter(function (d) { return (parseInt(inv[d.id], 10) || 0) > 0; });
  if (!owned.length) return '';
  return '<div class="mini-balo-bar"><div style="font-size:11.5px;font-weight:900;color:#581c87;margin-bottom:5px;">🎒 MINI-BALO ĐANG CÓ (BẤM DÙNG):</div><div class="mini-balo-row">' + owned.map(function (d) { return '<div class="mini-balo-chip" data-act="useBaloAnyItem" data-id="' + d.id + '">' + s16ItemIconHtml(d.id, '') + '<div><div>' + escapeHtml(d.n) + ' <span style="color:#dc2626;">x' + inv[d.id] + '</span></div><div style="font-size:10px;color:#475569;">' + escapeHtml(d.tip) + '</div></div></div>'; }).join('') + '</div></div>';
}
function handleBaloVltkClick(act, el) {
  if (act === 'baloTab') { BaloVltkState.tab = el.getAttribute('data-tab') || 'items'; openBaloVltkModal(); return true; }
  if (act === 'baloFilt') { BaloVltkState.filter = el.getAttribute('data-f') || 'ALL'; BaloVltkState.selectedId = ''; openBaloVltkModal(); return true; }
  if (act === 'baloSel') { BaloVltkState.selectedId = el.getAttribute('data-id') || ''; openBaloVltkModal(); return true; }
  return false;
}
