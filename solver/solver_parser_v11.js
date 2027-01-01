// =========================================================================================
// ELT STUDIO 2027 V10.11.0 — SOLVER MODULE 1: DOCX + UNIVERSAL MIXED-EXAM PARSER
// Fixes: S3-04 (Duplicate qNum overwrite), S3-07 (Word auto-numbering + 2/4/5-col tables),
//        S3-08 (Tight option regex + noise/footer filtering + mixed_auto TS10 mode)
// =========================================================================================
(function() {
  'use strict';

  const NOISE_LINE_RE = /^(?:===|---|page\s+\d+|trang\s+\d+(?:\s*\/\s*\d+)?|hết\.?|the\s+end\.?|---+\s*hết\s*---+|\*+\s*hết\s*\*+|sở\s+gd|phòng\s+gd|đề\s+(?:thi|kiểm\s+tra)|thời\s+gian\s+làm\s+bài|họ\s+và\s+tên|mã\s+đề|chú\s+ý\s*:)/i;
  const SECTION_STRESS_RE = /\b(?:primary\s+stress|main\s+stress|stress\s+pattern|position\s+of\s+(?:the\s+)?(?:primary|main)\s+stress|trọng\s+âm)\b/i;
  const SECTION_PHON_RE = /\b(?:underlined\s+part|pronunciation|differs?\s+from\s+the\s+other\s+three\s+in\s+pronunciation|phát\s+âm|gạch\s+chân)\b/i;
  const SECTION_TRANS_RE = /\b(?:rewrite|sentence\s+transformation|viết\s+lại\s+câu|word\s+form(?:ation)?|supply\s+the\s+correct\s+form|correct\s+form\s+of\s+the\s+word|cho\s+dạng\s+đúng|dạng\s+từ|complete\s+the\s+second\s+sentence|finish\s+each\s+of\s+the\s+following\s+sentences)\b/i;
  const SECTION_MCQ_RE = /\b(?:choose\s+the\s+(?:best|correct)\s+(?:answer|option|word)|multiple\s+choice|grammar\s+and\s+vocabulary|circle\s+the\s+letter|chọn\s+đáp\s+án\s+đúng|ngữ\s+pháp|từ\s+vựng)\b/i;

  function formatWordNumValV11(n, fmt) {
    const f = String(fmt || 'decimal').toLowerCase();
    if (f === 'upperletter') return String.fromCharCode(64 + Math.min(26, Math.max(1, n)));
    if (f === 'lowerletter') return String.fromCharCode(96 + Math.min(26, Math.max(1, n)));
    if (f === 'upperroman') {
      const m = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
      return m[n] || String(n);
    }
    return String(n);
  }

  function parseDocxNumberingFormatsV11(numXml) {
    const absFmt = {}, numToAbs = {};
    if (!numXml) return { absFmt, numToAbs };
    try {
      const dom = new DOMParser().parseFromString(numXml, 'application/xml');
      const absNodes = dom.getElementsByTagNameNS('*', 'abstractNum');
      for (let i = 0; i < absNodes.length; i++) {
        const aid = absNodes[i].getAttribute('w:abstractNumId') || absNodes[i].getAttribute('abstractNumId');
        if (!aid) continue;
        absFmt[aid] = {};
        const lvls = absNodes[i].getElementsByTagNameNS('*', 'lvl');
        for (let j = 0; j < lvls.length; j++) {
          const ilvl = lvls[j].getAttribute('w:ilvl') || lvls[j].getAttribute('ilvl') || '0';
          const nf = lvls[j].getElementsByTagNameNS('*', 'numFmt')[0];
          const lt = lvls[j].getElementsByTagNameNS('*', 'lvlText')[0];
          const st = lvls[j].getElementsByTagNameNS('*', 'start')[0];
          absFmt[aid][ilvl] = {
            fmt: nf ? (nf.getAttribute('w:val') || nf.getAttribute('val') || 'decimal') : 'decimal',
            lvlText: lt ? (lt.getAttribute('w:val') || lt.getAttribute('val') || '%1.') : '%1.',
            start: st ? Number(st.getAttribute('w:val') || st.getAttribute('val') || 1) : 1
          };
        }
      }
      const numNodes = dom.getElementsByTagNameNS('*', 'num');
      for (let i = 0; i < numNodes.length; i++) {
        const nid = numNodes[i].getAttribute('w:numId') || numNodes[i].getAttribute('numId');
        const ref = numNodes[i].getElementsByTagNameNS('*', 'abstractNumId')[0];
        if (nid && ref) numToAbs[nid] = ref.getAttribute('w:val') || ref.getAttribute('val') || '';
      }
    } catch (e) {}
    return { absFmt, numToAbs };
  }

  window.extractSolverDocxWithUnderlinesV8 = async function(file) {
    if (typeof JSZip === 'undefined') throw new Error('Thiếu thư viện JSZip để đọc file .DOCX!');
    const buf = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buf);
    const docXml = await zip.files['word/document.xml']?.async('text');
    if (!docXml) throw new Error('File Word không có word/document.xml hợp lệ!');
    const numXml = zip.files['word/numbering.xml'] ? await zip.files['word/numbering.xml'].async('text') : '';
    const numMeta = parseDocxNumberingFormatsV11(numXml);
    const numCounters = {};

    const dom = new DOMParser().parseFromString(docXml, 'application/xml');
    const body = dom.getElementsByTagNameNS('*', 'body')[0] || dom.documentElement;

    const readRunUnderlinedText = (rNode) => {
      const rPr = rNode.getElementsByTagNameNS('*', 'rPr')[0];
      let isU = false;
      if (rPr) {
        const uNode = rPr.getElementsByTagNameNS('*', 'u')[0];
        if (uNode) {
          const val = String(uNode.getAttribute('w:val') || uNode.getAttribute('val') || 'single').toLowerCase();
          if (val && val !== 'none') isU = true;
        }
      }
      let txt = '';
      const kids = rNode.childNodes || [];
      for (let i = 0; i < kids.length; i++) {
        const ch = kids[i], ln = ch.localName || '';
        if (ln === 't') txt += ch.textContent || '';
        else if (ln === 'tab') txt += '   ';
        else if (ln === 'br' || ln === 'cr') txt += '\n';
      }
      if (!txt) return '';
      if (isU && txt.trim()) {
        const lead = (txt.match(/^\s*/) || [''])[0];
        const trail = (txt.match(/\s*$/) || [''])[0];
        return lead + '<u>' + txt.trim() + '</u>' + trail;
      }
      return txt;
    };

    const getAutoNumberPrefix = (pNode) => {
      const pPr = pNode.getElementsByTagNameNS('*', 'pPr')[0];
      if (!pPr) return '';
      const numPr = pPr.getElementsByTagNameNS('*', 'numPr')[0];
      if (!numPr) return '';
      const nEl = numPr.getElementsByTagNameNS('*', 'numId')[0];
      const lEl = numPr.getElementsByTagNameNS('*', 'ilvl')[0];
      const nid = nEl ? (nEl.getAttribute('w:val') || nEl.getAttribute('val') || '') : '';
      if (!nid || nid === '0') return '';
      const ilvl = lEl ? (lEl.getAttribute('w:val') || lEl.getAttribute('val') || '0') : '0';
      const aid = numMeta.numToAbs[nid];
      const spec = (aid && numMeta.absFmt[aid] && numMeta.absFmt[aid][ilvl]) || { fmt: 'decimal', lvlText: '%1.', start: 1 };
      if (String(spec.fmt).toLowerCase() === 'bullet') return '';
      const cKey = nid + ':' + ilvl;
      numCounters[cKey] = (typeof numCounters[cKey] === 'number') ? (numCounters[cKey] + 1) : (spec.start || 1);
      Object.keys(numCounters).forEach(k => {
        if (k.startsWith(nid + ':') && Number(k.split(':')[1]) > Number(ilvl)) delete numCounters[k];
      });
      const valStr = formatWordNumValV11(numCounters[cKey], spec.fmt);
      const rendered = String(spec.lvlText || '%1.').replace(/%\d+/g, valStr).trim();
      return rendered ? (rendered + ' ') : '';
    };

    const readParagraph = (pNode) => {
      let out = '';
      const walk = (node) => {
        const kids = node.childNodes || [];
        for (let i = 0; i < kids.length; i++) {
          const ch = kids[i], ln = ch.localName || '';
          if (ln === 'r') out += readRunUnderlinedText(ch);
          else if (ln === 'hyperlink' || ln === 'ins' || ln === 'smartTag' || ln === 'sdt' || ln === 'sdtContent') walk(ch);
        }
      };
      walk(pNode);
      const bodyTxt = out.replace(/<\/u>(\s*)<u>/gi, '$1').replace(/<\/u><u>/gi, '').replace(/[ \t]{3,}/g, '   ').trim();
      if (!bodyTxt) return '';
      const prefix = getAutoNumberPrefix(pNode);
      if (prefix && !/^(?:Question\s+|Câu\s+|Q)?\d{1,3}\s*[.):]|^[A-D][.):]\s*/i.test(bodyTxt)) {
        return (prefix + bodyTxt).trim();
      }
      return bodyTxt;
    };

    const lines = [];
    const topKids = body.childNodes || [];
    for (let i = 0; i < topKids.length; i++) {
      const el = topKids[i], ln = el.localName || '';
      if (ln === 'p') {
        const line = readParagraph(el);
        if (line) lines.push(line);
      } else if (ln === 'tbl') {
        const rows = el.getElementsByTagNameNS('*', 'tr');
        for (let r = 0; r < rows.length; r++) {
          const cells = rows[r].getElementsByTagNameNS('*', 'tc');
          const cellTexts = [];
          for (let c = 0; c < cells.length; c++) {
            const ps = cells[c].getElementsByTagNameNS('*', 'p');
            const pArr = [];
            for (let pi = 0; pi < ps.length; pi++) {
              const pt = readParagraph(ps[pi]);
              if (pt) pArr.push(pt);
            }
            cellTexts.push(pArr.join(' ').trim());
          }
          const nonEmpty = cellTexts.filter(Boolean);
          if (!nonEmpty.length) continue;
          if (cellTexts.length === 5 && /^Q?\d{1,3}\.?$/i.test(cellTexts[0])) {
            lines.push('| ' + cellTexts.join(' | ') + ' |');
          } else if (nonEmpty.some(c => /^(?:[A-D]|[a-d])[.):]\s*\S/.test(c))) {
            lines.push(nonEmpty.join('   '));
          } else if (cellTexts.length === 4 && nonEmpty.length === 4 && nonEmpty.every(c => c.length <= 45)) {
            lines.push('A. ' + cellTexts[0] + '   B. ' + cellTexts[1] + '   C. ' + cellTexts[2] + '   D. ' + cellTexts[3]);
          } else {
            lines.push(nonEmpty.join('   '));
          }
        }
      }
    }

    const embeddedImages = [];
    const mediaKeys = Object.keys(zip.files)
      .filter(k => /^word\/media\/.+\.(png|jpe?g|webp|bmp)$/i.test(k))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    for (let mi = 0; mi < mediaKeys.length; mi++) {
      try {
        const u8 = await zip.files[mediaKeys[mi]].async('uint8array');
        if (u8.length < 4000) continue;
        const ext = (mediaKeys[mi].match(/\.([^.]+)$/) || ['', 'png'])[1].toLowerCase();
        const mime = (ext === 'jpg' || ext === 'jpeg') ? 'image/jpeg' : (ext === 'webp' ? 'image/webp' : 'image/png');
        embeddedImages.push({ name: mediaKeys[mi].replace(/^word\/media\//, ''), blob: new Blob([u8], { type: mime }), mime });
      } catch (eImg) {}
    }

    const fullText = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    const uHits = (fullText.match(/<u>[^<]+<\/u>/gi) || []).length;
    return { text: fullText, uHits, embeddedImages };
  };

  function extractFlexOptionsV11(line, optMap) {
    const cleanLine = String(line || '').replace(/(^|\s)([A-Da-d])[.):](?=\S)/g, '$1$2. ');
    const re = /(?:^|\s)([A-Da-d])[.):]\s*([\s\S]*?)(?=(?:\s+[A-Da-d][.):]\s)|$)/g;
    let m, hit = 0;
    while ((m = re.exec(cleanLine)) !== null) {
      const letter = m[1].toUpperCase();
      const val = normalizeOptionUnderlineV8(m[2]);
      if (val && !optMap[letter]) {
        optMap[letter] = val;
        hit++;
      }
    }
    return hit;
  }

  function classifyQuestionAutoV11(q, sectionHint, defaultMode) {
    if (defaultMode === 'grammar_vocab') return 'grammar_vocab';
    if (defaultMode === 'transformation') return 'transformation';
    const o = q.options || {};
    const filled = ['A', 'B', 'C', 'D'].filter(k => (o[k] || '').trim().length > 0);
    if (filled.length < 3) return 'transformation';
    const anyU = filled.some(k => optionHasUnderlineV8(o[k]));
    if (anyU) return 'phonetics';
    if (defaultMode === 'phonetics_stress') return (sectionHint === 'stress') ? 'stress' : 'phonetics';

    const stemLen = String(q.stem || '').trim().length;
    const avgOptWords = filled.reduce((s, k) => s + String(o[k]).trim().split(/\s+/).length, 0) / filled.length;
    if (stemLen >= 12 || /_{2,}|\.{3,}|\?$/.test(q.stem || '') || avgOptWords > 2.2) return 'grammar_vocab';
    if (sectionHint === 'stress') return 'stress';
    if (sectionHint === 'phonetics') return 'phonetics';
    if (sectionHint === 'grammar_vocab') return 'grammar_vocab';
    return 'stress';
  }

  function isSectionHeaderLineV11(t) {
    if (/(?:^|\s)[A-D][.):]\s*\S+\s+[B-D][.):]/i.test(t)) return false;
    if (/^(?:Question\s+|Câu\s+|Q)?\d{1,3}\s*[.):]/i.test(t)) return false;
    return /^(?:PART|PHẦN|SECTION|EXERCISE|BÀI|I{1,3}V?|V?I{0,3})[\s.):-]/i.test(t) ||
      SECTION_STRESS_RE.test(t) || SECTION_PHON_RE.test(t) || SECTION_TRANS_RE.test(t) || SECTION_MCQ_RE.test(t);
  }

  window.parseSolverQuestionsV8 = function(rawOcrText, defaultExerciseType) {
    const mode = defaultExerciseType || 'phonetics_stress';
    const lines = String(rawOcrText || '').replace(/\r\n/g, '\n').split('\n');
    const questions = [];
    let sectionHint = (mode === 'grammar_vocab') ? 'grammar_vocab' : (mode === 'transformation' ? 'transformation' : 'phonetics');
    let cur = null;

    const flushCur = () => {
      if (!cur) return;
      const filled = ['A', 'B', 'C', 'D'].filter(k => (cur.options[k] || '').trim().length > 0).length;
      const isTrans = (mode === 'transformation') || (mode === 'mixed_auto' && filled < 3 && cur.stem && cur.stem.length > 6 && (sectionHint === 'transformation' || cur.cue || /\([A-Z]{2,}\)|_{2,}|\.{3,}/.test(cur.stem)));
      if (filled >= 3 || isTrans) {
        cur.type = isTrans ? 'transformation' : classifyQuestionAutoV11(cur, sectionHint, mode);
        questions.push(evaluateQuestionUnderlineFlagV8(cur));
      }
      cur = null;
    };

    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t || NOISE_LINE_RE.test(t)) continue;

      if (isSectionHeaderLineV11(t)) {
        if (SECTION_STRESS_RE.test(t)) { flushCur(); sectionHint = 'stress'; continue; }
        if (SECTION_PHON_RE.test(t)) { flushCur(); sectionHint = 'phonetics'; continue; }
        if (SECTION_TRANS_RE.test(t)) { flushCur(); sectionHint = 'transformation'; continue; }
        if (SECTION_MCQ_RE.test(t)) { flushCur(); sectionHint = 'grammar_vocab'; continue; }
        if (/^(?:PART|PHẦN|SECTION|EXERCISE|BÀI)\s+[IVX0-9A-Z]/i.test(t)) { flushCur(); continue; }
      }

      if (t.startsWith('|') && t.endsWith('|')) {
        const cs = t.slice(1, -1).split('|').map(c => c.trim());
        if (cs.length === 5 && /^Q?\d{1,3}\.?$/i.test(cs[0]) && !/^:?-{2,}:?$/.test(cs[1])) {
          flushCur();
          const origNum = parseInt((cs[0].match(/\d+/) || [questions.length + 1])[0], 10);
          const opts = {
            A: normalizeOptionUnderlineV8(cs[1].replace(/^[Aa][.):]\s*/, '')),
            B: normalizeOptionUnderlineV8(cs[2].replace(/^[Bb][.):]\s*/, '')),
            C: normalizeOptionUnderlineV8(cs[3].replace(/^[Cc][.):]\s*/, '')),
            D: normalizeOptionUnderlineV8(cs[4].replace(/^[Dd][.):]\s*/, ''))
          };
          cur = {
            id: 'q_' + (questions.length + 1) + '_' + Date.now() + '_' + i,
            qNum: origNum, origLabel: 'Câu ' + origNum,
            type: sectionHint, stem: '', cue: '', options: opts, needsUnderlineReview: false
          };
          flushCur();
          continue;
        }
      }

      const mStart = t.match(/^(?:Question\s+|Câu\s+|Q)?(\d{1,3})\s*[.):]\s*(.*)$/i);
      if (mStart) {
        flushCur();
        const origNum = parseInt(mStart[1], 10);
        const rest = (mStart[2] || '').trim();
        cur = {
          id: 'q_' + (questions.length + 1) + '_' + Date.now() + '_' + i,
          qNum: origNum, origLabel: 'Câu ' + origNum,
          type: sectionHint, stem: '', cue: '',
          options: { A: '', B: '', C: '', D: '' }, needsUnderlineReview: false
        };
        if (rest) {
          const idxA = rest.search(/(?:^|\s)[Aa][.):]\s*\S/);
          if (idxA !== -1 && mode !== 'transformation' && sectionHint !== 'transformation') {
            cur.stem = rest.slice(0, idxA).trim();
            extractFlexOptionsV11(rest.slice(idxA), cur.options);
            if (['A', 'B', 'C', 'D'].every(k => cur.options[k])) flushCur();
          } else {
            cur.stem = rest;
          }
        }
        continue;
      }

      if (!cur && /(?:^|\s)[Aa][.):]\s*\S+[\s\S]+\s[Bb][.):]\s*\S+[\s\S]+\s[Cc][.):]\s*\S+[\s\S]+\s[Dd][.):]\s*\S+/.test(t)) {
        const opts = { A: '', B: '', C: '', D: '' };
        extractFlexOptionsV11(t, opts);
        if (['A', 'B', 'C', 'D'].every(k => opts[k])) {
          const idxA = t.search(/(?:^|\s)[Aa][.):]\s*\S/);
          cur = {
            id: 'q_' + (questions.length + 1) + '_' + Date.now() + '_' + i,
            qNum: questions.length + 1, origLabel: 'Câu ' + (questions.length + 1),
            type: sectionHint, stem: idxA > 0 ? t.slice(0, idxA).trim() : '',
            cue: '', options: opts, needsUnderlineReview: false
          };
          flushCur();
          continue;
        }
      }

      if (cur) {
        if (mode !== 'transformation' && sectionHint !== 'transformation' && /(?:^|\s)[A-Da-d][.):]\s*\S/.test(t)) {
          extractFlexOptionsV11(t, cur.options);
          if (['A', 'B', 'C', 'D'].every(k => cur.options[k])) flushCur();
        } else if (mode === 'transformation' || sectionHint === 'transformation') {
          if (/^(?:=>|→|->|Gợi ý|Rewrite|Finish|\(|[A-Z][a-z]+[\s\S]*(?:\.{3,}|_{3,}))/.test(t) || t.includes('___') || t.includes('...')) {
            cur.cue = cur.cue ? (cur.cue + ' ' + t) : t;
          } else if (!cur.cue && t.length <= 160) {
            cur.stem = (cur.stem + ' ' + t).trim();
          }
        } else if (!cur.options.A && t.length <= 260) {
          cur.stem = (cur.stem + ' ' + t).trim();
        }
      }
    }
    flushCur();

    return questions.map((q, idx) => ({
      ...q,
      origLabel: q.origLabel || ('Câu ' + (q.qNum || (idx + 1))),
      qNum: idx + 1
    }));
  };

  window.ELT_SOLVER_PARSER_V11_READY = true;
})();
