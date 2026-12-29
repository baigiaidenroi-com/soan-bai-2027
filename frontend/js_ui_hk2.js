// =========================================================================
// FILE: js_ui_hk2.js | S16 V9.0 (Tu Bao Bon 20k HP LIVE, Nhat Ky 72H + Tra Dua, VIP 30N & Linh Ve Si)
// =========================================================================

var ITEM_DEMO_META_S16 = {
  ITM1: { n: '🔮 Gương Soi Đề', k: 'ITM1_COST', d: 2400 },
  ITM2: { n: '🍵 Linh Đan Tập Trung 25p', k: 'ITM2_COST', d: 5000 },
  ITM3: { n: '🔔 Chuông Đỡ Phạt', k: 'ITM3_COST', d: 1600 },
  ITM4: { n: '❄️ Bùa Ngưng Đọng', k: 'ITM4_COST', d: 4000 },
  ITM5: { n: '📜 Thánh Chỉ Ân Xá (3 Từ)', k: 'ITM5_COST', d: 5000 },
  SP_DAIXA: { n: '📜 Sắc Lệnh Đại Xá', k: 'SP_DAIXA_COST', d: 24000, dynBB: true },
  LOUPE: { n: '🔍 Kính Lúp Soi Chữ', k: 'LOUPE_COST', d: 1200 },
  STREAK: { n: '🩹 Bùa Vá Chuỗi Ngày', k: 'STREAK_FIX_COST', d: 1500 },
  KEY_ROYAL: { n: '🗝️ Chìa Khóa Rương', k: 'KEY_ROYAL_COST', d: 2400 },
  PEACE_1D: { n: '🛡️ Bùa Thổ - Bình An 1N (2 Giáp)', k: 'PEACE_1D_COST', d: 2500 },
  PEACE_3D: { n: '🛡️ Bùa Thổ - Bình An 3N (3 Giáp)', k: 'PEACE_3D_COST', d: 6000 },
  PEACE_7D: { n: '🛡️ Bùa Thổ - Bình An 7N (5 Giáp)', k: 'PEACE_7D_COST', d: 12000 },
  PEACE_14D: { n: '👑 Chiến Giáp Đế Vương 14N (Độc Quyền VIP 3)', k: 'PEACE_14D_COST', d: 20000 },
  SP_KIM1: { n: '🗡️ Bùa Kim - Rút Vàng (3 Tầng Bơm)', k: 'SP_KIM1_COST', d: 2000 },
  SP_KIM2: { n: '⚡ Bùa Kim - Phản Đòn (1 Lần)', k: 'SP_KIM2_COST', d: 2000 },
  SP_REFLECT7D: { n: '⚡ Gói Phản Đòn 7N (4 Lần · VIP 2+)', k: 'SP_REFLECT7D_COST', d: 16000 },
  SP_KIM3: { n: '🏅 Bùa Kim - Nhân Điểm 10', k: 'SP_KIM3_COST', d: 2000 },
  SP_MOC1: { n: '🌿 Bùa Mộc - Học Chung 48h', k: 'SP_MOC1_COST', d: 2000 },
  SP_MOC2: { n: '💚 Bùa Mộc - Cứu Bạn Sổ Đen', k: 'SP_MOC2_COST', d: 2400 },
  SP_THUY1: { n: '🪞 Bùa Thủy - Soi Mặt', k: 'SP_THUY1_COST', d: 2000 },
  SP_SPY_CHECK: { n: '🕵️ Bùa Thủy - Mật Thám', k: 'SP_SPY_CHECK_COST', d: 1600 },
  SP_THUY3: { n: '❄️ Bùa Thủy - Hoãn Thuế 72h', k: 'SP_THUY3_COST', d: 2000 },
  SP_HOA1: { n: '⚔️ Bùa Hỏa - Thách Đấu 1v1', k: 'SP_HOA1_COST', d: 3000 },
  SP_HOA2: { n: '🔥 Bùa Hỏa - Giữ Chuỗi L1', k: 'SP_HOA2_COST', d: 2400 },
  SP_HOA3: { n: '📢 Bùa Hỏa - Loa Toàn Khối 48h', k: 'SP_HOA3_COST', d: 7000 },
  SP_THO1: { n: '🪨 Bùa Thổ - Ẩn Thân 72h', k: 'SP_THO1_COST', d: 9600 },
  SP_THO2: { n: '🎭 Bùa Thổ - Hóa Hình 24h', k: 'SP_THO2_COST', d: 2400 },
  SP_THO3: { n: '⏳ Bùa Thổ - Thêm 45 Giây', k: 'SP_THO3_COST', d: 2000 },
  VIP1: { n: '🥉 VIP 1 — ẤN TÍN ĐỒNG (30 Ngày)', k: 'VIP1_COST', d: 11000 },
  VIP2: { n: '🥈 VIP 2 — KIM BÀI BẠC (30 Ngày)', k: 'VIP2_COST', d: 25000 },
  VIP3: { n: '🥇 VIP 3 — HOÀNG KIM ĐẾ VƯƠNG (30 Ngày)', k: 'VIP3_COST', d: 44000 },
  AUCTION: { n: '🔨 Đấu Giá Kín Cuối Tháng', k: 'AUCTION_MIN_BID', d: 20000 },
  PERK_NICK: { n: '🏷️ Đổi Biệt Danh Hoàng Cung (30N)', k: 'PERK_NICKNAME_COST', d: 18000 },
  PERK_SEAT: { n: '💺 Chọn Chỗ Ngồi VIP (1 Tuần)', k: 'PERK_SEAT_COST', d: 35000 },
  PERK_HALF: { n: '📝 Giảm 50% Dòng Viết Phạt', k: 'PERK_PENALTY_HALF_COST', d: 50000 },
  PERK_ALLY: { n: '🤝 Cứu Bồ Đồng Đội (-50% Phạt)', k: 'PERK_RESCUE_ALLY_COST', d: 60000 },
  TET_FW: { n: '🧨 Pháo Hoa Khai Xuân 24h', k: 'TET_FIREWORK_COST', d: 4000 },
  TET_LX: { n: '🧧 Bao Lì Xì Gửi Bạn', k: 'TET_LIXI_COST', d: 3000 },
  TET_PA: { n: '🛡️ Bùa Bình An Đầu Năm', k: 'TET_PEACE_COST', d: 5000 }
};

