// =========================================================================
// FILE: js_combo_guide.js | S16 V9.0 (3 Sieu Ghep 3 V9 + Cam Nang V9.0 A-Z)
// =========================================================================

var COMBO_SETS_S16 = [
  {
    id: 'C_TEN', name: '👑 BỘ ẤN THIÊN ĐỈNH (THI L1)', bg: '#fff7ed', border: '#ea580c', color: '#9a3412',
    outId: 'COMBO_TEN', outName: '👑 Ấn Thiên Đỉnh',
    eff2: 'Xài lẻ 2–3 món: +15% Vàng (trần 3.000V), cứu sai 1 câu.',
    eff3: 'GHÉP 3 THÀNH ẤN THIÊN ĐỈNH: +25% Vàng L1 (trần +4.500V) + cứu sai 2 câu + đạt >= 9.5đ tặng 1 🟡 Rương + 1 🗝️ Chìa!',
    pieces: [
      { id: 'ITM1', alts: ['ITM1'], n: '🔮 Gương Soi Đề', buyKind: 'basic', costK: 'ITM1_COST', fb: 2400 },
      { id: 'SP_KIM3', alts: ['SP_KIM3'], n: '🏅 Nhân Điểm 10', buyKind: 'spell', costK: 'SP_KIM3_COST', fb: 2000 },
      { id: 'SP_HOA2', alts: ['SP_HOA2'], n: '🔥 Giữ Chuỗi L1', buyKind: 'spell', costK: 'SP_HOA2_COST', fb: 2400 }
    ]
  },
  {
    id: 'C_REV', name: '⚖️ BỘ PHÁP ĐỈNH (SỔ ĐEN)', bg: '#f0fdf4', border: '#16a34a', color: '#166534',
    outId: 'COMBO_REV', outName: '⚖️ Pháp Đỉnh',
    eff2: 'Xài lẻ 2–3 món: đỡ 3 đòn sai, thưởng +450V/từ.',
    eff3: 'GHÉP 3 THÀNH PHÁP ĐỈNH: Đỡ 5 đòn sai + 5 lượt soi gợi ý + thưởng sửa đúng +600V/từ & +1 lượt Phục Thù!',
    pieces: [
      { id: 'ITM3', alts: ['ITM3'], n: '🔔 Chuông Đỡ Phạt', buyKind: 'basic', costK: 'ITM3_COST', fb: 1600 },
      { id: 'LOUPE', alts: ['LOUPE'], n: '🔍 Kính Lúp Soi Chữ', buyKind: 'extra', costK: 'LOUPE_COST', fb: 1200 },
      { id: 'SP_THUY3', alts: ['SP_THUY3', 'SP_THUY2'], n: '❄️ Hoãn Thuế 72h', buyKind: 'spell', costK: 'SP_THUY3_COST', fb: 2000 }
    ]
  },
  {
    id: 'C_PVP', name: '⚔️ BỘ THẦN GIÁP 3N (PHÒNG THỦ)', bg: '#faf5ff', border: '#7c3aed', color: '#581c87',
    outId: 'COMBO_PVP', outName: '⚔️ Thần Giáp 3N',
    eff2: 'Xài lẻ: 3 Giáp 75% (72h) + Phản Đòn +3.400V.',
    eff3: 'GHÉP 3 THÀNH THẦN GIÁP 3N: 4/5 Giáp Chí Tôn (85%) + 2 Phản Đòn Chí Tôn (+3.740V & hồi +1 Giáp) + Miễn Thuế 72h!',
    pieces: [
      { id: 'PEACE_3D', alts: ['PEACE_3D', 'PEACE_7D', 'PEACE_1D'], n: '🛡️ Bình An 3N', buyKind: 'balo', costK: 'PEACE_3D_COST', fb: 6000 },
      { id: 'SP_KIM2', alts: ['SP_KIM2'], n: '⚡ Phản Đòn', buyKind: 'spell', costK: 'SP_KIM2_COST', fb: 2000 },
      { id: 'SP_THUY3', alts: ['SP_THUY3', 'SP_THO1', 'SP_REFLECT7D'], n: '❄️ Hoãn Thuế 72h', buyKind: 'spell', costK: 'SP_THUY3_COST', fb: 2000 }
    ]
  }
];

