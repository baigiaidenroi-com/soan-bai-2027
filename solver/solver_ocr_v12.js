// =========================================================================================
// ELT STUDIO 2027 V10.12.0 — SOLVER MODULE 2A: ORDERED OCR & INLINE IMAGE SPLICER
// - Splices DOCX exercise page & road-sign Vision OCR directly into [[DOCX_IMG_SLOT:k]]
// - Skips decorative manga/theory posters by default (saves Vision API quota)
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

  window.runSolverOcrAndParseV8 = async function() {
    if (solverStateV8.ocrRunning) return showToast('⏳ OCR đang chạy rồi!', 'warn');
    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const title = (document.getElementById('solverTitleInput')?.value || 'DE_TONG_HOP').trim();
    const exerciseType = document.getElementById('solverTypeSelect')?.value || 'mixed_auto';
    const pasteTxt = (document.getElementById('solverDirectPasteInput')?.value || '').trim();
    const forcePdfVision = Boolean(document.getElementById('solverForcePdfVisionChk')?.checked);
    const skipPosters = Boolean(document.getElementById('solverSkipPosterImgChk')?.checked ?? true);
    const syncDrive = Boolean(document.getElementById('solverSyncDriveChk')?.checked);

    if (!solverStateV8.files.length && !pasteTxt) {
      return showToast('⚠️ Hãy kéo-thả file (.DOCX / .PDF / Ảnh) hoặc dán text đề bài trước!', 'warn');
    }

    solverPhase2StateV81.solvedMap = {};
    solverPhase2StateV81.masterExceptions = [];
    solverPhase2StateV81.masterGlossary = [];
    solverStateV8.solvedData = null;
    renderSolverB3ResultsV81();

    const safeTitle = title.replace(/[^a-zA-Z0-9À-ỹ_-]/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48).toUpperCase() || 'DE_TONG_HOP';
    const solverKey = gradeCode + '_' + safeTitle;
    solverStateV8.solverKey = solverKey;
    solverStateV8.ocrRunning = true;
    solverStateV8.abortRequested = false;
    abortOcrJobKeys.delete(solverKey);
    activeOcrAbortControllers[solverKey] = new AbortController();

    const btnRun = document.getElementById('btnRunSolverOcrV8');
    const btnStop = document.getElementById('btnStopSolverOcrV8');
    const stPill = document.getElementById('solverOcrStatusPill');
    const logBox = document.getElementById('solverOcrLogBox');
    if (btnRun) btnRun.disabled = true;
    if (btnStop) btnStop.style.display = 'inline-flex';
    if (logBox) logBox.innerHTML = '';
    if (stPill) stPill.innerHTML = '<span style="color:#d97706;">⏳ Đang đọc cấu trúc theo đúng thứ tự trên → dưới...</span>';

    try {
      parseApiKeysUI();
      const docBlocks = [];
      const visionWorkItems = [];
      let globalPageNum = 0;

      if (pasteTxt) {
        docBlocks.push({ kind: 'text', text: pasteTxt });
        appendSolverLogV8('📋 Đã nhận văn bản dán trực tiếp (' + pasteTxt.length + ' kt).', '#38bdf8');
      }

      for (let fi = 0; fi < solverStateV8.files.length; fi++) {
        if (solverStateV8.abortRequested) break;
        const file = solverStateV8.files[fi];
        if (/\.txt$/i.test(file.name)) {
          docBlocks.push({ kind: 'text', text: (await file.text()).trim() });
        } else if (/\.docx$/i.test(file.name)) {
          appendSolverLogV8('📘 Đọc XML gốc ' + file.name + ' (chữ + khung từ TextBox + <u> + đúng vị trí ảnh)...', '#38bdf8');
          const dRes = await extractSolverDocxWithUnderlinesV8(file);
          const blockIdx = docBlocks.length;
          docBlocks.push({ kind: 'docx', fileName: file.name, text: dRes.text, slotMap: {} });
          let skippedPosters = 0, queuedImgs = 0;
          for (let ei = 0; ei < dRes.embeddedImages.length; ei++) {
            const emb = dRes.embeddedImages[ei];
            if (skipPosters && emb.isPoster) {
              skippedPosters++;
              docBlocks[blockIdx].slotMap[emb.slotId] = '';
              continue;
            }
            globalPageNum++;
            queuedImgs++;
            const tmpFile = new File([emb.blob], emb.name, { type: emb.mime });
            visionWorkItems.push({
              kind: 'image', file: tmpFile, sourceFile: file.name + ' ➔ ' + emb.name,
              pageIndex: globalPageNum, label: emb.name + (emb.kind === 'sign' ? ' [Biển báo]' : ''),
              docxBlockIdx: blockIdx, docxSlotId: emb.slotId, imgKind: emb.kind
            });
          }
          appendSolverLogV8('✅ DOCX ' + file.name + ': ' + dRes.text.length + ' kt • ' + dRes.uHits + ' thẻ <u> • ' + queuedImgs + ' ảnh bài tập/biển báo cần OCR' + (skippedPosters ? (' (bỏ qua ' + skippedPosters + ' ảnh Manga/Lý thuyết)') : ''), '#34d399');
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

      const BATCH_SIZE = 6;
      const visionBatches = [];
      for (let i = 0; i < visionWorkItems.length; i += BATCH_SIZE) visionBatches.push(visionWorkItems.slice(i, i + BATCH_SIZE));
      solverStateV8.totalBatches = visionBatches.length || 1;
      solverStateV8.batchesDone = 0;

      if (visionBatches.length > 0 && !apiKeysState.length) {
        throw new Error('Cần ít nhất 1 API Key trong 🔑 Key Hub để OCR ảnh bài tập / biển báo!');
      }

      const fakeTask = { gradeCode, unitName: safeTitle, driveFolderUrl: getSavedDriveFolderUrl() };
      for (let bIdx = 0; bIdx < visionBatches.length; bIdx++) {
        if (solverStateV8.abortRequested) break;
        const bNum = bIdx + 1;
        const items = visionBatches[bIdx];
        setSolverOcrProgressV8('⚡ OCR Mẻ ' + bNum + '/' + visionBatches.length + ' (' + items.length + ' ảnh song song)...', bNum + '/' + visionBatches.length + ' mẻ', Math.round((bIdx / visionBatches.length) * 85));
        const vQueue = [];
        for (let k = 0; k < items.length; k++) {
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
        const resMap = await runVisionMicroBatchesV3(fakeTask, solverKey, bNum, vQueue, (doneCnt, totCnt) => {
          const pct = Math.round(((bIdx + doneCnt / Math.max(1, totCnt)) / visionBatches.length) * 85);
          setSolverOcrProgressV8('⚡ Mẻ ' + bNum + '/' + visionBatches.length + ' • ' + doneCnt + '/' + totCnt + ' ảnh...', bNum + '/' + visionBatches.length + ' mẻ', pct);
        });
        const batchLogTexts = [];
        vQueue.forEach(vq => {
          const r = resMap[vq.key];
          const txt = (r && r.ok && r.text) ? r.text.trim() : '';
          if (typeof vq._meta.docxBlockIdx === 'number') {
            docBlocks[vq._meta.docxBlockIdx].slotMap[vq._meta.docxSlotId] = txt;
          } else if (typeof vq._meta.directBlockIdx === 'number') {
            docBlocks[vq._meta.directBlockIdx].text = txt;
          }
          if (txt) batchLogTexts.push(txt);
        });
        solverStateV8.batchesDone = bNum;
        appendSolverLogV8('✅ Xong Mẻ ' + bNum + '/' + visionBatches.length + ' (lắp đúng vị trí gốc).', '#34d399');
        if (syncDrive && isGasConfiguredV7() && batchLogTexts.length) {
          callBackend({
            action: 'solverSaveOcrBatch', driveFolderUrl: getSavedDriveFolderUrl(),
            solverKey, gradeCode, title, exerciseType, batchIndex: bNum,
            totalBatches: visionBatches.length, batchLabel: 'Me_' + bNum,
            pagesCount: items.length, text: batchLogTexts.join('\n\n')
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

      setSolverOcrProgressV8('🔎 Đang bóc tách câu hỏi theo đúng thứ tự trên → dưới...', '95%', 95);
      const parsedQs = parseSolverQuestionsV8(fullOcr, exerciseType);
      solverStateV8.questions = parsedQs;
      renderSolverGatekeeperV8();
      if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();

      const pill2 = document.getElementById('solStepPill_2');
      if (pill2) { pill2.className = 'focus-pill active'; pill2.style.background = '#059669'; pill2.style.color = '#fff'; }
      setSolverOcrProgressV8('✅ Đã bóc xong ' + parsedQs.length + ' câu hỏi theo đúng thứ tự trên → dưới!', 'XONG 100%', 100);
      if (stPill) stPill.innerHTML = '<span style="color:#059669;">✅ Xong (' + fullOcr.length + ' kt) ➔ Bóc được <b>' + parsedQs.length + ' câu hỏi</b>!</span>';
      if (parsedQs.length) {
        document.getElementById('solverGatekeeperPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast('✅ Đã bóc FULL ' + parsedQs.length + ' câu hỏi theo đúng thứ tự trên → dưới!', 'success');
      } else {
        const dr = document.getElementById('solverRawOcrDrawer');
        if (dr) dr.style.display = 'block';
        showToast('⚠️ Chưa bóc được câu nào — kiểm tra ô Văn Bản OCR Thô và bấm Bóc Lại!', 'warn');
      }
    } catch (err) {
      appendSolverLogV8('❌ Lỗi: ' + (err.message || err), '#f87171');
      if (stPill) stPill.innerHTML = '<span style="color:#dc2626;">❌ ' + solverEscHtmlV8(err.message || err) + '</span>';
      showToast('❌ ' + (err.message || err), 'error');
    } finally {
      solverStateV8.ocrRunning = false;
      delete activeOcrAbortControllers[solverKey];
      if (btnRun) btnRun.disabled = false;
      if (btnStop) btnStop.style.display = 'none';
    }
  };

  window.ELT_SOLVER_OCR_V12_READY = true;
})();
