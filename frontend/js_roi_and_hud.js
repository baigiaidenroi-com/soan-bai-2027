// FILE: js_roi_and_hud.js | S16 V9.0 (Top 4-Slot HUD + Popover, 7-Step Bag, 7N/15N/30N ROI)
var RoiCalcState = { key: 'VIP2', bbWords: 10, l1PerMo: 10, pvpHitsWk: 4 };

// THANH TOP DUNG 4 O TREN 1 HANG: [Giap] | [Don/Kim Than] | [1 Buff nong + +N ▼] | [So Den]
function renderTopUnifiedStatusBarHtml_(p, pv, bf, vipD, isPrev) {
  if (isPrev) return '';
  var inv = (p && p.inventory) || {}, now = Date.now(), pvpOn = AppState.pvpAttackOn !== false && pv.pvpAttackOn !== false;
  var fCd = typeof fmtCountdownFE_ === 'function' ? fmtCountdownFE_ : function () { return ''; };
  var ps = bf.peaceShield, hasPeace = !!(ps && ps.hp > 0 && ps.expMs > now);

  var slot1 = !pvpOn
    ? '<button type="button" class="hud-chip hud-clean" data-act="openCharter">🕊️ Khối 6 Hòa Bình</button>'
    : (hasPeace
      ? '<button type="button" class="hud-chip hud-shield" data-act="openDefenseCenter" data-exp="' + ps.expMs + '">🛡️ Giáp ' + ps.hp + '/' + ps.maxHp + ' · <b class="s16-cd">' + fCd(ps.expMs) + '</b></button>'
      : '<button type="button" class="hud-chip hud-danger" data-act="openDefenseCenter">🛡️ Giáp 0/0</button>');

  var hitsT = parseInt(bf.hitsToday, 10) || 0, maxH = parseInt(bf.maxHitsProtect, 10) || 2;
  var slot2 = !pvpOn
    ? '<button type="button" class="hud-chip hud-vip" data-act="openRoiCalc" data-k="VIP' + (vipD && vipD.active ? vipD.tier : 1) + '">' + (vipD && vipD.active ? ('👑 VIP ' + vipD.tier + ' (-' + vipD.discPct + '%)') : '👑 Chưa VIP') + '</button>'
    : (bf.hocusUntil > now
      ? '<button type="button" class="hud-chip hud-gold" data-act="openDefenseCenter" data-exp="' + bf.hocusUntil + '">🎓 Học Bá · <b class="s16-cd">' + fCd(bf.hocusUntil) + '</b></button>'
      : (bf.hardProtectUntil > now
        ? '<button type="button" class="hud-chip hud-gold" data-act="openDefenseCenter" data-exp="' + bf.hardProtectUntil + '">✨ Kim Thân · <b class="s16-cd">' + fCd(bf.hardProtectUntil) + '</b></button>'
        : '<button type="button" class="hud-chip hud-neutral" data-act="openDefenseCenter">💥 Đòn: ' + hitsT + '/' + maxH + '</button>'));

  var extras = [];
  if (vipD && vipD.active) extras.push({ lbl: '👑 VIP ' + vipD.tier + ' (-' + vipD.discPct + '% · ' + vipD.daysLeft + 'N)', cls: 'hud-vip', actAttr: 'data-act="openRoiCalc" data-k="VIP' + vipD.tier + '"' });
  var elixExp = (p.farmState && (parseInt(p.farmState.elixirUntil, 10) || 0) > now) ? parseInt(p.farmState.elixirUntil, 10) : 0;
  if (elixExp) extras.push({ lbl: '🍵 Tập Trung · <b class="s16-cd">' + fCd(elixExp) + '</b>', cls: 'hud-green', exp: elixExp });
  if (bf.reflect7dUntil > now) extras.push({ lbl: '⚡ Phản Đòn 7N · <b class="s16-cd">' + fCd(bf.reflect7dUntil) + '</b>', cls: 'hud-purple', exp: bf.reflect7dUntil });
  if ((parseInt(inv.SP_KIM2, 10) || 0) > 0) extras.push({ lbl: '⚡ Bẫy Phản Đòn x' + inv.SP_KIM2, cls: 'hud-orange' });
  if (bf.taxFreezeUntil > now) extras.push({ lbl: '❄️ Hoãn Thuế · <b class="s16-cd">' + fCd(bf.taxFreezeUntil) + '</b>', cls: 'hud-cyan', exp: bf.taxFreezeUntil });
  if (bf.shieldUntil > now) extras.push({ lbl: '🪨 Ẩn Thân · <b class="s16-cd">' + fCd(bf.shieldUntil) + '</b>', cls: 'hud-slate', exp: bf.shieldUntil });
  if (bf.songTu && bf.songTu.expMs > now) extras.push({ lbl: '🌿 Học Chung (' + escapeHtml(bf.songTu.partnerName || '') + ')', cls: 'hud-green', exp: bf.songTu.expMs });
  if (bf.rescueBuff) extras.push({ lbl: '💚 Cứu Bạn 0 mất máu', cls: 'hud-green' });
  if (pv.guardState && pv.guardState.lv > 1) extras.push({ lbl: '⚔️ Vệ Sĩ Cấp ' + pv.guardState.lv + (pv.guardState.resting ? ' (Nghỉ)' : (' (+' + pv.guardState.l1Pct + '%)')), cls: pv.guardState.resting ? 'hud-slate' : 'hud-gold' });
  if (bf.prankPet && bf.prankPet.expMs > now) extras.push({ lbl: '🎭 Hóa Hình · <b class="s16-cd">' + fCd(bf.prankPet.expMs) + '</b>', cls: 'hud-danger', exp: bf.prankPet.expMs });
  if ((parseInt(inv.COMBO_TEN, 10) || 0) > 0) extras.push({ lbl: '👑 Ấn Thiên Đỉnh x' + inv.COMBO_TEN, cls: 'hud-gold', actAttr: 'data-act="openBalo"' });
  if ((parseInt(inv.COMBO_REV, 10) || 0) > 0) extras.push({ lbl: '⚖️ Pháp Đỉnh x' + inv.COMBO_REV, cls: 'hud-purple', actAttr: 'data-act="openBalo"' });
  if ((parseInt(inv.COMBO_PVP, 10) || 0) > 0) extras.push({ lbl: '⚔️ Thần Giáp x' + inv.COMBO_PVP, cls: 'hud-orange', actAttr: 'data-act="openBalo"' });

  var hot = extras[0], moreN = Math.max(0, extras.length - 1);
  var slot3 = hot
    ? '<button type="button" class="hud-chip ' + hot.cls + '" data-act="toggleHudMore">' + hot.lbl + (moreN ? (' · ✨ +' + moreN + ' ▼') : ' ▼') + '</button>'
    : '<button type="button" class="hud-chip hud-neutral" data-act="toggleHudMore">⚡ Buff: 0 · ✨ +0 ▼</button>';

  var bbLen = (p.blackbook && p.blackbook.errors) ? p.blackbook.errors.length : 0;
  var slot4 = bbLen === 0
    ? '<button type="button" class="hud-chip hud-clean" data-act="openBB">⚖️ Sổ Đen: 0</button>'
    : '<button type="button" class="hud-chip hud-danger" data-act="openBB">⚖️ Sổ Đen: ' + bbLen + ' từ</button>';

  var popItems = extras.map(function (it) {
    var tag = it.actAttr ? 'button type="button"' : 'span', end = it.actAttr ? '</button>' : '</span>';
    return '<' + tag + ' class="hud-chip ' + it.cls + '" ' + (it.actAttr || '') + (it.exp ? (' data-exp="' + it.exp + '"') : '') + '>' + it.lbl + end;
  }).join('') || '<span style="font-size:11.5px;color:#cbd5e1;font-weight:800;">Chưa bật Buff nào — ghé Chợ Đen hoặc Luyện Linh Vệ Sĩ!</span>';
  var vfNote = (pv.vaultFeeQuote && pv.vaultFeeQuote.fee > 0) ? '<span class="hud-chip hud-gold">' + escapeHtml(pv.vaultFeeQuote.notice) + '</span>' : '';

  return '<div class="s16-hud-wrap" id="s16TopHudStrip">' +
    '<div class="s16-hud-4">' + slot1 + slot2 + slot3 + slot4 + '</div>' +
    '<div id="s16HudMorePop" class="hud-more-pop' + (AppState.hudMoreOpen ? '' : ' hidden') + '">' + popItems + vfNote + '</div></div>';
}

