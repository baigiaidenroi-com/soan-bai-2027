// =========================================================================================
// ELT STUDIO 2027 V10.14.0 — SOLVER MODULE 3: ULTRA-THIN HEADER, MODE PILLS & SECTION UI
// =========================================================================================
(function() {
  'use strict';
  window.syncSolverModePillsV12 = function() {
    const curVal = document.getElementById('solverTypeSelect')?.value || 'mixed_auto';
    document.querySelectorAll('.sol-v12-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === curVal));
  };
  window.pickSolverModePillV12 = function(val) {
    const sel = document.getElementById('solverTypeSelect');
    if (sel) sel.value = val;
    syncSolverModePillsV12();
    onSolverExerciseTypeChangedV83();
  };
  function mountSolverModePillsV12() {
    const sel = document.getElementById('solverTypeSelect');
    if (!sel) return;
    if (![...sel.options].some(o => o.value === 'mixed_auto')) {
      const opt = document.createElement('option');
      opt.value = 'mixed_auto';
      opt.textContent = '🧩 Đề Tổng Hợp FULL (Tự Phân Loại Trên→Dưới • V10.12 PRO)';
      sel.prepend(opt);
    }
    sel.value = 'mixed_auto';
    const histBar = document.getElementById('solverHistoryBar');
    if (histBar && !document.getElementById('solverV12ModeStrip')) {
      const strip = document.createElement('div');
      strip.id = 'solverV12ModeStrip';
      strip.className = 'sol-v12-mode-strip';
      strip.innerHTML =
        '<button type="button" class="sol-v12-mode-btn active" data-mode="mixed_auto" onclick="pickSolverModePillV12(\'mixed_auto\')">🧩 Đề Tổng Hợp FULL (Trên→Dưới • Khuyên Dùng)</button>' +
        '<button type="button" class="sol-v12-mode-btn" data-mode="phonetics_stress" onclick="pickSolverModePillV12(\'phonetics_stress\')">🔊 Chỉ Phát âm &amp; Trọng âm</button>' +
        '<button type="button" class="sol-v12-mode-btn" data-mode="grammar_vocab" onclick="pickSolverModePillV12(\'grammar_vocab\')">📚 Chỉ Trắc nghiệm MCQ</button>' +
        '<button type="button" class="sol-v12-mode-btn" data-mode="transformation" onclick="pickSolverModePillV12(\'transformation\')">✍️ Chỉ Tự luận / Viết lại / WF</button>';
      histBar.parentNode.insertBefore(strip, histBar);
    }
    syncSolverModePillsV12();
  }
  window.openSavedSolverJobV8 = async function(solverKey) {
    try {
      showToast('⏳ Đang mở [' + solverKey + '] từ Drive...', 'info');
      const res = await callBackend({ action: 'solverLoadJob', driveFolderUrl: getSavedDriveFolderUrl(), solverKey });
      if (res?.status !== 'success') throw new Error(res?.message || 'Lỗi mở đề');
      solverStateV8.solverKey = solverKey;
      solverStateV8.fullOcrText = res.fullOcrText || '';
      const loadedRawQs = (res.questions || []).map(q => evaluateQuestionUnderlineFlagV8(q));
      const loadedSolvedMap = {};
      if (res.solvedData && Array.isArray(res.solvedData.items)) {
        res.solvedData.items.forEach(it => { if (it && it.qNum) loadedSolvedMap[it.qNum] = it; });
      }
      const purgedDrv = (typeof purgeEltHandoutQuestionsV14 === 'function')
        ? purgeEltHandoutQuestionsV14(loadedRawQs, loadedSolvedMap)
        : { questions: loadedRawQs, solvedMap: loadedSolvedMap, removedCount: 0, fixedUCount: 0 };
      solverStateV8.questions = purgedDrv.questions;
      solverStateV8.solvedData = res.solvedData ? { ...res.solvedData, items: Object.values(purgedDrv.solvedMap || {}) } : null;
      solverStateV8.folderUrl = res.meta?.folderUrl || '';
      const gSel = document.getElementById('solverGradeSelect');
      const tInp = document.getElementById('solverTitleInput');
      const mSel = document.getElementById('solverTypeSelect');
      const rawTa = document.getElementById('solverRawOcrText');
      const rawCnt = document.getElementById('solverRawOcrChars');
      if (gSel && res.meta?.gradeCode) gSel.value = res.meta.gradeCode;
      if (tInp && res.meta?.title) tInp.value = res.meta.title;
      if (mSel) {
        const typesSet = new Set(solverStateV8.questions.map(q => q.type));
        const inferred = (typesSet.size > 1 && !(typesSet.size === 2 && typesSet.has('phonetics') && typesSet.has('stress')))
          ? 'mixed_auto' : (res.meta?.exerciseType || 'mixed_auto');
        if ([...mSel.options].some(o => o.value === inferred)) mSel.value = inferred;
        syncSolverModePillsV12();
      }
      if (rawTa) rawTa.value = solverStateV8.fullOcrText;
      if (rawCnt) rawCnt.textContent = String(solverStateV8.fullOcrText.length);
      if (!solverStateV8.questions.length && solverStateV8.fullOcrText.length > 30) {
        solverStateV8.questions = parseSolverQuestionsV8(solverStateV8.fullOcrText, mSel?.value || 'mixed_auto');
      }
      renderSolverGatekeeperV8();
      hydrateSolverPhase2FromDataV81(solverStateV8.solvedData);
      if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
      const p2Box = document.getElementById('solverPhase2ReadyBox');
      const drvLink = document.getElementById('solverOpenDriveLink');
      if (p2Box && solverStateV8.questions.length) p2Box.style.display = 'block';
      if (drvLink && solverStateV8.folderUrl) { drvLink.href = solverStateV8.folderUrl; drvLink.style.display = 'inline-flex'; }
      const sCnt = Array.isArray(solverStateV8.solvedData?.items) ? solverStateV8.solvedData.items.length : 0;
      showToast('✅ Đã mở [' + solverKey + '] (' + solverStateV8.questions.length + ' câu • đã giải ' + sCnt + ')!', 'success');
    } catch (e) { showToast('❌ ' + (e.message || e), 'error'); }
  };
  window.onSolverExerciseTypeChangedV83 = function() {
    const mode = document.getElementById('solverTypeSelect')?.value || 'mixed_auto';
    syncSolverModePillsV12();
    const pdfChk = document.getElementById('solverForcePdfVisionChk');
    const stPill = document.getElementById('solverOcrStatusPill');
    if (pdfChk) pdfChk.checked = (mode === 'phonetics_stress' || mode === 'mixed_auto');
    if (stPill) {
      const lbl = mode === 'mixed_auto' ? '🧩 Đề Tổng Hợp FULL (Trên→Dưới)'
        : (mode === 'grammar_vocab' ? '📚 Ngữ pháp / Từ vựng MCQ'
        : (mode === 'transformation' ? '✍️ Tự luận / Viết lại / Word Form' : '🔊 Phát âm & Trọng âm'));
      stPill.innerHTML = '<span style="color:#065f46;">✅ Chế độ giải: <b>' + lbl + '</b></span>';
    }
    if (solverStateV8.fullOcrText && solverStateV8.fullOcrText.length > 30) {
      if (!solverStateV8.questions.length || confirm('🔄 Bóc tách lại danh sách câu hỏi từ văn bản OCR theo chế độ vừa chọn?')) {
        solverStateV8.questions = parseSolverQuestionsV8(solverStateV8.fullOcrText, mode);
        renderSolverGatekeeperV8();
      }
    }
  };
  window.deleteSolverQuestionV8 = function(idx) {
    const oldQs = solverStateV8.questions || [];
    if (idx < 0 || idx >= oldQs.length) return;
    const oldSolved = solverPhase2StateV81.solvedMap || {}, newSolved = {};
    oldQs.splice(idx, 1);
    oldQs.forEach((q, i) => {
      const prev = q.qNum; q.qNum = i + 1;
      if (oldSolved[prev]) newSolved[q.qNum] = { ...oldSolved[prev], qNum: q.qNum };
    });
    solverPhase2StateV81.solvedMap = newSolved;
    renderSolverGatekeeperV8();
    rebuildSolverMasterVaultV81();
    renderSolverB3ResultsV81();
    if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
  };
  window.addBlankSolverQuestionV8 = function() {
    const mode = document.getElementById('solverTypeSelect')?.value || 'mixed_auto';
    const qType = (mode === 'grammar_vocab' || mode === 'transformation') ? mode : 'phonetics';
    const n = solverStateV8.questions.length + 1;
    solverStateV8.questions.push(evaluateQuestionUnderlineFlagV8({
      id: 'q_add_' + n + '_' + Date.now(), qNum: n, origLabel: 'Câu ' + n, type: qType,
      sectionTitle: 'CÂU BỔ SUNG', sectionContext: '', stem: '', cue: '', options: { A: '', B: '', C: '', D: '' }
    }));
    renderSolverGatekeeperV8();
  };
  window.changeSolverQuestionTypeV11 = function(idx, nextType) {
    const q = solverStateV8.questions[idx];
    if (!q) return;
    q.type = nextType;
    evaluateQuestionUnderlineFlagV8(q);
    renderSolverGatekeeperV8();
    if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
  };
  window.renderSolverGatekeeperV8 = function() {
    const bar = document.getElementById('solverGateStatsBar');
    const box = document.getElementById('solverQuestionsListBox');
    const qs = solverStateV8.questions || [];
    if (!qs.length) {
      if (bar) bar.innerHTML = '<span style="color:#475569;">📋 Chưa có câu hỏi nào — kéo file Đề/Workbook vào B1 rồi bấm <b>⚡ 1-Click OCR &amp; Bóc Câu Hỏi</b>.</span>';
      if (box) box.innerHTML = '';
      if (typeof updateSolverResumeButtonV11 === 'function') updateSolverResumeButtonV11();
      return;
    }
    const activeQs = qs.filter(q => !q.excluded);
    const exclCnt = qs.length - activeQs.length;
    const phonCnt = activeQs.filter(q => q.type === 'phonetics').length;
    const stressCnt = activeQs.filter(q => q.type === 'stress').length;
    const mcqCnt = activeQs.filter(q => q.type === 'grammar_vocab').length;
    const trfCnt = activeQs.filter(q => q.type === 'transformation').length;
    const warnCnt = activeQs.filter(q => q.needsUnderlineReview).length;
    const secOrder = [];
    qs.forEach(q => {
      const st = q.sectionTitle || 'BÀI TẬP';
      let rec = secOrder.find(x => x.title === st);
      if (!rec) { rec = { title: st, total: 0, active: 0 }; secOrder.push(rec); }
      rec.total++; if (!q.excluded) rec.active++;
    });
    const secCount = secOrder.length;
    if (bar) {
      bar.innerHTML =
        '<span style="background:#0f172a;color:#fff;padding:2px 8px;border-radius:6px;">📋 Sẽ giải: ' + activeQs.length + '/' + qs.length + ' câu (' + secCount + ' phần)</span>' + (exclCnt ? '<button type="button" onclick="enableAllSolverSectionsV13()" style="background:#e2e8f0;color:#334155;border:1px solid #94a3b8;padding:1px 7px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">✂️ Đã ẩn ' + exclCnt + ' câu (Bấm bật lại)</button>' : '') +
        (phonCnt ? '<span style="background:#dbeafe;color:#1e40af;padding:2px 8px;border-radius:6px;">🔊 Phát âm: ' + phonCnt + '</span>' : '') +
        (stressCnt ? '<span style="background:#ede9fe;color:#5b21b6;padding:2px 8px;border-radius:6px;">🎯 Trọng âm: ' + stressCnt + '</span>' : '') +
        (mcqCnt ? '<span style="background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:6px;">📚 MCQ: ' + mcqCnt + '</span>' : '') +
        (trfCnt ? '<span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:6px;">✍️ Tự luận/WF: ' + trfCnt + '</span>' : '') +
        (warnCnt ? '<span style="background:#fef3c7;color:#b45309;border:1px solid #f59e0b;padding:2px 8px;border-radius:6px;">⚠️ Thiếu &lt;u&gt;: ' + warnCnt + '</span>'
                 : '<span style="background:#059669;color:#fff;padding:2px 8px;border-radius:6px;">🎉 ĐỦ CHUẨN — SẴN SÀNG GIẢI FULL!</span>');
    }
    if (!box) return;
    const visible = qs.map((q, idx) => ({ q, idx })).filter(x => !solverStateV8.warnOnlyFilter || x.q.needsUnderlineReview);
    if (!visible.length) {
      box.innerHTML = '<div style="padding:14px;text-align:center;color:#059669;font-weight:800;">✅ Không còn câu nào thiếu gạch chân!</div>';
      return;
    }
    const secChecklistHtml = (secOrder.length > 1)
      ? ('<details style="margin-bottom:8px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 9px;background:#f8fafc;"><summary style="cursor:pointer;font-size:11.5px;font-weight:800;color:#334155;">📂 Mục lục ' + secOrder.length + ' phần bài tập (đã tự cắt sạch Phần Bài Giảng ELT — bấm để xem hoặc bật/tắt thêm)</summary><div class="sol-v13-sec-checklist" style="margin-top:6px;margin-bottom:2px;border:none;padding:0;">' +
          secOrder.map(s => {
            const isOn = s.active > 0;
            const safeJs = s.title.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return '<button type="button" class="sol-v13-sec-chip ' + (isOn ? '' : 'off') + '" onclick="toggleSolverSectionIncludeV13(\'' + safeJs + '\')" title="Bấm để bật/tắt phần này">' + (isOn ? '✅ ' : '⬜ ') + solverEscHtmlV8(s.title.slice(0, 38)) + ' (' + s.total + 'c)</button>';
          }).join('') + '</div></details>') : '';
    let lastSec = '';
    box.innerHTML = secChecklistHtml + visible.map(({ q, idx }) => {
      let secHtml = '';
      const curSec = q.sectionTitle || '';
      if (curSec && curSec !== lastSec) {
        lastSec = curSec;
        const safeJs = curSec.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        const isExcl = Boolean(q.excluded);
        secHtml = '<div class="sol-v12-sec-banner ' + (isExcl ? 'is-excluded' : '') + '"><span>📂 ' + solverEscHtmlV8(curSec) + '</span>' +
          '<span style="display:inline-flex;gap:5px;">' +
            '<button type="button" onclick="startSolveFromSectionV13(\'' + safeJs + '\')" style="padding:1px 7px;border-radius:5px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:10.5px;font-weight:800;cursor:pointer;" title="Ẩn toàn bộ phần phía trên, chỉ giải từ phần này trở đi">🎯 Giải từ phần này</button>' +
            '<button type="button" onclick="toggleSolverSectionIncludeV13(\'' + safeJs + '\')" style="padding:1px 7px;border-radius:5px;border:1px solid #fbbf24;background:' + (isExcl ? '#059669' : '#475569') + ';color:#fff;font-size:10.5px;font-weight:800;cursor:pointer;">' + (isExcl ? '✅ Bật lại' : '✂️ Bỏ phần này') + '</button>' +
          '</span></div>' +
          (q.sectionContext ? ('<div class="sol-v12-sec-ctx">' + solverEscHtmlV8(q.sectionContext) + '</div>') : '');
      }
      const typeSel =
        '<select onchange="changeSolverQuestionTypeV11(' + idx + ',this.value)" style="padding:2px 6px;border-radius:6px;border:1px solid #cbd5e1;font-size:11px;font-weight:800;background:#f8fafc;">' +
          '<option value="phonetics"' + (q.type === 'phonetics' ? ' selected' : '') + '>🔊 Phát âm</option>' +
          '<option value="stress"' + (q.type === 'stress' ? ' selected' : '') + '>🎯 Trọng âm</option>' +
          '<option value="grammar_vocab"' + (q.type === 'grammar_vocab' ? ' selected' : '') + '>📚 MCQ Ngữ pháp/TV</option>' +
          '<option value="transformation"' + (q.type === 'transformation' ? ' selected' : '') + '>✍️ Tự luận / Viết lại / WF</option>' +
        '</select>';
      const head =
        '<div class="row-between" style="gap:8px;flex-wrap:wrap;"><div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">' +
          '<strong style="font-size:13px;color:#0f172a;">#' + q.qNum + ' <small style="color:#64748b;">(' + solverEscHtmlV8(q.origLabel || '') + ')</small></strong>' + typeSel +
          (q.needsUnderlineReview ? '<span style="font-size:11px;font-weight:800;color:#b45309;">⚠️ Thiếu &lt;u&gt;</span>' : '') +
        '</div><button type="button" onclick="deleteSolverQuestionV8(' + idx + ')" style="border:none;background:none;color:#dc2626;cursor:pointer;font-size:12px;font-weight:800;">🗑️ Xóa</button></div>';
      if (q.type === 'transformation') {
        return secHtml + '<div class="solver-q-card ' + (q.excluded ? 'is-excluded' : '') + '" id="solQCard_' + idx + '">' + head +
          '<input type="text" class="sol-stem-inp" value="' + solverEscHtmlV8(q.stem || '') + '" oninput="onSolverStemOrCueEditV83(' + idx + ',\'stem\',this.value)" placeholder="Đề bài gốc...">' +
          '<input type="text" class="sol-stem-inp" style="border-color:#cbd5e1;background:#f8fafc;" value="' + solverEscHtmlV8(q.cue || '') + '" oninput="onSolverStemOrCueEditV83(' + idx + ',\'cue\',this.value)" placeholder="Gợi ý mở đầu / Từ trong ngoặc...">' +
        '</div>';
      }
      const o = q.options || {}, isPhon = q.type === 'phonetics';
      const stemBox = (q.type === 'grammar_vocab')
        ? ('<input type="text" class="sol-stem-inp" value="' + solverEscHtmlV8(q.stem || '') + '" oninput="onSolverStemOrCueEditV83(' + idx + ',\'stem\',this.value)" placeholder="Nội dung câu hỏi...">')
        : ('<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + ['A', 'B', 'C', 'D'].map(k => '<span class="solver-q-preview-chip" id="solOptPv_' + idx + '_' + k + '">' + k + '. ' + renderOptionUnderlineHtmlV8(o[k] || '') + '</span>').join(' ') + '</div>');
      const inputsHtml = ['A', 'B', 'C', 'D'].map(k => {
        const missU = isPhon && !optionHasUnderlineV8(o[k] || '');
        return '<div class="solver-opt-cell ' + (missU ? 'missing-u' : '') + '" id="solOptCell_' + idx + '_' + k + '"><div class="row-between"><strong style="font-size:11.5px;color:' + (missU ? '#b45309' : '#334155') + ';">' + k + (missU ? ' ⚠️' : '') + '</strong>' +
          (isPhon ? ('<button type="button" onmousedown="event.preventDefault()" onclick="wrapSelectedOptionUnderlineV8(' + idx + ',\'' + k + '\')" title="Alt+U" style="padding:1px 6px;font-size:10.5px;font-weight:900;border-radius:4px;border:1px solid #d97706;background:#fef3c7;color:#92400e;cursor:pointer;"><u>U</u></button>') : '') +
          '</div><input type="text" class="solver-opt-inp" id="solOptInp_' + idx + '_' + k + '" value="' + solverEscHtmlV8(o[k] || '') + '" oninput="onSolverOptionInputV8(' + idx + ',\'' + k + '\',this.value)" onkeydown="handleSolverOptKeydownV8(event,' + idx + ',\'' + k + '\')"></div>';
      }).join('');
      return secHtml + '<div class="solver-q-card ' + (q.needsUnderlineReview ? 'warn-u ' : '') + (q.excluded ? 'is-excluded' : '') + '" id="solQCard_' + idx + '">' + head + stemBox + '<div class="solver-opt-grid">' + inputsHtml + '</div></div>';
    }).join('');
    if (typeof updateSolverResumeButtonV11 === 'function') updateSolverResumeButtonV11();
  };
  window.editSolverAnswerQuickV81 = function(qNum) {
    const item = solverPhase2StateV81.solvedMap[qNum];
    if (!item) return;
    if (item.type === 'transformation') {
      const nextBest = window.prompt('Sửa Đáp án chuẩn cho Câu ' + qNum + ':', item.bestAnswer || item.answer || '');
      if (nextBest === null || !nextBest.trim()) return;
      item.bestAnswer = cleanPlainAcademicTextV81(nextBest); item.answer = item.bestAnswer;
    } else {
      const newAns = window.prompt('Nhập chữ cái đáp án đúng cho Câu ' + qNum + ' (A/B/C/D):', item.answer || 'A');
      if (!newAns) return;
      const cleanA = newAns.trim().toUpperCase().replace(/[^A-D]/g, '').slice(0, 1);
      if (!cleanA) return showToast('⚠️ Chỉ nhập A, B, C hoặc D!', 'warn');
      item.answer = cleanA;
    }
    const origQ = (solverStateV8.questions || []).find(q => Number(q.qNum) === Number(qNum)) || null;
    solverPhase2StateV81.solvedMap[qNum] = auditSolvedQuestionV81(item, origQ);
    rebuildSolverMasterVaultV81();
    if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
    renderSolverB3ResultsV81();
  };
  window.renderSolverB3ResultsV81 = function() {
    const items = getSortedSolvedItemsV81();
    const auditBar = document.getElementById('solverB3AuditBar');
    const auditStats = document.getElementById('solverB3AuditStats');
    const strip = document.getElementById('solverB3QuickKeyStrip');
    const listBox = document.getElementById('solverB3SolvedListBox');
    const vaultBox = document.getElementById('solverMasterVaultBox');
    const btnFail = document.getElementById('btnResolveFailedSolverV81');
    const btnSave = document.getElementById('btnSaveSolvedDriveV81');
    if (typeof updateSolverResumeButtonV11 === 'function') updateSolverResumeButtonV11();
    if (!items.length) {
      if (auditBar) auditBar.style.display = 'none';
      if (strip) strip.style.display = 'none';
      if (listBox) listBox.innerHTML = '';
      if (vaultBox) vaultBox.style.display = 'none';
      if (btnFail) btnFail.style.display = 'none';
      if (btnSave) btnSave.style.display = 'none';
      if (typeof refreshSolverA4PreviewV82 === 'function') refreshSolverA4PreviewV82(false);
      return;
    }
    const passCnt = items.filter(x => x.audit?.ok).length;
    const failCnt = items.length - passCnt;
    const excCnt = solverPhase2StateV81.masterExceptions.length;
    const glsCnt = solverPhase2StateV81.masterGlossary.length;
    if (auditBar) auditBar.style.display = 'flex';
    if (btnSave) btnSave.style.display = 'inline-flex';
    if (btnFail) btnFail.style.display = failCnt > 0 ? 'inline-flex' : 'none';
    if (auditStats) {
      auditStats.innerHTML =
        '<span style="background:#0f172a;color:#fff;padding:2px 8px;border-radius:6px;">✅ Đã giải: ' + items.length + '/' + Math.max(items.length, (solverStateV8.questions || []).length) + '</span>' +
        '<span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:6px;">🎯 Chuẩn: ' + passCnt + '/' + items.length + '</span>' +
        (failCnt ? '<span style="background:#fee2e2;color:#991b1b;border:1px solid #dc2626;padding:2px 8px;border-radius:6px;">⚠️ Lỗi: ' + failCnt + '</span>' : '') +
        '<span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:6px;">💡 Ngoại lệ: ' + excCnt + '</span>' +
        '<span style="background:#ede9fe;color:#5b21b6;padding:2px 8px;border-radius:6px;">📖 Công thức: ' + glsCnt + '</span>';
    }
    if (strip) {
      strip.style.display = 'flex';
      strip.innerHTML = '<strong style="font-size:12px;color:#0f172a;margin-right:4px;">⚡ NHẢY NHANH:</strong>' + items.map(it =>
        '<button type="button" class="sol-quick-pill ' + (it.audit?.ok ? '' : 'bad') + '" onclick="document.getElementById(\'solB3Card_' + it.qNum + '\')?.scrollIntoView({behavior:\'smooth\',block:\'center\'})">' +
          it.qNum + '. <span style="color:' + (it.audit?.ok ? '#1d4ed8' : '#dc2626') + ';">' + solverEscHtmlV8(String(it.answer || '?').slice(0, 16)) + '</span></button>'
      ).join('');
    }
    const visible = solverPhase2StateV81.auditFailOnly ? items.filter(x => !x.audit?.ok) : items;
    if (listBox) {
      let lastSec = '';
      listBox.innerHTML = visible.map(it => {
        let secHtml = '';
        const curSec = it.sectionTitle || '';
        if (curSec && curSec !== lastSec) {
          lastSec = curSec;
          secHtml = '<div class="sol-v12-sec-banner"><span>📂 ' + solverEscHtmlV8(curSec) + '</span></div>' +
            (it.sectionContext ? '<div class="sol-v12-sec-ctx">' + solverEscHtmlV8(it.sectionContext) + '</div>' : '');
        }
        const ok = Boolean(it.audit?.ok);
        let bodyInner = '';
        if (it.type === 'transformation') {
          const stepsHtml = (it.stepByStep || []).map(s => '<li>' + solverEscHtmlV8(s) + '</li>').join('');
          const expsHtml = (it.expansionExamples || []).map(e => '<li>' + solverEscHtmlV8(e) + '</li>').join('');
          bodyInner = '<div style="padding:10px 12px;font-size:12.5px;line-height:1.5;">' +
            '<div><b>📌 Đề gốc:</b> ' + solverEscHtmlV8(it.originalSentence || it.origStem || '') + '</div>' +
            '<div style="margin-top:5px;padding:6px 10px;background:#ecfdf5;border-left:4px solid #059669;border-radius:6px;"><b style="color:#065f46;">★ ĐÁP ÁN CHUẨN:</b> <b>' + solverEscHtmlV8(it.bestAnswer || it.answer || '') + '</b>' +
            ((it.altAnswers?.length) ? '<div style="font-size:11.5px;color:#047857;margin-top:2px;">• Tương đương: ' + solverEscHtmlV8(it.altAnswers.join(' | ')) + '</div>' : '') + '</div>' +
            (it.vnTranslation ? '<div style="margin-top:4px;color:#1e3a8a;"><b>🇻🇳 Dịch nghĩa:</b> ' + solverEscHtmlV8(it.vnTranslation) + '</div>' : '') +
            '<div style="margin-top:4px;"><b>📐 Công thức:</b> <span style="font-weight:800;color:#1e3a8a;">' + solverEscHtmlV8(it.formulaBridge || '') + '</span></div>' +
            (stepsHtml ? '<div style="margin-top:4px;"><b>🧭 Phân tích từng bước:</b><ul style="margin:3px 0 0 18px;padding:0;">' + stepsHtml + '</ul></div>' : '') +
            (it.commonTrap ? '<div style="margin-top:5px;padding:4px 8px;background:#fff7ed;border-left:3px solid #ea580c;border-radius:5px;"><b>⚠️ Bẫy hay sai:</b> ' + solverEscHtmlV8(it.commonTrap) + '</div>' : '') +
            (expsHtml ? '<div style="margin-top:5px;"><b>🚀 Mở rộng:</b><ul style="margin:3px 0 0 18px;padding:0;">' + expsHtml + '</ul></div>' : '') + '</div>';
        } else if (it.type === 'grammar_vocab') {
          const rows = ['A', 'B', 'C', 'D'].map(k => {
            const o = it.options?.[k] || {}, isAns = (k === it.answer);
            const hasExp = Boolean(o.exceptionRule && o.exceptionWords?.length);
            return '<tr class="' + (isAns ? 'is-ans-row' : '') + '"><td class="sol-col-left">' + (isAns ? '<div class="sol-ans-tag">★ ĐÁP ÁN</div>' : '') +
              '<div style="font-weight:900;font-size:13px;">' + k + '. ' + solverEscHtmlV8(o.displayWord || '') + '</div>' +
              (o.ipa ? '<div style="font-size:11.5px;color:#334155;">' + solverEscHtmlV8(o.ipa) + '</div>' : '') +
              '<div style="margin-top:3px;display:inline-block;padding:1px 6px;border-radius:4px;background:' + (isAns ? '#059669' : '#e2e8f0') + ';color:' + (isAns ? '#fff' : '#334155') + ';font-size:11px;font-weight:800;">' + (isAns ? 'ĐÚNG' : 'Loại') + '</div></td>' +
              '<td><div><b>• Phân tích:</b> ' + solverEscHtmlV8(o.rule || '') + '</div>' +
              ((o.examples5?.length) ? '<div style="margin-top:3px;color:#1e3a8a;"><b>• ' + solverEscHtmlV8(o.examples5[0]) + '</b></div>' : '') +
              (hasExp ? '<div style="margin-top:4px;padding:4px 7px;border-radius:6px;background:#fff7ed;border-left:3px solid #ea580c;"><b>• 🚀 Mở rộng (' + solverEscHtmlV8(o.exceptionRule) + '):</b> ' + solverEscHtmlV8(o.exceptionWords.join(' • ')) + '</div>' : '') + '</td></tr>';
          }).join('');
          bodyInner = (it.stemWithCue ? '<div style="padding:7px 10px;background:#f8fafc;border-bottom:1px solid #cbd5e1;font-size:12.5px;"><b>📌 Đề bài:</b> ' + solverEscHtmlV8(it.stemWithCue) + '</div>' : '') + '<table class="sol-b3-table"><tbody>' + rows + '</tbody></table>';
        } else {
          const rows = ['A', 'B', 'C', 'D'].map(k => {
            const o = it.options?.[k] || {}, isAns = (k === it.answer);
            const hasExc = Boolean(o.exceptionRule && !/^không có/i.test(o.exceptionRule));
            const hasBrAm = Boolean(o.breVsAme && !/^không có sự khác biệt/i.test(o.breVsAme));
            return '<tr class="' + (isAns ? 'is-ans-row' : '') + '"><td class="sol-col-left">' + (isAns ? '<div class="sol-ans-tag">★ ĐÁP ÁN</div>' : '') +
              '<div style="font-weight:900;font-size:13.5px;">' + k + '. ' + solverEscHtmlV8(o.displayWord || '') + '</div>' +
              '<div style="font-family:Arial,sans-serif;font-size:12px;color:#334155;">' + solverEscHtmlV8(o.ipa || '') + '</div>' +
              '<div style="margin-top:3px;display:inline-block;padding:1px 6px;border-radius:4px;background:' + (isAns ? '#0f172a' : '#e2e8f0') + ';color:' + (isAns ? '#fff' : '#0f172a') + ';font-size:11.5px;font-weight:800;">' + solverEscHtmlV8(o.targetSound || '?') + '</div></td>' +
              '<td><div><b>• Quy luật:</b> ' + solverEscHtmlV8(o.rule || '') + '</div>' +
              '<div style="margin-top:3px;"><b>• 5 Ví dụ:</b> <span style="font-family:Consolas,ui-monospace,monospace;font-size:12px;color:#1e3a8a;">' + solverEscHtmlV8((o.examples5 || []).join(', ')) + '</span></div>' +
              (hasExc ? '<div style="margin-top:3px;padding:4px 7px;border-radius:6px;background:#fff7ed;border-left:3px solid #ea580c;"><b>• [!] Ngoại lệ:</b> ' + solverEscHtmlV8(o.exceptionRule) + ((o.exceptionWords?.length) ? ' => <b>' + solverEscHtmlV8(o.exceptionWords.join(', ')) + '</b>' : '') + '</div>' : '') +
              (hasBrAm ? '<div style="margin-top:2px;font-size:11.5px;color:#475569;"><b>• BrE vs AmE:</b> ' + solverEscHtmlV8(o.breVsAme) + '</div>' : '') + '</td></tr>';
          }).join('');
          bodyInner = '<table class="sol-b3-table"><tbody>' + rows + '</tbody></table>';
        }
        const oddFixBtn = (it.audit?.is31 && it.suggestedOddAnswer && it.suggestedOddAnswer !== it.answer)
          ? ('<button type="button" class="btn btn-success btn-sm" onclick="applySolverOddAnswerV11(' + it.qNum + ')" style="padding:2px 8px;font-size:11px;">⚡ Chốt ' + it.suggestedOddAnswer + ' (3+1)</button>') : '';
        return secHtml + '<div class="sol-b3-card ' + (ok ? '' : 'audit-fail') + '" id="solB3Card_' + it.qNum + '">' +
          '<div class="sol-b3-head" onclick="toggleSingleSolverCardV81(' + it.qNum + ')">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<strong style="font-size:13px;">#' + it.qNum + ' (' + solverEscHtmlV8(it.origLabel || '') + ') — KEY: <span style="background:#facc15;color:#0f172a;padding:1px 7px;border-radius:4px;">' + solverEscHtmlV8(String(it.answer || '?').slice(0, 36)) + '</span></strong>' +
              '<span style="font-size:11.5px;color:#cbd5e1;">' + solverEscHtmlV8(it.groupSummary || '') + '</span>' +
              (ok ? '<span style="background:#059669;color:#fff;padding:1px 6px;border-radius:4px;font-size:10.5px;font-weight:800;">✅ Chuẩn</span>'
                  : '<span style="background:#fef08a;color:#991b1b;padding:1px 6px;border-radius:4px;font-size:10.5px;font-weight:900;">⚠️ ' + solverEscHtmlV8((it.audit?.issues || []).join(' • ')) + '</span>') +
            '</div><div style="display:flex;gap:5px;flex-wrap:wrap;" onclick="event.stopPropagation()">' +
              oddFixBtn + '<button type="button" class="btn btn-warn btn-sm" onclick="resolveSingleSolverQuestionV81(' + it.qNum + ')" style="padding:2px 8px;font-size:11px;">↻ Giải Lại</button>' +
              '<button type="button" class="btn btn-dark btn-sm" onclick="editSolverAnswerQuickV81(' + it.qNum + ')" style="padding:2px 8px;font-size:11px;">✏️ Đổi ĐA</button>' +
              '<button type="button" class="btn btn-dark btn-sm" onclick="editSolverExpandNoteV81(' + it.qNum + ')" style="padding:2px 8px;font-size:11px;">💡 Sửa Mở Rộng</button></div></div>' +
          '<div class="sol-b3-body-wrap" id="solB3Body_' + it.qNum + '" style="display:' + (solverPhase2StateV81.allExpanded ? 'block' : 'none') + ';">' + bodyInner +
            (it.quickExpandNote ? '<div class="sol-expand-foot"><b>💡 MỞ RỘNG GIẢNG NHANH:</b> ' + solverEscHtmlV8(it.quickExpandNote) + '</div>' : '') +
          '</div></div>';
      }).join('');
    }
    if (vaultBox) {
      vaultBox.style.display = 'block';
      const excRows = solverPhase2StateV81.masterExceptions.length
        ? solverPhase2StateV81.masterExceptions.map((ex, i) => '<tr><td style="width:42px;text-align:center;font-weight:800;">' + (i + 1) + '</td><td style="width:38%;">' + solverEscHtmlV8(ex.rule) + ' <small>(' + solverEscHtmlV8(ex.refs) + ')</small></td><td style="font-weight:700;">' + solverEscHtmlV8(ex.words.join(', ')) + '</td></tr>').join('')
        : '<tr><td colspan="3" style="color:#64748b;text-align:center;">(Không có ngoại lệ đặc biệt)</td></tr>';
      const glsRows = solverPhase2StateV81.masterGlossary.length
        ? solverPhase2StateV81.masterGlossary.map(g => '<tr><td style="width:24%;font-weight:800;">' + solverEscHtmlV8(g.term) + '</td><td>' + solverEscHtmlV8(g.def) + '</td><td style="width:26%;">' + solverEscHtmlV8(g.examples) + '</td></tr>').join('')
        : '<tr><td colspan="3" style="color:#64748b;text-align:center;">(Đã giải nghĩa trực tiếp trong từng câu)</td></tr>';
      vaultBox.innerHTML =
        '<strong style="font-size:13.5px;color:#0f172a;">📚 TẦNG 3 — KHO TỔNG HỢP TOÀN ĐỀ (NGOẠI LỆ &amp; CÔNG THỨC)</strong>' +
        '<div style="font-size:12px;font-weight:800;color:#9a3412;margin-top:6px;">1. BẢNG VÀNG NGOẠI LỆ &amp; BẪY THI (' + excCnt + ')</div><table class="sol-vault-tbl"><thead><tr><th>#</th><th>Quy tắc / Bẫy</th><th>Họ từ / Mở rộng</th></tr></thead><tbody>' + excRows + '</tbody></table>' +
        '<div style="font-size:12px;font-weight:800;color:#1e3a8a;margin-top:10px;">2. TỪ ĐIỂN THUẬT NGỮ &amp; CÔNG THỨC (' + glsCnt + ')</div><table class="sol-vault-tbl"><thead><tr><th>Thuật ngữ / Công thức</th><th>Định nghĩa</th><th>Ví dụ</th></tr></thead><tbody>' + glsRows + '</tbody></table>';
    }
    if (typeof refreshSolverA4PreviewV82 === 'function') refreshSolverA4PreviewV82(false);
  };
  mountSolverModePillsV12();
  window.ELT_SOLVER_UI_V14_READY = true;
})();