function isFlashSaleWindowNow_() { var st = typeof getFlashSaleStateFE_ === 'function' ? getFlashSaleStateFE_() : { active: false, slot: '' }; return { active: st.active, slot: st.slot }; }

function renderFlashSaleBarHtml() {
  if (Number(AppState.rules.FLASH_SALE_ON) === 0) return '';
  var fs = typeof getFlashSaleStateFE_ === 'function' ? getFlashSaleStateFE_() : { active: false, deals: {}, nextSlot: '17h30', nextDeals: {} };
  var fmtNames = function (dMap) {
    return Object.keys(dMap || {}).map(function (k) {
      var m = ITEM_DEMO_META_S16[k], nm = m ? m.n.split('(')[0].trim() : k;
      return '<span class="pill" style="background:#fef08a;color:#991b1b;font-weight:900;">🔥 ' + escapeHtml(nm) + ' (-' + Math.min(35, dMap[k]) + '%)</span>';
    }).join(' ');
  };
  if (fs.active) {
    return '<div class="flash-bar" style="flex-direction:column;align-items:stretch;gap:6px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><span>🔥 <b>FLASH SALE GIỜ VÀNG (' + escapeHtml(fs.slot) + ')!</b> (Không cộng dồn VIP)</span><span class="pill hot-badge-wow" style="background:#facc15;color:#b91c1c;">TỐI ĐA -35%</span></div>' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;">' + fmtNames(fs.deals) + '</div></div>';
  }
  return '<div class="flash-bar" style="background:#0f172a;color:#f8fafc;flex-direction:column;align-items:stretch;gap:5px;">' +
    '<div>⏰ <b>FLASH SALE (17h30–19h00 &amp; 19h30–21h00 · max -35%):</b> Hé lộ lúc <b style="color:#facc15;">' + escapeHtml(fs.nextSlot) + '</b>:</div>' +
    '<div style="display:flex;gap:5px;flex-wrap:wrap;">' + fmtNames(fs.nextDeals) + '</div></div>';
}

function renderTetBannerHtml() {
  if (Number(AppState.rules.TET_EVENT_ON) === 0) return '';
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) return '<div class="tet-banner"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div><div style="font-size:15px;font-weight:900;">🧧 SỰ KIỆN ĐÓN TẾT — SẮP KHAI MỞ 🏮</div><div style="font-size:12.5px;color:#fef9c3;font-weight:700;">Hái Lộc Đầu Xuân (1k–4kV/ngày) &amp; Quà Tết mở khóa ngày Khai Trương!</div></div><button class="btn btn-sm btn-yellow" data-act="openMarketTab" data-tab="perks">👀 XEM</button></div></div>';
  var doneLoc = !!(AppState.pvpState && AppState.pvpState.haiLocDoneToday), endIso = String(AppState.rules.TET_END_ISO || '');
  var locBtn = doneLoc ? '<button class="btn btn-sm btn-disabled" disabled>✅ ĐÃ HÁI LỘC HÔM NAY</button>' : '<button class="btn btn-sm btn-yellow" data-act="startTetHaiLoc">🌸 HÁI LỘC HÔM NAY (1k–4kV)</button>';
  return '<div class="tet-banner"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;"><div><div style="font-size:15.5px;font-weight:900;">🧧 KHAI XUÂN ĐÓN TẾT — LÌ XÌ UNIT ' + AppState.semesterStartUnit + '+ 🏮</div>' +
    '<div style="font-size:12.5px;color:#fef9c3;font-weight:700;margin-top:3px;">1 lượt/ngày (1.000–4.000V)' + (endIso ? (' · Tự khóa sau ' + escapeHtml(endIso)) : '') + '!</div></div>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + locBtn + '<button class="btn btn-sm" style="background:#fff;color:#b91c1c;" data-act="openMarketTab" data-tab="perks">🧧 QUÀ TẾT</button></div></div></div>';
}

function getTuBaoBonSvg_(tier) {
  var lv = Math.max(1, Math.min(5, parseInt(tier, 10) || 1));
  return (typeof s16ArtImg === 'function') ? s16ArtImg('pot_lv' + lv, 'pot-art-img tbb-pot-lv' + lv, 'Tụ Bảo Bồn Cấp ' + lv, '🏺') : '<span style="font-size:64px;">🏺</span>';
}

