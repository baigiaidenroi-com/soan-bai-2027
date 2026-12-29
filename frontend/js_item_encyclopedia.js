// =========================================================================
// FILE: js_item_encyclopedia.js | S16 V9.0 (Bach Khoa + Bang ROI 7N/15N/30N cho 100% Vat Pham)
// =========================================================================

var ITEM_ENCYC_S16 = {
  VIP1: { badge: '🥉 HẠNG ĐỒNG · 30 NGÀY',
    perks: [
      '<b>Giảm -15% toàn Chợ Đen &amp; Upsale</b> suốt 30 ngày + <b>+2 ô Kho Rương</b> miễn phí.',
      '<b>Giảm -25% Phí Bảo Hiểm Ngân Khố Hoàng Gia</b> (cho ví &gt; 300.000V).',
      '<b>Mở khóa:</b> 🛡️ Bình An 7N (5 Giáp) · 📜 Sắc Lệnh Đại Xá · 💺 Chọn Chỗ Ngồi VIP.',
      '<b>Tặng ngay 1 🔮 Gương Soi Đề</b> + Huy hiệu Ấn Tín Đồng lấp lánh!'
    ],
    exLive: 'Đầu tư 11.000V/30 ngày — chỉ cần chi ~60.000V ở Chợ Đen + quà 1 Gương (2.400V) là đã hòa vốn và sinh lời ngay!'
  },
  VIP2: { badge: '🥈 HẠNG BẠC · 30 NGÀY · PHỔ BIẾN',
    perks: [
      '<b>Giảm -25% toàn Chợ Đen, Bơm Phá Giáp &amp; Upsale</b> + <b>+4 ô Kho Rương</b>.',
      '<b>Giảm -45% Phí Bảo Hiểm Ngân Khố</b> &amp; <b>-15% giá vé Boss Tụ Bảo Bồn</b>.',
      '<b>Mở khóa:</b> 💎 Rương Phú Hào (9.000V, max 2/N) · ⚡ Gói Phản Đòn 7N (4 lần) · 📝 Giảm 50% viết phạt.',
      '<b>Tặng ngay:</b> 1 🔮 Gương Soi Đề + 1 🛡️ Bình An 1N + 1 🗝️ Chìa Khóa Rương!'
    ],
    exLive: 'Giá 25.000V/30 ngày kèm gói quà trị giá 7.300V — mua đồ Chợ Đen, mở Rương Phú Hào & đánh Boss cực lời!'
  },
  VIP3: { badge: '🥇 ĐẾ VƯƠNG · 30 NGÀY · SIÊU LỜI',
    perks: [
      '<b>Giảm kịch sàn -35% toàn Chợ Đen &amp; Tiền Bơm Phá Giáp</b> + <b>+6 ô Kho Rương</b>.',
      '<b>Giảm -65% Phí Bảo Hiểm Ngân Khố</b> &amp; <b>-25% giá vé Boss Tụ Bảo Bồn</b>.',
      '<b>Độc quyền VIP 3:</b> 👑 Siêu Rương Đế Vương (20.000V, max 1/N, rơi Chiến Giáp 14N) · 🤝 Cứu Bồ Đồng Đội · <b>0% ô cơ bản</b> ở Rương Nhiệm Vụ!',
      '<b>Tặng ngay:</b> 2 🔮 Gương Soi Đề + 1 🛡️ Bình An 3N + 1 🗝️ Chìa Khóa Rương!'
    ],
    exLive: 'Giá 44.000V/30 ngày kèm gói quà trị giá 13.200V — Bơm Tầng 3 săn đại gia & đánh Boss có lợi thế tuyệt đối!'
  },
  SP_KIM1: { badge: '🪙 KIM · 1 BÙA CÔNG DUY NHẤT',
    perks: [
      '<b>Gặp mục tiêu 0 Giáp:</b> 100% trúng → rút 6% ví (2.500–6.000V), thuế 15% chảy 100% vào 🏺 Tụ Bảo Bồn.',
      '<b>Gặp mục tiêu CÓ KHIÊN:</b> chọn <b>Tầng 1 (+0V)</b> · <b>Tầng 2 (+2kV, +35% xuyên, bào -2 Giáp, trần 8k)</b> · <b>Tầng 3 (+4kV, +65% xuyên, bào -3 Giáp, trần 10k)</b> — giảm VIP áp cho cả tiền bơm!',
      '<b>Chốt bảo vệ:</b> Ví nạn nhân &lt; 30kV miễn nhiễm · Bẫy Phản Đòn nổ TRƯỚC Khiên · Luật Phá Giới tự hủy bất tử người đánh.'
    ],
    exLive: 'Đánh bạn ví >= 100kV đang có Khiên bằng Bơm Tầng 3 (VIP 3 chỉ tốn 3.900V) có tỷ lệ xuyên tới 85–95%, thu thực tới +8.500V!'
  },
  SP_KIM2: { badge: '🪙 KIM · BẪY NỔ TRƯỚC KHIÊN',
    perks: [
      '<b>Gài kín 100% trong Balo (max 2/ngày):</b> đối thủ không thể nhìn thấy khi chọn mục tiêu.',
      '<b>Nổ TRƯỚC Khiên:</b> hủy toàn bộ đòn kể cả Tầng 3 Kích Nổ Xuyên, lật mặt ngay, phạt kẻ đánh -4.000V → bạn thu <b>+3.400V</b>, Hũ <b>+600V</b>!'
    ],
    exLive: 'Chỉ 2.000V (VIP 3: 1.300V) mà bẫy ngược kẻ đánh mất 4.000V + tiền Bơm Tầng 3 và thu thẳng +3.400V!'
  },
  SP_THUY1: { badge: '💧 THỦY · CHỈ SOI THÙ ĐỊCH',
    perks: [
      '<b>Chỉ soi kẻ đánh lén 72h:</b> vĩnh viễn bảo mật danh tính ân nhân tặng quà / Cứu Bạn.',
      '<b>Cam kết nhân văn:</b> Nếu 72h qua không có kẻ đánh lén ẩn danh nào, <b>hoàn 100% Bùa/Vàng</b>!'
    ],
    exLive: 'Soi ra thủ phạm xong, nút ⚔️ TRẢ ĐŨA hiện ngay trong Nhật Ký Cá Nhân 72H!'
  },
  SP_THO2: { badge: '🪨 THỔ · VUI THUẦN TÚY',
    perks: [
      '<b>Giải trí 100%:</b> Hóa hình Linh Vệ Sĩ bạn thân thành hình siêu lầy suốt 24h.',
      '<b>0 làm mất Giáp · 0 kích Phản Đòn · 0 khóa cặp</b> — dùng vui vẻ ở cả Khối 6 Hòa Bình!'
    ],
    exLive: 'Trêu bạn thân cho vui mà không hề gây mất Vàng hay vỡ Khiên của bạn!'
  },
  LOUPE: { badge: '🎒 VẬT PHẨM · DÙNG CẢ L1 & SỔ ĐEN',
    perks: [
      '<b>Gợi ý 2 chữ cái đầu + số ký tự + phát loa đọc chuẩn.</b>',
      '<b>Nâng cấp V9.0:</b> Dùng hợp lệ cả trong <b>Phòng Thi L1</b> lẫn <b>Phục Thù Sổ Đen</b>!'
    ],
    exLive: 'Cứu đúng 1 câu Thi L1 (+700V + giữ Combo) hoặc né phạt -600V Sổ Đen — quá hời với giá 1.200V!'
  }
};

