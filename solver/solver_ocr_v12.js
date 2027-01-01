// =========================================================================================
// ELT STUDIO 2027 V10.14.0 — SOLVER MODULE 2A: ORDERED OCR WITH PAUSE / RESUME / STOP
// - Integrates with solverCtrlV13 (Pause mid-batch via ocrPausedJobKeys, Stop & Resume later!)
// - Passes skipEltHandout to skip Page 1 -> end of PART B Q50 cleanly
// - Uses silentAutoSync: true on background Drive batch saves (no stuck top blue banner!)
// =========================================================================================
(function() {
  'use strict';

  const SOLVER_VISION_PAGE_PROMPT_V12 =
    'Chép NGUYÊN VĂN 100% toàn bộ đề bài tập tiếng Anh trong ảnh theo đúng thứ tự từ trên xuống dưới (KHÔNG giải bài, KHÔNG thêm lời dẫn).\n' +
    'QUY TẮC BẮT BUỘC:\n' +
    '1. Giữ nguyên tiêu đề mục (TEST 1, A. LANGUAGE FOCUS, I., II., 1., 2. ...) và yêu cầu đề bài.\n' +
    '2. Với chữ cái hoặc từ được GẠCH CHÂN, bọc chính xác bằng thẻ <u>...</u> (VD: A. ecos<u>y</u>stem   B. perm<u>i</u>t).\n' +
    '3. Nếu có khung từ cho sẵn (word box), ghi 1 dòng ngay trước câu 1: [KHUNG TỪ]: word1 | word2 | ...\n' +
    '4. Nếu có hình BIỂN BÁO / THÔNG BÁO (Sign/Notice) đi kèm câu hỏi, mô tả ngắn gọn nội dung chữ & hình ảnh ngay cạnh câu hỏi dạng: [BIỂN BÁO: ...].';

  const SOLVER_VISION_SIGN_PROMPT_V12 =
    'Đây là một hình BIỂN BÁO / THÔNG BÁO (Sign/Notice) trong câu trắc nghiệm Tiếng Anh. ' +
    'Hãy trả về DUY NHẤT 1 dòng ngắn gọn (<35 từ) mô tả chính xác mọi chữ viết trên biển và ý nghĩa hình vẽ theo mẫu: [BIỂN BÁO: ...]';

  async function executeSolverOcrLoopV13(state) {
    const { docBlocks, visionWorkItems, solverKey, gradeCode, title, exerciseType, syncDrive } = state;
    const totalImgs = visionWorkItems.length;
    const BATCH_SIZE = 6;
    const totalBatches = Math.max(1, Math.ceil(totalImgs / BATCH_SIZE));

    solverStateV8.solverKey = solverKey;
    solverStateV8.ocrRunning = true;
    solverStateV8.abortRequested = false;
    solverStateV8.paused = false;
    abortOcrJobKeys.delete(solverKey);
    if (typeof ocrPausedJobKeys !== 'undefined') ocrPausedJobKeys.delete(solverKey);
    activeOcrAbortControllers[solverKey] = new AbortController();

    const btnRun = document.getElementById('btnRunSolverOcrV8');
    const stPill = document.getElementById('solverOcrStatusPill');
    if (btnRun) btnRun.disabled = true;
    solverCtrlV13.start('ocr', 'B2 OCR Cắt Mẻ (' + title + ')', Math.max(1, totalImgs));
    solverCtrlV13.progress(state.nextItemIdx, Math.max(1, totalImgs));

    try {
      if (totalImgs > 0 && !apiKeysState.length) {
        throw new Error('Cần ít nhất 1 API Key trong 🔑 Key Hub để OCR ảnh bài tập / biển báo!');
      }
      const fakeTask = { gradeCode, unitName: title, driveFolderUrl: getSavedDriveFolderUrl() };

      while (state.nextItemIdx < totalImgs) {
        const okGate = await solverCtrlV13.waitGate('ocr');
        if (!okGate) break;

        const sliceStart = state.nextItemIdx;
        const items = visionWorkItems.slice(sliceStart, sliceStart + BATCH_SIZE);
        const bNum = Math.floor(sliceStart / BATCH_SIZE) + 1;
        setSolverOcrProgressV8('⚡ OCR Mẻ ' + bNum + '/' + totalBatches + ' (' + items.length + ' ảnh song song)...', bNum + '/' + totalBatches + ' mẻ', Math.round((sliceStart / Math.max(1, totalImgs)) * 88));

        const vQueue = [];
        for (let k = 0; k < items.length; k++) {
          if (!(await solverCtrlV13.waitGate('ocr'))) break;
          const it = items[k];
          const canvas = it.kind === 'pdf_page'
            ? await renderPdfPageToCanvasV3(await it.pdfDoc.getPage(it.pdfPageNum), 1950)
            : await loadImageFileToCanvasV3(it.file, 2048);
          const { base64 } = canvasToJpegBase64(canvas, 0.88);
          vQueue.push({
            key: 'SOL_B' + bNum + '_' + k, pageIndex: it.pageIndex, sourceFile: it.sourceFile,
            label: it.label, mimeType: 'image/jpeg', base64,
            customPrompt: it.imgKind === 'sign' ? SOLVER_VISION_SIGN_PROMPT_V12 : SOLVER_VISION_PAGE_PROMPT_V12,
            _meta: it
          });
        }
        if (solverStateV8.abortRequested || !vQueue.length) break;

        const resMap = await runVisionMicroBatchesV3(fakeTask, solverKey, bNum, vQueue, (doneCnt, totCnt) => {
          const curDone = sliceStart + doneCnt;
          solverCtrlV13.progress(curDone, totalImgs, 'B2 OCR Mẻ ' + bNum + '/' + totalBatches);
          setSolverOcrProgressV8('⚡ Mẻ ' + bNum + '/' + totalBatches + ' • ' + curDone + '/' + totalImgs + ' ảnh...', bNum + '/' + totalBatches + ' mẻ', Math.round((curDone / Math.max(1, totalImgs)) * 88));
        });

        const batchLogTexts = [];
        let okInBatch = 0;
        vQueue.forEach(vq => {
          const r = resMap[vq.key];
          const txt = (r && r.ok && r.text) ? r.text.trim() : '';
          if (r && r.ok) okInBatch++;
          if (typeof vq._meta.docxBlockIdx === 'number') docBlocks[vq._meta.docxBlockIdx].slotMap[vq._meta.docxSlotId] = txt;
          else if (typeof vq._meta.directBlockIdx === 'number') docBlocks[vq._meta.directBlockIdx].text = txt;
          if (txt) batchLogTexts.push(txt);
        });

        if (solverStateV8.abortRequested) {
          // Only advance past items actually completed
          state.nextItemIdx = sliceStart + okInBatch;
          break;
        }
        state.nextItemIdx = sliceStart + items.length;
        solverStateV8.batchesDone = bNum;
        solverCtrlV13.progress(state.nextItemIdx, totalImgs);
        appendSolverLogV8('✅ Xong Mẻ ' + bNum + '/' + totalBatches + ' (lắp đúng vị trí gốc).', '#34d399');

        if (syncDrive && isGasConfiguredV7() && batchLogTexts.length) {
          callBackend({
            action: 'solverSaveOcrBatch', silentAutoSync: true,
            driveFolderUrl: getSavedDriveFolderUrl(),
            solverKey, gradeCode, title, exerciseType, batchIndex: bNum,
            totalBatches, batchLabel: 'Me_' + bNum, pagesCount: items.length,
            text: batchLogTexts.join('\n\n')
          }).catch(() => {});
        }
      }

      const mergedBlocks = docBlocks.map(b => {
        if (b.kind !== 'docx') return b.text || '';
        return String(b.text || '').replace(/\[\[DOCX_IMG_SLOT:(\d+)\]\]/g, (_, id) => b.slotMap[Number(id)] || '');
      }).filter(Boolean);

      const fullOcr = mergedBlocks.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
      solverStateV8.fullOcrText = fullOcr;
      const rawTa = document.getElementById('solverRawOcrText');
      const rawCnt = document.getElementById('solverRawOcrChars');
      if (rawTa) rawTa.value = fullOcr;
      if (rawCnt) rawCnt.textContent = String(fullOcr.length);

      const parsedQs = parseSolverQuestionsV8(fullOcr, exerciseType);
      solverStateV8.questions = parsedQs;
      renderSolverGatekeeperV8();
      if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();

      const remaining = totalImgs - state.nextItemIdx;
      if (solverStateV8.abortRequested && remaining > 0) {
        solverCtrlV13.ocrResumeState = state;
        setSolverOcrProgressV8('⏹ Đã dừng OCR — đã bóc tạm ' + parsedQs.length + ' câu (còn ' + remaining + ' ảnh chưa OCR — bấm ▶ Chạy Tiếp OCR!)', state.nextItemIdx + '/' + totalImgs + ' ảnh', Math.round((state.nextItemIdx / Math.max(1, totalImgs)) * 100));
        if (stPill) stPill.innerHTML = '<span style="color:#d97706;">⏹ Đã dừng OCR (còn ' + remaining + ' ảnh) — bấm ▶ Chạy Tiếp OCR bất cứ lúc nào!</span>';
        solverCtrlV13.finish(true);
        showToast('⏹ Đã dừng OCR an toàn! Bấm ▶ Chạy Tiếp OCR để làm nốt ' + remaining + ' ảnh còn lại.', 'warn');
      } else {
        solverCtrlV13.ocrResumeState = null;
        const pill2 = document.getElementById('solStepPill_2');
        if (pill2) { pill2.className = 'focus-pill active'; pill2.style.background = '#059669'; pill2.style.color = '#fff'; }
        setSolverOcrProgressV8('✅ Đã bóc xong ' + parsedQs.length + ' câu hỏi theo đúng thứ tự trên → dưới!', 'XONG 100%', 100);
        if (stPill) stPill.innerHTML = '<span style="color:#059669;">✅ Xong (' + fullOcr.length + ' kt) ➔ Bóc được <b>' + parsedQs.length + ' câu hỏi</b>!</span>';
        solverCtrlV13.finish(false);
        if (parsedQs.length) {
          document.getElementById('solverGatekeeperPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast('✅ Đã bóc FULL ' + parsedQs.length + ' câu hỏi (đã bỏ phần bài giảng ELT)!', 'success');
        } else {
          const dr = document.getElementById('solverRawOcrDrawer');
          if (dr) dr.style.display = 'block';
          showToast('⚠️ Chưa bóc được câu nào — kiểm tra ô Văn Bản OCR Thô!', 'warn');
        }
      }
    } catch (err) {
      appendSolverLogV8('❌ Lỗi: ' + (err.message || err), '#f87171');
      if (stPill) stPill.innerHTML = '<span style="color:#dc2626;">❌ ' + solverEscHtmlV8(err.message || err) + '</span>';
      solverCtrlV13.finish(false);
      showToast('❌ ' + (err.message || err), 'error');
    } finally {
      solverStateV8.ocrRunning = false;
      solverStateV8.paused = false;
      delete activeOcrAbortControllers[solverKey];
      if (btnRun) btnRun.disabled = false;
    }
  }

  window.resumeSolverOcrV13 = async function() {
    if (solverStateV8.ocrRunning) return showToast('⏳ OCR đang chạy!', 'warn');
    const st = solverCtrlV13.ocrResumeState;
    if (!st || st.nextItemIdx >= st.visionWorkItems.length) {
      return showToast('✅ Không còn ảnh nào dang dở để chạy tiếp!', 'info');
    }
    appendSolverLogV8('▶ Tiếp tục OCR từ ảnh #' + (st.nextItemIdx + 1) + '/' + st.visionWorkItems.length + '...', '#34d399');
    await executeSolverOcrLoopV13(st);
  };

  window.runSolverOcrAndParseV8 = async function() {
    if (solverStateV8.ocrRunning) return showToast('⏳ OCR đang chạy rồi!', 'warn');
    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const title = (document.getElementById('solverTitleInput')?.value || 'DE_TONG_HOP').trim();
    const exerciseType = document.getElementById('solverTypeSelect')?.value || 'mixed_auto';
    const pasteTxt = (document.getElementById('solverDirectPasteInput')?.value || '').trim();
    const forcePdfVision = Boolean(document.getElementById('solverForcePdfVisionChk')?.checked);
    const skipPosters = Boolean(document.getElementById('solverSkipPosterImgChk')?.checked ?? true);
    const skipEltHandout = Boolean(document.getElementById('solverSkipEltHandoutChk')?.checked ?? true);
    const syncDrive = Boolean(document.getElementById('solverSyncDriveChk')?.checked);

    if (!solverStateV8.files.length && !pasteTxt) {
      return showToast('⚠️ Hãy kéo-thả file (.DOCX / .PDF / Ảnh) hoặc dán text đề bài trước!', 'warn');
    }

    solverPhase2StateV81.solvedMap = {};
    solverPhase2StateV81.masterExceptions = [];
    solverPhase2StateV81.masterGlossary = [];
    solverStateV8.solvedData = null;
    solverCtrlV13.ocrResumeState = null;
    renderSolverB3ResultsV81();

    const safeTitle = title.replace(/[^a-zA-Z0-9À-ỹ_-]/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48).toUpperCase() || 'DE_TONG_HOP';
    const solverKey = gradeCode + '_' + safeTitle;
    const logBox = document.getElementById('solverOcrLogBox');
    if (logBox) logBox.innerHTML = '';

    parseApiKeysUI();
    const docBlocks = [], visionWorkItems = [];
    let globalPageNum = 0;

    if (pasteTxt) {
      docBlocks.push({ kind: 'text', text: pasteTxt });
      appendSolverLogV8('📋 Đã nhận văn bản dán trực tiếp (' + pasteTxt.length + ' kt).', '#38bdf8');
    }

    for (let fi = 0; fi < solverStateV8.files.length; fi++) {
      const file = solverStateV8.files[fi];
      if (/\.txt$/i.test(file.name)) {
        docBlocks.push({ kind: 'text', text: (await file.text()).trim() });
      } else if (/\.docx$/i.test(file.name)) {
        appendSolverLogV8('📘 Đọc XML gốc ' + file.name + '...', '#38bdf8');
        const dRes = await extractSolverDocxWithUnderlinesV8(file, { skipEltHandout });
        if (dRes.skippedHandoutBlocks > 0) {
          appendSolverLogV8('✂️ ĐÃ CẮT BỎ PHẦN BÀI GIẢNG ELT (' + dRes.skippedHandoutReason + ') — Bỏ qua Trang 1 → hết PART B Q50!', '#fde047');
        }
        const blockIdx = docBlocks.length;
        docBlocks.push({ kind: 'docx', fileName: file.name, text: dRes.text, slotMap: {} });
        let skippedPosters = 0, queuedImgs = 0;
        for (let ei = 0; ei < dRes.embeddedImages.length; ei++) {
          const emb = dRes.embeddedImages[ei];
          if (skipPosters && emb.isPoster) { skippedPosters++; docBlocks[blockIdx].slotMap[emb.slotId] = ''; continue; }
          globalPageNum++; queuedImgs++;
          const tmpFile = new File([emb.blob], emb.name, { type: emb.mime });
          visionWorkItems.push({
            kind: 'image', file: tmpFile, sourceFile: file.name + ' ➔ ' + emb.name,
            pageIndex: globalPageNum, label: emb.name + (emb.kind === 'sign' ? ' [Biển báo]' : ''),
            docxBlockIdx: blockIdx, docxSlotId: emb.slotId, imgKind: emb.kind
          });
        }
        appendSolverLogV8('✅ DOCX ' + file.name + ': ' + dRes.text.length + ' kt • ' + dRes.uHits + ' thẻ <u> • ' + queuedImgs + ' ảnh bài tập/biển báo cần OCR' + (skippedPosters ? (' (bỏ ' + skippedPosters + ' poster)') : ''), '#34d399');
      } else if (/\.pdf$/i.test(file.name)) {
        if (!window.pdfjsLib) throw new Error('Thiếu thư viện PDF.js!');
        const pdfDoc = await pdfjsLib.getDocument({ isEvalSupported: false, data: await file.arrayBuffer() }).promise;
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          globalPageNum++;
          if (!forcePdfVision) {
            const pg = await pdfDoc.getPage(p);
            const tc = await pg.getTextContent();
            const dig = (tc.items || []).map(x => x.str || '').join(' ').replace(/\s+/g, ' ').trim();
            if (dig.length > 140) { docBlocks.push({ kind: 'text', text: dig }); continue; }
          }
          const bIdx = docBlocks.length;
          docBlocks.push({ kind: 'page_slot', text: '' });
          visionWorkItems.push({ kind: 'pdf_page', pdfDoc, pdfPageNum: p, sourceFile: file.name, pageIndex: globalPageNum, label: file.name + ' Tr.' + p, directBlockIdx: bIdx });
        }
      } else if (/\.(png|jpe?g|webp)$/i.test(file.name)) {
        globalPageNum++;
        const bIdx = docBlocks.length;
        docBlocks.push({ kind: 'page_slot', text: '' });
        visionWorkItems.push({ kind: 'image', file, sourceFile: file.name, pageIndex: globalPageNum, label: file.name, directBlockIdx: bIdx });
      }
    }

    await executeSolverOcrLoopV13({
      docBlocks, visionWorkItems, nextItemIdx: 0,
      solverKey, gradeCode, title, exerciseType, syncDrive
    });
  };

  window.ELT_SOLVER_OCR_V14_READY = true;
})();
