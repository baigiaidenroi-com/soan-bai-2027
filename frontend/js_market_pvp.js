// =========================================================================
// FILE: js_market_pvp.js | S16 V9.0 (14 Bua Ngu Hanh + 6 Vat Pham + Khoi 6 Hoa Binh)
// =========================================================================

var BASIC_ITEMS_S16 = [
  { id: 'ITM1', comboTag: '🔥 Ấn Thiên Đỉnh', name: '🔮 Gương Soi Đề', costKey: 'ITM1_COST', onKey: 'ITM1_ON', desc: 'Soi trước 100% câu hỏi đề L1 (0 Vàng, không ghi điểm) để ôn chắc 10/10!' },
  { id: 'ITM2', name: '🍵 Linh Đan Tập Trung 25p', costKey: 'ITM2_COST', onKey: 'ITM2_ON', desc: '25 phút Tập Trung: +10% & x2 Combo cho mọi bài Thi L1 >= 9.0đ (trần +3.500V/bài)!' },
  { id: 'ITM3', comboTag: '⚖️ Pháp Đỉnh', name: '🔔 Chuông Đỡ Phạt', costKey: 'ITM3_COST', onKey: 'ITM3_ON', desc: 'Đỡ 3 đòn phạt -600V đầu tiên khi gõ sai trong Phòng Phục Thù Sổ Đen.' },
  { id: 'ITM5', name: '📜 Thánh Chỉ Ân Xá (3 Từ)', costKey: 'ITM5_COST', onKey: 'ITM5_ON', desc: 'Tạm rút 3 từ Sổ Đen sang Sổ Tay Thù Vặt để hạ xuống dưới ngưỡng Thuế 5 từ.' }
];

var SPELLS_15_S16 = [
  { id: 'SP_KIM1', el: 'KIM', c: '#eab308', mode: 'TARGET', name: '🗡️ Bùa Kim - Rút Vàng', costKey: 'SP_KIM1_COST', onKey: 'SP_KIM1_ON', desc: '1 Bùa Công duy nhất! Rút 6% ví (>=30kV, 15% thuế vào Tụ Bảo Bồn). Gặp Khiên chọn 3 Tầng Bơm (+0/+2k/+4kV)!' },
  { id: 'SP_KIM2', comboTag: '⚔️ Thần Giáp 3N', el: 'KIM', c: '#eab308', mode: 'BALO', name: '⚡ Bùa Kim - Phản Đòn', costKey: 'SP_KIM2_COST', onKey: 'SP_KIM2_ON', desc: 'Bẫy bí mật nổ TRƯỚC Khiên (hủy cả Tầng 3): lật mặt & phạt kẻ đánh -4.000V -> bạn +3.400V, Hũ +600V! (Max 2/N)' },
  { id: 'SP_KIM3', comboTag: '🔥 Ấn Thiên Đỉnh', el: 'KIM', c: '#eab308', mode: 'BALO', name: '🏅 Bùa Kim - Nhân Điểm 10', costKey: 'SP_KIM3_COST', onKey: 'SP_KIM3_ON', desc: 'Thi L1 >= 9.0đ (0 rời Tab): thưởng thêm +15% Vàng bài thi (trần +2.800V)!' },
  { id: 'SP_MOC1', el: 'MOC', c: '#22c55e', mode: 'TARGET', name: '🌿 Bùa Mộc - Học Chung 48h', costKey: 'SP_MOC1_COST', onKey: 'SP_MOC1_ON', desc: 'Kết đôi 48h (max 1/tuần, 0 khóa cặp): cả 2 đạt >= 8.5đ mỗi bạn nhận +1 🟡 Rương Nhiệm Vụ!' },
  { id: 'SP_MOC2', el: 'MOC', c: '#22c55e', mode: 'TARGET', name: '💚 Bùa Mộc - Cứu Bạn Sổ Đen', costKey: 'SP_MOC2_COST', onKey: 'SP_MOC2_ON', desc: '0 giảm VIP: tặng buff Sổ Đen 0 mất máu + 3 Kính Lúp soi chữ (cho ẩn danh vĩnh viễn)!' },
  { id: 'SP_THUY1', el: 'THUY', c: '#0ea5e9', mode: 'SELF', name: '🪞 Bùa Thủy - Soi Mặt', costKey: 'SP_THUY1_COST', onKey: 'SP_THUY1_ON', desc: 'Chỉ soi kẻ đánh lén 72h (bảo mật 100% ân nhân tặng quà) — hoàn 100% Bùa nếu không ra ai!' },
  { id: 'SP_THUY3', comboTag: '⚖️ Pháp Đỉnh / ⚔️ Thần Giáp', el: 'THUY', c: '#0ea5e9', mode: 'SELF', name: '❄️ Bùa Thủy - Hoãn Thuế 72h', costKey: 'SP_THUY3_COST', onKey: 'SP_THUY3_ON', desc: 'Độc quyền đóng băng 100% Thuế Sổ Đen 72 giờ cho cả Khối 6 & Khối 7–9!' },
  { id: 'SP_HOA1', el: 'HOA', c: '#f97316', mode: 'DUEL', name: '⚔️ Bùa Hỏa - Thách Đấu 1v1', costKey: 'SP_HOA1_COST', onKey: 'SP_HOA1_ON', desc: '0 giảm VIP, đấu 5 từ đồng đề (khóa cặp 24h riêng): Khối 7–9 3k -> thắng +5.1k (900V vào Hũ); Khối 6 1k -> +1.7k!' },
  { id: 'SP_HOA2', comboTag: '🔥 Ấn Thiên Đỉnh', el: 'HOA', c: '#f97316', mode: 'BALO', name: '🔥 Bùa Hỏa - Giữ Chuỗi L1', costKey: 'SP_HOA2_COST', onKey: 'SP_HOA2_ON', desc: 'Bảo hiểm Combo L1: sai 1 câu không đứt chuỗi (mua nóng trong phòng thi đắt 2x = 4.800V)!' },
  { id: 'SP_HOA3', el: 'HOA', c: '#f97316', mode: 'SHOUT', name: '📢 Bùa Hỏa - Loa Toàn Khối 48h', costKey: 'SP_HOA3_COST', onKey: 'SP_HOA3_ON', desc: 'Ghim lời chúc / thông điệp nổi bật chạy khắp đỉnh Sảnh Chính toàn khối suốt 48 giờ!' },
  { id: 'SP_THO1', el: 'THO', c: '#a8a29e', mode: 'SELF', name: '🪨 Bùa Thổ - Ẩn Thân 72h', costKey: 'SP_THO1_COST', onKey: 'SP_THO1_ON', desc: 'Tàng hình 100% khỏi PvP suốt 72h (max 1/tuần; tự hủy theo Luật Phá Giới nếu chủ động đi đánh)!' },
  { id: 'SP_THO2', el: 'THO', c: '#a8a29e', mode: 'TARGET', name: '🎭 Bùa Thổ - Hóa Hình 24h', costKey: 'SP_THO2_COST', onKey: 'SP_THO2_ON', desc: 'Vui thuần túy (0 mất Giáp, 0 Phản Đòn, 0 khóa cặp): biến hình Linh Vệ Sĩ của bạn thành hình siêu lầy 24h!' },
  { id: 'SP_THO3', el: 'THO', c: '#a8a29e', mode: 'BALO', name: '⏳ Bùa Thổ - Thêm 45 Giây', costKey: 'SP_THO3_COST', onKey: 'SP_THO3_ON', desc: 'Cộng +45 giây ngay trong phòng thi (mua nóng trong thi đắt 2x = 4.000V)!' }
];

function getRuleNum(key, fb) { var v = AppState.rules && AppState.rules[key]; return v !== undefined ? (parseFloat(v) || 0) : fb; }