function renderTuBaoBonHtml() {
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) return '<div class="tbb-card"><div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;"><div class="tbb-pot-stage lv5">' + getTuBaoBonSvg_(5) + '</div><div style="flex:1;min-width:190px;"><b style="font-size:15.5px;">🏺 TỤ BẢO BỒN HOÀNG GIA</b> <span class="pill" style="background:#111;color:#facc15;">🔒 SẮP KHAI MỞ</span><div style="font-size:13px;font-weight:800;color:#78350f;margin-top:4px;">Boss chung 20.000 HP chu kỳ 14 ngày — nổ chia 75% Hũ cho cả lớp!</div></div></div></div>';
  var dc = AppState.dashboardCache || {}, pv = AppState.pvpState || {}, tr = pv.treasury || null;
  var pool = tr ? (tr.pool || 0) : Math.max(0, (dc.totalTax || 0) + (pv.lottoPool || 0));
  var lastKey = 's16_tbb_last_' + (AppState.grade || 'SB'), prevP = parseInt(S16Local.getItem(lastKey) || '-1', 10), deltaP = (prevP >= 0 && pool !== prevP) ? (pool - prevP) : 0;
  try { S16Local.setItem(lastKey, String(pool)); } catch (e) {}
  var fxCls = deltaP > 0 ? ' tbb-up' : (deltaP < 0 ? ' tbb-down' : '');
  var deltaBadge = deltaP > 0 ? ('<span class="pill" style="background:#16a34a;color:#fff;">▲ +' + fmtGold(deltaP) + 'V</span>') : (deltaP < 0 ? ('<span class="pill" style="background:#dc2626;color:#fff;">▼ ' + fmtGold(deltaP) + 'V</span>') : '');
  var tier = pool >= 200000 ? 5 : (pool >= 100000 ? 4 : (pool >= 50000 ? 3 : (pool >= 20000 ? 2 : 1)));
  var tierNm = ['', 'CẤP 1/5: CHẬU ĐỒNG', 'CẤP 2/5: BỒN BẠC', 'CẤP 3/5: LONG ĐỈNH', 'CẤP 4/5: ĐẠI KIM KHỐ', 'CẤP 5/5: SIÊU BẢO KHỐ!'][tier];
  var nextCap = [0, 20000, 50000, 100000, 200000, 200000][tier], prevCap = [0, 0, 20000, 50000, 100000, 200000][tier];
  var growPct = tier >= 5 ? 100 : Math.min(100, Math.max(4, Math.round(((pool - prevCap) / Math.max(1, nextCap - prevCap)) * 100)));
  var growTxt = tier >= 5 ? '👑 KÍCH CỠ KHỔNG LỒ TỐI ĐA!' : ('Còn ' + fmtGold(nextCap - pool) + 'V nữa tiến hóa lên Cấp ' + (tier + 1));
  var wb = (tr && tr.worldBoss) ? tr.worldBoss : { cycle: 1, hp: 20000, maxHp: 20000, userCapHp: 4000, myDmg: 0, myPct: 0, cycleEndMs: 0, topContributors: [] };
  var hpPct = Math.round((wb.hp / Math.max(1, wb.maxHp)) * 100), collapsed = !!AppState.tbbCollapsed;
  var endNote = wb.cycleEndMs ? (' · Hạn 14N: <b class="s16-cd">' + fmtCountdownFE_(wb.cycleEndMs) + '</b>') : '';
  var head = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:' + (collapsed ? '0' : '8px') + ';">' +
    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><b style="font-size:16px;">🏺 TỤ BẢO BỒN LIVE</b><span class="pill" style="background:#dc2626;color:#fef08a;">' + tierNm + '</span><span class="pill" style="background:#16a34a;color:#fff;">● LIVE 0.2s</span></div>' +
    '<div style="display:flex;gap:5px;"><button id="s16TbbLogBtn" class="btn btn-sm" style="background:#fff;" data-act="openTreasuryLog">📜 SỔ KÊ KHAI LỘC KHỐ</button><button class="btn btn-sm btn-dark" data-act="toggleTbb">' + (collapsed ? 'MỞ RỘNG' : 'THU GỌN') + '</button></div></div>';
  if (collapsed) return '<div class="tbb-card">' + head + '<div style="font-size:14px;font-weight:900;color:#b91c1c;margin-top:4px;">Tổng Ngân Khố: ' + fmtGold(pool) + 'V · Boss #' + wb.cycle + ': ' + fmtGold(wb.hp) + '/' + fmtGold(wb.maxHp) + ' HP</div></div>';

  return '<div id="s16TbbCard" class="tbb-card tbb-lv-' + tier + fxCls + '" style="position:relative;">' + head +
    '<div class="tbb-hero-flex"><div class="tbb-pot-stage lv' + tier + '">' + getTuBaoBonSvg_(tier) + '<span class="tbb-lv-tag">CẤP ' + tier + '/5</span></div>' +
      '<div style="flex:1;min-width:220px;">' +
        '<div style="font-size:11.5px;font-weight:900;color:#92400e;">100% THUẾ 15% PVP/1V1 + 50% PHÍ KHO + 25% THUẾ SỔ ĐEN + 10% CHỢ ĐEN/VIP</div>' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0;"><span id="s16TbbPoolNum" class="gold-kpi-num" style="color:#dc2626;text-shadow:-2px -2px 0 #fff,2px -2px 0 #fff,-2px 2px 0 #fff,2px 2px 0 #fff,0 3px 0 #111;font-size:clamp(28px,5vw,40px);line-height:1.08;">' + fmtGold(pool) + ' VÀNG</span>' + deltaBadge + '</div>' +
        '<div class="tbb-grow-box"><div style="font-size:11px;font-weight:900;color:#9a3412;">✨ ' + growTxt + '</div><div class="tbb-grow-track"><div class="tbb-grow-fill" style="width:' + growPct + '%;"></div></div></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;margin-top:6px;gap:6px;flex-wrap:wrap;"' + (wb.cycleEndMs ? (' data-exp="' + wb.cycleEndMs + '"') : '') + '><span id="s16BossHpTxt">🐉 Máu Boss Thế Giới #' + wb.cycle + ': ' + fmtGold(wb.hp) + '/' + fmtGold(wb.maxHp) + ' HP</span><span style="color:#b91c1c;">Nổ chia 75% Hũ' + (wb.myDmg ? (' (Bạn: ' + wb.myPct + '%)') : '') + endNote + '</span></div>' +
        '<div class="boss-hp-track"><div id="s16BossHpFill" class="boss-hp-fill" style="width:' + hpPct + '%;"></div></div>' +
      '</div></div>' +
    ((wb.topContributors && wb.topContributors.length) ? '<div style="margin-top:7px;padding:6px 10px;background:#fff1f2;border:2px dashed #dc2626;border-radius:9px;font-size:12px;font-weight:800;color:#991b1b;"><b>⚔️ TOP CÔNG LAO BOSS #' + wb.cycle + ' (TRẦN 4.000 HP/HS):</b> ' + wb.topContributors.map(function (c, i) { return '#' + (i + 1) + ' <b>' + escapeHtml(c.name) + '</b> (' + c.pct + '%)'; }).join(' · ') + '</div>' : '') +
    '<div class="grid-3" style="margin-top:8px;">' +
      '<button class="btn btn-sm btn-red" data-act="openBossBuy" data-tier="STD">⚡ VÉ THƯỜNG (' + fmtGold(getRuleNum('BOSS_RAID_STD_COST', 6000)) + 'V · 3 từ)</button>' +
      '<button class="btn btn-sm btn-purple" data-act="openBossBuy" data-tier="VIP">🔥 VÉ ĐẠI GIA (' + fmtGold(getRuleNum('BOSS_RAID_VIP_COST', 11000)) + 'V · 5 từ)</button>' +
      '<button class="btn btn-sm btn-blue" data-act="openMarketTab" data-tab="lottery">🎫 THIÊN CƠ (' + fmtGold(getRuleNum('LOTTO_COST', 1500)) + 'V)</button>' +
    '</div></div>';
}

