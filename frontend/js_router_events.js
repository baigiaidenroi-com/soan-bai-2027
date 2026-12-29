// =========================================================================
// FILE: js_router_events.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-V8.3)
// MO TA: Bo dinh tuyen su kien tap trung (100% Event Delegation bang data-act,
//        0 inline onclick chong XSS & loi nhay don) + Khoi dong ung dung.
// =========================================================================

// BO DINH TUYEN SU KIEN TAP TRUNG (100% EVENT DELEGATION — 0 INLINE ONCLICK!)
document.addEventListener('click', async function (ev) {
  var el = ev.target.closest('[data-act]'); if (!el) return;
  var act = el.getAttribute('data-act');
  if (act === 'dlFullLog' && typeof S16FlightLog !== 'undefined') { S16FlightLog.downloadTxt(); return; }
  if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('CLICK', act, { val: el.getAttribute('data-val') || el.getAttribute('data-id') || el.getAttribute('data-cmd') || '' });
  try {
  if (typeof handleStudentPenaltyClick === 'function' && (await handleStudentPenaltyClick(act, el))) return;
  if (typeof handlePenaltyToolsClick === 'function' && (await handlePenaltyToolsClick(act, el))) return;
  if (typeof handlePenaltyClick === 'function' && (await handlePenaltyClick(act, el))) return;
  if (typeof handleBossTetClick === 'function' && (await handleBossTetClick(act, el))) return;
  if (typeof handleV9UiClick === 'function' && (await handleV9UiClick(act, el))) return;
  if (typeof handleRoiAndHudClick === 'function' && (await handleRoiAndHudClick(act, el))) return;
  if (typeof handleComboClick === 'function' && handleComboClick(act, el)) return;
  if (typeof handleChestUiClick === 'function' && (await handleChestUiClick(act, el))) return;
  if (typeof handleEconomyClick === 'function' && (await handleEconomyClick(act, el))) return;
  if (typeof handleTelemetryClick === 'function' && (await handleTelemetryClick(act, el))) return;
  if (typeof handleBaloVltkClick === 'function' && handleBaloVltkClick(act, el)) return;
  if (typeof handleBaloActionClick === 'function' && (await handleBaloActionClick(act, el))) return;
  if (typeof handleVaultClick === 'function' && (await handleVaultClick(act, el))) return;
  if (typeof handleBetaBugClick === 'function' && (await handleBetaBugClick(act, el))) return;
  if (typeof handleMigrationClick === 'function' && (await handleMigrationClick(act, el))) return;
  if (typeof handleAdminClick === 'function' && (await handleAdminClick(act, el))) return;
  var WRITE_ACTS = { buyBasic: 1, useBasic: 1, useBaloSpell: 1, castSpell: 1, sendShout: 1, execTargetSpell: 1, rescueFriend: 1, accDuel: 1, decDuel: 1, launchRain: 1, claimRain: 1, postSos: 1, buyLotto: 1, startAmnesty: 1, claimAmnesty: 1, sendMail: 1, delMem: 1, startRevenge: 1 };
  if (AppState.impersonating && AppState.impReadOnly && WRITE_ACTS[act]) { AppUI.toast('Đang khóa CHỈ ĐỌC để bảo vệ HS thật! Bấm nút [CHỈ ĐỌC] trên thanh vàng nếu muốn mở Test.'); return; }

  if (act === 'closeModal') { AppUI.closeModal(); return; }
  if (act === 'reloadApp') { window.location.reload(); return; }
  if (act === 'toggleLite') { toggleLiteMode(); return; }
  if (act === 'confirmToggleLite') { AppUI.closeModal(); applyLiteModeToggle(); return; }
  if (act === 'openVoLamHub') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Võ Lâm Giao Chiến & Lôi Đài 1v1'); return; } openVoLamHubModal(); return; }
  if (act === 'openGhostQuest') { openGhostQuestModal(); return; }
  if (act === 'cfgApi') { openApiUrlModal(); return; }
  if (act === 'saveApiUrl') {
    var v = String((document.getElementById('s16ApiInp') || {}).value || '').trim();
    if (v) S16Local.setItem(s16ApiStorageKey(), v); else S16Local.removeItem(s16ApiStorageKey());
    AppUI.closeModal(); AppUI.toast('Đã lưu Link Master Brain!'); renderCurrentScreen(); return;
  }
  if (act === 'pickGrade') { AppState.grade = el.getAttribute('data-val'); if (typeof prewarmGradeInit === 'function') prewarmGradeInit(AppState.grade); renderCurrentScreen(); return; }
  if (act === 'dismissLoginNotice') { AppState.loginNotice = null; renderCurrentScreen(); return; }
  if (act === 'pickPet') { var p = PETS_S16[parseInt(el.getAttribute('data-idx'), 10)]; if (p) { AppState.petIcon = p.icon; AppState.petImg = p.img || ''; AppState.petName = p.name; renderCurrentScreen(); } return; }
  if (act === 'doLogin') { performLogin(); return; }
  if (act === 'toggleSbBtn') { AppState.showSbBtn = !AppState.showSbBtn; renderCurrentScreen(); return; }
  if (act === 'logout') { s16Logout(); return; }
  if (act === 'previewLockTip') { if (typeof showPreviewLockedNotice === 'function') showPreviewLockedNotice(el.getAttribute('data-feat') || ''); return; }
  if (act === 'goPreviewFc') { AppUI.closeModal(); AppState.arenaStep = 'menu'; AppState.arenaMode = 'learn'; AppState.arenaSubj = 'vocab'; goScreen('arena'); return; }
  if (act === 'nextWingWord') { if (typeof pickSpotlightWordFE_ === 'function') pickSpotlightWordFE_(true); renderCurrentScreen(); return; }
  if (act === 'goDash') { goScreen('dashboard'); return; }
  if (act === 'goArena') { AppState.arenaStep = 'menu'; AppState.arenaSubj = 'vocab'; goScreen('arena'); return; }
  if (act === 'goGrammarArena') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Luận Kiếm Ngữ Pháp'); return; } AppState.arenaStep = 'units'; AppState.arenaSubj = 'grammar'; AppState.arenaMode = 'test'; goScreen('arena'); return; }
  if (act === 'pickArenaChoice') { var pm = el.getAttribute('data-mode') || 'learn', ps = el.getAttribute('data-subj') || 'vocab'; if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode() && pm !== 'learn') { showPreviewLockedNotice('Lôi Đài Thi Tính Điểm'); return; } AppUI.closeModal(); AppState.arenaMode = pm; AppState.arenaSubj = ps; AppState.arenaStep = 'units'; goScreen('arena'); return; }
  if (act === 'scrollTop') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (act === 'arenaBack') { if (AppState.arenaSubj === 'grammar') goScreen('dashboard'); else { AppState.arenaStep = 'menu'; renderCurrentScreen(); } return; }
  if (act === 'openVaiPhu') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Ma Trận Vai Phụ'); return; } openVaiPhuModal(); return; }
  if (act === 'viewParentLog') { openParentLogDetailModal(parseInt(el.getAttribute('data-idx'), 10)); return; }
  if (act === 'toggleHk1Pen') { AppState.showHk1Penalty = !AppState.showHk1Penalty; renderCurrentScreen(); return; }
  if (act === 'goParent') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Cổng Phụ Huynh & Học Bạ'); return; } goScreen('parent'); return; }
  if (act === 'setArenaMode') { AppState.arenaMode = el.getAttribute('data-val'); renderCurrentScreen(); return; }
  if (act === 'setArenaSubj') { AppState.arenaSubj = el.getAttribute('data-val'); renderCurrentScreen(); return; }
  if (act === 'pickUnit') { openPreTestOrFlashcard(parseInt(el.getAttribute('data-u'), 10), parseInt(el.getAttribute('data-p'), 10)); return; }

  // Flashcard & Exam
  if (act === 'flipFc') { var c = document.getElementById('s16FcCard'); if (c && AppState.exam) { c.classList.toggle('flipped'); AppState.exam.flipped[AppState.exam.idx] = true; } return; }
  if (act === 'speakFc') { ev.stopPropagation(); var q = AppState.exam && AppState.exam.qs[AppState.exam.idx]; if (q) speakText(AppState.fcSpeakText || q.en, el.getAttribute('data-acc')); return; }
  if (act === 'speakText') { speakText(el.getAttribute('data-txt'), el.getAttribute('data-acc')); return; }
  if (act === 'heartFc') {
    ev.stopPropagation(); var exF = AppState.exam, qF = exF && exF.qs[exF.idx]; if (!qF || !AppState.profile) return;
    var box = JSON.parse(JSON.stringify(AppState.profile.memoryBox || { vocab: [], prep: [], wordform: [] })); box[exF.subj] = box[exF.subj] || [];
    var idx = box[exF.subj].findIndex(function (x) { return x.vn === qF.vn; });
    if (idx > -1) { box[exF.subj].splice(idx, 1); AppUI.toast('Đã gỡ khỏi Hộp Ký Ức'); } else { box[exF.subj].push(qF); AppUI.toast('Đã lưu vào Hộp Ký Ức!'); }
    var mr = await ApiClient.post({ mode: 'saveMemoryBox', studentId: AppState.studentId, memoryBox: box }); if (!mr || mr.status !== 'ok') throw new Error((mr && mr.message) || 'Chưa lưu được Ký Ức.'); AppState.profile.memoryBox = box;
    renderCurrentScreen(); return;
  }
  if (act === 'fcNav') {
    var d = parseInt(el.getAttribute('data-dir'), 10), ex = AppState.exam; if (!ex) return;
    if (d === -1 && ex.idx > 0) { ex.idx--; renderCurrentScreen(); }
    else if (d === 1 && ex.idx < ex.qs.length - 1) { ex.idx++; renderCurrentScreen(); }
    else if (d === 1) finishFlashcard('');
    return;
  }
  if (act === 'exitFc') { finishFlashcard('Rút quân'); return; }
  if (act === 'confirmPinL1') {
    var pin = String((document.getElementById('s16PinInp') || {}).value || '').trim();
    var u1 = parseInt(el.getAttribute('data-u'), 10), p1 = parseInt(el.getAttribute('data-p'), 10), sb = AppState.arenaSubj || 'vocab';
    var sTen = !!(document.getElementById('chkSuperTen') && document.getElementById('chkSuperTen').checked);
    var tn = !sTen && !!(document.getElementById('chkTN') && document.getElementById('chkTN').checked);
    var cs = !sTen && !!(document.getElementById('chkCS') && document.getElementById('chkCS').checked);
    var oldP = el.textContent; el.disabled = true; el.textContent = '🔓 ĐANG KIỂM TRA PIN...';
    try {
      var rP = await ApiClient.post({ mode: 'verifyParentPin', studentId: AppState.studentId, pin: pin });
      if (!rP || !rP.valid) { AppUI.toast((rP && rP.message) || 'Sai PIN phụ huynh; hãy hỏi thầy về PIN riêng.'); return; }
      AppState.parentToken = rP.parentToken || ''; AppUI.closeModal();
      startExamEngine({ mode: 'test', subj: sb, unitPart: 'Unit ' + u1 + (p1 ? (' - P' + p1) : ''), qs: getQuestionsForUnit(sb, u1, p1), isOfficial: true, useTrangNguyen: tn, hasComboSave: cs, useSuperComboTen: sTen });
    } finally { el.disabled = false; el.textContent = oldP; }
    return;
  }
  if (act === 'startSpy') {
    var uS = parseInt(el.getAttribute('data-u'), 10), pS = parseInt(el.getAttribute('data-p'), 10), sbS = AppState.arenaSubj || 'vocab';
    var invS = (AppState.profile && AppState.profile.inventory) || {};
    if ((parseInt(invS.ITM1, 10) || 0) < 1) { AppUI.toast('Bạn đã hết Gương Tiền Tri trong Balo!'); return; }
    var useSpy = await ApiClient.post({ mode: 'studyAction', action: 'useBasicItem', studentId: AppState.studentId, itemId: 'ITM1' });
    if (!useSpy || useSpy.status !== 'ok') { AppUI.toast((useSpy && useSpy.message) || 'Chưa kích hoạt được vật phẩm.'); return; }
    syncGoldAndInvFromRes(useSpy); AppUI.closeModal();
    startExamEngine({ mode: 'test', subj: sbS, unitPart: 'Unit ' + uS + (pS ? (' - P' + pS) : ''), qs: getQuestionsForUnit(sbS, uS, pS), isSpy: true });
    return;
  }
  if (act === 'promoteFromSpy') {
    var exS = AppState.exam; if (!exS || AppState._promotingSpy) return;
    if (!AppState.parentToken && !(typeof isTestBypassIdFE === 'function' && isTestBypassIdFE(AppState.studentId))) {
      AppUI.openModal('🔐 NHẬP PIN PHỤ HUYNH ĐỂ THI L1', '<div style="font-size:13px;font-weight:800;margin-bottom:8px;">Xác thực PIN Phụ Huynh trước khi mua Bùa Ngưng Đọng và vào Thi Lần 1 (tránh trừ oan Vàng):</div><input id="s16SpyPinInp" type="password" class="inp" placeholder="Nhập PIN phụ huynh riêng..." autocomplete="off">', '#2563eb', '#fff', '<button class="btn btn-red" style="width:100%;" data-act="confirmSpyPin">🔓 XÁC THỰC PIN &amp; TIẾP TỤC</button>'); return;
    }
    AppState._promotingSpy = true;
    try {
      var itm4P = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(getRuleNum('ITM4_COST', 4000), true, true, 'ITM4').finalPrice : getRuleNum('ITM4_COST', 4000);
      var keepOrd = await AppUI.confirm('BÙA NGƯNG ĐỌNG (TRỪ -' + fmtGold(itm4P) + 'V)', 'Mua Bùa Ngưng Đọng (-' + fmtGold(itm4P) + 'V) giữ nguyên thứ tự câu vừa soi?', 'MUA BÙA (-' + fmtGold(itm4P) + 'V)', 'TRỘN MỚI (0V)');
      if (keepOrd && (AppState.profile && AppState.profile.gold || 0) < itm4P) { AppUI.toast('Không đủ Vàng mua Bùa Ngưng Đọng -> tự trộn đề mới.'); keepOrd = false; }
      else if (keepOrd) {
        var rF = await ApiClient.post({ mode: 'studyAction', action: 'buyBasicItem', studentId: AppState.studentId, itemId: 'ITM4' });
        var rU2 = (rF && rF.status === 'ok') ? (syncGoldAndInvFromRes(rF), await ApiClient.post({ mode: 'studyAction', action: 'useBasicItem', studentId: AppState.studentId, itemId: 'ITM4' })) : null;
        if (rU2 && rU2.status === 'ok') { syncGoldAndInvFromRes(rU2); AppUI.toast('❄️ Đã bật Bùa Ngưng Đọng (-' + fmtGold(itm4P) + 'V)!'); }
        else { AppUI.toast((rF && rF.message) || 'Không mua được Bùa Ngưng Đọng.'); keepOrd = false; }
      }
      var orderKeys = (exS.backupQs || exS.qs || []).map(function (q) { return q.vn || ''; });
      startExamEngine({ mode: 'test', subj: exS.subj, unitPart: exS.unitPart, qs: exS.backupQs || exS.qs, isOfficial: true, keepOrder: keepOrd, spyOrderKeys: keepOrd ? orderKeys : [] });
    } finally { AppState._promotingSpy = false; }
    return;
  }
  if (act === 'confirmSpyPin') {
    var rSp = await ApiClient.post({ mode: 'verifyParentPin', studentId: AppState.studentId, pin: String((document.getElementById('s16SpyPinInp') || {}).value || '').trim() });
    if (!rSp || !rSp.valid) { AppUI.toast((rSp && rSp.message) || 'Sai PIN phụ huynh!'); return; }
    AppState.parentToken = rSp.parentToken || ''; AppUI.closeModal();
    var fbSpy = document.createElement('button'); fbSpy.setAttribute('data-act', 'promoteFromSpy'); document.body.appendChild(fbSpy); fbSpy.click(); fbSpy.remove(); return;
  }
  if (act === 'startFarmNow') {
    var uF = parseInt(el.getAttribute('data-u'), 10), pF = parseInt(el.getAttribute('data-p'), 10), sbF = AppState.arenaSubj || 'vocab';
    var isRev = el.getAttribute('data-rev') === '1';
    AppUI.closeModal(); startExamEngine({ mode: 'test', subj: sbF, unitPart: 'Unit ' + uF + (pF ? (' - P' + pF) : ''), qs: getQuestionsForUnit(sbF, uF, pF), isOfficial: false, isReviewOnly: isRev }); return;
  }
  if (act === 'checkAns') { checkExamAnswer(false); return; }
  if (act === 'nextExamQ') { renderCurrentScreen(); return; }
  if (act === 'surrender') { var exSr = AppState.exam; if (!exSr) { goScreen('dashboard'); return; } if (exSr.isSpy) { finishExamSession(true); return; } if (await AppUI.confirm('XÁC NHẬN ĐẦU HÀNG', 'Bấm ĐẦU HÀNG sẽ chốt 0 điểm, 0 Vàng và ghi nhận SURRENDER vào Nhật ký. Bạn chắc chắn muốn dừng bài?', 'ĐẦU HÀNG (0Đ)', 'LÀM TIẾP')) finishExamSession(true); return; }
  if (act === 'useTimeBoost') {
    var exT = AppState.exam; if (!exT || exT.checking || exT.timeBoostUsed >= 2) return;
    exT.timeBoostUsed++; exT.timeLeft += getRuleNum('SP_THO3_ADD_SEC', 45);
    var tEl = document.getElementById('s16Timer'); if (tEl) tEl.textContent = exT.timeLeft + 's';
    AppUI.toast('Đã bơm thêm +' + getRuleNum('SP_THO3_ADD_SEC', 45) + ' giây!'); el.remove(); return;
  }
  if (act === 'useEye') {
    var exE = AppState.exam; if (!exE || exE.isOfficial || exE.checking) return;
    if (exE.eyeLeft <= 0) { exE.eyeLeft = getRuleNum('SP_THUY2_USES', 3); exE.usedEyeSpell = true; }
    exE.eyeLeft--; var qE = exE.qs[exE.idx];
    var hEl = document.getElementById('s16SubHint'); if (hEl) hEl.innerHTML = '<b style="color:#0284c7;">Thiên Nhãn: ' + escapeHtml(maskHintFE(qE.en)) + '</b>';
    speakText(qE.en, 'US'); return;
  }
  if (act === 'copyZaloRes') {
    var exZ = AppState.exam || {}, rZ = exZ.serverRes || {};
    copyPlainText('BAO CAO KET QUA (' + AppState.studentId + ' - ' + AppState.studentName + ')\nBai: ' + exZ.unitPart + ' | Diem: ' + (rZ.score || 0) + '/10 | Vang: ' + (rZ.goldDelta || 0), 'Đã copy Báo cáo gửi Zalo!');
    return;
  }

  // Modal & Cho Den & PvP & Phu Huynh
  if (act === 'openBB') { openBlackbookModal(); return; }
  if (act === 'openQfc') { openQuickCardAt(parseInt(el.getAttribute('data-idx'), 10)); return; }
  if (act === 'startRevenge') { launchRevengeFromBB(); return; }
  if (act === 'openBalo') { openBaloModal('items'); return; }
  if (act === 'openBaloChests') { openBaloModal('chests'); return; }
  if (act === 'openMarket') { openMarketModal('basic'); return; }
  if (act === 'openMarketTab') { openMarketModal(el.getAttribute('data-tab')); return; }
  if (act === 'swMarketTab') { AppState.marketTab = el.getAttribute('data-tab'); renderMarketBody(); return; }
  if (act === 'filtSpell') { AppState.spellFilter = el.getAttribute('data-el'); renderMarketBody(); return; }
  if (act === 'openLB') { openLeaderboardModal(typeof isStudentPreviewMode === 'function' && isStudentPreviewMode() ? 'social' : 'bxh'); return; }
  if (act === 'lbTab') { openLeaderboardModal(el.getAttribute('data-tab') || 'bxh'); return; }
  if (act === 'dashEvTab') { AppState.dashEvTab = el.getAttribute('data-tab') || 'tbb'; renderCurrentScreen(); return; }
  if (act === 'dashBoardTab') { AppState.dashBoardTab = el.getAttribute('data-tab') || 'live'; renderCurrentScreen(); return; }
  if (act === 'openMem') { openMemoryBoxModal(); return; }
  if (act === 'openCefr') { openVocabDictModal('cefr'); return; }
  if (act === 'openPhrasal') { openVocabDictModal('phrasal'); return; }
  if (act === 'openBaoBai') { openBaoBaiBiTichModal(); return; }
  if (act === 'openSocial') { openSocialModal(); return; }
  if (act === 'openMail') { if (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) { showPreviewLockedNotice('Hòm Thư Bí Mật'); return; } openMailModal(); return; }
  if (act === 'toggleTbb') { AppState.tbbCollapsed = !AppState.tbbCollapsed; renderCurrentScreen(); return; }
  if (act === 'openItemDemo') { if (typeof openItemDemoModal === 'function') openItemDemoModal(el.getAttribute('data-k')); return; }
  if (act === 'previewFeatureP2') { AppUI.alert('GIAO DIỆN V10.0 GIAI ĐOẠN 1 ĐÃ SẴN SÀNG', 'Mục [' + (el.getAttribute('data-feat') || 'Tính năng mới') + '] đã kết nối bảng giá động từ Admin Tab 3! Động cơ xử lý giao dịch máy chủ cho mục này sẽ được kích hoạt ngay ở Giai đoạn 2 & 3.', 'ĐÃ HIỂU'); return; }
  if (act === 'swChart') { _activeChartTab = el.getAttribute('data-val'); renderCurrentScreen(); return; }
  if (act === 'loadMoreLogs') {
    var pg = await ApiClient.get('getLogsPage', { studentId: AppState.studentId, offset: AppState.recentLogs.length, limit: 30 });
    if (pg && pg.status === 'ok') { AppState.recentLogs = AppState.recentLogs.concat(pg.logs || []); renderCurrentScreen(); }
    return;
  }
  if (act === 'delMem') {
    var tpD = el.getAttribute('data-tp'), idxD = parseInt(el.getAttribute('data-idx'), 10);
    var nextMem = JSON.parse(JSON.stringify(AppState.profile.memoryBox)); nextMem[tpD].splice(idxD, 1);
    var dm = await ApiClient.post({ mode: 'saveMemoryBox', studentId: AppState.studentId, memoryBox: nextMem }); if (!dm || dm.status !== 'ok') throw new Error((dm && dm.message) || 'Chưa xóa được Ký Ức.'); AppState.profile.memoryBox = nextMem;
    openMemoryBoxModal(); return;
  }
  if (act === 'buyBasic') {
    var bId = el.getAttribute('data-id'), bMeta = BASIC_ITEMS_S16.find(function (x) { return x.id === bId; });
    runOptimisticShopBuy(el, bId, (bMeta && bMeta.costKey) || 'ITM1_COST', 1500, { mode: 'studyAction', action: 'buyBasicItem', studentId: AppState.studentId, itemId: bId }, true);
    return;
  }
  if (act === 'useBasic') {
    var uId = el.getAttribute('data-id'), pB = AppState.profile || {}, invB = pB.inventory || {};
    if ((parseInt(invB[uId], 10) || 0) < 1) { AppUI.toast('Balo không còn vật phẩm này!'); return; }
    if (uId === 'ITM2') {
      var mins = getRuleNum('ELIXIR_MINS', 25);
      invB.ITM2--; if (invB.ITM2 <= 0) delete invB.ITM2;
      pB.farmState = pB.farmState || {}; pB.farmState.elixirUntil = Date.now() + mins * 60000;
      AppUI.closeModal(); renderCurrentScreen();
      AppUI.alert('✨ ĐÃ KÍCH HOẠT LINH ĐAN TỤ KHÍ!', 'Hiệu lực ' + mins + ' phút đã bật NGAY LẬP TỨC!\n• Kiểm tra ngay: Nhìn dải màu xanh lá lấp lánh [🍵 TỤ KHÍ • ' + mins + ':00] đang đếm ngược ngay trên đầu Sảnh Chính!\n• Quyền lợi: Linh Vệ Sĩ chỉ cộng (+5%→+15%) & x2 Combo cho mọi bài Thi L1 đạt >= 9.0đ.', 'ĐÃ THẤY — VÀO THI NGAY!');
      ApiClient.post({ mode: 'studyAction', action: 'useBasicItem', studentId: AppState.studentId, itemId: 'ITM2' }).then(function (rB) { if (rB && rB.status === 'ok') { syncGoldAndInvFromRes(rB); renderCurrentScreen(); } }).catch(function () {});
      return;
    }
    var oldBt = el.textContent; el.disabled = true; el.textContent = '⏳ ĐANG DÙNG...';
    try {
      var rB2 = await ApiClient.post({ mode: 'studyAction', action: 'useBasicItem', studentId: AppState.studentId, itemId: uId });
      if (rB2 && rB2.status === 'ok') { syncGoldAndInvFromRes(rB2); AppUI.closeModal(); renderCurrentScreen(); AppUI.alert('✨ ĐÃ DÙNG VẬT PHẨM THÀNH CÔNG!', rB2.message); }
      else AppUI.toast((rB2 && rB2.message) || 'Không thực hiện được!');
    } finally { el.disabled = false; el.textContent = oldBt; }
    return;
  }
  if (act === 'useBaloSpell') {
    var spB = el.getAttribute('data-id'), pS2 = AppState.profile || {}, invS2 = pS2.inventory || {};
    if (spB === 'SP_MOC3' && (parseInt(invS2.SP_MOC3, 10) || 0) > 0) {
      invS2.SP_MOC3--; if (invS2.SP_MOC3 <= 0) delete invS2.SP_MOC3;
      invS2._unlockRevenge = (parseInt(invS2._unlockRevenge, 10) || 0) + 1;
      AppUI.closeModal(); renderCurrentScreen();
      AppUI.alert('🔓 MỞ KHÓA PHỤC THÙ LẦN 2 THÀNH CÔNG!', 'Mộc Linh Khai Ngục đã mở ngay thêm 1 lượt Phục Thù Sổ Đen hôm nay! Hãy bấm vào ô đỏ [HÌNH BỘ] để thi tiếp ngay nhé!');
      ApiClient.post({ mode: 'pvpAction', action: 'useSpellFromBalo', studentId: AppState.studentId, spellId: 'SP_MOC3' }).then(function (rSp) { if (rSp && rSp.status === 'ok') syncGoldAndInvFromRes(rSp); }).catch(function () {});
      return;
    }
    var rSp2 = await ApiClient.post({ mode: 'pvpAction', action: 'useSpellFromBalo', studentId: AppState.studentId, spellId: spB });
    if (rSp2 && rSp2.status === 'ok') { syncGoldAndInvFromRes(rSp2); AppUI.toast(rSp2.message); openBaloModal(); } else AppUI.toast((rSp2 && rSp2.message) || 'Lỗi!');
    return;
  }
  if (act === 'castSpell') {
    var spId = el.getAttribute('data-id'), sp = SPELLS_15_S16.find(function (x) { return x.id === spId; }); if (!sp) return;
    if (sp.mode === 'TARGET' || sp.mode === 'DUEL') { openTargetPickerModal(spId); return; }
    if (sp.mode === 'SHOUT') {
      AppUI.openModal('HỎA LONG CHIẾU THƯ (LOA PHƯỜNG 24H)', '<textarea id="s16ShoutTxt" maxlength="80" class="inp" style="height:84px;" placeholder="Nhập lời chúc hoặc khẩu hiệu <= 80 ký tự..."></textarea>', '#ea580c', '#fff', '<button class="btn btn-red" data-act="sendShout">PHÁT LOA PHƯỜNG</button>');
      return;
    }
    if (sp.mode === 'BALO') {
      runOptimisticShopBuy(el, spId, sp.costKey, 1500, { mode: 'pvpAction', action: 'buySpell', studentId: AppState.studentId, spellId: spId }, true);
      return;
    }
    var okC = await AppUI.confirm('XÁC NHẬN', 'Dùng ' + fmtGold(getRuleNum(sp.costKey, 500)) + ' Vàng cho [' + sp.name + ']?', 'XÁC NHẬN', 'THÔI'); if (!okC) return;
    var oldSpT = el.textContent; el.disabled = true; el.textContent = '⏳ ĐANG DÙNG...';
    try {
      var rC = await ApiClient.post({ mode: 'pvpAction', action: sp.mode === 'BALO' ? 'buySpell' : 'castSpell', studentId: AppState.studentId, spellId: spId });
      if (rC && rC.status === 'ok') {
        syncGoldAndInvFromRes(rC);
        if (typeof spawnBuyWowFx === 'function') spawnBuyWowFx(el, rC.goldDelta, sp.mode === 'BALO' ? '🎒 +1' : '');
        if (rC.revealed && rC.revealed.length) await AppUI.alert('THỦY KÍNH LẬT MẶT THỦ PHẠM', rC.revealed.map(function (x, i) { return (i + 1) + '. [' + x.time + '] ' + x.senderName; }).join('\n'));
        else AppUI.toast(rC.message);
        if (sp.mode !== 'BALO') await refreshPvpFromServer(true);
        renderMarketBody(); renderCurrentScreen();
      } else AppUI.toast((rC && rC.message) || 'Lỗi!');
    } finally { el.disabled = false; el.textContent = oldSpT; }
    return;
  }
  if (act === 'sendShout') {
    var txtS = String((document.getElementById('s16ShoutTxt') || {}).value || '').trim(), fbSh = !!AppState.usingFromBalo; AppState.usingFromBalo = false;
    var rSh = await ApiClient.post({ mode: 'pvpAction', action: 'castSpell', studentId: AppState.studentId, spellId: 'SP_HOA3', message: txtS, fromBalo: fbSh });
    if (rSh && rSh.status === 'ok') { syncGoldAndInvFromRes(rSh); AppUI.closeModal(); AppUI.toast(rSh.message); renderCurrentScreen(); refreshPvpFromServer(true).then(function () { renderCurrentScreen(); }); }
    else AppUI.toast((rSh && rSh.message) || 'Lỗi!');
    return;
  }
  if (act === 'execTargetSpell' || act === 'rescueFriend') {
    var tid = el.getAttribute('data-id'), tnm = el.getAttribute('data-name'), spT = act === 'rescueFriend' ? 'SP_MOC2' : AppState.pendingSpellId, fbTg = !!AppState.usingFromBalo; AppState.usingFromBalo = false;
    if (spT === 'SP_HOA1') {
      var isA = !!(document.getElementById('s16DuelAnon') && document.getElementById('s16DuelAnon').checked);
      var rD = await ApiClient.post({ mode: 'communityAction', action: 'createDuel', studentId: AppState.studentId, targetId: tid, anonymous: isA, fromBalo: fbTg });
      if (rD && rD.status === 'ok') { syncGoldAndInvFromRes(rD); openDuelPlayModal('CHALLENGER', rD.eventId, rD.words); } else AppUI.toast((rD && rD.message) || 'Lỗi!');
      return;
    }
    var isAnM = !!(document.getElementById('s16DuelAnon') && document.getElementById('s16DuelAnon').checked), rT = await ApiClient.post({ mode: 'pvpAction', action: 'castSpell', studentId: AppState.studentId, spellId: spT, targetId: tid, fromBalo: fbTg, anonymous: isAnM });
    if (rT && rT.status === 'ok') { syncGoldAndInvFromRes(rT); AppUI.closeModal(); renderCurrentScreen(); await AppUI.alert('KẾT QUẢ THI TRIỂN', rT.message); refreshPvpFromServer(true).then(function () { renderCurrentScreen(); }); }
    else AppUI.toast((rT && rT.message) || 'Không thi triển được với ' + tnm);
    return;
  }
  if (act === 'accDuel') {
    var rAD = await ApiClient.post({ mode: 'communityAction', action: 'acceptDuel', studentId: AppState.studentId, eventId: el.getAttribute('data-ev') });
    if (rAD && rAD.status === 'ok') { syncGoldAndInvFromRes(rAD); openDuelPlayModal('VICTIM', rAD.eventId, rAD.words); } else AppUI.toast((rAD && rAD.message) || 'Lỗi!');
    return;
  }
  if (act === 'decDuel') {
    var rDD = await ApiClient.post({ mode: 'communityAction', action: 'declineDuel', studentId: AppState.studentId, eventId: el.getAttribute('data-ev') });
    AppUI.toast((rDD && rDD.message) || 'Đã từ chối.'); await refreshPvpFromServer(true); renderMarketBody(); return;
  }
  if (act === 'nextDuelQ') {
    var dObj = AppState.duel; if (!dObj) return;
    dObj.answers.push(String((document.getElementById('s16DuelAns') || {}).value || '').trim()); dObj.idx++; renderDuelStep(); return;
  }
  if (act === 'launchRain') {
    var rLR = await ApiClient.post({ mode: 'communityAction', action: 'launchRain', studentId: AppState.studentId });
    if (rLR && rLR.status === 'ok') { syncGoldAndInvFromRes(rLR); AppUI.toast(rLR.message); await refreshPvpFromServer(true); renderMarketBody(); renderCurrentScreen(); }
    else AppUI.toast((rLR && rLR.message) || 'Lỗi!');
    return;
  }
  if (act === 'openRain') {
    var rQ = await ApiClient.post({ mode: 'communityAction', action: 'getRainQuestion', studentId: AppState.studentId, eventId: el.getAttribute('data-ev') });
    if (!rQ || rQ.status !== 'ok') { AppUI.toast((rQ && rQ.message) || 'Hết phong bao!'); return; }
    AppUI.openModal('MỞ PHONG BAO LÌ XÌ', '<div style="text-align:center;"><div style="font-size:20px;font-weight:900;color:var(--blue);margin-bottom:10px;">' + escapeHtml(rQ.vn) + '</div><input id="s16RainAns" class="inp" placeholder="Gõ đáp án Tiếng Anh..."></div>', '#b91c1c', '#fef08a', '<button class="btn btn-red" style="width:100%;" data-act="claimRain" data-ev="' + escapeHtml(rQ.eventId) + '">MỞ BAO NGAY</button>');
    return;
  }
  if (act === 'claimRain') {
    var rCR = await ApiClient.post({ mode: 'communityAction', action: 'claimRain', studentId: AppState.studentId, eventId: el.getAttribute('data-ev'), answer: String((document.getElementById('s16RainAns') || {}).value || '').trim() });
    AppUI.closeModal(); if (rCR && rCR.status === 'ok') { syncGoldAndInvFromRes(rCR); AppUI.toast(rCR.message); await refreshPvpFromServer(true); renderCurrentScreen(); }
    else AppUI.toast((rCR && rCR.message) || 'Lỗi!');
    return;
  }
  if (act === 'postSos') {
    var rSo = await ApiClient.post({ mode: 'communityAction', action: 'postSos', studentId: AppState.studentId });
    AppUI.toast((rSo && rSo.message) || 'Đã gửi SOS!'); await refreshPvpFromServer(true); renderMarketBody(); return;
  }
  if (act === 'randLotto') { var ln = document.getElementById('s16LottoNum'); if (ln) ln.value = String(Math.floor(Math.random() * 100)).padStart(2, '0'); return; }
  if (act === 'buyLotto') {
    var nL = String((document.getElementById('s16LottoNum') || {}).value || '').trim().padStart(2, '0');
    if (!/^\d{2}$/.test(nL)) { AppUI.toast('Hãy nhập đúng 2 chữ số từ 00 đến 99!'); return; }
    var oldLt = el.textContent; el.disabled = true; el.textContent = '🎫 ĐANG IN VÉ #' + nL + '...';
    try {
      var rLt = await ApiClient.post({ mode: 'communityAction', action: 'buyLotto', studentId: AppState.studentId, number: nL });
      if (rLt && rLt.status === 'ok') {
        syncGoldAndInvFromRes(rLt);
        if (AppState.pvpState) { AppState.pvpState.myTickets = (AppState.pvpState.myTickets || []).concat([{ number: nL, time: new Date().toLocaleDateString('vi-VN') }]); AppState.pvpState.lottoPool = (AppState.pvpState.lottoPool || 0) + Math.round(getRuleNum('LOTTO_COST', 1500) * 0.6); }
        AppUI.toast('🎫 ' + rLt.message + ' — Vé đã hiển thị ngay phía trên!');
        renderMarketBody(); renderCurrentScreen();
      } else AppUI.toast((rLt && rLt.message) || 'Lỗi chốt số!');
    } finally { el.disabled = false; el.textContent = oldLt; }
    return;
  }
  if (act === 'startAmnesty' || act === 'claimAmnesty') {
    var rAm = await ApiClient.post({ mode: 'communityAction', action: act, studentId: AppState.studentId });
    if (rAm && rAm.status === 'ok') { syncGoldAndInvFromRes(rAm); await AppUI.alert('ÂN XÁ HOÀN LƯƠNG', rAm.message); await refreshPvpFromServer(true); renderCurrentScreen(); }
    else AppUI.toast((rAm && rAm.message) || 'Chưa đủ điều kiện!');
    return;
  }
  if (act === 'sendMail') {
    var mI = document.getElementById('s16MailInp'), txtM = mI ? mI.value.trim() : '';
    var rMl = await ApiClient.post({ mode: 'communityAction', action: 'sendMail', studentId: AppState.studentId, message: txtM });
    if (rMl && rMl.status === 'ok') { AppUI.toast(rMl.message); await refreshPvpFromServer(true); openMailModal(); }
    else AppUI.toast((rMl && rMl.message) || 'Lỗi gửi thư!');
    return;
  }
  if (act === 'vkKey') { return; }
  } catch (err) {
    AppUI.alert('THÔNG BÁO KẾT NỐI', (err && err.name === 'AbortError') ? 'Máy chủ Google đang phản hồi hơi chậm (hết thời gian chờ). Vui lòng thử bấm lại lần nữa!' : ('Lỗi: ' + (err && err.message ? err.message : String(err))));
  }
});