function syncGoldAndInvFromRes(res) {
  if (!res || !AppState.profile) return;
  if (res.balance !== undefined) AppState.profile.gold = res.balance;
  if (res.inventory) AppState.profile.inventory = res.inventory;
  if (res.blackbook) AppState.profile.blackbook = res.blackbook;
  if (res.farmState) AppState.profile.farmState = res.farmState;
}

async function refreshPvpFromServer(silent) {
  if (!AppState.studentId || AppState.studentId === 'T11') return;
  if (AppState._pvpPromise) { await AppState._pvpPromise; return; }
  try {
    var r = await ApiClient.get('getPvpState', { studentId: AppState.studentId });
    if (r && r.status === 'ok') {
      AppState.pvpState = r;
      if (r.pvpAttackOn !== undefined) AppState.pvpAttackOn = r.pvpAttackOn !== false;
      if (Array.isArray(r.targets) && r.targets.length && (!AppState.students || !AppState.students.length)) {
        AppState.students = r.targets.map(function (t) { return { id: t.id, name: t.name, status: 'ACTIVE', gold: 0 }; });
      }
      if (AppState.profile && typeof r.myGold === 'number') AppState.profile.gold = r.myGold;
      if (AppState.profile && r.myInv) AppState.profile.inventory = r.myInv;
      if (!silent) AppUI.toast('Đã cập nhật dữ liệu mới nhất!');
    }
  } catch (e) {}
}

function todayVnIsoFE_() {
  var d = new Date(Date.now() + 7 * 3600000);
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}

