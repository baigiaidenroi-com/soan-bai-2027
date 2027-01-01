// =========================================================================================
// ELT STUDIO 2027 V10.14.0 — SOLVER MODULE 1A: ORDERED DOCX READER + SMART HANDOUT CUTOFF
// - Pass 1 Pre-Scan: Detects ELT Lesson Handout (Page 1 -> end of PART B: HARD LEVEL Q26-Q50)
//   and starts extraction IMMEDIATELY AFTER Part B's last question (from Exercise Images / REVISION)!
// - Normal standalone exams (without ELT Handout markers) are untouched (startIdx = 0).
// - Preserves <w:u>, <w:numPr>, <w:r>/<mc:Choice> TextBox Word Boxes & inline image slots.
// =========================================================================================
(function() {
  'use strict';

  const THEORY_ZONE_RE = /^(?:AN\s+INTERESTING\s+STORY|PHẦN\s+PHÁT\s+ÂM\s*[—-]|PHÁT\s+ÂM\s+SELF-CHECK|I\.\s*WORD\s+FORM\b|II\.\s*PREPOSITIONS|III\.\s*VOCABULARY\b|NGỮ\s+PHÁP\s+TRỌNG\s+TÂM\b)/i;
  const EX_RESUME_RE = /^(?:BÀI\s+TẬP\s+PHÁT\s+ÂM|PART\s+[AB]\s*:|REVISION\b|TEST\s+\d+|A\.\s*LANGUAGE\s+FOCUS|PHONETIC(?:S)?\b|VOCABULARY\s*&\s*GRAMMAR|SPEAKING\b|READING\b|WRITING\b|Exercise\s+\d+\s*[.:])/i;
  const EXTERNAL_START_RE = /^(?:REVISION\b|TEST\s+\d+|A\.?\s+LANGUAGE\s+FOCUS|A\.?\s+PRONUNCIATION\b|B\.?\s+VOCABULARY\s*&\s*GRAMMAR|E\.?\s+WRITING\b|PHONETIC(?:S)?\b|VOCABULARY\s*&\s*GRAMMAR|SPEAKING\b|READING\b|WRITING\b|PRACTICE\s+TEST|BÀI\s+TẬP\s+(?:BỔ\s+SUNG|THỰC\s+HÀNH|ÔN\s+TẬP)|Exercise\s+1\s*[.:]|1\s+Single-underline)/i;

  function formatWordNumValV12(n, fmt) {
    const f = String(fmt || 'decimal').toLowerCase();
    if (f === 'upperletter') return String.fromCharCode(64 + Math.min(26, Math.max(1, n)));
    if (f === 'lowerletter') return String.fromCharCode(96 + Math.min(26, Math.max(1, n)));
    if (f === 'upperroman') return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n] || String(n);
    return String(n);
  }

  function parseDocxNumberingV12(numXml) {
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

  function parseDocxRelsV12(relsXml) {
    const map = {};
    if (!relsXml) return map;
    try {
      const dom = new DOMParser().parseFromString(relsXml, 'application/xml');
      const rels = dom.getElementsByTagNameNS('*', 'Relationship');
      for (let i = 0; i < rels.length; i++) {
        const id = rels[i].getAttribute('Id');
        const tgt = rels[i].getAttribute('Target');
        if (id && tgt) map[id] = tgt.replace(/^\//, '');
      }
    } catch (e) {}
    return map;
  }

  function quickElementTextV13(el) {
    const ts = el.getElementsByTagNameNS('*', 't');
    let s = '';
    for (let i = 0; i < ts.length; i++) s += ts[i].textContent || '';
    return s.replace(/\s+/g, ' ').trim();
  }

  // Pass 1 Pre-Scan: Find exact cut index RIGHT AFTER `PART B: HARD LEVEL (Q26–Q50)` (or Phonetics Self-Check)
  function findEltHandoutCutoffIndexV13(topKids) {
    let partBIdx = -1, partBEndQ = 50;
    let phonSelfCheckIdx = -1;
    let hasEltSignature = false;

    for (let i = 0; i < topKids.length; i++) {
      const el = topKids[i], ln = el.localName || '';
      if (ln !== 'p') continue;
      const txt = quickElementTextV13(el);
      if (!txt) continue;
      if (/^(?:AN\s+INTERESTING\s+STORY|PHẦN\s+PHÁT\s+ÂM\s*[—-]|BÀI\s+TẬP\s+PHÁT\s+ÂM\s*\(\d+\s*CÂU\)|NGỮ\s+PHÁP\s+TRỌNG\s+TÂM)/i.test(txt)) {
        hasEltSignature = true;
      }
      if (/^PHÁT\s+ÂM\s+SELF-CHECK\b/i.test(txt)) {
        hasEltSignature = true;
        phonSelfCheckIdx = i;
      }
      const mPB = txt.match(/^PART\s+B\s*:\s*HARD\s+LEVEL(?:\s*\(Q?\d+\s*[–-]\s*Q?(\d+)\))?/i);
      if (mPB) {
        hasEltSignature = true;
        partBIdx = i;
        if (mPB[1]) partBEndQ = parseInt(mPB[1], 10) || 50;
      }
    }
    if (!hasEltSignature) return { cutIndex: 0, reason: '' };

    // Priority 1: Cut cleanly RIGHT AFTER the end of PART B: HARD LEVEL (Q26–Q50)
    if (partBIdx >= 0) {
      let seenEndQ = false;
      for (let i = partBIdx + 1; i < topKids.length; i++) {
        const el = topKids[i], ln = el.localName || '';
        const hasBlip = el.getElementsByTagNameNS('*', 'blip').length > 0;
        const txt = quickElementTextV13(el);
        // First embedded exercise image after Part B starts -> EXACT start of real exercises!
        if (hasBlip) {
          return { cutIndex: i, reason: 'Hết PART B: HARD LEVEL (Q' + partBEndQ + ') → Bắt đầu từ Hình Bài Tập' };
        }
        if (txt && EXTERNAL_START_RE.test(txt)) {
          return { cutIndex: i, reason: 'Hết PART B: HARD LEVEL → Bắt đầu từ ' + txt.slice(0, 35) };
        }
        const mQ = txt.match(/^(\d{1,3})\.\s+/);
        if (mQ && parseInt(mQ[1], 10) >= partBEndQ) {
          seenEndQ = true;
          continue;
        }
        if (seenEndQ) {
          // Skip the trailing `→ ......` answer line right after Q50
          if (!txt || /^[→=>._\s-]+$/.test(txt)) continue;
          return { cutIndex: i, reason: 'Hết PART B: HARD LEVEL (Q' + partBEndQ + ')' };
        }
      }
    }

    // Priority 2: Handout without Part B -> cut right after PHÁT ÂM SELF-CHECK table
    if (phonSelfCheckIdx >= 0) {
      for (let i = phonSelfCheckIdx + 1; i < topKids.length; i++) {
        if ((topKids[i].localName || '') === 'tbl') {
          return { cutIndex: i + 1, reason: 'Hết PHẦN PHÁT ÂM & SELF-CHECK' };
        }
      }
    }
    return { cutIndex: 0, reason: '' };
  }

  window.extractSolverDocxWithUnderlinesV8 = async function(file, opts) {
    opts = opts || {};
    const skipEltHandout = (opts.skipEltHandout !== false);
    if (typeof JSZip === 'undefined') throw new Error('Thiếu thư viện JSZip để đọc file .DOCX!');
    const buf = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buf);
    const docXml = await zip.files['word/document.xml']?.async('text');
    if (!docXml) throw new Error('File Word không có word/document.xml hợp lệ!');
    const numXml = zip.files['word/numbering.xml'] ? await zip.files['word/numbering.xml'].async('text') : '';
    const relsXml = zip.files['word/_rels/document.xml.rels'] ? await zip.files['word/_rels/document.xml.rels'].async('text') : '';
    const numMeta = parseDocxNumberingV12(numXml);
    const ridMap = parseDocxRelsV12(relsXml);
    const numCounters = {};

    const dom = new DOMParser().parseFromString(docXml, 'application/xml');
    const body = dom.getElementsByTagNameNS('*', 'body')[0] || dom.documentElement;
    const topKids = body.childNodes || [];

    const cutInfo = skipEltHandout ? findEltHandoutCutoffIndexV13(topKids) : { cutIndex: 0, reason: '' };
    const startIdx = cutInfo.cutIndex || 0;

    const getAutoPrefix = (pNode) => {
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
      const valStr = formatWordNumValV12(numCounters[cKey], spec.fmt);
      const rendered = String(spec.lvlText || '%1.').replace(/%\d+/g, valStr).trim();
      return rendered ? (rendered + ' ') : '';
    };

    const extractBlips = (node) => {
      const blips = node.getElementsByTagNameNS('*', 'blip');
      const mediaPaths = [];
      for (let i = 0; i < blips.length; i++) {
        const rid = blips[i].getAttribute('r:embed') || blips[i].getAttribute('embed') || '';
        const tgt = ridMap[rid];
        if (tgt && /^media\/.+\.(png|jpe?g|webp|bmp)$/i.test(tgt)) mediaPaths.push('word/' + tgt);
      }
      return mediaPaths;
    };

    const readTextBox = (tbxNode) => {
      const outLines = [];
      const kids = tbxNode.childNodes || [];
      for (let i = 0; i < kids.length; i++) {
        const el = kids[i], ln = el.localName || '';
        if (ln === 'p') {
          const pLines = readParagraphRich(el, true).lines;
          if (pLines.length) outLines.push(...pLines);
        } else if (ln === 'tbl') {
          const allWords = [];
          const rows = el.getElementsByTagNameNS('*', 'tr');
          for (let ri = 0; ri < rows.length; ri++) {
            const cells = rows[ri].getElementsByTagNameNS('*', 'tc');
            for (let ci = 0; ci < cells.length; ci++) {
              const ps = cells[ci].getElementsByTagNameNS('*', 'p');
              const pTxts = [];
              for (let pi = 0; pi < ps.length; pi++) pTxts.push(...readParagraphRich(ps[pi], true).lines);
              const joined = pTxts.join(' ').trim();
              if (joined) allWords.push(joined);
            }
          }
          if (allWords.length) outLines.push('[KHUNG TỪ]: ' + allWords.join(' | '));
        }
      }
      return outLines;
    };

    const processAltContent = (acNode, tbxLines, imgs, insideTbx) => {
      let choice = null;
      const kids = acNode.childNodes || [];
      for (let i = 0; i < kids.length; i++) {
        if ((kids[i].localName || '') === 'Choice') { choice = kids[i]; break; }
      }
      if (!choice) return;
      const tbxs = choice.getElementsByTagNameNS('*', 'txbxContent');
      if (tbxs.length) {
        for (let ti = 0; ti < tbxs.length; ti++) tbxLines.push(...readTextBox(tbxs[ti]));
      } else if (!insideTbx) {
        imgs.push(...extractBlips(choice));
      }
    };

    const readRunRich = (rNode, tbxLines, imgs, insideTbx) => {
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
        else if (ln === 'AlternateContent') processAltContent(ch, tbxLines, imgs, insideTbx);
        else if (ln === 'drawing' || ln === 'pict') {
          const tbxs = ch.getElementsByTagNameNS('*', 'txbxContent');
          if (tbxs.length) {
            for (let ti = 0; ti < tbxs.length; ti++) tbxLines.push(...readTextBox(tbxs[ti]));
          } else if (!insideTbx) {
            imgs.push(...extractBlips(ch));
          }
        }
      }
      if (!txt) return '';
      if (isU && txt.trim()) {
        const lead = (txt.match(/^\s*/) || [''])[0];
        const trail = (txt.match(/\s*$/) || [''])[0];
        return lead + '<u>' + txt.trim() + '</u>' + trail;
      }
      return txt;
    };

    const readParagraphRich = (pNode, insideTbx) => {
      let out = '';
      const tbxLines = [];
      const imgs = [];
      const walk = (node) => {
        const kids = node.childNodes || [];
        for (let i = 0; i < kids.length; i++) {
          const ch = kids[i], ln = ch.localName || '';
          if (ln === 'r') out += readRunRich(ch, tbxLines, imgs, insideTbx);
          else if (ln === 'AlternateContent') processAltContent(ch, tbxLines, imgs, insideTbx);
          else if (ln === 'hyperlink' || ln === 'ins' || ln === 'smartTag' || ln === 'sdt' || ln === 'sdtContent') walk(ch);
        }
      };
      walk(pNode);
      const cleanOut = out.replace(/<\/u>(\s*)<u>/gi, '$1').replace(/<\/u><u>/gi, '');
      const lines = cleanOut.split('\n').map(l => l.replace(/[ \t]{3,}/g, '   ').trim()).filter(Boolean);
      const pref = getAutoPrefix(pNode);
      if (lines.length && pref && !/^(?:Question\s+|Câu\s+|Q)?\d{1,3}\s*[.):]|^[A-D][.):]\s*/i.test(lines[0])) {
        lines[0] = (pref + lines[0]).trim();
      }
      if (tbxLines.length) lines.push(...tbxLines);
      return { lines, imgs };
    };

    const orderedLines = [];
    const embeddedImages = [];
    let inTheoryZone = false;
    let seenMainExercise = (startIdx > 0);

    const registerInlineImage = async (mediaPath, kindHint) => {
      const zf = zip.files[mediaPath];
      if (!zf) return '';
      try {
        const u8 = await zf.async('uint8array');
        if (u8.length < 3500) return '';
        const ext = (mediaPath.match(/\.([^.]+)$/) || ['', 'png'])[1].toLowerCase();
        const mime = (ext === 'jpg' || ext === 'jpeg') ? 'image/jpeg' : (ext === 'webp' ? 'image/webp' : 'image/png');
        const slotId = embeddedImages.length + 1;
        const isPoster = (kindHint !== 'sign') && (startIdx === 0) && (inTheoryZone || (!seenMainExercise && (ext === 'jpg' || ext === 'jpeg')));
        embeddedImages.push({
          slotId, name: mediaPath.replace(/^word\/media\//, ''),
          blob: new Blob([u8], { type: mime }), mime,
          kind: kindHint || (isPoster ? 'poster' : 'exercise_page'),
          isPoster
        });
        return '[[DOCX_IMG_SLOT:' + slotId + ']]';
      } catch (e) { return ''; }
    };

    for (let i = startIdx; i < topKids.length; i++) {
      const el = topKids[i], ln = el.localName || '';
      if (ln === 'p') {
        const { lines, imgs } = readParagraphRich(el, false);
        for (let k = 0; k < imgs.length; k++) {
          const tok = await registerInlineImage(imgs[k], 'page');
          if (tok) orderedLines.push(tok);
        }
        lines.forEach(line => {
          if (EX_RESUME_RE.test(line)) { inTheoryZone = false; seenMainExercise = true; }
          else if (THEORY_ZONE_RE.test(line)) { inTheoryZone = true; }
          orderedLines.push(line);
        });
      } else if (ln === 'tbl') {
        const rows = el.getElementsByTagNameNS('*', 'tr');
        for (let r = 0; r < rows.length; r++) {
          const cells = rows[r].getElementsByTagNameNS('*', 'tc');
          const cellTexts = [], rowImgTokens = [];
          for (let c = 0; c < cells.length; c++) {
            const ps = cells[c].getElementsByTagNameNS('*', 'p');
            const pArr = [];
            for (let pi = 0; pi < ps.length; pi++) {
              const pr = readParagraphRich(ps[pi], false);
              for (let k = 0; k < pr.imgs.length; k++) {
                const tok = await registerInlineImage(pr.imgs[k], 'sign');
                if (tok) rowImgTokens.push(tok);
              }
              pArr.push(...pr.lines);
            }
            cellTexts.push(pArr.join(' ').trim());
          }
          const nonEmpty = cellTexts.filter(Boolean);
          if (!nonEmpty.length && !rowImgTokens.length) continue;
          if (rowImgTokens.length) {
            orderedLines.push('[[SIGN_ROW]] ' + rowImgTokens.join(' ') + ' || ' + nonEmpty.join(' || '));
          } else if (cellTexts.length === 5 && /^Q?\d{1,3}\.?$/i.test(cellTexts[0])) {
            orderedLines.push('| ' + cellTexts.join(' | ') + ' |');
          } else if (cellTexts.length === 2 && /^\d{1,3}\s*[.):]/.test(cellTexts[0]) && /^\([a-zA-Z\s/-]+\)/.test(cellTexts[1])) {
            orderedLines.push(cellTexts[0] + ' ' + cellTexts[1]);
          } else if (nonEmpty.length >= 2 && nonEmpty.every(c => /^[a-zA-Z\s'-]{2,26}$/.test(c)) && nonEmpty.length <= 8) {
            orderedLines.push('[KHUNG TỪ]: ' + nonEmpty.join(' | '));
          } else {
            orderedLines.push(nonEmpty.join('   '));
          }
        }
      }
    }

    const fullText = orderedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    const uHits = (fullText.match(/<u>[^<]+<\/u>/gi) || []).length;
    return { text: fullText, uHits, embeddedImages, skippedHandoutBlocks: startIdx, skippedHandoutReason: cutInfo.reason };
  };

  window.ELT_SOLVER_DOCX_V14_READY = true;
})();
