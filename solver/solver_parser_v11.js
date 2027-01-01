// =========================================================================================
// ELT STUDIO 2027 V10.14.0 — SOLVER MODULE 1B: UNIVERSAL TOP-TO-BOTTOM PARSER
// - Smart Handout Cutoff on raw text / PDF too (skips Page 1 -> end of PART B: HARD LEVEL Q50)
// - Auto-Infers missing 4th <u> tag when 3/4 phonetics options share the EXACT same target
//   (fixes real typos like `miserable`, `permitted`, `century` automatically!)
// =========================================================================================
(function() {
  'use strict';

  const NOISE_RE = /^(?:===|---|page\s+\d+|trang\s+\d+(?:\s*\/\s*\d+)?|hết\.?|the\s+end\.?|---+\s*the\s+end|---+\s*hết|sở\s+gd|phòng\s+gd|họ\s+và\s+tên|mã\s+đề|chú\s+ý\s*:|_+|\.{5,}|→\s*\.{4,})$/i;
  const THEORY_SKIP_RE = /^(?:AN\s+INTERESTING\s+STORY|PHẦN\s+PHÁT\s+ÂM\s*[—-]|PHÁT\s+ÂM\s+SELF-CHECK|I\.\s*WORD\s+FORM\b|II\.\s*PREPOSITIONS|III\.\s*VOCABULARY\b|NGỮ\s+PHÁP\s+TRỌNG\s+TÂM\b)/i;
  const EX_RESUME_RE = /^(?:BÀI\s+TẬP\s+PHÁT\s+ÂM|PART\s+[AB]\s*:|REVISION\b|TEST\s+\d+|A\.\s*LANGUAGE\s+FOCUS|B\.\s*VOCABULARY|E\.\s*WRITING|PHONETIC(?:S)?\b|VOCABULARY\s*&\s*GRAMMAR|SPEAKING\b|READING\b|WRITING\b|Exercise\s+\d+\s*[.:]\s*(?:Mark|Choose|Complete|Fill|Circle|Use|Look|Write|Rewrite|Reported|Put|Give|Supply|Read|Single-underline))/i;
  const EXT_START_RE = /^(?:REVISION\b|TEST\s+\d+|A\.?\s+LANGUAGE\s+FOCUS|A\.?\s+PRONUNCIATION\b|B\.?\s+VOCABULARY\s*&\s*GRAMMAR|E\.?\s+WRITING\b|PHONETIC(?:S)?\b|VOCABULARY\s*&\s*GRAMMAR|SPEAKING\b|READING\b|WRITING\b|PRACTICE\s+TEST|Unit\s+\d+\b|1\s+Single-underline)/i;

  const SEC_STRESS_RE = /\b(?:primary\s+stress|main\s+stress|stress\s+pattern|position\s+of\s+(?:the\s+)?(?:primary|main)\s+stress|trọng\s+âm)\b/i;
  const SEC_PHON_RE = /\b(?:underlined\s+part\s+(?:differs|is\s+pronounced)|in\s+pronunciation|bài\s+tập\s+phát\s+âm|phát\s+âm)\b/i;
  const SEC_SIGN_RE = /\b(?:look\s+at\s+(?:each\s+|the\s+)?sign|notice|biển\s+báo)\b/i;
  const SEC_MCQ_RE = /\b(?:mark\s+the\s+letter|choose\s+the\s+(?:best|correct)\s+(?:answer|option|word|underlined)|closest\s+in\s+meaning|opposite\s+in\s+meaning|needs\s+correcting|completes\s+each\s+of\s+the\s+following\s+exchanges|circle\s+the\s+correct\s+answer\s+A,\s*B|choose\s+A,\s*B,\s*C)\b/i;
  const SEC_TRANS_RE = /\b(?:single-underline|rewrite|sentence\s+transformation|viết\s+lại\s+câu|word\s+form|correct\s+form\s+of\s+(?:the\s+word|each\s+verb|each\s+word)|correct\s+tense\s+of\s+verbs|fill\s+in\s+each\s+blank|complete\s+(?:each\s+sentence|the\s+direct\s+question|the\s+second\s+sentence)|write\s+sentences,\s*using\s+the\s+clues|reported\s+speech|circle\s+the\s+correct\s+answer(?!\s+A,\s*B)|choose\s+the\s+correct\s+answer\s+in\s+brackets|statements\s+transformation|questions\s+transformation|commands\s+and\s+requests|advanced\s+reporting|modals\s+and\s+time|synthesis\s+and\s+traps)\b/i;

  function stripUpsideDownHintsV12(s) {
    return String(s || '')
      .replace(/\s*\[[^\]\n]*[ɐɔəɟƃɥıʞɯɹʇʌʍʎ⇔„˙][^\]\n]*\]/g, '')
      .replace(/[\u2003\u00a0]+/g, ' ')
      .trim();
  }

  function cutEltHandoutLinesV13(lines) {
    const skipOn = Boolean(document.getElementById('solverSkipEltHandoutChk')?.checked ?? true);
    if (!skipOn) return lines;
    let partBLine = -1, partBEndQ = 50;
    for (let i = 0; i < lines.length; i++) {
      const mPB = lines[i].trim().match(/^PART\s+B\s*:\s*HARD\s+LEVEL(?:\s*\(Q?\d+\s*[–-]\s*Q?(\d+)\))?/i);
      if (mPB) { partBLine = i; if (mPB[1]) partBEndQ = parseInt(mPB[1], 10) || 50; }
    }
    if (partBLine < 0) return lines;
    let seenEndQ = false;
    for (let i = partBLine + 1; i < lines.length; i++) {
      const t = lines[i].trim();
      if (EXT_START_RE.test(t)) return lines.slice(i);
      const mQ = t.match(/^(\d{1,3})\.\s+/);
      if (mQ && parseInt(mQ[1], 10) >= partBEndQ) { seenEndQ = true; continue; }
      if (seenEndQ) {
        if (!t || /^[→=>._\s-]+$/.test(t)) continue;
        return lines.slice(i);
      }
    }
    return lines;
  }

  // Auto-Infer missing 4th <u> when 3/4 phonetics options share the exact same underlined letters
  function autoInferMissingUnderlineV13(q) {
    if (!q || q.type !== 'phonetics') return q;
    const o = q.options || {};
    const keys = ['A', 'B', 'C', 'D'];
    const withU = [], withoutU = [];
    keys.forEach(k => {
      const val = String(o[k] || '');
      const m = val.match(/<u>([^<\s]{1,4})<\/u>/i);
      if (m) withU.push({ k, val, target: m[1].toLowerCase(), isSuffix: val.toLowerCase().endsWith('<u>' + m[1].toLowerCase() + '</u>') });
      else if (val.trim()) withoutU.push({ k, val });
    });
    if (withU.length !== 3 || withoutU.length !== 1) return q;
    const common = withU[0].target;
    if (!withU.every(x => x.target === common)) return q;

    const miss = withoutU[0];
    const word = miss.val.trim();
    const allSuffix = withU.every(x => x.isSuffix);
    const esc = common.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (allSuffix && new RegExp(esc + '$', 'i').test(word)) {
      o[miss.k] = word.replace(new RegExp('(' + esc + ')$', 'i'), '<u>$1</u>');
      q.autoFixedUnderline = true;
    } else {
      const hits = word.match(new RegExp(esc, 'gi')) || [];
      if (hits.length === 1) {
        o[miss.k] = word.replace(new RegExp('(' + esc + ')', 'i'), '<u>$1</u>');
        q.autoFixedUnderline = true;
      }
    }
    return q;
  }

  function extractFlexOptionsV12(line, optMap) {
    let s = String(line || '').replace(/(^|\s)([A-Da-d])[.):](?=\S)/g, '$1$2. ');
    if (/\bA\.\s+/.test(s) && /\bC\.\s+/.test(s) && !/\bB\.\s+/.test(s)) {
      s = s.replace(/_{3,}\.\s+/, 'B. ');
    }
    const re = /(?:^|\s)([A-Da-d])[.):]\s*([\s\S]*?)(?=(?:\s+[A-Da-d][.):]\s)|$)/g;
    let m, hit = 0;
    while ((m = re.exec(s)) !== null) {
      const letter = m[1].toUpperCase();
      const val = normalizeOptionUnderlineV8(m[2]);
      if (val && !optMap[letter]) { optMap[letter] = val; hit++; }
    }
    return hit;
  }

  function classifyQuestionV12(q, secType, defaultMode) {
    if (defaultMode === 'grammar_vocab') return 'grammar_vocab';
    if (defaultMode === 'transformation') return 'transformation';
    const o = q.options || {};
    const filled = ['A', 'B', 'C', 'D'].filter(k => (o[k] || '').trim().length > 0);
    if (filled.length < 3) return 'transformation';
    if (secType === 'sign' || q.isSignQuestion || secType === 'grammar_vocab') return 'grammar_vocab';
    const anyU = filled.some(k => optionHasUnderlineV8(o[k]));
    const stemLen = String(q.stem || '').trim().length;
    if (anyU && stemLen < 12) return 'phonetics';
    if (defaultMode === 'phonetics_stress') return (secType === 'stress') ? 'stress' : 'phonetics';
    const avgOptWords = filled.reduce((s, k) => s + String(o[k]).trim().split(/\s+/).length, 0) / filled.length;
    if (stemLen >= 12 || /_{2,}|\.{3,}|\?$/.test(q.stem || '') || avgOptWords > 2.2) return 'grammar_vocab';
    if (secType === 'stress') return 'stress';
    if (secType === 'phonetics') return 'phonetics';
    return 'stress';
  }

  const ELT_HANDOUT_Q_SEC_RE_V14 = /^(?:BÀI\s+TẬP\s+PHÁT\s+ÂM\b|PHẦN\s+PHÁT\s+ÂM\b|PHÁT\s+ÂM\s+SELF-CHECK\b|PART\s+A\s*:\s*EASY\s+LEVEL\b|PART\s+B\s*:\s*(?:HARD|ADVANCED)\s+LEVEL(?:\s*\([^)]*\))?(?:\s*›\s*•?\s*Group\s+\d+.*)?$)/i;
  const STALE_PARTB_PREFIX_RE_V14 = /^PART\s+B\s*:\s*(?:HARD|ADVANCED)\s+LEVEL(?:\s*\([^)]*\))?\s*›\s*/i;

  window.isEltHandoutQuestionV14 = function(q) {
    if (!q) return false;
    const st = String(q.sectionTitle || '').trim();
    if (!st) return false;
    if (ELT_HANDOUT_Q_SEC_RE_V14.test(st)) return true;
    if (/^PART\s+B\s*:\s*(?:HARD|ADVANCED)\s+LEVEL/i.test(st) && /•\s*Group\s+\d+/i.test(st)) return true;
    return false;
  };

  // Universal Zero-Manual-Work Auto-Purge: Removes ELT Handout (Page 1 -> end of PART B Q50),
  // cleans stale PART B prefix from Global Success workbook pages, fixes missing 4th <u>, and re-numbers #1..#N!
  window.purgeEltHandoutQuestionsV14 = function(questions, solvedMapOpt) {
    const arr = Array.isArray(questions) ? questions : [];
    const skipOn = Boolean(document.getElementById('solverSkipEltHandoutChk')?.checked ?? true);
    if (!skipOn || !arr.length) return { questions: arr, solvedMap: solvedMapOpt || {}, removedCount: 0, fixedUCount: 0 };

    // Only purge if there are real external exercises remaining (never wipe an entire standalone file!)
    const kept = [];
    let removedCount = 0, fixedUCount = 0;
    const hasNonHandout = arr.some(q => !isEltHandoutQuestionV14(q));
    if (!hasNonHandout) return { questions: arr, solvedMap: solvedMapOpt || {}, removedCount: 0, fixedUCount: 0 };

    const newSolved = {};
    arr.forEach(q => {
      if (isEltHandoutQuestionV14(q)) {
        removedCount++;
        return;
      }
      const nextQ = { ...q };
      // Clean bogus `PART B: HARD LEVEL (Q26-Q50) › ` inherited by Global Success workbook images
      if (nextQ.sectionTitle && STALE_PARTB_PREFIX_RE_V14.test(nextQ.sectionTitle)) {
        nextQ.sectionTitle = 'BÀI TẬP HÌNH › ' + nextQ.sectionTitle.replace(STALE_PARTB_PREFIX_RE_V14, '').trim();
      }
      // Also clear manual excluded flag left over from old checkpoints
      if (removedCount > 0 && nextQ.excluded) nextQ.excluded = false;
      const hadMissingU = Boolean(nextQ.needsUnderlineReview);
      autoInferMissingUnderlineV13(nextQ);
      evaluateQuestionUnderlineFlagV8(nextQ);
      if (hadMissingU && !nextQ.needsUnderlineReview) fixedUCount++;

      const prevNum = nextQ.qNum;
      const nextNum = kept.length + 1;
      nextQ.qNum = nextNum;
      if (solvedMapOpt && solvedMapOpt[prevNum]) {
        newSolved[nextNum] = { ...solvedMapOpt[prevNum], qNum: nextNum, sectionTitle: nextQ.sectionTitle };
      }
      kept.push(nextQ);
    });
    return { questions: kept, solvedMap: newSolved, removedCount, fixedUCount };
  };

  window.parseSolverQuestionsV8 = function(rawOcrText, defaultExerciseType) {
    const mode = defaultExerciseType || 'mixed_auto';
    const rawLines = cutEltHandoutLinesV13(String(rawOcrText || '').replace(/\r\n/g, '\n').split('\n'));
    const questions = [];

    let skipZone = false, majorHeader = '', secTitle = '', secContext = '';
    let secType = (mode === 'grammar_vocab') ? 'grammar_vocab' : (mode === 'transformation' ? 'transformation' : 'phonetics');
    let cur = null;

    const flushCur = () => {
      if (!cur) return;
      const filled = ['A', 'B', 'C', 'D'].filter(k => (cur.options[k] || '').trim().length > 0).length;
      const hasStem = String(cur.stem || '').trim().length >= 4;
      if (filled >= 3) {
        cur.type = classifyQuestionV12(cur, secType, mode);
        autoInferMissingUnderlineV13(cur);
        questions.push(evaluateQuestionUnderlineFlagV8(cur));
      } else if (hasStem && (mode === 'transformation' || secType === 'transformation' || mode === 'mixed_auto')) {
        if (!/^[│├└─]/.test(cur.stem) && !/^(?:S:|A:)\s/.test(cur.stem)) {
          cur.type = 'transformation';
          cur.needsUnderlineReview = false;
          questions.push(cur);
        }
      }
      cur = null;
    };

    const setSection = (title, newType, resetCtx) => {
      flushCur();
      const cleanT = title.replace(/\s+/g, ' ').trim();
      secTitle = (majorHeader && !cleanT.toUpperCase().startsWith(majorHeader.toUpperCase())) ? (majorHeader + ' › ' + cleanT) : cleanT;
      if (newType) secType = newType;
      if (resetCtx) secContext = '';
    };

    for (let i = 0; i < rawLines.length; i++) {
      const t = stripUpsideDownHintsV12(rawLines[i]);
      if (!t || NOISE_RE.test(t) || /^\[\[DOCX_IMG_SLOT:\d+\]\]$/.test(t)) continue;

      if (mode === 'mixed_auto') {
        if (THEORY_SKIP_RE.test(t)) { flushCur(); skipZone = true; continue; }
        if (EX_RESUME_RE.test(t)) { skipZone = false; }
        if (skipZone || /^[│├└─]/.test(t) || /^•\s+[A-Z\s]+VS\s+[A-Z\s]+=>/.test(t)) continue;
      }

      if (/^\[(?:KHUNG\s+TỪ|BOX|WORD\s+BOX|ĐOẠN\s+VĂN)\s*:?\]/i.test(t)) {
        secContext = secContext ? (secContext + ' | ' + t) : t;
        continue;
      }

      if (/^(?:TEST\s+\d+|REVISION|Unit\s+\d+(?:\s+[A-Z][A-Z\s]+)?|A\.?\s+LANGUAGE\s+FOCUS|A\.?\s+PRONUNCIATION|B\.?\s+VOCABULARY(?:\s*&\s*GRAMMAR)?|C\.?\s+SPEAKING|D\.?\s+READING|E\.?\s+WRITING|PHONETICS?|VOCABULARY\s*&\s*GRAMMAR|SPEAKING|READING|WRITING|BÀI\s+TẬP\s+PHÁT\s+ÂM.*|PART\s+[AB]\s*:.*)$/i.test(t)) {
        flushCur();
        majorHeader = t.replace(/\s+/g, ' ').trim();
        secContext = '';
        if (/BÀI\s+TẬP\s+PHÁT\s+ÂM/i.test(t)) setSection(t, 'phonetics', true);
        else if (/PART\s+[AB]\s*:/i.test(t)) setSection(t, 'transformation', true);
        continue;
      }

      if (t.startsWith('[[SIGN_ROW]]')) {
        flushCur();
        const segs = t.replace(/^\[\[SIGN_ROW\]\]\s*/, '').split('||').map(x => x.trim()).filter(Boolean);
        const signDesc = segs[0] || '';
        const optsJoined = segs.slice(1).join(' ');
        const mN = optsJoined.match(/^(?:Q)?(\d{1,3})\s*[.):]?\s*/);
        const opts = { A: '', B: '', C: '', D: '' };
        extractFlexOptionsV12(optsJoined, opts);
        if (['A', 'B', 'C', 'D'].filter(k => opts[k]).length >= 3) {
          cur = {
            id: 'qsign_' + questions.length + '_' + i,
            qNum: mN ? parseInt(mN[1], 10) : (questions.length + 1),
            origLabel: mN ? ('Câu ' + mN[1]) : ('Câu ' + (questions.length + 1)),
            type: 'grammar_vocab', isSignQuestion: true,
            sectionTitle: secTitle || 'READING › Sign / Notice', sectionContext: secContext,
            stem: 'What does the sign/notice say? ' + signDesc,
            cue: '', options: opts, needsUnderlineReview: false
          };
          flushCur();
        }
        continue;
      }

      const isExQItem = /^Exercise\s+\d{1,3}\s*:\s*(?:["“]|I\s+|She\s+|He\s+|They\s+|We\s+|The\s+|My\s+|Mary|John|Emily|Lisa|Paul|Susan|Peter|Helen|Bob|Linda|[A-Z][a-z]+\s*:)/i.test(t);
      const hasInlineOpts = /(?:^|\s)A[.):]\s*\S+[\s\S]+\sB[.):]\s*\S+/i.test(t);
      if (!isExQItem && !hasInlineOpts) {
        const isHeadShape = /^(?:•\s*Group\s+\d+|Exercise\s+\d+\s*[.:]|(?:I{1,3}V?|V?I{0,3})\.\s+[A-Z]|[1-6]\s+(?:Single-underline|Choose|Complete|Mark|Rewrite))/i.test(t);
        if (isHeadShape || SEC_STRESS_RE.test(t) || SEC_PHON_RE.test(t) || SEC_SIGN_RE.test(t) || SEC_MCQ_RE.test(t) || SEC_TRANS_RE.test(t)) {
          if (SEC_SIGN_RE.test(t)) { setSection(t, 'sign', true); continue; }
          if (SEC_STRESS_RE.test(t)) { setSection(t, 'stress', true); continue; }
          if (SEC_PHON_RE.test(t) && !/single-underline/i.test(t)) { setSection(t, 'phonetics', true); continue; }
          if (SEC_MCQ_RE.test(t)) { setSection(t, 'grammar_vocab', true); continue; }
          if (SEC_TRANS_RE.test(t)) { setSection(t, 'transformation', true); continue; }
          if (isHeadShape) { setSection(t, secType, true); continue; }
        }
      }

      if (t.startsWith('|') && t.endsWith('|')) {
        const cs = t.slice(1, -1).split('|').map(c => c.trim());
        if (cs.length === 5 && /^Q?\d{1,3}\.?$/i.test(cs[0]) && !/^:?-{2,}:?$/.test(cs[1]) && !cs.slice(1).some(c => /\(\//.test(c))) {
          flushCur();
          const qn = parseInt((cs[0].match(/\d+/) || [questions.length + 1])[0], 10);
          const opts = {
            A: normalizeOptionUnderlineV8(cs[1].replace(/^[Aa][.):]\s*/, '')),
            B: normalizeOptionUnderlineV8(cs[2].replace(/^[Bb][.):]\s*/, '')),
            C: normalizeOptionUnderlineV8(cs[3].replace(/^[Cc][.):]\s*/, '')),
            D: normalizeOptionUnderlineV8(cs[4].replace(/^[Dd][.):]\s*/, ''))
          };
          cur = {
            id: 'qtbl_' + questions.length + '_' + i, qNum: qn, origLabel: cs[0],
            type: secType, sectionTitle: secTitle || 'BÀI TẬP PHÁT ÂM', sectionContext: secContext,
            stem: '', cue: '', options: opts, needsUnderlineReview: false
          };
          flushCur();
          continue;
        }
      }

      const mStart = isExQItem
        ? t.match(/^Exercise\s+(\d{1,3})\s*:\s*(.*)$/i)
        : t.match(/^(?:Question\s+|Câu\s+|Q)?(\d{1,3})\s*[.):]\s*(.*)$/i);

      if (mStart) {
        flushCur();
        const origN = parseInt(mStart[1], 10);
        const rest = (mStart[2] || '').trim();
        cur = {
          id: 'q_' + (questions.length + 1) + '_' + i,
          qNum: origN, origLabel: (isExQItem ? 'Ex ' : 'Câu ') + origN,
          type: secType, sectionTitle: secTitle || majorHeader || 'BÀI TẬP TỔNG HỢP',
          sectionContext: secContext, stem: '', cue: '',
          options: { A: '', B: '', C: '', D: '' }, needsUnderlineReview: false
        };
        if (rest) {
          const idxA = rest.search(/(?:^|\s)[Aa][.):]\s*\S/);
          if (idxA !== -1 && secType !== 'transformation' && mode !== 'transformation') {
            cur.stem = rest.slice(0, idxA).trim();
            extractFlexOptionsV12(rest.slice(idxA), cur.options);
            if (['A', 'B', 'C', 'D'].every(k => cur.options[k])) flushCur();
          } else {
            const mCueSplit = rest.match(/^([\s\S]+?)(?:\s{3,}|→\s*)([A-Z"“][^"]{2,80})$/);
            if (mCueSplit && (secType === 'transformation' || mode === 'transformation')) {
              cur.stem = mCueSplit[1].trim();
              cur.cue = mCueSplit[2].trim();
            } else {
              cur.stem = rest;
            }
          }
        }
        continue;
      }

      if (cur) {
        if (secType !== 'transformation' && mode !== 'transformation' && /(?:^|\s)(?:[A-Da-d][.):]|_{3,}\.)\s*\S/.test(t)) {
          extractFlexOptionsV12(t, cur.options);
          if (['A', 'B', 'C', 'D'].every(k => cur.options[k])) flushCur();
        } else if (secType === 'transformation' || mode === 'transformation') {
          if (/^(?:=>|→|->|["“]|Gợi ý|Rewrite|Finish|\()/.test(t) || t.includes('___') || t.includes('...') || (!cur.cue && t.length <= 95)) {
            const cleanCue = t.replace(/^[→=>-]+\s*/, '').trim();
            if (cleanCue && !/^[_.\s]+$/.test(cleanCue)) cur.cue = cur.cue ? (cur.cue + ' ' + cleanCue) : cleanCue;
          } else if (t.length <= 180) {
            cur.stem = (cur.stem + ' ' + t).trim();
          }
        } else if (!cur.options.A && t.length <= 280) {
          cur.stem = (cur.stem + ' ' + t).trim();
        }
      }
    }
    flushCur();

    const numbered = questions.map((q, idx) => ({
      ...q,
      origLabel: q.origLabel || ('Câu ' + (q.qNum || (idx + 1))),
      qNum: idx + 1
    }));
    return window.purgeEltHandoutQuestionsV14(numbered).questions;
  };

  window.ELT_SOLVER_PARSER_V14_READY = true;
})();
