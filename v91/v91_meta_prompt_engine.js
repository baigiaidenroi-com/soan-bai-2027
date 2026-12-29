/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.8 ZERO-COMPROMISE MASTER (UNIFORM VOCAB + FULL-MEANING ABSTRACT METAPHORS + RAW 1-BIT STORY + ZERO ROL-TYPO + ANTI-FAKE PREP TRAPS)
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * V9.6 Breakthrough Upgrades:
 *  1. PREP DUAL-BADGE TRAP SYSTEM: For phrases with an exam confusion trap:
 *     - MAIN target prep = SOLID JET-BLACK RECTANGULAR FRAME (■) with GIANT WHITE text
 *       (100% illustrated by the manga artwork!)
 *     - TRAP bonus prep  = HOLLOW WHITE OVAL/CIRCLE PILL (◯) with crisp 2.2pt black outline
 *       & bold black text beside it (~80% height, reminder ONLY — NOT drawn in artwork!)
 *     - Compact English legend "■ MAIN (SHOWN)  |  ◯ TRAP (CHECK)" in empty middle-bar right!
 *  2. ANTI-TYPO BRAND URL LOCK: Explicit 'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M' (ends in I, NEVER L!)
 *  3. PURE INK-GEOMETRY SHUT LAUGHING ARCHES ('^ ^') FOR MR. TIEN (eliminates 'eyes' token
 *     trigger inside round glasses -> fixes P10/P11, Prep & WF staring dot-pupil regressions!)
 *  4. STORY ERA-ADAPTER + 12 UNIQUE SFX LOCK (adapts modern keywords like SCUBA DIVING into
 *     story-era visuals; guarantees 12 distinct SFX with 0 duplicates!)
 *  5. VOCAB DOUBLE-WIDE 1-LINE COLOSSAL TEXT RULE + WORD FORM 26%-HEIGHT ROOT PILLS!
 * ============================================================================
 */
