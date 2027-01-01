// =========================================================================================
// ELT STUDIO 2027 V10.14.0 — SOLVER MODULE 2B: ORDERED SECTION BATCH SOLVER, CHECKPOINT & AUDITOR
// - Solves FULL workbook in EXACT top-to-bottom section order (never scrambles exercises!)
// - Injects sectionTitle + sectionContext (Word Box / Passage) into every AI batch
// - Forces FULL option-by-option analysis (A/B/C/D) & complete constructed-response breakdown
// =========================================================================================
(function() {
  'use strict';

  const CKPT_PREFIX = 'elt_v11_solver_ckpt_';
  const _baseAuditV81 = window.auditSolvedQuestionV81;
  const _baseBuildPromptV81 = window.buildSolverPhoneticsBatchPromptV81;

  function getCkptStorageKeyV11(solverKeyOpt) {
    const k = String(solverKeyOpt || solverStateV8.solverKey || '').trim();
    if (k) return CKPT_PREFIX + k;
    const g = document.getElementById('solverGradeSelect')?.value || 'L9';
    const t = (document.getElementById('solverTitleInput')?.value || 'DEFAULT').trim().replace(/[^a-zA-Z0-9À-ỹ_-]/g, '_').toUpperCase();
    return CKPT_PREFIX + g + '_' + t;
  }

  window.saveSolverLocalCheckpointV11 = function() {
    try {
      const key = getCkptStorageKeyV11();
      const payload = {
        v: '10.14.0', savedAt: Date.now(),
        solverKey: solverStateV8.solverKey || '',
        gradeCode: document.getElementById('solverGradeSelect')?.value || 'L9',
        title: (document.getElementById('solverTitleInput')?.value || '').trim(),
        exerciseType: document.getElementById('solverTypeSelect')?.value || 'mixed_auto',
        questions: solverStateV8.questions || [],
        solvedItems: Object.values(solverPhase2StateV81.solvedMap || {})
      };
      SafeStorage.set(key, JSON.stringify(payload));
      SafeStorage.set(CKPT_PREFIX + 'LAST_KEY', key);
      updateSolverResumeButtonV11();
    } catch (e) {}
  };

  window.tryRestoreSolverLocalCheckpointV11 = function(solverKeyOpt, silent) {
    try {
      const key = solverKeyOpt ? (CKPT_PREFIX + solverKeyOpt) : SafeStorage.get(CKPT_PREFIX + 'LAST_KEY', '');
      if (!key) return false;
      const raw = SafeStorage.get(key, '');
      if (!raw) return false;
      const ck = JSON.parse(raw);
      if (!ck || !Array.isArray(ck.questions) || !ck.questions.length) return false;
      const existingCnt = Object.keys(solverPhase2StateV81.solvedMap || {}).length;
      if (existingCnt >= (ck.solvedItems || []).length && solverStateV8.questions.length) return false;

      solverStateV8.solverKey = ck.solverKey || solverStateV8.solverKey;
      const oldSolvedObj = {};
      (ck.solvedItems || []).forEach(it => { if (it && it.qNum) oldSolvedObj[it.qNum] = it; });
      const rawQs = ck.questions.map(q => evaluateQuestionUnderlineFlagV8(q));
      const purged = (typeof purgeEltHandoutQuestionsV14 === 'function')
        ? purgeEltHandoutQuestionsV14(rawQs, oldSolvedObj)
        : { questions: rawQs, solvedMap: oldSolvedObj, removedCount: 0, fixedUCount: 0 };
      solverStateV8.questions = purged.questions;
      ck.solvedItems = Object.values(purged.solvedMap || {});
      const gSel = document.getElementById('solverGradeSelect');
      const tInp = document.getElementById('solverTitleInput');
      const mSel = document.getElementById('solverTypeSelect');
      if (gSel && ck.gradeCode) gSel.value = ck.gradeCode;
      if (tInp && ck.title) tInp.value = ck.title;
      if (mSel && ck.exerciseType) mSel.value = ck.exerciseType;
      if (typeof syncSolverModePillsV12 === 'function') syncSolverModePillsV12();

      renderSolverGatekeeperV8();
      hydrateSolverPhase2FromDataV81({ items: ck.solvedItems || [] });
      if (purged.removedCount > 0 || purged.fixedUCount > 0) {
        saveSolverLocalCheckpointV11();
        showToast('✂️ Đã tự cắt sạch ' + purged.removedCount + ' câu Bài giảng ELT (Trang 1 → hết PART B Q50)' + (purged.fixedUCount ? (' & tự vá ' + purged.fixedUCount + ' thẻ <u>') : '') + ' ➔ còn ' + solverStateV8.questions.length + ' câu bài tập thật!', 'success');
      } else if (!silent) showToast('♻️ Đã khôi phục Checkpoint cục bộ (' + (ck.solvedItems || []).length + '/' + solverStateV8.questions.length + ' câu)!', 'info');
      return true;
    } catch (e) { return false; }
  };

  window.updateSolverResumeButtonV11 = function() {
    const btn = document.getElementById('btnResumeSolverB3V11');
    if (!btn) return;
    const qs = (solverStateV8.questions || []).filter(q => !q.excluded);
    const solvedMap = solverPhase2StateV81.solvedMap || {};
    const missingCnt = qs.filter(q => !solvedMap[q.qNum]).length;
    const solvedCnt = qs.length - missingCnt;
    if (qs.length > 0 && solvedCnt > 0 && missingCnt > 0) {
      btn.style.display = 'inline-flex';
      btn.textContent = '▶ Giải Tiếp ' + missingCnt + ' Câu Chưa Giải (Resume)';
    } else {
      btn.style.display = 'none';
    }
  };

  function buildSectionAwarePromptV12(bQs, gradeCode) {
    const fam = bQs[0]?.type || 'phonetics';
    const secTitle = bQs[0]?.sectionTitle || '';
    const secCtx = bQs[0]?.sectionContext || '';
    const ctxBlock = (secTitle ? ('MỤC BÀI TẬP HIỆN TẠI: ' + secTitle + '\n') : '') +
      (secCtx ? ('NGỮ CẢNH / KHUNG TỪ BẮT BUỘC DÙNG: ' + secCtx + '\n') : '');

    if (fam === 'grammar_vocab') {
      const itemsText = bQs.map(q => {
        const o = q.options || {};
        return 'Câu ' + q.qNum + ' (' + (q.origLabel || '') + '): ' + (q.stem || '(Chọn đáp án đúng)') + '\n' +
          '  A. ' + (o.A || '') + '\n  B. ' + (o.B || '') + '\n  C. ' + (o.C || '') + '\n  D. ' + (o.D || '');
      }).join('\n\n');
      return 'VAI TRÒ: Chuyên gia khảo thí & giảng dạy Tiếng Anh THCS / Tuyển sinh 10 (Khối ' + gradeCode + ').\n' + ctxBlock +
        'NHIỆM VỤ: Giải chi tiết ĐẦY ĐỦ 100% tất cả ' + bQs.length + ' câu trắc nghiệm bên dưới (Ngữ pháp / Từ vựng / CLOSEST / OPPOSITE / Tìm lỗi sai / Giao tiếp / Biển báo / Câu đồng nghĩa). ' +
        'BẮT BUỘC phân tích RÕ RÀNG, ĐẦY ĐỦ cho CẢ 4 ĐÁP ÁN A, B, C, D (nghĩa tiếng Việt / từ loại / vai trò + lý do cụ thể vì sao ĐÚNG hoặc vì sao SAI cho từng đáp án!). ' +
        'TRẢ VỀ DUY NHẤT 1 MẢNG JSON HỢP LỆ (giữ đúng "qNum" như đề, KHÔNG dùng **, *, ➔, ✨ — chỉ dùng => và <=>).\n\n' +
        'CẤU TRÚC JSON:\n[{"qNum":1,"type":"grammar_vocab","topicTag":"...","answer":"C","stemWithCue":"...","coreFormula":"...","vnTranslation":"Dịch nghĩa câu hoàn chỉnh sang tiếng Việt","quickExpandNote":"Mẹo/bẫy thi ngắn <25 từ","options":{"A":{"text":"...","meaningOrRole":"nghĩa/từ loại","verdict":"Sai vì ..."},"B":{...},"C":{"text":"...","meaningOrRole":"...","verdict":"Đúng vì ..."},"D":{...}},"expansionVault":{"trapTitle":"...","relatedItems":["..."]},"termsUsed":[{"term":"...","def":"...","examples":"..."}]}]\n\n' +
        '=== ĐỀ BÀI (' + bQs.length + ' CÂU) ===\n' + itemsText;
    }

    if (fam === 'transformation') {
      const itemsText = bQs.map(q =>
        'Câu ' + q.qNum + ' (' + (q.origLabel || '') + '): ' + (q.stem || '') + (q.cue ? ('\n  Gợi ý / Yêu cầu / Từ trong ngoặc: ' + q.cue) : '')
      ).join('\n\n');
      return 'VAI TRÒ: Chuyên gia chấm thi & luyện đề Tiếng Anh THCS / Tuyển sinh 10 (Khối ' + gradeCode + ').\n' + ctxBlock +
        'NHIỆM VỤ: Giải chi tiết ĐẦY ĐỦ 100% tất cả ' + bQs.length + ' câu tự luận bên dưới (Viết lại câu / Chuyển trực tiếp–gián tiếp / Đặt câu từ gợi ý / Chia động từ / Chia Word Form / Điền từ khung / Điền chữ cái đầu / Khoanh đáp án trong ngoặc / Gạch chân /sl/ & /sn/). ' +
        'Phải có: đáp án chuẩn, đáp án tương đương (nếu có), công thức cốt lõi, phân tích từng bước chi tiết (giải thích cả vì sao loại các dạng/từ dễ nhầm), dịch nghĩa tiếng Việt, bẫy hay mất điểm và 2 ví dụ mở rộng. ' +
        'TRẢ VỀ DUY NHẤT 1 MẢNG JSON HỢP LỆ (giữ đúng "qNum" như đề, KHÔNG dùng **, *, ➔, ✨).\n\n' +
        'CẤU TRÚC JSON:\n[{"qNum":1,"type":"transformation","subType":"transformation","topicTag":"...","originalSentence":"...","bestAnswer":"...","altAnswers":[],"formulaBridge":"...","vnTranslation":"Dịch nghĩa câu hoàn chỉnh","stepByStep":["Bước 1: ...","Bước 2: ...","Bước 3: ..."],"commonTrap":"...","expansionExamples":["VD1","VD2"],"quickExpandNote":"...","termsUsed":[{"term":"...","def":"...","examples":"..."}]}]\n\n' +
        '=== ĐỀ BÀI (' + bQs.length + ' CÂU) ===\n' + itemsText;
    }

    return (ctxBlock ? (ctxBlock + '\n') : '') + _baseBuildPromptV81(bQs, gradeCode);
  }

  function normCuePrefixV11(rawCue) {
    const s = String(rawCue || '').replace(/^(?:=>|→|->|Gợi ý\s*:?|Rewrite\s*:?|Finish\s*:?)\s*/i, '').trim();
    const cleaned = s.replace(/\.{2,}|_{2,}/g, '').replace(/\([^)]*\)/g, '').trim();
    if (!cleaned || cleaned.length < 3 || cleaned.length > 60) return '';
    if (!/(?:\.{2,}|_{2,}|=>|→|->)/.test(String(rawCue || ''))) return '';
    return cleaned.toLowerCase().replace(/\s+/g, ' ');
  }

  window.auditSolvedQuestionV81 = function(rawItem, origQ) {
    const qType = (origQ && origQ.type) || rawItem.type || 'phonetics';
    const base = _baseAuditV81(rawItem, origQ);
    base.sectionTitle = origQ?.sectionTitle || rawItem.sectionTitle || base.sectionTitle || '';
    base.sectionContext = origQ?.sectionContext || rawItem.sectionContext || base.sectionContext || '';
    base.origLabel = origQ?.origLabel || rawItem.origLabel || ('Câu ' + base.qNum);
    base.vnTranslation = cleanPlainAcademicTextV81(rawItem.vnTranslation || base.vnTranslation || '');

    if (qType === 'grammar_vocab') {
      const issues = [...(base.audit?.issues || [])];
      const rawAns = String(rawItem.answer || '').trim().toUpperCase().replace(/[^A-D]/g, '').slice(0, 1);
      if (!rawAns) issues.push('AI không chốt chữ cái đáp án (A/B/C/D)!');
      else {
        const chosenRule = String(base.options?.[rawAns]?.rule || '').toLowerCase();
        if (/^(?:sai|loại|không đúng)\b/.test(chosenRule)) issues.push('Mâu thuẫn: Chốt ' + rawAns + ' nhưng giải thích ghi Sai/Loại!');
      }
      base.origStem = origQ?.stem || base.origStem || '';
      base.audit = { ok: issues.length === 0, is31: true, issues };
      return base;
    }

    if (qType === 'transformation') {
      const issues = [...(base.audit?.issues || [])];
      const cuePref = normCuePrefixV11(origQ?.cue || '');
      const ansLow = String(base.bestAnswer || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (cuePref && ansLow && !ansLow.startsWith(cuePref) && !/^["“]/.test(cuePref)) {
        issues.push('Đáp án chưa khớp gợi ý mở đầu "' + cuePref + '"!');
      }
      base.origStem = origQ?.stem || base.origStem || '';
      base.origCue = origQ?.cue || base.origCue || '';
      base.audit = { ok: issues.length === 0, is31: true, issues };
      return base;
    }
    return base;
  };

  window.applySolverOddAnswerV11 = function(qNum) {
    const item = solverPhase2StateV81.solvedMap[qNum];
    if (!item || !item.suggestedOddAnswer) return;
    item.answer = item.suggestedOddAnswer;
    const origQ = (solverStateV8.questions || []).find(q => Number(q.qNum) === Number(qNum)) || null;
    solverPhase2StateV81.solvedMap[qNum] = auditSolvedQuestionV81(item, origQ);
    rebuildSolverMasterVaultV81();
    saveSolverLocalCheckpointV11();
    renderSolverB3ResultsV81();
    showToast('⚡ Đã chốt Câu ' + qNum + ' theo đúng 3+1 ➔ ' + item.answer + '!', 'success');
  };

  window.stopSolverBatchSolveV81 = function() {
    solverPhase2StateV81.abortRequested = true;
    if (solverPhase2StateV81.abortCtrl) { try { solverPhase2StateV81.abortCtrl.abort(); } catch (e) {} }
    saveSolverLocalCheckpointV11();
    appendSolverB3LogV81('⏹ Đã ngắt ngay toàn bộ luồng API & lưu Checkpoint cục bộ!', '#f87171');
  };

  function promptFamilyOfV12(q) {
    if (q.type === 'grammar_vocab') return 'grammar_vocab';
    if (q.type === 'transformation') return 'transformation';
    return 'phonetics_stress';
  }

  function matchBatchResultsStrictV11(parsedArr, bQs) {
    const matched = {}, byNum = {};
    (parsedArr || []).forEach(it => {
      if (it && it.qNum !== undefined && it.qNum !== null) {
        const n = Number(String(it.qNum).replace(/\D+/g, ''));
        if (n > 0) byNum[n] = it;
      }
    });
    const exactNoNums = Object.keys(byNum).length === 0 && parsedArr.length === bQs.length;
    bQs.forEach((origQ, idx) => {
      if (byNum[origQ.qNum]) matched[origQ.qNum] = byNum[origQ.qNum];
      else if (exactNoNums && parsedArr[idx]) matched[origQ.qNum] = parsedArr[idx];
    });
    return matched;
  }

  window.solveQuestionSubsetV81 = async function(targetQuestions, labelPrefix) {
    if (!targetQuestions.length) return;
    parseApiKeysUI();
    if (!canUseStage5BrowserDirectV77()) throw new Error('Cần ít nhất 1 Gemini AI Studio Key đang sống trong 🔑 AI Key Hub!');
    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const batchSize = Math.max(2, Math.min(6, Number(document.getElementById('solverBatchSizeSelect')?.value || 4)));

    const batches = [];
    let curRun = [];
    const flushRun = () => {
      for (let i = 0; i < curRun.length; i += batchSize) {
        batches.push({ fam: promptFamilyOfV12(curRun[0]), qs: curRun.slice(i, i + batchSize) });
      }
      curRun = [];
    };
    targetQuestions.forEach(q => {
      if (curRun.length) {
        const prev = curRun[0];
        if (promptFamilyOfV12(prev) !== promptFamilyOfV12(q) || (prev.sectionTitle || '') !== (q.sectionTitle || '')) flushRun();
      }
      curRun.push(q);
    });
    flushRun();

    const healthyKeys = getDirectAiStudioKeysV77(0).filter(k => !isApiKeyInCooldown(k.uiIndex));
    const concurrency = Math.max(1, Math.min(batches.length, Math.min(4, healthyKeys.length || 1)));

    solverPhase2StateV81.running = true;
    solverPhase2StateV81.paused = false;
    solverPhase2StateV81.abortRequested = false;
    solverPhase2StateV81.abortCtrl = new AbortController();
    if (window.solverCtrlV13) solverCtrlV13.start('solve', labelPrefix, targetQuestions.length);
    const signal = solverPhase2StateV81.abortCtrl.signal;

    const btnRun = document.getElementById('btnRunSolverB3V81');
    const btnRes = document.getElementById('btnResumeSolverB3V11');
    const btnStop = document.getElementById('btnStopSolverB3V81');
    const stPill = document.getElementById('solverB3StatusPill');
    if (btnRun) btnRun.disabled = true;
    if (btnRes) btnRes.disabled = true;
    if (btnStop) btnStop.style.display = 'inline-flex';
    if (stPill) stPill.innerHTML = '<span style="color:#2563eb;">⚡ Đang giải ' + targetQuestions.length + ' câu theo đúng thứ tự trên→dưới (' + batches.length + ' mẻ • ' + concurrency + ' Key)...</span>';

    let nextIdx = 0, doneQ = 0, failedBatches = 0, missingQCount = 0;
    const tAll = Date.now();
    setSolverB3ProgressV81('🚀 ' + labelPrefix + ': ' + batches.length + ' mẻ (' + concurrency + ' Key)...', '0/' + targetQuestions.length + ' câu', 4);
    appendSolverB3LogV81('🚀 ' + labelPrefix + ' (V10.14.0): ' + targetQuestions.length + ' câu / ' + batches.length + ' mẻ theo đúng thứ tự trên → dưới.', '#38bdf8');

    const runOneBatch = async (bIdx) => {
      if (window.solverCtrlV13 && !(await solverCtrlV13.waitGate('solve'))) return;
      if (solverPhase2StateV81.abortRequested || signal.aborted) return;
      const bQs = batches[bIdx].qs;
      const bRange = 'Q' + bQs[0].qNum + '–Q' + bQs[bQs.length - 1].qNum;
      const prompt = buildSectionAwarePromptV12(bQs, gradeCode);
      let okBatch = false, lastErr = '';

      for (let att = 1; att <= 2 && !okBatch && !solverPhase2StateV81.abortRequested && !signal.aborted; att++) {
        try {
          appendSolverB3LogV81('⏳ Mẻ ' + (bIdx + 1) + '/' + batches.length + ' (' + bRange + ')' + (att > 1 ? ' [Đổi Key]' : '') + '...', '#fde047');
          const solverPrefModel = String(window._solverOverrideModelV102 || getSelectedTaskModel('stage5') || '').trim();
          const aiRes = await browserDirectStage5AiCallV77(prompt, {
            preferredModel: solverPrefModel, keyOffset: bIdx * 2 + (att - 1) * 3,
            maxTokens: 16384, temperature: 0.15, preferFast: false, timeoutMs: 95000,
            abortSignal: signal, jsonMode: true, jobKey: solverStateV8.solverKey || 'SOLVER_B3', stepLabel: 'SOLVER-M' + (bIdx + 1)
          });
          const parsedArr = extractSolverBatchJsonV81(aiRes.text);
          if (!parsedArr || !parsedArr.length) throw new Error('JSON rỗng');
          const matched = matchBatchResultsStrictV11(parsedArr, bQs);
          let matchedHere = 0;
          bQs.forEach(origQ => {
            if (matched[origQ.qNum]) {
              solverPhase2StateV81.solvedMap[origQ.qNum] = auditSolvedQuestionV81(matched[origQ.qNum], origQ);
              matchedHere++;
            }
          });
          if (matchedHere === 0) throw new Error('Không khớp qNum trong mẻ ' + bRange);
          missingQCount += (bQs.length - matchedHere);
          doneQ += matchedHere;
          okBatch = true;
          setSolverB3ProgressV81('⚡ Đã giải ' + doneQ + '/' + targetQuestions.length + ' câu...', doneQ + '/' + targetQuestions.length + ' câu', Math.round((doneQ / targetQuestions.length) * 95));
          if (window.solverCtrlV13) solverCtrlV13.progress(doneQ, targetQuestions.length);
          appendSolverB3LogV81('✅ Xong Mẻ ' + (bIdx + 1) + ' (' + bRange + ') • Key #' + (aiRes.usedKeyIndex + 1) + ' • ' + aiRes.usedModel, '#34d399');
          rebuildSolverMasterVaultV81();
          saveSolverLocalCheckpointV11();
          renderSolverB3ResultsV81();
        } catch (err) {
          lastErr = err.message || String(err);
          if (signal.aborted || /hủy|abort/i.test(lastErr)) break;
          appendSolverB3LogV81('⚠️ Mẻ ' + (bIdx + 1) + ' lỗi lần ' + att + ': ' + lastErr.slice(0, 95), '#fbbf24');
        }
      }
      if (!okBatch && !solverPhase2StateV81.abortRequested) {
        failedBatches++;
        appendSolverB3LogV81('❌ Mẻ ' + (bIdx + 1) + ' thất bại: ' + lastErr, '#f87171');
      }
    };

    try {
      const workers = [];
      for (let w = 0; w < concurrency; w++) {
        workers.push((async () => {
          while (nextIdx < batches.length && !solverPhase2StateV81.abortRequested && !signal.aborted) {
            await runOneBatch(nextIdx++);
          }
        })());
      }
      await Promise.all(workers);

      rebuildSolverMasterVaultV81();
      saveSolverLocalCheckpointV11();
      renderSolverB3ResultsV81();
      const totalSec = Math.max(1, Math.round((Date.now() - tAll) / 1000));
      const allSolved = getSortedSolvedItemsV81();
      const passCnt = allSolved.filter(x => x.audit?.ok).length;
      const p3 = document.getElementById('solStepPill_3');
      if (p3) { p3.className = 'focus-pill active'; p3.style.background = '#2563eb'; p3.style.color = '#fff'; }
      setSolverB3ProgressV81(
        (solverPhase2StateV81.abortRequested ? '⏹ Đã dừng (' : '🎉 Hoàn tất (') + totalSec + 's): ' + allSolved.length + '/' + (solverStateV8.questions || []).length + ' câu • ✅ ' + passCnt + ' chuẩn',
        allSolved.length + '/' + (solverStateV8.questions || []).length + ' câu',
        solverPhase2StateV81.abortRequested ? Math.round((allSolved.length / Math.max(1, solverStateV8.questions.length)) * 100) : 100
      );
      if (stPill) stPill.innerHTML = '<span style="color:#059669;">✅ ' + allSolved.length + '/' + (solverStateV8.questions || []).length + ' câu (' + totalSec + 's) • Chuẩn: <b>' + passCnt + '/' + allSolved.length + '</b></span>';
      if (document.getElementById('solverSyncDriveChk')?.checked && allSolved.length > 0 && isGasConfiguredV7()) {
        await saveSolverSolvedToDriveV81(false);
      }
      if (solverPhase2StateV81.abortRequested) showToast('⏹ Đã dừng & lưu Checkpoint! Bấm ▶ Giải Tiếp để chạy nốt.', 'warn');
      else if (failedBatches > 0 || missingQCount > 0) showToast('⚠️ Còn câu thiếu/lỗi — bấm ▶ Giải Tiếp hoặc 🤖 Chạy Lại Câu Lỗi!', 'warn');
      else showToast('🎉 Đã giải FULL ' + allSolved.length + ' câu (' + totalSec + 's)!', 'success');
    } finally {
      solverPhase2StateV81.running = false;
      solverPhase2StateV81.paused = false;
      solverPhase2StateV81.abortCtrl = null;
      if (window.solverCtrlV13) solverCtrlV13.finish(Boolean(solverPhase2StateV81.abortRequested));
      window._solverOverrideModelV102 = '';
      if (btnRun) btnRun.disabled = false;
      if (btnRes) btnRes.disabled = false;
      if (btnStop) btnStop.style.display = 'none';
      updateSolverResumeButtonV11();
    }
  };

  window.resumeSolverUnsolvedV11 = async function() {
    if (solverPhase2StateV81.running) return showToast('⏳ Đang chạy giải!', 'warn');
    const qs = (solverStateV8.questions || []).filter(q => !q.excluded);
    const unsolved = qs.filter(q => !solverPhase2StateV81.solvedMap[q.qNum]);
    if (!unsolved.length) return showToast('✅ Tất cả câu hỏi đều đã được giải!', 'success');
    try { await solveQuestionSubsetV81(unsolved, 'Giải Tiếp (Resume) ' + unsolved.length + ' Câu Thiếu'); }
    catch (e) { showToast('❌ ' + (e.message || e), 'error'); }
  };

  window.runSolverBatchSolveV81 = async function() {
    if (solverPhase2StateV81.running) return showToast('⏳ Đang chạy giải bài tập!', 'warn');
    const qs = (solverStateV8.questions || []).filter(q => !q.excluded);
    if (!qs.length) return showToast('⚠️ Không có câu hỏi nào được bật để giải!', 'warn');
    const warnU = qs.filter(q => q.needsUnderlineReview).length;
    if (warnU > 0 && !confirm('⚠️ Có ' + warnU + ' câu Phát âm chưa có thẻ <u>. Bạn vẫn muốn giải ngay?')) return;
    const solvedCnt = qs.filter(q => Boolean(solverPhase2StateV81.solvedMap[q.qNum])).length;
    let targets = qs, label = 'Giải FULL Đề (Trên → Dưới)';
    if (solvedCnt > 0 && solvedCnt < qs.length) {
      if (confirm('♻️ Đã giải ' + solvedCnt + '/' + qs.length + ' câu.\n• OK: Chỉ giải tiếp ' + (qs.length - solvedCnt) + ' câu còn thiếu.\n• Cancel: Giải lại từ đầu.')) {
        targets = qs.filter(q => !solverPhase2StateV81.solvedMap[q.qNum]);
        label = 'Giải Tiếp ' + targets.length + ' Câu Thiếu';
      }
    }
    try { await solveQuestionSubsetV81(targets, label); }
    catch (e) { showToast('❌ ' + (e.message || e), 'error'); }
  };

  setTimeout(() => {
    try {
      if (!solverStateV8.questions.length) {
        const lastK = SafeStorage.get(CKPT_PREFIX + 'LAST_KEY', '');
        if (lastK) {
          const ck = JSON.parse(SafeStorage.get(lastK, '') || 'null');
          if (ck && Array.isArray(ck.questions) && ck.questions.length && (Date.now() - Number(ck.savedAt || 0) < 7 * 86400000)) {
            tryRestoreSolverLocalCheckpointV11(null, true);
          }
        }
      }
    } catch (e) {}
  }, 900);

  window.ELT_SOLVER_ENGINE_V14_READY = true;
})();
