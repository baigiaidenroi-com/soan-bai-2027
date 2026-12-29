// FILE: js_study_exam.js | S16 V12.1-ULTIMATE (Flashcard, Exam, Combo FX, Anti-Cheat, Ghost)
var _examTimerId = null, _awayStartMs = 0, _awayWarnedThisLeave = false;
function clearExamTimer() { if (_examTimerId) { clearInterval(_examTimerId); _examTimerId = null; } }
function buildStudyFrameHead_(rightHtml) {
  var pv = AppState.pvpState || {}, dc = AppState.dashboardCache || {}, tkParts = [];
  (pv.tickerMsgs || []).forEach(function (m) { tkParts.push('[LOA PHƯỜNG • ' + m.senderName + ']: ' + m.msg); });
  (dc.tuHuyet || []).forEach(function (t) { tkParts.push(t); });
  var tkText = (typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) ? '📚 CHẾ ĐỘ KHỞI ĐỘNG APP MỚI — Lật thẻ Flashcard, nghe loa UK/US & bấm ❤️ lưu từ khó vào Hộp Ký Ức nhé!' : (tkParts.length ? tkParts.join('   ⚡   ') : 'Chúc các sĩ tử Học Kỳ 2 học thật mượt, đạt trọn 10 điểm!');
  return '<div class="ticker-bar"><div class="ticker-inner">' + escapeHtml(tkText) + '</div></div>' +
    '<div class="royal-header" style="flex-wrap:nowrap;padding:8px 14px;">' +
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<button class="btn btn-sm" style="width:34px;height:30px;padding:0;font-size:17px;border-radius:8px;background:#fff;color:#111;" data-act="goDash" title="Về Sảnh Chính">🏠</button>' +
        '<div><div style="font-size:16px;font-weight:900;line-height:1.1;">TRẢ BÀI CHỮA LÀNH</div><div style="font-size:11px;font-weight:800;color:#b91c1c;font-style:italic;">Dò từ không quạu, Gia đạo bình an</div></div>' +
      '</div>' +
      (rightHtml || '<div style="text-align:right;line-height:1.15;"><div style="font-size:11px;font-weight:900;color:#111;">MR. TIẾN</div><div style="font-size:10px;font-weight:900;color:#dc2626;">BAIGIAIDENROI.COM</div></div>') +
    '</div>';
}
function extractFcTrap_(q) {
  var traps = [], peel = function (raw) {
    var s = String(raw || '').trim(); if (!s) return '';
    var rx = /(?:\|\||\r?\n|\s+|^)(?:⚡\s*)?(?:BẪY|BAY|TRAP|LỖI\s*HAY\s*NHẦM)\s*[:：]\s*([\s\S]+)$/i;
    var m = s.match(rx);
    if (!m) return s;
    var t = String(m[1] || '').trim(); if (t) traps.push(t);
    return s.slice(0, m.index).replace(/[\s\|;\-]+$/, '').trim();
  };
  var mClean = peel(q.meaning), exClean = peel(q.examples), explicitT = String(q.trap || '').trim();
  if (explicitT) traps.unshift(explicitT.replace(/^(?:⚡\s*)?(?:BẪY|BAY|TRAP)\s*[:：]\s*/i, '').trim());
  var trapHtml = traps.length ? ('<div class="fc-trap-box"><div class="fc-trap-head">⚡ BẪY HAY NHẦM — CẨN THẬN KẺO MẤT ĐIỂM!</div><div class="fc-trap-body">' + traps.map(function (t) { return escapeHtml(t).replace(/\n/g, '<br>'); }).join('<br>') + '</div></div>') : '';
  return { meaning: mClean, examples: exClean, trapHtml: trapHtml };
}
function renderFlashcardScreen(root) {
  var ex = AppState.exam; if (!ex || !ex.qs.length) { goScreen('dashboard'); return; }
  var q = ex.qs[ex.idx], mem = (AppState.profile && AppState.profile.memoryBox && AppState.profile.memoryBox[ex.subj]) || [];
  var saved = mem.some(function (x) { return x.vn === q.vn; }), tpInfo = extractFcTrap_(q);
  var cleanVn = String(q.vn || '').replace(/[\*~]/g, '').trim(), cleanEn = String(q.en || '').replace(/[\*~]/g, '').trim(), frontTitle = cleanEn, backMainHtml = '', speakTarget = cleanEn;
  if (ex.subj === 'wordform' || cleanEn.indexOf('|') > -1) {
    var segs = cleanEn.split('|'), meanParts = String(tpInfo.meaning || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean);
    if (meanParts.length !== segs.length && String(tpInfo.meaning || '').indexOf(';') > -1) { var mSemi = String(tpInfo.meaning || '').split(/[|;]/).map(function (x) { return x.trim(); }).filter(Boolean); if (mSemi.length === segs.length) meanParts = mSemi; }
    var firstRaw = (segs[0].indexOf(':') > -1 ? segs[0].split(':')[1] : segs[0]).replace(/\([^)]*\)/g, '').trim();
    frontTitle = (/^[A-Za-z\s'-]+$/.test(cleanVn) ? cleanVn : firstRaw).toUpperCase();
    speakTarget = segs.map(function (s) { return (s.indexOf(':') > -1 ? s.split(':')[1] : s).replace(/\([^)]*\)/g, '').trim(); }).join(', ');
    var hasPerLine = meanParts.length >= segs.length && segs.length > 1, compactWf = segs.length >= 6;
    backMainHtml = segs.map(function (s, idxW) {
      var p = s.split(':'), pos = p.length > 1 ? p[0].trim().toUpperCase() : 'WORD', rawWd = (p.length > 1 ? p[1] : p[0]).trim();
      var inM = rawWd.match(/\(([^)]+)\)/), wd = rawWd.replace(/\([^)]*\)/g, '').trim();
      var lineVn = inM ? inM[1].trim() : (hasPerLine ? meanParts[idxW] : (meanParts[idxW] || (segs.length === 1 ? (tpInfo.meaning || cleanVn) : '')));
      return '<div style="margin:' + (compactWf ? '5px' : '9px') + ' 0;font-size:' + (compactWf ? '16.5px' : '21px') + ';font-weight:900;display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;line-height:1.3;"><span style="background:#fff;color:#111;padding:2px 7px;border-radius:6px;font-size:12px;">[' + escapeHtml(pos) + ']</span><span style="color:#fff;">' + escapeHtml(wd) + '</span>' + (lineVn ? '<span style="color:#facc15;font-size:' + (compactWf ? '15px' : '18px') + ';">[' + escapeHtml(lineVn) + ']</span>' : '') + '</div>';
    }).join('') + (tpInfo.examples ? '<div style="margin-top:8px;font-size:13.5px;color:#93c5fd;font-style:italic;">"' + escapeHtml(tpInfo.examples) + '"</div>' : '') + tpInfo.trapHtml;
  } else if (ex.subj === 'prep') {
    var hasGap = /(\.{3}|_{2,})/.test(cleanVn);
    frontTitle = hasGap ? cleanVn.replace(/(\.{3}|_{2,})/g, '___').toUpperCase() : (cleanVn.toUpperCase() + ' ___');
    speakTarget = hasGap ? cleanVn.replace(/(\.{3}|_{2,})/g, cleanEn) : (cleanVn + ' ' + cleanEn);
    var prepLine = hasGap ? escapeHtml(cleanVn).replace(/(\.{3}|_{2,})/g, '<span style="color:#60a5fa;text-decoration:underline;">' + escapeHtml(cleanEn) + '</span>')
      : (escapeHtml(cleanVn) + ' <span style="color:#60a5fa;text-decoration:underline;">' + escapeHtml(cleanEn) + '</span>');
    backMainHtml = '<div style="font-size:27px;font-weight:900;color:#fff;">' + prepLine + '</div>' +
      (tpInfo.meaning ? '<div style="margin-top:10px;font-size:20px;font-weight:900;color:#facc15;">[' + escapeHtml(tpInfo.meaning) + ']</div>' : '') +
      (tpInfo.examples ? '<div style="margin-top:8px;font-size:13.5px;color:#93c5fd;font-style:italic;">"' + escapeHtml(tpInfo.examples) + '"</div>' : '') + tpInfo.trapHtml;
  } else {
    frontTitle = cleanEn;
    backMainHtml = '<div style="font-size:28px;font-weight:900;color:#facc15;">' + escapeHtml(cleanVn) + '</div>' +
      (tpInfo.meaning ? '<div style="margin-top:8px;font-size:16px;color:#e2e8f0;font-weight:700;">[' + escapeHtml(tpInfo.meaning) + ']</div>' : '') +
      (tpInfo.examples ? '<div style="margin-top:10px;font-size:14px;color:#93c5fd;font-style:italic;max-width:520px;margin-left:auto;margin-right:auto;">"' + escapeHtml(tpInfo.examples) + '"</div>' : '') + tpInfo.trapHtml;
  }
  AppState.fcSpeakText = speakTarget;
  var heartSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="' + (saved ? '#ef4444' : 'none') + '" stroke="' + (saved ? '#ef4444' : '#111') + '" stroke-width="2.2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  root.innerHTML = buildImpersonateBarHtml() + '<div class="royal-frame">' + buildStudyFrameHead_() +
    '<div class="royal-body" style="background:#FFF8E6;justify-content:space-between;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid #111;padding-bottom:10px;margin-bottom:14px;">' +
        '<button class="btn btn-sm" style="background:#fff;" data-act="exitFc">← RÚT QUÂN</button>' +
        '<span class="pill" style="background:#111;color:#fff;padding:5px 14px;">Thẻ ' + (ex.idx + 1) + ' / ' + ex.qs.length + '</span>' +
        '<span style="font-size:14px;font-weight:900;color:#1e3a8a;">' + escapeHtml(ex.unitPart) + '</span></div>' +
      '<div class="fc-wrap" style="flex:1;min-height:420px;max-width:620px;margin:0 auto;display:flex;align-items:center;" data-act="flipFc">' +
        '<div id="s16FcCard" class="fc-card" style="min-height:420px;">' +
          '<div class="fc-face fc-front" style="background:#fff;border-radius:16px;">' +
            '<div style="font-size:clamp(38px,7.5vw,56px);font-weight:900;color:#2563eb;line-height:1.2;letter-spacing:0.5px;">' + escapeHtml(frontTitle) + '</div>' +
            '<div style="margin-top:26px;border:2px dashed #94a3b8;border-radius:10px;padding:6px 16px;font-size:13.5px;font-weight:800;color:#475569;">👆 Chạm để lật thẻ</div></div>' +
          '<div class="fc-face fc-back" style="background:#0b0f19;border-radius:16px;justify-content:space-between;padding:22px;">' +
            '<div></div><div style="width:100%;padding:8px 0;">' + backMainHtml + '</div>' +
            '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;padding-top:10px;">' +
              '<button class="btn btn-sm" style="width:42px;height:38px;padding:0;background:#fff;border-radius:9px;" data-act="heartFc" title="' + (saved ? 'Đã lưu Hộp Ký Ức' : 'Lưu vào Hộp Ký Ức') + '">' + heartSvg + '</button>' +
              '<div style="display:flex;gap:8px;">' +
                '<button class="btn btn-sm btn-yellow" style="background:#fff;color:#111;" data-act="speakFc" data-acc="UK">🇬🇧 UK</button>' +
                '<button class="btn btn-sm btn-yellow" style="background:#fff;color:#111;" data-act="speakFc" data-acc="US">🇺🇸 US</button>' +
              '</div></div></div></div></div>' +
      '<div class="grid-2" style="margin-top:16px;"><button class="btn" style="background:#fff;padding:13px;" data-act="fcNav" data-dir="-1">← LÙI BƯỚC</button><button class="btn ' + (ex.idx === ex.qs.length - 1 ? 'btn-green' : 'btn-yellow') + '" style="padding:13px;" data-act="fcNav" data-dir="1">' + (ex.idx === ex.qs.length - 1 ? 'HOÀN THÀNH ✓' : 'TIẾP TỤC →') + '</button></div>' +
    '</div></div>';
}
async function finishFlashcard(exitType) {
  var ex = AppState.exam; if (!ex || ex.submitting) return;
  var flippedCnt = Object.keys(ex.flipped || {}).length;
  if (!exitType && flippedCnt < ex.qs.length) { AppUI.toast('Bạn mới lật ' + flippedCnt + '/' + ex.qs.length + ' thẻ!'); return; }
  var dur = Math.max(1, Math.round((Date.now() - ex.startMs) / 1000));
  if (!ex.submitPayload) ex.submitPayload = { mode: 'studyAction', action: 'submitFlashcard', studentId: AppState.studentId, txId: 'FC_' + AppState.studentId + '_' + ex.startMs, assessmentId: ex.assessmentId, flippedIds: Object.keys(ex.flipped || {}).map(function (i) { return ex.qs[Number(i)].auditId; }), subject: ex.subj, unitPart: ex.unitPart, totalCount: ex.qs.length, flippedCount: flippedCnt, durationSec: dur, exitType: exitType || '' };
  ex.submitting = true;
  try {
    var res = await ApiClient.post(ex.submitPayload);
    if (!res || res.status !== 'ok') { AppUI.toast((res && res.message) || 'Chưa lưu được Flashcard.'); return; }
    if (res.previewMode && !exitType) AppState.previewDoneCount = (AppState.previewDoneCount || 0) + 1;
    if (AppState.profile && res.balance !== undefined && !res.previewMode) AppState.profile.gold = res.balance;
    AppState.exam = null; AppState.screen = 'dashboard'; renderCurrentScreen(); AppUI.toast(res.message || 'Đã lưu tiến độ Flashcard!');
  } catch (e) { AppUI.toast('Mạng yếu: giữ nguyên bài. Bấm lại sẽ dùng cùng mã giao dịch.'); }
  finally { ex.submitting = false; }
}
async function startExamEngine(opts) {
  try {
  _awayStartMs = 0; _awayWarnedThisLeave = false;
  var list = opts.qs.slice();
  var issued = opts.isSpy ? null : await s16BeginExam(opts);
  if (issued) list = issued.questions;
  AppState.exam = {
    assessmentId: issued ? issued.assessmentId : '', responses: [], expiresAt: issued ? issued.expiresAt : 0,
    mode: opts.mode || 'test', subj: opts.subj || 'vocab', unitPart: opts.unitPart || 'Sổ Đen',
    isOfficial: issued ? issued.isOfficial === true : !!opts.isOfficial, isSpy: !!opts.isSpy, isReviewOnly: !!opts.isReviewOnly, healNoLoss: !!opts.healNoLoss, usePhao: !!opts.usePhao,
    useKimChung: !!opts.useKimChung, useTrangNguyen: !!opts.useTrangNguyen, useSuperComboTen: !!opts.useSuperComboTen, useSuperComboRev: !!opts.useSuperComboRev, equipComboRev: !!opts.equipComboRev, hasComboSave: !!(opts.hasComboSave || opts.useSuperComboTen), comboSaveLeft: opts.useSuperComboTen ? 2 : (opts.hasComboSave ? 1 : 0), usedComboSave: false,
    timeBoostUsed: 0, eyeLeft: opts.useSuperComboRev ? 5 : 0, usedEyeSpell: false, loupeUsed: 0, lostCombo: 0,
    qs: list, idx: 0, correct: 0, wrong: 0, combo: 0, maxCombo: 0, tabWarns: 0, lastWarnMsg: '',
    errorEntries: [], fixedKeys: [], wrongKeys: [], details: [],
    startMs: Date.now(), timeLeft: 30, checking: false, finished: false,
    backupQs: JSON.parse(JSON.stringify(list))
  };
  AppState.screen = 'exam'; renderCurrentScreen();
  } catch (e) { AppUI.toast(e.message); }
}
function triggerCheatStrike_(awaySec) {
  var ex = AppState.exam; if (!ex || ex.finished || ex.isSpy || ex.isReviewOnly || AppState.studentId === 'T11') return;
  ex.tabWarns++;
  var secTxt = awaySec.toFixed(1) + 's';
  ex.lastWarnMsg = '🚨 CẨM Y VỆ PHÁT HIỆN RỜI PHÒNG THI (' + ex.tabWarns + '/3 — rời ' + secTxt + ')! Lần 3 sẽ thu bài 0 điểm & phạt -300V!';
  if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('ANTI_CHEAT', 'Tab/AltTab strike ' + ex.tabWarns + '/3 (' + secTxt + ')');
  var wb = document.getElementById('s16CheatBanner');
  if (wb) wb.innerHTML = '<div class="neo-card" style="background:#dc2626;color:#fef08a;border-color:#111;font-size:12px;font-weight:900;text-align:center;margin-bottom:8px;">' + escapeHtml(ex.lastWarnMsg) + '</div>';
  var wp = document.getElementById('s16WarnPill');
  if (wp) { wp.textContent = '🚨 CẢNH CÁO: ' + ex.tabWarns + '/3'; wp.style.background = '#dc2626'; wp.style.color = '#fef08a'; }
  if (typeof playSosAlertTone_ === 'function') playSosAlertTone_();
  if (ex.tabWarns >= 3) { AppUI.toast('🚨 CẨM Y VỆ BẮT QUẢ TANG RỜI MÀN HÌNH LẦN 3! THU BÀI 0 ĐIỂM!'); finishExamSession(false); }
  else { AppUI.toast(ex.lastWarnMsg, 5000); }
}
function renderExamScreen(root) {
  var ex = AppState.exam; if (!ex || ex.idx >= ex.qs.length) { finishExamSession(false); return; }
  ex.checking = false;
  var q = ex.qs[ex.idx], isWF = (q.type === 'wordform' || String(q.en).indexOf('|') > -1);
  var parts = isWF ? String(q.en).split('|') : [q.en];
  ex.timeLeft = parts.length * 30;
  var inv = (AppState.profile && AppState.profile.inventory) || {}, rl = AppState.rules || {};
  var modeBanner = ex.isSpy ? '<div class="neo-card" style="background:linear-gradient(90deg,#3b0764,#6d28d9);color:#fef08a;border-color:#111;text-align:center;font-size:12px;font-weight:900;margin-bottom:8px;">🔮 CHẾ ĐỘ GƯƠNG TIỀN TRI SOI NHÁP — Xem trước 100% đề thật (0 Vàng • Không ghi điểm học bạ)</div>'
    : (ex.isReviewOnly ? '<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;color:#166534;text-align:center;font-size:12px;font-weight:900;margin-bottom:8px;">📚 CHẾ ĐỘ ÔN TẬP KIẾN THỨC HK1 (0 VÀNG • KHÔNG PHẠT SỔ ĐEN)</div>' : '');
  var spBtns = [];
  if (ex.mode === 'revenge' && ex.healNoLoss) spBtns.push('<span class="pill" style="background:#dcfce7;color:#166534;">CHỮA LÀNH 0 MẤT MÁU</span>');
  if (ex.useTrangNguyen) spBtns.push('<span class="pill" style="background:#fef08a;color:#9a3412;">CAM KẾT TRẠNG NGUYÊN</span>');
  var elixM = (AppState.profile && AppState.profile.farmState && (parseInt(AppState.profile.farmState.elixirUntil, 10) || 0) > Date.now()) ? Math.ceil((AppState.profile.farmState.elixirUntil - Date.now()) / 60000) : 0;
  if (elixM > 0 && ex.isOfficial) spBtns.push('<span class="pill buff-pill-vltk" style="background:#15803d;color:#fef08a;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('it_itm2', 'buff-ic-sm', 'Linh Đan', '🍵') : '🍵') + ' TỤ KHÍ: ' + elixM + 'P</span>');
  if ((inv.LOUPE || 0) > (ex.loupeUsed || 0)) spBtns.push('<button class="btn btn-sm btn-green" data-act="useLoupe">🔍 KÍNH LÚP (x' + ((inv.LOUPE || 0) - (ex.loupeUsed || 0)) + ')</button>');
  if ((inv.SP_THO3 || 0) > ex.timeBoostUsed && ex.timeBoostUsed < 2) spBtns.push('<button class="btn btn-sm btn-yellow" data-act="useTimeBoost">+' + (rl.SP_THO3_ADD_SEC || 45) + 'S (x' + ((inv.SP_THO3 || 0) - ex.timeBoostUsed) + ')</button>');
  if (!ex.isOfficial && (ex.eyeLeft > 0 || (inv.SP_THUY2 || 0) > 0)) spBtns.push('<button class="btn btn-sm btn-blue" data-act="useEye">THIÊN NHÃN' + (ex.eyeLeft > 0 ? (' (' + ex.eyeLeft + ')') : '') + '</button>');
  if (ex.isOfficial && ex.mode !== 'revenge' && ex.hasComboSave) spBtns.push('<span class="pill" style="background:#ffedd5;color:#c2410c;">GIỮ COMBO: BẬT</span>');
  var roAttr = AppState.liteMode ? '' : ' inputmode="none"';
  var inpHtml = isWF ? parts.map(function (seg, i) {
    var sp = seg.split(':'), lb = sp.length > 1 ? sp[0].replace(/[\*~]/g, '').trim() : ('TỪ ' + (i + 1));
    var ans = (sp.length > 1 ? sp[1] : sp[0]).replace(/[\*~]/g, '').trim();
    return '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;"><b style="min-width:58px;font-size:12px;color:var(--blue);">' + escapeHtml(lb) + '</b><input class="inp exam-inp" data-ans="' + escapeHtml(ans) + '" data-pos="' + escapeHtml(lb) + '"' + roAttr + ' placeholder="Gõ đáp án..."></div>';
  }).join('') : '<input class="inp exam-inp" data-ans="' + escapeHtml(String(q.en || '').replace(/[\*~]/g, '').trim()) + '"' + roAttr + ' placeholder="Gõ đáp án Tiếng Anh...">';
  root.innerHTML = buildImpersonateBarHtml() + '<div class="royal-frame">' + buildStudyFrameHead_('<span class="pill" style="background:#111;color:#facc15;">' + escapeHtml(ex.unitPart) + '</span>') +
    '<div class="royal-body" style="background:#FFF8E6;">' + modeBanner +
      '<div id="s16CheatBanner">' + (ex.lastWarnMsg ? '<div class="neo-card" style="background:#dc2626;color:#fef08a;border-color:#111;font-size:12px;font-weight:900;text-align:center;margin-bottom:8px;">' + escapeHtml(ex.lastWarnMsg) + '</div>' : '') + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;border-bottom:2.5px solid #111;padding-bottom:8px;margin-bottom:10px;">' +
        '<button class="btn btn-sm btn-red" data-act="surrender">' + (ex.isSpy ? 'XONG SOI NHÁP' : 'ĐẦU HÀNG') + '</button>' +
        '<div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;"><span class="pill" style="background:#111;color:#fff;">Câu ' + (ex.idx + 1) + '/' + ex.qs.length + ' | Combo: ' + ex.combo + '</span>' +
        ((!ex.isSpy && !ex.isReviewOnly) ? ('<span id="s16WarnPill" class="pill" style="background:' + (ex.tabWarns ? '#dc2626;color:#fef08a;' : '#16a34a;color:#fff;') + '">' + (ex.tabWarns ? ('🚨 CẢNH CÁO: ' + ex.tabWarns + '/3') : '🛡️ CẨM Y VỆ: 0/3') + '</span>') : '') + '</div>' +
        '<span id="s16Timer" class="timer-pill">' + ex.timeLeft + 's</span></div>' +
      '<div id="s16HotTimeBox" style="text-align:center;margin-bottom:6px;"></div>' +
      (spBtns.length ? '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:8px;">' + spBtns.join('') + '</div>' : '') +
      '<div class="neo-card" style="text-align:center;background:#fff;">' +
        '<div style="font-size:22px;font-weight:900;color:var(--blue);text-transform:uppercase;">' + escapeHtml(String(q.vn || '').replace(/[\*~]/g, '')) + '</div>' +
        '<div id="s16SubHint" style="font-size:12px;color:var(--muted);font-weight:700;margin:4px 0 12px 0;">' + (q.meaning ? '[' + escapeHtml(q.meaning) + ']' : '') + '</div>' +
        '<div id="s16InpBox">' + inpHtml + '</div>' +
        '<button id="s16BtnCheck" class="btn btn-green" style="width:100%;margin-top:10px;padding:13px;" data-act="checkAns">HẠ BÚT ĐIỂM NHÃN</button>' +
      '</div><div id="s16ExamFb"></div>' +
    '</div></div>';
  var firstInp = root.querySelector('.exam-inp');
  if (firstInp) { if (AppState.liteMode) firstInp.focus(); else openVK(firstInp); }
  clearExamTimer();
  _examTimerId = setInterval(function () {
    var cur = AppState.exam; if (!cur || cur.finished) return;
    if (!cur.isSpy && !cur.isReviewOnly && AppState.studentId !== 'T11') {
      var isDesk = !/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '');
      var minMs = isDesk ? Math.min(3000, Math.round(getRuleNum('TAB_AWAY_MIN_SEC', 4.5) * 1000)) : Math.max(2500, Math.round(getRuleNum('TAB_AWAY_MIN_SEC', 4.5) * 1000));
      var awayNow = document.hidden || (isDesk && typeof document.hasFocus === 'function' && !document.hasFocus());
      if (awayNow) {
        if (!_awayStartMs) { _awayStartMs = Date.now(); _awayWarnedThisLeave = false; }
        else if (!_awayWarnedThisLeave && (Date.now() - _awayStartMs) >= minMs) { _awayWarnedThisLeave = true; triggerCheatStrike_((Date.now() - _awayStartMs) / 1000); }
      } else { _awayStartMs = 0; _awayWarnedThisLeave = false; }
    }
    if (cur.checking) return;
    cur.timeLeft--;
    var tEl = document.getElementById('s16Timer');
    if (tEl) { tEl.textContent = cur.timeLeft + 's'; tEl.classList.toggle('urgent', cur.timeLeft <= 8); }
    if (cur.timeLeft === 8 && !cur.isSpy && !cur.isReviewOnly) {
      var hb = document.getElementById('s16HotTimeBox');
      if (hb && !hb.innerHTML) {
        var upT = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(getRuleNum('UPSALE_TIME_COST', 4000), true, false).finalPrice : getRuleNum('UPSALE_TIME_COST', 4000);
        hb.innerHTML = '<button class="btn btn-sm btn-red" data-act="examHotUpsale" data-uid="UPSALE_TIME">' + (typeof s16ArtImg === 'function' ? s16ArtImg('it_upsale_time', 'ev-mini-ic', '+45s', '⏱️') : '⏱️ ') + 'MUA THÊM +45 GIÂY (-' + fmtGold(upT) + 'V)</button>';
      }
    }
    if (cur.timeLeft <= 0) { clearExamTimer(); checkExamAnswer(true); }
  }, 1000);
}
function checkExamAnswer(isTimeout) {
  var ex = AppState.exam; if (!ex || ex.checking) return;
  ex.checking = true; closeVK();
  var q = ex.qs[ex.idx], inps = Array.prototype.slice.call(document.querySelectorAll('.exam-inp'));
  if (!ex.responses) ex.responses = []; ex.responses.push({ questionId: q.auditId || '', answers: inps.map(function (x) { return x.value; }), timeout: !!isTimeout });
  var allOk = !isTimeout, wrongNotes = [];
  inps.forEach(function (inp) {
    inp.disabled = true;
    var exp = inp.getAttribute('data-ans') || '', ok = !isTimeout && matchSmartFE(inp.value, exp);
    inp.style.borderColor = ok ? '#16a34a' : '#ef4444';
    if (!ok) { allOk = false; wrongNotes.push('Gõ: ' + (isTimeout ? '(Hết giờ)' : (inp.value || '(Trống)')) + ' => Đúng: ' + exp); }
  });
  var cleanKey = String(q.vn || '').replace(/[\*~]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  var fb = document.getElementById('s16ExamFb'), btn = document.getElementById('s16BtnCheck');
  if (allOk) {
    ex.correct++; ex.combo++; if (ex.combo > ex.maxCombo) ex.maxCombo = ex.combo; ex.fixedKeys.push(cleanKey);
    var cMap = { 3: getRuleNum('COMBO_MOC_3', 50), 5: getRuleNum('COMBO_MOC_5', 100), 8: getRuleNum('COMBO_MOC_8', 100), 9: getRuleNum('COMBO_MOC_9', 200), 10: getRuleNum('COMBO_MOC_10', 600) };
    var cMod = ex.combo % 10 || 10, cBonus = cMap[cMod] || 0;
    var estG = (ex.isSpy || ex.isReviewOnly) ? 0 : (ex.mode === 'revenge' ? getRuleNum('BLACKBOOK_REWARD_FIX', 300) : (ex.mode === 'ghost' ? getRuleNum('GHOST_REWARD', 200) : (getRuleNum('BASE_GOLD_CORRECT', 700) + cBonus)));
    if (estG > 0 && typeof spawnBuyWowFx === 'function') spawnBuyWowFx(btn, estG, ex.combo >= 3 ? ('🔥 COMBO x' + ex.combo) : '');
    var fireTxt = ex.combo >= 8 ? '⚡ SIÊU LIÊN TRẢM x' : (ex.combo >= 3 ? '🔥 CHÁY COMBO x' : '✨ Chuỗi x');
    var goldNote = estG > 0 ? (' • Dự kiến <b style="color:#b45309;font-size:16px;">+' + fmtGold(estG) + 'V</b>' + (cBonus ? (' (gồm +' + cBonus + 'V Combo!)') : '')) : ' (Ôn tập / Soi nháp 0V)';
    fb.innerHTML = '<div class="neo-card" style="background:linear-gradient(90deg,#dcfce7,#fef08a);border-color:#16a34a;color:#166534;font-weight:900;font-size:15px;">✅ CHÍNH XÁC! ' + fireTxt + ex.combo + goldNote + '</div>';
  } else {
    ex.wrong++; var savedCombo = false, prevCombo = ex.combo;
    if (ex.comboSaveLeft > 0 && ex.combo > 0) { ex.comboSaveLeft--; ex.hasComboSave = ex.comboSaveLeft > 0; ex.usedComboSave = true; savedCombo = true; }
    else { if (prevCombo >= 6) ex.lostCombo = prevCombo; ex.combo = 0; }
    ex.wrongKeys.push(cleanKey);
    var typedAll = isTimeout ? '(Hết giờ)' : inps.map(function (i) { return i.value.trim() || '(Trống)'; }).join(' | ');
    ex.errorEntries.push(cleanKey + '::' + String(q.en || '') + '::' + String(q.meaning || '') + '::' + (q.type || ex.subj) + '::' + typedAll);
    ex.details.push({ vn: q.vn, note: wrongNotes.join(' | ') });
    var upHtml = '';
    if (!savedCombo && !ex.isSpy && !ex.isReviewOnly && ex.isOfficial && ex.lostCombo >= 6) {
      var upC = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(getRuleNum('UPSALE_COMBO_COST', 4800), true, false).finalPrice : getRuleNum('UPSALE_COMBO_COST', 4800);
      upHtml += '<div style="margin-top:8px;"><button class="btn btn-sm btn-yellow" data-act="examHotUpsale" data-uid="UPSALE_COMBO">' + (typeof s16ArtImg === 'function' ? s16ArtImg('it_upsale_combo', 'ev-mini-ic', 'Cứu Combo', '🔥') : '🔥 ') + 'ĐỨT COMBO ' + ex.lostCombo + '! CỨU NGAY (' + fmtGold(upC) + 'V)</button></div>';
    }
    if (ex.mode === 'revenge' && !ex.healNoLoss && !ex.useKimChung) {
      var upS = (typeof getEffectivePriceFE === 'function') ? getEffectivePriceFE(getRuleNum('UPSALE_SHIELD_COST', 3200), true, false).finalPrice : getRuleNum('UPSALE_SHIELD_COST', 3200);
      upHtml += '<div style="margin-top:8px;"><button class="btn btn-sm btn-purple" data-act="examHotUpsale" data-uid="UPSALE_SHIELD">' + (typeof s16ArtImg === 'function' ? s16ArtImg('it_upsale_shield', 'ev-mini-ic', 'Kim Chung', '🛡️') : '🛡️ ') + 'MUA CHUÔNG ĐỠ PHẠT 2X (3 ĐÒN) (' + fmtGold(upS) + 'V)</button></div>';
    }
    var penShow = Math.abs(getRuleNum('BLACKBOOK_PENALTY_WRONG', 600));
    var lossNote = ex.mode === 'revenge' ? (ex.healNoLoss ? ' <span class="pill" style="background:#dcfce7;color:#166534;">💚 CHỮA LÀNH: 0V (KHÔNG TRỪ)</span>' : ' <span class="pill" style="background:#dc2626;color:#fff;">-' + fmtGold(penShow) + 'V</span>') : (ex.mode === 'ghost' ? ' <span class="pill" style="background:#dc2626;color:#fff;">↩️ VĂNG LẠI SỔ ĐEN!</span>' : '');
    if (ex.mode === 'revenge' && !ex.healNoLoss && typeof spawnBuyWowFx === 'function') spawnBuyWowFx(btn, -Math.abs(getRuleNum('BLACKBOOK_PENALTY_WRONG', 600)), '');
    fb.innerHTML = '<div class="neo-card" style="background:#fef2f2;border-color:#ef4444;color:#b91c1c;font-weight:800;">' + (isTimeout ? 'HẾT GIỜ!' : 'CHƯA ĐÚNG!') + lossNote + '<div style="margin-top:5px;color:#111;">' + escapeHtml(wrongNotes.join(' | ')) + '</div>' + (savedCombo ? '<div style="color:#c2410c;margin-top:4px;">Hỏa Phụng Liên Trảm đã giữ nguyên chuỗi Combo!</div>' : '') + upHtml + '</div>';
  }
  ex.idx++;
  btn.textContent = ex.idx < ex.qs.length ? 'CÂU TIẾP THEO →' : 'NỘP BÀI & CHỐT ĐIỂM';
  btn.className = 'btn ' + (allOk ? 'btn-green' : 'btn-red');
  btn.setAttribute('data-act', 'nextExamQ');
}
async function finishExamSession(isSurrender) {
  var ex = AppState.exam; if (!ex || ex.finished) return;
  ex.finished = true; clearExamTimer(); closeVK();
  var durSec = Math.max(1, Math.round((Date.now() - ex.startMs) / 1000));
  if (ex.isSpy) {
    ex.serverRes = { score: Math.round((ex.correct / Math.max(1, ex.qs.length)) * 100) / 10, goldDelta: 0, isSpy: true, durSec: durSec };
    AppState.screen = 'result'; renderCurrentScreen(); return;
  }
  var payload = (ex.mode === 'ghost') ? {
    mode: 'studyAction', action: 'submitGhostCheck', studentId: AppState.studentId,
    passedKeys: ex.fixedKeys, failedEntries: ex.errorEntries
  } : (ex.mode === 'revenge') ? {
    mode: 'studyAction', action: 'submitRevenge', studentId: AppState.studentId, txId: 'REV_' + AppState.studentId + '_' + ex.startMs,
    fixedKeys: ex.fixedKeys, wrongKeys: ex.wrongKeys, durationSec: durSec, tabWarnings: ex.tabWarns, surrender: !!isSurrender,
    usePhao: ex.usePhao, useKimChung: ex.useKimChung, usedEyeSpell: ex.usedEyeSpell, timeBoostUsed: ex.timeBoostUsed, loupeUsed: ex.loupeUsed || 0, equipComboRev: !!ex.equipComboRev, useSuperComboRev: !!ex.useSuperComboRev
  } : {
    mode: 'studyAction', action: 'submitTest', studentId: AppState.studentId, txId: 'TST_' + AppState.studentId + '_' + ex.startMs,
    subject: ex.subj, unitPart: ex.unitPart, isOfficial: ex.isOfficial, totalCount: ex.qs.length, correctCount: ex.correct,
    maxCombo: ex.maxCombo, tabWarnings: ex.tabWarns, surrender: !!isSurrender, durationSec: durSec, errorEntries: ex.errorEntries,
    fixedKeys: ex.fixedKeys, useTrangNguyen: ex.useTrangNguyen, useSuperComboTen: !!ex.useSuperComboTen, hasComboSave: !!(ex.hasComboSave || ex.usedComboSave), usedComboSave: ex.usedComboSave, usedEyeSpell: ex.usedEyeSpell,
    timeBoostUsed: ex.timeBoostUsed, loupeUsed: ex.loupeUsed || 0
  };
  payload.assessmentId = ex.assessmentId; payload.answers = ex.responses || []; payload.txId = payload.txId || ('GHO_' + AppState.studentId + '_' + ex.startMs);
  await submitExamPayloadToServer(payload);
}
async function submitExamPayloadToServer(payload) {
  DraftExamStore.save(payload);
  var root = document.getElementById('s16MainView');
  if (root) root.innerHTML = '<div class="royal-frame">' + buildStudyFrameHead_() + '<div class="royal-body" style="text-align:center;padding:38px 16px;background:#fff;"><div style="font-size:40px;margin-bottom:8px;">⏳</div><div style="font-size:17px;font-weight:900;color:#1e3a8a;">ĐANG CHẤM BÀI &amp; LƯU KẾT QUẢ LÊN MÁY CHỦ...</div><div style="font-size:12px;color:var(--muted);font-weight:700;margin-top:6px;">Vui lòng chờ 2–4 giây nhé!</div></div></div>';
  try {
    var res = await ApiClient.post(payload, 35000);
    if (!res || res.status !== 'ok') {
      AppState.exam = null;
      await AppUI.alert('LỖI NỘP BÀI', (res && res.message) || 'Máy chủ chưa xác nhận — Bài vẫn được lưu nháp an toàn!');
      AppState.screen = 'dashboard'; renderCurrentScreen(); return;
    }
    DraftExamStore.clear();
    if (res.assessment) { payload.correctCount = res.assessment.correct; payload.totalCount = res.assessment.total; payload.maxCombo = res.assessment.maxCombo; payload.durationSec = res.assessment.durationSec; }
    if (AppState.profile) {
      if (res.balance !== undefined) AppState.profile.gold = res.balance;
      if (res.blackbook) AppState.profile.blackbook = res.blackbook;
      if (res.inventory) AppState.profile.inventory = res.inventory;
      if (res.farmState) AppState.profile.farmState = res.farmState;
      if (res.lastRevenge) AppState.profile.lastRevenge = res.lastRevenge;
    }
    // CAP NHAT NGAY AppState.recentLogs -> KHONG BAO GIO VAO NHAM LAN 1 LAN NUA!
    if (payload.action === 'submitTest' && !res.reviewOnly) {
      AppState.recentLogs = AppState.recentLogs || [];
      var newAct = (res.attempt === 1 && payload.isOfficial) ? 'TEST_L1' : 'TEST_FARM';
      AppState.recentLogs.unshift({
        time: new Date().toLocaleString('vi-VN'), txId: payload.txId, act: newAct,
        subj: payload.subject, unit: payload.unitPart, att: res.attempt || 1,
        score: res.score || 0, c: payload.correctCount || 0, w: Math.max(0, (payload.totalCount || 0) - (payload.correctCount || 0)),
        t: payload.totalCount || 0, sec: payload.durationSec || 0, combo: payload.maxCombo || 0,
        secStatus: res.secStatus || 'OK', secLabel: res.secLabel || 'Hợp lệ', errors: (payload.errorEntries || []).join(';;'), anXa: false
      });
    }
    if (!AppState.exam) AppState.exam = { details: [], unitPart: payload.unitPart || 'Sổ Đen', subj: payload.subject || 'revenge', qs: [] };
    AppState.exam.serverRes = res; AppState.screen = 'result'; renderCurrentScreen();
    ApiClient.get('getPvpState', { studentId: AppState.studentId }).then(function (pv) { if (pv && pv.status === 'ok') AppState.pvpState = pv; }).catch(function () {});
  } catch (e) {
    AppState.exam = null;
    await AppUI.alert('MẠNG ĐANG YẾU', 'Bài làm của bạn đã được lưu nháp an toàn! Hãy đợi có mạng rồi bấm GỬI LẠI ở Sảnh Chính.', 'ĐÃ HIỂU');
    AppState.screen = 'dashboard'; renderCurrentScreen();
  }
}
function renderResultScreen(root) {
  var ex = AppState.exam || {}, r = ex.serverRes || {};
  var sc = r.score !== undefined ? r.score : (ex.qs && ex.qs.length ? Math.round((ex.correct / ex.qs.length) * 100) / 10 : 0);
  var errHtml = (ex.details && ex.details.length) ? ex.details.map(function (d, i) {
    return '<div style="padding:6px 0;border-bottom:1px dashed #fca5a5;"><b>Câu ' + (i + 1) + ' (' + escapeHtml(d.vn) + '):</b> ' + escapeHtml(d.note) + '</div>';
  }).join('') : '<div style="color:#16a34a;font-weight:900;">Hoàn hảo, không có lỗi sai nào!</div>';
  var extraBtns = r.isSpy ? '<button class="btn btn-yellow" style="width:100%;margin-bottom:8px;" data-act="promoteFromSpy">🚀 TIẾN VÀO THI THẬT TÍNH VÀNG</button>'
    : '<button class="btn btn-blue" style="width:100%;margin-bottom:8px;" data-act="copyZaloRes">📋 COPY BÁO CÁO GỬI ZALO PHỤ HUYNH</button>';
  root.innerHTML = buildImpersonateBarHtml() + '<div class="royal-frame">' + buildStudyFrameHead_() +
    '<div class="royal-body" style="background:#FFF8E6;">' +
      '<div class="neo-card" style="text-align:center;background:#fff;">' +
        (typeof s16ArtImg === 'function' ? s16ArtImg(r.isSpy ? 'it_itm1' : (sc >= 9 ? 'res_gold' : (sc >= 7 ? 'res_silver' : 'res_retry')), 'res-hero-img', 'Kết Quả', '🏆') : '') + '<h2 style="margin:0 0 6px 0;">' + (r.isSpy ? 'KẾT QUẢ SOI NHÁP GƯƠNG TIỀN TRI' : 'KẾT QUẢ KHẢO HẠCH') + '</h2>' +
        '<div style="font-size:48px;font-weight:900;color:' + (sc >= 8 ? '#16a34a' : (sc >= 5 ? '#d97706' : '#dc2626')) + ';">' + sc + '/10</div>' +
        '<div style="font-size:16px;font-weight:900;color:#b45309;margin:6px 0;">BIẾN ĐỘNG VÍ (MÁY CHỦ): ' + (r.goldDelta >= 0 ? '+' : '') + fmtGold(r.goldDelta || 0) + ' VÀNG</div>' +
        (r.secStatus && r.secStatus !== 'OK' ? '<div class="pill" style="background:#fee2e2;color:#b91c1c;">TRẠNG THÁI AN NINH: ' + escapeHtml(r.secLabel || r.secStatus) + '</div> ' : '') +
        (r.reviewOnly ? '<div class="pill" style="background:#ccfbf1;color:#0f766e;">CHẾ ĐỘ ÔN TẬP HK1 (0 VÀNG — KHÔNG PHẠT SỔ ĐEN)</div> ' : '') +
        (r.earlyBird > 0 ? '<div class="pill" style="background:#dcfce7;color:#166534;">⚡ EARLY BIRD +' + fmtGold(r.earlyBird) + 'V!</div> ' : '') +
        (r.perfectBonus > 0 ? '<div class="pill" style="background:#fef08a;color:#b91c1c;">🏆 TUYỆT ĐỐI 10/10 +' + fmtGold(r.perfectBonus) + 'V!</div> ' : '') +
        ((!r.isSpy && ex.isOfficial && sc >= getRuleNum('PVP_HOCUS_PROTECT_SCORE', 9.5) && (!r.secStatus || r.secStatus === 'OK')) ? '<div class="pill" style="background:#16a34a;color:#fef08a;">🎓 KIM THÂN HỌC BÁ 24H (0V — MIỄN NHIỄM 100% PVP!)</div> ' : '') +
        (r.comboMsg ? '<div class="neo-card" style="background:linear-gradient(90deg,#fef08a,#fed7aa);border-color:#ea580c;color:#9a3412;font-weight:900;margin:8px 0;font-size:14px;display:flex;align-items:center;justify-content:center;gap:6px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('ic_streak_fire', 'ev-mini-ic', 'Combo', '🔥') : '') + escapeHtml(r.comboMsg) + '</div>' : '') +
        (Array.isArray(r.chestAwards) && r.chestAwards.length ? '<div class="neo-card" style="background:#fef9c3;border-color:#d97706;color:#9a3412;font-weight:900;margin:8px 0;">' + escapeHtml(r.chestAwards.join(' • ')) + '</div>' : '') +
        (r.tnBonus > 0 ? '<div class="pill" style="background:#fef08a;color:#9a3412;">TRẠNG NGUYÊN +' + fmtGold(r.tnBonus) + 'V!</div> ' : '') +
        (r.elixirBonus > 0 ? '<div class="pill buff-pill-vltk" style="background:#dcfce7;color:#166534;">' + (typeof s16ArtImg === 'function' ? s16ArtImg('it_itm2', 'buff-ic-sm', 'Linh Đan', '🍵') : '🍵') + ' LINH ĐAN TẬP TRUNG +' + fmtGold(r.elixirBonus) + 'V!</div> ' : '') +
        (r.petDelta ? ('<div class="pill" style="background:' + (r.petDelta > 0 ? '#dbeafe;color:#1e40af;' : '#fee2e2;color:#b91c1c;') + '">🐾 LINH VỆ SĨ ' + (r.petDelta > 0 ? '+' : '') + fmtGold(r.petDelta) + 'V</div>') : '') +
        '<div style="text-align:left;margin-top:14px;background:#f8fafc;border:2px solid #111;border-radius:8px;padding:10px;font-size:13px;">' + errHtml + '</div>' +
      '</div>' + extraBtns +
      '<button class="btn btn-dark" style="width:100%;" data-act="goDash">🏠 VỀ SẢNH CHÍNH</button>' +
    '</div></div>';
}
function openVK(inp) { if (AppState.liteMode) return; AppState.activeVKInput = inp; var p = document.getElementById('s16VK'); if (p) p.classList.add('open'); }
function closeVK() { AppState.activeVKInput = null; var p = document.getElementById('s16VK'); if (p) p.classList.remove('open'); }
function maskHintFE(raw) {
  var w = String(raw || '').replace(/[\*~]/g, '').split('(')[0].split('/')[0].trim();
  return w.length <= 2 ? (w.charAt(0) + '_') : (w.charAt(0) + ' ' + new Array(Math.max(1, w.length - 2)).fill('_').join(' ') + ' ' + w.charAt(w.length - 1) + ' (' + w.length + ' chữ)');
}
document.addEventListener('visibilitychange', function () {
  var ex = AppState.exam;
  if (!ex || AppState.screen !== 'exam' || ex.finished || ex.isSpy || ex.isReviewOnly || AppState.studentId === 'T11') return;
  var minMs = Math.max(2500, Math.round(getRuleNum('TAB_AWAY_MIN_SEC', 4.5) * 1000));
  if (document.hidden) { if (!_awayStartMs) { _awayStartMs = Date.now(); _awayWarnedThisLeave = false; } }
  else if (_awayStartMs > 0) {
    var awayMs = Date.now() - _awayStartMs;
    if (!_awayWarnedThisLeave && awayMs >= minMs) triggerCheatStrike_(awayMs / 1000);
    _awayStartMs = 0; _awayWarnedThisLeave = false;
  }
});
function renderArenaScreen(root) {
  var step = AppState.arenaStep || 'menu';
  if (step === 'menu') {
    var bodyMenu =
      '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:3px solid #111;margin-bottom:16px;"><div style="font-size:17px;font-weight:900;color:#2563eb;">♞ SA TRƯỜNG VÕ LÂM</div><button class="btn btn-sm" style="width:34px;height:32px;padding:0;font-size:16px;background:#fff;color:#111;" data-act="goDash">×</button></div>' +
      '<div style="background:#fff;border:3.5px solid #facc15;border-radius:14px;box-shadow:6px 6px 0 #facc15;padding:18px 14px;margin-bottom:18px;text-align:center;"><div style="font-size:18px;font-weight:900;color:#9a3412;">TÀNG KINH CÁC</div><div style="font-size:12px;font-weight:700;color:#475569;margin:3px 0 14px 0;">(Lật thẻ lĩnh ngộ võ công — Mặt trước Tiếng Anh)</div><div class="grid-3">' +
        '<button class="btn" style="background:#fffbeb;color:#111;padding:14px 8px;font-size:13px;" data-act="pickArenaChoice" data-mode="learn" data-subj="wordform">WORD FORM</button>' +
        '<button class="btn" style="background:#fffbeb;color:#111;padding:14px 8px;font-size:13px;" data-act="pickArenaChoice" data-mode="learn" data-subj="vocab">VOCAB</button>' +
        '<button class="btn" style="background:#fffbeb;color:#111;padding:14px 8px;font-size:13px;" data-act="pickArenaChoice" data-mode="learn" data-subj="prep">PREP</button></div></div>' +
      (function () {
        var pvA = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
        if (pvA) return '<div style="background:#f8fafc;border:3px dashed #94a3b8;border-radius:14px;padding:16px 14px;text-align:center;opacity:0.85;"><div style="font-size:17px;font-weight:900;color:#64748b;">🔒 LÔI ĐÀI QUYẾT TỬ (SẮP KHAI MỞ)</div><div style="font-size:12.5px;font-weight:700;color:#64748b;margin:4px 0 10px 0;">Phòng thi tính điểm sẽ mở ngày Khai Trương — hiện tại hãy ôn Flashcard ở Tàng Kinh Các phía trên nhé!</div><button class="btn btn-sm btn-disabled" data-act="previewLockTip" data-feat="Lôi Đài Quyết Tử">🔒 CHỜ NGÀY KHAI TRƯƠNG</button></div>';
        return '<div style="background:#fff;border:3.5px solid #ef4444;border-radius:14px;box-shadow:6px 6px 0 #ef4444;padding:18px 14px;text-align:center;"><div style="font-size:18px;font-weight:900;color:#b91c1c;">LÔI ĐÀI QUYẾT TỬ</div><div style="font-size:12px;font-weight:700;color:#475569;margin:3px 0 14px 0;">(Huyết chiến leo Bảng vàng)</div><div class="grid-3">' +
          '<button class="btn btn-red" style="background:#ff4d6d;color:#fff;padding:14px 8px;font-size:13px;" data-act="pickArenaChoice" data-mode="test" data-subj="wordform">TEST WF</button>' +
          '<button class="btn btn-red" style="background:#ff4d6d;color:#fff;padding:14px 8px;font-size:13px;" data-act="pickArenaChoice" data-mode="test" data-subj="vocab">TEST VOCAB</button>' +
          '<button class="btn btn-red" style="background:#ff4d6d;color:#fff;padding:14px 8px;font-size:13px;" data-act="pickArenaChoice" data-mode="test" data-subj="prep">TEST PREP</button></div></div>';
      })();
    root.innerHTML = buildImpersonateBarHtml() + '<div class="royal-frame">' + buildStudyFrameHead_() + '<div class="royal-body" style="background:#fff;">' + bodyMenu + '</div></div>';
    return;
  }
  var selS = AppState.arenaSubj || 'vocab', selM = AppState.arenaMode || 'learn', semU = AppState.semesterStartUnit || 7;
  var subLabel = { vocab: 'VOCAB', wordform: 'WORD FORM', prep: 'PREP', grammar: 'NGỮ PHÁP (GRAMMAR)' }[selS] || selS.toUpperCase();
  var titleTxt = selS === 'grammar' ? 'LUẬN KIẾM NGỮ PHÁP (GRAMMAR)' : ((selM === 'learn' ? 'ÔN TẬP ' : 'THỰC CHIẾN TEST ') + subLabel);
  var unitBtns = '';
  for (var u = 1; u <= 12; u++) {
    var isOld = u < semU, isOpen = u <= AppState.maxUnit, parts = selS === 'grammar' ? [0] : [1, 2];
    parts.forEach(function (pt) {
      var lbl = pt ? ('U' + u + ' - P' + pt) : ('UNIT ' + u);
      if (isOpen) {
        var stBtn = isOld ? 'background:#fff;color:#111;' : (selM === 'test' ? 'background:#ef4444;color:#fff;' : 'background:#2563eb;color:#fff;');
        unitBtns += '<button class="btn" style="' + stBtn + 'padding:11px 6px;font-size:12.5px;" data-act="pickUnit" data-u="' + u + '" data-p="' + pt + '">' + lbl + (isOld ? '' : ' ★') + '</button>';
      } else {
        unitBtns += '<button class="btn" style="border:2px dashed #94a3b8;background:#f8fafc;color:#94a3b8;box-shadow:none;cursor:not-allowed;padding:11px 6px;font-size:12px;" disabled>🔒 ' + lbl + '</button>';
      }
    });
  }
  root.innerHTML = buildImpersonateBarHtml() + '<div class="royal-frame">' + buildStudyFrameHead_() + '<div class="royal-body" style="background:#fff;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:2.5px solid #111;margin-bottom:12px;"><div style="font-size:15px;font-weight:900;color:#111;">' + escapeHtml(titleTxt) + '</div><button class="btn btn-sm" style="width:34px;height:32px;padding:0;font-size:16px;background:#fff;color:#111;" data-act="arenaBack">×</button></div>' +
    '<div style="font-size:12px;font-weight:800;margin-bottom:12px;padding:8px 10px;border:2px dashed #2563eb;border-radius:8px;background:#eff6ff;color:#1e3a8a;">' + ((typeof isStudentPreviewMode === 'function' && isStudentPreviewMode()) ? '📚 <b>CHẾ ĐỘ KHỞI ĐỘNG:</b> Chọn Unit bên dưới để lật thẻ Flashcard, nghe phát âm 🇬🇧 UK / 🇺🇸 US và bấm ❤️ lưu từ khó vào Hộp Ký Ức!' : ('📌 <b>HK1 (U1–U' + Math.max(1, semU - 1) + ', nền trắng):</b> Ôn tập tự do <b>0 Vàng</b>, không phạt Sổ Đen • <b>HK2 (Từ Unit ' + semU + ' ★):</b> Tính Vàng &amp; Early Bird!')) + '</div>' +
    '<div class="grid-4">' + unitBtns + '</div></div></div>';
}