function evalComboOwnershipFE_(setObj) {
  var inv = (AppState.profile && AppState.profile.inventory) || {}, bf = (AppState.pvpState && AppState.pvpState.activeBuffs) || {};
  var have = [], miss = [], bagOkCnt = 0;
  setObj.pieces.forEach(function (pc) {
    var ok = false, inBag = false, note = '', alts = pc.alts || [pc.id];
    for (var i = 0; i < alts.length; i++) { var k = alts[i], q = parseInt(inv[k], 10) || 0; if (q > 0) { ok = true; inBag = true; note = 'x' + q; break; } }
    if (!ok && pc.id === 'ITM1' && (parseInt(inv._spiedUntil, 10) || 0) > Date.now()) { ok = true; note = 'Đã soi'; }
    if (!ok && pc.id === 'PEACE_3D' && bf.peaceShield && bf.peaceShield.hp > 0 && bf.peaceShield.expMs > Date.now()) { ok = true; note = bf.peaceShield.hp + ' Giáp'; }
    if (inBag) bagOkCnt++;
    if (ok) have.push({ pc: pc, note: note, inBag: inBag }); else miss.push(pc);
  });
  return { have: have, miss: miss, total: setObj.pieces.length, cnt: have.length, canCraft: bagOkCnt >= setObj.pieces.length, superQty: parseInt(inv[setObj.outId], 10) || 0 };
}

function renderOneComboCard_(setObj, ctx) {
  var st = evalComboOwnershipFE_(setObj), gold = (AppState.profile && AppState.profile.gold) || 0;
  var statusPill = st.canCraft ? '<span class="pill" style="background:#dc2626;color:#fef08a;">🔥 SẴN SÀNG GHÉP 3!</span>'
    : (st.cnt >= st.total ? '<span class="pill" style="background:#16a34a;color:#fff;">✅ ĐỦ BỘ!</span>'
      : (st.cnt >= 2 ? '<span class="pill" style="background:#eab308;color:#111;">⚡ ' + st.cnt + '/3 (THIẾU 1 MẢNH!)</span>' : '<span class="pill" style="background:#111;color:#facc15;">' + st.cnt + '/3 MÓN</span>'));
  var haveHtml = st.have.map(function (h) { return '<span class="pill" style="background:#dcfce7;color:#166534;font-size:11px;">✓ ' + escapeHtml(h.pc.n) + (h.note ? (' (' + h.note + ')') : '') + '</span>'; }).join(' ');
  var missHtml = st.miss.map(function (m) {
    var pr = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(getRuleNum(m.costK, m.fb), true, true, m.id).finalPrice : getRuleNum(m.costK, m.fb);
    return '<button class="btn btn-sm ' + (gold < pr ? 'btn-disabled' : 'btn-red') + '" style="padding:4px 8px;font-size:11px;" data-act="comboQuickBuy" data-ctx="' + ctx + '" data-kind="' + m.buyKind + '" data-id="' + m.id + '" data-ck="' + m.costK + '" data-fb="' + m.fb + '">+ MUA NỐT ' + escapeHtml(m.n) + ' (' + fmtGold(pr) + 'V)</button>';
  }).join(' ');
  var craftBtn = st.canCraft
    ? '<div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#fff;border:2.5px solid #ea580c;border-radius:10px;padding:7px 9px;">' + (typeof s16ItemIconHtml === 'function' ? s16ItemIconHtml(setObj.outId, 'mkt-ic-img') : '') + '<div style="flex:1;font-size:12px;font-weight:900;color:#9a3412;">Đủ 3 mảnh trong Balo! Ghép thành <span style="color:#dc2626;">[' + escapeHtml(setObj.outName) + ']</span> (0V)!</div><button class="btn btn-sm combo-craft-btn" data-act="craftComboItem" data-cid="' + setObj.id + '">🔥 GHÉP COMBO 3!</button></div>'
    : (st.superQty > 0 ? '<div style="margin-top:6px;"><span class="pill" style="background:#fef08a;color:#9a3412;">👑 Đang có x' + st.superQty + ' [' + escapeHtml(setObj.outName) + ']</span></div>' : '');
  var revChk = (ctx === 'blackbook' && st.cnt >= 2 && !st.superQty) ? '<label style="display:flex;gap:8px;align-items:center;margin-top:8px;padding:7px 9px;background:#fff;border:2px solid #16a34a;border-radius:8px;font-size:12px;font-weight:900;color:#166534;cursor:pointer;"><input type="checkbox" id="chkRevCombo" checked style="width:17px;height:17px;"> ⚖️ BẬT BỘ KHẮC TINH SỔ ĐEN (+450V/từ)</label>' : '';
  return '<div class="neo-card" style="background:' + setObj.bg + ';border-color:' + setObj.border + ';padding:10px 12px;margin-bottom:9px;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;"><b style="font-size:13.5px;color:' + setObj.color + ';">' + setObj.name + '</b>' + statusPill + '</div><div style="font-size:12px;font-weight:800;color:#334155;line-height:1.45;margin-bottom:6px;">• ' + escapeHtml(setObj.eff2) + '<br>• <b style="color:' + setObj.color + ';">' + escapeHtml(setObj.eff3) + '</b></div>' + (haveHtml ? '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">' + haveHtml + '</div>' : '') + (missHtml ? '<div style="display:flex;gap:5px;flex-wrap:wrap;">' + missHtml + '</div>' : '') + craftBtn + revChk + '</div>';
}