// TANG 2: NHAT KY THE GIOI | NHAT KY CA NHAN (72H · 30 DONG · NUT TRA DUA!)
function renderHotNewsHtml() {
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) return '<div class="hot-news-box mob-hide-prev"><b style="color:#facc15;">⚡ BẢN TIN &amp; NHẬT KÝ HOÀNG CUNG</b><div style="font-size:13px;color:#e2e8f0;margin-top:4px;">Tự cập nhật khi thầy bật Khai Trương!</div></div>';
  var pv = AppState.pvpState || {}, muted = S16Local.getItem('s16_mute_sos') === '1', pvpOn = AppState.pvpAttackOn !== false && pv.pvpAttackOn !== false;
  var news = [];
  (pv.hotNews || []).forEach(function (h) { news.push({ tag: h.tag || 'TIN NÓNG', txt: h.txt, time: String(h.time || '').slice(11, 16) }); });
  (pv.tickerMsgs || []).forEach(function (m) { news.push({ tag: '📢 LOA TOÀN KHỐI', txt: m.senderName + ': ' + m.msg, time: '' }); });
  (pv.activeRains || []).forEach(function (r) { news.push({ tag: '🧧 MƯA LÌ XÌ', txt: r.senderName + ' khao lớp (' + r.remaining + '/' + r.total + ' bao)!', time: '' }); });
  if (!news.length) news.push({ tag: '🏺 TỤ BẢO BỒN', txt: 'Đạt mốc 15 bài Unit ' + AppState.semesterStartUnit + '+, Triều Đình bơm +5.000V vào Tụ Bảo Bồn!', time: '' });

  var sosItems = [];
  if (!muted) (AppState.pendingAlerts || []).forEach(function (a) { sosItems.push({ kind: a.kind || 'SOS', tag: a.kind === 'WIN' ? '🎉 TIN VUI' : '🚨 SOS LIVE', txt: a.title + ' — ' + a.body, time: String(a.time || '').slice(11, 16) }); });
  (pv.personalLog || []).forEach(function (pl) { sosItems.push({ kind: pl.kind === 'GIFT' || pl.kind === 'WIN' ? 'WIN' : (pl.kind === 'ATK_OUT' ? 'HELP' : 'SOS'), tag: pl.tag, txt: pl.txt + (pl.remH ? (' (còn ' + pl.remH + 'h)') : ''), time: String(pl.time || '').slice(11, 16), canRetaliate: !!pl.canRetaliate && pvpOn, senderId: pl.senderId || '', senderName: pl.senderName || '' }); });
  var hasHidden = pvpOn && (pv.mysteryInbox || []).some(function (m) { return !m.revealed; }), hasLivePend = !muted && (AppState.pendingAlerts || []).length > 0;

  var col1 = '<div class="hot-news-box" style="margin:0;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;"><b style="font-size:13px;color:#facc15;">🌍 NHẬT KÝ THẾ GIỚI (LIVE 72H)</b><span class="pill" style="background:#ef4444;color:#fff;">TRỰC TIẾP</span></div>' +
    '<div class="news-scroll">' + news.map(function (it) { return '<div class="hot-news-item"><span><b style="color:#38bdf8;">[' + escapeHtml(it.tag) + ']</b> ' + escapeHtml(it.txt) + '</span>' + (it.time ? '<small style="color:#94a3b8;white-space:nowrap;">' + escapeHtml(it.time) + '</small>' : '') + '</div>'; }).join('') + '</div></div>';

  var col2 = '<div class="hot-news-box" style="margin:0;background:' + (hasLivePend ? '#450a0a' : '#1e1b4b') + ';border-color:' + (hasLivePend ? '#ef4444' : '#111') + ';display:flex;flex-direction:column;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:6px;"><b style="font-size:13px;color:#fca5a5;">👤 NHẬT KÝ CÁ NHÂN · SOS LIVE &amp; MẬT ÁN (72H)</b>' +
    '<div style="display:flex;gap:4px;flex-wrap:wrap;"><button class="btn btn-sm" style="padding:3px 7px;font-size:10.5px;background:' + (muted ? '#475569;color:#fff;' : '#16a34a;color:#fff;') + '" data-act="toggleSosMute">' + (muted ? '🔕 TẮT' : '🔔 BẬT') + '</button>' +
      (hasHidden ? '<button class="btn btn-sm btn-blue" style="padding:3px 7px;font-size:10.5px;" data-act="castSpell" data-id="SP_THUY1">🪞 SOI MẶT</button>' : '') +
      (hasLivePend ? '<button class="btn btn-sm btn-green" style="padding:3px 7px;font-size:10.5px;" data-act="dismissHomeSos">✓ ĐÃ XEM</button>' : '<button class="btn btn-sm btn-yellow" style="padding:3px 7px;font-size:10.5px;" data-act="openVoLamHub">⚔️ VÕ LÂM</button>') + '</div></div>' +
    '<div class="news-scroll">' + (sosItems.length ? sosItems.map(function (s) {
      var tc = s.kind === 'SOS' ? '#f87171' : (s.kind === 'WIN' ? '#4ade80' : (s.kind === 'HELP' ? '#facc15' : '#c084fc'));
      var retB = (s.canRetaliate && s.senderId) ? (' <button class="btn btn-sm btn-red" style="padding:2px 6px;font-size:10px;margin-left:4px;" data-act="retaliateTarget" data-id="' + escapeHtml(s.senderId) + '" data-name="' + escapeHtml(s.senderName) + '">⚔️ TRẢ ĐŨA</button>') : '';
      return '<div class="hot-news-item"><span><b style="color:' + tc + ';">[' + escapeHtml(s.tag) + ']</b> ' + escapeHtml(s.txt) + retB + '</span>' + (s.time ? '<small style="color:#94a3b8;white-space:nowrap;">' + escapeHtml(s.time) + '</small>' : '') + '</div>';
    }).join('') : '<div style="font-size:12.5px;color:#cbd5e1;padding:12px 0;text-align:center;">🛡️ Bình yên 72 giờ qua!</div>') + '</div></div>';
  return '<div class="news-sos-grid">' + col1 + col2 + '</div>';
}

