// =========================================================================================
// ELT STUDIO 2027 V10.14.0 — UNIVERSAL STOP / PAUSE / RESUME CONTROLLER (ALL STEPS)
// - Controls Step 1-2 OCR, Step 3 AI Solving, Step 4 DOCX Export / Drive Sync
// - Sticky Workflow Control Dock always reachable even when scrolled deep inside 350+ Qs
// - Cooperative Pause/Resume + Immediate AbortController Stop with 0 lost checkpoints
// =========================================================================================
(function() {
  'use strict';

  const ctrl = {
    phase: 'idle',    // 'idle' | 'ocr' | 'solve' | 'export'
    status: 'idle',   // 'idle' | 'running' | 'paused' | 'stopped'
    label: '',
    done: 0,
    total: 0,
    exportAbortCtrl: null,
    exportPaused: false,
    exportAborted: false,
    ocrResumeState: null
  };

  function ensureDockEl() {
    let dock = document.getElementById('solverWorkflowDockV13');
    if (dock) return dock;
    const modeWrap = document.getElementById('modeSolverWrap');
    if (!modeWrap) return null;
    dock = document.createElement('div');
    dock.id = 'solverWorkflowDockV13';
    dock.innerHTML =
      '<div style="display:flex;align-items:center;gap:9px;flex-wrap:wrap;">' +
        '<strong id="solDockLabelV13" style="font-size:12.5px;color:#fde047;">⚡ Quy trình đang chạy</strong>' +
        '<span id="solDockCountV13" style="background:rgba(15,23,42,0.65);padding:2px 8px;border-radius:6px;font-size:11.5px;font-weight:900;color:#38bdf8;">0/0</span>' +
        '<div class="sol-dock-prog-track"><div id="solDockFillV13" class="sol-dock-prog-fill"></div></div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-warn btn-sm" id="btnDockPauseV13" onclick="solverCtrlV13.pause()">⏸ Tạm Dừng</button>' +
        '<button type="button" class="btn btn-success btn-sm" id="btnDockResumeV13" style="display:none;" onclick="solverCtrlV13.resume()">▶ Tiếp Tục (Resume)</button>' +
        '<button type="button" class="btn btn-danger btn-sm" id="btnDockStopV13" onclick="solverCtrlV13.stop()">⏹ Dừng Hẳn (Stop)</button>' +
        '<button type="button" class="btn btn-dark btn-sm" id="btnDockDismissV13" style="display:none;" onclick="solverCtrlV13.hideDock()">✖</button>' +
      '</div>';
    modeWrap.prepend(dock);
    return dock;
  }

  function syncInlineButtons() {
    const isOcrActive = (ctrl.phase === 'ocr' && (ctrl.status === 'running' || ctrl.status === 'paused'));
    const isSolveActive = (ctrl.phase === 'solve' && (ctrl.status === 'running' || ctrl.status === 'paused'));
    const isExpActive = (ctrl.phase === 'export' && (ctrl.status === 'running' || ctrl.status === 'paused'));

    // Step 1-2 OCR inline buttons
    const bOcrP = document.getElementById('btnPauseSolverOcrV13');
    const bOcrS = document.getElementById('btnStopSolverOcrV8');
    const bOcrR = document.getElementById('btnResumeSolverOcrV13');
    if (bOcrP) {
      bOcrP.style.display = isOcrActive ? 'inline-flex' : 'none';
      bOcrP.textContent = (ctrl.status === 'paused') ? '▶ Tiếp Tục OCR' : '⏸ Tạm Dừng OCR';
      bOcrP.className = 'btn btn-sm ' + (ctrl.status === 'paused' ? 'btn-success' : 'btn-warn');
    }
    if (bOcrS) bOcrS.style.display = isOcrActive ? 'inline-flex' : 'none';
    if (bOcrR) {
      const rem = ctrl.ocrResumeState ? (ctrl.ocrResumeState.visionWorkItems.length - ctrl.ocrResumeState.nextItemIdx) : 0;
      bOcrR.style.display = (!isOcrActive && rem > 0) ? 'inline-flex' : 'none';
      if (rem > 0) bOcrR.textContent = '▶ Chạy Tiếp OCR (còn ' + rem + ' ảnh)';
    }

    // Step 3 Solving inline buttons
    const bSolP = document.getElementById('btnPauseSolverB3V13');
    const bSolS = document.getElementById('btnStopSolverB3V81');
    if (bSolP) {
      bSolP.style.display = isSolveActive ? 'inline-flex' : 'none';
      bSolP.textContent = (ctrl.status === 'paused') ? '▶ Tiếp Tục Giải' : '⏸ Tạm Dừng Giải';
      bSolP.className = 'btn btn-sm ' + (ctrl.status === 'paused' ? 'btn-success' : 'btn-warn');
    }
    if (bSolS) bSolS.style.display = isSolveActive ? 'inline-flex' : 'none';

    // Step 4 Export inline buttons
    const bExpP = document.getElementById('btnPauseSolverB4V13');
    const bExpS = document.getElementById('btnStopSolverB4V13');
    if (bExpP) {
      bExpP.style.display = isExpActive ? 'inline-flex' : 'none';
      bExpP.textContent = (ctrl.status === 'paused') ? '▶ Tiếp Tục Xuất' : '⏸ Tạm Dừng Xuất';
      bExpP.className = 'btn btn-sm ' + (ctrl.status === 'paused' ? 'btn-success' : 'btn-warn');
    }
    if (bExpS) bExpS.style.display = isExpActive ? 'inline-flex' : 'none';
  }

  function renderDock() {
    const dock = ensureDockEl();
    syncInlineButtons();
    if (!dock) return;
    if (ctrl.status === 'idle') {
      dock.style.display = 'none';
      return;
    }
    dock.style.display = 'flex';
    dock.classList.toggle('is-paused', ctrl.status === 'paused');
    dock.classList.toggle('is-stopped', ctrl.status === 'stopped');

    const lbl = document.getElementById('solDockLabelV13');
    const cnt = document.getElementById('solDockCountV13');
    const fill = document.getElementById('solDockFillV13');
    const bP = document.getElementById('btnDockPauseV13');
    const bR = document.getElementById('btnDockResumeV13');
    const bS = document.getElementById('btnDockStopV13');
    const bX = document.getElementById('btnDockDismissV13');

    const pct = ctrl.total > 0 ? Math.min(100, Math.round((ctrl.done / ctrl.total) * 100)) : 0;
    const prefix = ctrl.status === 'paused' ? '⏸ ĐANG TẠM DỪNG — ' : (ctrl.status === 'stopped' ? '⏹ ĐÃ DỪNG — ' : '⚡ ');
    if (lbl) lbl.textContent = prefix + (ctrl.label || 'Đang xử lý...');
    if (cnt) cnt.textContent = ctrl.done + '/' + ctrl.total + ' (' + pct + '%)';
    if (fill) fill.style.width = pct + '%';

    if (bP) bP.style.display = (ctrl.status === 'running') ? 'inline-flex' : 'none';
    if (bR) bR.style.display = (ctrl.status === 'paused' || ctrl.status === 'stopped') ? 'inline-flex' : 'none';
    if (bS) bS.style.display = (ctrl.status === 'running' || ctrl.status === 'paused') ? 'inline-flex' : 'none';
    if (bX) bX.style.display = (ctrl.status === 'stopped') ? 'inline-flex' : 'none';
  }

  ctrl.start = function(phase, label, total) {
    ctrl.phase = phase;
    ctrl.status = 'running';
    ctrl.label = label || phase;
    ctrl.done = 0;
    ctrl.total = Math.max(1, Number(total || 1));
    if (phase === 'export') {
      ctrl.exportPaused = false;
      ctrl.exportAborted = false;
      ctrl.exportAbortCtrl = new AbortController();
    }
    renderDock();
  };

  ctrl.progress = function(done, total, label) {
    if (typeof done === 'number') ctrl.done = done;
    if (typeof total === 'number' && total > 0) ctrl.total = total;
    if (label) ctrl.label = label;
    renderDock();
  };

  ctrl.finish = function(keepStoppedDock) {
    if (keepStoppedDock) {
      ctrl.status = 'stopped';
    } else {
      ctrl.phase = 'idle';
      ctrl.status = 'idle';
    }
    ctrl.exportAbortCtrl = null;
    renderDock();
  };

  ctrl.hideDock = function() {
    if (ctrl.status === 'running') return;
    ctrl.phase = 'idle';
    ctrl.status = 'idle';
    renderDock();
  };

  ctrl.pause = function() {
    if (ctrl.status !== 'running') return;
    ctrl.status = 'paused';
    if (ctrl.phase === 'ocr') {
      const jk = solverStateV8.solverKey;
      if (jk && typeof ocrPausedJobKeys !== 'undefined') ocrPausedJobKeys.add(jk);
      solverStateV8.paused = true;
      appendSolverLogV8('⏸ Đã TẠM DỪNG OCR (0 đốt API Key) — bấm ▶ Tiếp Tục để chạy tiếp đúng chỗ này!', '#fde047');
    } else if (ctrl.phase === 'solve') {
      solverPhase2StateV81.paused = true;
      if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
      appendSolverB3LogV81('⏸ Đã TẠM DỪNG Giải Đề & lưu Checkpoint (0 đốt API Key) — bấm ▶ Tiếp Tục bất cứ lúc nào!', '#fde047');
    } else if (ctrl.phase === 'export') {
      ctrl.exportPaused = true;
    }
    renderDock();
    showToast('⏸ Đã TẠM DỪNG quy trình an toàn (0 tốn API Key)!', 'warn');
  };

  ctrl.resume = function() {
    if (ctrl.status === 'paused') {
      ctrl.status = 'running';
      if (ctrl.phase === 'ocr') {
        const jk = solverStateV8.solverKey;
        if (jk && typeof ocrPausedJobKeys !== 'undefined') ocrPausedJobKeys.delete(jk);
        solverStateV8.paused = false;
        appendSolverLogV8('▶ Đã TIẾP TỤC OCR từ đúng vị trí tạm dừng!', '#34d399');
      } else if (ctrl.phase === 'solve') {
        solverPhase2StateV81.paused = false;
        appendSolverB3LogV81('▶ Đã TIẾP TỤC Giải Đề!', '#34d399');
      } else if (ctrl.phase === 'export') {
        ctrl.exportPaused = false;
      }
      renderDock();
      showToast('▶ Đã TIẾP TỤC quy trình!', 'success');
      return;
    }
    if (ctrl.status === 'stopped') {
      if (ctrl.phase === 'ocr' && typeof resumeSolverOcrV13 === 'function') {
        resumeSolverOcrV13();
      } else if (ctrl.phase === 'solve' && typeof resumeSolverUnsolvedV11 === 'function') {
        resumeSolverUnsolvedV11();
      } else if (ctrl.phase === 'export') {
        ctrl.hideDock();
        showToast('💡 Bấm lại nút Xuất .DOCX ở Bước 4 để chạy lại từ đầu!', 'info');
      }
    }
  };

  ctrl.togglePause = function(targetPhase) {
    if (ctrl.phase === targetPhase && ctrl.status === 'paused') ctrl.resume();
    else if (ctrl.phase === targetPhase && ctrl.status === 'running') ctrl.pause();
  };

  ctrl.stop = function() {
    if (ctrl.status !== 'running' && ctrl.status !== 'paused') return;
    const p = ctrl.phase;
    ctrl.status = 'stopped';
    if (p === 'ocr') {
      const jk = solverStateV8.solverKey;
      if (jk && typeof ocrPausedJobKeys !== 'undefined') ocrPausedJobKeys.delete(jk);
      solverStateV8.paused = false;
      if (typeof stopSolverOcrV8 === 'function') stopSolverOcrV8();
    } else if (p === 'solve') {
      solverPhase2StateV81.paused = false;
      if (typeof stopSolverBatchSolveV81 === 'function') stopSolverBatchSolveV81();
    } else if (p === 'export') {
      ctrl.exportPaused = false;
      ctrl.exportAborted = true;
      if (ctrl.exportAbortCtrl) { try { ctrl.exportAbortCtrl.abort(); } catch (e) {} }
      showToast('⏹ Đã dừng quá trình Xuất .DOCX / Đồng bộ Drive!', 'warn');
    }
    renderDock();
  };

  ctrl.waitGate = async function(phase) {
    if (phase === 'ocr') {
      while (solverStateV8.paused && !solverStateV8.abortRequested) {
        await new Promise(r => setTimeout(r, 350));
      }
      return !solverStateV8.abortRequested;
    }
    if (phase === 'solve') {
      while (solverPhase2StateV81.paused && !solverPhase2StateV81.abortRequested) {
        await new Promise(r => setTimeout(r, 350));
      }
      return !solverPhase2StateV81.abortRequested;
    }
    if (phase === 'export') {
      while (ctrl.exportPaused && !ctrl.exportAborted) {
        await new Promise(r => setTimeout(r, 250));
      }
      if (ctrl.exportAborted) throw new Error('Đã dừng xuất file theo yêu cầu giáo viên.');
      await new Promise(r => setTimeout(r, 0));
      return true;
    }
    return true;
  };

  window.addEventListener('beforeunload', (e) => {
    if (ctrl.status === 'running' || ctrl.status === 'paused') {
      e.preventDefault();
      e.returnValue = 'Quy trình Giải Đề đang chạy/tạm dừng. Bạn chắc chắn muốn đóng tab?';
    }
  });

  window.toggleSolverSectionIncludeV13 = function(secName) {
    const qs = solverStateV8.questions || [];
    const members = qs.filter(q => (q.sectionTitle || '') === secName);
    const willExclude = members.some(q => !q.excluded);
    members.forEach(q => { q.excluded = willExclude; });
    renderSolverGatekeeperV8();
    if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
  };
  window.startSolveFromSectionV13 = function(secName) {
    const qs = solverStateV8.questions || [];
    let reached = false, skipped = 0;
    qs.forEach(q => {
      if ((q.sectionTitle || '') === secName) reached = true;
      q.excluded = !reached;
      if (!reached) skipped++;
    });
    renderSolverGatekeeperV8();
    if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
    showToast('✂️ Đã bỏ ' + skipped + ' câu phía trên — chỉ giải từ "' + secName.slice(0, 45) + '" trở đi!', 'success');
  };
  window.enableAllSolverSectionsV13 = function() {
    (solverStateV8.questions || []).forEach(q => { q.excluded = false; });
    renderSolverGatekeeperV8();
    if (typeof saveSolverLocalCheckpointV11 === 'function') saveSolverLocalCheckpointV11();
  };

  function syncHeaderThinStateV12(mode) {
    const savedPref = SafeStorage.get('elt_v12_header_mode', 'auto');
    if (savedPref === 'full') document.body.classList.remove('v12-thin-header');
    else document.body.classList.add('v12-thin-header');
    const btn = document.getElementById('btnV12ToggleHeaderExpand');
    if (btn) btn.textContent = document.body.classList.contains('v12-header-expanded') ? '🔼 Thu Gọn Header' : '🧰 4 Khối & Công Cụ ▾';
  }
  window.toggleV12HeaderExpand = function() {
    document.body.classList.add('v12-thin-header');
    const exp = document.body.classList.toggle('v12-header-expanded');
    const btn = document.getElementById('btnV12ToggleHeaderExpand');
    if (btn) btn.textContent = exp ? '🔼 Thu Gọn Header' : '🧰 4 Khối & Công Cụ ▾';
  };
  function mountThinHeaderToggleV12() {
    const sticky = document.getElementById('globalStickyBar');
    if (!sticky) return;
    const rightGroup = sticky.querySelector('.row-between > div:last-child');
    if (rightGroup && !document.getElementById('btnV12ToggleHeaderExpand')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnV12ToggleHeaderExpand';
      btn.className = 'btn btn-sm';
      btn.title = 'Mở rộng / Thu gọn Thanh 4 Khối, Chấm Key Live & Nút Công Cụ';
      btn.onclick = window.toggleV12HeaderExpand;
      btn.textContent = '🧰 4 Khối & Công Cụ ▾';
      rightGroup.prepend(btn);
    }
    const verBadge = document.getElementById('appVersionBadge');
    if (verBadge) verBadge.textContent = 'V10.14.0';
    syncHeaderThinStateV12(typeof currentMainMode !== 'undefined' ? currentMainMode : 'new');
  }
  const _origSwitchModeV12 = window.switchAppMainMode;
  if (typeof _origSwitchModeV12 === 'function') {
    window.switchAppMainMode = function(mode) {
      _origSwitchModeV12(mode);
      if (mode === 'solver') document.body.classList.remove('v12-header-expanded');
      syncHeaderThinStateV12(mode);
    };
  }

  mountThinHeaderToggleV12();
  window.solverCtrlV13 = ctrl;
})();