// MO RONG KHO RUONG 7 NAC GIAM DAN (8k -> 7k -> 6k -> 4.4k -> 3k -> 2k -> 1.6k = 32kV len 25 o)
function renderChestBagExpandCardHtml_(cSt, gold) {
  var used = cSt.bagUsed !== undefined ? cSt.bagUsed : ((cSt.daily || 0) + (cSt.quest || 0) + (cSt.vip2Bag || 0) + (cSt.vip3Bag || 0));
  var cap = cSt.bagCap || 5, extra = cSt.bagExtra || 0, extraMax = cSt.bagExtraMax || 20, vipB = cSt.vipBagBonus || 0;
  var pct = Math.min(100, Math.round((used * 100) / Math.max(1, cap))), full = used >= cap;
  var nxt = cSt.nextExpand || null;
  var effCost = nxt ? ((typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(nxt.cost, true, false).finalPrice : nxt.cost) : 0;
  return '<div class="neo-card" style="background:' + (full ? '#fef2f2;border-color:#dc2626;' : '#f0fdf4;border-color:#16a34a;') + 'padding:9px 11px;margin-bottom:9px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
      '<b style="font-size:13px;color:' + (full ? '#b91c1c' : '#166534') + ';">📦 KHO RƯƠNG: ' + used + '/' + cap + ' Ô' + (full ? ' (ĐẦY!)' : '') + '</b>' +
      '<span class="pill" style="background:#1e3a8a;color:#fff;">Ngăn 1 Vật Phẩm: ∞ KHÔNG GIỚI HẠN</span></div>' +
    '<div style="font-size:11.5px;font-weight:700;color:#334155;margin:4px 0;">Mặc định 5 ô' + (vipB ? (' + VIP ' + vipB + ' ô') : '') + (extra ? (' + Đã mở ' + extra + '/' + extraMax + ' ô') : '') + ' · <b>Càng mở về sau càng rẻ!</b></div>' +
    '<div class="vltk-prog-track" style="margin-bottom:7px;"><div class="vltk-prog-fill" style="width:' + pct + '%;background:' + (full ? '#dc2626' : '#16a34a') + ';"></div></div>' +
    (!nxt ? '<div style="font-size:12px;font-weight:900;color:#15803d;">👑 Đã mở tối đa 7/7 nấc (+20 ô -> 25 ô cơ bản)!</div>'
      : '<button class="btn btn-sm ' + (gold < effCost ? 'btn-disabled' : 'btn-yellow') + '" style="width:100%;" data-act="expandChestBag" data-step="' + nxt.step + '" data-add="' + nxt.add + '" data-cost="' + effCost + '">🔥 MỞ NẤC ' + nxt.step + '/7 (+' + nxt.add + ' Ô → ' + nxt.capAfter + ' Ô · ' + fmtGold(effCost) + 'V)</button>') + '</div>';
}

function openDefenseCenterModal() {
  var p = AppState.profile || { gold: 0, inventory: {} }, pv = AppState.pvpState || {}, bf = pv.activeBuffs || {}, inv = p.inventory || {}, now = Date.now();
  var ps = bf.peaceShield, hasP = !!(ps && ps.hp > 0 && ps.expMs > now), fCd = typeof fmtCountdownFE_ === 'function' ? fmtCountdownFE_ : function () { return ''; };
  var hitsT = parseInt(bf.hitsToday, 10) || 0, maxH = parseInt(bf.maxHitsProtect, 10) || 2;
  var html =
    '<div class="neo-card" style="background:' + (hasP ? '#eff6ff;border-color:#2563eb;' : '#fef2f2;border-color:#dc2626;') + '">' +
      '<div style="font-size:14.5px;font-weight:900;color:' + (hasP ? '#1d4ed8' : '#b91c1c') + ';margin-bottom:4px;">' + (hasP ? ('🛡️ KHIÊN BÌNH AN: ' + ps.hp + '/' + ps.maxHp + ' LỚP GIÁP (' + (ps.blockPct || 70) + '% CHẶN)') : '⚠️ BẠN CHƯA BẬT KHIÊN BÌNH AN!') + '</div>' +
      '<div style="font-size:12.5px;font-weight:700;line-height:1.5;">' + (hasP ? ('• Còn hiệu lực: <b>' + fCd(ps.expMs) + '</b> · Khiên chỉ thủ PvP, khiên nhỏ vá +1 Giáp không đè khiên lớn.') : 'Ví >= 30.000V không Khiên dễ lên Mật Báo Giang Hồ nếu >= 100.000V!') + '</div></div>' +
    '<div class="neo-card" style="background:#fefce8;border-color:#ca8a04;font-size:12.5px;font-weight:700;line-height:1.55;">' +
      '<b>🎓 KIM THÂN HỌC BÁ 24H &amp; ✨ HỘ PHÁP 12H (ĐÒN HÔM NAY: ' + hitsT + '/' + maxH + '):</b><br>' +
      '• Học Bá 24h (>= 9.5đ L1 · 0V): <b>' + (bf.hocusUntil > now ? ('ĐANG BẬT (' + fCd(bf.hocusUntil) + ')') : 'Chưa kích hoạt') + '</b><br>' +
      '• Kim Thân Hộ Pháp 12h (2/2 đòn): <b>' + (bf.hardProtectUntil > now ? ('ĐANG BẬT (' + fCd(bf.hardProtectUntil) + ')') : 'Chưa kích hoạt') + '</b><br>' +
      '• ⚖️ <i>Luật Phá Giới:</i> Chủ động đi đánh bạn khác sẽ tự hủy lớp bất tử của chính bạn!</div>' +
    '<div class="neo-card" style="background:#f5f3ff;border-color:#7c3aed;font-size:12.5px;font-weight:700;line-height:1.55;">' +
      '<b>⚡ BẪY PHẢN ĐÒN &amp; BỔ TRỢ:</b><br>' +
      '• Gói Phản Đòn 7N: <b>' + (bf.reflect7dUntil > now ? ('ĐANG BẬT (' + fCd(bf.reflect7dUntil) + ')') : 'Chưa bật') + '</b> · Phản Đòn Balo: <b>x' + (parseInt(inv.SP_KIM2, 10) || 0) + '</b><br>' +
      '• Hoãn Thuế 72h: <b>' + (bf.taxFreezeUntil > now ? fCd(bf.taxFreezeUntil) : 'Không') + '</b> · Ẩn Thân 72h: <b>' + (bf.shieldUntil > now ? fCd(bf.shieldUntil) : 'Không') + '</b></div>';
  AppUI.openModal('🛡️ TRUNG TÂM PHÒNG THỦ & BẢO HỘ V9.0', html, '#0369a1', '#fff',
    '<button class="btn btn-sm btn-yellow" data-act="openMarketTab" data-tab="spells">🏪 MUA KHIÊN / PHẢN ĐÒN</button><button class="btn btn-sm btn-green" data-act="openCharter">🛡️ HIẾN CHƯƠNG</button>');
}

// BANG ROI 3 MOC (7 NGAY | 15 NGAY | 30 NGAY) CHO 100% VAT PHAM & VIP (CHUAN 10V=1d)
function calcItemRoi3Milestones_(key) {
  var p = AppState.profile || { gold: 80000 }, myGold = Math.max(40000, p.gold || 80000);
  var bb = Math.max(5, RoiCalcState.bbWords || 10), l1 = Math.max(4, RoiCalcState.l1PerMo || 10), hits = Math.max(2, RoiCalcState.pvpHitsWk || 4);
  var vip3Disc = getRuleNum('VIP3_DISC_PCT', 35);
  var mkRow = function (days, lossD, spendD, gainD, noVipDisc) {
    var loss = Math.round(lossD * days), sp = Math.round(spendD * days), gain = Math.round(gainD * days);
    var spV3 = noVipDisc ? sp : Math.round(sp * (100 - vip3Disc) / 100);
    return { days: days, loss: loss, spend: sp, net: gain - sp, netV3: gain - spV3 };
  };
  if (/^VIP[123]$/.test(key)) {
    var t = key === 'VIP3' ? 3 : (key === 'VIP2' ? 2 : 1);
    var cost = getRuleNum('VIP' + t + '_COST', t === 3 ? 44000 : (t === 2 ? 25000 : 11000));
    var disc = getRuleNum('VIP' + t + '_DISC_PCT', t === 3 ? 35 : (t === 2 ? 25 : 15));
    var gift = t === 3 ? 13200 : (t === 2 ? 7300 : 2400), moBasket = t === 3 ? 170000 : (t === 2 ? 120000 : 80000);
    var vCut = t === 3 ? 65 : (t === 2 ? 45 : 25), vFeeDay = myGold > 300000 ? Math.round((myGold - 300000) * 0.0018) : 0;
    var savePerDay = (moBasket * disc / 100) / 30 + (vFeeDay * vCut / 100);
    return {
      slider: 'l1', cat: 'GÓI VIP 30 NGÀY (GIẢM -' + disc + '% SHOP & -' + vCut + '% PHÍ KHO)',
      risk: 'Hạn gói VIP là 30 ngày. Chỉ nên mua khi bạn chi tiêu đều tay ở Chợ Đen / Mở Rương / Luyện Vệ Sĩ hoặc giữ ví > 300kV.',
      rows: [7, 15, 30].map(function (d) {
        var sp = Math.round(cost * (d / 30)), gn = Math.round(savePerDay * d + gift * (d / 30));
        return { days: d, loss: Math.round(savePerDay * d), spend: sp, net: gn - sp, netV3: gn - sp };
      })
    };
  }
  var taxRate = bb >= 10 ? getRuleNum('TAX_TIER2_PER_WORD', 250) : getRuleNum('TAX_PER_WORD_DAY', 150), taxDay = bb * taxRate;
  if (/^(SP_THUY3|ITM3|ITM5|SP_DAIXA|LOUPE|COMBO_REV|SP_MOC2)$/.test(key)) {
    var bCost = { SP_THUY3: 2000, ITM3: 1600, ITM5: 5000, SP_DAIXA: 24000, LOUPE: 1200, COMBO_REV: 4800, SP_MOC2: 2400 }[key] || 2000;
    var usesMo = key === 'SP_DAIXA' ? 1 : (key === 'ITM5' ? 2 : 5), noV = key === 'SP_MOC2';
    var lossD = taxDay + (bb * 600) / 30, spendD = (bCost * usesMo) / 30, gainD = lossD * (key === 'SP_DAIXA' ? 0.95 : 0.78);
    return {
      slider: 'bb', cat: 'SỔ ĐEN & CHỐNG THUẾ (' + bb + ' từ = -' + fmtGold(taxDay) + 'V/ngày)',
      risk: 'Diệt Sổ Đen xuống < 5 từ sẽ ngừng Thuế hoàn toàn (0V). Từ xóa bằng Thánh Chỉ / Đại Xá sẽ bị khảo lại sau 2–5 lần đăng nhập!',
      rows: [7, 15, 30].map(function (d) { return mkRow(d, lossD, spendD, gainD, noV); })
    };
  }
  if (/^(PEACE_1D|PEACE_3D|PEACE_7D|PEACE_14D|SP_KIM2|SP_REFLECT7D|SP_THO1|COMBO_PVP|TET_PA)$/.test(key)) {
    var pMap = { PEACE_1D: [2500, 12], PEACE_3D: [6000, 6], PEACE_7D: [12000, 4], PEACE_14D: [20000, 2], SP_KIM2: [2000, 8], SP_REFLECT7D: [16000, 3], SP_THO1: [9600, 3], COMBO_PVP: [10000, 4], TET_PA: [5000, 4] };
    var cfg = pMap[key] || [6000, 5], drainOne = Math.min(6000, Math.max(2500, Math.round(myGold * 0.06)));
    var lossD2 = (hits / 7) * drainOne, spendD2 = (cfg[0] * cfg[1]) / 30;
    var refD = /^(SP_KIM2|SP_REFLECT7D|COMBO_PVP)$/.test(key) ? ((hits / 7) * 3400) : 0;
    return {
      slider: 'pvp', cat: 'PHÒNG THỦ & BẪY PHẢN ĐÒN (Ví ' + fmtGold(myGold) + 'V)',
      risk: 'Khiên chỉ thủ PvP (0 gồm Hoãn Thuế). Nhớ Luật Phá Giới: đang bất tử mà đi đánh bạn khác sẽ tự mất bất tử!',
      rows: [7, 15, 30].map(function (d) { return mkRow(d, lossD2, spendD2, lossD2 * 0.8 + refD, false); })
    };
  }
  var eMap = { ITM1: 2400, ITM2: 5000, SP_KIM3: 2000, SP_HOA2: 2400, SP_THO3: 2000, SP_KIM1: 2000, SP_HOA1: 3000, COMBO_TEN: 6800, KEY_ROYAL: 2400 };
  var unitC = eMap[key] || 2000, noV3 = key === 'SP_HOA1', uses3 = Math.min(l1, 8);
  var lossD3 = (l1 * 2600) / 30, spendD3 = (unitC * uses3) / 30, gainD3 = (l1 * 5200) / 30;
  return {
    slider: 'l1', cat: 'THI L1, BỨT PHÁ ĐIỂM 10 & RƯƠNG (10V = 1 VNĐ)',
    risk: 'Chỉ phát huy tối đa khi bạn ôn Flashcard trước 72h & không rời Tab phòng thi. Flash Sale tối đa -35% (không cộng dồn VIP).',
    rows: [7, 15, 30].map(function (d) { return mkRow(d, lossD3, spendD3, gainD3, noV3); })
  };
}

function buildItemRoi3MilestonesHtml_(key) {
  var r = calcItemRoi3Milestones_(key);
  var trs = r.rows.map(function (row) {
    return '<tr><td><b>' + row.days + ' Ngày</b></td><td style="color:#dc2626;font-weight:900;">-' + fmtGold(row.loss) + 'V</td><td>' + fmtGold(row.spend) + 'V</td>' +
      '<td style="color:' + (row.net >= 0 ? '#15803d' : '#b91c1c') + ';font-weight:900;">' + (row.net >= 0 ? '+' : '') + fmtGold(row.net) + 'V</td>' +
      '<td style="background:#fefce8;color:#b45309;font-weight:900;">' + (row.netV3 >= 0 ? '+' : '') + fmtGold(row.netV3) + 'V</td></tr>';
  }).join('');
  return '<div class="neo-card" style="background:#f8fafc;border-color:#0f172a;padding:9px 10px;margin-top:8px;">' +
    '<div style="font-size:12px;font-weight:900;color:#1e3a8a;margin-bottom:5px;">🧮 BẢNG PHÂN TÍCH ROI 3 MỐC (7N · 15N · 30N) — ' + escapeHtml(r.cat) + '</div>' +
    '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Mốc</th><th>Không mua mất</th><th>Mua tốn</th><th>Lãi ròng</th><th style="background:#b45309;color:#fef08a;">Lãi VIP 3</th></tr></thead><tbody>' + trs + '</tbody></table></div>' +
    '<div style="font-size:11.5px;font-weight:800;color:#991b1b;margin-top:6px;">⚠️ <b>Rủi ro &amp; Lưu ý A–Z:</b> ' + escapeHtml(r.risk) + '</div></div>';
}

function openRoiCalcModal(itemKey) {
  RoiCalcState.key = itemKey || 'VIP2';
  var isVip = /^VIP[123]$/.test(RoiCalcState.key), r = calcItemRoi3Milestones_(RoiCalcState.key);
  var m = (typeof ITEM_ICON_MAP_S16 !== 'undefined' && ITEM_ICON_MAP_S16[RoiCalcState.key]) || {};
  var slLbl = r.slider === 'bb' ? ('Sổ Đen giả định: <b>' + RoiCalcState.bbWords + ' từ</b>') : (r.slider === 'pvp' ? ('Bị săn PvP / tuần: <b>' + RoiCalcState.pvpHitsWk + ' lần</b>') : ('Bài Thi L1 / tháng: <b>' + RoiCalcState.l1PerMo + ' bài</b>'));
  var vipTabs = isVip ? ('<div style="display:flex;gap:6px;margin-bottom:8px;">' + ['VIP1', 'VIP2', 'VIP3'].map(function (v) { return '<button class="btn btn-sm ' + (RoiCalcState.key === v ? 'btn-yellow' : '') + '" style="flex:1;" data-act="openRoiCalc" data-k="' + v + '">👑 ' + v + '</button>'; }).join('') + '</div>') : '';
  var ctrl = '<div class="neo-card" style="background:#eff6ff;border-color:#2563eb;font-size:12.5px;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>' + slLbl + '</span><div style="display:flex;gap:5px;"><button class="btn btn-sm" data-act="roiAdj" data-sl="' + r.slider + '" data-d="-2">➖ Giảm</button><button class="btn btn-sm btn-yellow" data-act="roiAdj" data-sl="' + r.slider + '" data-d="2">➕ Tăng</button></div></div>';
  AppUI.openModal('🧮 BẢNG ROI 7N / 15N / 30N — ' + (m.elLbl || RoiCalcState.key), vipTabs + ctrl + buildItemRoi3MilestonesHtml_(RoiCalcState.key), '#0f172a', '#facc15',
    '<button class="btn btn-sm btn-yellow" data-act="openMarket">← QUAY LẠI CHỢ ĐEN</button>');
}

async function handleRoiAndHudClick(act, el) {
  if (act === 'openDefenseCenter') { openDefenseCenterModal(); return true; }
  if (act === 'openRoiCalc') { openRoiCalcModal(el.getAttribute('data-k') || 'VIP2'); return true; }
  if (act === 'roiAdj') {
    var sl = el.getAttribute('data-sl'), d = parseInt(el.getAttribute('data-d'), 10) || 0;
    if (sl === 'bb') RoiCalcState.bbWords = Math.max(5, Math.min(40, RoiCalcState.bbWords + d));
    else if (sl === 'pvp') RoiCalcState.pvpHitsWk = Math.max(2, Math.min(14, RoiCalcState.pvpHitsWk + d));
    else RoiCalcState.l1PerMo = Math.max(4, Math.min(30, RoiCalcState.l1PerMo + d));
    openRoiCalcModal(RoiCalcState.key);
    return true;
  }
  if (act === 'expandChestBag') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    var stp = el.getAttribute('data-step') || '1', addN = el.getAttribute('data-add') || '2', cst = parseInt(el.getAttribute('data-cost'), 10) || 8000;
    if (!(await AppUI.confirm('MỞ RỘNG KHO RƯƠNG (NẤC ' + stp + '/7)', 'Mở thêm +' + addN + ' ô Rương vĩnh viễn với giá ' + fmtGold(cst) + 'V? (Càng về sau giá càng rẻ · Ngăn 1 Vật Phẩm luôn không giới hạn!)', 'MỞ NGAY', 'THÔI'))) return true;
    el.disabled = true;
    try {
      var rE = await ApiClient.post({ mode: 'chestAction', action: 'expandChestBag', studentId: AppState.studentId, packId: 'NEXT' });
      if (rE && rE.status === 'ok') {
        syncGoldAndInvFromRes(rE);
        if (rE.chestState && AppState.pvpState) AppState.pvpState.chestState = rE.chestState;
        AppUI.toast(rE.message || 'Đã mở rộng Kho Rương!');
        renderCurrentScreen();
        if (document.getElementById('s16ModalOv').classList.contains('show')) {
          if (AppState.inMarketModal) renderMarketBody();
          else if (typeof openBaloVltkModal === 'function') openBaloVltkModal('chests');
        }
      } else AppUI.toast((rE && rE.message) || 'Không mở rộng được Kho Rương!');
    } finally { el.disabled = false; }
    return true;
  }
  return false;
}
