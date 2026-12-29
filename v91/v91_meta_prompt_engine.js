/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.9 LEAN & PERFECT SUPER META-PROMPT ENGINE
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * Optimized for BOTH Helium Cao and Neon Cao (~25% leaner, zero constraint overload).
 * V9.9 Upgrades:
 *  1. PREP GIANT-FONT RESTORATION: Unlocks 85-92% top width (no 55% corner squeeze!),
 *     locks BOTH Line 1 & Line 2 Solid-Black Box to 22-25% cell height (2x bigger text!),
 *     removes redundant inner icons & '/' slash, restricts Dual-Badge traps strictly to
 *     genuine Bước 4 / Part 2 traps (GROUP A vs GROUP B split -> ZERO fake circles!).
 *  2. VOCAB DISTINCT MASCOT TILE: Dark top ribbon "★ MR. TIEN'S TIP" + double frame
 *     (never looks like a vocab cell!) + macro ART EXHIBITION + full-meaning metaphors.
 *  3. STORY ZERO-DUPLICATE P12 + 2-LINE BUBBLES: Prioritizes exact matched Story 10A
 *     keywords, enforces 2-line compact bubbles (ban filler prefixes -> +45% bigger KW!),
 *     keeps raw 1-bit 30/70, mature 7.5-8 head Shonen close-ups & pure-ink '^ ^' arches.
 *  4. WORD FORM POLISH: Slim 11-13% root pill, colossal derivs, 2.5mm right buffer,
 *     strict zero-extra-humans rule (fixes HESITATE) & distinct IMPRESS vs PERMISSION icons.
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

  // Curated HIGH-IMPACT Grade 6-9 exam swap traps ONLY (used strictly as selective fallback, NEVER spammed!)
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
    'CONSIST OF': 'IN'
  };

  // Explicit forbidden trap overrides (prevents textbook mistakes like DIFFER FROM / WITH!)
  var FORBIDDEN_TRAP_PAIRS = {
    'DIFFER FROM': { 'WITH': 'IN' },
    'BE DIFFERENT FROM': { 'WITH': 'IN' }
  };

  var POSITIVE_CAMEO_REGEX = /(EDUCAT|TEACH|LEARN|SCHOOL|CLASS|STUDY|PUBLIC|RESPONSIB|ADMIR|DISCOVER|CONTRIB|AWARENESS|FUTURE|PRESERV|PROTECT|SUSTAIN|EXPLOR|EXCITED|AMAZED|TAKE CARE|KNOW|GUIDE|TRAIN|ADVICE|POSSESS TALENT|RAISE AWARENESS)/i;
  var NEGATIVE_CAMEO_REGEX = /(HESITAT|DESTROY|DANGER|HARM|POLLUT|SUFFER|ERUPT|DAMAG|WASTE|RISK|DESERT|RESTRICT|CRISIS|KILL|DIE|LOSS|FEAR|WORR|CONCERNED)/i;

  // Shared Positive-Geometry Mr. Tien Portrait Spec (ZERO "eyes" word inside glasses!)
  var MR_TIEN_PURE_CLOSED_SPEC =
    'VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-wide squishy mochi cheeks, adorable soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses where EACH round lens contains ONLY ONE thick joyful upward-curved solid-black ink crescent arch (\'^ ^\' / \'∩ ∩\', squeezed completely shut in pure laughing bliss, with 100% pure blank white space below each black arch inside the lens!), wide beaming smile, PURE-WHITE collared shirt, solid jet-black polka-dot bowtie';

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

  function sanitizeTrapCandidate(fullKey, mainPrep, candPrep) {
    var c = cleanToken(candPrep);
    if (!c || c === mainPrep) return '';
    if (FORBIDDEN_TRAP_PAIRS[fullKey] && FORBIDDEN_TRAP_PAIRS[fullKey][c]) {
      c = FORBIDDEN_TRAP_PAIRS[fullKey][c];
    }
    return c !== mainPrep ? c : '';
  }

  function extractTrapPrepForPhrase(base, mainPrep, rawConfuseText, allowBuiltinFallback) {
    var bUp = cleanToken(base);
    var pUp = cleanToken(mainPrep);
    var fullKey = (bUp + ' ' + pUp).replace(/\s+/g, ' ').trim();
    var coreBase = bUp.replace(/^BE\s+/i, '').trim();

    // 1) Parse explicit confuse text from Bước 4 / Part 2 FIRST
    if (rawConfuseText && coreBase.length >= 2) {
      var src = String(rawConfuseText || '').replace(/\[(?:⚠️\s*)?DỄ\s*NHẦM\s*:/gi, '').toUpperCase();
      var segments = src.split(/[|;]+/);
      var allParticles = MULTI_PARTICLES.concat(SINGLE_PARTICLES);
      var escCore = coreBase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');

      for (var s = 0; s < segments.length; s++) {
        var seg = segments[s].split(/→|->|\(/)[0].trim();
        if (!seg) continue;
        var rx = new RegExp('(?:^|\\b)(?:BE\\s+)?' + escCore + '\\s+([A-Z]+(?:\\s+[A-Z]+)?)', 'i');
        var m = seg.match(rx);
        if (m && m[1]) {
          var cand = m[1].trim().toUpperCase();
          for (var pi = 0; pi < allParticles.length; pi++) {
            var pTok = allParticles[pi];
            if (cand === pTok || cand.indexOf(pTok + ' ') === 0) {
              var safe = sanitizeTrapCandidate(fullKey, pUp, pTok);
              if (safe) return safe;
            }
          }
        }
      }
    }

    // 2) Curated fallback ONLY when allowed (prevents spamming 16/19 cells!)
    if (allowBuiltinFallback && BUILTIN_PREP_TRAPS[fullKey]) {
      return sanitizeTrapCandidate(fullKey, pUp, BUILTIN_PREP_TRAPS[fullKey]);
    }
    return '';
  }

  /**
   * V9.9 Selective Prep Sanitizer:
   * - Pass 1: Extracts explicit traps from Bước 4 / Part 2 (`item.confuse` / `item.trapPrep`).
   * - Pass 2: ONLY if fewer than 4 explicit traps exist in the unit, fills up to 6 max from
   *   curated BUILTIN_PREP_TRAPS so 60%+ of cells stay clean SINGLE GIANT BLACK BOXES!
   */
  function sanitizePrepList(rawItems, enableTraps) {
    var useTraps = enableTraps !== false;
    var arr = Array.isArray(rawItems) ? rawItems : String(rawItems || '').split(/[\n,|]+/);
    var seen = {};
    var out = [];
    var explicitTrapCnt = 0;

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
          var fullKey = (parsed.base + ' ' + parsed.prep).replace(/\s+/g, ' ').trim();
          var trapPrep = '';
          if (useTraps) {
            trapPrep = explicitTrap
              ? sanitizeTrapCandidate(fullKey, parsed.prep, explicitTrap)
              : extractTrapPrepForPhrase(parsed.base, parsed.prep, rawConfuse, false);
            if (trapPrep) explicitTrapCnt++;
          }
          out.push({ base: parsed.base, prep: parsed.prep, trapPrep: trapPrep, isExplicitTrap: Boolean(trapPrep) });
        }
      }
    }

    // Selective curated supplement ONLY if unit has < 4 explicit traps (capped at max 6 total traps!)
    if (useTraps && explicitTrapCnt < 4) {
      var totalTraps = explicitTrapCnt;
      var maxAllowed = Math.min(6, Math.max(4, Math.floor(out.length * 0.35)));
      for (var j = 0; j < out.length && totalTraps < maxAllowed; j++) {
        if (!out[j].trapPrep) {
          var fb = extractTrapPrepForPhrase(out[j].base, out[j].prep, '', true);
          if (fb) {
            out[j].trapPrep = fb;
            totalTraps++;
          }
        }
      }
    }
    // Cap total dual-badge traps at 8 max so poster never suffers grid-wide font squeeze
    var activeCnt = 0;
    for (var m = 0; m < out.length; m++) {
      if (out[m].trapPrep) {
        activeCnt++;
        if (activeCnt > 8) out[m].trapPrep = '';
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
      if (POSITIVE_CAMEO_REGEX.test(lbl) && !NEGATIVE_CAMEO_REGEX.test(lbl)) return lbl;
    }
    for (var j = 0; j < items.length; j++) {
      var lbl2 = itemLabelOf(items[j]);
      if (!NEGATIVE_CAMEO_REGEX.test(lbl2)) return lbl2;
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
        if (idx !== -1) matched.push({ kw: kw, pos: idx });
        else unmatched.push(kw);
      }
    }

    matched.sort(function (a, b) { return a.pos - b.pos; });
    // V9.9 ZERO-DUPLICATE P12 FIX: When Story 10A already embeds >= 33 real keywords (e.g. exact 36),
    // use ONLY those exact Story 10A keywords (avoiding awkward 39-word overflow into P12!).
    var useMatchedOnly = matched.length >= 33 && matched.length <= 36;
    var ordered = useMatchedOnly
      ? matched.map(function (x) { return x.kw; })
      : matched.map(function (x) { return x.kw; }).concat(unmatched);

    return {
      ordered: ordered,
      matchedCount: matched.length,
      totalCount: ordered.length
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
        cols: cols, rows: rows, hasSpan: false, spanCellLabel: '',
        spec: cols + ' columns x ' + rows + ' rows = ' + count + ' identical rectangular cells (100% aligned vertical borders)'
      };
    }
    if (diff === 1) {
      var targetSpan = preferredSpanLabel || 'the last cell on the bottom row';
      var spanNote = preferredSpanLabel
        ? ('make the featured cell \'' + preferredSpanLabel + '\' DOUBLE-WIDE spanning 2 columns')
        : ('make the last cell on the bottom row DOUBLE-WIDE spanning 2 columns');
      return {
        cols: cols, rows: rows, hasSpan: true, spanCellLabel: targetSpan,
        spec: cols + ' aligned columns x ' + rows + ' equal-height rows = ' + count + ' cells total (' + spanNote + ' so EVERY vertical grid line aligns cleanly!)'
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
      cols: cols, rows: rows, hasSpan: true, spanCellLabel: '',
      spec: rows + ' equal-height rows (' + rowCounts.map(function (c, idx) { return 'Row ' + (idx + 1) + ': ' + c + ' cells'; }).join('; ') + ' = ' + count + ' cells total)'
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
        cols: cols, rows: rows, spare: 0, fillerType: '',
        spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' 100% IDENTICAL EQUAL-SIZE rectangular cells (ZERO oversized double-wide vocab cells!)'
      };
    }
    if (spare === 1) {
      var fillerType = allowMascotTile ? 'MR_TIEN_MASCOT' : 'UNIT_GOAL_BADGE';
      var fillerDesc = allowMascotTile
        ? 'the 1 remaining equal-size bottom-right slot holds ONE visually distinct MR. TIEN BRAND TILE (SOLID JET-BLACK TOP RIBBON "★ MR. TIEN\'S TIP" + double inner border + smiling Mr. Tien + "BAIGIAIDENROI.COM" footer — clearly a brand badge, NOT a vocab cell!)'
        : 'the 1 remaining equal-size bottom-right slot holds ONE clean 1-column "UNIT MASTERED • 100%" Brand Badge (BAIGIAIDENROI.COM)';
      return {
        cols: cols, rows: rows, spare: 1, fillerType: fillerType,
        spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' 100% IDENTICAL EQUAL-SIZE rectangular cells (' + count + ' uniform vocab cells + ' + fillerDesc + ' — EVERY vocab cell shares 100% IDENTICAL width & height!)'
      };
    }
    var altRows = rows === 3 ? 2 : rows;
    var altCols = Math.max(1, Math.ceil(count / altRows));
    if (altCols * altRows - count <= 1) {
      return describeUniformVocabZone(count, altRows, zoneName, allowMascotTile);
    }
    return {
      cols: cols, rows: rows, spare: spare,
      fillerType: allowMascotTile ? 'MR_TIEN_MASCOT' : 'UNIT_GOAL_BADGE',
      spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' IDENTICAL EQUAL-SIZE cells (' + count + ' uniform vocab cells + ' + spare + ' equal-size brand badge tile(s) at bottom-right!)'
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
          mode: 'themed', z1: g1, z2: g2, z3: g3,
          topLeftCount: g1.length, topRightCount: g2.length, bottomCount: g3.length,
          gridTopLeft: z1Spec.spec, gridTopRight: z2Spec.spec, gridBottom: z3Spec.spec,
          hasMascotFillerTile: mascotUsed,
          mascotZone: z1Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 1 bottom-right'
            : (z2Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 2 bottom-right'
            : (z3Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '')),
          totalColsDesc: (rTop + 2) + ' equal-height rows (' + total + ' UNIFORM vocab cells: ' + g1.length + ' + ' + g2.length + ' + ' + g3.length + (spareTotal ? (' + ' + spareTotal + ' Brand Mascot tile)') : ')'),
          warning: spareTotal > 0 ? ('3 Theme = ' + g1.length + '/' + g2.length + '/' + g3.length + ' -> 100% ô từ vựng đều nhau + 1 thẻ thương hiệu "★ MR. TIEN\'S TIP".') : null
        };
      }
    }
    if (n >= 32) {
      var tl = 12, tr = 12, bot = n - 24;
      var botSpec = describeUniformVocabZone(bot, 2, 'Bottom', true);
      return {
        mode: 'flat', topLeftCount: tl, topRightCount: tr, bottomCount: bot,
        gridTopLeft: '4 columns x 3 rows = 12 100% IDENTICAL cells',
        gridTopRight: '4 columns x 3 rows = 12 100% IDENTICAL cells',
        gridBottom: botSpec.spec,
        hasMascotFillerTile: botSpec.fillerType === 'MR_TIEN_MASCOT',
        mascotZone: botSpec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '',
        totalColsDesc: '5 equal-height rows (' + n + ' UNIFORM vocab cells)',
        warning: null
      };
    }
    var perZone = Math.max(1, Math.ceil(n / 3));
    var rem = Math.max(0, n - perZone * 2);
    var mUsed = false;
    var s1 = describeUniformVocabZone(perZone, 2, 'T1', !mUsed); if (s1.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    var s2 = describeUniformVocabZone(perZone, 2, 'T2', !mUsed); if (s2.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    var s3 = describeUniformVocabZone(Math.max(1, rem), 2, 'T3', !mUsed); if (s3.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    return {
      mode: 'flat', topLeftCount: perZone, topRightCount: perZone, bottomCount: rem,
      gridTopLeft: s1.spec, gridTopRight: s2.spec, gridBottom: s3.spec,
      hasMascotFillerTile: mUsed,
      mascotZone: s1.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 1 bottom-right' : (s2.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 2 bottom-right' : (s3.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '')),
      totalColsDesc: '4 equal-height rows (' + n + ' UNIFORM vocab cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.9 tự căn lưới 5x4).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.9 tự căn lưới 4x4).') : null };
    return { formula: describeAlignedZoneGrid(n, 3, '').spec, cols: 4, rows: 3, warning: null };
  }

  function computePrepGrid(prepCount, pvCount, mrTienCell) {
    var mrInTop = mrTienCell && prepCount % 2 === 1;
    var mrInBot = mrTienCell && pvCount % 2 === 1;
    var topSpec = describeAlignedZoneGrid(prepCount, 2, mrInTop ? mrTienCell : '');
    var botSpec = describeAlignedZoneGrid(pvCount, 2, mrInBot ? mrTienCell : '');
    return {
      gridTop: topSpec.spec, gridBottom: botSpec.spec,
      topCols: topSpec.cols, botCols: botSpec.cols,
      warning: (topSpec.hasSpan || botSpec.hasSpan)
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.9 mở rộng ô Cameo 2 cột để thẳng lưới 100%.')
        : null
    };
  }

  // ==========================================================================
  // BUILDER 1: VOCABULARY (V9.9 LEAN — UNIFORM CELLS + DISTINCT MASCOT RIBBON + FULL MEANING!)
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
      ? ('DISTINCT BRAND MASCOT TILE (' + grid.mascotZone + ')')
      : (cfg.mrTienCell || detectMrTienCell(items, Math.min(20, Math.max(0, items.length - 1))));

    var formatVocListWithMeaning = function (arr) {
      return arr.map(function (w) {
        var m = meaningMap[w] || meaningMap[w.toUpperCase()] || '';
        return m ? (w + ' {meaning ONLY, never print VN: ' + m + '}') : w;
      }).join('\n  - ');
    };

    var mrTienRuleLine = useMascotTile
      ? ('- DISTINCT MR. TIEN BRAND MASCOT TILE (in the 1 spare slot at ' + grid.mascotZone.toUpperCase() + ' — VISUALLY DIFFERENT FROM VOCAB CELLS!): Give ONLY this brand tile a SOLID JET-BLACK TOP RIBBON with bold italic white text "★ MR. TIEN\'S TIP", a crisp double-line inner frame, a giant shoulders-up close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + ' giving double thumbs-up, and a tiny bold "BAIGIAIDENROI.COM" bottom strip!')
      : ('- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': giant shoulders-up close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Đủ ' + items.length + ' từ vựng kèm nghĩa chuẩn đã nạp ở [APP_DATA_BLOCK] — thực thi ngay!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản (ELT Visual Director).',
      'NHIỆM VỤ: Thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang theo V9.9 LEAN & PERFECT: (1) 100% ô từ vựng BẰNG KÍCH THƯỚC NHAU (0 ô phình 2 cột! Ô lẻ dùng thẻ thương hiệu nền đen ở đỉnh "★ MR. TIEN\'S TIP" khác hẳn 39 ô từ vựng!), (2) Mọi từ trừu tượng/khoa học PHẢI vẽ 2–3 tín hiệu nhân-quả diễn tả FULL nghĩa gốc (0 vẽ nghĩa đen ngây ngô!), (3) Chữ 2 dòng to tràn 94–98% ngang × 32–36% cao + hình cận cảnh macro 30/70 đen-trắng sạch xám, (4) Thương hiệu đánh vần chuẩn \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\'. Soi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (560–700 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational vocabulary poster filling 98.5% of a pure blinding white (#FFFFFF) 3:2 canvas with a uniform 0.6% (~5px) outer white perimeter keeping all four 3pt solid-black outer grid borders 100% intact and unclipped. ZERO 3D mockups, ZERO watermarks.',
      '',
      'PURE 2-COLOR 30/70 JAPANESE MANGA G-PEN ART (#000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY WASHES!):',
      '- Mature Japanese Shonen/Seinen G-pen linework (bold 3pt outer silhouettes, glossy solid-black fills covering ~30% of each cell contrasted against 70% pure blank #FFFFFF white paper — ZERO gray skies/water/walls, ZERO pencil shading or halftone dots).',
      '',
      '100% UNIFORM EQUAL-SIZE 3-THEME ARCHITECTURE (' + grid.totalColsDesc + ') + 2.2% BARS:',
      '- TOP BAR (2.2% height, flush with grid edges): Left slanted solid-black ribbon with bold ITALIC white text "' + sec1 + '"; right slanted solid-black ribbon with bold ITALIC white text "' + sec2 + '".',
      '- TOP-LEFT (' + z1.length + '): ' + grid.gridTopLeft + '.',
      '- TOP-RIGHT (' + z2.length + '): ' + grid.gridTopRight + '.',
      '- MIDDLE BAR (2.2% height): Left slanted solid-black ribbon with bold ITALIC white text "' + sec3 + '"; right flush PLAIN UPRIGHT extra-bold solid-black text "' + unitTitle + '" — SPELL EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends strictly with capital R-O-I immediately before .COM!).',
      '- BOTTOM (' + z3.length + '): ' + grid.gridBottom + '.',
      '- ALL ' + items.length + '/' + items.length + ' vocabulary cells MUST share 100% IDENTICAL width and height (ZERO oversized double-wide vocab cells!) and stay strictly inside their assigned Theme.',
      '',
      'COLOSSAL 2-LINE KEYWORDS (94-98% WIDTH × 32-36% HEIGHT) + FULL-MEANING MACRO ARTWORK:',
      '- ALL ' + items.length + ' vocab cell tops keep a PURE WHITE (#FFFFFF) top band with CENTER-ALIGNED, COLOSSAL, SUPER-FAT IMPACT/ANTON SOLID-BLACK UPPERCASE 2-LINE LETTERING stretching 94-98% across cell width (3pt white knockout halo; NEVER invert any vocab cell top to black; ZERO cell numbers, ZERO Vietnamese text, ZERO stray sign text except tiny CO2/O3/365 when scientifically required).',
      '- Lower 64-68%: ZOOM 3X CLOSER to fill left, right, and bottom borders with ONE bold macro foreground concept scene (ZERO tiny distant crowds!). For EVERY abstract/scientific/idiomatic phrase, combine 2–3 cause-and-effect cues proving FULL textbook meaning in 1 second:',
      '  * CARBON/ECOLOGICAL FOOTPRINT: Giant black footprint stamped onto cracked Earth packed with smoking factories, cars & tiny "CO2" puffs (NEVER a leaf in a foot!).',
      '  * TAKE STEPS: Bold 1 -> 2 -> 3 numbered checklist/stepping-stone plan with hands checking off steps (NEVER plain boots on stairs!).',
      '  * HUMAN ACTIVITY: Smoking factories, bulldozers & cars impacting trees (NEVER plain mechanic gears!).',
      '  * DAMAGED ECOSYSTEM: Cracked dry earth + cut stump + dead fish + wilted plant together.',
      '  * MAINTAIN BIODIVERSITY: Protective hands cradling diverse wildlife together (butterfly, bird, fish, frog, leafy branch).',
      '  * FUTURE GENERATION: Smiling young kids holding a globe & planting a sapling toward sunrise.',
      '  * ART EXHIBITION: Tight macro close-up of ONE bold framed masterpiece painting under a dramatic gallery spotlight beam (ZERO tiny distant museum crowds!).',
      '  * CRAZY DISH: Shocking eccentric steaming platter with wild tentacles & stunned manga reaction.',
      '  * POSSESS TALENT: Gifted youth radiating stars with music notes, paintbrush & open book.',
      '  * TAKE ACTION: Decisive hands actively pulling an action lever / planting in dynamic motion.',
      mrTienRuleLine,
      '',
      'EXACT ' + items.length + ' UNIFORM CELLS CONTENT (3 TRUE THEMES — FULL-MEANING MACRO ART):',
      '[Điền gọn ' + items.length + ' ô ĐÚNG 100% theo 3 Theme của [APP_DATA_BLOCK] bằng tiếng Anh (7-10 từ/ô): 100% ô từ vựng CÙNG KÍCH THƯỚC; từ trừu tượng/khoa học đủ 2–3 tín hiệu nhân-quả chuẩn nghĩa; hình macro chạm 3 mép trên giấy trắng tinh 30/70; 0 tiếng Việt lên tranh' + (useMascotTile ? ('; thêm 1 ô thương hiệu ruy-băng đen đỉnh "★ MR. TIEN\'S TIP" ở ' + grid.mascotZone + ' với 2 nét cong đen đóng kín ^ ^ trong mắt kính tròn') : '') + '.]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 landscape, 0.6% outer white bleed keeping all 4 black borders intact, EXACT spelling \'BAIGIAIDENROI.COM\' (R-O-I before .COM), 100% equal-size vocab cells, colossal 94-98%-width solid-black 2-line keywords on white top, full-meaning multi-cue abstract metaphors, pure 30/70 B&W ink (ZERO grays, ZERO printed hex codes, ZERO Vietnamese text).',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & BAIGIAIDENROI.COM]: Giữ 100% Shell, kết thúc đúng R-O-I trước .COM?',
      '2. [Cổng 2 - 100% Ô Từ Vựng Bằng Nhau & Ô Mascot Ruy-Băng Đen Khác Biệt]: 0 ô phình 2 cột; ô thương hiệu có ruy-băng đen đỉnh "★ MR. TIEN\'S TIP" tách biệt hẳn với 39 ô từ vựng?',
      '3. [Cổng 3 - Full Nghĩa Từ Trừu Tượng & Macro ART EXHIBITION]: Đủ 2–3 tín hiệu nhân-quả cho mọi từ trừu tượng/khoa học, ART EXHIBITION cận cảnh 1 bức tranh nổi bật?',
      '4. [Cổng 4 - Đủ ' + items.length + '/' + items.length + ' Từ Đúng 3 Theme]: 0 sai chính tả, 0 dấu *, 0 chữ Việt trên tranh?',
      '5. [Cổng 5 - Chữ Kịch Biên 94-98% × 32-36%]: 100% chữ đen trên nền trắng, không đảo nền ô từ vựng?',
      '6. [Cổng 6 - Hình Macro Chạm 3 Mép]: 0 phong cảnh xa nhỏ bé?',
      '7. [Cổng 7 - Nhị Phân 30/70 Sạch Xám]: 30% đen đặc / 70% giấy trắng tinh?',
      '8. [Cổng 8 - Cấm Biển Chữ Thừa]: Không chữ phụ thừa trong hình?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong ^ ^]: Trong kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ + nền trắng bên dưới?',
      '10. [Cổng 10 - Độ Dài Tinh Gọn 560-700 Từ]: Tiếng Anh thuần, sạch [...]?',
      '11. [Cổng 11 - Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Mr. Tien Placement: ' + mrTienCell,
      '- Theme 1 Top-Left (' + z1.length + ') — ' + sec1 + ':\n  - ' + formatVocListWithMeaning(z1),
      '- Theme 2 Top-Right (' + z2.length + ') — ' + sec2 + ':\n  - ' + formatVocListWithMeaning(z2),
      '- Theme 3 Bottom (' + z3.length + ') — ' + sec3 + ':\n  - ' + formatVocListWithMeaning(z3)
    ].join('\n');

    return {
      ready: items.length > 0, count: items.length, mrTienCell: mrTienCell,
      warning: grid.warning, audit: auditCompiledPrompt('VOCAB', prompt), prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 2: WORD FORM (V9.9 LEAN — SLIM 12% PILL + COLOSSAL DERIVS + 1 HUMAN ONLY!)
  // ==========================================================================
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
      var geoTag = dLen <= 2
        ? ' [TYPE-A: slim 12% pill + 1.9x giant derivs + L-shape icon]'
        : (dLen === 3 ? ' [TYPE-B3: slim 12% pill + 1.5x huge derivs]' : ' [TYPE-B5: slim 12% pill + 1.25x tight stack + 2.5mm buffer]');
      if (dLen <= 2) compactCount++;
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + geoTag + (families[i].root === mrTienCell ? ' (ONLY human: Mr. Tien)' : ' (OBJECT/SYMBOL ONLY — NO HUMAN!)'));
    }

    var warnParts = [];
    if (grid.warning) warnParts.push(grid.warning);
    if (totalAvailable > 20) warnParts.push('Bước 4 có ' + totalAvailable + ' gốc -> chọn 20 gốc đầu cho lưới 5x4 tối đa cỡ chữ.');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Đủ ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh) đã nạp ở [APP_DATA_BLOCK] — thực thi ngay!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản (ELT Visual Director).',
      'NHIỆM VỤ: Thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') theo V9.9 LEAN & MAX-DERIVATIVE: (1) Hộp đen từ gốc SIÊU MỎNG 11–13% cao ôm sát 1.5px, (2) Từ phát sinh PHÓNG CỰC ĐẠI xếp khít 1mm (1–2 từ cao 1.8x–2.0x + hình chữ L; 3 từ cao 1.4x–1.6x; 4–5 từ cao 1.15x–1.3x + khe đệm 2.5mm cho từ dài), (3) 100% nhị phân 30/70 đen-trắng sạch xám, 0 chữ phụ trong biểu tượng, 19 ô còn lại TUYỆT ĐỐI KHÔNG VẼ NGƯỜI (cấm vẽ người ở HESITATE!) và 19 biểu tượng KHÁC BIỆT NHAU (IMPRESS = cúp/sao tỏa sáng, PERMISSION = con dấu/chìa khóa), duy nhất Mr. Tiến nét cong ^ ^ ở \'' + mrTienCell + '\', (4) Thương hiệu \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\'. Soi 11 Cổng rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (550–690 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 98.5% of a pure blinding white (#FFFFFF) 3:2 canvas with a uniform 0.6% (~5px) outer white perimeter keeping all four 3pt solid-black outer grid borders 100% intact and unclipped. ZERO 3D mockups, ZERO watermarks.',
      '',
      'PURE 2-COLOR 30/70 JAPANESE MANGA G-PEN ART (#000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY PENCIL SHADING!):',
      '- Thick 3.2pt solid-black contours + punchy 30% SOLID JET-BLACK fills contrasted against 70% PURE BLANK WHITE PAPER (ZERO gray washes, ZERO stray text labels inside icons such as MONEY/DONATE/LEFT?/RIGHT?/APPROVED).',
      '',
      'CRISP 2.4% TOP BAR (FLUSH WITH GRID EDGES):',
      '- Left flush slanted solid-black ribbon with bold ITALIC white text "' + secTitle + '"; right flush PLAIN UPRIGHT extra-bold solid-black text "' + unitTitle + '" — SPELL EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends strictly with capital R-O-I immediately before .COM!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.5% height.',
      '',
      'V9.9 RAZOR-SLIM 11-13% ROOT PILL + COLOSSAL TIGHTLY-PACKED DERIVATIVES + 2.5MM BUFFER:',
      '- SLIM AUTO-FIT ROOT PILL (ALL ' + families.length + ' CELLS): Top-left corner (1mm padding), razor-slim SOLID JET-BLACK (#000000) pill ONLY 11-13% OF CELL HEIGHT MAX with 1.5px snug padding around bold condensed white ROOT WORD (pill shrinks to exact word width — NEVER a tall 25% black block!).',
      '- COLOSSAL IMPACT/ANTON CONDENSED SOLID-BLACK DERIVATIVES (ZERO vertical line gaps!):',
      '  * TYPE-A (1-2 derivs): Directly 1mm below slim pill, render 1-2 derivatives at COLOSSAL 1.8X TO 2.0X TALLER CAP HEIGHT than root word (short stubby bracket stopping at last word) + giant L-shaped 30/70 icon filling right AND lower-left!',
      '  * TYPE-B3 (3 derivs): Stack tightly (1.5mm gap) at HUGE 1.4X TO 1.6X TALLER CAP HEIGHT filling 85% left height!',
      '  * TYPE-B5 (4-5 derivs): Stack tightly (1mm gap) at BIG 1.15X TO 1.3X TALLER CAP HEIGHT filling down to 97% left height with a MANDATORY 2.5MM CLEAN WHITE BUFFER protecting long words (e.g., CONSERVATIONIST, INDESTRUCTIBLE) from touching right artwork!',
      '- STRICT ONE-HUMAN-ONLY & DISTINCT-ICON RULE: Include a human portrait EXCLUSIVELY in \'' + mrTienCell + '\' (giant shoulders-up close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!). ALL OTHER ' + Math.max(0, families.length - 1) + ' CELLS MUST BE PURE OBJECTS/SYMBOLS/ANIMALS/HANDS WITH ZERO HUMAN FIGURES (e.g., HESITATE = pure fork-in-the-road signpost + bold "?" marks, ZERO person! IMPRESS = shining radiant trophy/star burst, DISTINCT from PERMISSION = approval stamp/key!).',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' — 100% EXACT SPELLING):',
      '[Điền đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh (5-8 từ/ô): hộp gốc 12% ôm sát 1.5px, từ phát sinh phóng đại xếp khít + khe đệm 2.5mm; duy nhất \'' + mrTienCell + '\' là Mr. Tiến nét cong ^ ^, 19 ô còn lại 100% vật thể/biểu tượng KHÁC BIỆT NHAU và 0 bóng người!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 landscape, 0.6% outer white bleed keeping 4 black borders intact, EXACT spelling \'BAIGIAIDENROI.COM\' (R-O-I before .COM), razor-slim 11-13% root pills, colossal tightly-packed derivatives (1.8x-2.0x / 1.4x-1.6x / 1.15x-1.3x), 2.5mm right text buffer, 100% perfect spelling, ZERO human figures outside ' + mrTienCell + ', ZERO duplicate icon concepts, ZERO gray washes, ZERO stray text inside icons, ZERO printed hex codes, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (11/11 PASS) ===',
      '1. [Cổng 1 - Shell & BAIGIAIDENROI.COM]: Giữ 100% Shell, kết thúc đúng R-O-I trước .COM?',
      '2. [Cổng 2 - Hộp Đen Gốc 11-13% Siêu Mỏng]: Ôm sát chữ trắng 1.5px, không hộp to béo?',
      '3. [Cổng 3 - Từ Phát Sinh Phóng Cực Đại & Xếp Khít]: 1.8x-2.0x (1-2 từ), 1.4x-1.6x (3 từ), 1.15x-1.3x (4-5 từ)?',
      '4. [Cổng 4 - Đủ ' + families.length + ' Gốc & ' + totalDerivs + ' Phái Sinh]: 100% chính tả, 0 dấu *?',
      '5. [Cổng 5 - Hình Chữ L TYPE-A & Khe Đệm 2.5mm TYPE-B]: Chữ dài không chạm hình phải?',
      '6. [Cổng 6 - Cấm Vẽ Người Ở 19 Ô Còn Lại & Không Trùng Biểu Tượng]: HESITATE 0 có người; IMPRESS khác hẳn PERMISSION?',
      '7. [Cổng 7 - Diệt Chữ Phụ Trong Icon]: Không MONEY/DONATE/LEFT?/RIGHT?/APPROVED?',
      '8. [Cổng 8 - Nhị Phân 30/70 Sạch Xám]: 30% đen đặc / 70% giấy trắng tinh?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong ^ ^]: Duy nhất ô ' + mrTienCell + ', 2 nét cong đen hướng lên ^ ^ trong kính tròn?',
      '10. [Cổng 10 - Độ Dài Tinh Gọn 550-690 Từ]: Tiếng Anh thuần, sạch [...]?',
      '11. [Cổng 11 - Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Section Title: ' + secTitle,
      '- Grid: ' + grid.formula,
      '- ONLY Human Cameo: ' + mrTienCell,
      '- Word Form List (' + families.length + ' roots, ' + totalDerivs + ' derivatives):',
      lines.join('\n')
    ].join('\n');

    return {
      ready: families.length > 0, count: families.length, totalDerivs: totalDerivs,
      mrTienCell: mrTienCell, warning: warnParts.length ? warnParts.join(' | ') : null,
      audit: auditCompiledPrompt('WF', prompt), prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 3: PREPOSITIONS & PHRASAL VERBS (V9.9 GIANT-FONT RESTORATION + SELECTIVE DUAL-BADGE!)
  // ==========================================================================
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

    var dualBadgeItems = [];
    var singleBoxItems = [];
    var trapSummary = [];
    for (var ti = 0; ti < allItems.length; ti++) {
      var it = allItems[ti];
      if (it.trapPrep) {
        dualBadgeItems.push(it.base + ' + ' + it.prep + '  (TRAP OVAL: ' + it.trapPrep + ')');
        trapSummary.push(it.base + ' [' + it.prep + ' | ◯ ' + it.trapPrep + ']');
      } else {
        singleBoxItems.push(it.base + ' + ' + it.prep);
      }
    }
    var trapCount = dualBadgeItems.length;

    var formatEntry = function (p) {
      var k = p.base + ' + ' + p.prep;
      var cameoTag = (k === mrTienCell) ? ' (Mr. Tien cameo)' : '';
      var trapTag = p.trapPrep
        ? (' [DUAL-BADGE -> BLACK BOX "' + p.prep + '" (DRAW THIS!) + WHITE OVAL "' + p.trapPrep + '"]')
        : (' [SINGLE-BOX ONLY -> BLACK BOX "' + p.prep + '" ONLY — NO WHITE OVAL!]');
      return p.base + ' + ' + p.prep + trapTag + cameoTag;
    };

    var prepText = preps.map(formatEntry).join('\n  - ');
    var pvText = pvs.map(formatEntry).join('\n  - ');

    var midBarRightLegend = trapCount > 0
      ? '; right flush crisp plain-black legend directly on white paper: "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)"'
      : '';

    var badgeRules = trapCount > 0
      ? [
          'V9.9 GIANT FULL-TOP-BAND TYPOGRAPHY (2X BIGGER TEXT — ZERO CORNER SQUEEZE!) + SELECTIVE DUAL-BADGE:',
          '- UNLOCK FULL TOP TEXT BAND (1mm top-left margin, expanding freely across 85-92% OF CELL WIDTH — NEVER cram badges into a tiny 55% corner! ZERO cell numbers, ZERO speech bubbles, ZERO asterisks *):',
          '  * LINE 1 (Base word(s) — MASSIVE 22-25% OF CELL HEIGHT!): Colossal, extra-tall, super-fat IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS!',
          '  * LINE 2 (1mm directly underneath — IDENTICAL MASSIVE 22-25% OF CELL HEIGHT, TOTAL TOP TEXT = 45-48% OF CELL HEIGHT!):',
          '    - MAIN PREPOSITION (ALL ' + allItems.length + '/' + allItems.length + ' CELLS): ONE BIG, TALL, SHARP-CORNERED SOLID JET-BLACK (#000000) RECTANGULAR BOX (2px tight black wrap) holding GIANT PURE-WHITE (#FFFFFF) UPPERCASE LETTERS (ONLY the letters — STRICTLY ZERO tiny square icon inside the black box!).',
          '    - BONUS TRAP OVAL (STRICTLY ONLY on the ' + trapCount + ' cells in GROUP A below — STRICTLY ZERO WHITE OVALS on the ' + singleBoxItems.length + ' cells in GROUP B!): Placed cleanly 5px to the RIGHT of the giant black rectangle (NO slash "/" and NO tiny circle icon inside — pure shape contrast does the work!), draw ONE HOLLOW PURE-WHITE (#FFFFFF) OUTLINED OVAL/CIRCLE (2.4pt black border) holding BOLD BLACK UPPERCASE TRAP WORD (~85% height of the black box)!',
          '  * CRITICAL MEANING LOCK: Artwork in EVERY cell MUST illustrate EXCLUSIVELY the MAIN SOLID-BLACK RECTANGULAR BOX meaning (NEVER mix the trap oval meaning into the drawing!). Wrap text/badges with a crisp 3pt pure-white knockout halo.'
        ].join('\n')
      : [
          'V9.9 GIANT FULL-TOP-BAND TYPOGRAPHY (45-48% CELL HEIGHT — 2X BIGGER TEXT!):',
          '- Top-left (1mm margin, spanning freely across 75-88% of cell width — ZERO corner squeeze, ZERO cell numbers, ZERO asterisks *):',
          '  * LINE 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID-BLACK UPPERCASE LETTERS (22-25% OF CELL HEIGHT!).',
          '  * LINE 2 (1mm underneath — IDENTICAL 22-25% HEIGHT!): ONE BIG, TALL, SHARP-CORNERED SOLID JET-BLACK (#000000) RECTANGULAR BOX holding GIANT PURE-WHITE (#FFFFFF) UPPERCASE PREPOSITION/PARTICLE letters (ZERO tiny icon inside; 3pt white knockout halo!).'
        ].join('\n');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Đủ ' + allItems.length + ' cụm (' + preps.length + ' Prep + ' + pvs.length + ' PV; CHỈ ĐÚNG ' + trapCount + ' ô Bẫy Kép & ' + singleBoxItems.length + ' ô 1 khung đen duy nhất!) đã nạp ở [APP_DATA_BLOCK] — thực thi ngay!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Nhật Bản (ELT Visual Director).',
      'NHIỆM VỤ: Thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo V9.9 GIANT-FONT & SELECTIVE DUAL-BADGE: (1) PHÓNG CHỮ + KHUNG ĐEN TO GẤP ĐÔI (Mở rộng băng chữ đỉnh sang 85–92% bề ngang ô, CẤM ép nhỏ vào góc 55%! Dòng 1 cao 22–25% ô + Dòng 2 Khung chữ nhật đen đặc cao 22–25% ô ngang bằng Dòng 1; BỎ ký hiệu vuông/tròn thừa bên trong chữ & BỎ dấu gạch chéo `/` để chữ to hết cỡ!), (2) BẪY KÉP CHỌN LỌC CHUẨN XÁC: CHỈ ĐÚNG ' + trapCount + ' ô thuộc GROUP A mới có thêm 1 VIÊN KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG nằm cách 5px bên phải (hình vẽ 100% bám theo nghĩa Khung đen chính!); toàn bộ ' + singleBoxItems.length + ' ô thuộc GROUP B CHỈ CÓ 1 KHUNG CHỮ NHẬT ĐEN DUY NHẤT (TUYỆT ĐỐI KHÔNG TỰ BỊA VÒNG TRÒN!), kèm chú thích thanh giữa "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)"; (3) Cận cảnh macro 30/70 sạch xám tràn 55% dưới + bên phải (0 người toàn thân nhỏ, 0 chữ HELP/SNIP/COUGH!), lề trắng ngoài 0.8% chống xén thanh trên, thương hiệu \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\', Mr. Tiến nét cong ^ ^ ở \'' + mrTienCell + '\'. Soi 11 Cổng rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (560–700 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D Japanese manga educational poster for PREPOSITIONS & PHRASAL VERBS filling 98.4% of a pure blinding white (#FFFFFF) 3:2 canvas with a safe uniform 0.8% (~6px) outer white perimeter keeping all four 3pt solid-black outer grid borders AND the top header bar 100% intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'PURE 2-COLOR 30/70 JAPANESE MANGA G-PEN ART (#000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY WASHES!):',
      '- Mature expressive Japanese Shonen/Shojo G-pen linework (bold 3.2pt contours, glossy solid-black hair, 30% jet-black fills isolated directly on 70% PURE BLANK WHITE PAPER + bold solid-black directional arrows — ZERO gray skies/waterfalls/mountains/clothes).',
      '',
      'CRISP 2.4% HORIZONTAL BARS + 100% ALIGNED VERTICAL GRID BORDERS:',
      '- TOP BAR (2.4% height, flush with grid edges): Left slanted solid-black ribbon with bold ITALIC white text "' + sec1 + '"; right flush PLAIN UPRIGHT extra-bold solid-black text "' + unitTitle + '" — SPELL EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends strictly with capital R-O-I immediately before .COM!).',
      '- TOP ZONE (47% height): ' + grid.gridTop + '.',
      '- MIDDLE BAR (2.4% height): Left slanted solid-black ribbon with bold ITALIC white text "' + sec2 + '"' + midBarRightLegend + '.',
      '- BOTTOM ZONE (47% height): ' + grid.gridBottom + '.',
      '',
      badgeRules,
      '- MACRO FOREGROUND ARTWORK (NO TINY FULL-BODY FIGURES!): Fill the lower 55% full-width AND open right side with bold zoomed-in hands/props or tight shoulders-up manga close-ups + bold black directional arrows proving the MAIN black-box meaning in 1 second! ZERO stray text/SFX (NO HELP, SNIP, COUGH, STOP).',
      '- Include Mr. Tien ONLY in \'' + mrTienCell + '\': giant shoulders-up close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + ' beside a clear visual prop proving the phrase meaning (e.g., sparkling giant diamond/mountain wonder for BE AMAZED AT)!',
      '',
      'EXACT ' + allItems.length + ' CELLS CONTENT (GIANT 45%-HEIGHT TOP TEXT + STRICT GROUP A DUAL-BADGE vs GROUP B SINGLE-BOX ONLY):',
      '[Điền đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV theo [APP_DATA_BLOCK] bằng tiếng Anh (6-9 từ/ô): PHÓNG TO Dòng 1 (22-25%) + Khung đen Dòng 2 (22-25%) rộng thoải mái tới 85-92% ngang ô (0 vẽ icon vuông/tròn thừa trong chữ, 0 dấu `/`); CHỈ vẽ thêm vòng tròn trắng viền đen cho đúng ' + trapCount + ' ô GROUP A, tuyệt đối KHÔNG vẽ vòng tròn cho ' + singleBoxItems.length + ' ô GROUP B; hình vẽ macro 30/70 theo 100% nghĩa khung đen chính; MR. TIEN trên \'' + mrTienCell + '\' chỉ vẽ 2 nét cong đen đóng kín ^ ^ trong mắt kính tròn!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 landscape, 0.8% outer white bleed keeping 4 black borders & top bar unclipped, EXACT spelling \'BAIGIAIDENROI.COM\' (R-O-I before .COM), 100% aligned grid columns, GIANT 22-25%-height Line 1 + IDENTICAL 22-25%-height sharp SOLID-BLACK RECTANGULAR BOX (ZERO inner icon, ZERO slash) across 85-92% top band, hollow white outlined oval STRICTLY ONLY on the ' + trapCount + ' GROUP A cells (ZERO circles on GROUP B!), artwork strictly illustrating MAIN black-box meaning, extreme macro 30/70 art, ZERO gray washes, ZERO stray words (NO HELP/SNIP/COUGH), ZERO printed hex codes, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (11/11 PASS) ===',
      '1. [Cổng 1 - Shell, Lề 0.8% & BAIGIAIDENROI.COM]: Không xén mép trên, kết thúc đúng R-O-I trước .COM, thẳng đường kẻ dọc?',
      '2. [Cổng 2 - CHỮ + KHUNG ĐEN TO GẤP ĐÔI (45-48% CAO × 85-92% NGANG)]: Dòng 1 (22-25%) và Khung chữ nhật đen Dòng 2 (22-25%) to ngang bằng nhau, không vẽ icon vuông/tròn nhỏ bên trong chữ và không có dấu `/`?',
      '3. [Cổng 3 - BẪY KÉP CHỌN LỌC ĐÚNG GROUP A vs GROUP B]: Chỉ ĐÚNG ' + trapCount + ' ô GROUP A có vòng tròn trắng viền đen; toàn bộ ' + singleBoxItems.length + ' ô GROUP B TUYỆT ĐỐI 0 CÓ VÒNG TRÒN?',
      '4. [Cổng 4 - Hình Vẽ 100% Theo Nghĩa Khung Đen Chính]: Không ô nào vẽ nhầm sang nghĩa vòng tròn bẫy?',
      '5. [Cổng 5 - Đủ ' + allItems.length + '/' + allItems.length + ' Cụm]: Đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV, 0 dấu *?',
      '6. [Cổng 6 - Hình Macro Chạm Mép]: 0 người toàn thân nhỏ đứng xa?',
      '7. [Cổng 7 - Cấm Chữ Phụ & SFX]: Không HELP/SNIP/COUGH/STOP?',
      '8. [Cổng 8 - Nhị Phân 30/70 Sạch Xám]: 30% đen đặc / 70% giấy trắng tinh?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong ^ ^ + Đạo Cụ Rõ Nghĩa]: Ô ' + mrTienCell + ' có 2 nét cong đen ^ ^ trong kính tròn + đạo cụ chứng minh nghĩa?',
      '10. [Cổng 10 - Độ Dài Tinh Gọn 560-700 Từ]: Tiếng Anh thuần, sạch [...]?',
      '11. [Cổng 11 - Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- GROUP A — DUAL-BADGE CELLS (' + trapCount + ' ONLY — Draw BLACK BOX + WHITE OVAL beside it): ' + (dualBadgeItems.length ? dualBadgeItems.join(' | ') : 'NONE'),
      '- GROUP B — SINGLE-BOX ONLY CELLS (' + singleBoxItems.length + ' — Draw BLACK BOX ONLY, STRICTLY ZERO WHITE OVALS!): ' + (singleBoxItems.length ? singleBoxItems.join(' | ') : 'NONE'),
      '- Top (' + preps.length + ' — ' + grid.gridTop + ') — ' + sec1 + ':\n  - ' + prepText,
      '- Bottom (' + pvs.length + ' — ' + grid.gridBottom + ') — ' + sec2 + ':\n  - ' + pvText
    ].join('\n');

    return {
      ready: allItems.length > 0, count: allItems.length, trapCount: trapCount,
      trapSummary: trapSummary, mrTienCell: mrTienCell, warning: grid.warning,
      audit: auditCompiledPrompt('PREP', prompt), prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 4: STORY COMIC 12 PANELS (V9.9 LEAN — ZERO-DUP P12 + 2-LINE GIANT KW + MATURE SHONEN!)
  // ==========================================================================
  function buildStoryMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitName = cfg.unitName || 'UNIT: STORY COMIC';
    var setting = cfg.storySetting || 'Bám sát 100% bối cảnh, thời đại và nhân vật trong Truyện 4 Hồi (10A) bên dưới.';
    var castBible = cfg.castBible || 'Giữ nguyên 100% nhân vật chính & phản diện của Truyện 10A theo tỷ lệ MANGA SHONEN/SEINEN TRƯỞNG THÀNH 7.5–8 ĐẦU (xương hàm sắc cạnh, mắt anime sắc bén dữ dội, vai ngực rộng, tóc đen bóng tỉa gai — CẤM chibi 4 đầu!).';
    var storyText = String(cfg.storyText || '').trim();

    var synced = extractKeywordsInStoryOrder(storyText, cfg.keywords || []);
    var keywords = synced.ordered;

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
      'P1 [Tight CHEST-UP 3/4 Hero Action, pure-black speedlines]',
      'P2 [EXTREME FACE & SHOULDERS CLOSE-UP (head 45% height), fierce brow]',
      'P3 [LOW-ANGLE WAIST-UP Action Foreshortening, sharp speedlines]',
      'P4 [CHEST-UP Two-Shot: MR. TIEN #1 (spiky hair+headband, ^ ^ arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM) + shocked lead]',
      'P5 [OVER-THE-SHOULDER / WAIST-UP Rush Action]',
      'P6 [DUTCH-ANGLE CHEST-UP Face-Off: fierce hero vs pure-black villain]',
      'P7 [EMOTIONAL CHEST-UP Two-Shot: mature hero + heroine]',
      'P8 [FORESHORTENED CHEST-UP Dive on PURE WHITE PAPER + crisp white-interior ink bubbles & wave lines — ZERO gray water!]',
      'P9 [LOW-ANGLE SHOULDERS-UP Determination Close-Up]',
      'P10 [DIAGONAL CHASE WAIST-UP: MR. TIEN #2 (huge curly hair, ^ ^ arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM on ride) + leads]',
      'P11 [CLIMAX WAIST-UP: MR. TIEN #3 (TALL Wuxia bun+ribbon, ^ ^ arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM on megaphone) + villain TUMBLING bottom-right]',
      'P12 [Heroic BACK-VIEW WAIST-UP Victory Finale — MUST USE EXCLUSIVELY ITS OWN ' + p12ReservedList.length + ' RESERVED KWs!]'
    ];

    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var bPlan = b.length >= 4
        ? ('3 bubbles ONLY: B1=[' + b[0] + '], B2=[' + b[1] + '], B3=[' + b[2] + ' + ' + b[3] + ']')
        : (b.length === 3
          ? ('3 bubbles ONLY: B1=[' + b[0] + '], B2=[' + b[1] + '], B3=[' + b[2] + ']')
          : (Math.max(1, b.length) + ' bubbles: ' + b.join(' | ')));
      return '  * ' + cameraMatrix[idx] + ' | Act ' + actNum + ' | SFX: ' + uniqueSfxList[idx] + ' | ' + bPlan;
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có Truyện 4 Hồi (Part 10A) - chạy P10 trước để đồng bộ 1:1.'
      : null;

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Đủ Truyện 4 Hồi + ' + keywords.length + ' từ khóa chia chặt từng bóng P1..P12 (P12 khóa riêng ' + p12ReservedList.length + ' từ độc quyền!) đã nạp ở [APP_DATA_BLOCK] — thực thi ngay!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Raw 1-Bit Black-Ink Shonen Master) & Chuyên gia Ngôn Ngữ Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA thành 12 khung manga 3:2 ngang theo V9.9 LEAN & PERFECT: (1) MỰC ĐEN THÔ 1-BIT 30/70 KHÔNG TÔ XÁM (áo trắng tinh, da trắng tinh, đặc biệt P8 nền nước TRẮNG TINH 100% chỉ vẽ bọt khí viền đen rỗng trắng — 0 xám, 0 cắt đôi đáy khung!), (2) GIẢI PHẪU SHONEN TRƯỞNG THÀNH 7.5–8 ĐẦU & 12 GÓC MÁY CẬN CẢNH P1–P9 (cấm chibi, cấm đứng toàn thân lộ chân!), (3) TỐI ĐA 3 BÓNG THOẠI/KHUNG + THOẠI SIÊU GỌN 2 DÒNG (CHỈ 1 từ nối mảnh 7pt + 1 TỪ KHÓA IN HOA TO GẤP 1.8X–2.0X DÀY GẤP 4 LẦN — bỏ sạch từ thừa "Our/Every/Watch the/We must" để KW phình to +45%!), KHÓA RIÊNG P12 DÙNG ĐÚNG ' + p12ReservedList.length + ' TỪ ĐỘC QUYỀN (0 lặp từ!), (4) STORY-ERA ADAPTER + 12 SFX bên hông + MR. TIẾN P4/P10/P11 tròng kính chỉ có 1 nét cong đen ^ ^ + 3 biển phẳng ngang ngực 38% \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' + P11 búi tóc kiếm hiệp cao & phản diện ngã. Soi 11 Cổng rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (600–760 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 98.5% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with a uniform 0.6% (~5px) outer white perimeter keeping all four 3pt solid-black outer borders intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'STRICT UNSHADED RAW 1-BIT BINARY INK ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY PIXELS!):',
      '- Render EVERY pixel across all 12/12 panels as raw unshaded black-ink-on-white-paper lineart: 30% flat solid-black fills (glossy hair, villain armor, dark belts) against 70% PURE UNSHADED BLANK WHITE (#FFFFFF) PAPER on ALL skin, white robes, rocks, ground, sky, AND THE ENTIRE PANEL 8 UNDERWATER BACKGROUND (P8 = pure white paper + crisp black-outlined pure-white bubbles & unshaded wave lines — STRICTLY ZERO GRAY WATER FILL!).',
      '- SINGLE UNDIVIDED SEAMLESS SCENE PER PANEL (ZERO horizontal split lines, ZERO bottom inset strips, ZERO cutaway boxes!). Use crisp pure-black G-pen speedlines on pure white sky in intense action panels.',
      '',
      'MATURE 7.5-TO-8-HEAD-TALL SHONEN/SEINEN ANATOMY & 12-CAMERA CLOSE-UP MATRIX (ZERO CHIBI, ZERO FULL-BODY STANDING SHOTS IN P1-P9!):',
      '- High-craft mature Japanese Shonen/Seinen G-pen inking: angular chiseled jawlines, fierce mature anime eyes with crisp white catchlights, athletic shoulders, glossy solid-black hair with sharp triangular white shine cuts, bold 3.8pt foreground contours & 1.2pt inner lines! (ONLY Mr. Tien is adorably chubby/round.)',
      '- BAN FULL-BODY HEAD-TO-TOE STANDING SHOTS IN P1-P9: Zoom 2.5X closer across P1–P9 (CHEST-UP, SHOULDERS-UP, FACE CLOSE-UP, WAIST-UP — torsos extend cleanly off the true bottom border!) following the EXACT 12 cameras in [APP_DATA_BLOCK].',
      '- 100% STORY-ERA ADAPTER: Hero/villain costumes strictly match Story 10A\'s era (NO modern rubber diving suits on ancient heroes; ONLY Mr. Tien\'s 3 comedy props clash anachronistically!).',
      '',
      'MAX 3 WIDE BUBBLES PER PANEL + ULTRA-COMPACT 2-LINE DIALOGUE FOR GIANT 1.8X-2.0X BOLD KEYWORDS + EXACT P12 LOCK:',
      '- STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL (asymmetric triangle: TOP-LEFT, TOP-RIGHT, and ONE BOTTOM corner — NEVER 4 corners!). Tuck 12 DISTINCT compact micro-SFX (7-9% width) neatly beside action, NEVER between the 2 top bubbles!',
      '- ULTRA-COMPACT 2-LINE BUBBLE RULE (+45% BIGGER KEYWORDS!): Drop filler prefixes ("Our", "Every", "Watch the", "We must")! Keep EVERY bubble strictly 2 compact lines (max 1 tiny hairline-thin ~7pt word + 1 COLOSSAL EXTRA-HEAVY 1.8X TO 2.0X TALLER & 4X THICKER SOLID-BLACK ALL-CAPS KEYWORD, e.g., giant "ANCIENT CITY" + tiny "burns!").',
      '- STRICT EXACT PANEL-BY-PANEL KEYWORD QUOTA (ZERO DUPLICATES, ZERO FAKE KEYWORDS!): Use EVERY ONE of the ' + keywords.length + ' listed keywords EXACTLY ONCE in its exact panel from [APP_DATA_BLOCK]! P1..P11 use EXACTLY ' + p1To11Total + ' keywords; P12 uses EXCLUSIVELY its own ' + p12ReservedList.length + ' reserved keywords (' + p12ReservedList.join(', ') + ')!',
      '',
      'CAST + MR. TIEN PURE-INK CLOSED \'^ ^\' ARCHES & FLAT 0-DEGREE CHEST-LEVEL 38% \'BAIGIAIDENROI.COM\' PLATES (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — LARGE CHEST-UP / WAIST-UP): ' + MR_TIEN_PURE_CLOSED_SPEC + ' — LOCK THIS EXACT CLOSED \'^ ^\' LENS GEOMETRY IN P4, P10, AND P11! Mount a FLAT HORIZONTAL 0-DEGREE 38%-WIDTH \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (R-O-I before .COM!) signboard squarely at CHEST LEVEL in all 3 panels:',
      '  * P4: Spiky hair + striped headband + polka-dot outfit + chest-level flat \'BAIGIAIDENROI.COM\' plate on prop 1 beside shocked hero.',
      '  * P10: Huge fluffy curly hair + checkerboard outfit + chest-level flat \'BAIGIAIDENROI.COM\' front plate on comedy ride beside leads.',
      '  * P11 (CLIMAX!): TALL dramatic Wuxia topknot bun + flowing black ribbon + striped jacket + giant megaphone with chest-level flat \'BAIGIAIDENROI.COM\' plate alongside hero while villain TUMBLES HEAD-OVER-HEELS at bottom-right!',
      '',
      'EXACT 12-PANEL PURE 1-BIT SHONEN SCRIPT (ZERO GRAYS — 2-LINE GIANT KW BUBBLES — P12 EXCLUSIVE KEYWORDS!):',
      '[Điền ngắn gọn P1–P12 theo đúng 12 góc máy & phân bổ từ khóa trong [APP_DATA_BLOCK]: 100% mực thô không tô xám (P8 nền trắng tinh + bọt khí rỗng trắng), cận cảnh 7.5–8 đầu P1–P9 (0 đứng lộ chân, 0 cắt đôi đáy), tối đa 3 bóng thoại siêu gọn 2 dòng (KW to 1.8x–2.0x dày 4x!), 12 micro-SFX bên hông, P12 CHỈ dùng đúng ' + p12ReservedList.length + ' từ độc quyền (' + p12ReservedList.join(', ') + ') 0 lặp từ, và P4/P10/P11 tròng kính Mr. Tiến chỉ có 2 nét cong đen ^ ^ + biển phẳng ngang ngực BAIGIAIDENROI.COM!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 landscape, 0.6% white outer bleed keeping 4 black borders intact. UNSHADED RAW 1-BIT BLACK-INK-ON-WHITE-PAPER ONLY (#000000 & #FFFFFF — ZERO gray pixels anywhere including P8 underwater!). Mature 7.5-to-8-head-tall Shonen close-ups P1-P9 (ZERO chibi, ZERO full-body standing, ZERO bottom split lines!). Max 3 wide 2-line bubbles per panel with 1.8X-2.0X TALLER & 4X THICKER ULTRA-BOLD ALL-CAPS KEYWORDS, exact ' + keywords.length + ' unique keywords (P12 exclusively uses ' + p12ReservedList.join(', ') + ' — ZERO duplicates, ZERO fake keywords!), 12 distinct side micro-SFX, flat chest-level 38% \'BAIGIAIDENROI.COM\' plates (R-O-I before .COM!) + pure-ink closed \'^ ^\' arches inside Mr. Tien\'s glasses in P4/P10/P11, TALL Wuxia bun + villain tumbling in P11. ZERO printed hex codes.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (11/11 PASS) ===',
      '1. [Cổng 1 - Mực Thô 1-Bit Sạch 100% Xám & P8 Nền Trắng Tinh]: 0 mảng xám trên áo/da/đá/đất, P8 nền trắng tinh + bọt khí rỗng trắng?',
      '2. [Cổng 2 - Shonen 7.5–8 Đầu Cận Cảnh P1–P9 & 0 Cắt Đôi Đáy]: 0 chibi, 0 đứng lộ chân, 0 đường kẻ ngang cắt đáy?',
      '3. [Cổng 3 - Tối Đa 3 Bóng Siêu Gọn 2 Dòng & KW To 1.8x–2.0x Dày 4x]: Bỏ từ nối thừa, KW to dày nổi bật hẳn?',
      '4. [Cổng 4 - Đếm Độc Nhất ' + keywords.length + '/' + keywords.length + ' Từ & Khóa Riêng P12 (' + p12ReservedList.join(', ') + ')]: P1..P11 đúng ' + p1To11Total + ' từ, P12 đúng ' + p12ReservedList.length + ' từ cuối 0 trùng lặp, 0 bịa từ giả?',
      '5. [Cổng 5 - Biển Phẳng 0° BAIGIAIDENROI.COM Ngang Ngực 38%]: Cả 3 biển P4/P10/P11 thẳng ngang không nghiêng, kết thúc R-O-I trước .COM?',
      '6. [Cổng 6 - Mr. Tiến Nét Cong ^ ^ Ở Cả P4, P10, P11]: Trong kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ + trắng tinh phía dưới?',
      '7. [Cổng 7 - 12 Góc Máy & 12 Micro-SFX Bên Hông]: Đủ 12 góc máy khác biệt + 12 SFX không trùng?',
      '8. [Cổng 8 - Story-Era Adapter]: Cấm đồ lặn cao su hiện đại trên nhân vật cổ trang?',
      '9. [Cổng 9 - Cao Trào P11]: Búi tóc kiếm hiệp cao + phản diện ngã góc dưới-phải?',
      '10. [Cổng 10 - Độ Dài Tinh Gọn 600-760 Từ]: Tiếng Anh thuần, sạch [...]?',
      '11. [Cổng 11 - Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- STRICT QUOTA: P1..P11 = ' + p1To11Total + ' KWs | P12 EXCLUSIVE RESERVED = ' + p12ReservedList.length + ' KWs (' + p12ReservedList.join(' | ') + ') | TOTAL = ' + keywords.length + ' UNIQUE KWs (0 DUPLICATES!):',
      bucketLines
    ].join('\n');

    return {
      ready: keywords.length > 0, count: keywords.length, matchedInStory: synced.matchedCount,
      warning: syncWarn, audit: auditCompiledPrompt('STORY', prompt), prompt: prompt
    };
  }

  function getPostAuditCommand() {
    return [
      'Soi kỹ từng ô/khung trong bức ảnh vừa vẽ và sửa triệt để 1 lần duy nhất (giữ nguyên toàn bộ các ô đã đạt chuẩn):',
      '1. Kiểm tra thương hiệu B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (kết thúc đúng R-O-I ngay trước dấu chấm .COM, thẳng ngang không nghiêng) và chính tả 100% từ tiếng Anh.',
      '2. Kiểm tra bên trong 2 tròng kính tròn của Thầy Tiến ở mọi khung xuất hiện: mỗi tròng kính chỉ vẽ DUY NHẤT 1 nét cong đen đậm hướng lên ^ ^ (bên dưới trắng tinh 100%) + má mochi phính + áo sơ mi trắng nơ chấm bi đen.',
      '3. Với PREP: phóng chữ Dòng 1 và Khung chữ nhật đen Dòng 2 to đều nhau 22-25% chiều cao ô (0 vẽ icon vuông/tròn thừa trong chữ, 0 dấu /), chỉ giữ vòng tròn trắng cho đúng các ô GROUP A, xóa sạch vòng tròn bịa trên các ô GROUP B.',
      '4. Với VOCAB: đảm bảo 100% ô từ vựng bằng kích thước nhau, ô thương hiệu có ruy-băng đen đỉnh "★ MR. TIEN\'S TIP", và mọi từ trừu tượng thể hiện đủ 2-3 tín hiệu nhân-quả chuẩn nghĩa.',
      '5. Với STORY: tẩy sạch mảng xám (kể cả nước P8 về nền giấy trắng tinh + bọt khí rỗng trắng), giữ tối đa 3 bóng thoại 2 dòng siêu gọn với TỪ KHÓA (KW) to gấp 1.8x-2.0x đậm dày, 0 cắt đôi đáy khung và 0 lặp từ khóa ở P12.',
      '6. Với WORD FORM: hộp đen từ gốc mỏng 11-13% ôm sát 1.5px, từ phát sinh to khít, xóa mọi bóng người thừa ngoài ô Thầy Tiến.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }

  // ==========================================================================
  // V9.9 IMMUTABLE RUNTIME RULE GATEKEEPER (AUTO-VERIFIES 8/8 RULES ON FE & BE!)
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
      checks.push({ id: 'R7_WF_SLIM_PILL_BUFFER', ok: txt.indexOf('ONLY 11-13% OF CELL HEIGHT MAX') !== -1 && txt.indexOf('2.5MM CLEAN WHITE BUFFER') !== -1 });
      checks.push({ id: 'R8_WF_GIANT_DERIVS_1HUMAN', ok: txt.indexOf('1.8X TO 2.0X TALLER CAP HEIGHT') !== -1 && txt.indexOf('ZERO HUMAN FIGURES') !== -1 });
    } else if (kind === 'PREP') {
      checks.push({ id: 'R7_PREP_GIANT_85W_22H', ok: txt.indexOf('85-92% OF CELL WIDTH') !== -1 && txt.indexOf('22-25% OF CELL HEIGHT') !== -1 && txt.indexOf('ZERO tiny square icon inside the black box') !== -1 });
      checks.push({ id: 'R8_PREP_GROUP_AB_SELECTIVE', ok: txt.indexOf('GROUP A — DUAL-BADGE CELLS') !== -1 && txt.indexOf('GROUP B — SINGLE-BOX ONLY CELLS') !== -1 });
    } else if (kind === 'VOCAB') {
      checks.push({ id: 'R7_VOCAB_UNIFORM_MASCOT_RIBBON', ok: txt.indexOf('ZERO oversized double-wide vocab cells') !== -1 && txt.indexOf('MR. TIEN\'S TIP') !== -1 });
      checks.push({ id: 'R8_VOCAB_FULL_MEANING', ok: txt.indexOf('CARBON/ECOLOGICAL FOOTPRINT') !== -1 && txt.indexOf('ART EXHIBITION:') !== -1 });
    } else if (kind === 'STORY') {
      checks.push({ id: 'R7_STORY_RAW_1BIT_ZERO_GRAY', ok: txt.indexOf('UNSHADED RAW 1-BIT BINARY INK ONLY') !== -1 && txt.indexOf('STRICTLY ZERO GRAY WATER FILL') !== -1 && low.indexOf('demon slayer') === -1 && low.indexOf('bottom 15% strip') === -1 });
      checks.push({ id: 'R8_STORY_2LINE_2XKW_P12', ok: txt.indexOf('ULTRA-COMPACT 2-LINE BUBBLE RULE') !== -1 && txt.indexOf('P12 EXCLUSIVE RESERVED') !== -1 && txt.indexOf('7.5-TO-8-HEAD-TALL') !== -1 });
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
      badge: 'V9.9 • ' + passed + '/' + checks.length + ' Luật Khóa Cứng'
    };
  }

  global.ELT_V91_ENGINE = {
    version: '9.9.0',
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
    getPostAuditCommand: getPostAuditCommand,
    auditCompiledPrompt: auditCompiledPrompt
  };
})(typeof window !== 'undefined' ? window : globalThis);