function renderComboNudgeHtml(ctx) {
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) return '';
  if (ctx === 'l1_lobby') return renderOneComboCard_(COMBO_SETS_S16[0], 'l1_lobby');
  if (ctx === 'blackbook') return renderOneComboCard_(COMBO_SETS_S16[1], 'blackbook');
  var cards = COMBO_SETS_S16.filter(function (s) { var e = evalComboOwnershipFE_(s); return e.cnt > 0 || e.superQty > 0; });
  if (!cards.length) cards = [COMBO_SETS_S16[0]];
  return '<div style="margin-bottom:8px;">' + cards.map(function (s) { return renderOneComboCard_(s, 'balo'); }).join('') + '</div>';
}

function handleComboClick(act, el) {
  if (act === 'craftComboItem') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    var cid = el.getAttribute('data-cid') || '', setObj = COMBO_SETS_S16.find(function (s) { return s.id === cid; });
    if (setObj && typeof openCraftSuperComboStage_ === 'function') openCraftSuperComboStage_(cid, setObj.outId, setObj.outName, setObj.eff3);
    return true;
  }
  if (act === 'comboQuickBuy') {
    if (AppState.impersonating && AppState.impReadOnly) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }
    var id = el.getAttribute('data-id'), ck = el.getAttribute('data-ck'), fb = parseInt(el.getAttribute('data-fb'), 10) || 2000, ctx = el.getAttribute('data-ctx') || 'balo';
    var payload = (typeof getShopPayloadForItem_ === 'function') ? getShopPayloadForItem_(id) : { mode: 'pvpAction', action: 'buySpell', studentId: AppState.studentId, spellId: id };
    if (typeof runOptimisticShopBuy === 'function') runOptimisticShopBuy(el, id, ck, fb, payload, true);
    setTimeout(function () {
      if (ctx === 'balo' && typeof openBaloModal === 'function') openBaloModal();
      else if (ctx === 'blackbook' && typeof openBlackbookModal === 'function') openBlackbookModal();
      else if (ctx === 'l1_lobby' && AppState.lastL1Unit && typeof openPreTestOrFlashcard === 'function') openPreTestOrFlashcard(AppState.lastL1Unit.u, AppState.lastL1Unit.p);
    }, 90);
    return true;
  }
  return false;
}