// TAB 3: VIP 30 NGAY (11k/25k/44k) + MOC VIP DAI GIA (60k/120k/200k) + LUYEN LINH VE SI 5 BAC
function buildVipTabHtml(gold) {
  var isPvV = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode(), pv = AppState.pvpState || {}, inv = (AppState.profile && AppState.profile.inventory) || {};
  var curV = (typeof getClientVipInfo === 'function') ? getClientVipInfo() : { active: false, tier: 0 };
  var ty = pv.tycoonState || { total: 0, nextMilestone: 60000, chests: parseInt(inv._cTycoon, 10) || 0 };
  var gd = pv.guardState || { lv: 1, name: 'Tập Sự', upkeep: 0, l1Pct: 0, resting: false, nextLv: 2, nextName: 'Hộ Vệ', nextCost: 12000, nextUpkeep: 800, nextL1Pct: 3 };
  var cpns = Array.isArray(inv._coupons) ? inv._coupons.filter(function (c) { return c && c.expMs > Date.now(); }) : [];
  var cpnG = cpns.find(function (c) { return c.scope === 'GUARD' || c.scope === 'ANY'; });

  var tyBox = !isPvV ? ('<div class="neo-card" style="background:linear-gradient(135deg,#fefce8,#fde68a);border-color:#b45309;padding:10px 12px;margin-bottom:9px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><b style="font-size:13.5px;color:#9a3412;">👑 MỐC TÍCH ĐIỂM VIP ĐẠI GIA (30N: ' + fmtGold(ty.total || 0) + 'V)</b>' +
    ((ty.chests || 0) > 0 ? '<button class="btn btn-sm btn-red" data-act="openTycoonChest">🎁 MỞ RƯƠNG ĐẠI GIA (x' + ty.chests + ')</button>' : '<span class="pill" style="background:#111;color:#facc15;">Mốc kế: ' + (ty.nextMilestone ? (fmtGold(ty.nextMilestone) + 'V') : 'MAX 200kV!') + '</span>') + '</div>' +
    '<div style="font-size:11.5px;font-weight:700;color:#78350f;margin-top:4px;">Tổng chi 30 ngày chạm <b>60k / 120k / 200kV</b> tự thưởng <b>👑 Rương Đại Gia</b> (rơi Phiếu Co-Pay giảm 40–50% hạn 48h &amp; mảnh Combo)!</div></div>') : '';

  var tiers = [
    { id: 'VIP1', bg: 'linear-gradient(160deg,#fff7ed,#fed7aa)', tag: '🥉 VIP 1 • 30 NGÀY', hot: '-25% PHÍ KHO', name: 'ẤN TÍN ĐỒNG', costK: 'VIP1_COST', costD: 11000, discK: 'VIP1_DISC_PCT', discD: 15, perks: '-15% Shop · +2 ô Rương · -25% Phí Kho · Tặng ngay 1 🔮 Gương Soi Đề!' },
    { id: 'VIP2', bg: 'linear-gradient(160deg,#f0f9ff,#bae6fd)', tag: '🥈 VIP 2 • 30 NGÀY', hot: '🔥 PHỔ BIẾN', name: 'KIM BÀI BẠC', costK: 'VIP2_COST', costD: 25000, discK: 'VIP2_DISC_PCT', discD: 25, perks: '-25% Shop · +4 ô Rương · -45% Phí Kho · Tặng 1 Gương + 1 Bình An 1N + 1 Chìa · Mở Rương Phú Hào (9kV)!' },
    { id: 'VIP3', bg: 'linear-gradient(160deg,#fefce8,#fde047)', tag: '🥇 VIP 3 • 30 NGÀY', hot: '👑 -65% PHÍ KHO', name: 'HOÀNG KIM ĐẾ VƯƠNG', costK: 'VIP3_COST', costD: 44000, discK: 'VIP3_DISC_PCT', discD: 35, perks: '-35% Shop · +6 ô Rương · -65% Phí Kho · Tặng 2 Gương + 1 Bình An 3N + 1 Chìa · Mở Siêu Rương 20kV & Cứu Bồ!' }
  ];
  var curVBox = curV.active ? '<div class="neo-card" style="background:#dcfce7;border-color:#16a34a;color:#166534;font-size:13.5px;font-weight:900;">✅ ĐANG SỞ HỮU ' + curV.label + ' (-' + curV.discPct + '% Shop · Còn ' + curV.daysLeft + ' ngày)!</div>' : '';

  var gEff = gd.nextCost ? (typeof getEffectivePriceFE === 'function' ? getEffectivePriceFE(gd.nextCost, true, false).finalPrice : gd.nextCost) : 0;
  var gCpnCost = (gd.nextCost && cpnG) ? Math.round(gd.nextCost * (100 - cpnG.pct) / 100) : 0;
  var guardCard = !isPvV ? ('<div class="neo-card" style="background:linear-gradient(135deg,#eef2ff,#e0f2fe);border-color:#2563eb;margin-top:10px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<div><b style="font-size:14.5px;color:#1e3a8a;">⚔️ LUYỆN LINH VỆ SĨ 5 CẢNH GIỚI — HIỆN TẠI: CẤP ' + gd.lv + ' [' + escapeHtml(gd.name) + ']</b>' +
      '<div style="font-size:12px;font-weight:800;color:#334155;margin-top:3px;">Thưởng Thi L1: <b style="color:#15803d;">+' + gd.l1Pct + '%</b> · Lương tuần: <b>' + fmtGold(gd.upkeep) + 'V/tuần</b> (hết tiền tạm nghỉ 0%, không trừ âm ví)' + (gd.resting ? ' <span class="pill" style="background:#dc2626;color:#fff;">ĐANG TẠM NGHỈ</span>' : '') + '</div></div>' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
        (gd.resting ? '<button class="btn btn-sm btn-green" data-act="payGuardUpkeep">⚡ TRẢ LƯƠNG TUẦN (' + fmtGold(gd.upkeep) + 'V)</button>' : '') +
        (gd.nextLv ? ('<button class="btn btn-sm ' + (gold < gEff ? 'btn-disabled' : 'btn-blue') + '" data-act="upgradeGuard">⬆️ LÊN CẤP ' + gd.nextLv + ' ' + escapeHtml(gd.nextName) + ' (+' + gd.nextL1Pct + '% L1 · ' + fmtGold(gEff) + 'V)</button>') : '<span class="pill" style="background:#facc15;color:#111;">👑 ĐỈNH CHÍ TÔN (+12% & KHUNG HOÀNG KIM)</span>') +
        (gd.nextLv && cpnG ? ('<button class="btn btn-sm ' + (gold < gCpnCost ? 'btn-disabled' : 'btn-red') + '" data-act="upgradeGuard" data-cpn="1">🎟️ DÙNG PHIẾU -' + cpnG.pct + '% (' + fmtGold(gCpnCost) + 'V)</button>') : '') +
      '</div></div></div>') : '';

  return curVBox + tyBox + '<div class="grid-3">' + tiers.map(function (t) {
    var c = getRuleNum(t.costK, t.costD), d = getRuleNum(t.discK, t.discD), poor = gold < c;
    return '<div class="vip-card" style="background:' + t.bg + ';"><div><div style="display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;"><span class="pill" style="background:#111;color:#facc15;">' + t.tag + '</span><span class="pill hot-badge-wow" style="background:#dc2626;color:#fff;">' + t.hot + '</span></div>' +
      (typeof s16ItemIconHtml === 'function' ? s16ItemIconHtml(t.id, 'vip-crest-art') : '') + '<div style="font-size:16px;font-weight:900;margin:4px 0;text-align:center;">' + t.name + '</div><div style="font-size:12.5px;font-weight:700;margin-bottom:8px;">' + t.perks + '</div></div>' +
      '<div><div style="font-size:16.5px;font-weight:900;color:#b45309;margin-bottom:6px;">' + (isPvV ? previewPriceBadgeHtml() : (fmtGold(c) + ' VÀNG / 30N')) + '</div>' +
      '<div style="display:flex;gap:5px;"><button class="btn btn-sm" style="background:#fff;" data-act="openItemDemo" data-k="' + t.id + '">XEM</button><button class="btn btn-sm btn-yellow" data-act="openRoiCalc" data-k="' + t.id + '">🧮 ROI</button>' +
      (function () {
        if (isPvV) return '<button class="btn btn-sm btn-disabled" style="flex:1;" data-act="previewLockTip" data-feat="' + escapeHtml(t.name) + '">🔒 SẮP MỞ</button>';
        var tNum = t.id === 'VIP3' ? 3 : (t.id === 'VIP2' ? 2 : 1);
        if (curV.active && curV.tier === tNum) return '<button class="btn btn-sm btn-green" style="flex:1;" disabled>✅ ĐANG SỞ HỮU</button>';
        if (curV.active && curV.tier > tNum) return '<button class="btn btn-sm btn-disabled" style="flex:1;" disabled>ĐÃ CÓ CAO HƠN</button>';
        return '<button class="btn btn-sm ' + (poor ? 'btn-disabled' : 'btn-red') + '" style="flex:1;" data-act="buyVip" data-tier="' + t.id + '">' + (curV.active ? '⬆️ NÂNG CẤP' : 'KÍCH HOẠT') + '</button>';
      })() + '</div></div></div>';
  }).join('') + '</div>' + guardCard;
}