// 1. HINH BO (SO DEN V9.0: THUE 2 BAC 150V/250V, PHUC THU +300V / -600V)
function openBlackbookModal() {
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { renderPreviewLockedBlackbookModal(); return; }
  var p0 = AppState.profile || {}, bb = (p0.blackbook && p0.blackbook.errors) || [], inv = p0.inventory || {};
  var rl = AppState.rules || {}, gold = p0.gold || 0;
  var taxMin = getRuleNum('TAX_MIN_WORDS', 5), t2W = getRuleNum('TAX_TIER2_WORDS', 10);
  var r1 = getRuleNum('TAX_PER_WORD_DAY', 150), r2 = getRuleNum('TAX_TIER2_PER_WORD', 250);
  var taxPer = bb.length >= t2W ? r2 : r1;
  var reviewed = bb.filter(function (w) { return !!AppState.quickReviewed[w.split('::')[0].replace(/[\*~]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()]; }).length;
  var hasRescue = !!(AppState.pvpState && AppState.pvpState.activeBuffs && AppState.pvpState.activeBuffs.rescueBuff);
  var healFree = (Number(rl.HEAL_NO_LOSS_ON) !== 0 && gold <= (parseFloat(rl.HEAL_NO_LOSS_BELOW) || 0)) || hasRescue;
  var usedRevToday = (String(p0.lastRevenge || '').trim() === todayVnIsoFE_()) && !(parseInt(inv._unlockRevenge, 10) > 0);

  var taxAlert = '';
  if (bb.length >= taxMin) {
    taxAlert = '<div style="padding:8px 10px;border-radius:8px;border:2px solid #dc2626;background:#fef2f2;color:#991b1b;font-size:12px;font-weight:900;margin-bottom:8px;">⚠️ THUẾ SỔ ĐEN LŨY TIẾN (' + (bb.length >= t2W ? 'Bậc 2: ≥10 từ' : 'Bậc 1: 5–9 từ') + '): ' + bb.length + ' từ × ' + taxPer + 'V = -' + fmtGold(bb.length * taxPer) + 'V/ngày! Diệt xuống < 5 từ để ngưng Thuế ngay!</div>';
  } else if (bb.length >= Math.max(1, taxMin - 2)) {
    taxAlert = '<div style="padding:7px 10px;border-radius:8px;border:2px dashed #d97706;background:#fffbeb;color:#92400e;font-size:11.5px;font-weight:800;margin-bottom:8px;">🟡 Sắp chạm ngưỡng Thuế: còn ' + (taxMin - bb.length) + ' từ nữa là đủ ' + taxMin + ' từ bị thu -' + fmtGold(taxMin * r1) + 'V/ngày!</div>';
  }
  var rewFix = getRuleNum('BLACKBOOK_REWARD_FIX', 300), penVal = Math.abs(getRuleNum('BLACKBOOK_PENALTY_WRONG', 600));
  var banner = bb.length ? '<div style="padding:9px;border-radius:8px;border:2px solid ' + (healFree ? '#16a34a;background:#dcfce7;color:#166534;' : '#dc2626;background:#fef2f2;color:#991b1b;') + 'font-size:12.5px;font-weight:800;margin-bottom:10px;line-height:1.5;">' +
    (healFree ? ('💚 CHỮA LÀNH SỔ ĐEN 0 MẤT MÁU (' + (hasRescue ? 'Bùa Mộc - Cứu Bạn' : 'Ví <= 0V') + '): Gõ đúng +' + rewFix + 'V &amp; xóa vĩnh viễn, gõ sai 0V!')
      : ('⚠️ <b>PHỤC THÙ SỔ ĐEN:</b> Gõ ĐÚNG xóa vĩnh viễn (+' + rewFix + 'V/từ) · Gõ SAI <b style="color:#dc2626;">PHẠT -' + fmtGold(penVal) + 'V/từ!</b><br>💡 Chạm ôn kỹ ' + reviewed + '/' + bb.length + ' thẻ bên dưới (hoặc mang <b>🔔 Chuông Đỡ Phạt</b> / <b>🔍 Kính Lúp</b>) trước khi vào thi!')) + '</div>' : '';
  var limBanner = (bb.length && usedRevToday) ? '<div style="padding:8px 10px;border-radius:8px;border:2px solid #0284c7;background:#e0f2fe;color:#0369a1;font-size:12px;font-weight:800;margin-bottom:10px;">⏳ Bạn đã dùng lượt Phục Thù hôm nay! Quay lại ngày mai (hoặc dùng ❄️ Bùa Thủy - Hoãn Thuế 72h / 📜 Đại Xá).</div>' : '';

  var listHtml = bb.length ? bb.map(function (w, idx) {
    var p = String(w).split('::'), vn = (p[0] || '').replace(/~/g, ''), en = (p[1] || '').replace(/~/g, ''), tp = p[3] || 'vocab';
    var okRev = !!AppState.quickReviewed[vn.replace(/\*/g, '').replace(/\s+/g, ' ').trim().toLowerCase()];
    return '<div data-act="openQfc" data-idx="' + idx + '" style="background:#0f172a;color:#fff;border:2.5px solid ' + (okRev ? '#22c55e' : '#ef4444') + ';border-radius:9px;padding:10px 12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">' +
      '<div><div style="font-weight:900;color:' + (okRev ? '#86efac' : '#fca5a5') + ';">' + (okRev ? '[Đã ôn] ' : '') + escapeHtml(vn) + '</div><div style="font-size:12px;color:#94a3b8;">' + escapeHtml(en) + '</div></div>' +
      '<span class="pill" style="background:' + (okRev ? '#16a34a' : '#ef4444') + ';color:#fff;">' + escapeHtml(tp.toUpperCase()) + '</span></div>';
  }).join('') : '<div style="text-align:center;padding:24px;color:#16a34a;font-weight:900;">🎉 Sổ Đen sạch sẽ! Bạn không nợ từ nào!</div>';

  var foot = !bb.length ? '' : (usedRevToday
    ? '<button class="btn btn-disabled" style="width:100%;" disabled>ĐÃ DÙNG LƯỢT PHỤC THÙ HÔM NAY (QUAY LẠI NGÀY MAI)</button>'
    : '<button class="btn btn-red" style="width:100%;" data-act="startRevenge">⚔️ VÀO PHÒNG PHỤC THÙ NGUYÊN TỬ (1 LẦN/NGÀY)</button>');
  var superRevChk = (bb.length && !usedRevToday && (inv.COMBO_REV || 0) > 0) ? '<label style="display:flex;gap:8px;align-items:center;margin-bottom:9px;padding:8px 10px;background:linear-gradient(135deg,#dcfce7,#fef08a);border:2.5px solid #16a34a;border-radius:9px;font-size:12.5px;font-weight:900;color:#14532d;cursor:pointer;"><input type="checkbox" id="chkSuperRev" checked style="width:18px;height:18px;"> ⚖️ MANG PHÁP ĐỈNH (SIÊU GHÉP 3 • x' + inv.COMBO_REV + '): Đỡ 5 đòn + 5 soi + +600V/từ &amp; +1 lượt Phục Thù!</label>' : '';
  var revCbBox = superRevChk + ((bb.length && !usedRevToday && typeof renderComboNudgeHtml === 'function') ? renderComboNudgeHtml('blackbook') : '');
  var miniB = (bb.length && typeof renderMiniBaloStripHtml_ === 'function') ? renderMiniBaloStripHtml_('blackbook') : '';
  AppUI.openModal('⚖️ HÌNH BỘ — SỔ ĐEN (' + bb.length + ' TỪ)', taxAlert + limBanner + banner + miniB + revCbBox + listHtml, '#111', '#ef4444', foot);
}

function openQuickCardAt(idx) {
  var bb = (AppState.profile && AppState.profile.blackbook && AppState.profile.blackbook.errors) || [], w = bb[idx]; if (!w) return;
  var p = String(w).split('::'), vn = (p[0] || '').replace(/~/g, ''), en = (p[1] || '').replace(/~/g, ''), m = p[2] || '';
  AppState.quickReviewed[vn.replace(/\*/g, '').replace(/\s+/g, ' ').trim().toLowerCase()] = true;
  var html = '<div style="text-align:center;padding:10px;"><div style="font-size:24px;font-weight:900;color:var(--blue);text-transform:uppercase;">' + escapeHtml(vn) + '</div>' +
    (m ? '<div style="font-size:13px;color:var(--muted);font-weight:700;margin-top:4px;">[' + escapeHtml(m) + ']</div>' : '') +
    '<div style="margin:14px 0;padding:14px;background:#0f172a;color:#facc15;border-radius:10px;font-size:20px;font-weight:900;">' + escapeHtml(en).replace(/\|/g, '<br>') + '</div>' +
    '<div style="display:flex;gap:8px;justify-content:center;"><button class="btn btn-sm btn-yellow" data-act="speakText" data-txt="' + escapeHtml(en) + '" data-acc="UK">NGHE UK</button><button class="btn btn-sm btn-yellow" data-act="speakText" data-txt="' + escapeHtml(en) + '" data-acc="US">NGHE US</button></div></div>';
  AppUI.openModal('ÔN NHANH SỔ ĐEN', html, '#0f172a', '#facc15', '<button class="btn btn-blue" style="width:100%;" data-act="openBB">QUAY LẠI HÌNH BỘ</button>');
}

async function launchRevengeFromBB() {
  var p0 = AppState.profile || {}, bb = (p0.blackbook && p0.blackbook.errors) || [], inv0 = p0.inventory || {};
  if (!bb.length) { AppUI.toast('Sổ Đen đang sạch!'); return; }
  if (String(p0.lastRevenge || '').trim() === todayVnIsoFE_() && !(parseInt(inv0._unlockRevenge, 10) > 0)) { AppUI.toast('Hôm nay bạn đã Phục Thù rồi! Quay lại ngày mai nhé.'); return; }
  var rl = AppState.rules || {}, gold = p0.gold || 0, inv = p0.inventory || {};
  var hasRescue = !!(AppState.pvpState && AppState.pvpState.activeBuffs && AppState.pvpState.activeBuffs.rescueBuff);
  var healNoLoss = (Number(rl.HEAL_NO_LOSS_ON) !== 0 && gold <= (parseFloat(rl.HEAL_NO_LOSS_BELOW) || 0)) || hasRescue;
  var useSuperComboRev = !!(document.getElementById('chkSuperRev') && document.getElementById('chkSuperRev').checked);
  var equipComboRev = !useSuperComboRev && !!(document.getElementById('chkRevCombo') && document.getElementById('chkRevCombo').checked);
  var usePhao = false, useKC = false;
  if (!healNoLoss && gold < getRuleNum('PHAO_TRIGGER_GOLD', 300)) usePhao = await AppUI.confirm('PHAO CỨU SINH', 'Ví dưới ngưỡng an toàn. Dùng Phao Cứu Sinh (giảm nửa thưởng & phạt)?', 'DÙNG PHAO', 'KHÔNG');
  if (!healNoLoss && !useSuperComboRev && (inv.ITM3 || 0) > 0) useKC = await AppUI.confirm('🔔 CHUÔNG ĐỠ PHẠT', 'Bạn có x' + inv.ITM3 + ' Chuông Đỡ Phạt. Mang vào đỡ 3 đòn sai đầu tiên?', 'MANG VÀO', 'ĐỂ DÀNH');
  var qs = bb.map(function (w) { var p = String(w).split('::'); return { vn: p[0] || '', en: p[1] || '', meaning: p[2] || '', type: p[3] || 'vocab' }; }).filter(function (x) { return x.vn && x.en; });
  AppUI.closeModal();
  startExamEngine({ mode: 'revenge', subj: 'revenge', unitPart: 'Sổ Đen', qs: qs, healNoLoss: healNoLoss, usePhao: usePhao, useKimChung: useKC || useSuperComboRev, equipComboRev: equipComboRev, useSuperComboRev: useSuperComboRev });
}

function openBaloModal(optTab) { if (typeof openBaloVltkModal === 'function') openBaloVltkModal(optTab); }

function openMarketModal(tabName) {
  var pvG = AppState.pvpState || {};
  if ((pvG.ghostCount || 0) > 0 && (pvG.ghostDeferred || pvG.ghostMustTake)) { AppUI.toast('🔒 Chợ Đen & Kho Rương tạm khóa tới khi bạn trả bài xong Sổ Tay Thù Vặt!', 4500); if (typeof openGhostQuestModal === 'function') openGhostQuestModal(); return; }
  if (tabName === 'community') { openVoLamHubModal(); return; }
  if (tabName) AppState.marketTab = tabName;
  if (AppState.marketTab === 'community') AppState.marketTab = 'basic';
  renderMarketBody();
  refreshPvpFromServer(true).then(function () { if (document.getElementById('s16ModalOv').classList.contains('show') && AppState.inMarketModal) renderMarketBody(); });
}

function openVoLamHubModal() {
  AppState.inMarketModal = false;
  var pv = AppState.pvpState || {}, pvpOn = AppState.pvpAttackOn !== false && pv.pvpAttackOn !== false;
  var title = pvpOn ? '⚔️ VÕ LÂM GIAO CHIẾN — 1V1, MẬT ÁN & SOS' : '🕊️ GIAO LƯU ĐẤU TRÍ 1V1 — MƯA LÌ XÌ & SOS (KHỐI 6)';
  AppUI.openModal(title, buildCommunityHtml(pv), '#1e1b4b', '#facc15', '<button class="btn btn-sm btn-yellow" data-act="openMarket">🏪 SANG CHỢ ĐEN</button>');
  refreshPvpFromServer(true).then(function () {
    if (document.getElementById('s16ModalOv').classList.contains('show') && !AppState.inMarketModal) {
      AppUI.openModal(title, buildCommunityHtml(AppState.pvpState || {}), '#1e1b4b', '#facc15', '<button class="btn btn-sm btn-yellow" data-act="openMarket">🏪 SANG CHỢ ĐEN</button>');
    }
  });
}

function renderMarketCard_(o) {
  var isPrev = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
  var allowV = o.noVip ? false : true;
  var prObj = (!isPrev && typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(o.cost, allowV, allowV, o.id) : { finalPrice: o.cost, usedFlash: false, discPct: 0 };
  var pHtml = isPrev ? previewPriceBadgeHtml() : ((typeof fmtPriceTagFE === 'function') ? fmtPriceTagFE(o.cost, allowV, allowV, o.id) : ('<b style="color:#b45309;">' + fmtGold(o.cost) + 'V</b>'));
  var myVipT = (!isPrev && typeof getClientVipInfo === 'function') ? getClientVipInfo().tier : 0, lockVip = !isPrev && (o.minVip || 0) > myVipT;
  var dailyMax = (!isPrev && (o.id === 'ITM1' || o.id === 'ITM2' || o.id === 'SP_KIM2')) ? (o.id === 'SP_KIM2' ? 2 : (o.id === 'ITM1' ? getRuleNum('ITM1_MAX_DAY', 3) : 3)) : 0;
  var boughtD = (dailyMax && typeof getDailyBoughtCntFE === 'function') ? getDailyBoughtCntFE(o.id) : 0;
  var soldOutD = dailyMax > 0 && boughtD >= dailyMax, poor = isPrev || o.gold < prObj.finalPrice || soldOutD || lockVip;
  var hotLbl = prObj.usedFlash ? ('🔥 FLASH -' + prObj.discPct + '%') : (isPrev && typeof scrubPreviewGold_ === 'function' ? scrubPreviewGold_(o.hot || '') : o.hot);
  var hotH = hotLbl ? ('<span class="pill hot-badge-wow" style="background:' + (prObj.usedFlash ? '#dc2626' : (o.hotBg || '#dc2626')) + ';color:' + (prObj.usedFlash ? '#fef08a' : (o.hotFg || '#fff')) + ';margin-right:4px;">' + escapeHtml(hotLbl) + '</span>') : '';
  var limTxt = isPrev ? '' : (dailyMax ? (soldOutD ? ('⛔ HẾT LƯỢT (' + boughtD + '/' + dailyMax + ')') : ('⚠️ CÒN ' + (dailyMax - boughtD) + '/' + dailyMax + '/N')) : o.limit);
  var limH = limTxt ? ('<span class="pill" style="background:' + (soldOutD ? '#991b1b;color:#fff;' : '#111;color:#facc15;') + 'margin-right:4px;">' + escapeHtml(limTxt) + '</span>') : '';
  var cbH = o.comboTag ? ('<span class="pill" style="background:#fef08a;color:#9a3412;">' + escapeHtml(o.comboTag) + '</span>') : '';
  var qtyH = (!isPrev && o.owned > 0) ? ('<span class="pill" style="background:#dcfce7;color:#166534;">Có x' + o.owned + '</span>') : '';
  var topBadges = (hotH || limH || cbH || qtyH) ? ('<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">' + hotH + limH + cbH + qtyH + '</div>') : '';
  var actHtml = isPrev ? ('<button class="btn btn-sm btn-disabled" data-act="previewLockTip" data-feat="' + escapeHtml(o.name) + '">🔒 SẮP MỞ</button>')
    : ('<button class="btn btn-sm ' + (poor ? 'btn-disabled' : (o.btnCls || 'btn-purple')) + '" ' + (lockVip ? 'disabled' : o.actAttr) + '>' + (lockVip ? ('🔒 VIP ' + o.minVip) : (o.btnLabel || '🛒 MUA')) + '</button>');
  return '<div class="neo-card' + (prObj.usedFlash ? ' flash-hot-card' : '') + '" style="margin:0;background:' + (o.bg || '#fff') + ';border-color:' + (o.border || '#111') + ';border-left:7px solid ' + (o.accent || '#111') + ';display:flex;flex-direction:column;justify-content:space-between;padding:12px;">' +
    '<div>' + topBadges + '<div class="mkt-title-row">' + (typeof s16ItemIconHtml === 'function' ? s16ItemIconHtml(o.id, 'mkt-ic-img') : '') + '<b style="font-size:14.5px;color:#111;line-height:1.3;">' + escapeHtml(o.name) + '</b></div>' +
    '<div style="font-size:12.5px;color:#334155;font-weight:700;margin:5px 0 0 0;line-height:1.45;">' + escapeHtml(typeof scrubPreviewGold_ === 'function' ? scrubPreviewGold_(o.desc) : o.desc) + '</div></div>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:9px;padding-top:7px;border-top:2px dashed rgba(0,0,0,0.14);flex-wrap:wrap;">' +
      '<span style="font-size:14.5px;">' + pHtml + '</span>' +
      '<div style="display:flex;gap:4px;"><button class="btn btn-sm btn-yellow" data-act="openRoiCalc" data-k="' + o.id + '" title="Bảng ROI 7N/15N/30N">🧮</button><button class="btn btn-sm" style="background:#fff;color:#111;" data-act="openItemDemo" data-k="' + o.id + '">XEM</button>' + actHtml + '</div></div></div>';
}

function renderMarketBody() {
  AppState.inMarketModal = true;
  var gold = (AppState.profile && AppState.profile.gold) || 0, inv = (AppState.profile && AppState.profile.inventory) || {}, tab = AppState.marketTab || 'basic';
  if (tab === 'community') tab = 'basic';
  var pv = AppState.pvpState || {}, pvpOn = AppState.pvpAttackOn !== false && pv.pvpAttackOn !== false;
  var tabs = [
    { k: 'basic', n: '1. Học Tập' }, { k: 'spells', n: pvpOn ? '2. Bùa 5 Hành' : '2. Bùa Hòa Bình' },
    { k: 'vip', n: '3. VIP & Vệ Sĩ' }, { k: 'perks', n: '4. Đặc Quyền' }, { k: 'lottery', n: '5. Rương & Quỹ' }
  ];
  var bar = '<div class="mkt-tabs-5">' + tabs.map(function (t) {
    return '<button class="btn btn-sm ' + (tab === t.k ? 'btn-yellow' : 'btn-dark') + '" style="padding:8px 4px;font-size:12px;white-space:nowrap;" data-act="swMarketTab" data-tab="' + t.k + '">' + t.n + '</button>';
  }).join('') + '</div>';

  var isPvM = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
  var body = (isPvM ? '<div class="neo-card" style="background:#eff6ff;border-color:#2563eb;font-size:13px;font-weight:800;color:#1e3a8a;">👀 <b>THAM QUAN:</b> Bấm <b>[XEM]</b> trên từng món để đọc bảng ROI 7N/15N/30N!</div>' : '<div style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><button class="btn btn-sm" style="background:#f0fdf4;color:#14532d;border-color:#16a34a;" data-act="openCharter">🛡️ HIẾN CHƯƠNG 10 ĐIỀU</button><button class="btn btn-sm btn-green" data-act="openGiftModal">🎁 TẶNG QUÀ BẠN (+10% GÓI · 0 GIẢM VIP)</button></div>') + (isPvM ? '' : (typeof renderFlashSaleBarHtml === 'function' ? renderFlashSaleBarHtml() : ''));
  if (pv.examLocked) body += '<div class="neo-card" style="background:#fef2f2;border-color:#dc2626;font-size:12.5px;font-weight:900;color:#b91c1c;">ĐANG KHÓA TUẦN THI: Tạm khóa Bùa PvP &amp; Rương!</div>';
  if (pv.hasOverdue) body += '<div class="neo-card" style="background:#fef3c7;border-color:#d97706;font-size:12.5px;font-weight:900;color:#92400e;">Bạn đang có bài quá hạn Deadline! Hoàn thành bài thiếu để mở khóa PvP.</div>';

  if (tab === 'basic') {
    var mkBuy = function (id, ck, fb) { return 'data-act="buyShopToBalo" data-id="' + id + '" data-ck="' + ck + '" data-fb="' + fb + '"'; };
    var examItems = [
      { id: 'ITM1', comboTag: '🔥 Ấn Thiên Đỉnh', hot: '🔥 SIÊU HOT', hotBg: '#dc2626', bg: '#fff1f2', accent: '#e11d48', name: '🔮 Gương Soi Đề', cost: getRuleNum('ITM1_COST', 2400), desc: 'Soi trước 100% câu hỏi đề L1 (0 Vàng) trước khi thi thật để chắc chắn 10/10!', actAttr: mkBuy('ITM1', 'ITM1_COST', 2400), btnCls: 'btn-red', owned: inv.ITM1 || 0 },
      { id: 'ITM2', hot: '💎 SIÊU LỜI', hotBg: '#16a34a', bg: '#f0fdf4', accent: '#16a34a', name: '🍵 Linh Đan Tập Trung 25p', cost: getRuleNum('ITM2_COST', 5000), desc: '25 phút cộng +10% & x2 Combo mọi bài L1 >= 9.0đ (trần +3.500V/bài)!', actAttr: mkBuy('ITM2', 'ITM2_COST', 5000), btnCls: 'btn-green', owned: inv.ITM2 || 0 },
      { id: 'SP_KIM3', comboTag: '🔥 Ấn Thiên Đỉnh', bg: '#fefce8', accent: '#eab308', name: '🏅 Bùa Kim - Nhân Điểm 10', cost: getRuleNum('SP_KIM3_COST', 2000), desc: 'Thi L1 >= 9.0đ (0 rời Tab) → thưởng thêm +15% Vàng (trần +2.800V)!', actAttr: mkBuy('SP_KIM3', 'SP_KIM3_COST', 2000), btnCls: 'btn-yellow', owned: inv.SP_KIM3 || 0 },
      { id: 'SP_HOA2', comboTag: '🔥 Ấn Thiên Đỉnh', bg: '#fff7ed', accent: '#f97316', name: '🔥 Bùa Hỏa - Giữ Chuỗi L1', cost: getRuleNum('SP_HOA2_COST', 2400), desc: 'Sai 1 câu không đứt Combo (mua nóng trong phòng thi đắt 2x = 4.800V)!', actAttr: mkBuy('SP_HOA2', 'SP_HOA2_COST', 2400), btnCls: 'btn-red', owned: inv.SP_HOA2 || 0 },
      { id: 'SP_THO3', bg: '#eff6ff', accent: '#2563eb', name: '⏳ Bùa Thổ - Thêm 45 Giây', cost: getRuleNum('SP_THO3_COST', 2000), desc: 'Cộng +45 giây trong phòng thi (mua nóng trong phòng thi đắt 2x = 4.000V)!', actAttr: mkBuy('SP_THO3', 'SP_THO3_COST', 2000), btnCls: 'btn-blue', owned: inv.SP_THO3 || 0 },
      { id: 'LOUPE', comboTag: '⚖️ Pháp Đỉnh', bg: '#ecfeff', accent: '#0891b2', name: '🔍 Kính Lúp Soi Chữ', cost: getRuleNum('LOUPE_COST', 1200), desc: 'Mở gợi ý 2 chữ đầu + loa đọc — dùng được cả ở Thi L1 & Phục Thù Sổ Đen!', actAttr: mkBuy('LOUPE', 'LOUPE_COST', 1200), btnCls: 'btn-blue', owned: inv.LOUPE || 0 }
    ];
    var healItems = [
      { id: 'ITM3', comboTag: '⚖️ Pháp Đỉnh', bg: '#faf5ff', accent: '#7c3aed', name: '🔔 Chuông Đỡ Phạt', cost: getRuleNum('ITM3_COST', 1600), desc: 'Đỡ 3 đòn phạt -600V đầu tiên khi gõ sai trong Phòng Phục Thù Sổ Đen!', actAttr: mkBuy('ITM3', 'ITM3_COST', 1600), btnCls: 'btn-purple', owned: inv.ITM3 || 0 },
      { id: 'SP_THUY3', comboTag: '⚖️ Pháp Đỉnh / ⚔️ Thần Giáp', hot: '💎 CỨU THUẾ', hotBg: '#0284c7', bg: '#e0f2fe', accent: '#0284c7', name: '❄️ Bùa Thủy - Hoãn Thuế 72h', cost: getRuleNum('SP_THUY3_COST', 2000), desc: 'Độc quyền đóng băng 100% Thuế Sổ Đen 72 giờ cho cả Khối 6 & Khối 7–9!', actAttr: mkBuy('SP_THUY3', 'SP_THUY3_COST', 2000), btnCls: 'btn-blue', owned: inv.SP_THUY3 || 0 },
      { id: 'SP_DAIXA', minVip: 1, hot: '🔒 VIP 1+', hotBg: '#b91c1c', bg: '#fef2f2', accent: '#dc2626', name: '📜 Sắc Lệnh Đại Xá', cost: getRuleNum('SP_DAIXA_COST', 24000), desc: 'Quét sạch 100% Sổ Đen trong 1 giây (cất Balo dùng lúc cần; khảo lại sau 2–5 lần đăng nhập)!', actAttr: mkBuy('SP_DAIXA', 'SP_DAIXA_COST', 24000), btnCls: 'btn-red', owned: inv.SP_DAIXA || 0 },
      { id: 'ITM5', bg: '#fff7ed', accent: '#ea580c', name: '📜 Thánh Chỉ Ân Xá (3 Từ)', cost: getRuleNum('ITM5_COST', 5000), desc: 'Rút nhanh 3 từ khỏi Sổ Đen để hạ xuống dưới ngưỡng Thuế 5 từ.', actAttr: mkBuy('ITM5', 'ITM5_COST', 5000), btnCls: 'btn-purple', owned: inv.ITM5 || 0 }
    ];
    body += '<div style="font-weight:900;font-size:13px;color:#1e3a8a;margin:4px 0 7px 0;">📚 A. 6 VẬT PHẨM &amp; BÙA THI L1 (MUA CẤT BALO):</div><div class="grid-2">' + examItems.map(function (x) { x.gold = gold; return renderMarketCard_(x); }).join('') + '</div>' +
      '<div style="font-weight:900;font-size:13px;color:#b91c1c;margin:13px 0 7px 0;">⚖️ B. CỨU SỔ ĐEN &amp; CHỐNG THUẾ 2 BẬC (150V/250V):</div><div class="grid-2">' + healItems.map(function (x) { x.gold = gold; return renderMarketCard_(x); }).join('') + '</div>';
  } else if (tab === 'spells') {
    var mkBuyP = function (id, ck, fb) { return 'data-act="buyShopToBalo" data-id="' + id + '" data-ck="' + ck + '" data-fb="' + fb + '"'; };
    var filt = AppState.spellFilter || 'ALL';
    var fBtns = pvpOn ? [{ k: 'ALL', n: 'Tất Cả' }, { k: 'DEF', n: '🛡️ Khiên & Ẩn Thân' }, { k: 'ATK', n: '🗡️ Rút Vàng & 1v1' }, { k: 'SPY', n: '🪞 Soi & Phản Đòn' }, { k: 'SOC', n: '🌿 Đồng Đội' }]
      : [{ k: 'ALL', n: '🕊️ Tất Cả Bùa Hòa Bình Khối 6' }];
    body += (!pvpOn ? '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;color:#14532d;font-size:12.5px;font-weight:900;">🕊️ CHẾ ĐỘ KHỐI 6 HÒA BÌNH: Tắt hoàn toàn PvP rút Vàng — chỉ giữ học tập, hợp sức đánh Boss chung, Giao Lưu Đấu Trí 1v1 (1kV) &amp; bùa đồng đội!</div>' : '') +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">' + fBtns.map(function (f) { return '<button class="btn btn-sm ' + (filt === f.k ? 'btn-yellow' : '') + '" data-act="filtSpell" data-el="' + f.k + '">' + f.n + '</button>'; }).join('') + '</div>';
    var duelC = pvpOn ? getRuleNum('SP_HOA1_COST', 3000) : getRuleNum('SP_HOA1_G6_COST', 1000);
    var pvpCards = [
      { grp: 'ATK', pvpOnly: true, id: 'SP_KIM1', hot: '🔥 3 TẦNG BƠM', hotBg: '#dc2626', limit: '⚠️ 1 BÙA CÔNG DUY NHẤT', bg: '#fff1f2', accent: '#e11d48', name: '🗡️ Bùa Kim - Rút Vàng', cost: getRuleNum('SP_KIM1_COST', 2000), desc: 'Rút 6% ví (>=30kV, 15% thuế vào Hũ). Gặp Khiên chọn Tầng 1 (+0V) / Tầng 2 (+2kV, +35%) / Tầng 3 (+4kV, +65%)!', actAttr: mkBuyP('SP_KIM1', 'SP_KIM1_COST', 2000), btnCls: 'btn-red', owned: inv.SP_KIM1 || 0 },
      { grp: 'DEF', pvpOnly: true, id: 'PEACE_1D', bg: '#eff6ff', accent: '#2563eb', name: '🛡️ Bùa Thổ - Bình An 1N', cost: getRuleNum('PEACE_1D_COST', 2500), desc: '2 Lớp Giáp chặn 70% PvP (chỉ thủ PvP; khiên nhỏ vá +1 Giáp không đè khiên lớn).', actAttr: mkBuyP('PEACE_1D', 'PEACE_1D_COST', 2500), btnCls: 'btn-blue', owned: inv.PEACE_1D || 0 },
      { grp: 'DEF', pvpOnly: true, id: 'PEACE_3D', comboTag: '⚔️ Thần Giáp 3N', hot: '💎 PHỔ BIẾN', hotBg: '#16a34a', bg: '#f0fdf4', accent: '#16a34a', name: '🛡️ Bùa Thổ - Bình An 3N', cost: getRuleNum('PEACE_3D_COST', 6000), desc: '3 Lớp Giáp chặn 75% PvP trong 72h (nguyên liệu ghép ⚔️ Thần Giáp 3N)!', actAttr: mkBuyP('PEACE_3D', 'PEACE_3D_COST', 6000), btnCls: 'btn-green', owned: inv.PEACE_3D || 0 },
      { grp: 'DEF', pvpOnly: true, id: 'PEACE_7D', minVip: 1, hot: '🔒 VIP 1+', hotBg: '#7c3aed', bg: '#faf5ff', accent: '#7c3aed', name: '🛡️ Bùa Thổ - Bình An 7N', cost: getRuleNum('PEACE_7D_COST', 12000), desc: '5 Lớp Giáp kiên cố chặn 80% PvP trọn 7 ngày!', actAttr: mkBuyP('PEACE_7D', 'PEACE_7D_COST', 12000), btnCls: 'btn-purple', owned: inv.PEACE_7D || 0 },
      { grp: 'DEF', pvpOnly: true, id: 'SP_THO1', limit: '⚠️ MAX 1/TUẦN', bg: '#f5f5f4', accent: '#78716c', name: '🪨 Bùa Thổ - Ẩn Thân 72h', cost: getRuleNum('SP_THO1_COST', 9600), desc: 'Tàng hình hoàn toàn 72h (tự hủy theo Luật Phá Giới nếu chủ động đi đánh)!', actAttr: mkBuyP('SP_THO1', 'SP_THO1_COST', 9600), btnCls: 'btn-dark', owned: inv.SP_THO1 || 0 },
      { grp: 'SPY', pvpOnly: true, id: 'SP_KIM2', comboTag: '⚔️ Thần Giáp 3N', hot: '⚡ NỔ TRƯỚC KHIÊN', hotBg: '#d97706', bg: '#fff7ed', accent: '#f97316', name: '⚡ Bùa Kim - Phản Đòn (1 Lần)', cost: getRuleNum('SP_KIM2_COST', 2000), desc: 'Gài kín Balo: hủy cả Tầng 3, lật mặt & phạt kẻ đánh -4.000V -> bạn +3.400V, Hũ +600V!', actAttr: mkBuyP('SP_KIM2', 'SP_KIM2_COST', 2000), btnCls: 'btn-yellow', owned: inv.SP_KIM2 || 0 },
      { grp: 'SPY', pvpOnly: true, id: 'SP_REFLECT7D', minVip: 2, hot: '🔒 VIP 2+ · 4 LẦN', hotBg: '#b45309', bg: '#fefce8', accent: '#eab308', name: '⚡ Gói Phản Đòn 7N (4 Lần)', cost: getRuleNum('SP_REFLECT7D_COST', 16000), desc: '4 lần Phản Đòn bí mật suốt 7 ngày (+3.400V/lần, Hũ +600V)!', actAttr: mkBuyP('SP_REFLECT7D', 'SP_REFLECT7D_COST', 16000), btnCls: 'btn-red', owned: inv.SP_REFLECT7D || 0 },
      { grp: 'SPY', pvpOnly: true, id: 'SP_THUY1', bg: '#ecfeff', accent: '#0891b2', name: '🪞 Bùa Thủy - Soi Mặt', cost: getRuleNum('SP_THUY1_COST', 2000), desc: 'Chỉ soi kẻ đánh lén 72h (0 soi ân nhân) — hoàn 100% Bùa nếu soi không ra ai!', actAttr: mkBuyP('SP_THUY1', 'SP_THUY1_COST', 2000), btnCls: 'btn-blue', owned: inv.SP_THUY1 || 0 },
      { grp: 'SPY', pvpOnly: true, id: 'SP_SPY_CHECK', bg: '#f1f5f9', accent: '#334155', name: '🕵️ Bùa Thủy - Mật Thám', cost: getRuleNum('SP_SPY_CHECK_COST', 1600), desc: 'Kiểm tra trạng thái lộ mặt các phi vụ 72h + tùy chọn 💨 Xóa Dấu 24h (4.000V).', actAttr: mkBuyP('SP_SPY_CHECK', 'SP_SPY_CHECK_COST', 1600), btnCls: 'btn-dark', owned: inv.SP_SPY_CHECK || 0 },
      { grp: 'ATK', id: 'SP_HOA1', noVip: true, bg: '#fff7ed', accent: '#ea580c', name: pvpOn ? '⚔️ Bùa Hỏa - Thách Đấu 1v1' : '🎓 Giao Lưu Đấu Trí 1v1', cost: duelC, desc: pvpOn ? '0 giảm VIP · 3k/bên -> thắng +5.100V (900V vào Hũ · khóa cặp 24h riêng)!' : '0 giảm VIP · 1k/bên -> thắng +1.700V (300V vào Tụ Bảo Bồn)!', actAttr: mkBuyP('SP_HOA1', pvpOn ? 'SP_HOA1_COST' : 'SP_HOA1_G6_COST', duelC), btnCls: 'btn-red', owned: inv.SP_HOA1 || 0 },
      { grp: 'SOC', id: 'SP_MOC1', limit: '⚠️ MAX 1/TUẦN', hot: '🟡 +1 RƯƠNG', hotBg: '#16a34a', bg: '#f0fdf4', accent: '#22c55e', name: '🌿 Bùa Mộc - Học Chung 48h', cost: getRuleNum('SP_MOC1_COST', 2000), desc: 'Kết đôi 48h (0 khóa cặp): cả 2 đạt >= 8.5đ mỗi bạn nhận +1 🟡 Rương Nhiệm Vụ!', actAttr: mkBuyP('SP_MOC1', 'SP_MOC1_COST', 2000), btnCls: 'btn-green', owned: inv.SP_MOC1 || 0 },
      { grp: 'SOC', id: 'SP_MOC2', noVip: true, bg: '#ecfdf5', accent: '#059669', name: '💚 Bùa Mộc - Cứu Bạn Sổ Đen', cost: getRuleNum('SP_MOC2_COST', 2400), desc: '0 giảm VIP: tặng buff Sổ Đen 0 mất máu + 3 Kính Lúp soi chữ (cho ẩn danh vĩnh viễn)!', actAttr: mkBuyP('SP_MOC2', 'SP_MOC2_COST', 2400), btnCls: 'btn-green', owned: inv.SP_MOC2 || 0 },
      { grp: 'SOC', id: 'SP_THO2', bg: '#f5f5f4', accent: '#78716c', name: '🎭 Bùa Thổ - Hóa Hình 24h', cost: getRuleNum('SP_THO2_COST', 2400), desc: 'Vui thuần túy (0 mất Giáp, 0 Phản Đòn, 0 khóa cặp): đổi Linh Vệ Sĩ của bạn thành hình siêu lầy 24h!', actAttr: mkBuyP('SP_THO2', 'SP_THO2_COST', 2400), btnCls: 'btn-dark', owned: inv.SP_THO2 || 0 },
      { grp: 'SOC', id: 'SP_HOA3', bg: '#fff7ed', accent: '#ea580c', name: '📢 Bùa Hỏa - Loa Toàn Khối 48h', cost: getRuleNum('SP_HOA3_COST', 7000), desc: 'Ghim lời chúc / thông điệp nổi bật chạy khắp Sảnh Chính toàn khối suốt 48 giờ!', actAttr: mkBuyP('SP_HOA3', 'SP_HOA3_COST', 7000), btnCls: 'btn-yellow', owned: inv.SP_HOA3 || 0 }
    ];
    body += '<div class="grid-2">' + pvpCards.filter(function (c) { return (pvpOn || !c.pvpOnly) && (filt === 'ALL' || c.grp === filt); }).map(function (x) { x.gold = gold; return renderMarketCard_(x); }).join('') + '</div>';
  } else if (tab === 'vip') {
    body += (typeof buildVipTabHtml === 'function' ? buildVipTabHtml(gold) : '');
  } else if (tab === 'perks') {
    body += (typeof buildPerksTabHtml === 'function' ? buildPerksTabHtml(gold) : '');
  } else {
    body += buildLotteryHtml(pv);
  }
  AppUI.openModal(isPvM ? '🏪 THAM QUAN CHỢ ĐEN S16 (KHỞI ĐỘNG)' : ('🏪 CHỢ ĐEN S16 V9.0 • VÍ: ' + fmtGold(gold) + 'V'), bar + body, '#2e1065', '#facc15', '');
}

function buildCommunityHtml(pv) {
  var duels = pv.pendingDuels || [], rains = pv.activeRains || [], inbox = pv.mysteryInbox || [], sos = pv.sosList || [];
  var pvpOn = AppState.pvpAttackOn !== false && pv.pvpAttackOn !== false, hasHidden = inbox.some(function (m) { return !m.revealed; });
  return '<div class="neo-card" style="background:#fff1f2;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>' + (pvpOn ? '⚔️ LÔI ĐÀI ĐỒNG ĐỀ 1V1' : '🎓 GIAO LƯU ĐẤU TRÍ 1V1 (KHỐI 6)') + '</b><button class="btn btn-sm btn-red" data-act="castSpell" data-id="SP_HOA1">GỬI LỜI MỜI 1V1</button></div>' +
    (duels.length ? duels.map(function (d) {
      return '<div style="padding:8px;border:2px solid #ef4444;border-radius:8px;margin-bottom:6px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><div style="font-size:13px;"><b>' + escapeHtml(d.senderName) + '</b> mời đấu ' + d.wordCount + ' từ (Phí ' + fmtGold(d.joinCost) + 'V · Thắng +' + fmtGold(d.prize) + 'V)</div><div><button class="btn btn-sm btn-yellow" data-act="accDuel" data-ev="' + escapeHtml(d.eventId) + '" data-cost="' + d.joinCost + '">NHẬN ĐẤU</button> <button class="btn btn-sm" data-act="decDuel" data-ev="' + escapeHtml(d.eventId) + '">Từ chối</button></div></div>';
    }).join('') : '<div style="font-size:12.5px;color:var(--muted);">Chưa có lời mời 1v1 nào.</div>') + '</div>' +
    '<div class="neo-card" style="background:#fefce8;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b style="display:inline-flex;align-items:center;gap:6px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ev_rain', 'ev-card-ic', 'Mưa Lì Xì', '🧧') : '🧧') + 'MƯA LÌ XÌ KIẾN THỨC</b><button class="btn btn-sm btn-yellow" data-act="launchRain">KHAO LỚP (' + fmtGold(getRuleNum('RAIN_COST', 10000)) + 'V)</button></div>' +
    (rains.length ? rains.map(function (r) {
      return '<div style="padding:8px;border:2px solid #eab308;border-radius:8px;margin-bottom:6px;background:#fff;display:flex;justify-content:space-between;align-items:center;"><div style="font-size:13px;"><b>' + escapeHtml(r.senderName) + '</b> — Còn ' + r.remaining + '/' + r.total + ' bao</div>' + (r.alreadyClaimed ? '<span style="font-size:12px;color:var(--muted);">Đã tham gia</span>' : '<button class="btn btn-sm btn-red" data-act="openRain" data-ev="' + escapeHtml(r.eventId) + '">NHẶT BAO</button>') + '</div>';
    }).join('') : '<div style="font-size:12.5px;color:var(--muted);">Chưa có cơn Mưa Lì Xì nào.</div>') + '</div>' +
    (pvpOn ? ('<div class="neo-card" style="background:#eff6ff;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;flex-wrap:wrap;"><b>🕵️ HỘP MẬT ÁN THÙ ĐỊCH (72H)</b>' + (hasHidden ? '<button class="btn btn-sm btn-blue" data-act="castSpell" data-id="SP_THUY1">🪞 SOI MẶT (' + fmtGold(getRuleNum('SP_THUY1_COST', 2000)) + 'V)</button>' : '') + '</div>' +
      (inbox.length ? inbox.map(function (m) {
        return '<div style="padding:7px;border:2px solid #93c5fd;border-radius:8px;margin-bottom:6px;background:#fff;font-size:12.5px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><span><b>' + escapeHtml(m.senderName) + '</b> (' + escapeHtml(m.time) + '): ' + escapeHtml(m.summary) + '</span>' + (m.revealed && m.senderId && m.type !== 'SP_THO2' ? ('<button class="btn btn-sm btn-red" data-act="retaliateTarget" data-id="' + escapeHtml(m.senderId) + '" data-name="' + escapeHtml(m.senderName) + '">⚔️ TRẢ ĐŨA</button>') : '') + '</div>';
      }).join('') : '<div style="font-size:12.5px;color:var(--muted);">72h qua chưa bị ai tấn công!</div>') + '</div>') : '') +
    '<div class="neo-card" style="background:#f0fdf4;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b style="display:inline-flex;align-items:center;gap:6px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ev_sos', 'ev-card-ic', 'SOS', '🆘') : '🆘') + 'BẢNG TÍN HIỆU SOS SỔ ĐEN</b><button class="btn btn-sm btn-green" data-act="postSos">PHÁT SOS</button></div>' +
    (sos.length ? sos.map(function (s) {
      return '<div style="padding:7px;border:2px solid #16a34a;border-radius:8px;margin-bottom:6px;background:#fff;display:flex;justify-content:space-between;align-items:center;"><span style="font-size:13px;"><b>' + escapeHtml(s.name) + '</b> kẹt ' + s.bbCount + ' từ Sổ Đen</span>' + (s.studentId !== AppState.studentId ? '<button class="btn btn-sm btn-green" data-act="rescueFriend" data-id="' + escapeHtml(s.studentId) + '" data-name="' + escapeHtml(s.name) + '">💚 CỨU BẠN</button>' : '') + '</div>';
    }).join('') : '<div style="font-size:12.5px;color:var(--muted);">Chưa có tín hiệu SOS nào.</div>') + '</div>';
}

