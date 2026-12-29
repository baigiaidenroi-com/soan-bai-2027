// FILE: js_economy_ui.js | S16 V9.0 (VIP 30N, Flash Max 35%, Gift 0-VIP, Loupe L1+BB, Upsale 2x)
function showVipCelebrateOverlay(tierId, msg) {
  if (AppState.liteMode) { AppUI.alert('👑 KÍCH HOẠT VIP THÀNH CÔNG!', msg, 'TUYỆT VỜI!'); return; }
  var tNum = tierId === 'VIP3' ? 3 : (tierId === 'VIP2' ? 2 : 1);
  var meta = {
    1: { icon: '🥉', title: 'VIP 1 — ẤN TÍN ĐỒNG (30 NGÀY)', bg: 'radial-gradient(circle,#9a3412 0%,#431407 55%,#0c0a09 100%)', border: '#fb923c', clr: '#ffedd5', tag: '🔥 -15% SHOP · +2 Ô RƯƠNG · -25% PHÍ KHO · TẶNG 1 GƯƠNG' },
    2: { icon: '🥈', title: 'VIP 2 — KIM BÀI BẠC (30 NGÀY)', bg: 'radial-gradient(circle,#334155 0%,#0f172a 60%,#020617 100%)', border: '#e2e8f0', clr: '#f1f5f9', tag: '⚡ -25% SHOP · +4 Ô RƯƠNG · -45% PHÍ KHO · MỞ RƯƠNG PHÚ HÀO' },
    3: { icon: '👑', title: 'VIP 3 — HOÀNG KIM ĐẾ VƯƠNG (30 NGÀY)', bg: 'radial-gradient(circle,#ca8a04 0%,#78350f 55%,#1c1917 100%)', border: '#facc15', clr: '#fef9c3', tag: '👑 -35% SHOP · +6 Ô RƯƠNG · -65% PHÍ KHO · SIÊU RƯƠNG ĐẾ VƯƠNG' }
  }[tNum];
  var old = document.getElementById('s16VipOv'); if (old) old.remove();
  var ov = document.createElement('div'); ov.id = 's16VipOv';
  ov.style.cssText = 'position:fixed;inset:0;background:' + meta.bg + ';z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;';
  ov.innerHTML = '<div style="max-width:520px;width:100%;border:5px solid ' + meta.border + ';border-radius:22px;padding:28px 22px;text-align:center;background:rgba(0,0,0,0.45);box-shadow:0 0 42px ' + meta.border + ';">' +
    '<div style="font-size:84px;line-height:1;margin-bottom:10px;">' + meta.icon + '</div>' +
    '<div class="vip-crest vip-crest-' + tNum + '" style="font-size:18px;padding:8px 18px;margin-bottom:12px;">✨ ' + meta.title + ' ✨</div>' +
    '<div style="font-size:12.5px;font-weight:900;color:#facc15;margin-bottom:12px;">' + meta.tag + '</div>' +
    '<div style="font-size:15px;font-weight:800;line-height:1.55;color:' + meta.clr + ';margin-bottom:20px;">' + escapeHtml(msg) + '</div>' +
    '<button id="s16VipOkBtn" class="btn btn-yellow" style="padding:13px 28px;font-size:15px;border-color:#fff;">🎉 NHẬN QUYỀN LỰC VIP NGAY!</button></div>';
  document.body.appendChild(ov);
  if (typeof spawnGoldCoinRain === 'function') spawnGoldCoinRain(16);
  document.getElementById('s16VipOkBtn').onclick = function () { if (ov.parentNode) ov.remove(); };
}

