// =========================================================================
// FILE: js_pc_wings.js | DU AN: TRA BAI CHUA LANH S16 (V15.0-NEO-PRO)
// MO TA: Phuong an B — 6 Tang Doc Ban (0% Trung Lap) + 21 Do Hoa WebP
//        Neo-Brutalism (Canh Mai, Canh Dao, Long Den, Tu Bao Bon, 3 Ruong,
//        14 Icon) + 2 Lien Doc Mai-Dao truot muot 100vh tren PC.
// =========================================================================

function s16ArtImg(name, cls, alt, fbEmoji) {
  var fb = escapeHtml(fbEmoji || '✨');
  return '<img src="assets/' + name + '.webp?v=158" class="' + (cls || 's16-ic') + '" alt="' + escapeHtml(alt || '') + '" loading="lazy" decoding="async" onerror="this.outerHTML=\'<span class=\\\'s16-fb-ico\\\'>' + fb + '</span>\'">';
}
function s16PetAvatarHtml(prankObj, cls) {
  if (prankObj && prankObj.icon) {
    var pImg = (typeof PRANK_IMG_MAP_S16 !== 'undefined' && PRANK_IMG_MAP_S16[prankObj.icon]) || '';
    return pImg ? s16ArtImg(pImg, cls || 'dash-pet-medallion', prankObj.title || 'Biến Hình', prankObj.icon) : ('<span style="font-size:32px;">' + escapeHtml(prankObj.icon) + '</span>');
  }
  if (AppState.petImg) return s16ArtImg(AppState.petImg, cls || 'dash-pet-medallion', AppState.petName || 'Linh Vệ Sĩ', AppState.petIcon || '🐉');
  var hitP = (typeof PETS_S16 !== 'undefined') ? PETS_S16.find(function (x) { return x.name === AppState.petName || x.icon === AppState.petIcon; }) : null;
  if (hitP && hitP.img) return s16ArtImg(hitP.img, cls || 'dash-pet-medallion', hitP.name, hitP.icon);
  var vp = (typeof getClientVipInfo === 'function') ? getClientVipInfo().tier : 0;
  return s16ArtImg(vp >= 3 ? 'av_tier4' : (vp === 2 ? 'av_tier3' : (vp === 1 ? 'av_tier2' : 'av_tier1')), cls || 'dash-pet-medallion', AppState.petName || 'Linh Vệ Sĩ', AppState.petIcon || '🐉');
}

function getFlashCountdownTextFE_() {
  var vn = new Date(Date.now() + 7 * 3600000), h = vn.getUTCHours(), m = vn.getUTCMinutes(), s = vn.getUTCSeconds();
  var nowSec = h * 3600 + m * 60 + s;
  var s1Start = 17 * 3600 + 30 * 60, s1End = 19 * 3600, s2Start = 19 * 3600 + 30 * 60, s2End = 21 * 3600;
  var fmt = function (sec) {
    var hh = Math.floor(sec / 3600), mm = Math.floor((sec % 3600) / 60), ss = sec % 60;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  };
  if (nowSec >= s1Start && nowSec <= s1End) return { live: true, lbl: '🔥 ĐANG CHÁY HÀNG • CÒN ' + fmt(s1End - nowSec) };
  if (nowSec >= s2Start && nowSec <= s2End) return { live: true, lbl: '🔥 ĐANG CHÁY HÀNG • CÒN ' + fmt(s2End - nowSec) };
  if (nowSec < s1Start) return { live: false, lbl: 'CÒN ' + fmt(s1Start - nowSec) + ' TỚI 17H30' };
  if (nowSec < s2Start) return { live: false, lbl: 'CÒN ' + fmt(s2Start - nowSec) + ' TỚI 19H30' };
  return { live: false, lbl: 'CÒN ' + fmt((24 * 3600 - nowSec) + s1Start) + ' TỚI 17H30 MAI' };
}