function handleVkPress_(k) {
  if (k === 'CLOSE') { closeVK(); return; }
  if (k === 'ENTER') { checkExamAnswer(false); return; }
  var inp = AppState.activeVKInput; if (!inp || inp.disabled) return;
  inp.focus();
  var val = inp.value || '', st = (typeof inp.selectionStart === 'number') ? inp.selectionStart : val.length, en = (typeof inp.selectionEnd === 'number') ? inp.selectionEnd : val.length;
  if (k === 'LEFT') { var nl = Math.max(0, st - 1); inp.setSelectionRange(nl, nl); return; }
  if (k === 'RIGHT') { var nr = Math.min(val.length, en + 1); inp.setSelectionRange(nr, nr); return; }
  if (k === 'BACK') {
    if (en > st) { inp.value = val.slice(0, st) + val.slice(en); inp.setSelectionRange(st, st); }
    else if (st > 0) { inp.value = val.slice(0, st - 1) + val.slice(st); inp.setSelectionRange(st - 1, st - 1); }
    return;
  }
  if (k === 'DEL') {
    if (en > st) { inp.value = val.slice(0, st) + val.slice(en); inp.setSelectionRange(st, st); }
    else if (st < val.length) { inp.value = val.slice(0, st) + val.slice(st + 1); inp.setSelectionRange(st, st); }
    return;
  }
  inp.value = val.slice(0, st) + k + val.slice(en);
  var nextPos = st + k.length;
  inp.setSelectionRange(nextPos, nextPos);
}
document.addEventListener('pointerdown', function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest('[data-act="vkKey"]') : null;
  if (!btn) return;
  ev.preventDefault();
  handleVkPress_(btn.getAttribute('data-k'));
});
document.addEventListener('focusin', function (ev) {
  if (!AppState.liteMode && ev.target && ev.target.classList && ev.target.classList.contains('exam-inp')) openVK(ev.target);
});
document.addEventListener('keydown', function (ev) {
  if (ev.key !== 'Enter') return;
  var tg = ev.target;
  if (tg && tg.id === 's16TetAns') { ev.preventDefault(); var bT = document.querySelector('[data-act="submitTetHaiLoc"]'); if (bT && !bT.disabled) bT.click(); return; }
  if (AppState.screen === 'exam' && AppState.activeVKInput) { ev.preventDefault(); checkExamAnswer(false); }
});
window.addEventListener('DOMContentLoaded', function () {
  document.body.classList.toggle('lite-mode', AppState.liteMode);
  renderCurrentScreen();
  var warmG = S16Local.getItem('s16_last_grade') || ''; if (warmG === 'SANDBOX' && !/[?&](sb|admin)=1/i.test(window.location.search)) warmG = '';
  if (warmG && typeof prewarmGradeInit === 'function') prewarmGradeInit(warmG);
});
document.addEventListener('input', function (ev) {
  if (typeof handlePenaltyInput === 'function' && handlePenaltyInput(ev.target)) return;
  if (typeof handleAdminInput === 'function') handleAdminInput(ev.target);
});
document.addEventListener('change', async function (ev) {
  if (typeof handleBetaBugChange === 'function' && (await handleBetaBugChange(ev.target))) return;
  if (typeof handleStudentPenaltyChange === 'function' && handleStudentPenaltyChange(ev.target)) return;
  if (typeof handlePenaltyChange === 'function') handlePenaltyChange(ev.target);
  if (typeof handleAdminChange === 'function') handleAdminChange(ev.target);
});

document.addEventListener('paste', function (ev) {
  if (typeof handleStudentPenaltyPaste === 'function') handleStudentPenaltyPaste(ev);
  if (typeof handleAdminPaste === 'function') handleAdminPaste(ev);
});

window.addEventListener('scroll', function () { var b = document.getElementById('s16FloatTopBtn'); if (b) b.classList.toggle('show', window.scrollY > 340); }, { passive: true });