function openRichItemDemoModal(itemKey) {
  AppState.inMarketModal = false;
  var m = (typeof ITEM_DEMO_META_S16 !== 'undefined' && ITEM_DEMO_META_S16[itemKey]) || null;
  var e = ITEM_ENCYC_S16[itemKey] || null;
  var kg = (typeof KID_GUIDES_S16 !== 'undefined' && KID_GUIDES_S16[itemKey]) || null;
  if (!m && !e && !kg) { if (typeof openRoiCalcModal === 'function') openRoiCalcModal(itemKey); return; }

  var titleN = (m && m.n) || (kg && kg.name) || itemKey, isPv = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
  var price = m ? getRuleNum(m.k, m.d) : 0;
  var isVipItem = itemKey.indexOf('VIP') === 0, isNoVipDisc = isVipItem || itemKey.indexOf('PERK_') === 0 || itemKey === 'AUCTION' || itemKey === 'SP_MOC2' || itemKey === 'SP_HOA1';
  var badges = [];
  if (isPv) badges.push(previewPriceBadgeHtml());
  else if (price > 0) badges.push('<span class="pill" style="background:#fef08a;color:#9a3412;font-size:12.5px;padding:3px 10px;">💰 Giá gốc: ' + fmtGold(price) + 'V</span>');
  if (e && e.badge) badges.push('<span class="pill" style="background:#111;color:#facc15;">' + escapeHtml(e.badge) + '</span>');

  var perksHtml = (e && e.perks && e.perks.length)
    ? '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;color:#14532d;font-size:13px;line-height:1.58;">' +
        '<div style="font-weight:900;color:#15803d;margin-bottom:5px;">' + (isVipItem ? '👑 DANH SÁCH TOÀN BỘ QUYỀN LỢI (30 NGÀY):' : '⚙️ CƠ CHẾ HOẠT ĐỘNG &amp; QUYỀN LỢI:') + '</div>' +
        e.perks.map(function (p) { return '<div style="margin-bottom:4px;font-weight:700;">• ' + p + '</div>'; }).join('') + '</div>'
    : '';
  var exTxt = isPv ? ((e && e.exPrev) || '') : ((e && e.exLive) || '');
  var exHtml = exTxt ? '<div class="neo-card" style="background:#fffbeb;border-color:#d97706;color:#78350f;font-size:13px;font-weight:800;">🎯 <b>VÍ DỤ THỰC TẾ:</b> ' + escapeHtml(exTxt) + '</div>' : '';

  var vipDiscBox = '';
  if (!isPv && !isNoVipDisc && price > 0) {
    var v1 = Math.round(price * 0.85), v2 = Math.round(price * 0.75), v3 = Math.round(price * 0.65);
    vipDiscBox = '<div class="neo-card" style="background:#eff6ff;border-color:#2563eb;font-size:12.5px;"><b>👑 BẢNG GIÁ VIP (Flash Sale tối đa -35%, không cộng dồn):</b> Thường <b>' + fmtGold(price) + 'V</b> · VIP 1: <b>' + fmtGold(v1) + 'V</b> · VIP 2: <b>' + fmtGold(v2) + 'V</b> · VIP 3: <b style="color:#dc2626;">' + fmtGold(v3) + 'V</b>!</div>';
  }
  // BAT BUOC CHO 100% VAT PHAM: Bang ROI 3 moc 7 Ngay | 15 Ngay | 30 Ngay + Rui ro & Luu y A-Z!
  var roi3Html = (!isPv && typeof buildItemRoi3MilestonesHtml_ === 'function') ? buildItemRoi3MilestonesHtml_(itemKey) : '';
  var icH = typeof s16ItemIconHtml === 'function' ? s16ItemIconHtml(itemKey, 'mkt-ic-lg') : '';
  var kidBox = (typeof renderKidGuideBoxHtml_ === 'function' && kg) ? ('<div style="margin-bottom:8px;">' + renderKidGuideBoxHtml_(itemKey, true) + '</div>') : '';

  var html = '<div style="display:flex;gap:10px;align-items:center;margin-bottom:9px;">' + icH + '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + badges.join('') + '</div></div>' +
    kidBox + perksHtml + exHtml + vipDiscBox + roi3Html;
  AppUI.openModal('XEM CHI TIẾT & ROI: ' + titleN, html, '#0f172a', '#facc15',
    '<button class="btn btn-sm btn-yellow" data-act="openRoiCalc" data-k="' + escapeHtml(itemKey) + '">🧮 TÙY CHỈNH THAM SỐ ROI</button><button class="btn btn-sm" style="background:#fff;" data-act="openMarket">← CHỢ ĐEN</button>');
}