function renderTallCoupletCol_(side) {
  if (Number(AppState.rules.TET_EVENT_ON) === 0 || AppState.liteMode) return '';
  var isLeft = side === 'left';
  var flower = s16ArtImg(isLeft ? 'mai' : 'dao', 'couplet-flower-img', isLeft ? 'Hoa Mai' : 'Hoa Đào', isLeft ? '🌼' : '🌸');
  var lantern = s16ArtImg('lantern', 'couplet-lantern-img', 'Lồng Đèn Tết', '🏮');
  var words = isLeft
    ? ['STUDY', 'SMART', 'GET', '10/10', '✦', 'ZERO', 'STRESS', 'ALL', 'WIN!']
    : ['NEW', 'WORDS', 'EVERY', 'DAY', '✦', 'TOP', 'SCORE', 'ALL', 'WAY!'];
  var vn = isLeft ? '🌼 Học thông minh<br>Thi 10/10 rạng danh!' : '🌸 Từ mới mỗi ngày<br>Top điểm cả năm!';
  return '<aside class="pc-couplet-col ' + (isLeft ? 'pc-couplet-left' : 'pc-couplet-right') + '" aria-hidden="true">' +
    '<div class="couplet-rod"></div>' +
    '<div class="couplet-body">' +
      '<div class="couplet-flower-wrap">' + flower + '</div>' +
      '<div class="pc-couplet-en">' + words.map(function (w) { return '<span' + (w === '✦' ? ' style="color:#fff;font-size:15px;"' : '') + '>' + w + '</span>'; }).join('') + '</div>' +
      '<div class="pc-couplet-vn">' + vn + '</div>' +
    '</div>' +
    '<div class="couplet-rod"></div>' +
    '<div class="couplet-lantern-wrap">' + lantern + '</div></aside>';
}

