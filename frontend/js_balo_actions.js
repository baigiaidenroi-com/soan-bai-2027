// =========================================================================
// FILE: js_balo_actions.js | S16 V9.0 (RPG Balo Actions + 3 Sieu Ghep 3 V9)
// =========================================================================

var SITUATIONAL_GUIDES_S16 = {
  COMBO_TEN: {
    title: '👑 CÁCH DÙNG: ẤN THIÊN ĐỈNH (SIÊU GHÉP 3)',
    where: 'Trang bị ngay trước cửa Phòng Thi Lần 1 (Lôi Đài Quyết Tử).',
    steps: [
      '1. Chọn bài Thi L1 để mở hộp nhập PIN.',
      '2. Tick chọn ô vàng [👑 Dùng Ấn Thiên Đỉnh (Siêu Ghép 3)].',
      '3. Vào thi: +25% Vàng L1 (trần +4.500V), cứu sai 2 câu không đứt Combo & đạt >= 9.5đ tặng 1 🟡 Rương + 1 🗝️ Chìa!'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI CHỌN BÀI THI L1 NGAY'
  },
  COMBO_REV: {
    title: '⚖️ CÁCH DÙNG: PHÁP ĐỈNH (SIÊU GHÉP 3)',
    where: 'Trang bị ngay trong Hình Bộ trước khi Phục Thù Sổ Đen.',
    steps: [
      '1. Mở [⚖️ HÌNH BỘ] ôn nhanh từ sai.',
      '2. Tick chọn ô xanh [⚖️ Mang Pháp Đỉnh (Siêu Ghép 3)].',
      '3. Vào Phục Thù: đỡ 5 đòn sai 0 mất Vàng, 5 lượt soi gợi ý, thưởng sửa đúng +600V/từ & +1 lượt Phục Thù!'
    ],
    jumpAct: 'openBB', jumpLabel: '⚖️ TỚI HÌNH BỘ NGAY'
  },
  ITM1: {
    title: '🔮 CÁCH DÙNG: GƯƠNG SOI ĐỀ',
    where: 'Dùng ngay trước cửa Phòng Thi Lần 1 (Lôi Đài Quyết Tử).',
    steps: [
      '1. Chọn bài muốn Thi L1 để mở hộp nhập PIN.',
      '2. Bấm nút đen [🔮 DÙNG GƯƠNG SOI ĐỀ] để xem trước 100% câu hỏi (0 Vàng, không ghi điểm).',
      '3. Ôn kỹ rồi bấm Tiến Vào Thi Thật để ăn trọn 10/10 (+2.000V & 1 Rương)!'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI CHỌN BÀI THI L1 NGAY'
  },
  ITM3: {
    title: '🔔 CÁCH DÙNG: CHUÔNG ĐỠ PHẠT',
    where: 'Dùng trong Phòng Phục Thù Sổ Đen để đỡ 3 đòn phạt -600V.',
    steps: [
      '1. Mở [⚖️ HÌNH BỘ] bấm [⚔️ VÀO PHÒNG PHỤC THÙ].',
      '2. Khi hệ thống hỏi mang Chuông Đỡ Phạt, bấm [MANG VÀO].',
      '3. 3 cú gõ sai đầu tiên sẽ được đỡ trọn (0 mất -600V/câu)!'
    ],
    jumpAct: 'openBB', jumpLabel: '⚖️ TỚI HÌNH BỘ NGAY'
  },
  ITM4: {
    title: '❄️ CÁCH DÙNG: BÙA NGƯNG ĐỌNG',
    where: 'Dùng ngay sau khi soi nháp xong bằng Gương Soi Đề.',
    steps: [
      '1. Soi nháp đề L1 bằng [🔮 Gương Soi Đề].',
      '2. Bấm Tiến Vào Thi Thật và chọn bật Bùa Ngưng Đọng để giữ y nguyên thứ tự đề.'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI PHÒNG THI L1 NGAY'
  },
  LOUPE: {
    title: '🔍 CÁCH DÙNG: KÍNH LÚP SOI CHỮ (DÙNG CẢ L1 & SỔ ĐEN)',
    where: 'Bấm trực tiếp ngay bên trong Phòng Thi L1, Tự Luyện hoặc Phục Thù Sổ Đen!',
    steps: [
      '1. Khi đang thi L1 hoặc Phục Thù Sổ Đen gặp từ khó nhớ mặt chữ.',
      '2. Bấm nút xanh [🔍 KÍNH LÚP] ngay trên màn hình thi.',
      '3. Mở gợi ý 2 chữ cái đầu + số ký tự + phát loa đọc chuẩn!'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI PHÒNG THI NGAY'
  },
  STREAK: {
    title: '🩹 CÁCH DÙNG: BÙA VÁ CHUỖI NGÀY',
    where: 'Tự động kích hoạt khi bạn lỡ nghỉ học đúng 1 ngày.',
    steps: ['1. Cứ giữ sẵn trong Balo.', '2. Hôm sau đăng nhập chuỗi Chuyên Cần tự nối liền mạch!'],
    jumpAct: '', jumpLabel: ''
  },
  SP_KIM2: {
    title: '⚡ CÁCH DÙNG: BÙA KIM - PHẢN ĐÒN (BẪY NGẦM)',
    where: 'Gài kín tự động 24/7 ngay khi nằm trong Balo!',
    steps: [
      '1. Không cần bấm kích hoạt — cứ giữ trong Balo là bẫy đã gài bí mật.',
      '2. Nổ TRƯỚC cả Khiên (hủy luôn Tầng 3 Kích Nổ Xuyên!), lật mặt ngay & phạt kẻ đánh -4.000V -> bạn +3.400V, Hũ +600V!',
      '3. Có thể ghép cùng Bình An 3N + Hoãn Thuế 72h thành [⚔️ Thần Giáp 3N]!'
    ],
    jumpAct: '', jumpLabel: ''
  },
  SP_KIM3: {
    title: '🏅 CÁCH DÙNG: BÙA KIM - NHÂN ĐIỂM 10',
    where: 'Trang bị ngay trước khi bấm Mở Phong Ấn Thi Lần 1.',
    steps: [
      '1. Chọn bài Thi L1 -> ở hộp PIN tick chọn [🏅 Bùa Kim - Nhân Điểm 10].',
      '2. Đạt >= 9.0đ & 0 rời Tab để nhận thêm +15% Vàng (trần +2.800V)!'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI CHỌN BÀI THI L1 NGAY'
  },
  SP_HOA2: {
    title: '🔥 CÁCH DÙNG: BÙA HỎA - GIỮ CHUỖI L1',
    where: 'Trang bị ngay trước khi bấm Mở Phong Ấn Thi Lần 1.',
    steps: [
      '1. Chọn bài Thi L1 -> tick chọn [🔥 Bùa Hỏa - Giữ Chuỗi L1].',
      '2. Lỡ gõ sai 1 câu vẫn giữ nguyên chuỗi Combo (mua sẵn rẻ gấp đôi mua nóng 4.800V)!'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI CHỌN BÀI THI L1 NGAY'
  },
  SP_THO3: {
    title: '⏳ CÁCH DÙNG: BÙA THỔ - THÊM 45 GIÂY',
    where: 'Bấm trực tiếp ngay bên trong Phòng Thi (áp dụng mọi chế độ).',
    steps: [
      '1. Gặp câu dài sắp hết giờ -> bấm nút [+45S] ngay cạnh đồng hồ.',
      '2. Bơm ngay +45 giây (mua sẵn rẻ gấp đôi mua nóng 4.000V)!'
    ],
    jumpAct: 'jumpToL1Pick', jumpLabel: '⚔️ TỚI PHÒNG THI NGAY'
  }
};

function openSituationalGuide_(itemId) {
  var g = SITUATIONAL_GUIDES_S16[itemId];
  if (!g) { AppUI.toast('Vật phẩm này tự động phát huy tác dụng đúng tình huống!'); return; }
  var kidExtra = (typeof renderKidGuideBoxHtml_ === 'function') ? renderKidGuideBoxHtml_(itemId, true) : '';
  var body = '<div style="display:flex;gap:12px;align-items:center;margin-bottom:10px;">' + s16ItemIconHtml(itemId, 'mkt-ic-lg') +
    '<div><div style="font-size:13px;font-weight:900;color:#1e3a8a;">📍 NƠI SỬ DỤNG:</div><div style="font-size:13.5px;font-weight:800;color:#0f172a;">' + escapeHtml(g.where) + '</div></div></div>' + kidExtra +
    '<div class="neo-card" style="margin-top:9px;margin-bottom:0;background:#fffbeb;border-color:#d97706;font-size:13px;font-weight:800;line-height:1.65;color:#111;"><div style="color:#9a3412;margin-bottom:4px;">✅ LÀM THEO ĐÚNG CÁC BƯỚC SAU:</div>' + g.steps.map(function (s) { return '<div>' + escapeHtml(s) + '</div>'; }).join('') + '</div>';
  var jBtn = g.jumpAct === 'openBB' ? ('<button class="btn btn-red" style="flex:1;" data-act="openBB">' + g.jumpLabel + '</button>') : (g.jumpAct === 'jumpToL1Pick' ? ('<button class="btn btn-red" style="flex:1;" data-act="jumpToL1Pick">' + g.jumpLabel + '</button>') : '');
  AppUI.openModal(g.title, body, '#1e3a8a', '#fef08a', jBtn + '<button class="btn btn-sm" style="background:#fff;" data-act="openBalo">← QUAY LẠI BALO</button>');
}

function getShopPayloadForItem_(itemId) {
  if (itemId === 'ITM1' || itemId === 'ITM2' || itemId === 'ITM3' || itemId === 'ITM5') return { mode: 'studyAction', action: 'buyBasicItem', studentId: AppState.studentId, itemId: itemId };
  if (itemId === 'LOUPE' || itemId === 'STREAK' || itemId === 'SP_DAIXA') return { mode: 'economyAction', action: 'buyExtraItem', studentId: AppState.studentId, itemId: itemId, storeOnly: true };
  if (itemId.indexOf('PEACE_') === 0 || itemId === 'SP_REFLECT7D' || itemId === 'SP_BREAK' || itemId === 'SP_SPY_CHECK') return { mode: 'bossTetAction', action: 'buyBaloItem', studentId: AppState.studentId, itemId: itemId };
  return { mode: 'pvpAction', action: 'buySpell', studentId: AppState.studentId, spellId: itemId };
}

function buildDirectBaloUsePromise_(uid) {
  if (uid === 'COMBO_PVP') return ApiClient.post({ mode: 'bossTetAction', action: 'useSuperComboPvp', studentId: AppState.studentId });
  if (uid === 'ITM2' || uid === 'ITM5') return ApiClient.post({ mode: 'studyAction', action: 'useBasicItem', studentId: AppState.studentId, itemId: uid });
  if (uid === 'SP_DAIXA') return ApiClient.post({ mode: 'economyAction', action: 'useExtraItem', studentId: AppState.studentId, itemId: 'SP_DAIXA' });
  if (uid === 'SP_MOC3') return ApiClient.post({ mode: 'pvpAction', action: 'useSpellFromBalo', studentId: AppState.studentId, spellId: 'SP_MOC3' });
  if (uid === 'SP_THUY3' || uid === 'SP_THO1' || uid === 'SP_THUY1') return ApiClient.post({ mode: 'pvpAction', action: 'castSpell', studentId: AppState.studentId, spellId: uid, fromBalo: true });
  if (uid.indexOf('PEACE_') === 0) return ApiClient.post({ mode: 'bossTetAction', action: 'buyPeace', studentId: AppState.studentId, tierId: uid, fromBalo: true });
  if (uid === 'SP_REFLECT7D') return ApiClient.post({ mode: 'bossTetAction', action: 'buyReflect7d', studentId: AppState.studentId, fromBalo: true });
  if (uid === 'SP_SPY_CHECK') return ApiClient.post({ mode: 'bossTetAction', action: 'spyCheck', studentId: AppState.studentId, fromBalo: true });
  return Promise.resolve({ status: 'error', message: 'Không hỗ trợ vật phẩm: ' + uid });
}

async function handleBaloActionClick(act, el) {
  var WRITES = { buyShopToBalo: 1, useBaloAnyItem: 1, confirmExecBaloUse: 1, buyQuestChest: 1, buyVipChest: 1, openVipChestFromBalo: 1 };
  if (AppState.impersonating && AppState.impReadOnly && WRITES[act]) { AppUI.toast('Đang khóa CHỈ ĐỌC!'); return true; }

  if (act === 'jumpToL1Pick') {
    AppUI.closeModal(); AppState.arenaStep = 'units'; AppState.arenaMode = 'test'; AppState.arenaSubj = 'vocab'; goScreen('arena');
    AppUI.toast('Chọn Unit/Phần muốn Thi L1 để mang Pháp Bảo từ Balo vào nhé!'); return true;
  }
  if (act === 'buyShopToBalo') {
    var bId = el.getAttribute('data-id'), ck = el.getAttribute('data-ck') || '', fb = parseInt(el.getAttribute('data-fb'), 10) || 2000;
    if (!bId) return true;
    BaloVltkState.justBoughtId = bId;
    runOptimisticShopBuy(el, bId, ck, fb, getShopPayloadForItem_(bId), true);
    return true;
  }
  if (act === 'buyQuestChest') {
    AppUI.toast('🟡 Rương Nhiệm Vụ không bán bằng Vàng — chỉ rơi miễn phí từ học thật (Điểm danh có học bài, Flashcard lần đầu, 10/10 L1, Boss)!', 5000);
    return true;
  }
  if (act === 'buyVipChest') {
    var tv = el.getAttribute('data-tier') || 'VIP2', oldV = el.textContent; el.disabled = true; el.textContent = '⏳ ĐANG MUA...';
    try {
      var rV = await ApiClient.post({ mode: 'chestAction', action: 'buyVipChest', tier: tv, studentId: AppState.studentId });
      if (rV && rV.status === 'ok') {
        syncGoldAndInvFromRes(rV); if (rV.chestState && AppState.pvpState) AppState.pvpState.chestState = rV.chestState;
        if (typeof spawnBuyWowFx === 'function') spawnBuyWowFx(el, rV.goldDelta, '👑 +1 RƯƠNG');
        AppUI.toast(rV.message);
        if (AppState.inMarketModal) renderMarketBody(); else if (typeof openBaloVltkModal === 'function') openBaloVltkModal('chests');
        renderCurrentScreen();
      } else AppUI.toast((rV && rV.message) || 'Không mua được Rương VIP!');
    } finally { if (el) { el.disabled = false; el.textContent = oldV; } }
    return true;
  }
  if (act === 'openVipChestFromBalo') {
    var tv2 = el.getAttribute('data-tier') || 'VIP2';
    runNewChestAnimStage_({ mode: 'chestAction', action: 'openVipChest', tier: tv2, fromBalo: true, studentId: AppState.studentId }, 'ĐANG KHAI MỞ RƯƠNG ' + (tv2 === 'VIP3' ? 'ĐẾ VƯƠNG...' : 'PHÚ HÀO...'));
    return true;
  }
  if (act === 'useBaloAnyItem') {
    var uid = el.getAttribute('data-id'), inv = (AppState.profile && AppState.profile.inventory) || {}, qty = parseInt(inv[uid], 10) || 0;
    if (qty < 1) { AppUI.toast('Balo không còn vật phẩm này!'); return true; }
    if (SITUATIONAL_GUIDES_S16[uid]) { openSituationalGuide_(uid); return true; }
    if (uid === 'SP_KIM1' || uid === 'SP_BREAK' || uid === 'SP_MOC1' || uid === 'SP_MOC2' || uid === 'SP_HOA1' || uid === 'SP_THO2') {
      AppState.usingFromBalo = true; openTargetPickerModal(uid === 'SP_BREAK' ? 'SP_KIM1' : uid); return true;
    }
    if (uid === 'SP_HOA3') {
      AppState.usingFromBalo = true;
      AppUI.openModal('📢 BÙA HỎA - LOA TOÀN KHỐI 48H (0V)', '<textarea id="s16ShoutTxt" maxlength="80" class="inp" style="height:84px;" placeholder="Nhập lời chúc hoặc khẩu hiệu <= 80 ký tự..."></textarea>', '#ea580c', '#fff', '<button class="btn btn-red" style="width:100%;" data-act="sendShout">📢 PHÁT LOA NGAY</button>');
      return true;
    }
    var meta = (typeof getBaloCatalog_ === 'function') ? getBaloCatalog_().find(function (x) { return x.id === uid; }) : null;
    if (typeof openRichUseConfirmModal_ === 'function') { openRichUseConfirmModal_(uid, (meta && meta.name) || uid, qty, (typeof getBaloUseBtnLabel_ === 'function') ? getBaloUseBtnLabel_(uid, 'NOW') : '⚡ KÍCH HOẠT NGAY!'); return true; }
  }
  if (act === 'confirmExecBaloUse') {
    var uid2 = el.getAttribute('data-id'), meta2 = (typeof getBaloCatalog_ === 'function') ? getBaloCatalog_().find(function (x) { return x.id === uid2; }) : null;
    AppUI.closeModal();
    if (uid2 === 'SP_SPY_CHECK') {
      var rSpy = await buildDirectBaloUsePromise_('SP_SPY_CHECK');
      if (rSpy && rSpy.status === 'ok') { syncGoldAndInvFromRes(rSpy); renderSpyCheckReportModal_(rSpy); renderCurrentScreen(); } else AppUI.toast((rSpy && rSpy.message) || 'Lỗi!');
      return true;
    }
    openRichUseStageAndResult_(uid2, (meta2 && meta2.name) || uid2, function () { return buildDirectBaloUsePromise_(uid2); }, null);
    return true;
  }
  return false;
}
