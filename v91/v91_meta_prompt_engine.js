/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.5 MASTER ZERO-SPLIT STORY + 1.5X BOLD KW + FE/BE 1:1 PARITY
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * V9.5 Breakthrough Upgrades:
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

  function computeVocabGrid(n, themedGroups) {
    if (Array.isArray(themedGroups) && themedGroups.length === 3) {
      var g1 = sanitizeVocabList(themedGroups[0]);
      var g2 = sanitizeVocabList(themedGroups[1]);
      var g3 = sanitizeVocabList(themedGroups[2]);
      var total = g1.length + g2.length + g3.length;
      if (total > 0) {
        var rTop = (Math.max(g1.length, g2.length) >= 9) ? 3 : 2;
        var z1Spec = describeAlignedZoneGrid(g1.length, rTop, g1.length % rTop !== 0 ? g1[g1.length - 1] : '');
        var z2Spec = describeAlignedZoneGrid(g2.length, rTop, g2.length % rTop !== 0 ? g2[g2.length - 1] : '');
        var z3Spec = describeAlignedZoneGrid(g3.length, 2, g3.length % 2 !== 0 ? g3[g3.length - 1] : '');
        return {
          mode: 'themed',
          z1: g1, z2: g2, z3: g3,
          topLeftCount: g1.length, topRightCount: g2.length, bottomCount: g3.length,
          gridTopLeft: z1Spec.spec,
          gridTopRight: z2Spec.spec,
          gridBottom: z3Spec.spec,
          doubleWideLabels: [z1Spec.spanCellLabel, z2Spec.spanCellLabel, z3Spec.spanCellLabel].filter(Boolean),
          totalColsDesc: (rTop + 2) + ' equal-height rows (' + total + ' cells across 3 true Themes: ' + g1.length + ' + ' + g2.length + ' + ' + g3.length + ')',
          warning: (z1Spec.hasSpan || z2Spec.hasSpan || z3Spec.hasSpan)
            ? ('Số từ theo 3 Theme là ' + g1.length + '/' + g2.length + '/' + g3.length + ' (nhóm lẻ tự dùng 1 ô rộng 2 cột để thẳng tắp 100% đường kẻ dọc).')
            : null
        };
      }
    }

    if (n >= 32) {
      var tl = 12, tr = 12, bot = n - 24;
      var botSpec = describeAlignedZoneGrid(bot, 2, '');
      return {
        mode: 'flat',
        topLeftCount: tl, topRightCount: tr, bottomCount: bot,
        gridTopLeft: '4 columns x 3 rows = 12 identical rectangular cells',
        gridTopRight: '4 columns x 3 rows = 12 identical rectangular cells',
        gridBottom: botSpec.spec,
        doubleWideLabels: botSpec.spanCellLabel ? [botSpec.spanCellLabel] : [],
        totalColsDesc: '5 equal-height rows (' + n + ' cells)',
        warning: botSpec.hasSpan ? ('Hiện có ' + n + ' từ (hàng đáy lẻ -> tự gộp 1 ô rộng 2 cột để thẳng hàng tuyệt đối).') : null
      };
    }
    var perZone = Math.max(1, Math.ceil(n / 3));
    var rem = Math.max(0, n - perZone * 2);
    return {
      mode: 'flat',
      topLeftCount: perZone, topRightCount: perZone, bottomCount: rem,
      gridTopLeft: describeAlignedZoneGrid(perZone, 2, '').spec,
      gridTopRight: describeAlignedZoneGrid(perZone, 2, '').spec,
      gridBottom: describeAlignedZoneGrid(Math.max(1, rem), 2, '').spec,
      doubleWideLabels: [],
      totalColsDesc: '4 equal-height rows (' + n + ' cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.5 tự căn lưới 5x4 không lệch cột).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.5 tự căn lưới 4x4).') : null };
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
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.5 tự mở rộng 1 ô thành rộng 2 cột để đường kẻ dọc thẳng tắp 100%.')
        : null
    };
  }

  // ==========================================================================
  // BUILDER 1: VOCABULARY (V9.5 MAX-SCALE + ANTI-TYPO BRAND + 1-LINE DOUBLE-WIDE)
  // ==========================================================================
  function buildVocabMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: VOCABULARY';
    var sec1 = cfg.section1 || '// SECTION 1';
    var sec2 = cfg.section2 || '// SECTION 2';
    var sec3 = cfg.section3 || '// SECTION 3';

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

    var mrTienCell = cfg.mrTienCell || detectMrTienCell(items, Math.min(20, Math.max(0, items.length - 1)));
    if (z3.indexOf(mrTienCell) !== -1 && z3.length % 2 === 1) {
      var sp3 = describeAlignedZoneGrid(z3.length, 2, mrTienCell);
      grid.gridBottom = sp3.spec;
    }

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + items.length + ' từ vựng (đã chia chuẩn 3 Theme) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang theo TIÊU CHUẨN V9.5 MAX-SCALE: (1) CHỮ TỪ KHÓA PHÓNG CỰC ĐẠI TRÀN 94-98% BỀ NGANG Ô & 32-36% CHIỀU CAO Ô (riêng ô rộng 2 cột như ô cuối của nhóm lẻ đặt tên trên 1 DÒNG KHỔNG LỒ tràn 88% chiều ngang để không bị trống 2 bên!), (2) HÌNH MACRO CỰC ĐẠI CHIẾM 66-68% DƯỚI CHẠM SÁT 3 MÉP TRÁI-PHẢI-ĐÁY, (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH — DIỆT 100% NỀN XÁM, (4) KHÓA CHÍNH TẢ TUYỆT ĐỐI THƯƠNG HIỆU \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ cuối trước .COM là chữ I hoa, CẤM viết nhầm thành ROL.COM!), và Mr. Tiến nét cười cong đóng kín \'^ ^\' ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-830 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational vocabulary poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PIXELS!):',
      '- High-craft mature Japanese Shonen/Seinen manga G-pen linework (bold 3pt outer silhouettes, sharp tapered strokes, glossy solid-black hair with crisp triangular white shine cuts — NEVER childish western cartoons!).',
      '- PUNCHY 30/70 BINARY CONTRAST: Every cell MUST feature bold 30% SOLID JET-BLACK (#000000) ink masses/silhouettes/cast shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- ZERO GRAY SCENIC BACKGROUNDS: STRICTLY FORBIDDEN gray skies, gray oceans, gray mountains, gray walls, gray clouds, pencil shading, halftone dots, or midtone fills! Isolate ONE colossal foreground manga subject cleanly against 100% pure blank #FFFFFF white paper!',
      '',
      'EXACT 3-THEME ALIGNED ARCHITECTURE (' + grid.totalColsDesc + ') + ULTRA-THIN 2.2% BARS + EXACT BRAND SPELLING LOCK:',
      '- TOP ULTRA-THIN BAR (2.2% height ONLY, flush with grid edges, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- TOP-LEFT ZONE (' + z1.length + ' items): ' + grid.gridTopLeft + '.',
      '- TOP-RIGHT ZONE (' + z2.length + ' items): ' + grid.gridTopRight + '.',
      '- MIDDLE ULTRA-THIN BAR (2.2% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec3 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (capital letter \'I\' before \'.COM\', NEVER \'L\' like \'ROL.COM\'!).',
      '- BOTTOM ZONE (' + z3.length + ' items): ' + grid.gridBottom + '.',
      '- Keep EVERY word STRICTLY inside its assigned Theme zone from [APP_DATA_BLOCK].',
      '',
      'MAX-SCALE EDGE-TO-EDGE COLOSSAL KEYWORDS ACROSS ALL ' + items.length + '/' + items.length + ' CELLS (94-98% CELL WIDTH & 32-36% CELL HEIGHT!):',
      '- ZERO horizontal divider lines, ZERO pill boxes, ZERO cell numbers, ZERO extra sign text inside illustrations!',
      '- ALL ' + items.length + '/' + items.length + ' cell tops MUST keep a PURE WHITE (#FFFFFF) top band with CENTER-ALIGNED, COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON BLOCK SOLID JET-BLACK (#000000) UPPERCASE LETTERING (NEVER invert any cell to white-on-black!).',
      '- MAXIMIZE FONT SIZE TO THE PHYSICAL LIMIT: On standard cells, stack 2-word/3-word phrases tightly on 2 GIANT FAT LINES stretching 94-98% ACROSS CELL WIDTH (only 1mm left/right margin!) and filling 32-36% OF CELL HEIGHT — scale short phrases UP HUGE so there is ZERO wasted shoulder space! On any DOUBLE-WIDE 2-column cell, print the phrase on ONE MASSIVE SINGLE HORIZONTAL LINE stretching 88% across the double-wide cell! Wrap lettering with a crisp 3pt pure-white knockout halo.',
      '',
      'FULL-BLEED MACRO FOREGROUND ARTWORK (64-68% CELL HEIGHT — ZERO TINY DISTANT SCENES!):',
      '- Immediately below the giant keyword, ZOOM 3X CLOSER to fill 100% of the lower 64-68% with ONE colossal foreground manga macro object/animal/hands OR tight shoulders-up portrait BLEEDING DIRECTLY INTO THE LEFT, RIGHT, AND BOTTOM CELL BORDERS (ZERO tiny distant hikers, ZERO wide-angle miniature scenery, ZERO speech bubbles!).',
      '- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the entire lower 68% of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!',
      '',
      'EXACT ' + items.length + ' CELLS CONTENT (3 TRUE THEMES — MAX-SCALE 96%-WIDTH TEXT + FULL-BLEED 30/70 MACRO ART):',
      '[Điền gọn ' + items.length + ' ô ĐÚNG 100% theo 3 Theme của [APP_DATA_BLOCK] bằng tiếng Anh (6-10 từ/ô): ghi rõ ngắt 2 dòng phóng cực đại tràn 94-98% ngang ô (ô rộng 2 cột in 1 dòng khổng lồ!); đối tượng cận cảnh macro khổng lồ chạm 3 mép trái-phải-đáy trên giấy trắng tinh 100% + 30% mảng đen đặc; KHÔNG biển chữ thừa; MR. TIEN trên \'' + mrTienCell + '\' chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' hạnh phúc bên trong mắt kính tròn]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, EXACT brand spelling \'BAIGIAIDENROI.COM\' (capital I before .COM, NEVER L!), 100% aligned grid columns (double-wide cell uses 1 massive horizontal line!), ALL ' + items.length + ' cells edge-to-edge 94-98% width x 32-36% height colossal black keywords on pure white top (NEVER invert any cell!), full-bleed macro 30/70 foreground art touching borders, 100% exact English spelling. Hex codes are color values only, never print them. ZERO gray pixels, ZERO distant scenic backgrounds, ZERO extra sign text.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả Thương Hiệu BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ cuối trước .COM là I hoa (KHÔNG bao giờ thành ROL.COM!)?',
      '2. [Cổng 2 - Đúng 100% 3 Theme & Đủ ' + items.length + '/' + items.length + ' Từ]: Đúng thứ tự 3 Theme từ [APP_DATA_BLOCK], 0 sai chính tả, 0 dấu *?',
      '3. [Cổng 3 - CHỮ TO HẾT CỠ (94-98% NGANG × 32-36% CAO)]: Mọi cụm từ phóng tràn sát mép trái/phải, riêng ô rộng 2 cột xếp 1 dòng ngang khổng lồ?',
      '4. [Cổng 4 - HÌNH MACRO FULL-BLEED CHẠM 3 MÉP]: Mọi ô zoom cận cảnh cực đại 1 chủ thể lớn chạm mép trái-phải-đáy (0 phong cảnh xa nhỏ bé)?',
      '5. [Cổng 5 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: 70% giấy trắng tinh #FFFFFF + 30% mảng đen đặc #000000?',
      '6. [Cổng 6 - Cấm Đảo Nền Đen & Cấm Biển Chữ Thừa]: 100% ô chữ đen trên đỉnh trắng, không biển chữ phụ trong tranh?',
      '7. [Cổng 7 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', trong 2 mắt kính tròn chỉ có duy nhất 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '8. [Cổng 8 - Ẩn Dụ 1 Giây Bật Nghĩa]: Mỗi ô nhìn 1 giây hiểu ngay nghĩa cụm từ?',
      '9. [Cổng 9 - Thanh Tiêu Đề 2.2% Đồng Trục]: Căn thẳng mép cột 1 và cột cuối?',
      '10. [Cổng 10 - Độ Dài Ngọt 650-830 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Theme 1 Top-Left (' + z1.length + ') — ' + sec1 + ': ' + z1.join(' | '),
      '- Theme 2 Top-Right (' + z2.length + ') — ' + sec2 + ': ' + z2.join(' | '),
      '- Theme 3 Bottom (' + z3.length + ') — ' + sec3 + ': ' + z3.join(' | ')
    ].join('\n');

    return {
      ready: items.length > 0,
      count: items.length,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 2: WORD FORM (V9.5 MAX-SCALE PASS 2 — 26% ROOT PILLS + ANTI-TYPO BRAND)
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
        ? ' [TYPE-A COMPACT: 26%-HEIGHT GIANT ROOT PILL + 100%-SCALE HUGE DERIVATIVE(S) + L-SHAPED ART FILLING RIGHT & LOWER-LEFT!]'
        : ' [TYPE-B DENSE: 22%-HEIGHT ROOT PILL + FULL-HEIGHT 86%-SCALE TEXT STACK + FULL-BLEED RIGHT MACRO ART!]';
      if (dLen <= 2) compactCount++;
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + geoTag + (families[i].root === mrTienCell ? ' (ONLY human cameo: Mr. Tien)' : ''));
    }

    var warnParts = [];
    if (grid.warning) warnParts.push(grid.warning);
    if (totalAvailable > 20) warnParts.push('Bước 4 có ' + totalAvailable + ' gốc -> đang chọn 20 gốc đầu tiên để chữ & hình to tối đa trên lưới 5x4.');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh, gồm ' + compactCount + ' ô TYPE-A giãn chữ L) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Tài liệu Luyện Thi Word Form (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') theo TIÊU CHUẨN V9.5 MAX-SCALE PASS 2: (1) ĐẨY CỠ CHỮ VIÊN THUỐC GỐC LÊN 26% CHIỀU CAO Ô Ở ' + compactCount + ' Ô TYPE-A (1-2 từ) & 22% Ở Ô TYPE-B (3-5 từ), TỪ PHÁT SINH SIÊU DÀY KHỔNG LỒ (TYPE-A bằng 100-108% cỡ gốc + mở rộng hình chữ L lấp kín đáy trái & phải; TYPE-B cao 86% kín tới 96% đáy trái + khe đệm 2mm), (2) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH — DIỆT 100% TRANH CHÌ XÁM NHẠT, (3) CẤM CHỮ PHỤ TRONG BIỂU TƯỢNG (MONEY/DONATE/LEFT?/RIGHT?/APPROVED), (4) KHÓA CHÍNH TẢ TUYỆT ĐỐI \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM, CẤM thành ROL.COM!) và thanh tiêu đề 2.5% to rõ dễ đọc, cùng Mr. Tiến nét cong cười đóng kín \'^ ^\' ở ô \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PENCIL SHADING!):',
      '- PUNCHY 30/70 INK SPOTTING: Every single illustration MUST feature thick 3.2pt solid jet-black outer contours AND bold 30% SOLID JET-BLACK (#000000) ink fills/silhouettes/shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- STRICTLY FORBIDDEN washed-out light-gray pencil sketches, gray washes on mountains/dunes/smoke/jars/cameras/temples/maps/turbines, halftone dots, or soft shading!',
      '- STRICTLY ZERO EXTRA TEXT LABELS INSIDE ANY ICON (NEVER write MONEY, DONATE, LEFT?, RIGHT?, APPROVED, HELP, or any stray words inside artwork!).',
      '',
      'CRISP 2.5% TOP HEADER STRIP ONLY (FLUSH WITH GRID EDGES - 1.5MM GAP TO ROW 1) + EXACT BRAND SPELLING LOCK:',
      '- Flush with Column 1 left edge: slanted solid-black ribbon with large bold ITALIC pure-white text "' + secTitle + '".',
      '- Flush with rightmost column edge: large legible PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (capital letter \'I\' before \'.COM\', NEVER \'L\' like \'ROL.COM\'!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.5% of image height edge-to-edge.',
      '',
      'V9.5 HYBRID DUAL-GEOMETRY MAX-SCALE PASS 2 (MAXIMUM ROOT PILL + MAXIMUM DERIVATIVE TEXT + MAXIMUM ART!):',
      '- TYPE-A CELLS (1-2 DERIVATIVES — 26%-HEIGHT GIANT ROOT PILL + 100-108% GIANT DERIVATIVES + L-SHAPED ART FILLING 65-70% OF CELL!):',
      '  * Top-left block (1mm corner padding): GIANT snug solid jet-black (#000000) rounded pill (26% OF CELL HEIGHT!, 2px padding) hugging COLOSSAL extra-tall pure-white uppercase ROOT WORD, followed IMMEDIATELY below by 1-2 COLOSSAL EXTRA-TALL SUPER-FAT IMPACT/ANTON CONDENSED SOLID-BLACK UPPERCASE DERIVATIVES at 100-108% OF THE ROOT PILL HEIGHT (connected by a short stubby 2.5pt bracket that STOPS RIGHT AT THE LAST DERIVATIVE — ZERO dangling vertical line!). Wrap text with a crisp 3pt pure-white knockout halo.',
      '  * GIANT L-SHAPED ARTWORK: Expand the bold 30/70 Japanese manga icon DRAMATICALLY into BOTH the ENTIRE right half (touching top-right & right borders!) AND the ENTIRE lower-left space underneath the 1-2 giant derivatives (touching bottom-left & bottom borders — ZERO blank lower-left void!).',
      '- TYPE-B CELLS (3-5 DERIVATIVES — 22%-HEIGHT ROOT PILL + FULL-HEIGHT 86%-SCALE TEXT STACK + FULL-BLEED RIGHT MACRO ART):',
      '  * Left 57%: Giant snug jet-black root pill (22% cell height) + crisp 2.5pt vertical trunk stacking ALL 3-5 derivatives in EXTRA-TALL SUPER-FAT CONDENSED SOLID-BLACK UPPERCASE LETTERS (84-90% of root height) stretching tightly down to 96% of cell height with a clean 2mm white buffer protecting long words from touching artwork! ZERO asterisks *, ZERO cell numbers!',
      '  * Right 43%: Full-bleed high-contrast 30/70 Japanese manga concept icon filling 95% of right zone from top border to bottom border!',
      '- Include a human ONLY in \'' + mrTienCell + '\' for the single unmistakable adorable Mr. Tien cameo: giant shoulders-up Japanese manga close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' — 100% EXACT SPELLING, V9.5 MAX-SCALE PASS 2):',
      '[Điền đầy đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh gọn sắc (5-9 từ mô tả biểu tượng manga 30/70 đen đặc / trắng tinh, ghi rõ ô TYPE-A phóng to viên thuốc 26% + chữ phát sinh 100% + hình chữ L lấp kín đáy trái & phải, ô TYPE-B hình tràn 3 mép phải, CẤM chữ phụ MONEY/DONATE/LEFT/RIGHT/APPROVED, duy nhất \'' + mrTienCell + '\' là Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn)]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, crisp 2.5% top bar with EXACT spelling \'BAIGIAIDENROI.COM\' (capital I before .COM, NEVER L!). Hex codes are color values only, never print them. Render ALL ' + families.length + ' roots and ALL ' + totalDerivs + ' derivatives with 100% PERFECT SPELLING at MAXIMUM PHYSICAL FONT SIZE (26% root pill + 100-108% derivatives on TYPE-A with giant L-shaped art; 22% root pill + 84-90% full-column stack on TYPE-B with 2mm right buffer), punchy 30% solid jet-black contrast (ZERO gray pencil washes!), ZERO stray text inside icons, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ cuối trước .COM là I hoa (KHÔNG thành ROL.COM!), thanh đỉnh 2.5% to rõ?',
      '2. [Cổng 2 - Kiểm Đếm Tuyệt Đối]: Đủ ' + families.length + '/' + families.length + ' gốc và đủ ' + totalDerivs + '/' + totalDerivs + ' từ phát sinh trong [APP_DATA_BLOCK]?',
      '3. [Cổng 3 - Soi Chính Tả Từng Chữ Cái]: 0 lỗi chính tả trên toàn bộ từ dài, 0 dấu *?',
      '4. [Cổng 4 - CHỮ + HÌNH TO HẾT CỠ Ở ' + compactCount + ' Ô TYPE-A]: Viên thuốc gốc cao 26% ô, 1-2 từ phát sinh phóng to 100-108% cỡ gốc + mở rộng hình chữ L lấp kín đáy trái & phải?',
      '5. [Cổng 5 - Ô TYPE-B (3-5 Từ) Kín Đáy + Khe Đệm 2mm]: Viên thuốc gốc 22%, xếp kín 84-90% xuống 96% đáy trái, không từ dài nào chạm hình phải?',
      '6. [Cổng 6 - Diệt 100% Chữ Phụ Trong Biểu Tượng]: Không có MONEY, DONATE, LEFT?, RIGHT?, APPROVED?',
      '7. [Cổng 7 - Diệt 100% Tranh Chì Xám Nhạt — Đạt 30/70 Đen Đặc]: Mọi biểu tượng có 30% mảng đen đặc trên 70% giấy trắng tinh?',
      '8. [Cổng 8 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', trong 2 mắt kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '9. [Cổng 9 - Diệt Nhân Vật Vô Nghĩa]: 19 ô còn lại 100% là biểu tượng/vật thể/bàn tay sát nghĩa 1 giây?',
      '10. [Cổng 10 - Độ Dài Ngọt 620-800 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Section Title: ' + secTitle,
      '- Grid: ' + grid.formula,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Word Form List (' + families.length + ' roots, ' + totalDerivs + ' derivatives, ' + compactCount + ' TYPE-A L-Shape cells):',
      lines.join('\n')
    ].join('\n');

    return {
      ready: families.length > 0,
      count: families.length,
      totalDerivs: totalDerivs,
      mrTienCell: mrTienCell,
      warning: warnParts.length ? warnParts.join(' | ') : null,
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 3: PREPOSITIONS & PHRASAL VERBS (V9.5 DUAL-BADGE TRAP SYSTEM!)
  // ■ MAIN PREP = SOLID JET-BLACK RECTANGULAR FRAME (white giant text -> matches ART!)
  // ◯ TRAP PREP = HOLLOW WHITE OVAL/CIRCLE PILL (2.2pt black border, black text -> bonus reminder!)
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
      var trapTag = p.trapPrep ? (' [DUAL-BADGE: ■ MAIN BOX "' + p.prep + '" (ILLUSTRATE THIS!) + ◯ BONUS CIRCLE "' + p.trapPrep + '" (REMINDER ONLY)]') : (' [SINGLE BOX: ■ "' + p.prep + '"]');
      return p.base + ' + ' + p.prep + trapTag + cameoTag;
    };

    var prepText = preps.map(formatEntry).join('\n  - ');
    var pvText = pvs.map(formatEntry).join('\n  - ');

    var dualBadgeSection = trapCount > 0
      ? [
          'V9.5 DUAL-BADGE EXAM-TRAP ARCHITECTURE (■ SOLID-BLACK RECTANGULAR FRAME FOR MAIN PREP + ◯ HOLLOW WHITE OVAL/CIRCLE PILL FOR BONUS TRAP PREP!):',
          '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
          '- TUCK ALL TEXT TIGHTLY INTO THE TOP-LEFT CORNER OF EVERY CELL (1mm padding, occupying a MASSIVE 40-46% OF CELL HEIGHT and 54-66% OF CELL WIDTH!):',
          '  * Line 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS (20-22% of cell height!).',
          '  * Line 2 (snugly 1mm directly underneath, SAME GIANT 20-22% HEIGHT AS LINE 1!):',
          '    - MAIN TARGET PREPOSITION (ALL ' + allItems.length + '/' + allItems.length + ' CELLS): Enclosed inside a CRISP SHARP-CORNERED SOLID JET-BLACK (#000000) RECTANGULAR FRAME (■ BOX, 2px tight black padding) with COLOSSAL PURE-WHITE (#FFFFFF) EXTRA-BOLD CONDENSED UPPERCASE LETTERS! (NOTE: ALWAYS a distinct RECTANGULAR BOX — NEVER an oval or circle for the main prep!)',
          '    - BONUS EXAM-TRAP PREPOSITION (ONLY on the ' + trapCount + ' cells explicitly marked [DUAL-BADGE] in [APP_DATA_BLOCK]): Positioned snugly 3px to the RIGHT of the main black rectangular box (separated by a crisp tiny diagonal slash \'/\'), draw a DISTINCT HOLLOW PURE-WHITE (#FFFFFF) CIRCULAR / OVAL PILL (◯ CIRCLE/OVAL with a thick 2.4pt solid-black outline, pure-white interior!) holding BOLD SOLID JET-BLACK (#000000) CONDENSED UPPERCASE TRAP PREPOSITION letters (~82% height of the main black box)!',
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
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo TIÊU CHUẨN V9.5 DUAL-BADGE MAX-SCALE: (1) HỆ THỐNG BẪY KÉP SƯ PHẠM (DUAL-BADGE): Giới từ CHÍNH của mọi ô đặt trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■ BOX, chữ trắng khổng lồ cao bằng dòng 1!); riêng ' + trapCount + ' ô có ghi [DUAL-BADGE] đặt thêm ngay bên phải 1 VIÊN THUỐC HÌNH TRÒN/BẦU DỤC KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯ CIRCLE/OVAL, chữ đen đậm cao ~82%) chứa giới từ BẪY ôn thêm (HÌNH VẼ BẮT BUỘC 100% THEO NGHĨA GỐC CỦA KHUNG ĐEN CHÍNH — KHÔNG VẼ THEO NGHĨA BẪY!), kèm chú thích siêu gọn "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)" nằm ngay phần trống bên phải thanh giữa; (2) KHỐI CHỮ GÓC TRÊN-TRÁI PHÓNG TO 40-46% CHIỀU CAO Ô + HÌNH CẬN CẢNH MACRO CHỮ L TRÀN 92-95% Ô (CẤM người toàn thân nhỏ, CẤM chữ phụ HELP/SNIP/COUGH!); (3) ĐƯỜNG KẺ DỌC THẲNG TẮP 100% (ô rộng 2 cột nếu tầng lẻ); (4) NHỊ PHÂN 2 MÀU 1-BIT 30/70, KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), và Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-840 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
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
      '- TOP BAR (2.2% height ONLY, flush with Column 1 left edge and rightmost column edge, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (capital letter \'I\' before \'.COM\', NEVER \'L\' like \'ROL.COM\'!).',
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
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, 2.2% bars with EXACT spelling \'BAIGIAIDENROI.COM\' (capital I before .COM, NEVER L!), 100% aligned vertical grid lines, COLOSSAL 40-46%-height top-left text where EVERY main prep sits inside a sharp SOLID-BLACK RECTANGULAR BOX (■) with giant white text and EVERY listed trap prep sits snugly beside it inside a HOLLOW WHITE CIRCULAR/OVAL PILL (◯) with crisp black border and bold black text, artwork strictly illustrating the MAIN boxed meaning, extreme macro close-up art touching borders (ZERO tiny full-body figures!), minimal prop labels ONLY (OFF, E, F, CO2). Hex codes are color values only, never print them. ZERO gray washes, ZERO stray words (NO HELP/SNIP/COUGH), ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ cuối trước .COM là I hoa (KHÔNG thành ROL.COM!), đường kẻ dọc thẳng tắp 100%?',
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
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 4: STORY COMIC 12 PANELS (V9.5 — ERA-ADAPTER + 12 UNIQUE SFX + PURE '^ ^' LOCK!)
  // ==========================================================================
  function buildStoryMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitName = cfg.unitName || 'UNIT: STORY COMIC';
    var setting = cfg.storySetting || 'Bám sát 100% bối cảnh, thời đại và nhân vật trong Truyện 4 Hồi (10A) bên dưới.';
    var castBible = cfg.castBible || 'Giữ nguyên 100% tạo hình nhân vật chính và phản diện của Truyện 10A theo nét Manga Shonen/Seinen Nhật Bản trưởng thành (tóc đen đặc bóng, trang phục thuần trắng/đen đặc 1-bit phù hợp đúng thời đại truyện!).';
    var storyText = String(cfg.storyText || '').trim();

    var synced = extractKeywordsInStoryOrder(storyText, cfg.keywords || []);
    var keywords = synced.ordered;

    var panelBuckets = [];
    for (var p = 0; p < 12; p++) panelBuckets.push([]);
    for (var i = 0; i < keywords.length; i++) {
      var pIdx = Math.min(11, Math.floor((i * 12) / Math.max(1, keywords.length)));
      panelBuckets[pIdx].push(keywords[i]);
    }
    var uniqueSfxList = ['WHOOSH!', 'CRACK!', 'BOOM!', 'POOF!', 'THUD!', 'ZAP!', 'GASP!', 'SPLASH!', 'SWISH!', 'HONK!', 'BLAST!', 'SHING!'];
    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var sfxTag = ' [SFX: ' + uniqueSfxList[idx] + ']';
      var tag = idx === 3
        ? (' (Act 2' + sfxTag + ' - MR. TIEN #1: spiky hair + headband, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate)')
        : (idx === 9
          ? (' (Act 4' + sfxTag + ' - MR. TIEN #2: huge fluffy curly hair, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate)')
          : (idx === 10
            ? (' (Act 4' + sfxTag + ' - MR. TIEN #3 CLIMAX VS VILLAIN: TALL Wuxia topknot bun + ribbon, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate, villain tumbling)')
            : (' (Act ' + actNum + sfxTag + ')')));
      return '  * P' + (idx + 1) + tag + ': ' + b.join(' | ');
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.'
      : (synced.matchedCount < Math.floor(synced.totalCount * 0.6)
        ? ('Đã tự xếp theo mạch Truyện 10A (' + synced.matchedCount + '/' + synced.totalCount + ' từ khớp trực tiếp).')
        : null);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa (đã xếp đúng thứ tự thời gian Truyện 10A + 12 SFX không trùng lặp!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Weekly Shonen/Seinen Manga Director) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA trong [APP_DATA_BLOCK] thành 12 khung manga 3:2 ngang theo TIÊU CHUẨN V9.5 ZERO-DEFECT: (1) CẤM TUYỆT ĐỐI CẮT ĐÔI ĐÁY KHUNG HAY GẮN DẢI HÌNH NHỎ Ở ĐÁY MỖI KHUNG! MỖI KHUNG LÀ 1 BỨC TRANH LIỀN MẠCH DUY NHẤT TỪ ĐỈNH ĐẾN ĐÁY (ZERO đường kẻ ngang cắt khung, ZERO ô phụ chữ nhật dán thêm ở đáy khung!), (2) CHỮ TỪ KHÓA (KW) TRONG MỌI BÓNG THOẠI BẮT BUỘC TO GẤP RƯỠI (1.5X–1.6X CHIỀU CAO!) VÀ IN ĐẬM SIÊU DÀY (GẤP 3 LẦN NÉT TỪ THƯỜNG!) so với các từ nối nhỏ mảnh bên trên/dưới để nhìn vào là bật nổi KW ngay lập tức, (3) BỘ CHUYỂN THỂ THỜI ĐẠI TRUYỆN (STORY-ERA ADAPTER: cấm mặc đồ lặn hiện đại cho nhân vật cổ trang ở P9!) + 12 SFX KHÁC NHAU 100%, (4) KHÓA HÌNH HỌC MỰC THUẦN TÚY TRÒNG KÍNH MR. TIẾN Ở CẢ P4, P10, P11 (trong mỗi tròng kính chỉ có 1 nét cong đen hướng lên \'^ ^\' với nền trắng tinh phía dưới) + 3 biển ngang ngực 38% \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!) + P11 búi củ tỏi kiếm hiệp cao & phản diện ngã lộn nhào, (5) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (700-880 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black panel borders — ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'CRITICAL SINGLE UNDIVIDED SCENE RULE (ALL 12/12 PANELS — ZERO SPLIT PANELS, ZERO BOTTOM INSET STRIPS, ZERO INTERNAL DIVIDER LINES!):',
      '- EVERY ONE of the 12 panels MUST be ONE SINGLE, CONTINUOUS, UNDIVIDED manga composition from its top black frame border all the way down to its bottom black frame border!',
      '- STRICTLY FORBIDDEN drawing ANY horizontal black divider line, internal sub-panel border, picture-in-picture box, cutaway frame, or separate miniature scenery strip glued across the bottom of a panel!',
      '- Foreground characters extend naturally ALL THE WAY DOWN to touch the panel\'s true bottom border inside ONE seamless unified scene! Keep the open sky/negative space behind and above characters\' heads 100% pure clean blank white (#FFFFFF) so speech bubbles pop cleanly, while any sparse contextual cues (rocks, waves, temple eaves, animals) blend naturally in perspective behind the characters with ZERO dividing line or cutaway box!',
      '',
      'STRICT BINARY 2-COLOR JAPANESE SHONEN/SEINEN MANGA G-PEN ART (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PIXELS!):',
      '- Art quality: Published Japanese Shonen/Seinen manga mastery — handsome sharp teenage/adult anime jawlines, intense expressive anime eyes with crisp white catchlights, glossy solid-black hair with sharp triangular white shine cuts, dynamic anime foreshortening and tapered G-pen strokes! STRICTLY FORBIDDEN childish western cartoons!',
      '- STRICT 2-COLOR BINARY 30/70 RULE: Exclusively solid jet-black (#000000) fills (30% on hair, dramatic shadows, dark robes) and pure untouched blinding white (#FFFFFF) paper (70%)! STRICTLY ZERO gray tones, ZERO gray washes on mountains/water/ground/robes/skin, ZERO halftone dots, ZERO crosshatching!',
      '- 100% STORY-ERA ADAPTER RULE: Keep ALL hero/villain costumes and props strictly faithful to Story 10A\'s era! When a modern vocabulary keyword (such as SCUBA DIVING or ART EXHIBITION) appears inside an ancient/mythological story, translate the visual into an era-faithful equivalent (e.g., ancient hero diving bare-faced underwater inside a shimmering magic air-bubble holding his bow — NEVER a modern rubber wetsuit, diving tank, or snorkel mask! — or ancient stone murals/scrolls instead of modern gallery frames!). ONLY Mr. Tien\'s 3 comedy props may clash anachronistically!',
      '- Clean Ink Weights: ULTRA-BOLD 3.8pt solid-black foreground character & prop contours; crisp tapered 1.2pt inner facial/cloth lines; delicate 0.6pt unshaded pure-white background accents seamlessly behind characters (ZERO horizontal split line!).',
      '',
      'MAX-SCALE CHARACTERS (72-80% PANEL HEIGHT!) + 12 DISTINCT COMPACT SFX:',
      '- COLOSSAL FOREGROUND CHARACTERS: Across P1-P11, zoom dramatically close so main characters occupy a COMMANDING 72-80% OF PANEL HEIGHT extending cleanly down to the true bottom border (ZERO tiny distant figures in P9-P11!). ONLY Panel 12 uses a heroic back-view victory finale.',
      '- 12 UNIQUE COMPACT SFX (ZERO DUPLICATES!): Use the EXACT 12 distinct compact (8-12% panel width) white-outlined solid-black manga SFX assigned in [APP_DATA_BLOCK] (WHOOSH!, CRACK!, BOOM!, POOF!, THUD!, ZAP!, GASP!, SPLASH!, SWISH!, HONK!, BLAST!, SHING!) — NEVER repeat the same SFX twice!',
      '',
      'EXTREME 2-TIER KEYWORD TYPOGRAPHY IN ALL 3-CORNER SPEECH BUBBLES (KEYWORDS MUST BE VISIBLY 1.5X TALLER & ULTRA-HEAVY BOLD!):',
      '- Place 2 LARGE WIDE staggered bubbles at TOP-LEFT & TOP-RIGHT AND 1 LARGE WIDE bubble cleanly in the BOTTOM-LEFT or BOTTOM-RIGHT corner BELOW characters (never covering faces or Mr. Tien\'s chest-level brand plates!).',
      '- STRICTLY ENFORCE TWO DRAMATICALLY DIFFERENT FONT SIZES & STROKE WEIGHTS INSIDE EVERY SINGLE SPEECH BUBBLE (INSTANT FLASHCARD POP!):',
      '  * NON-KEYWORD CONNECTING WORDS (e.g., "Our", "burns!", "We must", "Save every", "Watch the"): Render in TINY, LIGHT, ULTRA-THIN-STROKE regular sentence-case comic lettering (~9pt visual height, thin delicate strokes) tucked neatly on a small top or bottom line!',
      '  * TARGET KEYWORDS (EVERY ALL-CAPS KEYWORD from [APP_DATA_BLOCK]): Render on dedicated prominent center line(s) in COLOSSAL, EXTRA-HEAVY, ULTRA-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) BLOCK LETTERS — UNMISTAKABLY 1.5X TO 1.6X TALLER (150-160% CAP HEIGHT!) AND 3X THICKER/BOLDER STROKE WEIGHT than the tiny thin connecting words! Example visual hierarchy inside one bubble: tiny thin "Our" -> GIGANTIC ULTRA-BOLD 1.5X-TALL "ANCIENT CITY" -> tiny thin "burns!"',
      '- Keep EVERY bubble ultra-short (strictly 2-4 total words per bubble, max 1 keyword phrase per bubble whenever possible) packed 92% edge-to-edge inside wide white ovals so the 1.5X-TALL BOLD KEYWORDS jump off A4 paper from 1 meter away!',
      '',
      'CAST & ULTRA-CHUBBY ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + PURE INK-GEOMETRY SHUT \'^ ^\' ARCHES & CHEST-LEVEL 38% \'BAIGIAIDENROI.COM\' PLATES (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — INTERACTING LIVE WITH STORY LEADS IN 3 DIFFERENT ANGLES!): ' + MR_TIEN_PURE_CLOSED_SPEC + ' — LOCK THIS EXACT LAUGHING-SHUT CRESCENT-ARCH LENS GEOMETRY (\'^ ^\' / \'∩ ∩\', 100% pure blank white below each black arch inside the glasses!) IN ALL THREE PANELS P4, P10, AND P11!',
      '- MANDATORY CHEST-LEVEL HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD (WIDTH >= 38% OF PANEL, SPELL LETTER-BY-LETTER \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' WITH CAPITAL \'I\' BEFORE \'.COM\'!) IN ALL 3/3 MR. TIEN PANELS:',
      '  * P4: Spiky anime hair + crisp striped headband + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + polka-dot outfit + holding giant illogical prop 1 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' plate squarely at CHEST/WAIST LEVEL beside shocked lead!',
      '  * P10: Huge fluffy wavy curly anime hair + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + checkerboard outfit + riding/wielding giant illogical prop 2 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front plate squarely at CHEST/HANDLEBAR LEVEL beside lead!',
      '  * P11 (CLIMAX VS. VILLAIN!): TALL, DRAMATIC, HIGH Wuxia topknot bun with long fluttering solid-black ribbon tails + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + bold black-and-white striped jacket + blasting giant megaphone with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front bracket plate cleanly at CHEST LEVEL alongside lead while the villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT (dialogue tightly synced to defeating the villain)!',
      '',
      'EXACT 12-PANEL CINEMATIC SHONEN MANGA SCRIPT (SINGLE UNDIVIDED SCENE PER PANEL — ZERO BOTTOM STRIPS — 1.5X ULTRA-BOLD KW!):',
      '[Điền ngắn gọn P1 đến P12 bám sát 1:1 diễn biến 4 Hồi trong [APP_DATA_BLOCK] (Hồi 1=P1-3, Hồi 2=P4-6, Hồi 3=P7-9, Hồi 4=P10-12): mỗi khung là 1 BỨC TRANH LIỀN MẠCH DUY NHẤT (CẤM đường kẻ ngang cắt đáy khung, CẤM ô phụ nhỏ dán đáy!); dùng đúng 12 SFX không trùng lặp; chuyển thể từ hiện đại (như SCUBA DIVING) sang tạo hình cổ trang; nhân vật cận cảnh lớn 72-80% chạm thẳng đáy khung thật; 3 bóng thoại CỰC LỚN chỉ 2-4 từ/bóng với TỪ KHÓA (KW) TO GẤP 1.5X–1.6X & DÀY GẤP 3 LẦN từ nối mảnh; và NHẮC LẠI rõ ở CẢ P4, P10, P11 hình học tròng kính chỉ có 2 nét cong đen đóng kín \'^ ^\' với nền trắng tinh phía dưới + biển ngang ngực BAIGIAIDENROI.COM!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. EVERY panel is ONE SINGLE UNDIVIDED SEAMLESS SCENE (STRICTLY ZERO horizontal internal split lines, ZERO bottom inset strips, ZERO cutaway boxes!). High-craft Japanese Shonen/Seinen manga G-pen art ONLY, strict 2-color binary 30/70 ink (ZERO gray pixels!), 100% story-era consistent hero costumes (NO modern scuba wetsuits on ancient heroes!), HUGE 72-80% panel-height characters, 12 DISTINCT compact SFX, MASSIVE wide speech bubbles where EVERY ALL-CAPS KEYWORD is VISIBLY 1.5X-1.6X TALLER & 3X THICKER ULTRA-BOLD than the tiny thin non-keyword words, CHEST-LEVEL 38%-width \'BAIGIAIDENROI.COM\' plates (capital I before .COM!) in P4/P10/P11, TALL Wuxia bun + villain tumbling in P11, AND Mr. Tien\'s round glasses lenses showing ONLY two joyful curved upward black arches \'^ ^\' with pure blank white underneath in ALL THREE panels P4, P10, AND P11!',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - DIỆT 100% LỖI CẮT ĐÔI ĐÁY KHUNG / GẮN Ô PHỤ Ở ĐÁY]: Xác nhận 12/12 khung đều là 1 BỨC TRANH LIỀN MẠCH DUY NHẤT từ đỉnh tới đáy (0 đường kẻ ngang cắt khung, 0 ô hình chữ nhật nhỏ dán thêm ở đáy khung!)?',
      '2. [Cổng 2 - CHỮ TỪ KHÓA (KW) TO GẤP RƯỠI (1.5X–1.6X) & IN ĐẬM SIÊU DÀY]: Xác nhận trong mọi bóng thoại, các từ nối mảnh nhỏ ~9pt còn TỪ KHÓA IN HOA to gấp 1.5x–1.6x chiều cao và dày gấp 3 lần để bật nổi ngay lập tức?',
      '3. [Cổng 3 - HÌNH HỌC MỰC THUẦN TÚY TRÒNG KÍNH MR. TIẾN Ở CẢ P4, P10, P11]: Cả 3 khung P4, P10, P11 đều mô tả trong mỗi tròng kính tròn CHỈ CÓ 1 NÉT CONG ĐEN HƯỚNG LÊN ^ ^ với khoảng trắng tinh phía dưới?',
      '4. [Cổng 4 - Chính Tả BAIGIAIDENROI.COM & 3 Biển Ngang Ngực 38% + Cao Trào P11]: Chữ cuối trước .COM là I hoa trên cả 3 biển đặt ngang ngực không bị che, P11 búi tóc cao + phản diện ngã + thoại khớp cao trào?',
      '5. [Cổng 5 - BỘ CHUYỂN THỂ THỜI ĐẠI TRUYỆN (ERA-ADAPTER)]: Cấm tuyệt đối mặc đồ lặn hiện đại/ống thở cho nhân vật cổ trang ở P9 (vẽ lặn trong bong bóng phép thuật đúng thời đại!)?',
      '6. [Cổng 6 - ĐỦ 12 SFX KHÁC NHAU 100% (0 TRÙNG WHOOSH!)]: Dùng đúng 12 SFX riêng biệt gọn sắc (8-12% ngang) không lấn bóng thoại?',
      '7. [Cổng 7 - NHÂN VẬT TO 72-80% CHẠM THẲNG ĐÁY KHUNG THẬT]: P1-P11 cận cảnh lớn liền mạch, nền sau đầu nhân vật trắng tinh thoáng rộng?',
      '8. [Cổng 8 - Nhị Phân 2 Màu 30/70 Sạch Xám]: 30% mảng đen đặc #000000 / 70% giấy trắng tinh #FFFFFF (0 tô xám mờ trên núi/nước/đất/áo)?',
      '9. [Cổng 9 - Đủ ' + keywords.length + '/' + keywords.length + ' Từ Khóa Theo Đúng Thứ Tự Truyện 10A]: Khớp 100% [APP_DATA_BLOCK], thoại 2-4 từ tự nhiên, 0 dấu *?',
      '10. [Cổng 10 - Bóng 3 Góc Tam Giác & Độ Dài Ngọt 700-880 Từ]: 12/12 khung ghi rõ TOP-LEFT + TOP-RIGHT + BOTTOM-RIGHT/LEFT, code block tiếng Anh thuần?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A — Nguồn cốt truyện & thời đại gốc):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- ' + keywords.length + ' Keywords Chronologically Synced to 12 Panels + 12 Unique SFX:',
      bucketLines
    ].join('\n');

    return {
      ready: keywords.length > 0,
      count: keywords.length,
      matchedInStory: synced.matchedCount,
      warning: syncWarn,
      prompt: prompt
    };
  }

  function getPostAuditCommand() {
    return [
      'Soi kỹ từng ô/khung trong bức ảnh vừa vẽ và sửa triệt để 1 lần duy nhất (giữ nguyên toàn bộ các ô đã đạt chuẩn):',
      '1. Kiểm tra chính tả từng ký tự của thương hiệu B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (chữ cuối trước .COM phải là chữ I hoa, sửa ngay nếu bị nhầm thành L như ROL.COM) và rà soát chính tả 100% từ tiếng Anh.',
      '2. Kiểm tra kỹ bên trong 2 tròng kính tròn của Thầy Tiến ở TẤT CẢ các khung xuất hiện (đặc biệt P10, P11 của Story và ô cameo WF/Prep/Vocab): xóa mọi chấm tròn đen, vẽ bên trong mỗi tròng kính DUY NHẤT 1 nét cong đen đậm hướng lên ^ ^ (bên dưới nét cong trắng tinh 100%, đang cười tít tắp) + má mochi siêu phính + áo sơ mi trắng tinh nơ chấm bi đen.',
      '3. Với ảnh PREP có bẫy kép: kiểm tra giới từ CHÍNH nằm trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■, chữ trắng khổng lồ, hình vẽ theo nghĩa khung này) và giới từ BẪY nằm ngay bên phải trong VIÊN KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯, chữ đen đậm); đảm bảo không có chữ phụ tự bịa (HELP/SNIP/MONEY/LEFT?).',
      '4. Tẩy sạch toàn bộ mảng tô xám mờ về nhị phân 2 màu 30% đen đặc / 70% giấy trắng tinh và phóng tối đa kích thước chữ + hình cận cảnh.',
      '5. Riêng ảnh STORY 12 khung: XÓA SẠCH mọi đường kẻ ngang cắt đôi đáy khung hoặc ô hình nhỏ dán thêm ở đáy khung (mỗi khung phải là 1 bức tranh liền mạch duy nhất từ đỉnh tới đáy!), và phóng TỪ KHÓA IN HOA (KW) trong mọi bóng thoại TO GẤP RƯỠI (1.5x) & IN ĐẬM SIÊU DÀY nổi bật hẳn so với các từ nối nhỏ mảnh.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }

  global.ELT_V91_ENGINE = {
    version: '9.5.0',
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