// TANG 1: DAI TAI SAN (BONG LOC | GIO VANG FLASH SALE) + HOP VIEC CAN LAM NGAY
function renderTier1AssetsAndTodoHtml_(p, pv, isPrev, missDl, liveTodoRows) {
  var fs = (typeof getFlashSaleStateFE_ === 'function') ? getFlashSaleStateFE_() : { active: false, deals: {}, nextDeals: {} };
  var cd = getFlashCountdownTextFE_(), dealMap = fs.active ? fs.deals : fs.nextDeals;
  var dealNames = Object.keys(dealMap || {}).map(function (k) {
    var m = (typeof ITEM_DEMO_META_S16 !== 'undefined') ? ITEM_DEMO_META_S16[k] : null;
    return m ? m.n.split('(')[0].trim() : k;
  }).join(', ');

  var leftKpi = isPrev
    ? '<div class="tier1-card tier1-gold mob-hide-prev">' +
        '<div class="tier1-lbl" style="display:flex;align-items:center;">' + s16ArtImg('ic_bongloc', 'ev-mini-ic', 'Bổng Lộc', '💰') + 'BỔNG LỘC CỦA BẠN</div>' +
        '<div class="tier1-val-lock">🔒 •••</div>' +
        '<div class="tier1-sub">Niêm phong chờ Khai Trương · Đã ôn <b>' + (AppState.previewDoneCount || 0) + ' bài Flashcard</b></div></div>'
    : '<div class="tier1-card tier1-gold">' +
        '<div class="tier1-lbl" style="display:flex;align-items:center;">' + s16ArtImg('ic_bongloc', 'ev-mini-ic', 'Bổng Lộc', '💰') + 'BỔNG LỘC CỦA BẠN</div>' +
        '<div id="s16GoldMain" class="gold-kpi-num" style="text-align:left;">' + fmtGold(p.gold) + '</div>' +
        '<div class="tier1-sub">Sổ Cái đối soát tự động 100% · Khối ' + escapeHtml(AppState.grade) + '</div></div>';

  var rightKpi = '<div class="tier1-card tier1-flash' + (isPrev ? ' mob-hide-prev' : '') + '">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
      '<span class="tier1-lbl" style="color:#fef08a;display:flex;align-items:center;">' + s16ArtImg('ev_flash', 'ev-mini-ic', 'Flash Sale', '⏰') + ' GIỜ VÀNG FLASH SALE</span>' +
      '<span id="s16DashFsClock" class="pill" style="background:#fff;color:' + (cd.live ? '#dc2626' : '#0f172a') + ';font-size:10.5px;">' + escapeHtml(cd.lbl) + '</span>' +
    '</div>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap;">' +
      '<div style="min-width:0;flex:1;">' +
        '<div style="font-size:12.5px;font-weight:900;color:#fff;">' + (cd.live ? '🔥 ĐANG CHÁY HÀNG' : '🔥 SẮP GIẢM SỐC') + ' <span class="pill" style="background:#facc15;color:#111;font-size:10px;">TỐI ĐA -35%</span></div>' +
        '<div style="font-size:11.5px;font-weight:700;color:#fef9c3;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(dealNames || 'Chìa Khóa, Gương Tiền Tri, Bùa Bình An') + '</div>' +
      '</div>' +
      '<button class="btn btn-sm btn-yellow" style="flex-shrink:0;" data-act="openMarket">' + (isPrev ? 'THAM QUAN' : 'SĂN NGAY') + '</button>' +
    '</div></div>';

  var todoHtml = '';
  if (isPrev) {
    var mem = (p && p.memoryBox) || { vocab: [], prep: [], wordform: [] };
    var memCnt = (mem.vocab || []).length + (mem.prep || []).length + (mem.wordform || []).length;
    todoHtml = '<div class="todo-strip todo-prev">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<div style="font-size:13px;font-weight:900;color:#1e3a8a;">🚀 CHẾ ĐỘ KHỞI ĐỘNG APP MỚI · <span style="color:#16a34a;">🌟 Đã ôn ' + (AppState.previewDoneCount || 0) + ' bài Flashcard</span> · <span style="color:#be123c;">❤️ ' + memCnt + ' từ Ký Ức</span></div>' +
        '<span class="pill" style="background:#2563eb;color:#fff;">CHỈ MỞ FLASHCARD &amp; THAM QUAN</span>' +
      '</div></div>';
  } else {
    var mustRows = [];
    if ((pv.ghostCount || 0) > 0) mustRows.push('<div class="must-act-row"><span>👻 <b>Khảo Bài Sổ Tay Thù Vặt (' + pv.ghostCount + ' từ)</b> đang chờ trả bài!</span><button class="btn btn-sm btn-red" data-act="openGhostQuest">TRẢ BÀI</button></div>');
    (pv.pendingDuels || []).slice(0, 3).forEach(function (d) {
      mustRows.push('<div class="must-act-row"><span>⚔️ <b>' + escapeHtml(d.senderName) + '</b> gửi ' + escapeHtml(d.title || 'Chiến Thư 1v1') + ' (Cọc ' + fmtGold(d.joinCost) + 'V · Thắng +' + fmtGold(d.prize) + 'V)</span><div style="display:flex;gap:4px;"><button class="btn btn-sm btn-red" data-act="accDuel" data-ev="' + escapeHtml(d.eventId) + '" data-cost="' + d.joinCost + '">NHẬN ĐẤU</button><button class="btn btn-sm" data-act="decDuel" data-ev="' + escapeHtml(d.eventId) + '">Từ chối</button></div></div>');
    });
    (pv.activeRains || []).filter(function (r) { return !r.alreadyClaimed; }).slice(0, 2).forEach(function (r) {
      mustRows.push('<div class="must-act-row"><span>🧧 <b>Mưa Lì Xì</b> của ' + escapeHtml(r.senderName) + ' (còn ' + r.remaining + '/' + r.total + ' bao)!</span><button class="btn btn-sm btn-yellow" data-act="openRain" data-ev="' + escapeHtml(r.eventId) + '">NHẶT BAO</button></div>');
    });
    var mustHtml = mustRows.length ? ('<div class="must-act-bar"><div style="font-size:12px;font-weight:900;color:#b91c1c;">⚡ CẦN PHẢN HỒI NGAY (' + mustRows.length + ')</div>' + mustRows.join('') + '</div>') : '';
    var rows = (liveTodoRows || []).slice();
    if (Number(AppState.rules.TET_EVENT_ON) !== 0 && !(pv && pv.haiLocDoneToday)) {
      rows.unshift({ txt: s16ArtImg('ev_hailoc', 'ev-mini-ic', 'Hái Lộc', '🌸') + '<b>Hái Lộc Đầu Xuân hôm nay</b> (chưa nhận lượt miễn phí!)', btn: '<button class="btn btn-sm btn-yellow" data-act="startTetHaiLoc">HÁI NGAY</button>' });
    }

    todoHtml = mustHtml;
    if (rows.length) {
      todoHtml += '<div class="todo-strip">' +
        '<div style="font-size:12px;font-weight:900;color:#9a3412;margin-bottom:5px;">🎯 VIỆC CẦN LÀM NGAY HÔM NAY (' + rows.length + ')</div>' +
        rows.slice(0, 4).map(function (r) {
          return '<div class="todo-row"><span>' + r.txt + '</span>' + r.btn + '</div>';
        }).join('') + '</div>';
    }
  }
  return '<div class="tier1-grid">' + leftKpi + rightKpi + '</div>' + todoHtml;
}