function buildPerksTabHtml(gold) {
  var perks = [
    { id: 'AUCTION', tag: '👑 1 SUẤT/THÁNG', limit: 'HOÀN 90% NẾU THUA', bg: '#fef3c7', name: '🔨 Đấu Giá Kín Cuối Tháng', k: 'AUCTION_MIN_BID', d: 20000, desc: 'Đặt Vàng bí mật rinh quà thật — không trúng hoàn ngay 90%!' },
    { id: 'PERK_NICK', tag: '💎 ĐỘC QUYỀN 30N', limit: '', bg: '#e0f2fe', name: '🏷️ Đổi Biệt Danh Hoàng Cung', k: 'PERK_NICKNAME_COST', d: 18000, desc: 'Ai mua trước khóa trước! Trùng tên đổi ngang sang đồ Chợ Đen.' },
    { id: 'PERK_SEAT', minVip: 1, tag: '🔒 VIP 1+', limit: '2 SUẤT/TUẦN', bg: '#dcfce7', name: '💺 Chọn Chỗ Ngồi VIP 1 Tuần', k: 'PERK_SEAT_COST', d: 35000, desc: 'Tự chọn vị trí ngồi theo ý muốn suốt 1 tuần ngay trên lớp!' },
    { id: 'PERK_HALF', minVip: 2, tag: '🔒 VIP 2+', limit: '1 LẦN/THÁNG', bg: '#fee2e2', name: '📝 Giảm 50% Dòng Viết Phạt', k: 'PERK_PENALTY_HALF_COST', d: 50000, desc: 'Giảm một nửa số dòng chép phạt của 1 Unit.' },
    { id: 'PERK_ALLY', minVip: 3, tag: '👑 VIP 3', limit: 'ĐỘC QUYỀN VIP 3', bg: 'linear-gradient(155deg,#fef08a,#fbcfe8)', name: '🤝 Cứu Bồ Đồng Đội (-50% Phạt)', k: 'PERK_RESCUE_ALLY_COST', d: 60000, desc: 'Giảm 50% dòng viết phạt cho bạn thân (cho phép ẩn danh)!' }
  ];
  var tetItems = Number(AppState.rules.TET_EVENT_ON) !== 0 ? [
    { id: 'TET_PA', tag: '🧧 TẾT LIMITED', limit: 'COMBO ĐẦU NĂM', bg: '#fef08a', name: '🛡️ Bùa Bình An Đầu Năm', k: 'TET_PEACE_COST', d: 5000, desc: 'Hoãn Thuế 72h + 3 Giáp 72h (Khối 7–9) + 2 Kính Lúp!' },
    { id: 'TET_FW', tag: '🧧 TẾT LIMITED', limit: '24 GIỜ', bg: '#fee2e2', name: '🧨 Pháo Hoa Khai Xuân 24h', k: 'TET_FIREWORK_COST', d: 4000, desc: 'Phát lời chúc Tết nền Đỏ-Vàng chạy toàn khối suốt 24 giờ!' },
    { id: 'TET_LX', tag: '🧧 TẾT LIMITED', limit: 'QUÀ BẠN', bg: '#ffedd5', name: '🧧 Bao Lì Xì Gửi Bạn', k: 'TET_LIXI_COST', d: 3000, desc: 'Tặng bạn thân bao Lì Xì +1.500V→+2.500V kèm lời chúc!' }
  ] : [];
  return '<div class="grid-2">' + tetItems.concat(perks).map(function (it) {
    var c = getRuleNum(it.k, it.d), isPvP = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
    var myVT = (!isPvP && typeof getClientVipInfo === 'function') ? getClientVipInfo().tier : 0, lockVip = !isPvP && (it.minVip || 0) > myVT;
    var poor = isPvP || gold < c || lockVip, priceHtml = isPvP ? previewPriceBadgeHtml() : ('<b style="color:#b45309;">' + fmtGold(c) + ' V</b>');
    var actAttr = isPvP ? ('data-act="previewLockTip" data-feat="' + escapeHtml(it.name) + '"') : (lockVip ? 'disabled' : (it.id === 'AUCTION' ? 'data-act="openAuctionBid"' : (it.id.indexOf('PERK_') === 0 ? ('data-act="buyPerk" data-pk="' + it.id + '"') : ('data-act="buyTetItem" data-id="' + it.id + '"'))));
    return '<div class="neo-card" style="margin:0;background:' + it.bg + ';color:#111;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:5px;"><span class="pill" style="background:#111;color:#facc15;">' + it.tag + '</span>' + (it.limit ? '<span class="pill" style="background:#dc2626;color:#fff;">' + it.limit + '</span>' : '') + '</div>' +
      '<div class="mkt-title-row">' + (typeof s16ItemIconHtml === 'function' ? s16ItemIconHtml(it.id, 'mkt-ic-img') : '') + '<b style="font-size:14.5px;">' + escapeHtml(it.name.replace(/^[^\w\u00C0-\u1EF9]+\s*/, '')) + '</b></div><div style="font-size:12.5px;margin:5px 0;color:#334155;font-weight:700;">' + escapeHtml(typeof scrubPreviewGold_ === 'function' ? scrubPreviewGold_(it.desc) : it.desc) + '</div></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:5px;margin-top:8px;padding-top:7px;border-top:2px dashed rgba(0,0,0,0.15);flex-wrap:wrap;"><span>' + priceHtml + '</span><div style="display:flex;gap:5px;"><button class="btn btn-sm" style="background:#fff;" data-act="openItemDemo" data-k="' + it.id + '">XEM</button><button class="btn btn-sm ' + (poor ? 'btn-disabled' : 'btn-purple') + '" ' + actAttr + '>' + (isPvP ? '🔒 SẮP MỞ' : (lockVip ? ('🔒 VIP ' + it.minVip) : 'ĐỔI NGAY')) + '</button></div></div></div>';
  }).join('') + '</div>';
}