function openGiftItemModal() {
  AppState.inMarketModal = false;
  var stus = (AppState.students || []).filter(function (s) { return s.id !== 'T11' && s.id !== AppState.studentId && s.status !== 'PAUSED'; });
  if (!stus.length && AppState.pvpState && Array.isArray(AppState.pvpState.targets)) {
    stus = AppState.pvpState.targets.map(function (t) { return { id: t.id, name: t.name }; });
  }
  var sOpts = stus.map(function (s) { return '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.name) + '</option>'; }).join('');
  var items = getSwapItemsListFE_();
  // V9.0: Tang qua KHONG ap dung giam VIP (allowVip: false) + 10% phi goi qua; cam tang Chia/Ruong/Bua cong
  var iOpts = items.map(function (it) {
    var tot = it.c + Math.max(100, Math.round(it.c * 0.10));
    return '<option value="' + it.id + '">' + escapeHtml(it.n) + ' — Tổng ' + fmtGold(tot) + 'V (Giá gốc + 10% gói quà)</option>';
  }).join('');
  var body = '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;font-size:12.5px;font-weight:800;color:#166534;">🎁 Mua vật phẩm học tập tặng thẳng vào Balo bạn thân (áp dụng giá gốc, không giảm VIP + 10% phí đóng gói; cấm tặng Chìa/Rương/Bùa công)!</div>' +
    '<label style="font-size:12px;font-weight:900;">1. Chọn bạn nhận quà:</label><select id="s16GiftTarget" class="inp" style="margin:4px 0 10px 0;">' + sOpts + '</select>' +
    '<label style="font-size:12px;font-weight:900;">2. Chọn vật phẩm tặng (0 giảm VIP + 10% phí gói):</label><select id="s16GiftItem" class="inp" style="margin:4px 0 10px 0;">' + iOpts + '</select>' +
    '<label style="font-size:12px;font-weight:900;">3. Lời nhắn gửi bạn:</label><input id="s16GiftNote" class="inp" maxlength="80" style="margin-top:4px;margin-bottom:8px;" placeholder="Chúc bạn thi 10 điểm nhé!">' +
    '<label style="display:flex;align-items:center;gap:6px;font-weight:900;font-size:12.5px;cursor:pointer;"><input type="checkbox" id="s16GiftAnon" style="width:17px;height:17px;"> 🕵️ Ẩn danh vĩnh viễn (Soi Mặt không bao giờ soi ra ân nhân!)</label>';
  AppUI.openModal('🎁 MUA ĐỒ TẶNG BẠN THÂN', body, '#16a34a', '#fff', '<button class="btn btn-green" style="width:100%;" data-act="submitGiftItem">🎁 GÓI QUÀ &amp; GỬI NGAY!</button>');
}

function todayCompactVnFE_() {
  var d = new Date(Date.now() + 7 * 3600000);
  return d.getUTCFullYear() + String(d.getUTCMonth() + 1).padStart(2, '0') + String(d.getUTCDate()).padStart(2, '0');
}
function getDailyBoughtCntFE(itemId) {
  var inv = (AppState.profile && AppState.profile.inventory) || {};
  return parseInt(inv['_db_' + itemId + '_' + todayCompactVnFE_()], 10) || 0;
}
function runOptimisticShopBuy(el, itemId, costKey, fbCost, payload, addBalo) {
  var p = AppState.profile; if (!p) return;
  if (itemId === 'ITM1' || itemId === 'ITM2' || itemId === 'SP_KIM2') {
    var bLim = itemId === 'SP_KIM2' ? 2 : (itemId === 'ITM1' ? getRuleNum('ITM1_MAX_DAY', 3) : 3), bought = getDailyBoughtCntFE(itemId);
    if (bought >= bLim) { AppUI.toast('⛔ Món này hôm nay bạn đã mua đủ ' + bLim + '/' + bLim + ' cái rồi!'); return; }
  }
  var allowV = (itemId !== 'SP_MOC2' && itemId !== 'SP_HOA1'), baseC = getRuleNum(costKey, fbCost);
  var pr = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(baseC, allowV, allowV, itemId) : { finalPrice: baseC, usedFlash: false, flashKey: '' };
  if ((p.gold || 0) < pr.finalPrice) { AppUI.toast('Không đủ ' + fmtGold(pr.finalPrice) + ' Vàng!'); return; }
  var prevGold = p.gold, prevInv = JSON.parse(JSON.stringify(p.inventory || {}));
  p.gold = prevGold - pr.finalPrice; p.inventory = p.inventory || {};
  if (addBalo) p.inventory[itemId] = (parseInt(p.inventory[itemId], 10) || 0) + 1;
  if (itemId === 'ITM1' || itemId === 'ITM2' || itemId === 'SP_KIM2') { var dk = '_db_' + itemId + '_' + todayCompactVnFE_(); p.inventory[dk] = (parseInt(p.inventory[dk], 10) || 0) + 1; }
  if (pr.usedFlash && pr.flashKey) p.inventory[pr.flashKey] = 1;
  spawnBuyWowFx(el, -pr.finalPrice, addBalo ? '🎒 +1' : '✨');
  renderCurrentScreen();
  if (document.getElementById('s16ModalOv').classList.contains('show') && AppState.inMarketModal) renderMarketBody();
  ApiClient.post(payload).then(function (res) {
    if (res && res.status === 'ok') { syncGoldAndInvFromRes(res); AppUI.toast(res.message); renderCurrentScreen(); if (document.getElementById('s16ModalOv').classList.contains('show') && AppState.inMarketModal) renderMarketBody(); }
    else { p.gold = prevGold; p.inventory = prevInv; AppUI.toast((res && res.message) || 'Giao dịch bị từ chối — đã hoàn số dư!'); renderCurrentScreen(); if (document.getElementById('s16ModalOv').classList.contains('show') && AppState.inMarketModal) renderMarketBody(); }
  }).catch(function () { p.gold = prevGold; p.inventory = prevInv; AppUI.toast('Mạng yếu — chưa lưu giao dịch mua!'); renderCurrentScreen(); if (document.getElementById('s16ModalOv').classList.contains('show') && AppState.inMarketModal) renderMarketBody(); });
}

function calcSellBackPriceFE(baseCost) {
  var base = Math.max(0, Math.round(parseFloat(baseCost) || 0));
  var maxDisc = Math.max(35, getRuleNum('VIP3_DISC_PCT', 35), getRuleNum('FLASH_SALE_DISC_PCT', 35));
  var floorBuy = Math.round(base * (100 - Math.min(50, maxDisc)) / 100);
  return Math.max(50, Math.floor((floorBuy * 0.50) / 10) * 10);
}
function spawnBuyWowFx(btnEl, goldDelta, badgeTxt) {
  if (AppState.liteMode) return;
  try {
    var rect = (btnEl && btnEl.getBoundingClientRect) ? btnEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 40, height: 24 };
    var cx = rect.left + rect.width / 2, cy = rect.top;
    if (goldDelta) {
      var fl = document.createElement('div'), isPos = goldDelta > 0;
      fl.textContent = (isPos ? '+' : '') + fmtGold(goldDelta) + ' V';
      fl.style.cssText = 'position:fixed;left:' + Math.round(cx) + 'px;top:' + Math.round(cy - 6) + 'px;transform:translate(-50%,0);z-index:99999;pointer-events:none;font-size:18px;font-weight:900;padding:4px 11px;border-radius:10px;border:3px solid #111;box-shadow:3px 3px 0 #111;background:' + (isPos ? '#22c55e;color:#fff;' : '#fef08a;color:#dc2626;');
      document.body.appendChild(fl);
      if (fl.animate) fl.animate([{ transform: 'translate(-50%,0) scale(0.8)', opacity: 1 }, { transform: 'translate(-50%,-56px) scale(1.18)', opacity: 1, offset: 0.65 }, { transform: 'translate(-50%,-88px) scale(0.95)', opacity: 0 }], { duration: 1050, easing: 'ease-out', fill: 'forwards' });
      setTimeout(function () { if (fl.parentNode) fl.remove(); }, 1100);
    }
    var balo = document.getElementById('s16TopBaloBtn');
    if (badgeTxt && balo) {
      var br = balo.getBoundingClientRect(), fly = document.createElement('div');
      fly.textContent = badgeTxt;
      fly.style.cssText = 'position:fixed;left:' + Math.round(cx) + 'px;top:' + Math.round(cy) + 'px;z-index:99998;pointer-events:none;background:#7c3aed;color:#fef08a;border:2.5px solid #111;border-radius:20px;padding:4px 10px;font-size:12px;font-weight:900;box-shadow:3px 3px 0 #111;';
      document.body.appendChild(fly);
      if (fly.animate) fly.animate([{ left: Math.round(cx) + 'px', top: Math.round(cy) + 'px', transform: 'scale(1.15)', opacity: 1 }, { left: Math.round(br.left + 8) + 'px', top: Math.round(br.top + 4) + 'px', transform: 'scale(0.55)', opacity: 0.25 }], { duration: 680, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' });
      setTimeout(function () { if (fly.parentNode) fly.remove(); }, 720);
    }
  } catch (e) {}
}

var _nickSwapCart = {};
function getClientVipInfo() {
  var inv = (AppState.profile && AppState.profile.inventory) || {};
  var tier = parseInt(inv._vipTier, 10) || 0, exp = parseInt(inv._vipExp, 10) || 0;
  if (tier < 1 || tier > 3 || exp <= Date.now()) return { tier: 0, expMs: 0, active: false, discPct: 0, label: '' };
  var disc = tier === 3 ? getRuleNum('VIP3_DISC_PCT', 35) : (tier === 2 ? getRuleNum('VIP2_DISC_PCT', 25) : getRuleNum('VIP1_DISC_PCT', 15));
  var lbl = tier === 3 ? '🥇 VIP 3 ĐẾ VƯƠNG' : (tier === 2 ? '🥈 VIP 2 BẠC' : '🥉 VIP 1 ĐỒNG');
  return { tier: tier, expMs: exp, active: true, discPct: disc, label: lbl, daysLeft: Math.max(1, Math.ceil((exp - Date.now()) / 86400000)) };
}
function getFlashDealsForSlotFE_(dKey, slotNum) {
  var seed = (parseInt(String(dKey || '20261225').slice(-6), 10) || 1) + (slotNum === 2 ? 17 : 0);
  var p1 = ['ITM1', 'ITM2', 'SP_KIM3', 'SP_HOA2', 'SP_THO3'], p2 = ['PEACE_3D', 'SP_KIM1', 'SP_KIM2', 'SP_REFLECT7D', 'SP_THUY3'], p3 = ['KEY_ROYAL', 'SP_DAIXA', 'SP_HOA3', 'PEACE_7D', 'LOUPE'];
  var map = {};
  map[p1[seed % p1.length]] = slotNum === 2 ? 35 : 30;
  map[p2[(seed * 3 + 1) % p2.length]] = slotNum === 2 ? 35 : 30;
  map[p3[(seed * 5 + 2) % p3.length]] = 35;
  return map;
}
function getFlashSaleStateFE_() {
  var vn = new Date(Date.now() + 7 * 3600000), h = vn.getUTCHours(), m = vn.getUTCMinutes(), tot = h * 60 + m;
  var dKey = todayCompactVnFE_(), on = Number(AppState.rules.FLASH_SALE_ON) !== 0;
  if (!on) return { active: false, slotNum: 0, slot: '', slotKey: '', deals: {}, nextSlot: '', nextDeals: {} };
  if (tot >= 17 * 60 + 30 && tot <= 19 * 60) return { active: true, slotNum: 1, slot: '17h30–19h00', slotKey: dKey + '_S1', deals: getFlashDealsForSlotFE_(dKey, 1), nextSlot: '19h30–21h00', nextDeals: getFlashDealsForSlotFE_(dKey, 2) };
  if (tot >= 19 * 60 + 30 && tot <= 21 * 60) return { active: true, slotNum: 2, slot: '19h30–21h00', slotKey: dKey + '_S2', deals: getFlashDealsForSlotFE_(dKey, 2), nextSlot: '17h30 ngày mai', nextDeals: {} };
  var nextN = tot < 17 * 60 + 30 ? 1 : (tot < 19 * 60 + 30 ? 2 : 1);
  var nextDKey = tot > 21 * 60 ? (function () { var t = new Date(Date.now() + 31 * 3600000); return t.getUTCFullYear() + String(t.getUTCMonth() + 1).padStart(2, '0') + String(t.getUTCDate()).padStart(2, '0'); })() : dKey;
  return { active: false, slotNum: 0, slot: '', slotKey: '', deals: {}, nextSlot: nextN === 1 ? (tot > 21 * 60 ? '17h30 ngày mai' : '17h30 hôm nay') : '19h30 hôm nay', nextDeals: getFlashDealsForSlotFE_(nextDKey, nextN) };
}
function getEffectivePriceFE(baseCost, allowVip, allowFlash, itemId) {
  var base = Math.max(0, Math.round(parseFloat(baseCost) || 0)), inv = (AppState.profile && AppState.profile.inventory) || {};
  var vip = allowVip ? getClientVipInfo() : { active: false, discPct: 0 };
  var fs = allowFlash ? getFlashSaleStateFE_() : { active: false, slotKey: '', deals: {} };
  var idU = String(itemId || '').toUpperCase(), dealPct = (fs.active && idU && fs.deals[idU]) ? fs.deals[idU] : 0;
  var fsKey = idU ? ('_fs_' + fs.slotKey + '_' + idU) : '', fsCan = dealPct > 0 && !inv[fsKey];
  var fsPct = fsCan ? Math.min(35, dealPct) : 0;
  var bestPct = Math.min(35, Math.max(vip.discPct, fsPct)), usedFlash = fsCan && fsPct > 0 && fsPct >= vip.discPct;
  var fin = Math.round(base * (100 - bestPct) / 100);
  return { base: base, finalPrice: fin, discPct: bestPct, usedFlash: usedFlash, flashKey: usedFlash ? fsKey : '', saved: base - fin };
}
function fmtPriceTagFE(baseCost, allowVip, allowFlash, itemId) {
  var p = getEffectivePriceFE(baseCost, allowVip, allowFlash, itemId);
  if (p.usedFlash && p.finalPrice < p.base) return '<div style="line-height:1.15;"><div><s style="color:#64748b;font-size:12px;">' + fmtGold(p.base) + 'V</s> <b style="color:#dc2626;font-size:19px;">' + fmtGold(p.finalPrice) + 'V</b> <span class="pill hot-badge-wow" style="background:#dc2626;color:#fef08a;">🔥 -' + p.discPct + '%</span></div></div>';
  if (p.discPct > 0 && p.finalPrice < p.base) return '<s style="color:#94a3b8;font-size:12px;">' + fmtGold(p.base) + '</s> <b style="color:#dc2626;font-size:16px;">' + fmtGold(p.finalPrice) + 'V</b> <span class="pill" style="background:#fef08a;color:#9a3412;">-' + p.discPct + '%</span>';
  return '<b style="color:#b45309;font-size:15.5px;">' + fmtGold(p.base) + ' V</b>';
}

function getSwapItemsListFE_() {
  return [
    { id: 'ITM1', n: '🔮 Gương Soi Đề', c: getRuleNum('ITM1_COST', 2400) },
    { id: 'ITM2', n: '🍵 Linh Đan Tập Trung 25p', c: getRuleNum('ITM2_COST', 5000) },
    { id: 'ITM3', n: '🔔 Chuông Đỡ Phạt', c: getRuleNum('ITM3_COST', 1600) },
    { id: 'ITM4', n: '❄️ Bùa Ngưng Đọng', c: getRuleNum('ITM4_COST', 4000) },
    { id: 'ITM5', n: '📜 Thánh Chỉ Ân Xá', c: getRuleNum('ITM5_COST', 5000) },
    { id: 'LOUPE', n: '🔍 Kính Lúp Soi Chữ', c: getRuleNum('LOUPE_COST', 1200) },
    { id: 'SP_KIM3', n: '🏅 Bùa Kim - Nhân Điểm 10', c: getRuleNum('SP_KIM3_COST', 2000) },
    { id: 'SP_HOA2', n: '🔥 Bùa Hỏa - Giữ Chuỗi L1', c: getRuleNum('SP_HOA2_COST', 2400) },
    { id: 'SP_THO3', n: '⏳ Bùa Thổ - Thêm 45 Giây', c: getRuleNum('SP_THO3_COST', 2000) },
    { id: 'SP_THUY3', n: '❄️ Bùa Thủy - Hoãn Thuế 72h', c: getRuleNum('SP_THUY3_COST', 2000) }
  ];
}

function openNickSwapModal() {
  var inv = (AppState.profile && AppState.profile.inventory) || {}, cred = parseInt(inv._nickSwapCredit, 10) || 0;
  if (cred <= 0) { AppUI.toast('Bạn chưa có Phiếu Đổi Ngang nào!'); return; }
  var list = getSwapItemsListFE_(), used = 0; list.forEach(function (it) { used += (parseInt(_nickSwapCart[it.id], 10) || 0) * it.c; });
  var rem = cred - used;
  var rows = list.map(function (it) {
    var q = parseInt(_nickSwapCart[it.id], 10) || 0;
    return '<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border:2px solid #111;border-radius:8px;margin-bottom:6px;background:' + (q ? '#fef9c3' : '#fff') + ';color:#111;"><div><b style="font-size:12px;">' + escapeHtml(it.n) + '</b><div style="font-size:11px;color:#b45309;font-weight:800;">' + fmtGold(it.c) + ' V/món</div></div><div style="display:flex;align-items:center;gap:6px;"><button class="btn btn-sm" data-act="swapSub" data-id="' + it.id + '">-</button><b style="min-width:20px;text-align:center;">' + q + '</b><button class="btn btn-sm btn-yellow" ' + (rem < it.c ? 'disabled' : '') + ' data-act="swapAdd" data-id="' + it.id + '">+</button></div></div>';
  }).join('');
  AppUI.openModal('ĐỔI NGANG VẬT PHẨM CHỢ ĐEN', '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:900;margin-bottom:8px;"><span>Đã chọn: <b style="color:#2563eb;">' + fmtGold(used) + 'V</b></span><span>Còn dư: <b style="color:#16a34a;">' + fmtGold(rem) + 'V</b></span></div>' + rows, '#0f172a', '#facc15', '<button class="btn btn-green" style="width:100%;" ' + (used <= 0 || used > cred ? 'disabled' : '') + ' data-act="submitNickSwap">XÁC NHẬN NHẬN VÀO BALO</button>');
}
function openAuctionBidModal() {
  var minB = getRuleNum('AUCTION_MIN_BID', 20000), gold = (AppState.profile && AppState.profile.gold) || 0;
  AppUI.openModal('PHIẾU ĐẤU GIÁ KÍN CUỐI THÁNG', '<div class="neo-card" style="background:#fffbeb;border-color:#d97706;font-size:12px;font-weight:800;">🔨 Tối thiểu <b>' + fmtGold(minB) + 'V</b> (Ví bạn: ' + fmtGold(gold) + 'V). Không trúng hoàn 90%!</div><input id="s16AucBidInp" type="number" class="inp" min="' + minB + '" step="1000" value="' + minB + '">', '#b45309', '#fff', '<button class="btn btn-red" style="width:100%;" data-act="submitAuctionBid">BỎ PHIẾU ĐẤU GIÁ KÍN</button>');
}
function openPerkFormModal_(pkId) {
  var html = '', title = '';
  if (pkId === 'PERK_NICK') { title = 'ĐỔI BIỆT DANH HOÀNG CUNG (30 NGÀY)'; html = '<input id="s16PerkInp1" class="inp" maxlength="24" placeholder="Nhập biệt danh muốn khóa...">'; }
  else if (pkId === 'PERK_ALLY') {
    title = 'CỨU BỒ ĐỒNG ĐỘI (-50% VIẾT PHẠT)';
    var stus = (AppState.students || []).filter(function (s) { return s.id !== 'T11' && s.id !== AppState.studentId && s.status !== 'PAUSED'; });
    html = '<select id="s16PerkTarget" class="inp" style="margin-bottom:8px;">' + stus.map(function (s) { return '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.name) + '</option>'; }).join('') + '</select><input id="s16PerkInp1" class="inp" maxlength="80" style="margin-bottom:8px;" placeholder="Lời nhắn tặng bạn..."><label style="display:flex;align-items:center;gap:6px;font-weight:900;font-size:12.5px;"><input type="checkbox" id="s16PerkAnon"> 🕵️ Ẩn danh vĩnh viễn</label>';
  } else {
    var isSeat = pkId === 'PERK_SEAT'; title = isSeat ? 'CHỌN CHỖ NGỒI VIP 1 TUẦN' : 'GIẢM 50% DÒNG VIẾT PHẠT';
    html = '<input id="s16PerkInp1" class="inp" maxlength="100" placeholder="' + (isSeat ? 'VD: Bàn 2 dãy giữa...' : 'VD: Áp dụng cho Unit 7...') + '">';
  }
  AppUI.openModal(title, html, '#7c3aed', '#fff', '<button class="btn btn-green" style="width:100%;" data-act="submitPerkForm" data-pk="' + pkId + '">XÁC NHẬN ĐỔI</button>');
}
async function openAdminPerksModal() {
  AppUI.openModal('DUYỆT ĐẶC QUYỀN & ĐẤU GIÁ KÍN', '<div style="text-align:center;padding:20px;">Đang tải...</div>', '#7c3aed', '#fff', '');
  var r = await ApiClient.get('adminAction', { cmd: 'getAdminPerks' }, 20000);
  if (!r || r.status !== 'ok') { AppUI.toast((r && r.message) || 'Lỗi!'); return; }
  var vRows = (r.vouchers || []).map(function (v) { var done = v.state === 'APPROVED'; return '<tr style="background:' + (done ? '#f0fdf4' : '#fffbeb') + ';"><td>' + escapeHtml(v.time.substring(0, 16)) + '</td><td style="text-align:left;"><b>' + escapeHtml(v.studentId + ' - ' + v.studentName) + '</b></td><td style="text-align:left;"><b>' + escapeHtml(v.title) + '</b>' + (v.targetName ? (' → ' + escapeHtml(v.targetName)) : '') + '</td><td><b>' + fmtGold(v.cost) + 'V</b></td><td>' + (done ? 'ĐÃ TRAO' : '<button class="btn btn-sm btn-green" data-act="admApprovePerk" data-ev="' + escapeHtml(v.eventId) + '">DUYỆT</button>') + '</td></tr>'; }).join('') || '<tr><td colspan="5">Trống.</td></tr>';
  var bRows = (r.bids || []).map(function (b, idx) { return '<tr><td>#' + (idx + 1) + '</td><td style="text-align:left;"><b>' + escapeHtml(b.studentId + ' - ' + b.studentName) + '</b></td><td><b style="color:#dc2626;">' + fmtGold(b.amount) + 'V</b></td><td>' + escapeHtml(b.time.substring(0, 16)) + '</td></tr>'; }).join('') || '<tr><td colspan="4">Trống.</td></tr>';
  AppUI.openModal('DUYỆT ĐẶC QUYỀN & ĐẤU GIÁ KÍN (KHỐI ' + AppState.grade + ')', '<div class="neo-card"><b>1. PHIẾU ĐẶC QUYỀN</b><div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Lúc</th><th>HS</th><th>Đặc Quyền</th><th>Giá</th><th>TT</th></tr></thead><tbody>' + vRows + '</tbody></table></div></div><div class="neo-card"><b>2. ĐẤU GIÁ KÍN</b> ' + ((r.bids && r.bids.length) ? '<button class="btn btn-sm btn-red" data-act="admSettleAuction">CHỐT ĐẤU GIÁ</button>' : '') + '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>#</th><th>HS</th><th>Mức</th><th>Lúc</th></tr></thead><tbody>' + bRows + '</tbody></table></div></div>', '#7c3aed', '#fff', '');
}

async function handleEconomyClick(act, el) {
  var E_WRITES = { buyVip: 1, buyExtraItem: 1, submitAuctionBid: 1, submitPerkForm: 1, submitNickSwap: 1, examHotUpsale: 1, sellBaloItem: 1 };
  if (AppState.impersonating && AppState.impReadOnly && E_WRITES[act]) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
  if (act === 'buyVip') {
    var tid = el.getAttribute('data-tier'), costV = getRuleNum(tid + '_COST', tid === 'VIP3' ? 44000 : (tid === 'VIP2' ? 25000 : 11000));
    var invV = (AppState.profile && AppState.profile.inventory) || {}, cpns = Array.isArray(invV._coupons) ? invV._coupons.filter(function (c) { return c && c.expMs > Date.now() && (c.scope === 'VIP' || c.scope === 'ANY'); }) : [];
    var cpnV = cpns.length ? cpns[0] : null, payV = cpnV ? Math.round(costV * (100 - cpnV.pct) / 100) : costV;
    if (!(await AppUI.confirm('KÍCH HOẠT ' + tid + ' (30 NGÀY)', 'Đầu tư ' + fmtGold(payV) + 'V' + (cpnV ? (' (đã áp Phiếu Co-Pay -' + cpnV.pct + '%)') : '') + ' để kích hoạt 30 ngày quyền lợi VIP ngay lập tức?', 'KÍCH HOẠT NGAY', 'ĐỂ SAU'))) return true;
    el.disabled = true; el.textContent = '✨ ĐANG KÍCH HOẠT...';
    try {
      var rV = await ApiClient.post({ mode: 'economyAction', action: 'buyVip', studentId: AppState.studentId, tierId: tid, useCoupon: !!cpnV });
      if (rV && rV.status === 'ok') { syncGoldAndInvFromRes(rV); AppUI.closeModal(); renderCurrentScreen(); showVipCelebrateOverlay(tid, rV.message); refreshPvpFromServer(true); }
      else AppUI.toast((rV && rV.message) || 'Không đủ Vàng!');
    } finally { el.disabled = false; el.textContent = 'KÍCH HOẠT'; }
    return true;
  }
  if (act === 'buyExtraItem') {
    var eid = el.getAttribute('data-id');
    if (eid === 'SP_DAIXA') {
      var bbCnt = (AppState.profile && AppState.profile.blackbook && AppState.profile.blackbook.errors) ? AppState.profile.blackbook.errors.length : 0;
      if (!(await AppUI.confirm('📜 SẮC LỆNH ĐẠI XÁ', 'Quét sạch ' + bbCnt + ' từ Sổ Đen sang Sổ Tay Thù Vặt và ngưng thu thuế ngay?', 'DÙNG ĐẠI XÁ', 'THÔI'))) return true;
      var oldTxtE = el.textContent; el.disabled = true;
      try { var rE = await ApiClient.post({ mode: 'economyAction', action: 'buyExtraItem', studentId: AppState.studentId, itemId: eid }); if (rE && rE.status === 'ok') { syncGoldAndInvFromRes(rE); spawnBuyWowFx(el, rE.goldDelta, ''); AppUI.toast(rE.message); renderMarketBody(); renderCurrentScreen(); } else AppUI.toast((rE && rE.message) || 'Lỗi!'); } finally { el.disabled = false; el.textContent = oldTxtE; }
      return true;
    }
    runOptimisticShopBuy(el, eid, eid === 'LOUPE' ? 'LOUPE_COST' : 'STREAK_FIX_COST', eid === 'LOUPE' ? 1200 : 1500, { mode: 'economyAction', action: 'buyExtraItem', studentId: AppState.studentId, itemId: eid }, true);
    return true;
  }
  if (act === 'sellBaloItem') {
    var sId = el.getAttribute('data-id'), sName = el.getAttribute('data-name') || sId, sVal = parseInt(el.getAttribute('data-val'), 10) || 0;
    if (!(await AppUI.confirm('BÁN LẠI VẬT PHẨM', 'Bán lại 1 [' + sName + '] thu về +' + fmtGold(sVal) + 'V?', 'BÁN NGAY', 'GIỮ LẠI'))) return true;
    el.disabled = true;
    var rSl = await ApiClient.post({ mode: 'economyAction', action: 'sellBaloItem', studentId: AppState.studentId, itemId: sId, qty: 1 });
    if (rSl && rSl.status === 'ok') { syncGoldAndInvFromRes(rSl); spawnBuyWowFx(el, rSl.goldDelta, ''); AppUI.toast(rSl.message); openBaloModal(); renderCurrentScreen(); }
    else { el.disabled = false; AppUI.toast((rSl && rSl.message) || 'Lỗi!'); }
    return true;
  }
  if (act === 'openAuctionBid') { openAuctionBidModal(); return true; }
  if (act === 'submitAuctionBid') {
    var rAu = await ApiClient.post({ mode: 'economyAction', action: 'placeAuctionBid', studentId: AppState.studentId, bidAmount: parseInt((document.getElementById('s16AucBidInp') || {}).value, 10) || 0 });
    if (rAu && rAu.status === 'ok') { syncGoldAndInvFromRes(rAu); AppUI.closeModal(); await AppUI.alert('ĐẤU GIÁ KÍN', rAu.message); renderCurrentScreen(); } else AppUI.toast((rAu && rAu.message) || 'Lỗi!');
    return true;
  }
  if (act === 'buyPerk') { openPerkFormModal_(el.getAttribute('data-pk')); return true; }
  if (act === 'submitPerkForm') {
    var pk = el.getAttribute('data-pk'), inp1 = String((document.getElementById('s16PerkInp1') || {}).value || '').trim(), tgEl = document.getElementById('s16PerkTarget'), anP = document.getElementById('s16PerkAnon');
    var rPk = await ApiClient.post({ mode: 'economyAction', action: 'buyPerk', studentId: AppState.studentId, perkId: pk, nickname: inp1, note: inp1, targetId: tgEl ? tgEl.value : '', anonymous: !!(anP && anP.checked) });
    if (rPk && rPk.status === 'ok') { syncGoldAndInvFromRes(rPk); if (rPk.swapRequired) { _nickSwapCart = {}; await AppUI.alert('BIỆT DANH ĐÃ CÓ CHỦ', rPk.message, 'ĐỔI NGANG'); openNickSwapModal(); } else { AppUI.closeModal(); await AppUI.alert('ĐỔI ĐẶC QUYỀN', rPk.message); await refreshPvpFromServer(true); renderCurrentScreen(); } } else AppUI.toast((rPk && rPk.message) || 'Lỗi!');
    return true;
  }
  if (act === 'openGiftModal') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Tặng Quà'); return true; } openGiftItemModal(); return true; }
  if (act === 'submitGiftItem') {
    var gTg = (document.getElementById('s16GiftTarget') || {}).value || '', gIt = (document.getElementById('s16GiftItem') || {}).value || '', gNt = (document.getElementById('s16GiftNote') || {}).value || '', gAn = !!(document.getElementById('s16GiftAnon') && document.getElementById('s16GiftAnon').checked);
    el.disabled = true;
    try { var rGf = await ApiClient.post({ mode: 'economyAction', action: 'giftItemToFriend', studentId: AppState.studentId, targetId: gTg, itemId: gIt, note: gNt, anonymous: gAn }); if (rGf && rGf.status === 'ok') { syncGoldAndInvFromRes(rGf); AppUI.closeModal(); await AppUI.alert('🎁 TẶNG QUÀ THÀNH CÔNG!', rGf.message); renderCurrentScreen(); } else AppUI.toast((rGf && rGf.message) || 'Lỗi!'); } finally { el.disabled = false; }
    return true;
  }
  if (act === 'openNickSwap') { _nickSwapCart = {}; openNickSwapModal(); return true; }
  if (act === 'swapAdd' || act === 'swapSub') { var swId = el.getAttribute('data-id'); _nickSwapCart[swId] = Math.max(0, (parseInt(_nickSwapCart[swId], 10) || 0) + (act === 'swapAdd' ? 1 : -1)); openNickSwapModal(); return true; }
  if (act === 'submitNickSwap') {
    var arrSw = Object.keys(_nickSwapCart).filter(function (k) { return _nickSwapCart[k] > 0; }).map(function (k) { return { id: k, qty: _nickSwapCart[k] }; });
    var rSw = await ApiClient.post({ mode: 'economyAction', action: 'claimNickSwap', studentId: AppState.studentId, items: arrSw });
    if (rSw && rSw.status === 'ok') { syncGoldAndInvFromRes(rSw); _nickSwapCart = {}; AppUI.closeModal(); await AppUI.alert('ĐỔI NGANG THÀNH CÔNG', rSw.message); renderCurrentScreen(); } else AppUI.toast((rSw && rSw.message) || 'Lỗi!');
    return true;
  }
  // V9.0: Kinh Lup Soi Chu dung duoc ca o Thi L1 & So Den!
  if (act === 'useLoupe') {
    var exL = AppState.exam, invL = (AppState.profile && AppState.profile.inventory) || {};
    if (!exL || exL.checking || ((parseInt(invL.LOUPE, 10) || 0) <= (exL.loupeUsed || 0))) { AppUI.toast('Hết Kính Lúp trong Balo!'); return true; }
    exL.loupeUsed = (exL.loupeUsed || 0) + 1;
    var qL = exL.qs[exL.idx], rawEn = String(qL.en || '').replace(/[\*~]/g, '').split('/')[0].trim();
    var hEl = document.getElementById('s16SubHint');
    if (hEl) hEl.innerHTML = '<b style="color:#0f766e;">🔍 Kính Lúp: Bắt đầu bằng "' + escapeHtml(rawEn.substring(0, 2)) + '..." (' + rawEn.length + ' ký tự)</b>';
    speakText(rawEn, 'US'); el.remove(); return true;
  }
  if (act === 'examHotUpsale') {
    var exU = AppState.exam, uid = el.getAttribute('data-uid'), pU = AppState.profile; if (!exU || !pU) return true;
    var uCostK = uid === 'UPSALE_TIME' ? 'UPSALE_TIME_COST' : (uid === 'UPSALE_COMBO' ? 'UPSALE_COMBO_COST' : 'UPSALE_SHIELD_COST');
    var uFb = uid === 'UPSALE_TIME' ? 4000 : (uid === 'UPSALE_COMBO' ? 4800 : 3200);
    var uPr = getEffectivePriceFE(getRuleNum(uCostK, uFb), true, false, uid).finalPrice;
    if ((pU.gold || 0) < uPr) { AppUI.toast('Không đủ ' + fmtGold(uPr) + ' Vàng!'); return true; }
    pU.gold -= uPr; spawnBuyWowFx(el, -uPr, '');
    if (uid === 'UPSALE_TIME') { var addS = getRuleNum('SP_THO3_ADD_SEC', 45); exU.timeLeft += addS; var tE = document.getElementById('s16Timer'); if (tE) { tE.textContent = exU.timeLeft + 's'; tE.classList.remove('urgent'); } el.remove(); AppUI.toast('⏱️ +' + addS + ' giây (-' + fmtGold(uPr) + 'V)!'); }
    else if (uid === 'UPSALE_COMBO') { exU.combo = exU.lostCombo || exU.combo; if (exU.combo > exU.maxCombo) exU.maxCombo = exU.combo; exU.lostCombo = 0; el.outerHTML = '<div class="pill" style="background:#dcfce7;color:#166534;">✅ ĐÃ CỨU CHUỖI COMBO ' + exU.combo + '!</div>'; AppUI.toast('🔥 Đã cứu chuỗi Combo (-' + fmtGold(uPr) + 'V)!'); }
    else if (uid === 'UPSALE_SHIELD') { exU.useKimChung = true; el.outerHTML = '<div class="pill" style="background:#dcfce7;color:#166534;">🔔 ĐÃ BẬT CHUÔNG ĐỠ PHẠT (3 ĐÒN)!</div>'; AppUI.toast('🔔 Đã bật Chuông Đỡ Phạt (-' + fmtGold(uPr) + 'V)!'); }
    ApiClient.post({ mode: 'economyAction', action: 'hotUpsale', studentId: AppState.studentId, upsaleId: uid, assessmentId: exU.assessmentId || '' }).then(function (rUp) { if (rUp && rUp.status === 'ok') syncGoldAndInvFromRes(rUp); }).catch(function () {});
    return true;
  }
  if (act === 'admOpenPerks') { openAdminPerksModal(); return true; }
  if (act === 'admApprovePerk') { var rAp = await ApiClient.post({ mode: 'adminAction', cmd: 'approvePerk', eventId: el.getAttribute('data-ev') }); AppUI.toast((rAp && rAp.message) || 'Xong!'); openAdminPerksModal(); return true; }
  if (act === 'admSettleAuction') { if (!(await AppUI.confirm('CHỐT ĐẤU GIÁ KÍN', 'Chốt người cao nhất & hoàn 90% cho các bạn khác?'))) return true; var rSt = await ApiClient.post({ mode: 'adminAction', cmd: 'settleAuction' }); await AppUI.alert('KẾT QUẢ ĐẤU GIÁ', (rSt && rSt.message) || 'Lỗi!'); openAdminPerksModal(); return true; }
  return false;
}
