// =========================================================================================
// ELT STUDIO 2027 V10.11.0 — SOLVER MODULE 2: ENGINE, CHECKPOINT, ABORT & STRICT AUDITOR
// Fixes: S3-01 (No shift overwrite), S3-02 (Per-batch localStorage checkpoint + Resume),
//        S3-03 (True AbortController), S3-06 (Group batches by type),
//        S3-09 (2-tier semantic auditor + cue prefix check + 1-click 3+1 apply), S3-10 (JSON mode)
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
        v: '10.11.0',
        savedAt: Date.now(),
        solverKey: solverStateV8.solverKey || '',
        gradeCode: document.getElementById('solverGradeSelect')?.value || 'L9',
        title: (document.getElementById('solverTitleInput')?.value || '').trim(),
        exerciseType: document.getElementById('solverTypeSelect')?.value || 'phonetics_stress',
        questions: solverStateV8.questions || [],
        solvedItems: Object.values(solverPhase2StateV81.solvedMap || {})
      };
      SafeStorage.set(key, JSON.stringify(payload));
      SafeStorage.set(CKPT_PREFIX + 'LAST_KEY', key);
      updateSolverResumeButtonV11();
    } catch (e) {}
  };

  window.clearSolverLocalCheckpointV11 = function(solverKeyOpt) {
    try { SafeStorage.remove(getCkptStorageKeyV11(solverKeyOpt)); } catch (e) {}
  };

  window.tryRestoreSolverLocalCheckpointV11 = function(solverKeyOpt, silent) {
    try {
      const key = solverKeyOpt ? (CKPT_PREFIX + solverKeyOpt) : SafeStorage.get(CKPT_PREFIX + 'LAST_KEY', '');
      if (!key) return false;
      const raw = SafeStorage.get(key, '');
      if (!raw) return false;
      const ck = JSON.parse(raw);
      if (!ck || !Array.isArray(ck.questions) || !ck.questions.length) return false;
      if (solverKeyOpt && ck.solverKey && ck.solverKey !== solverKeyOpt) return false;
      const existingCnt = Object.keys(solverPhase2StateV81.solvedMap || {}).length;
      if (existingCnt >= (ck.solvedItems || []).length && solverStateV8.questions.length) return false;

      solverStateV8.solverKey = ck.solverKey || solverStateV8.solverKey;
      solverStateV8.questions = ck.questions.map(q => evaluateQuestionUnderlineFlagV8(q));
      const gSel = document.getElementById('solverGradeSelect');
      const tInp = document.getElementById('solverTitleInput');
      const mSel = document.getElementById('solverTypeSelect');
      if (gSel && ck.gradeCode) gSel.value = ck.gradeCode;
      if (tInp && ck.title) tInp.value = ck.title;
      if (mSel && ck.exerciseType) mSel.value = ck.exerciseType;

      renderSolverGatekeeperV8();
      hydrateSolverPhase2FromDataV81({ items: ck.solvedItems || [] });
      if (!silent) {
        showToast('♻️ Đã khôi phục Checkpoint cục bộ (' + (ck.solvedItems || []).length + '/' + ck.questions.length + ' câu đã giải)!', 'info');
      }
      return true;
    } catch (e) { return false; }
  };

  window.updateSolverResumeButtonV11 = function() {
    const btn = document.getElementById('btnResumeSolverB3V11');
    if (!btn) return;
    const qs = solverStateV8.questions || [];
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

    if (qType === 'grammar_vocab') {
      const issues = [...(base.audit?.issues || [])];
      const rawAns = String(rawItem.answer || '').trim().toUpperCase().replace(/[^A-D]/g, '').slice(0, 1);
      if (!rawAns) {
        issues.push('AI không chốt chữ cái đáp án (A/B/C/D)!');
      } else {
        const chosenRule = String(base.options?.[rawAns]?.rule || '').toLowerCase();
        if (/^(?:sai|loại|không đúng)\b/.test(chosenRule)) {
          issues.push('Mâu thuẫn: Chốt đáp án ' + rawAns + ' nhưng phần giải thích lại ghi Sai/Loại!');
        }
        const otherCorrect = ['A', 'B', 'C', 'D'].filter(k => k !== rawAns && /^(?:đúng\b|chính xác\b)/.test(String(base.options?.[k]?.rule || '').toLowerCase()));
        if (otherCorrect.length) {
          issues.push('Mâu thuẫn: Phương án ' + otherCorrect.join(',') + ' được giải thích là Đúng nhưng lại chốt ' + rawAns + '!');
        }
      }
      base.origStem = origQ?.stem || base.origStem || '';
      base.audit = { ok: issues.length === 0, is31: true, issues };
      return base;
    }

    if (qType === 'transformation') {
      const issues = [...(base.audit?.issues || [])];
      const cuePref = normCuePrefixV11(origQ?.cue || '');
      const ansLow = String(base.bestAnswer || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (cuePref && ansLow && !ansLow.startsWith(cuePref)) {
        issues.push('Đáp án "' + String(base.bestAnswer || '').slice(0, 35) + '" không bắt đầu bằng gợi ý "' + cuePref + '"!');
      }
      base.origStem = origQ?.stem || base.origStem || '';
      base.origCue = origQ?.cue || base.origCue || '';
      base.audit = { ok: issues.length === 0, is31: true, issues };
      return base;
    }

    base.origLabel = origQ?.origLabel || base.origLabel || ('Câu ' + base.qNum);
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
    showToast('⚡ Đã chốt Câu ' + qNum + ' theo đúng toán học 3+1 ➔ ' + item.answer + '!', 'success');
  };

  window.stopSolverBatchSolveV81 = function() {
    solverPhase2StateV81.abortRequested = true;
    if (solverPhase2StateV81.abortCtrl) {
      try { solverPhase2StateV81.abortCtrl.abort(); } catch (e) {}
    }
    saveSolverLocalCheckpointV11();
    appendSolverB3LogV81('⏹ Đã ngắt ngay toàn bộ luồng API đang chạy & lưu Checkpoint cục bộ!', '#f87171');
  };

  function promptFamilyOfV11(q) {
    if (q.type === 'grammar_vocab') return 'grammar_vocab';
    if (q.type === 'transformation') return 'transformation';
    return 'phonetics_stress';
  }

  function matchBatchResultsStrictV11(parsedArr, bQs) {
    const matched = {};
    const byNum = {};
    (parsedArr || []).forEach(it => {
      if (it && it.qNum !== undefined && it.qNum !== null) {
        const n = Number(String(it.qNum).replace(/\D+/g, ''));
        if (n > 0) byNum[n] = it;
      }
    });
    const exactCountNoNums = Object.keys(byNum).length === 0 && parsedArr.length === bQs.length;
    bQs.forEach((origQ, idx) => {
      if (byNum[origQ.qNum]) {
        matched[origQ.qNum] = byNum[origQ.qNum];
      } else if (exactCountNoNums && parsedArr[idx]) {
        matched[origQ.qNum] = parsedArr[idx];
      }
    });
    return matched;
  }

  window.solveQuestionSubsetV81 = async function(targetQuestions, labelPrefix) {
    if (!targetQuestions.length) return;
    parseApiKeysUI();
    if (!canUseStage5BrowserDirectV77()) {
      throw new Error('Cần ít nhất 1 Gemini AI Studio Key đang sống trong 🔑 AI Key Hub để chạy Giải Sâu!');
    }
    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const batchSize = Math.max(2, Math.min(6, Number(document.getElementById('solverBatchSizeSelect')?.value || 4)));

    const grouped = { phonetics_stress: [], grammar_vocab: [], transformation: [] };
    targetQuestions.forEach(q => { grouped[promptFamilyOfV11(q)].push(q); });
    const batches = [];
    ['phonetics_stress', 'grammar_vocab', 'transformation'].forEach(fam => {
      const arr = grouped[fam];
      for (let i = 0; i < arr.length; i += batchSize) {
        batches.push({ fam, qs: arr.slice(i, i + batchSize) });
      }
    });

    const healthyKeys = getDirectAiStudioKeysV77(0).filter(k => !isApiKeyInCooldown(k.uiIndex));
    const concurrency = Math.max(1, Math.min(batches.length, Math.min(4, healthyKeys.length || 1)));

    solverPhase2StateV81.running = true;
    solverPhase2StateV81.abortRequested = false;
    solverPhase2StateV81.abortCtrl = new AbortController();
    const signal = solverPhase2StateV81.abortCtrl.signal;

    const btnRun = document.getElementById('btnRunSolverB3V81');
    const btnRes = document.getElementById('btnResumeSolverB3V11');
    const btnStop = document.getElementById('btnStopSolverB3V81');
    const stPill = document.getElementById('solverB3StatusPill');
    if (btnRun) btnRun.disabled = true;
    if (btnRes) btnRes.disabled = true;
    if (btnStop) btnStop.style.display = 'inline-flex';
    if (stPill) stPill.innerHTML = '<span style="color:#2563eb;">⚡ Đang giải song song ' + targetQuestions.length + ' câu (' + batches.length + ' mẻ • ' + concurrency + ' Key)...</span>';

    let nextIdx = 0, doneQ = 0, failedBatches = 0, missingQCount = 0;
    const tAll = Date.now();

    setSolverB3ProgressV81('🚀 ' + labelPrefix + ': ' + batches.length + ' mẻ (' + concurrency + ' luồng Key)...', '0/' + targetQuestions.length + ' câu', 5);
    appendSolverB3LogV81('🚀 Khởi chạy ' + labelPrefix + ' (V10.11.0): ' + targetQuestions.length + ' câu / ' + batches.length + ' mẻ • JSON Mode + Checkpoint cục bộ từng mẻ.', '#38bdf8');

    const runOneBatch = async (bIdx) => {
      if (solverPhase2StateV81.abortRequested || signal.aborted) return;
      const bQs = batches[bIdx].qs;
      const bRange = 'Q' + bQs[0].qNum + '–Q' + bQs[bQs.length - 1].qNum + ' [' + batches[bIdx].fam + ']';
      const prompt = _baseBuildPromptV81(bQs, gradeCode);
      let okBatch = false, lastErr = '';

      for (let att = 1; att <= 2 && !okBatch && !solverPhase2StateV81.abortRequested && !signal.aborted; att++) {
        try {
          appendSolverB3LogV81('⏳ Mẻ ' + (bIdx + 1) + '/' + batches.length + ' (' + bRange + ')' + (att > 1 ? ' [Đổi Key thử lại]' : '') + '...', '#fde047');
          const solverPrefModel = String(window._solverOverrideModelV102 || getSelectedTaskModel('stage5') || '').trim();
          const aiRes = await browserDirectStage5AiCallV77(prompt, {
            preferredModel: solverPrefModel,
            keyOffset: bIdx * 2 + (att - 1) * 3,
            maxTokens: 16384,
            temperature: 0.15,
            preferFast: false,
            timeoutMs: 95000,
            abortSignal: signal,
            jsonMode: true,
            jobKey: solverStateV8.solverKey || 'SOLVER_B3',
            stepLabel: 'SOLVER-M' + (bIdx + 1)
          });
          const parsedArr = extractSolverBatchJsonV81(aiRes.text);
          if (!parsedArr || !parsedArr.length) throw new Error('JSON rỗng');

          const matched = matchBatchResultsStrictV11(parsedArr, bQs);
          let matchedHere = 0;
          bQs.forEach(origQ => {
            const rawItem = matched[origQ.qNum];
            if (rawItem) {
              solverPhase2StateV81.solvedMap[origQ.qNum] = auditSolvedQuestionV81(rawItem, origQ);
              matchedHere++;
            }
          });
          if (matchedHere === 0) throw new Error('Không khớp qNum nào trong mẻ ' + bRange);
          const missed = bQs.length - matchedHere;
          if (missed > 0) {
            missingQCount += missed;
            appendSolverB3LogV81('⚠️ Mẻ ' + (bIdx + 1) + ' khớp ' + matchedHere + '/' + bQs.length + ' câu (thiếu ' + missed + ' câu — giữ nguyên để Resume, KHÔNG gán lệch!).', '#fbbf24');
          }
          doneQ += matchedHere;
          okBatch = true;
          const pct = Math.round((doneQ / targetQuestions.length) * 95);
          setSolverB3ProgressV81('⚡ Đã giải ' + doneQ + '/' + targetQuestions.length + ' câu...', doneQ + '/' + targetQuestions.length + ' câu', pct);
          appendSolverB3LogV81('✅ Xong Mẻ ' + (bIdx + 1) + ' (' + bRange + ') • Key #' + (aiRes.usedKeyIndex + 1) + ' • ' + aiRes.usedModel, '#34d399');
          rebuildSolverMasterVaultV81();
          saveSolverLocalCheckpointV11();
          renderSolverB3ResultsV81();
        } catch (err) {
          lastErr = err.message || String(err);
          if (signal.aborted || /hủy|abort/i.test(lastErr)) break;
          appendSolverB3LogV81('⚠️ Mẻ ' + (bIdx + 1) + ' lỗi lần ' + att + ': ' + lastErr.slice(0, 100), '#fbbf24');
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
            const bi = nextIdx++;
            await runOneBatch(bi);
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
      const warnCnt = allSolved.length - passCnt;

      const p3 = document.getElementById('solStepPill_3');
      if (p3) { p3.className = 'focus-pill active'; p3.style.background = '#2563eb'; p3.style.color = '#fff'; }

      setSolverB3ProgressV81(
        (solverPhase2StateV81.abortRequested ? '⏹ Đã dừng & lưu Checkpoint (' : '🎉 Hoàn tất (') + totalSec + 's): ' + allSolved.length + '/' + (solverStateV8.questions || []).length + ' câu • ✅ ' + passCnt + ' đạt chuẩn' + (warnCnt ? (' • ⚠️ ' + warnCnt + ' cần soát') : ''),
        allSolved.length + '/' + (solverStateV8.questions || []).length + ' câu',
        solverPhase2StateV81.abortRequested ? Math.round((allSolved.length / Math.max(1, solverStateV8.questions.length)) * 100) : 100
      );
      if (stPill) stPill.innerHTML = '<span style="color:#059669;">✅ ' + allSolved.length + '/' + (solverStateV8.questions || []).length + ' câu (' + totalSec + 's) • Chuẩn: <b>' + passCnt + '/' + allSolved.length + '</b></span>';

      if (document.getElementById('solverSyncDriveChk')?.checked && allSolved.length > 0 && isGasConfiguredV7()) {
        await saveSolverSolvedToDriveV81(false);
      }
      if (solverPhase2StateV81.abortRequested) {
        showToast('⏹ Đã dừng an toàn! ' + allSolved.length + ' câu đã lưu Checkpoint — bấm ▶ Giải Tiếp bất cứ lúc nào.', 'warn');
      } else if (failedBatches > 0 || missingQCount > 0) {
        showToast('⚠️ Đã xong phần lớn đề, còn câu thiếu/lỗi — bấm ▶ Giải Tiếp hoặc 🤖 Chạy Lại Câu Lỗi!', 'warn');
      } else {
        showToast('🎉 Đã giải xong ' + allSolved.length + ' câu (' + totalSec + 's • ' + passCnt + '/' + allSolved.length + ' đạt chuẩn)!', 'success');
      }
    } finally {
      solverPhase2StateV81.running = false;
      solverPhase2StateV81.abortCtrl = null;
      window._solverOverrideModelV102 = '';
      if (btnRun) btnRun.disabled = false;
      if (btnRes) btnRes.disabled = false;
      if (btnStop) btnStop.style.display = 'none';
      updateSolverResumeButtonV11();
    }
  };

  window.resumeSolverUnsolvedV11 = async function() {
    if (solverPhase2StateV81.running) return showToast('⏳ Đang chạy giải!', 'warn');
    const qs = solverStateV8.questions || [];
    const unsolved = qs.filter(q => !solverPhase2StateV81.solvedMap[q.qNum]);
    if (!unsolved.length) return showToast('✅ Tất cả câu hỏi đều đã được giải!', 'success');
    try {
      await solveQuestionSubsetV81(unsolved, 'Giải Tiếp (Resume) ' + unsolved.length + ' Câu Thiếu');
    } catch (e) {
      showToast('❌ ' + (e.message || e), 'error');
    }
  };

  window.runSolverBatchSolveV81 = async function() {
    if (solverPhase2StateV81.running) return showToast('⏳ Đang chạy giải bài tập!', 'warn');
    const qs = solverStateV8.questions || [];
    if (!qs.length) return showToast('⚠️ Chưa có câu hỏi nào! Hãy chạy B1–B2 OCR ở phía trên trước.', 'warn');
    const warnU = qs.filter(q => q.needsUnderlineReview).length;
    if (warnU > 0 && !confirm('⚠️ Vẫn còn ' + warnU + ' câu Phát âm chưa có gạch chân <u>. Bạn vẫn muốn cho AI giải ngay?')) return;
    const solvedCnt = qs.filter(q => Boolean(solverPhase2StateV81.solvedMap[q.qNum])).length;
    let targets = qs;
    let label = 'Giải Toàn Bộ Đề';
    if (solvedCnt > 0 && solvedCnt < qs.length) {
      if (confirm('♻️ Đã có ' + solvedCnt + '/' + qs.length + ' câu được giải sẵn.\n• Bấm OK để CHỈ GIẢI TIẾP ' + (qs.length - solvedCnt) + ' câu còn thiếu.\n• Bấm Cancel để giải lại toàn bộ từ đầu.')) {
        targets = qs.filter(q => !solverPhase2StateV81.solvedMap[q.qNum]);
        label = 'Giải Tiếp ' + targets.length + ' Câu Thiếu';
      }
    }
    try {
      await solveQuestionSubsetV81(targets, label);
    } catch (e) {
      showToast('❌ ' + (e.message || e), 'error');
    }
  };

  setTimeout(() => {
    try {
      if (!solverStateV8.questions.length) {
        const lastK = SafeStorage.get(CKPT_PREFIX + 'LAST_KEY', '');
        if (lastK) {
          const raw = SafeStorage.get(lastK, '');
          if (raw) {
            const ck = JSON.parse(raw);
            if (ck && Array.isArray(ck.questions) && ck.questions.length && (Date.now() - Number(ck.savedAt || 0) < 7 * 86400000)) {
              tryRestoreSolverLocalCheckpointV11(null, true);
            }
          }
        }
      }
    } catch (e) {}
  }, 900);

  window.ELT_SOLVER_ENGINE_V11_READY = true;
})();
