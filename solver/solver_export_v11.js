// =========================================================================================
// ELT STUDIO 2027 V10.13.0 — SOLVER MODULE 4: UNIFIED A4 PREVIEW, .DOCX 3-TIER & CLEAN EXAM
// Fixes: S3-06 (Per-item mixed export), S3-12 (Zero-leak student exam + adaptive 1/2x2/4 layout),
//        S3-13 (Full Tier 3 on A4 Preview + fixed <w:tblGrid> OOXML + vertical/2col parity)
// =========================================================================================
(function() {
  'use strict';

  const CELL_BORDERS_XML = '<w:tcBorders><w:top w:val="single" w:sz="6" w:color="000000"/><w:bottom w:val="single" w:sz="6" w:color="000000"/><w:left w:val="single" w:sz="6" w:color="000000"/><w:right w:val="single" w:sz="6" w:color="000000"/></w:tcBorders>';

  function makeFixedTblXmlV11(totalW, colWidths, rowsXml) {
    return '<w:tbl><w:tblPr><w:tblW w:w="' + totalW + '" w:type="dxa"/><w:tblLayout w:type="fixed"/>' +
      '<w:tblCellMar><w:top w:w="30" w:type="dxa"/><w:bottom w:w="30" w:type="dxa"/><w:left w:w="55" w:type="dxa"/><w:right w:w="55" w:type="dxa"/></w:tblCellMar></w:tblPr>' +
      '<w:tblGrid>' + colWidths.map(w => '<w:gridCol w:w="' + w + '"/>').join('') + '</w:tblGrid>' +
      rowsXml + '</w:tbl>';
  }

  window.buildSolverPlainTextV82 = function() {
    const items = getSortedSolvedItemsV81();
    if (!items.length) return '';
    const lines = ['Bước 1: Đáp án nhanh', items.map(it => it.qNum + '. ' + it.answer).join(' | '), '', 'Bước 2: Giải chi tiết & Mở rộng'];
    let lastSecPt = '';
    items.forEach(it => {
      if (it.sectionTitle && it.sectionTitle !== lastSecPt) { lastSecPt = it.sectionTitle; lines.push('', '=== ' + lastSecPt + ' ==='); }
      lines.push('');
      lines.push('Câu ' + it.qNum + ' - ' + it.answer + (it.topicTag ? (' [' + it.topicTag + ']') : ''));
      if (it.type === 'transformation') {
        lines.push('- Đề gốc: ' + (it.originalSentence || it.origStem || ''));
        lines.push('- Đáp án chuẩn: ' + (it.bestAnswer || it.answer || ''));
        if (it.altAnswers?.length) lines.push('- Đáp án tương đương: ' + it.altAnswers.join(' | '));
        lines.push('- Công thức: ' + (it.formulaBridge || ''));
        (it.stepByStep || []).forEach(s => lines.push('  + ' + s));
        if (it.commonTrap) lines.push('- Bẫy hay sai: ' + it.commonTrap);
        if (it.expansionExamples?.length) lines.push('- Mở rộng: ' + it.expansionExamples.join(' | '));
      } else if (it.type === 'grammar_vocab') {
        if (it.stemWithCue) lines.push('- Đề bài: ' + it.stemWithCue);
        ['A', 'B', 'C', 'D'].forEach(k => {
          const o = it.options?.[k] || {};
          lines.push('- ' + k + '. ' + (o.displayWord || '') + (o.ipa ? (' (' + o.ipa + ')') : '') + ' => ' + (o.rule || ''));
          if (o.examples5?.length) lines.push('  + ' + o.examples5[0]);
          if (o.exceptionRule && o.exceptionWords?.length) lines.push('  + Mở rộng (' + o.exceptionRule + '): ' + o.exceptionWords.join(' | '));
        });
      } else {
        ['A', 'B', 'C', 'D'].forEach(k => {
          const o = it.options?.[k] || {};
          lines.push('- ' + k + '. ' + (o.displayWord || '') + (o.ipa ? (' ' + o.ipa) : '') + ' (' + (o.targetSound || '?') + ')');
          lines.push('  + QUY LUẬT: ' + cleanPlainAcademicTextV81(o.rule || ''));
          lines.push('  + 5 VÍ DỤ: ' + (o.examples5 || []).join(', ') + '.');
          if (o.exceptionRule && !/^không có/i.test(o.exceptionRule)) {
            lines.push('  + NGOẠI LỆ: ' + cleanPlainAcademicTextV81(o.exceptionRule) + (o.exceptionWords?.length ? (' => ' + o.exceptionWords.join(', ')) : ''));
          }
          lines.push('  + BrE vs AmE: ' + cleanPlainAcademicTextV81(o.breVsAme || 'Không có sự khác biệt.'));
        });
      }
      if (it.quickExpandNote) lines.push('- Mở rộng giảng nhanh: ' + it.quickExpandNote);
    });
    return lines.join('\n').replace(/\*\*/g, '').replace(/[➔➜→✨]/g, '=>');
  };

  window.refreshSolverA4PreviewV82 = function(showToastFlag) {
    const stage = document.getElementById('solverA4PreviewStage');
    if (!stage) return;
    const items = getSortedSolvedItemsV81();
    if (!items.length) {
      stage.innerHTML = '<div style="text-align:center;padding:28px 16px;color:#334155;font-weight:800;">📄 Bản xem trước toàn file A4 sẽ tự động hiện ngay khi Bước 3 giải xong câu đầu tiên!</div>';
      return;
    }
    const p4Pill = document.getElementById('solStepPill_4');
    if (p4Pill) { p4Pill.className = 'focus-pill active'; p4Pill.style.background = '#0f172a'; p4Pill.style.color = '#fff'; }

    const cfg = getSolverPrintConfigV82();
    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const rawTitle = (document.getElementById('solverTitleInput')?.value || 'DE_BAI_TAP').trim().replace(/_/g, ' ').toUpperCase();
    const fsPx = cfg.fontSizePt >= 10.5 ? '13.2px' : '12px';
    const seenTerms = new Set();
    const sheets = [];

    if (cfg.showTier1) {
      const quickRows = items.map(it =>
        '<tr><td style="text-align:center;font-weight:900;"><a onclick="document.getElementById(\'solA4Q_' + it.qNum + '\')?.scrollIntoView({behavior:\'smooth\'})" style="cursor:pointer;text-decoration:underline;">Q' + it.qNum + '</a></td>' +
        '<td style="font-weight:900;">' + solverEscHtmlV8(it.answer || '') + '</td>' +
        '<td>' + solverEscHtmlV8(it.topicTag || (it.type === 'stress' ? 'Trọng âm' : 'Phát âm')) + '</td>' +
        '<td>' + solverEscHtmlV8(it.type === 'transformation' ? (it.formulaBridge || '') : (it.groupSummary || '')) + '</td></tr>'
      ).join('');
      sheets.push(
        '<div class="sol-a4-sheet" id="solA4TopMatrix" style="font-size:' + fsPx + ';">' +
          '<div class="sol-a4-hdr"><span>TIẾNG ANH ' + gradeCode + ' — KEY GIÁO VIÊN &amp; PHÂN TÍCH SÂU</span><span>Website/Youtube: BaiGiaiDenRoi.com</span></div>' +
          '<div class="sol-a4-title">' + solverEscHtmlV8(rawTitle) + '</div>' +
          '<div class="sol-a4-sec-bar"><span>TẦNG 1 — BẢNG ĐÁP ÁN 0.5 GIÂY (' + items.length + ' CÂU)</span><span>TRANG 1</span></div>' +
          '<table class="sol-a4-matrix" style="font-size:11px;"><thead><tr><th style="width:45px;">Câu</th><th style="width:26%;">Đáp án</th><th style="width:22%;">Chủ điểm</th><th>Tóm tắt / Công thức</th></tr></thead><tbody>' + quickRows + '</tbody></table>' +
        '</div>'
      );
    }

    let lastSecPv = '';
    const qBlocks = items.map(it => {
      let secBan = '';
      if (it.sectionTitle && it.sectionTitle !== lastSecPv) { lastSecPv = it.sectionTitle; secBan = '<div class="sol-a4-sec-bar" style="margin-top:10px;"><span>📂 ' + solverEscHtmlV8(lastSecPv) + '</span><span>' + solverEscHtmlV8(it.sectionContext || '') + '</span></div>'; }
      const headTag = it.topicTag || it.groupSummary || '';
      const qHead = '<div class="sol-a4-qhead" id="solA4Q_' + it.qNum + '"><span>CÂU ' + it.qNum + ' — KEY: ' + solverEscHtmlV8(it.answer || '') + ' &nbsp;|&nbsp; <span style="font-weight:700;font-size:0.9em;">' + solverEscHtmlV8(headTag) + '</span></span>' +
        (cfg.showTier1 ? '<a onclick="document.getElementById(\'solA4TopMatrix\')?.scrollIntoView({behavior:\'smooth\'})">[↑ Bảng ĐA]</a>' : '') + '</div>';
      let body = '';
      if (it.type === 'transformation') {
        body = '<div style="border:1px solid #000;border-top:none;padding:7px 9px;line-height:1.45;">' +
          '<div><b>• Đề gốc:</b> ' + solverEscHtmlV8(it.originalSentence || it.origStem || '') + '</div>' +
          '<div style="margin-top:3px;background:#f1f5f9;padding:4px 7px;border-left:3px solid #000;"><b>★ Đáp án chuẩn:</b> ' + solverEscHtmlV8(it.bestAnswer || it.answer || '') +
            ((it.altAnswers?.length) ? ' &nbsp;|&nbsp; <i>Tương đương:</i> ' + solverEscHtmlV8(it.altAnswers.join(' / ')) : '') + '</div>' +
          '<div style="margin-top:3px;"><b>• Công thức:</b> ' + solverEscHtmlV8(it.formulaBridge || '') + '</div>' +
          ((it.stepByStep?.length) ? '<div style="margin-top:2px;"><b>• Biến đổi:</b> ' + solverEscHtmlV8(it.stepByStep.join(' => ')) + '</div>' : '') +
          (it.commonTrap ? '<div style="margin-top:2px;"><b>• [!] Bẫy hay sai:</b> ' + solverEscHtmlV8(it.commonTrap) + '</div>' : '') +
          ((it.expansionExamples?.length) ? '<div style="margin-top:2px;"><b>• Mở rộng:</b> ' + solverEscHtmlV8(it.expansionExamples.join(' | ')) + '</div>' : '') + '</div>';
      } else {
        const isPhonStress = (it.type === 'phonetics' || it.type === 'stress');
        const stemBar = (!isPhonStress && it.stemWithCue) ? '<div style="border:1px solid #000;border-top:none;padding:4px 8px;background:#f8fafc;"><b>Đề bài:</b> ' + solverEscHtmlV8(it.stemWithCue) + '</div>' : '';
        if (cfg.layoutMode === 'vertical') {
          const vBlocks = ['A', 'B', 'C', 'D'].map(k => {
            const o = it.options?.[k] || {};
            const isAns = (k === it.answer);
            const ruleTxt = isPhonStress ? applySolverTermDedupV82(o.rule || '', seenTerms, cfg.dedupTerms) : (o.rule || '');
            const hasExc = Boolean(o.exceptionRule && !/^không có/i.test(o.exceptionRule));
            const showBre = isPhonStress && (!cfg.hideSameBre || isRealBreAmeDiffV82(o.breVsAme));
            return '<div class="sol-a4-vert-opt ' + (isAns ? 'row-ans' : '') + '">' +
              '<div>' + (isAns ? '<span class="sol-a4-badge-bw">★ ĐÁP ÁN</span> ' : '') + '<b>' + k + '. ' + (isPhonStress ? renderSolverWordHighlightHtmlV82(o, it.type) : solverEscHtmlV8(o.displayWord || '')) + '</b> ' + solverEscHtmlV8(o.ipa || '') + (isPhonStress ? (' <b>(' + solverEscHtmlV8(o.targetSound || '?') + ')</b>') : '') + '</div>' +
              '<div style="padding-left:14px;">+ <b>' + (isPhonStress ? 'QUY LUẬT' : 'PHÂN TÍCH') + ':</b> ' + solverEscHtmlV8(ruleTxt) + '</div>' +
              ((o.examples5?.length) ? '<div style="padding-left:14px;">+ <b>' + (isPhonStress ? '5 VÍ DỤ: ' : '') + '</b>' + solverEscHtmlV8(o.examples5.join(', ')) + '</div>' : '') +
              (hasExc ? '<div style="padding-left:14px;">+ <b>[!] MỞ RỘNG / NGOẠI LỆ:</b> ' + solverEscHtmlV8(o.exceptionRule) + (o.exceptionWords?.length ? ' => <b>' + solverEscHtmlV8(o.exceptionWords.join(', ')) + '</b>' : '') + '</div>' : '') +
              (showBre ? '<div style="padding-left:14px;">+ <b>BrE vs AmE:</b> ' + solverEscHtmlV8(o.breVsAme || '') + '</div>' : '') + '</div>';
          }).join('');
          body = stemBar + '<div class="sol-a4-vert-wrap">' + vBlocks + '</div>';
        } else {
          const rows = ['A', 'B', 'C', 'D'].map(k => {
            const o = it.options?.[k] || {};
            const isAns = (k === it.answer);
            const ruleTxt = isPhonStress ? applySolverTermDedupV82(o.rule || '', seenTerms, cfg.dedupTerms) : (o.rule || '');
            const hasExc = Boolean(o.exceptionRule && !/^không có/i.test(o.exceptionRule));
            const showBre = isPhonStress && (!cfg.hideSameBre || isRealBreAmeDiffV82(o.breVsAme));
            return '<tr class="' + (isAns ? 'row-ans' : '') + '"><td class="c-left">' +
              (isAns ? '<div><span class="sol-a4-badge-bw">★ ĐÁP ÁN</span></div>' : '') +
              '<div style="font-weight:900;">' + k + '. ' + (isPhonStress ? renderSolverWordHighlightHtmlV82(o, it.type) : solverEscHtmlV8(o.displayWord || '')) + '</div>' +
              (o.ipa ? '<div style="font-size:0.9em;">' + solverEscHtmlV8(o.ipa) + '</div>' : '') +
              (isPhonStress ? '<div style="margin-top:2px;font-weight:800;font-size:0.9em;">' + (it.type === 'stress' ? 'Trọng âm: ' : 'Âm xét: ') + solverEscHtmlV8(o.targetSound || '?') + '</div>' : '') + '</td>' +
              '<td><div><b>• ' + (isPhonStress ? 'Quy luật' : 'Phân tích') + ':</b> ' + solverEscHtmlV8(ruleTxt) + '</div>' +
              ((o.examples5?.length) ? '<div><b>• ' + (isPhonStress ? '5 Ví dụ: ' : '') + '</b>' + solverEscHtmlV8(o.examples5.join(', ')) + '</div>' : '') +
              (hasExc ? '<div><b>• [!] ' + (isPhonStress ? 'Ngoại lệ' : 'Mở rộng') + ':</b> ' + solverEscHtmlV8(o.exceptionRule) + (o.exceptionWords?.length ? ' => <b>' + solverEscHtmlV8(o.exceptionWords.join(', ')) + '</b>' : '') + '</div>' : '') +
              (showBre ? '<div><b>• BrE vs AmE:</b> ' + solverEscHtmlV8(o.breVsAme || '') + '</div>' : '') + '</td></tr>';
          }).join('');
          body = stemBar + '<table class="sol-a4-2col"><tbody>' + rows + '</tbody></table>';
        }
      }
      const note = (cfg.showExpand && it.quickExpandNote) ? '<div class="sol-a4-expand-line"><b>💡 MỞ RỘNG GIẢNG NHANH:</b> ' + solverEscHtmlV8(it.quickExpandNote) + '</div>' : '<div style="height:6px;"></div>';
      return secBan + qHead + body + note;
    }).join('');

    sheets.push(
      '<div class="sol-a4-sheet" style="font-size:' + fsPx + ';">' +
        '<div class="sol-a4-hdr"><span>TIẾNG ANH ' + gradeCode + ' — ' + solverEscHtmlV8(rawTitle) + '</span><span>BaiGiaiDenRoi.com</span></div>' +
        '<div class="sol-a4-sec-bar"><span>TẦNG 2 — CHI TIẾT TỪNG CÂU (' + items.length + ' CÂU • ' + (cfg.layoutMode === 'vertical' ? 'DỌC' : '2 CỘT') + ')</span><span>TRANG 2+</span></div>' +
        qBlocks + '</div>'
    );

    if (cfg.showTier3) {
      rebuildSolverMasterVaultV81();
      const excs = solverPhase2StateV81.masterExceptions || [];
      const gls = solverPhase2StateV81.masterGlossary || [];
      const excRows = excs.length
        ? excs.map((ex, i) => '<tr><td style="text-align:center;font-weight:800;width:34px;">' + (i + 1) + '</td><td style="width:38%;">' + solverEscHtmlV8(ex.rule) + ' <i>(' + solverEscHtmlV8(ex.refs) + ')</i></td><td><b>' + solverEscHtmlV8(ex.words.join(', ')) + '</b></td></tr>').join('')
        : '<tr><td colspan="3" style="text-align:center;color:#475569;">(Không có ngoại lệ / bẫy thi đặc biệt)</td></tr>';
      const glsRows = gls.length
        ? gls.map(g => '<tr><td style="width:24%;font-weight:800;">' + solverEscHtmlV8(g.term) + '</td><td>' + solverEscHtmlV8(g.def) + '</td><td style="width:26%;">' + solverEscHtmlV8(g.examples) + '</td></tr>').join('')
        : '<tr><td colspan="3" style="text-align:center;color:#475569;">(Đã giải nghĩa trực tiếp trong từng câu)</td></tr>';
      sheets.push(
        '<div class="sol-a4-sheet" style="font-size:' + fsPx + ';">' +
          '<div class="sol-a4-hdr"><span>TIẾNG ANH ' + gradeCode + ' — ' + solverEscHtmlV8(rawTitle) + '</span><span>BaiGiaiDenRoi.com</span></div>' +
          '<div class="sol-a4-sec-bar"><span>TẦNG 3 — KHO TỔNG HỢP NGOẠI LỆ, BẪY THI &amp; CÔNG THỨC TOÀN ĐỀ</span><span>TRANG CHỐT</span></div>' +
          '<div style="font-weight:900;margin:6px 0 4px 0;">1. BẢNG VÀNG NGOẠI LỆ &amp; BẪY THI (' + excs.length + ' NHÓM)</div>' +
          '<table class="sol-a4-matrix" style="font-size:' + fsPx + ';"><thead><tr><th>#</th><th>Quy tắc / Dấu hiệu bẫy</th><th>Cả họ từ / Cụm mở rộng</th></tr></thead><tbody>' + excRows + '</tbody></table>' +
          '<div style="font-weight:900;margin:10px 0 4px 0;">2. TỪ ĐIỂN THUẬT NGỮ &amp; CÔNG THỨC (' + gls.length + ' MỤC)</div>' +
          '<table class="sol-a4-matrix" style="font-size:' + fsPx + ';"><thead><tr><th>Thuật ngữ / Công thức</th><th>Định nghĩa ngắn gọn</th><th>Ví dụ mẫu</th></tr></thead><tbody>' + glsRows + '</tbody></table>' +
        '</div>'
      );
    }

    stage.innerHTML = sheets.join('');
    const plainTa = document.getElementById('solverPlainTextArea');
    if (plainTa && document.getElementById('solverPlainTextDrawer')?.style.display === 'block') plainTa.value = buildSolverPlainTextV82();
    if (showToastFlag) showToast('🔄 Đã làm mới Preview A4 (' + items.length + ' câu • đủ 3 Tầng)!', 'success');
  };

  window.buildSolverTeacherDocxBlobV82 = async function() {
    const items = getSortedSolvedItemsV81();
    if (!items.length) throw new Error('Chưa có câu đã giải để xuất Key Giáo Viên!');
    const cfg = getSolverPrintConfigV82();
    const fs = cfg.fontSizePt;
    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const rawTitle = (document.getElementById('solverTitleInput')?.value || 'DE_BAI_TAP').trim().replace(/_/g, ' ').toUpperCase();
    const totalW = 10772;
    const seenTerms = new Set();
    const parts = [];

    parts.push('<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="40"/></w:pPr><w:bookmarkStart w:id="1" w:name="SOLVER_TOP_MATRIX"/>' +
      makeRunXmlV78(rawTitle + ' — KEY GIÁO VIÊN CHI TIẾT', { font: 'Arial', sizePt: 14.5, bold: true, color: '000000' }) + '<w:bookmarkEnd w:id="1"/></w:p>');

    if (cfg.showTier1) {
      const mCols = [900, 3200, 2200, 4472];
      const hdr = '<w:tr><w:trPr><w:tblHeader/></w:trPr>' +
        [['Câu', 900], ['Đáp án chuẩn', 3200], ['Chủ điểm', 2200], ['Tóm tắt / Công thức', 4472]].map(([lbl, w]) =>
          '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="000000"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p><w:pPr><w:spacing w:before="20" w:after="20"/></w:pPr>' + makeRunXmlV78(lbl, { font: 'Arial', sizePt: 9, bold: true, color: 'FFFFFF' }) + '</w:p></w:tc>'
        ).join('') + '</w:tr>';
      const mRows = items.map(it =>
        '<w:tr><w:trPr><w:cantSplit/></w:trPr>' +
        '<w:tc><w:tcPr><w:tcW w:w="900" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="15" w:after="15"/></w:pPr><w:hyperlink w:anchor="SOLVER_Q_' + it.qNum + '">' + makeRunXmlV78('Q' + it.qNum, { font: 'Arial', sizePt: 9, bold: true, underline: true, color: '000000' }) + '</w:hyperlink></w:p></w:tc>' +
        '<w:tc><w:tcPr><w:tcW w:w="3200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p><w:pPr><w:spacing w:before="15" w:after="15"/></w:pPr>' + makeRunXmlV78(it.answer || '', { font: 'Arial', sizePt: 9, bold: true, color: '000000' }) + '</w:p></w:tc>' +
        '<w:tc><w:tcPr><w:tcW w:w="2200" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p><w:pPr><w:spacing w:before="15" w:after="15"/></w:pPr>' + makeRunXmlV78(it.topicTag || (it.type === 'stress' ? 'Trọng âm' : 'Phát âm'), { font: 'Arial', sizePt: 8.8, color: '000000' }) + '</w:p></w:tc>' +
        '<w:tc><w:tcPr><w:tcW w:w="4472" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p><w:pPr><w:spacing w:before="15" w:after="15"/></w:pPr>' + makeRunXmlV78(it.type === 'transformation' ? (it.formulaBridge || '') : (it.groupSummary || ''), { font: 'Arial', sizePt: 8.8, color: '000000' }) + '</w:p></w:tc></w:tr>'
      ).join('');
      parts.push(makeFixedTblXmlV11(totalW, mCols, hdr + mRows) + '<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    }

    let lastSecDoc = '';
    if (window.solverCtrlV13) solverCtrlV13.start('export', 'B4 Đóng gói Key Giáo Viên (.DOCX)', items.length);
    for (let _di = 0; _di < items.length; _di++) {
      const it = items[_di];
      if (_di % 20 === 0 && window.solverCtrlV13) { solverCtrlV13.progress(_di, items.length); await solverCtrlV13.waitGate('export'); }
      if (it.sectionTitle && it.sectionTitle !== lastSecDoc) { lastSecDoc = it.sectionTitle; parts.push('<w:p><w:pPr><w:shd w:val="clear" w:color="auto" w:fill="E2E8F0"/><w:spacing w:before="140" w:after="50"/><w:keepNext/></w:pPr>' + makeRunXmlV78('📂 ' + lastSecDoc + (it.sectionContext ? ('  |  ' + it.sectionContext) : ''), { font: 'Arial', sizePt: Math.max(10, fs + 0.5), bold: true, color: '000000' }) + '</w:p>'); }
      const bmId = 100 + Number(it.qNum || 0);
      parts.push('<w:p><w:pPr><w:pStyle w:val="Heading2"/><w:shd w:val="clear" w:color="auto" w:fill="000000"/><w:tabs><w:tab w:val="right" w:pos="' + (totalW - 120) + '"/></w:tabs><w:spacing w:before="110" w:after="0"/><w:keepNext/></w:pPr>' +
        '<w:bookmarkStart w:id="' + bmId + '" w:name="SOLVER_Q_' + it.qNum + '"/>' +
        makeRunXmlV78(' C' + it.qNum + ' [' + String(it.answer || '').slice(0, 35) + ']  |  ' + (it.topicTag || it.groupSummary || ''), { font: 'Arial', sizePt: Math.max(9.5, fs), bold: true, color: 'FFFFFF' }) +
        '<w:bookmarkEnd w:id="' + bmId + '"/>' +
        (cfg.showTier1 ? ('<w:r><w:tab/></w:r><w:hyperlink w:anchor="SOLVER_TOP_MATRIX">' + makeRunXmlV78('[↑ Bảng ĐA]', { font: 'Arial', sizePt: 8.5, bold: true, underline: true, color: 'FFFFFF' }) + '</w:hyperlink>') : '') + '</w:p>');

      if (it.type === 'transformation') {
        const rowsT = [
          '• Đề gốc: ' + (it.originalSentence || it.origStem || ''),
          '★ ĐÁP ÁN CHUẨN: ' + (it.bestAnswer || it.answer || '') + ((it.altAnswers?.length) ? '  |  Tương đương: ' + it.altAnswers.join(' / ') : ''),
          '• Công thức: ' + (it.formulaBridge || '')
        ];
        if (it.stepByStep?.length) rowsT.push('• Biến đổi: ' + it.stepByStep.join('  =>  '));
        if (it.commonTrap) rowsT.push('• [!] Bẫy hay sai: ' + it.commonTrap);
        if (it.expansionExamples?.length) rowsT.push('• Mở rộng: ' + it.expansionExamples.join('  |  '));
        parts.push(makeFixedTblXmlV11(totalW, [totalW], '<w:tr><w:trPr><w:cantSplit/></w:trPr><w:tc><w:tcPr><w:tcW w:w="' + totalW + '" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr>' +
          rowsT.map((ln, idx) => '<w:p><w:pPr><w:spacing w:before="20" w:after="20"/></w:pPr>' + makeRunXmlV78(ln, { font: 'Arial', sizePt: fs, bold: idx === 1 || idx === 2, color: '000000' }) + '</w:p>').join('') + '</w:tc></w:tr>'));
      } else {
        const isPhonStress = (it.type === 'phonetics' || it.type === 'stress');
        if (!isPhonStress && it.stemWithCue) {
          parts.push('<w:p><w:pPr><w:spacing w:before="30" w:after="25"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:pPr>' + makeRunXmlV78('Đề bài: ', { font: 'Arial', sizePt: fs, bold: true, color: '000000' }) + makeRunXmlV78(it.stemWithCue, { font: 'Arial', sizePt: fs, color: '000000' }) + '</w:p>');
        }
        const trs = ['A', 'B', 'C', 'D'].map(k => {
          const o = it.options?.[k] || {};
          const isAns = (k === it.answer);
          const shd = isAns ? '<w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>' : '';
          const ruleTxt = isPhonStress ? applySolverTermDedupV82(o.rule || '', seenTerms, cfg.dedupTerms) : (o.rule || '');
          const hasExc = Boolean(o.exceptionRule && !/^không có/i.test(o.exceptionRule));
          const showBre = isPhonStress && (!cfg.hideSameBre || isRealBreAmeDiffV82(o.breVsAme));
          const wordRuns = isPhonStress
            ? makeSolverWordRunsXmlV82(o, it.type, { font: 'Arial', sizePt: fs, bold: isAns, color: '000000' })
            : makeRunXmlV78(o.displayWord || '', { font: 'Arial', sizePt: fs, bold: isAns, color: '000000' });

          if (cfg.layoutMode === 'vertical') {
            return '<w:tr><w:trPr><w:cantSplit/></w:trPr><w:tc><w:tcPr><w:tcW w:w="' + totalW + '" w:type="dxa"/>' + shd + CELL_BORDERS_XML + '</w:tcPr>' +
              '<w:p><w:pPr><w:spacing w:before="15" w:after="10"/></w:pPr>' + makeRunXmlV78((isAns ? '★ ' : '') + k + '. ', { font: 'Arial', sizePt: fs, bold: true, color: '000000' }) + wordRuns + makeRunXmlV78((o.ipa ? '  ' + o.ipa : '') + (isPhonStress ? '  (' + (o.targetSound || '?') + ')' : ''), { font: 'Arial', sizePt: fs, bold: isAns, color: '000000' }) + '</w:p>' +
              '<w:p><w:pPr><w:spacing w:before="0" w:after="10"/><w:ind w:left="220"/></w:pPr>' + makeRunXmlV78('+ ' + ruleTxt, { font: 'Arial', sizePt: fs, color: '000000' }) + '</w:p>' +
              ((o.examples5?.length) ? '<w:p><w:pPr><w:spacing w:before="0" w:after="10"/><w:ind w:left="220"/></w:pPr>' + makeRunXmlV78('+ ' + (isPhonStress ? '5 Ví dụ: ' : '') + o.examples5.join(', '), { font: 'Arial', sizePt: fs - 0.2, italic: true, color: '000000' }) + '</w:p>' : '') +
              (hasExc ? '<w:p><w:pPr><w:spacing w:before="0" w:after="10"/><w:ind w:left="220"/></w:pPr>' + makeRunXmlV78('+ [!] ' + o.exceptionRule + (o.exceptionWords?.length ? ' => ' + o.exceptionWords.join(', ') : ''), { font: 'Arial', sizePt: fs - 0.2, bold: true, color: '000000' }) + '</w:p>' : '') +
              (showBre ? '<w:p><w:pPr><w:spacing w:before="0" w:after="10"/><w:ind w:left="220"/></w:pPr>' + makeRunXmlV78('+ BrE vs AmE: ' + o.breVsAme, { font: 'Arial', sizePt: fs - 0.3, color: '000000' }) + '</w:p>' : '') +
            '</w:tc></w:tr>';
          }
          return '<w:tr><w:trPr><w:cantSplit/></w:trPr>' +
            '<w:tc><w:tcPr><w:tcW w:w="2600" w:type="dxa"/>' + shd + CELL_BORDERS_XML + '</w:tcPr>' +
              '<w:p><w:pPr><w:spacing w:before="15" w:after="10"/></w:pPr>' + makeRunXmlV78((isAns ? '★ ' : '') + k + '. ', { font: 'Arial', sizePt: fs, bold: true, color: '000000' }) + wordRuns + '</w:p>' +
              (o.ipa ? '<w:p><w:pPr><w:spacing w:before="0" w:after="10"/></w:pPr>' + makeRunXmlV78(o.ipa + (isPhonStress ? ' (' + (o.targetSound || '?') + ')' : ''), { font: 'Arial', sizePt: fs - 0.4, bold: isAns, color: '000000' }) + '</w:p>' : '') + '</w:tc>' +
            '<w:tc><w:tcPr><w:tcW w:w="8172" w:type="dxa"/>' + shd + CELL_BORDERS_XML + '</w:tcPr>' +
              '<w:p><w:pPr><w:spacing w:before="15" w:after="12"/></w:pPr>' + makeRunXmlV78('• ' + ruleTxt, { font: 'Arial', sizePt: fs, color: '000000' }) + '</w:p>' +
              ((o.examples5?.length) ? '<w:p><w:pPr><w:spacing w:before="0" w:after="12"/></w:pPr>' + makeRunXmlV78('• ' + (isPhonStress ? '5 Ví dụ: ' : '') + o.examples5.join(', '), { font: 'Arial', sizePt: fs - 0.2, italic: true, color: '000000' }) + '</w:p>' : '') +
              (hasExc ? '<w:p><w:pPr><w:spacing w:before="0" w:after="12"/></w:pPr>' + makeRunXmlV78('• [!] ' + o.exceptionRule + (o.exceptionWords?.length ? ' => ' + o.exceptionWords.join(', ') : ''), { font: 'Arial', sizePt: fs - 0.2, bold: true, color: '000000' }) + '</w:p>' : '') +
              (showBre ? '<w:p><w:pPr><w:spacing w:before="0" w:after="12"/></w:pPr>' + makeRunXmlV78('• BrE vs AmE: ' + o.breVsAme, { font: 'Arial', sizePt: fs - 0.3, color: '000000' }) + '</w:p>' : '') +
            '</w:tc></w:tr>';
        }).join('');
        parts.push(makeFixedTblXmlV11(totalW, cfg.layoutMode === 'vertical' ? [totalW] : [2600, 8172], trs));
      }
      if (cfg.showExpand && it.quickExpandNote) {
        parts.push('<w:p><w:pPr><w:spacing w:before="20" w:after="60"/></w:pPr>' + makeRunXmlV78('💡 Mở rộng giảng nhanh: ', { font: 'Arial', sizePt: fs - 0.3, bold: true, color: '000000' }) + makeRunXmlV78(it.quickExpandNote, { font: 'Arial', sizePt: fs - 0.3, italic: true, color: '000000' }) + '</w:p>');
      }
    }
    if (window.solverCtrlV13) solverCtrlV13.progress(items.length, items.length, 'B4 Nén file Word (.DOCX)...');

    if (cfg.showTier3) {
      rebuildSolverMasterVaultV81();
      const excs = solverPhase2StateV81.masterExceptions || [];
      const gls = solverPhase2StateV81.masterGlossary || [];
      if (excs.length || gls.length) {
        parts.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p><w:p><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr>' + makeRunXmlV78('TẦNG 3 — KHO TỔNG HỢP NGOẠI LỆ, BẪY THI & CÔNG THỨC TOÀN ĐỀ', { font: 'Arial', sizePt: 12, bold: true, color: '000000' }) + '</w:p>');
        if (excs.length) {
          const eRows = excs.map((ex, i) => '<w:tr><w:trPr><w:cantSplit/></w:trPr>' +
            '<w:tc><w:tcPr><w:tcW w:w="600" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p>' + makeRunXmlV78(String(i + 1), { font: 'Arial', sizePt: fs - 0.2, bold: true }) + '</w:p></w:tc>' +
            '<w:tc><w:tcPr><w:tcW w:w="4000" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p>' + makeRunXmlV78(ex.rule + ' (' + ex.refs + ')', { font: 'Arial', sizePt: fs - 0.2 }) + '</w:p></w:tc>' +
            '<w:tc><w:tcPr><w:tcW w:w="6172" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p>' + makeRunXmlV78(ex.words.join(', '), { font: 'Arial', sizePt: fs - 0.2, bold: true }) + '</w:p></w:tc></w:tr>').join('');
          parts.push(makeFixedTblXmlV11(totalW, [600, 4000, 6172], eRows));
        }
        if (gls.length) {
          parts.push('<w:p><w:pPr><w:spacing w:before="120" w:after="40"/></w:pPr>' + makeRunXmlV78('TỪ ĐIỂN THUẬT NGỮ & CÔNG THỨC:', { font: 'Arial', sizePt: 10.5, bold: true, color: '000000' }) + '</w:p>');
          const gRows = gls.map(g => '<w:tr><w:trPr><w:cantSplit/></w:trPr>' +
            '<w:tc><w:tcPr><w:tcW w:w="2600" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p>' + makeRunXmlV78(g.term, { font: 'Arial', sizePt: fs - 0.2, bold: true }) + '</w:p></w:tc>' +
            '<w:tc><w:tcPr><w:tcW w:w="5200" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p>' + makeRunXmlV78(g.def, { font: 'Arial', sizePt: fs - 0.2 }) + '</w:p></w:tc>' +
            '<w:tc><w:tcPr><w:tcW w:w="2972" w:type="dxa"/>' + CELL_BORDERS_XML + '</w:tcPr><w:p>' + makeRunXmlV78(g.examples || '', { font: 'Arial', sizePt: fs - 0.3, italic: true }) + '</w:p></w:tc></w:tr>').join('');
          parts.push(makeFixedTblXmlV11(totalW, [2600, 5200, 2972], gRows));
        }
      }
    }
    return packageSolverOoxmlDocxV82(parts.join(''), 'TIẾNG ANH ' + gradeCode + ' — KEY GIÁO VIÊN (' + rawTitle + ')', 'Website/Youtube: BaiGiaiDenRoi.com');
  };

  window.buildSolverStudentExamDocxBlobV82 = async function() {
    const qs = (solverStateV8.questions || []).filter(q => !q.excluded);
    const fallbackItems = getSortedSolvedItemsV81();
    const list = qs.length ? qs : fallbackItems;
    if (!list.length) throw new Error('Chưa có danh sách câu hỏi để xuất Đề Sạch Học Sinh!');

    const gradeCode = document.getElementById('solverGradeSelect')?.value || 'L9';
    const rawTitle = (document.getElementById('solverTitleInput')?.value || 'DE_BAI_TAP').trim().replace(/_/g, ' ').toUpperCase();
    const parts = [
      '<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="30"/></w:pPr>' + makeRunXmlV78(rawTitle, { font: 'Arial', sizePt: 15, bold: true }) + '</w:p>',
      '<w:p><w:pPr><w:spacing w:before="20" w:after="100"/><w:tabs><w:tab w:val="right" w:pos="10772"/></w:tabs></w:pPr>' +
        makeRunXmlV78('Họ và tên: ...........................................................   Lớp: ...............', { font: 'Arial', sizePt: 10.5, bold: true }) +
        '<w:r><w:tab/></w:r>' + makeRunXmlV78('Điểm: ......... / ' + list.length, { font: 'Arial', sizePt: 10.5, bold: true }) + '</w:p>'
    ];

    const renderOptRuns = (rawOpt, qType) => {
      const s = String(typeof rawOpt === 'string' ? rawOpt : (rawOpt?.rawWord || rawOpt?.displayWord || '')).trim();
      if (qType === 'phonetics' && /<u>[\s\S]+?<\/u>/i.test(s)) {
        return s.split(/(<u>[\s\S]*?<\/u>)/gi).map(seg => {
          if (!seg) return '';
          const m = seg.match(/^<u>([\s\S]*?)<\/u>$/i);
          return m ? makeRunXmlV78(m[1], { font: 'Arial', sizePt: 11, underline: true }) : makeRunXmlV78(seg, { font: 'Arial', sizePt: 11 });
        }).join('');
      }
      return makeRunXmlV78(s.replace(/<\/?u>/gi, ''), { font: 'Arial', sizePt: 11 });
    };

    const RUBRICS = {
      phonetics: 'Mark the letter A, B, C, or D to indicate the word whose underlined part differs from the other three in pronunciation:',
      stress: 'Mark the letter A, B, C, or D to indicate the word that differs from the other three in the position of primary stress:',
      grammar_vocab: 'Mark the letter A, B, C, or D to indicate the correct answer to each of the following questions:',
      transformation: 'Rewrite each of the following sentences / Supply the correct form of the word in brackets:'
    };

    let lastType = '', lastSecStu = '';
    list.forEach(q => {
      const qt = q.type || 'phonetics';
      if (q.sectionTitle && q.sectionTitle !== lastSecStu) {
        lastSecStu = q.sectionTitle;
        parts.push('<w:p><w:pPr><w:spacing w:before="110" w:after="45"/><w:keepNext/></w:pPr>' + makeRunXmlV78(lastSecStu, { font: 'Arial', sizePt: 11, bold: true }) + '</w:p>');
        if (q.sectionContext) parts.push('<w:p><w:pPr><w:spacing w:before="0" w:after="45"/></w:pPr>' + makeRunXmlV78(q.sectionContext, { font: 'Arial', sizePt: 10.5, bold: true, italic: true }) + '</w:p>');
      } else if (!q.sectionTitle && qt !== lastType) {
        lastType = qt;
        parts.push('<w:p><w:pPr><w:spacing w:before="100" w:after="50"/><w:keepNext/></w:pPr>' + makeRunXmlV78(RUBRICS[qt] || RUBRICS.grammar_vocab, { font: 'Arial', sizePt: 11, bold: true, italic: true }) + '</w:p>');
      }
      if (qt === 'transformation') {
        const cleanStem = String(q.stem || q.origStem || q.originalSentence || '').trim();
        const cleanCue = String(q.cue || q.origCue || '').trim();
        parts.push(
          '<w:p><w:pPr><w:spacing w:before="45" w:after="20"/></w:pPr>' + makeRunXmlV78(q.qNum + '. ', { font: 'Arial', sizePt: 11, bold: true }) + makeRunXmlV78(cleanStem, { font: 'Arial', sizePt: 11 }) + '</w:p>' +
          '<w:p><w:pPr><w:spacing w:before="0" w:after="55"/><w:ind w:left="240"/></w:pPr>' + makeRunXmlV78('→ ' + (cleanCue ? cleanCue + ' ' : '') + '..........................................................................................................', { font: 'Arial', sizePt: 11 }) + '</w:p>'
        );
      } else {
        const o = q.options || {};
        const txt = (k) => String(typeof o[k] === 'string' ? o[k] : (o[k]?.rawWord || o[k]?.displayWord || '')).replace(/<\/?u>/gi, '').trim();
        if (qt === 'grammar_vocab') {
          const cleanStem = String(q.stem || q.origStem || '').trim();
          parts.push('<w:p><w:pPr><w:spacing w:before="45" w:after="15"/><w:keepNext/></w:pPr>' + makeRunXmlV78(q.qNum + '. ', { font: 'Arial', sizePt: 11, bold: true }) + makeRunXmlV78(cleanStem, { font: 'Arial', sizePt: 11 }) + '</w:p>');
          const maxLen = Math.max(txt('A').length, txt('B').length, txt('C').length, txt('D').length);
          if (maxLen <= 14) {
            parts.push('<w:p><w:pPr><w:spacing w:before="0" w:after="40"/><w:tabs><w:tab w:val="left" w:pos="240"/><w:tab w:val="left" w:pos="2900"/><w:tab w:val="left" w:pos="5560"/><w:tab w:val="left" w:pos="8220"/></w:tabs></w:pPr>' +
              '<w:r><w:tab/></w:r>' + makeRunXmlV78('A. ' + txt('A'), { font: 'Arial', sizePt: 10.8 }) +
              '<w:r><w:tab/></w:r>' + makeRunXmlV78('B. ' + txt('B'), { font: 'Arial', sizePt: 10.8 }) +
              '<w:r><w:tab/></w:r>' + makeRunXmlV78('C. ' + txt('C'), { font: 'Arial', sizePt: 10.8 }) +
              '<w:r><w:tab/></w:r>' + makeRunXmlV78('D. ' + txt('D'), { font: 'Arial', sizePt: 10.8 }) + '</w:p>');
          } else if (maxLen <= 34) {
            parts.push('<w:p><w:pPr><w:spacing w:before="0" w:after="12"/><w:tabs><w:tab w:val="left" w:pos="240"/><w:tab w:val="left" w:pos="5560"/></w:tabs></w:pPr><w:r><w:tab/></w:r>' + makeRunXmlV78('A. ' + txt('A'), { font: 'Arial', sizePt: 10.8 }) + '<w:r><w:tab/></w:r>' + makeRunXmlV78('B. ' + txt('B'), { font: 'Arial', sizePt: 10.8 }) + '</w:p>' +
              '<w:p><w:pPr><w:spacing w:before="0" w:after="40"/><w:tabs><w:tab w:val="left" w:pos="240"/><w:tab w:val="left" w:pos="5560"/></w:tabs></w:pPr><w:r><w:tab/></w:r>' + makeRunXmlV78('C. ' + txt('C'), { font: 'Arial', sizePt: 10.8 }) + '<w:r><w:tab/></w:r>' + makeRunXmlV78('D. ' + txt('D'), { font: 'Arial', sizePt: 10.8 }) + '</w:p>');
          } else {
            ['A', 'B', 'C', 'D'].forEach((k, ki) => {
              parts.push('<w:p><w:pPr><w:spacing w:before="0" w:after="' + (ki === 3 ? '40' : '12') + '"/><w:ind w:left="240"/></w:pPr>' + makeRunXmlV78(k + '. ' + txt(k), { font: 'Arial', sizePt: 10.8 }) + '</w:p>');
            });
          }
        } else {
          parts.push('<w:p><w:pPr><w:spacing w:before="25" w:after="35" w:line="250" w:lineRule="auto"/><w:tabs><w:tab w:val="left" w:pos="520"/><w:tab w:val="left" w:pos="3080"/><w:tab w:val="left" w:pos="5640"/><w:tab w:val="left" w:pos="8200"/></w:tabs></w:pPr>' +
            makeRunXmlV78(q.qNum + '.', { font: 'Arial', sizePt: 11, bold: true }) +
            '<w:r><w:tab/></w:r>' + makeRunXmlV78('A. ', { font: 'Arial', sizePt: 11, bold: true }) + renderOptRuns(o.A, qt) +
            '<w:r><w:tab/></w:r>' + makeRunXmlV78('B. ', { font: 'Arial', sizePt: 11, bold: true }) + renderOptRuns(o.B, qt) +
            '<w:r><w:tab/></w:r>' + makeRunXmlV78('C. ', { font: 'Arial', sizePt: 11, bold: true }) + renderOptRuns(o.C, qt) +
            '<w:r><w:tab/></w:r>' + makeRunXmlV78('D. ', { font: 'Arial', sizePt: 11, bold: true }) + renderOptRuns(o.D, qt) + '</w:p>');
        }
      }
    });
    return packageSolverOoxmlDocxV82(parts.join(''), 'TIẾNG ANH ' + gradeCode + ' — BÀI TẬP (' + rawTitle + ')', 'Website/Youtube: BaiGiaiDenRoi.com');
  };

  const _origExportDocxV82 = window.exportSolverDocxFilesV82;
  if (typeof _origExportDocxV82 === 'function') {
    window.exportSolverDocxFilesV82 = async function(mode) {
      try { await _origExportDocxV82(mode); }
      finally { if (window.solverCtrlV13) solverCtrlV13.finish(false); }
    };
  }
  window.ELT_SOLVER_EXPORT_V13_READY = true;
})();
