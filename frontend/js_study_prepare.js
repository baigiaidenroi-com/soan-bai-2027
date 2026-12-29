function getQuestionsForUnit(subj, unit, part) {
  var list = (AppState.bank && AppState.bank[subj + '_U' + unit]) || []; if (!list.length) return [];
  var explicit = list.filter(function (x) { return Number(x.part) === Number(part); });
  if (part > 0 && explicit.length) return explicit.slice();
  if (part === 1 || part === 2) { var mid = Math.ceil(list.length / 2); return part === 1 ? list.slice(0, mid) : list.slice(mid); }
  return list.slice();
}
async function openPreTestOrFlashcard(unit, part) {
  if (AppState._bankPromise) { AppUI.toast('Đang nạp kho từ vựng...'); await AppState._bankPromise; }
  var subj = AppState.arenaSubj || 'vocab', mode = AppState.arenaMode || 'learn';
  if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode() && (mode !== 'learn' || subj === 'grammar')) { showPreviewLockedNotice('Phòng Thi Tính Điểm'); return; }
  var qs = getQuestionsForUnit(subj, unit, part);
  if (!qs.length) { AppUI.toast('Unit ' + unit + ' (' + subj.toUpperCase() + ') chưa có câu hỏi! Hãy vào Admin Tab 5 bấm Nạp Full Data Demo.'); return; }
  var unitPart = 'Unit ' + unit + (part > 0 ? (' - P' + part) : '');
  if (mode === 'learn' && subj !== 'grammar') { await s16StartFlashcard(subj, unitPart); return; }
  var isRevOnly = unit < (AppState.semesterStartUnit || 7);
  if (isRevOnly) {
    AppUI.openModal('ÔN TẬP KIẾN THỨC HK1 — ' + unitPart, '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;color:#166534;font-size:13px;font-weight:800;">📚 CHẾ ĐỘ ÔN TẬP TỰ DO (0 VÀNG):<br>• Làm bài thoải mái để ôn từ cũ (0 cần PIN, 0 phạt vào Sổ Đen HK2).<br>• Chỉ các bài từ <b>Unit ' + (AppState.semesterStartUnit || 7) + '</b> trở đi mới tính Vàng &amp; Early Bird HK2!</div>', '#0f766e', '#fff', '<button class="btn btn-green" style="width:100%;" data-act="startFarmNow" data-u="' + unit + '" data-p="' + part + '" data-rev="1">VÀO ÔN TẬP NGAY (0V)</button>');
    return;
  }
  var past = AppState.recentLogs.filter(function (lg) { return (lg.act === 'TEST_L1' || lg.act === 'TEST_FARM') && lg.subj === subj && lg.unit === unitPart; });
  var hasL1 = past.some(function (lg) { return lg.act === 'TEST_L1'; }), inv = (AppState.profile && AppState.profile.inventory) || {};
  if (!hasL1) {
    AppState.lastL1Unit = { u: unit, p: part }; var buffs = [];
    if (inv.COMBO_TEN > 0) buffs.push('<label style="display:flex;gap:8px;align-items:flex-start;margin-bottom:7px;padding:7px;background:linear-gradient(135deg,#fef08a,#fed7aa);border:2px solid #ea580c;border-radius:8px;cursor:pointer;"><input type="checkbox" id="chkSuperTen" checked style="margin-top:3px;width:17px;height:17px;"><div><b style="font-size:13px;color:#9a3412;">👑 Dùng Ấn Thiên Đỉnh (Siêu Ghép 3 • x' + inv.COMBO_TEN + ')</b><div style="font-size:11px;color:#7c2d12;font-weight:800;">+25% Vàng L1 (trần +4.500V), cứu sai 2 câu &amp; đạt >= 9.5đ tặng 1 🟡 Rương + 1 🗝️ Chìa!</div></div></label>');
    if (inv.SP_KIM3 > 0) buffs.push('<label style="display:flex;gap:8px;align-items:flex-start;margin-bottom:7px;cursor:pointer;"><input type="checkbox" id="chkTN" style="margin-top:3px;width:16px;height:16px;"><div><b style="font-size:13px;">🏅 Dùng Bùa Kim - Nhân Điểm 10 (x' + inv.SP_KIM3 + ')</b><div style="font-size:11px;color:#92400e;font-weight:700;">Đạt &ge; 9.0đ &amp; 0 rời Tab → <b>+15% Vàng L1</b> (trần +' + fmtGold(getRuleNum('SP_KIM3_MAX_BONUS', 2800)) + 'V)</div></div></label>');
    if (inv.SP_HOA2 > 0) buffs.push('<label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;"><input type="checkbox" id="chkCS" style="margin-top:3px;width:16px;height:16px;"><div><b style="font-size:13px;">🔥 Dùng Bùa Hỏa - Giữ Chuỗi L1 (x' + inv.SP_HOA2 + ')</b><div style="font-size:11px;color:#92400e;font-weight:700;">Lợi ích: Lỡ gõ sai 1 câu vẫn <b>giữ nguyên chuỗi Combo</b>, không bị tụt về 0</div></div></label>');
    var spyBtn = inv.ITM1 > 0 ? '<button class="btn btn-dark" style="width:100%;margin-top:10px;flex-direction:column;gap:2px;padding:9px;" data-act="startSpy" data-u="' + unit + '" data-p="' + part + '"><span>🔮 DÙNG GƯƠNG SOI ĐỀ (0V) (x' + inv.ITM1 + ')</span><span style="font-size:10px;font-weight:700;color:#cbd5e1;text-transform:none;">Mở tức thì 0s • Xem trước 100% câu hỏi đề thật (0 Vàng, không ghi điểm)</span></button>' : '';
    var cbL1 = (typeof renderComboNudgeHtml === 'function') ? renderComboNudgeHtml('l1_lobby') : '';
    var miniL1 = (typeof renderMiniBaloStripHtml_ === 'function') ? renderMiniBaloStripHtml_('l1_lobby') : '';
    var html = '<div style="font-size:13px;font-weight:800;margin-bottom:8px;">LẦN 1 (GHI HỌC BẠ): Nhập Mã PIN để mở đề!</div>' + miniL1 + cbL1 + (buffs.length ? '<div class="neo-card" style="background:#fffbeb;border-style:dashed;padding:10px;">' + buffs.join('') + '</div>' : '') + '<input id="s16PinInp" type="password" class="inp" placeholder="Nhập Mã PIN Thi Lần 1 (mã riêng thầy đã cấp)..." autocomplete="off">' + spyBtn;
    AppUI.openModal('SẢNH KIỂM TRA — ' + unitPart, html, '#2563eb', '#fff', '<button class="btn btn-red" style="width:100%;" data-act="confirmPinL1" data-u="' + unit + '" data-p="' + part + '">🔓 MỞ PHONG ẤN THI THẬT</button>');
  } else {
    var nextAtt = past.length + 1, rateTxt = nextAtt === 2 ? '30% Vàng' : (nextAtt === 3 ? '10% Vàng' : '0 Vàng (Tự luyện)');
    AppUI.openModal('CÀY VÀNG / TỰ LUYỆN — ' + unitPart, '<div style="font-size:14px;font-weight:800;">Lần ' + nextAtt + ' (' + rateTxt + ' — tính chuẩn 100% tại máy chủ)</div>', '#facc15', '#111', '<button class="btn btn-yellow" style="width:100%;" data-act="startFarmNow" data-u="' + unit + '" data-p="' + part + '">VÀO THI NGAY</button>');
  }
}