function renderFullGuideAtoZHtml() {
  var _sc = function (h) { return (typeof scrubPreviewGold_ === 'function') ? scrubPreviewGold_(h) : h; };
  var dS = 'margin-top:8px;border:2.5px solid #111;border-radius:10px;padding:9px 11px;background:#fff;', sS = 'font-weight:900;cursor:pointer;font-size:13.5px;color:#0f172a;', bS = 'margin-top:7px;font-size:13px;font-weight:700;color:#334155;line-height:1.6;';
  return _sc('<div class="neo-card" style="background:#fefce8;border-color:#d97706;">' +
    '<div style="font-size:15px;font-weight:900;color:#9a3412;margin-bottom:4px;">📖 CẨM NANG S16 V9.0 FULL A–Z (6 NHÓM CHÍNH · 10 VÀNG = 1 VNĐ)</div>' +
    '<details open style="' + dS + '"><summary style="' + sS + '">1. 📚 FLASHCARD (72H ĐẦU UNIT), KÝ ỨC &amp; TỪ ĐIỂN</summary><div style="' + bS + '">• <b>Khóa 72h đầu Unit mới:</b> 3 ngày đầu chỉ mở Flashcard để bạn ôn chắc từ trước khi Thi L1.<br>• <b>Điểm danh &amp; Flashcard lần đầu:</b> Nhận ngay <b>+1 🟡 Rương Nhiệm Vụ</b> (bán nhanh +600V hoặc dùng 1 Chìa mở quà lớn).</div></details>' +
    '<details style="' + dS + '"><summary style="' + sS + '">2. 📝 THI L1 (+700V/CÂU), KIM THÂN HỌC BÁ 24H &amp; LINH VỆ SĨ</summary><div style="' + bS + '">• <b>100% công bằng:</b> Đúng câu nào +700V câu đó · Tuyệt đối 10/10 thưởng <b>+2.000V + 1 Rương</b> · Early Bird >= 24h &amp; >= 8.0đ thưởng <b>+3.000V</b>.<br>• <b>🎓 Kim Thân Học Bá 24h (0V):</b> Đạt >= 9.5đ ở Thi L1 tự miễn nhiễm 100% PvP suốt 24h.<br>• <b>⚔️ Linh Vệ Sĩ 5 Cảnh Giới:</b> Luyện từ Cấp 1 → 5 (+0/+3/+6/+9/+12% L1; lương tuần tự động, thiếu tiền tạm nghỉ 0 trừ âm ví).</div></details>' +
    '<details style="' + dS + '"><summary style="' + sS + '">3. ⚖️ HÌNH BỘ (THUẾ 2 BẬC 150V/250V) &amp; SỔ TAY THÙ VẶT</summary><div style="' + bS + '">• <b>Thuế lũy tiến:</b> 1–4 từ: 0V · 5–9 từ: <b>150V/từ/N</b> · >= 10 từ: <b>250V/từ/N</b>.<br>• <b>Phục Thù:</b> Đúng +300V, sai -600V (ví <= 0V hoặc được tặng Bùa Mộc - Cứu Bạn được <b>Chữa Lành 0 mất máu</b>).<br>• <b>Sổ Tay Thù Vặt:</b> Khảo lại sau 2–5 lần đăng nhập (chỉ xin khất 1 lần duy nhất).</div></details>' +
    '<details style="' + dS + '"><summary style="' + sS + '">4. 🏪 CHỢ ĐEN (14 BÙA + 6 VẬT PHẨM), VIP 30N, RƯƠNG &amp; 3 SIÊU GHÉP 3</summary><div style="' + bS + '">• <b>VIP 1/2/3 (30 Ngày):</b> 11k / 25k / 44kV — giảm -15/-25/-35% Shop, +2/+4/+6 ô Rương &amp; giảm -25/-45/-65% Phí Bảo Hiểm Ngân Khố (>300kV).<br>• <b>Mở Kho Rương 7 nấc giảm dần:</b> 8k → 7k → 6k → 4.4k → 3k → 2k → 1.6kV (tổng 32kV lên 25 ô; Ngăn 1 luôn ∞).<br>• <b>3 Siêu Ghép 3:</b> 👑 Ấn Thiên Đỉnh · ⚖️ Pháp Đỉnh · ⚔️ Thần Giáp 3N.</div></details>' +
    '<details style="' + dS + '"><summary style="' + sS + '">5. 🏺 BOSS TỤ BẢO BỒN 20K HP LIVE, 3 TẦNG BƠM &amp; KHỐI 6 HÒA BÌNH</summary><div style="' + bS + '">• <b>Boss 20.000 HP (14 ngày):</b> 0 chặn lượt/N, trần 4.000 HP/HS, 0% trùng từ; Vé Thường 6k (3 từ → 1.400 HP) / Đại Gia 11k (5 từ → 2.800 HP); nổ chia 75% giữ 25% (+2 Rương MVP &amp; Last-Hit), Atomic Rollover +15% Đòn Khai Màn, 0 dame ẩn danh 100%.<br>• <b>1 Bùa Công (Rút Vàng) + 3 Tầng Bơm (+0/+2k/+4k):</b> Phản Đòn nổ trước Khiên; Khối 6 tắt hoàn toàn PvP công/thủ!</div></details>' +
    '<details style="' + dS + '"><summary style="' + sS + '">6. 🎓 CỔNG PHỤ HUYNH (AI CHẤM PHẠT), 🌿 MÁY YẾU &amp; 🐞 BÁO LỖI</summary><div style="' + bS + '">• <b>🎓 PH:</b> Học bạ chi tiết, biểu đồ IELTS &amp; chụp ảnh viết phạt cho AI chấm.<br>• <b>🌿 LITE:</b> Tối ưu siêu mượt điện thoại 2GB RAM · <b>🐞 LỖI:</b> Báo lỗi 1 chạm nhận thưởng.</div></details></div>');
}