(function (global) {
  'use strict';

  var MULTI_PARTICLES = [
    'OUT OF', 'DOWN ON', 'AWAY FROM', 'FORWARD TO', 'UP WITH',
    'BACK ON', 'ON WITH', 'INTO', 'ONTO', 'OVER', 'THROUGH',
    'ABOUT', 'AFTER', 'AGAINST', 'ALONG', 'AROUND', 'FROM', 'WITH'
  ];
  var SINGLE_PARTICLES = [
    'OF', 'TO', 'IN', 'ON', 'AT', 'BY', 'FOR', 'UP', 'OFF', 'OUT', 'DOWN', 'AWAY', 'BACK'
  ];

  // Curated Grade 6-9 high-frequency same-base preposition swap traps (strictly 1 primary trap per phrase)
  var BUILTIN_PREP_TRAPS = {
    'BE AMAZED AT': 'BY',
    'BE AMAZED BY': 'AT',
    'BE RESPONSIBLE FOR': 'TO',
    'BE RESPONSIBLE TO': 'FOR',
    'BE KNOWN FOR': 'AS',
    'BE KNOWN AS': 'FOR',
    'BE FAMOUS FOR': 'AS',
    'BE RENOWNED FOR': 'AS',
    'BE AVAILABLE FOR': 'TO',
    'BE EXCITED TO': 'ABOUT',
    'BE EXCITED ABOUT': 'TO',
    'DIFFER FROM': 'IN',
    'BE DIFFERENT FROM': 'IN',
    'BE GOOD AT': 'FOR',
    'BE GOOD FOR': 'AT',
    'BE MADE OF': 'FROM',
    'BE MADE FROM': 'OF',
    'BE IMPORTANT TO': 'FOR',
    'BE IMPORTANT FOR': 'TO',
    'BE COVERED IN': 'WITH',
    'BE COVERED WITH': 'IN',
    'ASK FOR': 'ABOUT',
    'ASK ABOUT': 'FOR',
    'AGREE WITH': 'TO',
    'AGREE TO': 'WITH',
    'DIE OF': 'FROM',
    'DIE FROM': 'OF',
    'DIE OUT': 'OF',
    'DEAL WITH': 'IN',
    'CARE ABOUT': 'FOR',
    'CARE FOR': 'ABOUT',
    'COMPLAIN ABOUT': 'TO',
    'APOLOGIZE FOR': 'TO',
    'APOLOGIZE TO': 'FOR',
    'APPLY FOR': 'TO',
    'APPLY TO': 'FOR',
    'PROTECT FROM': 'AGAINST',
    'RESULT IN': 'FROM',
    'RESULT FROM': 'IN',
    'CONSIST OF': 'IN',
    'TURN OFF': 'ON',
    'TURN ON': 'OFF',
    'TURN UP': 'DOWN',
    'TURN DOWN': 'UP',
    'TURN OUT': 'UP',
    'LOOK AFTER': 'FOR',
    'LOOK AT': 'FOR',
    'LOOK FOR': 'AFTER',
    'FILL IN': 'OUT',
    'TAKE OVER': 'UP',
    'PUT UP WITH': 'OFF',
    'LEAVE FOR': 'FROM',
    'CUT DOWN ON': 'OFF',
    'COME ACROSS': 'UP WITH'
  };

  var POSITIVE_CAMEO_REGEX = /(EDUCAT|TEACH|LEARN|SCHOOL|CLASS|STUDY|PUBLIC|RESPONSIB|ADMIR|DISCOVER|CONTRIB|AWARENESS|FUTURE|PRESERV|PROTECT|SUSTAIN|EXPLOR|EXCITED|AMAZED|TAKE CARE|KNOW|GUIDE|TRAIN|ADVICE|POSSESS TALENT|RAISE AWARENESS)/i;
  var NEGATIVE_CAMEO_REGEX = /(HESITAT|DESTROY|DANGER|HARM|POLLUT|SUFFER|ERUPT|DAMAG|WASTE|RISK|DESERT|RESTRICT|CRISIS|KILL|DIE|LOSS|FEAR|WORR|CONCERNED)/i;

  // Shared Positive-Geometry Mr. Tien Portrait Spec (ZERO "eyes" word inside glasses!)
  var MR_TIEN_PURE_CLOSED_SPEC =
    'VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-wide squishy mochi cheeks, adorable soft round double chin, plump round torso, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses where EACH round lens contains ONLY ONE thick joyful upward-curved solid-black ink crescent arch (\'^ ^\' / \'∩ ∩\', squeezed completely shut in pure laughing bliss, with 100% pure blank white space below each black arch inside the lens!), wide beaming smile, PURE-WHITE collared shirt, solid jet-black polka-dot bowtie';

  function cleanToken(str) {
    return String(str || '')
      .replace(/^\s*[\d]+[\.\)\-:]\s*/g, '')
      .replace(/\/[^\/]+\//g, '')
      .replace(/\((?:n|v|adj|adv|phr|prep|pv|n\/v|v\/n)\)/gi, '')
      .replace(/[*•▪►➤]/g, '')
      .replace(/\s*[:=–—-]\s*[\u00C0-\u1EF9].*$/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }

  function sanitizeVocabList(rawItems) {
    var arr = Array.isArray(rawItems) ? rawItems : String(rawItems || '').split(/[\n,|]+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var cleaned = cleanToken(arr[i]);
      if (cleaned && !seen[cleaned]) {
        seen[cleaned] = true;
        out.push(cleaned);
      }
    }
    return out;
  }

  function sanitizeWordFormList(rawFamilies, maxRoots, maxDerivs) {
    maxRoots = maxRoots || 20;
    maxDerivs = maxDerivs || 5;
    var families = [];
    if (Array.isArray(rawFamilies)) {
      for (var i = 0; i < rawFamilies.length; i++) {
        var f = rawFamilies[i] || {};
        var root = cleanToken(f.root || '');
        var rawD = Array.isArray(f.derivatives) ? f.derivatives : String(f.derivatives || '').split(/[,;|]+/);
        var derivs = [];
        for (var j = 0; j < rawD.length && derivs.length < maxDerivs; j++) {
          var d = cleanToken(rawD[j]);
          if (d && d !== root && derivs.indexOf(d) === -1) derivs.push(d);
        }
        if (root && derivs.length > 0) families.push({ root: root, derivatives: derivs });
      }
    } else {
      var lines = String(rawFamilies || '').split(/\n+/);
      for (var k = 0; k < lines.length; k++) {
        var parts = lines[k].split(/->|=>|:/);
        if (parts.length >= 2) {
          var r = cleanToken(parts[0]);
          var ds = parts[1].split(/[,;|]+/).map(cleanToken).filter(function (x) { return x && x !== r; }).slice(0, maxDerivs);
          if (r && ds.length > 0) families.push({ root: r, derivatives: ds });
        }
      }
    }
    return families.slice(0, maxRoots);
  }

  function splitPrepPhrase(rawPhrase) {
    var cleaned = cleanToken(rawPhrase);
    if (!cleaned) return null;

    if (cleaned.indexOf('+') !== -1) {
      var parts = cleaned.split('+');
      var b = parts[0].trim();
      var p = parts.slice(1).join('+').trim();
      if (b && p) return { base: b, prep: p };
    }

    for (var i = 0; i < MULTI_PARTICLES.length; i++) {
      var mp = MULTI_PARTICLES[i];
      if (cleaned.length > mp.length + 1 && cleaned.slice(-(mp.length + 1)) === ' ' + mp) {
        return { base: cleaned.slice(0, -(mp.length + 1)).trim(), prep: mp };
      }
    }
    for (var j = 0; j < SINGLE_PARTICLES.length; j++) {
      var sp = SINGLE_PARTICLES[j];
      if (cleaned.length > sp.length + 1 && cleaned.slice(-(sp.length + 1)) === ' ' + sp) {
        return { base: cleaned.slice(0, -(sp.length + 1)).trim(), prep: sp };
      }
    }
    var words = cleaned.split(' ');
    if (words.length >= 2) {
      return { base: words.slice(0, -1).join(' '), prep: words[words.length - 1] };
    }
    return { base: cleaned, prep: '' };
  }

  /**
   * Extract a clean same-base secondary trap preposition from raw confuse text (e.g., Bước 4 Dễ nhầm / P2)
   * OR fallback to BUILTIN_PREP_TRAPS. Always returns '' if no genuine distinct same-base prep exists.
   */
  function extractTrapPrepForPhrase(base, mainPrep, rawConfuseText) {
    var bUp = cleanToken(base);
    var pUp = cleanToken(mainPrep);
    var fullKey = (bUp + ' ' + pUp).replace(/\s+/g, ' ').trim();
    var coreBase = bUp.replace(/^BE\s+/i, '').trim();

    // 1) Parse explicit confuse text from App data first!
    if (rawConfuseText && coreBase.length >= 2) {
      var src = String(rawConfuseText || '').replace(/\[⚠️\s*DỄ\s*NHẦM\s*:/gi, '').toUpperCase();
      var segments = src.split(/[|;]+/);
      var allParticles = MULTI_PARTICLES.concat(SINGLE_PARTICLES);
      var escCore = coreBase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');

      for (var s = 0; s < segments.length; s++) {
        var seg = segments[s].split(/→|->|\(/)[0].trim();
        if (!seg) continue;
        // Match `(?:BE )?<coreBase> <PARTICLE>`
        var rx = new RegExp('(?:^|\\b)(?:BE\\s+)?' + escCore + '\\s+([A-Z]+(?:\\s+[A-Z]+)?)', 'i');
        var m = seg.match(rx);
        if (m && m[1]) {
          var cand = m[1].trim().toUpperCase();
          // Check longest valid particle match
          for (var pi = 0; pi < allParticles.length; pi++) {
            var pTok = allParticles[pi];
            if (cand === pTok || cand.indexOf(pTok + ' ') === 0) {
              if (pTok !== pUp) return pTok;
            }
          }
        }
      }
    }

    // 2) Fallback to curated high-frequency Grade 6-9 exam traps
    if (BUILTIN_PREP_TRAPS[fullKey] && BUILTIN_PREP_TRAPS[fullKey] !== pUp) {
      return BUILTIN_PREP_TRAPS[fullKey];
    }
    return '';
  }

  function sanitizePrepList(rawItems, enableTraps) {
    var useTraps = enableTraps !== false;
    var arr = Array.isArray(rawItems) ? rawItems : String(rawItems || '').split(/[\n,|]+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var item = arr[i];
      var parsed = null;
      var explicitTrap = '';
      var rawConfuse = '';

      if (item && typeof item === 'object') {
        if (item.base && item.prep) {
          parsed = { base: cleanToken(item.base), prep: cleanToken(item.prep) };
        } else if (item.phrase || item.word) {
          parsed = splitPrepPhrase(item.phrase || item.word);
        }
        explicitTrap = item.trapPrep ? cleanToken(item.trapPrep) : '';
        rawConfuse = item.confuse || '';
      } else {
        parsed = splitPrepPhrase(item);
      }

      if (parsed && parsed.base && parsed.prep) {
        var key = parsed.base + '+' + parsed.prep;
        if (!seen[key]) {
          seen[key] = true;
          var trapPrep = '';
          if (useTraps) {
            trapPrep = explicitTrap || extractTrapPrepForPhrase(parsed.base, parsed.prep, rawConfuse);
            if (trapPrep === parsed.prep) trapPrep = '';
          }
          out.push({ base: parsed.base, prep: parsed.prep, trapPrep: trapPrep });
        }
      }
    }
    return out;
  }

  function itemLabelOf(x) {
    return typeof x === 'string' ? x : (x.root || (x.base + ' + ' + x.prep));
  }

  function detectMrTienCell(items, fallbackIndex) {
    if (!items || !items.length) return '';
    fallbackIndex = fallbackIndex || 0;
    for (var i = 0; i < items.length; i++) {
      var lbl = itemLabelOf(items[i]);
      if (POSITIVE_CAMEO_REGEX.test(lbl) && !NEGATIVE_CAMEO_REGEX.test(lbl)) {
        return lbl;
      }
    }
    for (var j = 0; j < items.length; j++) {
      var lbl2 = itemLabelOf(items[j]);
      if (!NEGATIVE_CAMEO_REGEX.test(lbl2)) {
        return lbl2;
      }
    }
    return itemLabelOf(items[Math.min(fallbackIndex, items.length - 1)]);
  }

  function extractKeywordsInStoryOrder(storyText, rawKeywords) {
    var cleanKws = sanitizeVocabList(rawKeywords || []);
    var storyStr = String(storyText || '');
    if (!storyStr.trim() || !cleanKws.length) {
      return { ordered: cleanKws, matchedCount: 0, totalCount: cleanKws.length };
    }
    var storyUpper = storyStr.toUpperCase();
    var matched = [];
    var unmatched = [];

    for (var i = 0; i < cleanKws.length; i++) {
      var kw = cleanKws[i];
      var esc = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      var rx = new RegExp('\\b' + esc + '(?:S|ES|D|ED|ING)?\\b', 'i');
      var m = storyUpper.match(rx);
      if (m && typeof m.index === 'number') {
        matched.push({ kw: kw, pos: m.index });
      } else {
        var idx = storyUpper.indexOf(kw);
        if (idx !== -1) {
          matched.push({ kw: kw, pos: idx });
        } else {
          unmatched.push(kw);
        }
      }
    }

    matched.sort(function (a, b) { return a.pos - b.pos; });
    var ordered = matched.map(function (x) { return x.kw; }).concat(unmatched);
    return {
      ordered: ordered,
      matchedCount: matched.length,
      totalCount: cleanKws.length
    };
  }

  function describeAlignedZoneGrid(count, rows, preferredSpanLabel) {
    count = Math.max(1, count || 1);
    rows = Math.max(1, rows || 2);
    var cols = Math.max(1, Math.ceil(count / rows));
    var capacity = cols * rows;
    var diff = capacity - count;

    if (diff === 0) {
      return {
        cols: cols,
        rows: rows,
        hasSpan: false,
        spanCellLabel: '',
        spec: cols + ' columns x ' + rows + ' rows = ' + count + ' identical rectangular cells (100% aligned vertical borders)'
      };
    }
    if (diff === 1) {
      var targetSpan = preferredSpanLabel || 'the last cell on the bottom row';
      var spanNote = preferredSpanLabel
        ? ('make the featured cell \'' + preferredSpanLabel + '\' DOUBLE-WIDE spanning 2 columns')
        : ('make the last cell on the bottom row DOUBLE-WIDE spanning 2 columns');
      return {
        cols: cols,
        rows: rows,
        hasSpan: true,
        spanCellLabel: targetSpan,
        spec: cols + ' aligned columns x ' + rows + ' equal-height rows = ' + count + ' cells total (' + spanNote + ' so EVERY vertical grid line aligns 100% cleanly across all rows — ZERO jagged misaligned columns!)'
      };
    }
    var rowCounts = [];
    var rem = count;
    for (var r = 0; r < rows; r++) {
      var rc = Math.ceil(rem / (rows - r));
      rowCounts.push(rc);
      rem -= rc;
    }
    return {
      cols: cols,
      rows: rows,
      hasSpan: true,
      spanCellLabel: '',
      spec: rows + ' equal-height rows (' + rowCounts.map(function (c, idx) { return 'Row ' + (idx + 1) + ': ' + c + ' cells'; }).join('; ') + ' = ' + count + ' cells total, full-width flush alignment)'
    };
  }

  function describeUniformVocabZone(count, rows, zoneName, allowMascotTile) {
    count = Math.max(1, count || 1);
    rows = Math.max(1, rows || 2);
    var cols = Math.max(1, Math.ceil(count / rows));
    var capacity = cols * rows;
    var spare = capacity - count;

    if (spare === 0) {
      return {
        cols: cols,
        rows: rows,
        spare: 0,
        fillerType: '',
        spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' 100% IDENTICAL EQUAL-SIZE rectangular cells (ALL ' + count + ' vocab cells share the EXACT same width & height — ZERO oversized double-wide cells!)'
      };
    }
    if (spare === 1) {
      var fillerType = allowMascotTile ? 'MR_TIEN_MASCOT' : 'UNIT_GOAL_BADGE';
      var fillerDesc = allowMascotTile
        ? 'the 1 remaining equal-size bottom-right slot holds ONE adorable 1-column MR. TIEN MASCOT TILE ("STUDY SMART!" + smiling Mr. Tien + BAIGIAIDENROI.COM)'
        : 'the 1 remaining equal-size bottom-right slot holds ONE clean 1-column "UNIT MASTERED • 100%" Trophy/Star Brand Badge (BAIGIAIDENROI.COM)';
      return {
        cols: cols,
        rows: rows,
        spare: 1,
        fillerType: fillerType,
        spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' 100% IDENTICAL EQUAL-SIZE rectangular cells (' + count + ' uniform vocab cells + ' + fillerDesc + ' — EVERY SINGLE vocab cell has the EXACT SAME width & height, ZERO stretched double-wide vocab cells, 100% aligned vertical grid lines!)'
      };
    }
    // If spare >= 2, pick tighter row/col fit to keep spare <= 1 whenever possible
    var altRows = rows === 3 ? 2 : rows;
    var altCols = Math.max(1, Math.ceil(count / altRows));
    var altCap = altCols * altRows;
    var altSpare = altCap - count;
    if (altSpare <= 1) {
      return describeUniformVocabZone(count, altRows, zoneName, allowMascotTile);
    }
    return {
      cols: cols,
      rows: rows,
      spare: spare,
      fillerType: allowMascotTile ? 'MR_TIEN_MASCOT' : 'UNIT_GOAL_BADGE',
      spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' IDENTICAL EQUAL-SIZE cells (' + count + ' uniform vocab cells + ' + spare + ' equal-size brand/study badge tile(s) at bottom-right so ALL vocab cells share 100% IDENTICAL width & height!)'
    };
  }

  function computeVocabGrid(n, themedGroups) {
    if (Array.isArray(themedGroups) && themedGroups.length === 3) {
      var g1 = sanitizeVocabList(themedGroups[0]);
      var g2 = sanitizeVocabList(themedGroups[1]);
      var g3 = sanitizeVocabList(themedGroups[2]);
      var total = g1.length + g2.length + g3.length;
      if (total > 0) {
        var rTop = (Math.max(g1.length, g2.length) >= 9) ? 3 : 2;
        var mascotUsed = false;
        var z1Spec = describeUniformVocabZone(g1.length, rTop, 'Theme 1', !mascotUsed);
        if (z1Spec.fillerType === 'MR_TIEN_MASCOT') mascotUsed = true;
        var z2Spec = describeUniformVocabZone(g2.length, rTop, 'Theme 2', !mascotUsed);
        if (z2Spec.fillerType === 'MR_TIEN_MASCOT') mascotUsed = true;
        var z3Spec = describeUniformVocabZone(g3.length, 2, 'Theme 3', !mascotUsed);
        if (z3Spec.fillerType === 'MR_TIEN_MASCOT') mascotUsed = true;

        var spareTotal = z1Spec.spare + z2Spec.spare + z3Spec.spare;
        return {
          mode: 'themed',
          z1: g1, z2: g2, z3: g3,
          topLeftCount: g1.length, topRightCount: g2.length, bottomCount: g3.length,
          gridTopLeft: z1Spec.spec,
          gridTopRight: z2Spec.spec,
          gridBottom: z3Spec.spec,
          hasMascotFillerTile: mascotUsed,
          mascotZone: z1Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 1 bottom-right'
            : (z2Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 2 bottom-right'
            : (z3Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '')),
          totalColsDesc: (rTop + 2) + ' equal-height rows (' + total + ' UNIFORM equal-size vocab cells across 3 true Themes: ' + g1.length + ' + ' + g2.length + ' + ' + g3.length + (spareTotal ? (' + ' + spareTotal + ' equal-size Mascot/Brand tile)') : ')'),
          warning: spareTotal > 0
            ? ('Số từ 3 Theme là ' + g1.length + '/' + g2.length + '/' + g3.length + ' -> V9.8 giữ 100% ô từ vựng CÙNG KÍCH THƯỚC ĐỀU NHAU (0 ô nào bị phình to bất thường!) và đặt thẻ Mascot Thầy Tiến vào đúng 1 ô lẻ trống.')
            : null
        };
      }
    }

    if (n >= 32) {
      var tl = 12, tr = 12, bot = n - 24;
      var botSpec = describeUniformVocabZone(bot, 2, 'Bottom', true);
      return {
        mode: 'flat',
        topLeftCount: tl, topRightCount: tr, bottomCount: bot,
        gridTopLeft: '4 columns x 3 rows = 12 100% IDENTICAL rectangular cells',
        gridTopRight: '4 columns x 3 rows = 12 100% IDENTICAL rectangular cells',
        gridBottom: botSpec.spec,
        hasMascotFillerTile: botSpec.fillerType === 'MR_TIEN_MASCOT',
        mascotZone: botSpec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '',
        totalColsDesc: '5 equal-height rows (' + n + ' UNIFORM equal-size vocab cells)',
        warning: botSpec.spare > 0 ? ('Hiện có ' + n + ' từ -> V9.8 đặt thẻ Mascot Thầy Tiến vào 1 ô lẻ trống để 100% từ vựng bằng kích thước nhau tuyệt đối.') : null
      };
    }
    var perZone = Math.max(1, Math.ceil(n / 3));
    var rem = Math.max(0, n - perZone * 2);
    var mUsed = false;
    var s1 = describeUniformVocabZone(perZone, 2, 'T1', !mUsed); if (s1.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    var s2 = describeUniformVocabZone(perZone, 2, 'T2', !mUsed); if (s2.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    var s3 = describeUniformVocabZone(Math.max(1, rem), 2, 'T3', !mUsed); if (s3.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    return {
      mode: 'flat',
      topLeftCount: perZone, topRightCount: perZone, bottomCount: rem,
      gridTopLeft: s1.spec,
      gridTopRight: s2.spec,
      gridBottom: s3.spec,
      hasMascotFillerTile: mUsed,
      mascotZone: s1.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 1 bottom-right' : (s2.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 2 bottom-right' : (s3.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '')),
      totalColsDesc: '4 equal-height rows (' + n + ' UNIFORM equal-size vocab cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.8 tự căn lưới 5x4 không lệch cột).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.8 tự căn lưới 4x4).') : null };
    return { formula: describeAlignedZoneGrid(n, 3, '').spec, cols: 4, rows: 3, warning: null };
  }

  function computePrepGrid(prepCount, pvCount, mrTienCell) {
    var mrInTop = mrTienCell && prepCount % 2 === 1;
    var mrInBot = mrTienCell && pvCount % 2 === 1;
    var topSpec = describeAlignedZoneGrid(prepCount, 2, mrInTop ? mrTienCell : '');
    var botSpec = describeAlignedZoneGrid(pvCount, 2, mrInBot ? mrTienCell : '');
    return {
      gridTop: topSpec.spec,
      gridBottom: botSpec.spec,
      topCols: topSpec.cols,
      botCols: botSpec.cols,
      warning: (topSpec.hasSpan || botSpec.hasSpan)
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.8 tự mở rộng 1 ô thành rộng 2 cột để đường kẻ dọc thẳng tắp 100%.')
        : null
    };
  }

  // ==========================================================================
  // BUILDER 1: VOCABULARY (V9.6 MAX-SCALE + ANTI-TYPO BRAND + 1-LINE DOUBLE-WIDE)
  // ==========================================================================
  function buildVocabMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: VOCABULARY';
    var sec1 = cfg.section1 || '// SECTION 1';
    var sec2 = cfg.section2 || '// SECTION 2';
    var sec3 = cfg.section3 || '// SECTION 3';
    var meaningMap = cfg.meaningMap || {};

    var grid, z1, z2, z3, items;
    if (Array.isArray(cfg.themedGroups) && cfg.themedGroups.length === 3) {
      grid = computeVocabGrid(0, cfg.themedGroups);
      z1 = grid.z1; z2 = grid.z2; z3 = grid.z3;
      items = z1.concat(z2, z3);
    } else {
      items = sanitizeVocabList(cfg.items || []);
      grid = computeVocabGrid(items.length, null);
      z1 = items.slice(0, grid.topLeftCount);
      z2 = items.slice(grid.topLeftCount, grid.topLeftCount + grid.topRightCount);
      z3 = items.slice(grid.topLeftCount + grid.topRightCount);
    }

    var useMascotTile = Boolean(grid.hasMascotFillerTile);
    var mrTienCell = useMascotTile
      ? ('DEDICATED 1-COLUMN MASCOT TILE (' + grid.mascotZone + ')')
      : (cfg.mrTienCell || detectMrTienCell(items, Math.min(20, Math.max(0, items.length - 1))));

    var formatVocListWithMeaning = function (arr) {
      return arr.map(function (w) {
        var m = meaningMap[w] || meaningMap[w.toUpperCase()] || '';
        return m ? (w + ' {meaning for visual accuracy ONLY, NEVER print Vietnamese: ' + m + '}') : w;
      }).join('\n  - ');
    };

    var mrTienRuleLine = useMascotTile
      ? ('- DEDICATED EQUAL-SIZE MR. TIEN MASCOT TILE (IN THE 1 SPARE SLOT AT ' + grid.mascotZone.toUpperCase() + ' — SO ALL ' + items.length + '/' + items.length + ' VOCAB WORDS KEEP THEIR OWN DEDICATED FULL-MEANING ILLUSTRATION AND 100% IDENTICAL CELL SIZE!): Fill that 1 equal-size rectangular cell with bold top text "STUDY SMART!" above a giant shoulders-up Japanese manga close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + ' giving an enthusiastic double thumbs-up!')
      : ('- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the entire lower 68% of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + items.length + ' từ vựng (đã chia chuẩn 3 Theme + đính kèm nghĩa chuẩn cho từng từ để vẽ đúng 100% khái niệm trừu tượng!) đã nạp đủ ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang theo TIÊU CHUẨN V9.8 ZERO-COMPROMISE: (1) 100% MỌI Ô TỪ VỰNG PHẢI CÓ KÍCH THƯỚC BẰNG NHAU TUYỆT ĐỐI (CẤM TUYỆT ĐỐI kéo giãn 1 từ đơn lẻ như SAND DUNE to gấp đôi các ô khác! Nếu 1 Theme bị lẻ 1 ô trống thì dùng ĐÚNG 1 ô bằng kích thước đó làm Thẻ Mascot Thầy Tiến \'STUDY SMART!\' để lưới thẳng tắp 100%!), (2) BỘ LUẬT DIỄN TẢ FULL NGHĨA CHO MỌI TỪ TRỪU TƯỢNG / KHOA HỌC / THÀNH NGỮ (CẤM vẽ ẩn dụ lười 1 vật gây hiểu sai như dấu chân có 1 chiếc lá cho CARBON/ECOLOGICAL FOOTPRINT, hay đôi giày leo cầu thang cho TAKE STEPS, hay cái cờ-lê bánh răng cho HUMAN ACTIVITY! Mọi từ trừu tượng PHẢI kết hợp 2–3 tín hiệu nhân-quả chứng minh TRỌN VẸN nghĩa gốc trong [APP_DATA_BLOCK] nhìn 1 giây hiểu ngay!), (3) CHỮ TỪ KHÓA 2 DÒNG PHÓNG CỰC ĐẠI TRÀN 94-98% BỀ NGANG Ô & 32-36% CHIỀU CAO Ô + HÌNH MACRO CHẠM 3 MÉP TRÊN NỀN TRẮNG TINH 30/70, (4) KHÓA CHÍNH TẢ TUYỆT ĐỐI THƯƠNG HIỆU \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (kết thúc đúng R-O-I rồi tới .COM!). Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (680-860 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational vocabulary poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PIXELS!):',
      '- High-craft mature Japanese Shonen/Seinen manga G-pen linework (bold 3pt outer silhouettes, sharp tapered strokes, glossy solid-black hair with crisp triangular white shine cuts — NEVER childish western cartoons!).',
      '- PUNCHY 30/70 BINARY CONTRAST: Every cell MUST feature bold 30% SOLID JET-BLACK (#000000) ink masses/silhouettes/cast shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- ZERO GRAY SCENIC BACKGROUNDS: STRICTLY FORBIDDEN gray skies, gray oceans, gray mountains, gray walls, gray clouds, pencil shading, halftone dots, or midtone fills! Isolate bold foreground manga concept scenes cleanly against 100% pure blank #FFFFFF white paper!',
      '',
      '100% UNIFORM EQUAL-SIZE CELL ARCHITECTURE (' + grid.totalColsDesc + ' — ZERO OVERSIZED DOUBLE-WIDE VOCAB CELLS!) + ULTRA-THIN 2.2% BARS:',
      '- TOP ULTRA-THIN BAR (2.2% height ONLY, flush with grid edges, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- TOP-LEFT ZONE (' + z1.length + ' vocab items): ' + grid.gridTopLeft + '.',
      '- TOP-RIGHT ZONE (' + z2.length + ' vocab items): ' + grid.gridTopRight + '.',
      '- MIDDLE ULTRA-THIN BAR (2.2% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec3 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends strictly with capital R-O-I immediately before .COM!).',
      '- BOTTOM ZONE (' + z3.length + ' vocab items): ' + grid.gridBottom + '.',
      '- MANDATORY UNIFORMITY RULE: EVERY SINGLE ONE of the ' + items.length + ' vocabulary cells MUST share 100% IDENTICAL width and height! STRICTLY FORBIDDEN stretching any single vocabulary word (such as SAND DUNE) into an oversized double-wide cell! Keep EVERY word STRICTLY inside its assigned Theme zone from [APP_DATA_BLOCK].',
      '',
      'MAX-SCALE EDGE-TO-EDGE COLOSSAL 2-LINE KEYWORDS ACROSS ALL ' + items.length + '/' + items.length + ' UNIFORM CELLS (94-98% CELL WIDTH & 32-36% CELL HEIGHT!):',
      '- ZERO horizontal divider lines, ZERO pill boxes, ZERO cell numbers, ZERO Vietnamese words, ZERO extra sign text inside illustrations (ONLY tiny scientific chemical formulas like CO2/O3/365 when scientifically essential)!',
      '- ALL ' + items.length + '/' + items.length + ' uniform vocab cell tops MUST keep a PURE WHITE (#FFFFFF) top band with CENTER-ALIGNED, COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON BLOCK SOLID JET-BLACK (#000000) UPPERCASE LETTERING (NEVER invert any cell to white-on-black!).',
      '- Stack 2-word/3-word phrases tightly on 2 GIANT FAT LINES stretching 94-98% ACROSS CELL WIDTH (only 1mm left/right margin!) and filling 32-36% OF CELL HEIGHT — scale short phrases UP HUGE so there is ZERO wasted shoulder space! Wrap lettering with a crisp 3pt pure-white knockout halo.',
      '',
      'V9.8 FULL-MEANING ABSTRACT & SCIENTIFIC CONCEPT VISUALIZATION PROTOCOL (BAN LAZY LITERAL PUNS! — PROVE 100% FULL MEANING IN 1 SECOND!):',
      '- Immediately below the giant 2-line keyword, ZOOM 3X CLOSER to fill 100% of the lower 64-68% bleeding into left, right, and bottom borders!',
      '- CRITICAL ANTI-LITERAL RULE FOR ABSTRACT, SCIENTIFIC, AND IDIOMATIC PHRASES: NEVER draw lazy single-object literal puns that mislead students! For EVERY abstract, scientific, or idiomatic phrase in [APP_DATA_BLOCK], read its exact meaning and compose a 2-to-3-cue FULL-MEANING graphic metaphor proving CAUSE + EFFECT or FULL SYSTEM in 1 second:',
      '  * CARBON FOOTPRINT / ECOLOGICAL FOOTPRINT: Draw a GIANT JET-BLACK FOOTPRINT STAMPED HARD ONTO A CRACKED EARTH GLOBE PACKED INSIDE WITH SMOKING FACTORY CHIMNEYS, CAR EXHAUST, TRASH & TINY "CO2" PUFFS (proving human environmental/carbon impact — NEVER just a cute leaf inside a foot!).',
      '  * TAKE STEPS (meaning take concrete measures/actions): Draw a bold progressive 1 -> 2 -> 3 numbered action checklist / stepping-stone plan with hands checking off steps toward a bright goal (NEVER just plain boots climbing stone stairs!).',
      '  * HUMAN ACTIVITY: Draw smoking factories, bulldozers, cars, and urban construction directly impacting nature/trees (NEVER plain mechanic gears and a wrench!).',
      '  * DAMAGED ECOSYSTEM: Draw cracked dry earth + cut tree stump + upside-down dead fish + wilted plants together proving an entire broken ecosystem (NEVER just a single tree stump!).',
      '  * MAINTAIN BIODIVERSITY: Draw protective hands/shield enclosing MULTIPLE diverse species thriving together (butterfly + bird + fish + frog + leafy tree — NEVER just 1 sprout!).',
      '  * FUTURE GENERATION: Draw smiling young children/kids holding a globe and planting a young sapling looking toward a rising sun (NEVER a lone adult portrait!).',
      '  * CRAZY DISH: Draw a wild eccentric shocking dish (giant tentacles/bizarre smoking ingredients popping out of a platter) with a wide-eyed stunned manga reaction (NEVER plain everyday ramen!).',
      '  * POSSESS TALENT: Draw a gifted youth radiating bright star aura mastering music notes, paintbrush, and open book together (NEVER a plain lightbulb!).',
      '  * TAKE ACTION: Draw decisive hands actively pulling an ON action lever / planting / cleaning up in dynamic motion (NEVER just a generic static raised fist!).',
      '  * FEATURE WONDER: Draw a bold spotlight beam / camera viewfinder frame highlighting a breathtaking natural wonder (NEVER an unframed generic waterfall!).',
      mrTienRuleLine,
      '',
      'EXACT ' + items.length + ' UNIFORM CELLS CONTENT (3 TRUE THEMES — FULL-MEANING ABSTRACT METAPHORS + 100% EQUAL-SIZE CELLS):',
      '[Điền gọn ' + items.length + ' ô ĐÚNG 100% theo 3 Theme của [APP_DATA_BLOCK] bằng tiếng Anh (8-12 từ/ô): 100% ô từ vựng CÙNG KÍCH THƯỚC ĐỀU NHAU (KHÔNG ô nào rộng 2 cột!); với MỌI từ trừu tượng/khoa học/thành ngữ BẮT BUỘC mô tả ĐỦ 2-3 tín hiệu nhân-quả diễn tả TRỌN VẸN nghĩa gốc từ [APP_DATA_BLOCK] (tuyệt đối KHÔNG vẽ nghĩa đen ngây ngô như bàn chân có 1 cái lá hay giày leo cầu thang!); đối tượng cận cảnh macro chạm 3 mép trên giấy trắng tinh 30/70; KHÔNG in chữ tiếng Việt lên ảnh!' + (useMascotTile ? (' Thêm đúng 1 ô Mascot Thầy Tiến STUDY SMART! cùng kích thước ở ' + grid.mascotZone + ' với 2 nét cong đen đóng kín ^ ^ trong mắt kính tròn!') : (' MR. TIEN trên ' + mrTienCell + ' chỉ vẽ 2 nét cong đen đóng kín ^ ^ trong mắt kính tròn!')) + ']',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, EXACT brand spelling \'BAIGIAIDENROI.COM\' (ends strictly with R-O-I immediately before .COM!), 100% UNIFORM EQUAL-SIZE VOCAB CELLS (ZERO oversized double-wide vocab cells!), ALL ' + items.length + ' vocab cells edge-to-edge 94-98% width x 32-36% height colossal black 2-line keywords on pure white top (NEVER invert any cell!), FULL-MEANING multi-cue abstract metaphors proving complete textbook definitions (ZERO lazy literal puns!), full-bleed macro 30/70 art touching borders, 100% exact English spelling, ZERO Vietnamese text printed on image, ZERO gray pixels, ZERO distant scenic backgrounds.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả Thương Hiệu BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], kết thúc đúng R-O-I trước dấu chấm .COM?',
      '2. [Cổng 2 - 100% Ô TỪ VỰNG BẰNG KÍCH THƯỚC NHAU (CẤM Ô PHÌNH TO 2 CỘT!)]: Xác nhận KHÔNG có bất kỳ từ vựng nào (như SAND DUNE) bị giãn to gấp đôi các ô khác; nếu Theme lẻ đã dùng đúng 1 ô Mascot Thầy Tiến cùng kích thước để thẳng lưới 100%?',
      '3. [Cổng 3 - DIỄN TẢ FULL NGHĨA 100% TỪ TRỪU TƯỢNG / KHOA HỌC / THÀNH NGỮ]: Đã rà kỹ từng cụm trừu tượng (ECOLOGICAL/CARBON FOOTPRINT, TAKE STEPS, HUMAN ACTIVITY, DAMAGED ECOSYSTEM, MAINTAIN BIODIVERSITY, FUTURE GENERATION, CRAZY DISH, POSSESS TALENT, TAKE ACTION, FEATURE WONDER...) đảm bảo có ĐỦ 2-3 tín hiệu nhân-quả bật trọn nghĩa gốc (0 vẽ nghĩa đen ngây ngô)?',
      '4. [Cổng 4 - Đúng 100% 3 Theme & Đủ ' + items.length + '/' + items.length + ' Từ]: Đúng thứ tự 3 Theme, 0 sai chính tả, 0 dấu *, 0 lọt chữ tiếng Việt lên ảnh?',
      '5. [Cổng 5 - CHỮ TO HẾT CỠ (94-98% NGANG × 32-36% CAO)]: Mọi từ khóa phóng tràn sát mép trái/phải, 100% chữ đen trên nền trắng (cấm đảo nền đen)?',
      '6. [Cổng 6 - HÌNH MACRO FULL-BLEED CHẠM 3 MÉP]: Mọi ô zoom cận cảnh cực đại chạm mép trái-phải-đáy (0 phong cảnh xa nhỏ bé)?',
      '7. [Cổng 7 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: 70% giấy trắng tinh #FFFFFF + 30% mảng đen đặc #000000?',
      '8. [Cổng 8 - Cấm Biển Chữ Thừa Trong Tranh]: Không có chữ biển báo thừa trong tranh?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Trong 2 mắt kính tròn chỉ có duy nhất 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '10. [Cổng 10 - Độ Dài Ngọt 680-860 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Mr. Tien Placement: ' + mrTienCell,
      '- Theme 1 Top-Left (' + z1.length + ') — ' + sec1 + ':\n  - ' + formatVocListWithMeaning(z1),
      '- Theme 2 Top-Right (' + z2.length + ') — ' + sec2 + ':\n  - ' + formatVocListWithMeaning(z2),
      '- Theme 3 Bottom (' + z3.length + ') — ' + sec3 + ':\n  - ' + formatVocListWithMeaning(z3)
    ].join('\n');

    return {
      ready: items.length > 0,
      count: items.length,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      audit: auditCompiledPrompt('VOCAB', prompt),
      prompt: prompt
    };
  }

  function buildWordFormMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: WORD FORM';
    var secTitle = cfg.sectionTitle || '// WORD FORM FAMILIES';
    var rawAll = Array.isArray(cfg.families) ? cfg.families : sanitizeWordFormList(cfg.families || [], 99, 5);
    var totalAvailable = rawAll.length;
    var families = sanitizeWordFormList(cfg.families || [], 20, 5);
    var grid = computeWordFormGrid(families.length);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(families, 0);
    var totalDerivs = 0;
    var compactCount = 0;
    var lines = [];
    for (var i = 0; i < families.length; i++) {
      var dLen = families[i].derivatives.length;
      totalDerivs += dLen;
      var geoTag;
      if (dLen <= 2) {
        compactCount++;
        geoTag = ' [TYPE-A 1-2 DERIVS: SLIM 12% ROOT PILL + COLOSSAL 1.8X-2.0X TALLER SUPER-FAT DERIVATIVES + L-SHAPED ART FILLING RIGHT & LOWER-LEFT!]';
      } else if (dLen === 3) {
        geoTag = ' [TYPE-B3 3 DERIVS: SLIM 12% ROOT PILL + HUGE 1.4X-1.6X TALLER SUPER-FAT DERIVATIVES TIGHTLY FILLING 85% LEFT HEIGHT!]';
      } else {
        geoTag = ' [TYPE-B5 4-5 DERIVS: SLIM 12% ROOT PILL + BIG 1.15X-1.3X TALLER SUPER-FAT DERIVATIVES TIGHTLY STACKED WITH 1MM GAPS!]';
      }
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + geoTag + (families[i].root === mrTienCell ? ' (ONLY human cameo: Mr. Tien)' : ''));
    }

    var warnParts = [];
    if (grid.warning) warnParts.push(grid.warning);
    if (totalAvailable > 20) warnParts.push('Bước 4 có ' + totalAvailable + ' gốc -> đang chọn 20 gốc đầu tiên để chữ phát sinh to tối đa trên lưới 5x4.');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh, gồm ' + compactCount + ' ô TYPE-A) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Tài liệu Luyện Thi Word Form (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') theo TIÊU CHUẨN V9.8 MAX-DERIVATIVE: (1) THU MỎNG VIÊN THUỐC ĐEN CHỨA TỪ GỐC XUỐNG CHỈ CÒN 11–13% CHIỀU CAO Ô & ÔM SÁT KHÍT CHỮ TRẮNG 1.5PX (CẤM TUYỆT ĐỐI vẽ khối hộp đen to béo tốn chỗ như bảng hiệu — giải phóng trọn 85% chiều cao bên dưới cho từ phát sinh!), (2) PHÓNG TỪ PHÁT SINH TO NHẤT HẾT CỠ BẰNG FONT IMPACT/ANTON CONDENSED SIÊU DÀY & XẾP KHÍT 1MM (KHÔNG chừa khoảng trắng thừa giữa các dòng!): ô 1-2 từ phóng TO GẤP 1.8X–2.0X cỡ từ gốc + hình chữ L lấp đáy trái & phải; ô 3 từ phóng TO GẤP 1.4X–1.6X cỡ từ gốc lấp kín 85% chiều cao; ô 4-5 từ phóng TO GẤP 1.15X–1.3X cỡ từ gốc xếp khít tận đáy 97% + khe đệm 2mm bảo vệ chữ dài, (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH, (4) KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), cấm chữ phụ trong biểu tượng, và duy nhất Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở ô \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (640-820 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PENCIL SHADING!):',
      '- PUNCHY 30/70 INK SPOTTING: Every single illustration MUST feature thick 3.2pt solid jet-black outer contours AND bold 30% SOLID JET-BLACK (#000000) ink fills/silhouettes/shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- STRICTLY FORBIDDEN washed-out light-gray pencil sketches, gray washes, halftone dots, or soft shading!',
      '- STRICTLY ZERO EXTRA TEXT LABELS INSIDE ANY ICON (NEVER write MONEY, DONATE, LEFT?, RIGHT?, APPROVED, HELP, or any stray words inside artwork!).',
      '',
      'CRISP 2.4% TOP HEADER STRIP ONLY (FLUSH WITH GRID EDGES - 1.5MM GAP TO ROW 1) + EXACT BRAND SPELLING LOCK:',
      '- Flush with Column 1 left edge: slanted solid-black ribbon with large bold ITALIC pure-white text "' + secTitle + '".',
      '- Flush with rightmost column edge: large legible PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends with capital R-O-I dot C-O-M — straight vertical letter I immediately before .COM!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.6% of image height edge-to-edge.',
      '',
      'V9.8 RAZOR-SLIM ROOT PILL (ONLY 11-13% HEIGHT!) + COLOSSAL MAX-SIZE DERIVATIVE TYPOGRAPHY (ZERO WASTED BLACK BOX SPACE!):',
      '- RAZOR-SLIM AUTO-FIT BLACK ROOT PILL (ALL ' + families.length + '/' + families.length + ' CELLS — NEVER A FAT BLOATED BLACK BLOCK!):',
      '  * At top-left corner (1mm padding), place a RAZOR-SLIM, ULTRA-COMPACT SOLID JET-BLACK (#000000) PILL occupying ONLY 11-13% OF CELL HEIGHT MAX, with TINY 1.5px TIGHT PADDING hugging the crisp bold condensed pure-white (#FFFFFF) ROOT WORD snugly on all 4 sides (pill width MUST shrink to fit the exact root word width — STRICTLY FORBIDDEN giant tall 25% black bricks or wasted empty black margins around the root word!). This frees up 85% vertical space directly below for MASSIVE derivative letters!',
      '- COLOSSAL, EXTRA-TALL, SUPER-FAT DERIVATIVE WORDS PACKED TIGHTLY (ZERO DOUBLE-SPACED VERTICAL GAPS! — IMPACT/ANTON CONDENSED SOLID JET-BLACK #000000 UPPERCASE BLOCK LETTERS):',
      '  * TYPE-A CELLS (1-2 DERIVATIVES): Directly 1mm under the slim 12% root pill, render the 1-2 derivative words at COLOSSAL 1.8X TO 2.0X TALLER CAP HEIGHT THAN THE ROOT WORD (huge, super-fat, extra-tall jet-black letters stretching wide across 56-60% of cell width!) connected by a short stubby 2pt bracket stopping at the last derivative! Expand the bold 30/70 L-shaped manga icon DRAMATICALLY to fill BOTH the entire right half AND the entire lower-left space underneath the giant derivatives!',
      '  * TYPE-B3 CELLS (3 DERIVATIVES): Directly 1mm under the slim 12% root pill, stack all 3 derivatives TIGHTLY (only 1.5mm gap between lines — ZERO blank vertical voids!) at HUGE 1.4X TO 1.6X TALLER CAP HEIGHT THAN THE ROOT WORD, filling the entire 84% vertical height from 15% down to 97% of the left column (58% width, 2mm clean white buffer before right icon)!',
      '  * TYPE-B5 CELLS (4-5 DERIVATIVES): Directly 1mm under the slim 12% root pill, stack all 4-5 derivatives TIGHTLY (only 1mm gap between lines — ZERO wasted whitespace!) at BIG 1.15X TO 1.3X TALLER CAP HEIGHT THAN THE ROOT WORD (always visibly TALLER & BOLDER than the slim root word!), stretching tightly down to 97% of cell height across left 58% width with a crisp 2mm white buffer before the full-bleed right 42% 30/70 macro icon!',
      '- ZERO asterisks *, ZERO cell numbers, 100% PERFECT ENGLISH SPELLING on EVERY single derivative!',
      '- Include a human ONLY in \'' + mrTienCell + '\' for the single unmistakable adorable Mr. Tien cameo: giant shoulders-up Japanese manga close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' — RAZOR-SLIM 12% ROOT PILL + COLOSSAL TIGHTLY-PACKED DERIVATIVES):',
      '[Điền đầy đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh gọn sắc (5-9 từ mô tả biểu tượng manga 30/70 đen đặc / trắng tinh, ghi rõ hộp đen từ gốc SIÊU MỎNG 12% ôm sát chữ 1.5px, từ phát sinh PHÓNG CỰC ĐẠI xếp khít không khoảng trống dọc, ô TYPE-A mở rộng hình chữ L lấp kín đáy trái & phải, CẤM chữ phụ MONEY/DONATE/LEFT/RIGHT/APPROVED, duy nhất \'' + mrTienCell + '\' là Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn)]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, crisp 2.4% top bar with EXACT spelling \'BAIGIAIDENROI.COM\' (ends strictly with R-O-I.C-O-M — letter I right before .COM!). Hex codes are color values only, never print them. EVERY root pill MUST be RAZOR-SLIM (11-13% height MAX, 1.5px tight snug fit — NEVER a bloated black block!). EVERY derivative word MUST be COLOSSAL, EXTRA-FAT, TIGHTLY STACKED (1.8x-2.0x root height on 1-2 derivs; 1.4x-1.6x on 3 derivs; 1.15x-1.3x on 4-5 derivs; ZERO wasted vertical line gaps!) with 100% PERFECT SPELLING, 2mm right text buffer, punchy 30% solid jet-black contrast (ZERO gray pencil washes!), ZERO stray text inside icons, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ I hoa trước .COM (kết thúc đúng R-O-I trước dấu chấm .COM!)?',
      '2. [Cổng 2 - HỘP ĐEN TỪ GỐC SIÊU MỎNG 11–13% ÔM SÁT 1.5PX]: Xác nhận đã THU NHỎ tối đa khung đen bao quanh từ gốc (KHÔNG còn khối đen to béo uổng diện tích!)?',
      '3. [Cổng 3 - TỪ PHÁT SINH TO HẾT CỠ & XẾP KHÍT 1MM KHÔNG KHOẢNG TRỐNG DỌC]: Ô 1-2 từ cao 1.8x–2.0x từ gốc; ô 3 từ cao 1.4x–1.6x; ô 4-5 từ cao 1.15x–1.3x, font Impact/Anton siêu dày?',
      '4. [Cổng 4 - Kiểm Đếm Tuyệt Đối & Chính Tả 100%]: Đủ ' + families.length + '/' + families.length + ' gốc và đủ ' + totalDerivs + '/' + totalDerivs + ' từ phát sinh, 0 lỗi chính tả, 0 dấu *?',
      '5. [Cổng 5 - Hình Chữ L Ở ' + compactCount + ' Ô TYPE-A & Khe Đệm 2mm Ở TYPE-B]: Ô 1-2 từ mở rộng hình chữ L lấp đáy trái & phải; ô 3-5 từ giữ khe đệm 2mm bảo vệ chữ dài?',
      '6. [Cổng 6 - Diệt 100% Chữ Phụ Trong Biểu Tượng]: Không có MONEY, DONATE, LEFT?, RIGHT?, APPROVED?',
      '7. [Cổng 7 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: Mọi biểu tượng 30% mảng đen đặc trên 70% giấy trắng tinh?',
      '8. [Cổng 8 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', trong 2 mắt kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '9. [Cổng 9 - Diệt Nhân Vật Vô Nghĩa]: 19 ô còn lại 100% là biểu tượng/vật thể/bàn tay sát nghĩa 1 giây?',
      '10. [Cổng 10 - Độ Dài Ngọt 640-820 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Section Title: ' + secTitle,
      '- Grid: ' + grid.formula,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Word Form List (' + families.length + ' roots, ' + totalDerivs + ' derivatives — SLIM 12% ROOT PILLS + COLOSSAL TIGHTLY-PACKED DERIVATIVES):',
      lines.join('\n')
    ].join('\n');

    var audit = auditCompiledPrompt('WF', prompt);
    return {
      ready: families.length > 0,
      count: families.length,
      totalDerivs: totalDerivs,
      mrTienCell: mrTienCell,
      warning: warnParts.length ? warnParts.join(' | ') : null,
      audit: audit,
      prompt: prompt
    };
  }

  function buildPrepMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: PREP & PHRASAL VERBS';
    var sec1 = cfg.section1 || '// 1. PREPOSITIONS';
    var sec2 = cfg.section2 || '// 2. PHRASAL VERBS';
    var enableTraps = cfg.enableTraps !== false;
    var preps = sanitizePrepList(cfg.prepositions || [], enableTraps);
    var pvs = sanitizePrepList(cfg.phrasalVerbs || [], enableTraps);
    var allItems = preps.concat(pvs);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(allItems, Math.min(5, Math.max(0, preps.length - 1)));
    var grid = computePrepGrid(preps.length, pvs.length, mrTienCell);

    var trapCount = 0;
    var trapSummary = [];
    for (var ti = 0; ti < allItems.length; ti++) {
      if (allItems[ti].trapPrep) {
        trapCount++;
        trapSummary.push(allItems[ti].base + ' [' + allItems[ti].prep + ' | ◯ ' + allItems[ti].trapPrep + ']');
      }
    }

    var formatEntry = function (p) {
      var k = p.base + ' + ' + p.prep;
      var cameoTag = (k === mrTienCell) ? ' (Mr. Tien cameo)' : '';
      var trapTag = p.trapPrep ? (' [DUAL-BADGE: ■ MAIN BOX "' + p.prep + '" (ILLUSTRATE THIS!) + ◯ BONUS CIRCLE "' + p.trapPrep + '" (REMINDER ONLY)]') : (' [SINGLE-BOX ONLY: ■ "' + p.prep + '" — NO CIRCLE!]');
      return p.base + ' + ' + p.prep + trapTag + cameoTag;
    };

    var prepText = preps.map(formatEntry).join('\n  - ');
    var pvText = pvs.map(formatEntry).join('\n  - ');

    var dualBadgeSection = trapCount > 0
      ? [
          'V9.8 DUAL-BADGE EXAM-TRAP ARCHITECTURE (■ SOLID-BLACK RECTANGULAR FRAME FOR MAIN PREP + ◯ HOLLOW WHITE OVAL/CIRCLE PILL FOR BONUS TRAP PREP!):',
          '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
          '- TUCK ALL TEXT TIGHTLY INTO THE TOP-LEFT CORNER OF EVERY CELL (1mm padding, occupying a MASSIVE 40-46% OF CELL HEIGHT and 54-66% OF CELL WIDTH!):',
          '  * Line 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS (20-22% of cell height!).',
          '  * Line 2 (snugly 1mm directly underneath, SAME GIANT 20-22% HEIGHT AS LINE 1!):',
          '    - MAIN TARGET PREPOSITION (ALL ' + allItems.length + '/' + allItems.length + ' CELLS): Enclosed inside a CRISP SHARP-CORNERED SOLID JET-BLACK (#000000) RECTANGULAR FRAME (■ BOX, 2px tight black padding) with COLOSSAL PURE-WHITE (#FFFFFF) EXTRA-BOLD CONDENSED UPPERCASE LETTERS! (NOTE: ALWAYS a distinct RECTANGULAR BOX — NEVER an oval or circle for the main prep!)',
          '    - BONUS EXAM-TRAP PREPOSITION (STRICTLY ONLY on the ' + trapCount + ' cells explicitly marked [DUAL-BADGE] in [APP_DATA_BLOCK] — STRICTLY ZERO HOLLOW CIRCLES ON ANY CELL MARKED [SINGLE-BOX ONLY]! NEVER invent extra circles on non-trap cells!): Positioned snugly 3px to the RIGHT of the main black rectangular box (separated by a crisp tiny diagonal slash \'/\'), draw a DISTINCT HOLLOW PURE-WHITE (#FFFFFF) CIRCULAR / OVAL PILL (◯ CIRCLE/OVAL with a thick 2.4pt solid-black outline, pure-white interior!) holding BOLD SOLID JET-BLACK (#000000) CONDENSED UPPERCASE TRAP PREPOSITION letters (~82% height of the main black box)!',
          '  * CRITICAL ARTWORK-MEANING RULE (100% MANDATORY!): The manga illustration in EVERY dual-badge cell MUST depict EXCLUSIVELY THE ORIGINAL MAIN PREPOSITION MEANING (the ■ SOLID-BLACK RECTANGULAR BOX!). The ◯ HOLLOW WHITE CIRCLE/OVAL trap prep is strictly a secondary visual study reminder to help students remember the exam confusion pair — NEVER mix or illustrate the trap meaning in the artwork!',
          '  * Wrap both badges with a crisp 3pt pure-white knockout halo so giant artwork hugs tightly right up against them!'
        ].join('\n')
      : [
          'COLOSSAL 40-46%-HEIGHT TOP-LEFT CORNER TEXT + EXTREME MACRO L-SHAPED ART FILLING 92-95% OF EVERY CELL:',
          '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
          '- MAXIMIZE CORNER TEXT SIZE (1mm padding, occupying a MASSIVE 40-46% OF CELL HEIGHT and 54-64% OF CELL WIDTH!):',
          '  * Line 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS (20-22% of cell height!).',
          '  * Line 2 (snugly 1mm directly underneath, SAME GIANT 20-22% HEIGHT AS LINE 1!): A CRISP SOLID JET-BLACK (#000000) RECTANGULAR FRAME (■ BOX, 2px tight black wrap) hugging COLOSSAL PURE-WHITE (#FFFFFF) CONDENSED UPPERCASE PREPOSITION/PARTICLE letters! Wrap with a crisp 3pt pure-white knockout halo!'
        ].join('\n');

    var midBarRightLegend = trapCount > 0
      ? '; right flush sleek compact plain-black uppercase legend directly on white paper: "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)" (using a tiny filled black square icon before MAIN and a tiny hollow black-outlined circle icon before TRAP!)'
      : '';

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + allItems.length + ' cụm (' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs, trong đó có ' + trapCount + ' cụm có BẪY KÉP ■/◯!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Nhật Bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo TIÊU CHUẨN V9.8 DUAL-BADGE MAX-SCALE: (1) HỆ THỐNG BẪY KÉP SƯ PHẠM (DUAL-BADGE): Giới từ CHÍNH của mọi ô đặt trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■ BOX, chữ trắng khổng lồ cao bằng dòng 1!); riêng ' + trapCount + ' ô có ghi [DUAL-BADGE] đặt thêm ngay bên phải 1 VIÊN THUỐC HÌNH TRÒN/BẦU DỤC KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯ CIRCLE/OVAL, chữ đen đậm cao ~82%) chứa giới từ BẪY ôn thêm (HÌNH VẼ BẮT BUỘC 100% THEO NGHĨA GỐC CỦA KHUNG ĐEN CHÍNH — KHÔNG VẼ THEO NGHĨA BẪY!), kèm chú thích siêu gọn "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)" nằm ngay phần trống bên phải thanh giữa; (2) KHỐI CHỮ GÓC TRÊN-TRÁI PHÓNG TO 40-46% CHIỀU CAO Ô + HÌNH CẬN CẢNH MACRO CHỮ L TRÀN 92-95% Ô (CẤM người toàn thân nhỏ, CẤM chữ phụ HELP/SNIP/COUGH!); (3) ĐƯỜNG KẺ DỌC THẲNG TẮP 100% (ô rộng 2 cột nếu tầng lẻ); (4) NHỊ PHÂN 2 MÀU 1-BIT 30/70, KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), và Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-840 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D Japanese manga educational poster for PREPOSITIONS & PHRASAL VERBS filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY WASHES!):',
      '- Mature expressive Japanese Shonen/Shojo manga G-pen linework (sharp eyes with white catchlights, glossy solid-black hair with sharp triangular white shine cuts, bold 3.2pt outer contours, sparse 1pt inner lines — NEVER childish cartoons!).',
      '- PUNCHY 30/70 ISOLATED FOREGROUND RULE: Isolate EVERY giant foreground manga subject + bold solid jet-black directional arrow directly on 100% PURE EMPTY BLINDING WHITE (#FFFFFF) PAPER! STRICTLY FORBIDDEN gray waterfalls, gray skies, gray mountains, gray clothes, gray paper, halftone dots, or pencil shading!',
      '',
      'CRISP 2.2% HORIZONTAL BARS + 100% ALIGNED VERTICAL GRID BORDERS + EXACT BRAND SPELLING LOCK:',
      '- TOP BAR (2.2% height ONLY, flush with Column 1 left edge and rightmost column edge, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends with capital R-O-I dot C-O-M — straight vertical letter I immediately before .COM!).',
      '- TOP ZONE (47.5% height): ' + grid.gridTop + '.',
      '- MIDDLE BAR (2.2% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '"' + midBarRightLegend + '.',
      '- BOTTOM ZONE (47.5% height): ' + grid.gridBottom + '.',
      '',
      dualBadgeSection,
      '- EXTREME MACRO CLOSE-UP L-SHAPED ART (BAN ALL TINY FULL-BODY FIGURES!): Zoom 3X closer on EVERY cell! Fill 92-95% of the right zone (bleeding into top-right & right borders!) AND bottom zone (bleeding into bottom-left & bottom borders!) with giant hands/props OR tight shoulders-up/waist-up manga close-ups proving the MAIN rectangular-boxed preposition meaning in 1 second! STRICTLY ZERO stray text boxes or invented SFX inside cells (NO HELP, NO STOP, NO SNIP, NO COUGH, NO CLICK!).',
      '- Include Mr. Tien ONLY in \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the right & bottom L-zone of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!',
      '',
      'EXACT ' + allItems.length + ' CELLS CONTENT (ALIGNED GRID + ■ SOLID-BLACK BOX MAIN + ◯ HOLLOW CIRCLE TRAP + EXTREME MACRO 30/70 ART):',
      '[Điền đủ ' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs theo [APP_DATA_BLOCK] bằng tiếng Anh sắc gọn: ghi rõ ô nào chỉ có ■ KHUNG CHỮ NHẬT ĐEN ĐẶC và ô nào có CẢ HAI (■ KHUNG CHỮ NHẬT ĐEN ĐẶC cho giới từ chính + ◯ VIÊN KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG ngay bên phải cho giới từ bẫy); hình vẽ 100% bám theo NGHĨA GỐC CỦA KHUNG ĐEN CHÍNH; phóng cận cảnh macro 30/70 chạm 3 mép; MR. TIEN trên \'' + mrTienCell + '\' chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, 2.2% bars with EXACT spelling \'BAIGIAIDENROI.COM\' (ends strictly with R-O-I.C-O-M — letter I right before .COM!), 100% aligned vertical grid lines, COLOSSAL 40-46%-height top-left text where EVERY main prep sits inside a sharp SOLID-BLACK RECTANGULAR BOX (■) with giant white text and EVERY listed trap prep sits snugly beside it inside a HOLLOW WHITE CIRCULAR/OVAL PILL (◯) with crisp black border and bold black text, artwork strictly illustrating the MAIN boxed meaning, extreme macro close-up art touching borders (ZERO tiny full-body figures!), minimal prop labels ONLY (OFF, E, F, CO2). Hex codes are color values only, never print them. ZERO gray washes, ZERO stray words (NO HELP/SNIP/COUGH), ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ cuối trước .COM là I hoa (kết thúc đúng R-O-I trước dấu chấm .COM!), đường kẻ dọc thẳng tắp 100%?',
      '2. [Cổng 2 - Hệ Thống Bẫy Kép ■ Đóng Khung / ◯ Khoanh Tròn]: Đủ cả ' + trapCount + ' ô [DUAL-BADGE] đều thể hiện đúng 2 hình dạng tương phản (■ Khung chữ nhật đen đặc chữ trắng cho nghĩa chính + ◯ Khoanh tròn viền đen nền trắng chữ đen cho bẫy phụ) kèm chú thích thanh giữa?',
      '3. [Cổng 3 - Hình Vẽ 100% Bám Nghĩa Gốc Của Khung Đen Chính]: Xác nhận không có bất kỳ ô bẫy kép nào vẽ nhầm sang nghĩa của giới từ khoanh tròn phụ?',
      '4. [Cổng 4 - Khớp Đủ ' + allItems.length + '/' + allItems.length + ' Cụm]: Đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV khớp [APP_DATA_BLOCK], 0 dấu *, 0 ngoặc vuông thừa?',
      '5. [Cổng 5 - CHỮ + KHUNG ĐEN TO HẾT CỠ (40-46% CAO)]: Dòng 1 và Khung đen Dòng 2 cao to bằng nhau, không bị co bé?',
      '6. [Cổng 6 - HÌNH MACRO CHỮ L TRÀN 92-95% Ô]: 100% cận cảnh macro chạm mép trên-phải & đáy (0 người toàn thân nhỏ)?',
      '7. [Cổng 7 - Diệt 100% Chữ Phụ & SFX Tự Bịa]: Không có HELP, SNIP, COUGH, STOP, CLICK?',
      '8. [Cổng 8 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: Nền giấy trắng tinh 70% + mảng đen đặc 30%?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', trong 2 mắt kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '10. [Cổng 10 - Độ Dài Ngọt 650-840 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Dual-Badge Traps Active: ' + trapCount + ' items (' + (trapSummary.length ? trapSummary.join(', ') : 'None') + ')',
      '- Top (' + preps.length + ' — ' + grid.gridTop + ') — ' + sec1 + ':\n  - ' + prepText,
      '- Bottom (' + pvs.length + ' — ' + grid.gridBottom + ') — ' + sec2 + ':\n  - ' + pvText
    ].join('\n');

    return {
      ready: allItems.length > 0,
      count: allItems.length,
      trapCount: trapCount,
      trapSummary: trapSummary,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      audit: auditCompiledPrompt('PREP', prompt),
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 4: STORY COMIC 12 PANELS (V9.6 — ERA-ADAPTER + 12 UNIQUE SFX + PURE '^ ^' LOCK!)
  // ==========================================================================
  function buildStoryMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitName = cfg.unitName || 'UNIT: STORY COMIC';
    var setting = cfg.storySetting || 'Bám sát 100% bối cảnh, thời đại và nhân vật trong Truyện 4 Hồi (10A) bên dưới.';
    var castBible = cfg.castBible || 'Giữ nguyên 100% nhân vật chính & phản diện của Truyện 10A với tỷ lệ giải phẫu MANGA SHONEN/SEINEN TRƯỞNG THÀNH 7.5–8 ĐẦU (xương hàm góc cạnh sắc sảo, mắt anime sắc bén dữ dội có điểm sáng trắng, vai ngực rộng, tóc đen tuyền bóng tỉa gai sắc — TUYỆT ĐỐI CẤM vẽ thân hình lùn chibi trẻ con 4 đầu!).';
    var storyText = String(cfg.storyText || '').trim();

    var synced = extractKeywordsInStoryOrder(storyText, cfg.keywords || []);
    var keywords = synced.ordered;

    // Exact deterministic balanced allocation ensuring P12 ALWAYS has 3 reserved exclusive keywords!
    var panelBuckets = [];
    for (var p = 0; p < 12; p++) panelBuckets.push([]);
    for (var i = 0; i < keywords.length; i++) {
      var pIdx = Math.min(11, Math.floor((i * 12) / Math.max(1, keywords.length)));
      panelBuckets[pIdx].push(keywords[i]);
    }
    var p12ReservedList = panelBuckets[11].slice();
    var p1To11Total = keywords.length - p12ReservedList.length;

    var uniqueSfxList = ['WHOOSH!', 'CRACK!', 'BOOM!', 'POOF!', 'THUD!', 'ZAP!', 'GASP!', 'SPLASH!', 'SWISH!', 'HONK!', 'BLAST!', 'SHING!'];
    var cameraMatrix = [
      'P1 [CAMERA: Tight CHEST-UP 3/4 Hero Action Shot, torso cut at bottom edge, sharp pure-black speedlines on pure white paper]',
      'P2 [CAMERA: EXTREME FACE & SHOULDERS CLOSE-UP (head = 45% panel height!), fierce intense mature Shonen brow & jawline, forearm raised]',
      'P3 [CAMERA: Dynamic LOW-ANGLE WAIST-UP Hero Bow/Action Foreshortening, arm thrusting toward viewer, pure-black impact speedlines on pure white paper]',
      'P4 [CAMERA: Tight CHEST-UP Two-Shot — MR. TIEN #1 (spiky hair + headband, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate) beside shocked handsome Shonen lead]',
      'P5 [CAMERA: Dynamic OVER-THE-SHOULDER / WAIST-UP 3/4 Action Shot, character rushing forward, torso cut cleanly at bottom border]',
      'P6 [CAMERA: EXTREME DIAGONAL DUTCH-ANGLE CHEST-UP Face-Off Close-Up between fierce hero & pure solid-black villain silhouette, pure-black action lines]',
      'P7 [CAMERA: Tight EMOTIONAL CHEST-UP Two-Shot (handsome sharp hero + graceful mature heroine, intense expressive faces filling center, ZERO gray robe shading)]',
      'P8 [CAMERA: Dramatic FORESHORTENED CHEST-UP Dive/Rescue Close-Up (bare-faced era-faithful hero on 100% PURE BLANK #FFFFFF WHITE PAPER surrounded ONLY by crisp black-outlined pure-white bubbles & unshaded wave lines — STRICTLY ZERO GRAY WATER FILL!)]',
      'P9 [CAMERA: Heroic LOW-ANGLE SHOULDERS-UP Determination Close-Up (sharp jawline & fierce gaze, dynamic flowing solid-black hair on pure white paper)]',
      'P10 [CAMERA: Dynamic DIAGONAL CHASE WAIST-UP — MR. TIEN #2 (huge fluffy curly hair, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM front plate on giant comedy ride) beside focused Shonen leads]',
      'P11 [CAMERA: Explosive CLIMAX WAIST-UP — MR. TIEN #3 (TALL dramatic Wuxia topknot bun + flowing black ribbon, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate on giant megaphone) beside hero while dark villain TUMBLES HEAD-OVER-HEELS at bottom-right]',
      'P12 [CAMERA: Heroic WAIST-UP / BACK-VIEW Victory Finale looking out into 100% pure blinding white paper with crisp pure-black victory sparkles — MUST USE EXCLUSIVELY ITS OWN ' + p12ReservedList.length + ' RESERVED KEYWORDS!]'
    ];

    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var bubblePlan = b.length >= 4
        ? ('EXACTLY 3 bubbles ONLY (' + b.length + ' KWs): B1 Top-Left [' + b[0] + '], B2 Top-Right [' + b[1] + '], B3 Wide Bottom [' + b[2] + ' + ' + b[3] + ']')
        : (b.length === 3
          ? ('EXACTLY 3 bubbles ONLY (3 KWs): B1 Top-Left [' + b[0] + '], B2 Top-Right [' + b[1] + '], B3 Bottom [' + b[2] + ']')
          : ('EXACTLY ' + Math.max(1, b.length) + ' bubbles (' + b.length + ' KWs): ' + b.join(' | ')));
      return '  * ' + cameraMatrix[idx] + ' | Act ' + actNum + ' | Micro-SFX (side): ' + uniqueSfxList[idx] + ' | ' + bubblePlan;
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.'
      : (synced.matchedCount < Math.floor(synced.totalCount * 0.6)
        ? ('Đã tự xếp theo mạch Truyện 10A (' + synced.matchedCount + '/' + synced.totalCount + ' từ khớp trực tiếp).')
        : null);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa (đã chia chặt P1..P11=' + p1To11Total + ' từ, khóa riêng P12=' + p12ReservedList.length + ' từ ĐỘC QUYỀN không bao giờ lặp lại!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Raw Pre-Screentone Black-Ink Shonen Master) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA trong [APP_DATA_BLOCK] thành 12 khung manga 3:2 ngang theo TIÊU CHUẨN V9.8 ZERO-GRAY PURE 1-BIT SHONEN: (1) DIỆT SẠCH 100% VÙNG XÁM TRÊN QUẦN ÁO, DA, ĐÁ, NỀN & NƯỚC P8: BẮT BUỘC vẽ kiểu MỰC ĐEN THÔ NGUYÊN BẢN TRÊN GIẤY TRẮNG TINH CHƯA HỀ ĐỔ TONE XÁM (RAW UNSHADED 1-BIT BLACK-AND-WHITE INK ONLY: 100% chỉ có đúng 2 màu #000000 đen đặc & #FFFFFF trắng tinh — áo trắng, da trắng, núi/đá trắng, đặc biệt toàn bộ nền khung P8 dưới nước PHẢI LÀ GIẤY TRẮNG TINH 100% chỉ điểm bằng bọt khí viền đen rỗng trắng & nét sóng mảnh trắng!), (2) GIỮ NGUYÊN 100% NÉT SHONEN TRƯỞNG THÀNH 7.5–8 ĐẦU & 12 GÓC MÁY CẬN CẢNH NGỰC/VAI/MẶT P1–P9 (CẤM chibi, CẤM đứng toàn thân lộ chân, CẤM cắt đôi đáy khung!), (3) KHÓA CHẾT TỐI ĐA 3 BÓNG THOẠI / KHUNG + TỪ KHÓA (KW) TO GẤP 1.8X–2.0X & DÀY GẤP 4 LẦN + KHÓA RIÊNG ' + p12ReservedList.length + ' TỪ KHÓA ĐỘC QUYỀN CHO P12 ([' + p12ReservedList.join(', ') + '] — CẤM lấy trước vào P1..P11 và CẤM lặp lại bất kỳ từ khóa nào ở P12!), (4) STORY-ERA ADAPTER + MR. TIẾN P4/P10/P11 tròng kính CHỈ có 1 nét cong đen đóng kín \'^ ^\' + 3 biển ngang ngực 38% \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (kết thúc đúng R-O-I trước dấu chấm .COM!) + P11 búi tóc cao & phản diện ngã. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (740-920 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black panel borders — ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'STRICT 100% UNSHADED RAW 1-BIT BINARY INK ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ABSOLUTELY ZERO GRAY PIXELS ANYWHERE!):',
      '- PURE 2-COLOR INK THRESHOLD RULE (CRITICAL!): Render EVERY SINGLE PIXEL across all 12/12 panels as STRICTLY unshaded raw black-ink-on-white-paper lineart — EXCLUSIVELY solid jet-black (#000000) ink lines and flat 30% solid-black fills (glossy hair, villain jet-black armor, dark belts/accents) against 70% PURE UNTOUCHED BLINDING WHITE (#FFFFFF) PAPER!',
      '- ZERO GRAY SHADING ON ANY SURFACE: Leave ALL character skin, white robes, clothing folds, rocks, ground, clouds, temples, AND THE ENTIRE PANEL 8 UNDERWATER BACKGROUND 100% PURE UNSHADED BLANK WHITE (#FFFFFF) PAPER! Indicate folds, motion, and depth strictly using crisp tapered pure-black G-pen ink lines and razor-sharp pure-black speedlines — STRICTLY ZERO gray tones, ZERO gray washes, ZERO gray shadows on clothes or faces, ZERO gray water fill in P8, ZERO gray ground, ZERO pencil shading, ZERO halftone dots, ZERO tonal gradients!',
      '',
      'MATURE 7.5-TO-8-HEAD-TALL SHONEN/SEINEN ANATOMY & 12-CAMERA CLOSE-UP FRAMING (ZERO CHIBI, ZERO TINY FULL-BODY STANDING FIGURES IN P1-P9!):',
      '- Art Benchmark: High-craft mature Japanese Shonen/Seinen G-pen inking — sharp angular chiseled jawlines, fierce intense mature anime eyes with crisp white catchlights, defined cheekbones, athletic shoulders, glossy solid jet-black hair with sharp triangular white shine cuts, dynamic foreshortened hands and weapons, bold tapered 3.8pt outer contours and crisp 1.2pt inner lines!',
      '- STRICT 7.5-TO-8-HEAD-TALL TEEN/ADULT PROPORTIONS FOR HERO, HEROINE & VILLAIN: STRICTLY FORBIDDEN chibi proportions, toddler heads, or childish western cartoons! (ONLY Mr. Tien is adorably chubby/round.)',
      '- MANDATORY CLOSE-UP / CHEST-UP / WAIST-UP FRAMING ACROSS P1-P9 (BAN FULL-BODY HEAD-TO-TOE STANDING SHOTS!): Across Panels P1 through P9, zoom 2.5X CLOSER so characters are framed strictly CHEST-UP, SHOULDERS-UP, FACE CLOSE-UP, or WAIST-UP with torsos cutting cleanly off the true bottom panel border! Follow the EXACT 12 varied cinematic camera angles specified in [APP_DATA_BLOCK]!',
      '- SINGLE UNDIVIDED SEAMLESS SCENE PER PANEL (ZERO SPLIT PANELS, ZERO BOTTOM INSET STRIPS, ZERO INTERNAL HORIZONTAL DIVIDER LINES!): Every panel is ONE unified continuous manga frame from top border to bottom border!',
      '- 100% STORY-ERA ADAPTER: Keep ALL hero/villain costumes strictly faithful to Story 10A\'s era (in P8 underwater action, frame the bare-faced ancient hero CHEST-UP on 100% PURE BLANK WHITE #FFFFFF PAPER with crisp black-outlined pure-white bubbles & unshaded ink wave lines — NEVER a modern rubber wetsuit and NEVER gray water!). ONLY Mr. Tien\'s 3 comedy props may clash anachronistically!',
      '',
      'STRICTLY MAX 3 WIDE SPEECH BUBBLES PER PANEL (3-CORNER TRIANGLE ONLY!) + MASSIVE 2X ULTRA-BOLD KEYWORDS + RESERVED P12 KEYWORDS LOCK:',
      '- HARD 3-BUBBLE CEILING: Draw STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL arranged in an asymmetric 3-corner triangle: 2 WIDE staggered bubbles at TOP-LEFT & TOP-RIGHT + 1 WIDE bubble at BOTTOM-LEFT OR BOTTOM-RIGHT (leaving the opposite bottom corner OPEN for huge foreground character action!). STRICTLY FORBIDDEN placing 4 bubbles in all 4 corners!',
      '- SIDE-TUCKED 12 UNIQUE MICRO-SFX: Tuck the 12 assigned DISTINCT compact SFX (WHOOSH!, CRACK!, BOOM!, POOF!, THUD!, ZAP!, GASP!, SPLASH!, SWISH!, HONK!, BLAST!, SHING!) at compact 7-9% width neatly beside the character\'s action (NEVER squeezing between the 2 top bubbles!).',
      '- EXTREME 2-TIER KEYWORD POP (VISIBLY 1.8X-2.0X TALLER & 4X THICKER ULTRA-HEAVY BLACK DISPLAY BLOCK!): Inside EVERY speech bubble:',
      '  * NON-KEYWORD CONNECTING WORDS (1-2 short words max, e.g., "Our", "burns!", "Stop", "Save"): Tiny, delicate, hairline-thin regular sentence-case text (~7pt height) on a subtle top/bottom line!',
      '  * TARGET KEYWORDS (EVERY ALL-CAPS KEYWORD from [APP_DATA_BLOCK]): Centered on prominent line(s) in MASSIVE, ULTRA-HEAVY, EXTRA-FAT IMPACT/ANTON SOLID JET-BLACK (#000000) BLOCK DISPLAY LETTERING — UNMISTAKABLY 1.8X TO 2.0X TALLER AND 4X THICKER STROKE WEIGHT than the tiny thin connecting words!',
      '- STRICT EXACT PANEL-BY-PANEL KEYWORD LOCK (ZERO DUPLICATES, ZERO INVENTED KEYWORDS!): Follow the EXACT per-panel keyword assignment in [APP_DATA_BLOCK] verbatim (P1..P11 use EXACTLY ' + p1To11Total + ' keywords; P12 uses EXCLUSIVELY its own ' + p12ReservedList.length + ' reserved keywords: ' + p12ReservedList.join(', ') + '!). NEVER repeat an earlier keyword in P12 and NEVER invent new keywords!',
      '',
      'CAST & ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + PURE INK-GEOMETRY CLOSED \'^ ^\' ARCHES & CHEST-LEVEL 38% \'BAIGIAIDENROI.COM\' PLATES (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — ZOOMED CHEST-UP / WAIST-UP LARGE BESIDE MATURE SHONEN LEADS!): ' + MR_TIEN_PURE_CLOSED_SPEC + ' — LOCK THIS EXACT LAUGHING-SHUT CRESCENT-ARCH LENS GEOMETRY (\'^ ^\' / \'∩ ∩\', 100% pure blank white below each black arch inside the glasses!) IN ALL THREE PANELS P4, P10, AND P11!',
      '- MANDATORY CHEST-LEVEL HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD (WIDTH >= 38% OF PANEL, SPELL LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' — ENDS STRICTLY WITH CAPITAL R-O-I IMMEDIATELY BEFORE .COM!) IN ALL 3/3 MR. TIEN PANELS:',
      '  * P4: Tight chest-up two-shot — Mr. Tien with spiky anime hair + crisp striped headband + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + polka-dot outfit + giant illogical prop 1 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' plate squarely at CHEST LEVEL beside shocked handsome Shonen lead!',
      '  * P10: Dynamic waist-up diagonal chase — Mr. Tien with huge fluffy wavy curly anime hair + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + checkerboard outfit + giant illogical ride/prop 2 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front plate squarely at CHEST/HANDLEBAR LEVEL beside mature Shonen leads!',
      '  * P11 (EXPLOSIVE CLIMAX VS. VILLAIN!): Dynamic waist-up action — Mr. Tien with TALL dramatic Wuxia topknot bun + long fluttering solid-black ribbon tails + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + bold black-and-white striped jacket + blasting giant megaphone with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front bracket plate cleanly at CHEST LEVEL alongside fierce Shonen hero while dark-armored villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT!',
      '',
      'EXACT 12-PANEL PURE 1-BIT SHONEN MANGA SCRIPT (ZERO GRAY PIXELS — TIGHT CLOSE-UPS P1-P9 — MAX 3 BUBBLES — P12 EXCLUSIVE KEYWORDS!):',
      '[Điền ngắn gọn P1 đến P12 bám sát 1:1 diễn biến 4 Hồi & ĐÚNG 12 GÓC MÁY CẬN CẢNH + ĐÚNG PHÂN BỔ TỪ KHÓA TỪNG KHUNG trong [APP_DATA_BLOCK]: 100% MỰC ĐEN THÔ KHÔNG ĐỔ BÓNG XÁM TRÊN GIẤY TRẮNG TINH #FFFFFF (áo trắng tinh, da trắng tinh, đặc biệt khung P8 dưới nước nền TRẮNG TINH 100% chỉ vẽ bọt khí viền đen rỗng trắng — CẤM nước xám!); NHÂN VẬT 7.5–8 ĐẦU SẮC SẢO CẬN CẢNH P1–P9 (0 đứng toàn thân lộ chân, 0 cắt đôi đáy khung); TỐI ĐA 3 BÓNG THOẠI/KHUNG với KW TO 1.8X–2.0X DÀY 4X; ĐẶC BIỆT KHÓA CHẾT P12 CHỈ DÙNG ĐÚNG ' + p12ReservedList.length + ' TỪ KHÓA RIÊNG (' + p12ReservedList.join(', ') + ') — 0 LẶP LẠI TỪ CỦA P1..P11!; và NHẮC LẠI ở P4, P10, P11 tròng kính Mr. Tiến chỉ có 2 nét cong đen đóng kín \'^ ^\' + biển ngang ngực BAIGIAIDENROI.COM (kết thúc đúng R-O-I trước .COM)!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. STRICT 100% UNSHADED RAW 1-BIT BLACK-INK-ON-WHITE-PAPER ONLY (EXCLUSIVELY #000000 solid ink & #FFFFFF pure blank paper — ABSOLUTELY ZERO gray pixels on clothes, skin, ground, rocks, or P8 underwater!). High-craft MATURE 7.5-to-8-head-tall Shonen/Seinen anatomy (ZERO chibi, ZERO tiny full-body standing figures in P1-P9!). Single undivided seamless scene per panel (ZERO horizontal split lines, ZERO bottom inset boxes!). STRICTLY MAX 3 WIDE SPEECH BUBBLES PER PANEL where EVERY ALL-CAPS KEYWORD is VISIBLY 1.8X-2.0X TALLER & 4X THICKER ULTRA-BOLD than tiny hairline connecting words, using EVERY ONE of the ' + keywords.length + ' listed keywords EXACTLY ONCE (P12 exclusively uses ' + p12ReservedList.join(', ') + ' — ZERO duplicates, ZERO fake keywords!), 12 distinct side-tucked micro-SFX, CHEST-LEVEL 38%-width \'BAIGIAIDENROI.COM\' plates (ends strictly with R-O-I before .COM!) in P4/P10/P11, TALL Wuxia bun + villain tumbling in P11, AND Mr. Tien\'s round glasses lenses showing ONLY two joyful curved upward black arches \'^ ^\' with pure blank white underneath in P4, P10, AND P11!',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - DIỆT 100% VÙNG XÁM TRÊN ÁO, DA, ĐÁ & NƯỚC P8]: Xác nhận cả 12/12 khung là MỰC ĐEN THÔ KHÔNG TÔ XÁM (unshaded raw 1-bit ink #000000 trên giấy trắng tinh #FFFFFF, đặc biệt P8 nền trắng tinh 100% chỉ có bọt khí viền đen rỗng trắng — 0 nước xám, 0 bóng xám trên áo/mặt/đất!)?',
      '2. [Cổng 2 - DIỆT 100% CHIBI / ĐỨNG TOÀN THÂN & 0 CẮT ĐÔI ĐÁY]: Nhân vật chính & phản diện tỷ lệ Shonen/Seinen trưởng thành 7.5–8 đầu; P1–P9 100% cận cảnh ngực/vai/mặt cắt thân tự nhiên ở viền đáy thật (0 đường kẻ ngang cắt khung!)?',
      '3. [Cổng 3 - KHÓA CHẾT TỐI ĐA 3 BÓNG THOẠI / KHUNG & KW TO 1.8X–2.0X DÀY 4X]: Cả 12/12 khung tối đa đúng 3 bóng tam giác; từ nối siêu mảnh ~7pt còn KW dày to gấp 1.8x–2.0x?',
      '4. [Cổng 4 - KIỂM ĐẾM ĐỘC NHẤT ' + keywords.length + '/' + keywords.length + ' TỪ KHÓA & KHÓA RIÊNG P12 (' + p12ReservedList.join(', ') + ')]: Kiểm đếm P1..P11 đúng ' + p1To11Total + ' từ, P12 dùng ĐỘC QUYỀN ' + p12ReservedList.length + ' từ cuối chưa từng xuất hiện ở P1..P11 (0 trùng lặp, 0 bịa từ giả!)?',
      '5. [Cổng 5 - Chính Tả BAIGIAIDENROI.COM (R-O-I TRƯỚC .COM!) & 3 Biển Ngang Ngực 38%]: Cả 3 biển P4, P10, P11 đánh vần đúng từng chữ B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (chữ I thẳng đứng trước .COM!)?',
      '6. [Cổng 6 - HÌNH HỌC MỰC THUẦN TÚY TRÒNG KÍNH MR. TIẾN Ở CẢ P4, P10, P11]: Cả 3 khung P4, P10, P11 tròng kính tròn CHỈ CÓ 1 NÉT CONG ĐEN HƯỚNG LÊN ^ ^ với khoảng trắng tinh phía dưới?',
      '7. [Cổng 7 - 12 GÓC MÁY ĐIỆN ẢNH ĐA DẠNG + 12 MICRO-SFX BÊN HÔNG]: Đủ 12 góc máy khác biệt + 12 SFX không trùng nằm gọn bên hông?',
      '8. [Cổng 8 - BỘ CHUYỂN THỂ THỜI ĐẠI TRUYỆN (ERA-ADAPTER)]: Cấm đồ lặn cao su hiện đại trên nhân vật cổ trang ở P8/P9?',
      '9. [Cổng 9 - Cao Trào P11]: Búi tóc kiếm hiệp cao rõ + dải lụa đen + phản diện ngã lộn nhào góc dưới-phải?',
      '10. [Cổng 10 - Độ Dài Ngọt 740-920 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A — Nguồn cốt truyện & thời đại gốc):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- STRICT KEYWORD QUOTA: P1..P11 = ' + p1To11Total + ' KWs | P12 EXCLUSIVE RESERVED = ' + p12ReservedList.length + ' KWs (' + p12ReservedList.join(' | ') + ') | TOTAL = ' + keywords.length + ' UNIQUE KWs (ZERO DUPLICATES!):',
      bucketLines
    ].join('\n');

    var audit = auditCompiledPrompt('STORY', prompt);
    return {
      ready: keywords.length > 0,
      count: keywords.length,
      matchedInStory: synced.matchedCount,
      warning: syncWarn,
      audit: audit,
      prompt: prompt
    };
  }

  function getPostAuditCommand() {
    return [
      'Soi kỹ từng ô/khung trong bức ảnh vừa vẽ và sửa triệt để 1 lần duy nhất (giữ nguyên toàn bộ các ô đã đạt chuẩn):',
      '1. Kiểm tra chính tả từng ký tự của thương hiệu B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (kết thúc đúng bằng R-O-I ngay trước dấu chấm .COM, mọi ký tự sắc nét rõ ràng) và rà soát chính tả 100% từ tiếng Anh.',
      '2. Kiểm tra kỹ bên trong 2 tròng kính tròn của Thầy Tiến ở TẤT CẢ các khung xuất hiện (đặc biệt P10, P11 của Story và ô cameo WF/Prep/Vocab): xóa mọi chấm tròn đen, vẽ bên trong mỗi tròng kính DUY NHẤT 1 nét cong đen đậm hướng lên ^ ^ (bên dưới nét cong trắng tinh 100%, đang cười tít tắp) + má mochi siêu phính + áo sơ mi trắng tinh nơ chấm bi đen.',
      '3. Với ảnh PREP có bẫy kép: kiểm tra giới từ CHÍNH nằm trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■, chữ trắng khổng lồ, hình vẽ theo nghĩa khung này) và giới từ BẪY nằm ngay bên phải trong VIÊN KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯, chữ đen đậm); đảm bảo không có chữ phụ tự bịa (HELP/SNIP/MONEY/LEFT?).',
      '4. Tẩy sạch toàn bộ mảng tô xám mờ về nhị phân 2 màu 30% đen đặc / 70% giấy trắng tinh và phóng tối đa kích thước chữ + hình cận cảnh.',
      '5. Riêng ảnh STORY 12 khung: Vẽ lại nhân vật chính & phản diện theo tỷ lệ MANGA SHONEN TRƯỞNG THÀNH 7.5-8 đầu (zoom CẬN CẢNH NGỰC/VAI/MẶT ở P1-P9, XÓA SẠCH kiểu đứng toàn thân chibi con nít!), giữ TỐI ĐA 3 BÓNG THOẠI/KHUNG (0 vẽ 4 bóng 4 góc!), đẩy TỪ KHÓA IN HOA (KW) to gấp 1.8x-2.0x & siêu đậm dày, tẩy sạch xám trên nền trắng tinh + speedlines đen sắc, 0 đường cắt đáy khung và 0 bịa từ khóa giả ở P12.',
      '6. Riêng ảnh WORD FORM: Thu mỏng hộp đen chứa từ gốc xuống chỉ 11-13% chiều cao ôm sát chữ trắng 1.5px, và phóng TỪ PHÁT SINH bên dưới to hết cỡ xếp khít nhau không chừa khoảng trắng dọc.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }


  // ==========================================================================
  // V9.6 IMMUTABLE RUNTIME RULE GATEKEEPER (AUTO-VERIFIES EVERY COMPILED PROMPT!)
  // Shared 1:1 between Frontend (v91_meta_prompt_engine.js) & Backend (gas/Mã.js).
  // ==========================================================================
  function auditCompiledPrompt(kind, promptText) {
    var txt = String(promptText || '');
    var low = txt.toLowerCase();
    var checks = [
      { id: 'R1_SHELL', ok: txt.indexOf('Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim') !== -1 },
      { id: 'R2_BRAND_NO_LEAK', ok: txt.indexOf('B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M') !== -1 && txt.indexOf('ROL.COM') === -1 },
      { id: 'R3_BW3070', ok: txt.indexOf('30/70') !== -1 && txt.indexOf('#000000') !== -1 && txt.indexOf('#FFFFFF') !== -1 },
      { id: 'R4_MR_TIEN_ARCHES', ok: txt.indexOf('ONLY ONE thick joyful upward-curved solid-black ink crescent arch') !== -1 && low.indexOf('open eyeballs') === -1 && low.indexOf('dot pupils') === -1 },
      { id: 'R5_TEXT_ONLY_TURN1', ok: txt.indexOf('TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH') !== -1 },
      { id: 'R6_11GATES', ok: txt.indexOf('BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG') !== -1 }
    ];

    if (kind === 'WF') {
      checks.push({ id: 'R7_WF_SLIM_PILL', ok: txt.indexOf('ONLY 11-13% OF CELL HEIGHT MAX') !== -1 });
      checks.push({ id: 'R8_WF_GIANT_DERIVS', ok: txt.indexOf('1.8X TO 2.0X TALLER CAP HEIGHT') !== -1 && txt.indexOf('1.4X TO 1.6X TALLER') !== -1 });
    } else if (kind === 'PREP') {
      checks.push({ id: 'R7_PREP_BOX_NO_FAKE_TRAP', ok: txt.indexOf('SOLID JET-BLACK (#000000) RECTANGULAR FRAME') !== -1 && txt.indexOf('STRICTLY ZERO HOLLOW CIRCLES ON ANY CELL MARKED [SINGLE-BOX ONLY]') !== -1 });
      checks.push({ id: 'R8_PREP_MACRO', ok: txt.indexOf('40-46% OF CELL HEIGHT') !== -1 });
    } else if (kind === 'VOCAB') {
      checks.push({ id: 'R7_VOCAB_UNIFORM_CELLS', ok: txt.indexOf('ZERO OVERSIZED DOUBLE-WIDE VOCAB CELLS') !== -1 && txt.indexOf('100% IDENTICAL width and height') !== -1 });
      checks.push({ id: 'R8_VOCAB_FULL_MEANING_ABSTRACT', ok: txt.indexOf('FULL-MEANING ABSTRACT & SCIENTIFIC CONCEPT VISUALIZATION PROTOCOL') !== -1 && txt.indexOf('CARBON FOOTPRINT / ECOLOGICAL FOOTPRINT') !== -1 });
    } else if (kind === 'STORY') {
      checks.push({ id: 'R7_STORY_RAW_1BIT_ZERO_GRAY', ok: txt.indexOf('UNSHADED RAW 1-BIT BINARY INK ONLY') !== -1 && txt.indexOf('STRICTLY ZERO GRAY WATER FILL') !== -1 && low.indexOf('demon slayer') === -1 && low.indexOf('bottom 15% strip') === -1 });
      checks.push({ id: 'R8_STORY_MATURE_MAX3_P12_LOCK', ok: txt.indexOf('7.5-TO-8-HEAD-TALL') !== -1 && txt.indexOf('STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL') !== -1 && txt.indexOf('P12 EXCLUSIVE RESERVED') !== -1 });
    }

    var passed = 0;
    var failedIds = [];
    for (var i = 0; i < checks.length; i++) {
      if (checks[i].ok) passed++;
      else failedIds.push(checks[i].id);
    }
    return {
      ok: failedIds.length === 0,
      passed: passed,
      total: checks.length,
      failedIds: failedIds,
      badge: 'V9.8 • ' + passed + '/' + checks.length + ' Luật Khóa Cứng'
    };
  }

  global.ELT_V91_ENGINE = {
    auditCompiledPrompt: auditCompiledPrompt,
    version: '9.8.0',
    BUILTIN_PREP_TRAPS: BUILTIN_PREP_TRAPS,
    sanitizeVocabList: sanitizeVocabList,
    sanitizeWordFormList: sanitizeWordFormList,
    sanitizePrepList: sanitizePrepList,
    splitPrepPhrase: splitPrepPhrase,
    extractTrapPrepForPhrase: extractTrapPrepForPhrase,
    detectMrTienCell: detectMrTienCell,
    extractKeywordsInStoryOrder: extractKeywordsInStoryOrder,
    describeAlignedZoneGrid: describeAlignedZoneGrid,
    computeVocabGrid: computeVocabGrid,
    computeWordFormGrid: computeWordFormGrid,
    computePrepGrid: computePrepGrid,
    buildVocabMetaPrompt: buildVocabMetaPrompt,
    buildWordFormMetaPrompt: buildWordFormMetaPrompt,
    buildPrepMetaPrompt: buildPrepMetaPrompt,
    buildStoryMetaPrompt: buildStoryMetaPrompt,
    getPostAuditCommand: getPostAuditCommand
  };
})(typeof window !== 'undefined' ? window : globalThis);