function buildLotteryHtml(pv) { return (typeof buildNewChestAndLottoHtml === 'function') ? buildNewChestAndLottoHtml(pv) : ''; }

// 4. SO MUC TIEU TIM NHANH KHONG DAU (SP_KIM1 -> MO 3 TANG BOM XAC SUAT!)
function openTargetPickerModal(spellId) {
  var sp = SPELLS_15_S16.find(function (x) { return x.id === spellId; }); if (!sp) return;
  AppState.pendingSpellId = spellId;
  var anonBox = (spellId === 'SP_HOA1' || spellId === 'SP_MOC2') ? '<label style="display:flex;gap:8px;align-items:center;margin-bottom:8px;font-size:12px;font-weight:800;cursor:pointer;"><input type="checkbox" id="s16DuelAnon" ' + (spellId === 'SP_HOA1' ? 'checked' : '') + '> 🕵️ ' + (spellId === 'SP_MOC2' ? 'Ẩn danh vĩnh viễn (Soi Mặt không bao giờ soi ra ân nhân!)' : 'Gửi lời mời 1v1 dưới dạng Ẩn Danh') + '</label>' : '';
  var html = '<div style="font-size:12px;font-weight:700;margin-bottom:8px;">' + escapeHtml(sp.desc) + (AppState.usingFromBalo ? ' <span class="pill" style="background:#dcfce7;color:#166534;">🎒 Dùng từ Balo (0V)</span>' : '') + '</div>' + anonBox +
    '<input id="s16TargetSearch" class="inp" style="margin-bottom:10px;font-size:13px;" placeholder="Gõ tên bạn (không dấu cũng được) để tìm nhanh..."><div id="s16TargetListBox"></div>';
  AppUI.openModal('CHỌN BẠN: ' + sp.name, html, '#0f172a', '#facc15', '');
  renderTargetPickerList('');
  var inp = document.getElementById('s16TargetSearch');
  if (inp) inp.oninput = function () { renderTargetPickerList(inp.value); };
}