function openItemDemoModal(itemKey) {
  if (typeof openRichItemDemoModal === 'function') { openRichItemDemoModal(itemKey); return; }
  if (typeof openRoiCalcModal === 'function') openRoiCalcModal(itemKey);
}

function renderTetCoupletsSideHtml() {
  if (Number(AppState.rules.TET_EVENT_ON) === 0 || AppState.liteMode) return '';
  return '<div class="tet-couplet-side tet-couplet-left" aria-hidden="true"><div class="tet-couplet-en"><span>STUDY</span><span>SMART</span><span>GET</span><span>10/10</span><span style="color:#fff;">✦</span><span>ZERO</span><span>STRESS</span><span>ALL</span><span>WIN!</span></div><div class="tet-couplet-vn">🌼 Học thông minh<br>Thi 10/10 rạng danh!</div></div>' +
    '<div class="tet-couplet-side tet-couplet-right" aria-hidden="true"><div class="tet-couplet-en"><span>NEW</span><span>WORDS</span><span>EVERY</span><span>DAY</span><span style="color:#fff;">✦</span><span>TOP</span><span>SCORE</span><span>ALL</span><span>WAY!</span></div><div class="tet-couplet-vn">🌸 Từ mới mỗi ngày<br>Top điểm cả năm!</div></div>';
}
function renderTetCoupletMobHtml() {
  if (Number(AppState.rules.TET_EVENT_ON) === 0 || AppState.liteMode) return '';
  var maiM = typeof s16ArtImg === 'function' ? s16ArtImg('mai', 'mob-arch-fl', 'Hoa Mai', '🌼') : '🌼', daoM = typeof s16ArtImg === 'function' ? s16ArtImg('dao', 'mob-arch-fl', 'Hoa Đào', '🌸') : '🌸';
  return '<div class="tet-mob-arch" aria-hidden="true"><div class="tet-mob-row">' + maiM + '<div class="tet-mob-scrolls"><div class="tet-mob-plaque"><div class="tet-mob-en">STUDY SMART, GET 10/10</div><div class="tet-mob-vn">🌼 Học thông minh · Thi 10!</div></div><div class="tet-mob-plaque"><div class="tet-mob-en">NEW WORDS EVERY DAY</div><div class="tet-mob-vn">🌸 Từ mới mỗi ngày · Top!</div></div></div>' + daoM + '</div></div>';
}
var _dashBuffClockId = null;
function fmtCountdownFE_(expMs) {
  var rem = Math.max(0, Math.floor((expMs - Date.now()) / 1000));
  if (rem >= 86400) return Math.ceil(rem / 86400) + ' ngày';
  var h = Math.floor(rem / 3600), m = Math.floor((rem % 3600) / 60), s = rem % 60;
  return h > 0 ? (h + 'g ' + String(m).padStart(2, '0') + 'p') : (String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'));
}
function startDashBuffClock_() {
  if (_dashBuffClockId) clearInterval(_dashBuffClockId);
  _dashBuffClockId = setInterval(function () {
    if (AppState.screen !== 'dashboard') { clearInterval(_dashBuffClockId); _dashBuffClockId = null; return; }
    if (typeof updateWingClockTick_ === 'function') updateWingClockTick_();
    document.querySelectorAll('[data-exp]').forEach(function (el) {
      var exp = parseInt(el.getAttribute('data-exp'), 10) || 0, lb = el.getAttribute('data-lbl') || '';
      if (exp <= Date.now()) el.remove();
      else { var cdS = el.querySelector('.s16-cd'); if (cdS) cdS.textContent = fmtCountdownFE_(exp); else el.textContent = lb + ' • ' + fmtCountdownFE_(exp); }
    });
  }, 1000);
}