// TANG 2: TRAM HOC & THI 1-CHAM (VAO THANG MON HOC TRONG 1 CLICK!)
function renderTier2StudyStationHtml_(isPrev) {
  var tCls = isPrev ? 'btn-disabled' : 'btn-red';
  var gCls = isPrev ? 'btn-disabled' : 'btn-green';
  var ts10Card = (!isPrev && (AppState.grade === '9' || AppState.grade === 'SANDBOX'))
    ? '<div class="ts10-dash-banner"><div><b style="font-size:14.5px;color:#fef08a;">🎯 CHIẾN DỊCH ÔN THI TUYỂN SINH 10 TP.HCM 2027 (KHỐI 9)</b><div style="font-size:12px;font-weight:800;color:#e0f2fe;margin-top:2px;">9 Chuyên đề × 3 Level · Reading tô sáng dẫn chứng · +80/+120/+180V/câu mới (trần 1.200V/N) + 1 🟡 Rương!</div></div><button class="btn btn-sm btn-yellow" data-act="openTs10">🚀 VÀO LUYỆN TS10</button></div>'
    : '';
  return '<div class="neo-card station-wrap">' + ts10Card +
    '<div class="sec-kicker">🎯 TRẠM HỌC &amp; THI 1-CHẠM (HÀNH TRÌNH TRI THỨC)</div>' +
    '<div class="station-grid-2">' +
      '<div class="station-box station-fc">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<div style="display:flex;align-items:center;gap:7px;">' + s16ArtImg('st_tangkinh', 'station-art-img', 'Tàng Kinh Các', '📚') + '<b style="font-size:15px;color:#0c4a6e;">TÀNG KINH CÁC (FLASHCARD)</b></div>' +
          '<span class="pill" style="background:#16a34a;color:#fff;font-size:10px;">ĐANG MỞ</span>' +
        '</div>' +
        '<div style="font-size:12px;font-weight:700;color:#334155;margin:3px 0 9px 0;">Lật thẻ Tiếng Anh → Tiếng Việt, nghe loa UK/US &amp; lưu ❤️ Ký Ức</div>' +
        '<div class="station-btns-3">' +
          '<button class="btn btn-sm btn-blue" data-act="pickArenaChoice" data-mode="learn" data-subj="vocab">' + s16ArtImg('sub_vocab', 'sub-ic-sm', 'Vocab', '📖') + ' VOCAB</button>' +
          '<button class="btn btn-sm btn-blue" data-act="pickArenaChoice" data-mode="learn" data-subj="wordform">' + s16ArtImg('sub_wf', 'sub-ic-sm', 'Word Form', '🧩') + ' WORD FORM</button>' +
          '<button class="btn btn-sm btn-blue" data-act="pickArenaChoice" data-mode="learn" data-subj="prep">' + s16ArtImg('sub_prep', 'sub-ic-sm', 'Prep', '🔗') + ' PREP</button>' +
        '</div></div>' +
      '<div class="station-box station-exam' + (isPrev ? ' mob-hide-prev' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<div style="display:flex;align-items:center;gap:7px;">' + s16ArtImg('st_loidai', 'station-art-img', 'Lôi Đài Quyết Tử', '⚔️') + '<b style="font-size:15px;color:#991b1b;">LÔI ĐÀI QUYẾT TỬ (THI L1)</b></div>' +
          (isPrev ? '<span class="pill" style="background:#fef08a;color:#111;font-size:10px;">🔒 KHỞI ĐỘNG</span>' : '<span class="pill" style="background:#dc2626;color:#fff;font-size:10px;">TÍNH ĐIỂM</span>') +
        '</div>' +
        '<div style="font-size:12px;font-weight:700;color:#475569;margin:3px 0 9px 0;">' + (isPrev ? 'Phòng thi tính điểm &amp; Bảng Vàng sẽ mở khóa ngày Khai Trương' : 'Huyết chiến Thi Lần 1 (PIN riêng), săn Combo &amp; Early Bird!') + '</div>' +
        '<div class="station-btns-4">' +
          '<button class="btn btn-sm ' + tCls + '" data-act="pickArenaChoice" data-mode="test" data-subj="vocab">' + (isPrev ? '🔒 ' : s16ArtImg('sub_vocab', 'sub-ic-sm', 'Vocab', '')) + ' VOCAB</button>' +
          '<button class="btn btn-sm ' + tCls + '" data-act="pickArenaChoice" data-mode="test" data-subj="wordform">' + (isPrev ? '🔒 ' : s16ArtImg('sub_wf', 'sub-ic-sm', 'WF', '')) + ' WF</button>' +
          '<button class="btn btn-sm ' + tCls + '" data-act="pickArenaChoice" data-mode="test" data-subj="prep">' + (isPrev ? '🔒 ' : s16ArtImg('sub_prep', 'sub-ic-sm', 'Prep', '')) + ' PREP</button>' +
          '<button class="btn btn-sm ' + gCls + '" data-act="goGrammarArena">' + (isPrev ? '🔒 ' : s16ArtImg('sub_grammar', 'sub-ic-sm', 'Grammar', '')) + ' GRAMMAR</button>' +
        '</div></div>' +
    '</div></div>';
}

// TANG 3: 8 DAI CHUC NANG HOANG CUNG (100% DOC BAN · 8 ICON WEBP NEO-BRUTALISM · STATIC DATA-ACT)
function renderTier3EightTilesHtml_(bbCnt, hotPvp, chestCnt, memCnt, isPrev, fsActive) {
  var inner = function (imgName, fb, title, sub, badge) {
    return (badge ? ('<span class="badge-dot">' + badge + '</span>') : '') +
      '<div class="tile-art-wrap">' + s16ArtImg(imgName, 'tile-art-img', title, fb) + '</div>' +
      '<div class="tile-txt-col"><div class="tile-pro-t">' + title + '</div><div class="tile-pro-s">' + sub + '</div></div>';
  };
  return '<div class="neo-card" style="padding:12px;margin-bottom:12px;">' +
    '<div class="sec-kicker">✨ 8 ĐẠI CHỨC NĂNG HOÀNG CUNG (0% TRÙNG LẶP)</div>' +
    '<div class="tile-grid-8-pro">' +
      '<div class="dash-tile-pro tile-pink" data-act="openMem">' + inner('ic_mem', '❤️', 'KÝ ỨC', 'Lưu từ khó ôn riêng', memCnt > 0 ? String(memCnt) : '') + '</div>' +
      '<div class="dash-tile-pro tile-red" data-act="openBB">' + inner('ic_bb', '⚖️', 'HÌNH BỘ', 'Phục thù xóa Sổ Đen', bbCnt > 0 ? String(bbCnt) : '') + '</div>' +
      '<div class="dash-tile-pro tile-dark-p" data-act="openMarket">' + inner('ic_market', '🏪', 'CHỢ ĐEN', 'Săn bùa, VIP & Sale', (!isPrev && fsActive) ? 'SALE' : '') + '</div>' +
      '<div class="dash-tile-pro tile-gold" data-act="openMarketTab" data-tab="lottery">' + inner('ic_chest', '🎁', 'KHO RƯƠNG', '3 Rương · 1 Chìa Khóa', chestCnt > 0 ? String(chestCnt) : '') + '</div>' +
      '<div class="dash-tile-pro tile-purple" data-act="openVoLamHub">' + inner('ic_volam', '⚔️', 'VÕ LÂM', 'Lôi Đài 1v1 & Mưa Lì Xì', hotPvp > 0 ? String(hotPvp) : '') + '</div>' +
      '<div class="dash-tile-pro tile-green" data-act="openLB">' + inner('ic_lb', '🏆', 'PHONG THẦN', '4 BXH & Thị Phi', '') + '</div>' +
      '<div class="dash-tile-pro tile-orange" data-act="openVaiPhu">' + inner('ic_vaiphu', '🎭', 'VAI PHỤ', 'Tiến độ nộp bài lớp', '') + '</div>' +
      '<div class="dash-tile-pro tile-teal" data-act="openBaoBai">' + inner('ic_guide', '📖', 'CẨM NANG', 'Báo bài & Luật A–Z', '') + '</div>' +
    '</div></div>';
}

// TANG 4A: SU KIEN HOANG CUNG 2-TAB (TU BAO BON | SU KIEN TET)
function renderTier4EventCardHtml_(isPrev) {
  var tetOn = Number(AppState.rules.TET_EVENT_ON) !== 0;
  var curTab = (AppState.dashEvTab === 'tet' && tetOn) ? 'tet' : 'tbb';
  if (isPrev) {
    return '<div class="neo-card prev-compact-ev">' +
      '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
        s16ArtImg('pot_lv5', 'pot-mini-img', 'Tụ Bảo Bồn', '🏺') +
        '<div style="flex:1;min-width:190px;">' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><b style="font-size:14.5px;color:#9a3412;">🏺 TỤ BẢO BỒN HOÀNG GIA &amp; 🧧 SỰ KIỆN TẾT</b><span class="pill" style="background:#111;color:#facc15;font-size:10px;">🔒 SẮP KHAI MỞ</span></div>' +
          '<div style="font-size:12.5px;font-weight:700;color:#78350f;margin-top:3px;">Ngân khố tích tụ chung của cả khối (Đột Kích phá kho nhận thưởng lớn) + Hái Lộc Đầu Xuân mỗi ngày!</div>' +
        '</div>' +
        '<button class="btn btn-sm btn-yellow" data-act="openMarketTab" data-tab="perks">👀 XEM QUÀ TẾT</button>' +
      '</div></div>';
  }
  var body = curTab === 'tet'
    ? (typeof renderTetBannerHtml === 'function' ? renderTetBannerHtml() : '')
    : (typeof renderTuBaoBonHtml === 'function' ? renderTuBaoBonHtml() : '');
  if (!tetOn) return body;
  return '<div class="tier-tab-shell">' +
    '<div class="tier-tab-bar">' +
      '<button class="tier-tab-btn' + (curTab === 'tbb' ? ' active' : '') + '" data-act="dashEvTab" data-tab="tbb">🏺 TỤ BẢO BỒN HOÀNG GIA</button>' +
      '<button class="tier-tab-btn' + (curTab === 'tet' ? ' active tet-act' : '') + '" data-act="dashEvTab" data-tab="tet">🧧 SỰ KIỆN ĐÓN TẾT</button>' +
    '</div><div class="tier-tab-body">' + body + '</div></div>';
}

// TANG 4B: BANG HOANG CUNG 2-TAB (SAN KHAU TRUC TIEP | BXH & TRI THUC IELTS)
function renderTier4RoyalBoardHtml_(isPrev, topHtml, vst) {
  var muted = S16Local.getItem('s16_mute_sos') === '1';
  var hasSosAlert = !isPrev && !muted && (AppState.pendingAlerts || []).length > 0;
  var curTab = AppState.dashBoardTab || (isPrev ? 'board' : 'live');
  if (hasSosAlert) curTab = 'live';

  var bxhAndIelts = '<div class="stack-mob-2">' +
    '<div class="neo-card' + (isPrev ? ' mob-hide-prev' : '') + '" style="background:#fce7f3;margin:0;"><div style="font-weight:900;font-size:14px;color:#be123c;border-bottom:2px dashed #111;padding-bottom:6px;margin-bottom:8px;">🏆 TOP 5 PHÚ HÀO</div>' + topHtml + '</div>' +
    '<div class="neo-card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div><div style="font-weight:900;font-size:14px;color:#1e3a8a;border-bottom:2px dashed #111;padding-bottom:6px;margin-bottom:8px;">' + s16ArtImg('ic_ielts_tower', 'ev-mini-ic', 'IELTS', '📊') + 'TIẾN ĐỘ DUNG NẠP TRI THỨC</div>' +
        '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">Tính đến <b style="color:#dc2626;">Unit ' + AppState.maxUnit + '</b>, Thái Phó đã truyền thụ:</div>' +
        '<div style="background:#eff6ff;border:2px dashed #3b82f6;border-radius:8px;padding:7px;text-align:center;font-size:17px;font-weight:900;color:#1d4ed8;margin-bottom:8px;">' + vst.total + ' TỪ VỰNG</div>' +
        '<div class="ielts-bars">' +
          '<div class="ielts-pill" style="border-color:#64748b;color:#334155;"><span>A1–B1</span><b>' + vst.b1 + '</b></div>' +
          '<div class="ielts-pill" style="border-color:#2563eb;color:#1d4ed8;"><span>B2 (5.5–6.5)</span><b>' + vst.b2 + '</b></div>' +
          '<div class="ielts-pill" style="border-color:#d97706;color:#b45309;"><span>C (7.0+)</span><b>' + vst.c + '</b></div></div></div>' +
      '<div class="grid-2"><button class="btn btn-sm btn-yellow" data-act="openCefr">' + s16ArtImg('ic_dict_b2c1', 'sub-ic-sm', 'B2-C1', '') + ' B2 - C LEVEL</button><button class="btn btn-sm btn-blue" data-act="openPhrasal">' + s16ArtImg('ic_dict_phrasal', 'sub-ic-sm', 'Phrasal', '') + ' PHRASAL VERB</button></div>' +
    '</div></div>';

  var liveStage = typeof renderHotNewsHtml === 'function' ? renderHotNewsHtml() : '';
  return '<div class="tier-tab-shell">' +
    '<div class="tier-tab-bar">' +
      '<button class="tier-tab-btn' + (curTab === 'live' ? ' active' : '') + '" data-act="dashBoardTab" data-tab="live">⚡ SÂN KHẤU TRỰC TIẾP' + (hasSosAlert ? ' <span class="pill" style="background:#dc2626;color:#fff;font-size:9.5px;">SOS!</span>' : '') + '</button>' +
      '<button class="tier-tab-btn' + (curTab === 'board' ? ' active' : '') + '" data-act="dashBoardTab" data-tab="board">🏆 BXH &amp; TRI THỨC IELTS</button>' +
    '</div><div class="tier-tab-body">' + (curTab === 'live' ? liveStage : bxhAndIelts) + '</div></div>';
}

function fmtDeadlineCdFE_(targetMs) {
  if (!targetMs || isNaN(targetMs)) return { late: false, html: 'CHƯA LÀM' };
  var diff = Math.floor((targetMs - Date.now()) / 1000);
  if (diff <= 0) return { late: true, html: '🚨 QUÁ HẠN!' };
  var d = Math.floor(diff / 86400), h = Math.floor((diff % 86400) / 3600), m = Math.floor((diff % 3600) / 60), s = diff % 60;
  return { late: false, html: '⏳ ' + d + 'd ' + h + 'h<br>' + m + 'm ' + s + 's' };
}

function renderQuanTinhCapBaoHtml_(missDl, isPrev) {
  if (isPrev || !missDl || !missDl.length) return '';
  var rowsHtml = missDl.map(function (dl) {
    var mins = dl.type === 'wordform' ? '~10p' : '~5p';
    var tgtMs = dl.deadlineIso ? new Date(String(dl.deadlineIso).replace(' ', 'T')).getTime() : 0;
    var cd = fmtDeadlineCdFE_(tgtMs);
    var title = String(dl.type || 'vocab').toUpperCase() + ' (U' + dl.unit + (dl.part && String(dl.part) !== '0' ? (' - P' + dl.part) : '') + ')';
    return '<div class="qt-row" data-act="pickArenaChoice" data-mode="test" data-subj="' + escapeHtml(dl.type) + '" title="Bấm vào làm ngay bài ' + escapeHtml(title) + '">' +
      '<div><div style="display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:900;color:#111;"><span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:#ef4444;border:2px solid #111;flex-shrink:0;"></span><span>' + escapeHtml(title) + '</span></div>' +
      '<div style="font-size:11.5px;color:#475569;font-weight:700;margin-top:3px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>[' + escapeHtml(dl.deadlineStr || '') + ']</span><span class="pill" style="background:#facc15;color:#111;font-size:10.5px;padding:1px 7px;">⏱️ ' + mins + '</span></div></div>' +
      '<div class="qt-cd' + (cd.late ? ' late' : '') + '" data-dl-ms="' + (tgtMs || 0) + '">' + cd.html + '</div></div>';
  }).join('');
  return '<div class="qt-card"><div class="qt-head" style="display:flex;align-items:center;justify-content:center;gap:6px;">' + s16ArtImg('ev_quantinh', 'ev-card-ic', 'Quân Tình', '⚠️') + '<span>QUÂN TÌNH CẤP BÁO! THẤT THỦ ĐẾN NƠI! (CÒN ' + missDl.length + ' BÀI CHƯA TRẢ)</span></div><div class="qt-inner">' + rowsHtml + '</div></div>';
}

function updateWingClockTick_() {
  var el = document.getElementById('s16DashFsClock');
  if (el) {
    var cd = getFlashCountdownTextFE_();
    el.textContent = cd.lbl;
    el.style.color = cd.live ? '#dc2626' : '#0f172a';
  }
  document.querySelectorAll('[data-dl-ms]').forEach(function (dEl) {
    var ms = parseInt(dEl.getAttribute('data-dl-ms'), 10) || 0;
    if (!ms) return;
    var r = fmtDeadlineCdFE_(ms);
    dEl.classList.toggle('late', r.late);
    dEl.innerHTML = r.html;
  });
}