function renderTargetPickerList(qRaw) {
  var box = document.getElementById('s16TargetListBox'); if (!box) return;
  var q = stripVN(qRaw).trim(), spId = AppState.pendingSpellId, list = (AppState.pvpState && AppState.pvpState.targets) || [];
  var protMin = fmtGold(getRuleNum('PVP_PROTECT_MIN_GOLD', 30000));
  var mapped = list.filter(function (t) { return !q || stripVN(t.name).indexOf(q) > -1; }).map(function (t) {
    var blocked = false, note = t.note;
    if (spId === 'SP_MOC2') { blocked = !t.needHelp; note = t.needHelp ? ('🆘 Cần Cứu Bạn (' + t.bbCount + ' từ Sổ Đen)') : 'Sổ Đen < 3 từ (chưa cần cứu)'; }
    else if (spId === 'SP_MOC1' || spId === 'SP_THO2') { blocked = false; note = spId === 'SP_THO2' ? '🎭 Vui thuần túy (0 mất Giáp, 0 khóa cặp)' : '🌿 Học Chung 48h (0 khóa cặp)'; }
    else if (spId === 'SP_HOA1') { blocked = false; note = '⚔️ Sẵn sàng thi đấu đồng đề 1v1'; }
    else {
      if (t.status === 'SHIELDED' || t.status === 'STEALTH' || t.status === 'PAIR_LOCKED') blocked = true;
      else if (spId === 'SP_KIM1' && t.protectedGold) { blocked = true; note = '🛡️ Ví Bảo Hộ (< ' + protMin + 'V — Triều Đình bảo vệ)'; }
    }
    return { t: t, blocked: blocked, note: note };
  });
  mapped.sort(function (a, b) { return (a.blocked ? 1 : 0) - (b.blocked ? 1 : 0); });
  box.innerHTML = mapped.map(function (x) {
    var t = x.t, actAttr = (spId === 'SP_KIM1') ? 'data-act="openBoostPicker"' : 'data-act="execTargetSpell"';
    return '<div style="border:2px solid #111;border-radius:8px;padding:8px 10px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;' + (x.blocked ? 'opacity:0.55;background:#f8fafc;' : 'background:#fff;') + '">' +
      '<div><b>' + escapeHtml(t.name) + '</b><div style="font-size:11px;color:var(--muted);font-weight:800;">' + escapeHtml(x.note) + '</div></div>' +
      '<button class="btn btn-sm ' + (x.blocked ? 'btn-disabled' : 'btn-red') + '" ' + (x.blocked ? 'disabled' : actAttr + ' data-id="' + escapeHtml(t.id) + '" data-name="' + escapeHtml(t.name) + '"') + '>' + (spId === 'SP_KIM1' ? (t.hasShield ? 'CHỌN BƠM →' : 'PHÓNG →') : 'CHỌN') + '</button></div>';
  }).join('') || '<div style="text-align:center;color:var(--muted);padding:14px;">Không tìm thấy bạn phù hợp!</div>';
}

function openDuelPlayModal(role, eventId, words) { AppState.duel = { role: role, eventId: eventId, words: words, idx: 0, answers: [], startMs: Date.now() }; renderDuelStep(); }
function renderDuelStep() {
  var d = AppState.duel; if (!d || d.idx >= d.words.length) { finishDuelPlay(); return; }
  var w = d.words[d.idx];
  var html = '<div style="text-align:center;"><span class="pill" style="background:#111;color:#fff;">Câu ' + (d.idx + 1) + '/' + d.words.length + '</span><div style="font-size:22px;font-weight:900;color:var(--red);margin:12px 0;">' + escapeHtml(w.vn) + '</div>' + (w.meaning ? '<div style="font-size:12px;color:var(--muted);margin-bottom:10px;">[' + escapeHtml(w.meaning) + ']</div>' : '') + '<input id="s16DuelAns" class="inp" placeholder="Gõ đáp án Tiếng Anh..." autocomplete="off"></div>';
  AppUI.openModal('⚔️ LÔI ĐÀI ĐỒNG ĐỀ 1V1', html, '#dc2626', '#fff', '<button class="btn btn-red" style="width:100%;" data-act="nextDuelQ">HẠ BÚT</button>');
  var inp = document.getElementById('s16DuelAns'); if (inp) inp.focus();
}
async function finishDuelPlay() {
  var d = AppState.duel; if (!d) return;
  AppState.duel = null; AppUI.closeModal();
  var dur = Math.max(1, Math.round((Date.now() - d.startMs) / 1000)), act = d.role === 'CHALLENGER' ? 'submitDuelChallenger' : 'submitDuelVictim';
  var res = await ApiClient.post({ mode: 'communityAction', action: act, studentId: AppState.studentId, eventId: d.eventId, answers: d.answers, durationSec: dur });
  if (res && res.status === 'ok') { syncGoldAndInvFromRes(res); await AppUI.alert('KẾT QUẢ LÔI ĐÀI 1V1', res.message, 'ĐÃ RÕ'); refreshPvpFromServer(true); renderCurrentScreen(); }
  else AppUI.toast((res && res.message) || 'Lỗi Lôi Đài!');
}
