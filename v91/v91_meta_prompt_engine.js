/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.7 MASTER (FROZEN 10/10 VOCAB+WF+PREP + MATURE SHONEN CLOSE-UP 2X-KW STORY)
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
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.6 tự căn lưới 5x4 không lệch cột).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.6 tự căn lưới 4x4).') : null };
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
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.6 tự mở rộng 1 ô thành rộng 2 cột để đường kẻ dọc thẳng tắp 100%.')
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
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang theo TIÊU CHUẨN V9.6 MAX-SCALE: (1) CHỮ TỪ KHÓA PHÓNG CỰC ĐẠI TRÀN 94-98% BỀ NGANG Ô & 32-36% CHIỀU CAO Ô (riêng ô rộng 2 cột như ô cuối của nhóm lẻ đặt tên trên 1 DÒNG KHỔNG LỒ tràn 88% chiều ngang để không bị trống 2 bên!), (2) HÌNH MACRO CỰC ĐẠI CHIẾM 66-68% DƯỚI CHẠM SÁT 3 MÉP TRÁI-PHẢI-ĐÁY, (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH — DIỆT 100% NỀN XÁM, (4) KHÓA CHÍNH TẢ TUYỆT ĐỐI THƯƠNG HIỆU \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ cuối trước .COM là chữ I hoa, CẤM viết nhầm thành ROL.COM!), và Mr. Tiến nét cười cong đóng kín \'^ ^\' ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-830 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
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
      audit: auditCompiledPrompt('VOCAB', prompt),
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 2: WORD FORM (V9.6 MAX-SCALE PASS 2 — 26% ROOT PILLS + ANTI-TYPO BRAND)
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
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') theo TIÊU CHUẨN V9.6 MAX-DERIVATIVE: (1) THU MỎNG VIÊN THUỐC ĐEN CHỨA TỪ GỐC XUỐNG CHỈ CÒN 11–13% CHIỀU CAO Ô & ÔM SÁT KHÍT CHỮ TRẮNG 1.5PX (CẤM TUYỆT ĐỐI vẽ khối hộp đen to béo tốn chỗ như bảng hiệu — giải phóng trọn 85% chiều cao bên dưới cho từ phát sinh!), (2) PHÓNG TỪ PHÁT SINH TO NHẤT HẾT CỠ BẰNG FONT IMPACT/ANTON CONDENSED SIÊU DÀY & XẾP KHÍT 1MM (KHÔNG chừa khoảng trắng thừa giữa các dòng!): ô 1-2 từ phóng TO GẤP 1.8X–2.0X cỡ từ gốc + hình chữ L lấp đáy trái & phải; ô 3 từ phóng TO GẤP 1.4X–1.6X cỡ từ gốc lấp kín 85% chiều cao; ô 4-5 từ phóng TO GẤP 1.15X–1.3X cỡ từ gốc xếp khít tận đáy 97% + khe đệm 2mm bảo vệ chữ dài, (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH, (4) KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), cấm chữ phụ trong biểu tượng, và duy nhất Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở ô \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (640-820 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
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
      '- Flush with rightmost column edge: large legible PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (capital letter \'I\' before \'.COM\', NEVER \'L\' like \'ROL.COM\'!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.6% of image height edge-to-edge.',
      '',
      'V9.6 RAZOR-SLIM ROOT PILL (ONLY 11-13% HEIGHT!) + COLOSSAL MAX-SIZE DERIVATIVE TYPOGRAPHY (ZERO WASTED BLACK BOX SPACE!):',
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
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, crisp 2.4% top bar with EXACT spelling \'BAIGIAIDENROI.COM\' (capital I before .COM, NEVER L!). Hex codes are color values only, never print them. EVERY root pill MUST be RAZOR-SLIM (11-13% height MAX, 1.5px tight snug fit — NEVER a bloated black block!). EVERY derivative word MUST be COLOSSAL, EXTRA-FAT, TIGHTLY STACKED (1.8x-2.0x root height on 1-2 derivs; 1.4x-1.6x on 3 derivs; 1.15x-1.3x on 4-5 derivs; ZERO wasted vertical line gaps!) with 100% PERFECT SPELLING, 2mm right text buffer, punchy 30% solid jet-black contrast (ZERO gray pencil washes!), ZERO stray text inside icons, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ I hoa trước .COM (KHÔNG thành ROL.COM!)?',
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
      var trapTag = p.trapPrep ? (' [DUAL-BADGE: ■ MAIN BOX "' + p.prep + '" (ILLUSTRATE THIS!) + ◯ BONUS CIRCLE "' + p.trapPrep + '" (REMINDER ONLY)]') : (' [SINGLE BOX: ■ "' + p.prep + '"]');
      return p.base + ' + ' + p.prep + trapTag + cameoTag;
    };

    var prepText = preps.map(formatEntry).join('\n  - ');
    var pvText = pvs.map(formatEntry).join('\n  - ');

    var dualBadgeSection = trapCount > 0
      ? [
          'V9.6 DUAL-BADGE EXAM-TRAP ARCHITECTURE (■ SOLID-BLACK RECTANGULAR FRAME FOR MAIN PREP + ◯ HOLLOW WHITE OVAL/CIRCLE PILL FOR BONUS TRAP PREP!):',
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
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo TIÊU CHUẨN V9.6 DUAL-BADGE MAX-SCALE: (1) HỆ THỐNG BẪY KÉP SƯ PHẠM (DUAL-BADGE): Giới từ CHÍNH của mọi ô đặt trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■ BOX, chữ trắng khổng lồ cao bằng dòng 1!); riêng ' + trapCount + ' ô có ghi [DUAL-BADGE] đặt thêm ngay bên phải 1 VIÊN THUỐC HÌNH TRÒN/BẦU DỤC KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯ CIRCLE/OVAL, chữ đen đậm cao ~82%) chứa giới từ BẪY ôn thêm (HÌNH VẼ BẮT BUỘC 100% THEO NGHĨA GỐC CỦA KHUNG ĐEN CHÍNH — KHÔNG VẼ THEO NGHĨA BẪY!), kèm chú thích siêu gọn "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)" nằm ngay phần trống bên phải thanh giữa; (2) KHỐI CHỮ GÓC TRÊN-TRÁI PHÓNG TO 40-46% CHIỀU CAO Ô + HÌNH CẬN CẢNH MACRO CHỮ L TRÀN 92-95% Ô (CẤM người toàn thân nhỏ, CẤM chữ phụ HELP/SNIP/COUGH!); (3) ĐƯỜNG KẺ DỌC THẲNG TẮP 100% (ô rộng 2 cột nếu tầng lẻ); (4) NHỊ PHÂN 2 MÀU 1-BIT 30/70, KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), và Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-840 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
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
    var castBible = cfg.castBible || 'Giữ nguyên 100% nhân vật chính & phản diện của Truyện 10A với tỷ lệ giải phẫu MANGA SHONEN/SEINEN TRƯỞNG THÀNH 7.5–8 ĐẦU (xương hàm sắc cạnh góc cạnh, mắt anime sắc bén dữ dội có điểm sáng trắng, vai ngực rộng, tóc đen tuyền bóng tỉa gai sắc — TUYỆT ĐỐI CẤM vẽ thân hình lùn chibi trẻ con 4 đầu!).';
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
    var cameraMatrix = [
      'P1 [CAMERA: Tight CHEST-UP 3/4 Hero Action Shot, torso cut at bottom edge, sharp speedlines on pure white sky]',
      'P2 [CAMERA: EXTREME FACE & SHOULDERS CLOSE-UP (head = 45% panel height!), fierce intense Shonen eyes & brow, forearm raised]',
      'P3 [CAMERA: Dynamic LOW-ANGLE WAIST-UP Hero Bow/Action Foreshortening, weapon/arm thrusting toward viewer, pure-black impact speedlines]',
      'P4 [CAMERA: Tight CHEST-UP Two-Shot — MR. TIEN #1 (spiky hair + headband, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate) beside shocked handsome Shonen lead]',
      'P5 [CAMERA: Dynamic OVER-THE-SHOULDER / WAIST-UP 3/4 Action Shot, character rushing forward, torso cut cleanly at bottom border]',
      'P6 [CAMERA: EXTREME DIAGONAL DUTCH-ANGLE CHEST-UP Face-Off Close-Up between fierce hero & dark jet-black villain silhouette, explosive action lines]',
      'P7 [CAMERA: Tight EMOTIONAL CHEST-UP Two-Shot (handsome sharp hero + graceful mature heroine, intense expressive faces filling center)]',
      'P8 [CAMERA: Dramatic FORESHORTENED CHEST-UP Mid-Action Dive/Rescue Close-Up (bare-faced era-faithful hero with crisp white-and-black ink water splashes & air bubbles on PURE WHITE PAPER — ZERO gray water wash!)]',
      'P9 [CAMERA: Heroic LOW-ANGLE SHOULDERS-UP Determination Close-Up (sharp jawline & fierce eyes, dynamic flowing hair on pure white sky)]',
      'P10 [CAMERA: Dynamic DIAGONAL CHASE WAIST-UP — MR. TIEN #2 (huge fluffy curly hair, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM front plate on giant comedy ride) beside focused Shonen leads]',
      'P11 [CAMERA: Explosive CLIMAX WAIST-UP — MR. TIEN #3 (TALL dramatic Wuxia topknot bun + flowing black ribbon, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate on giant megaphone) beside hero while dark villain TUMBLES HEAD-OVER-HEELS at bottom-right]',
      'P12 [CAMERA: Heroic WAIST-UP / BACK-VIEW Victory Finale looking out into pure blinding white sky with crisp victory sparkles]'
    ];

    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var bubblePlan = b.length >= 4
        ? ('EXACTLY 3 bubbles ONLY (NEVER 4!): B1 Top-Left [' + b[0] + '], B2 Top-Right [' + b[1] + '], B3 Wide Bottom [' + b[2] + ' + ' + b[3] + ']')
        : (b.length === 3
          ? ('EXACTLY 3 bubbles ONLY: B1 Top-Left [' + b[0] + '], B2 Top-Right [' + b[1] + '], B3 Bottom [' + b[2] + ']')
          : ('EXACTLY ' + Math.max(1, b.length) + ' bubbles: ' + b.join(' | ')));
      return '  * ' + cameraMatrix[idx] + ' | Act ' + actNum + ' | Micro-SFX (side): ' + uniqueSfxList[idx] + ' | ' + bubblePlan;
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.'
      : (synced.matchedCount < Math.floor(synced.totalCount * 0.6)
        ? ('Đã tự xếp theo mạch Truyện 10A (' + synced.matchedCount + '/' + synced.totalCount + ' từ khớp trực tiếp).')
        : null);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa (đã khóa góc máy điện ảnh 12 khung + chia đúng tối đa 3 bóng thoại/khung!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu Weekly Shonen Jump (phong cách Demon Slayer / Jujutsu Kaisen / Slam Dunk) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA trong [APP_DATA_BLOCK] thành 12 khung manga 3:2 ngang theo TIÊU CHUẨN V9.7 MATURE SHONEN CINEMATIC: (1) DIỆT TẬN GỐC NÉT VẼ CON NÍT / CHIBI / ĐỨNG TOÀN THÂN BÉ XÍU: Toàn bộ nhân vật chính & phản diện BẮT BUỘC vẽ tỷ lệ giải phẫu MANGA SHONEN/SEINEN TRƯỞNG THÀNH 7.5–8 ĐẦU (xương hàm góc cạnh sắc sảo, ánh mắt dữ dội trưởng thành, vai ngực mạnh mẽ, tóc đen đặc tỉa gai sắc — CẤM TUYỆT ĐỐI đầu to tròn chibi 4 đầu, CẤM vẽ nhân vật đứng lọt thỏm từ đầu tới chân ở P1–P9!); BẮT BUỘC cắt khung CẬN CẢNH NGỰC-TRỞ-LÊN / VAI-TRỞ-LÊN / CẬN MẶT (CHEST-UP / SHOULDERS-UP / FACE CLOSE-UP) theo đúng 12 góc máy trong [APP_DATA_BLOCK] để khuôn mặt sắc nét chiếm 35–45% chiều cao khung & thân cắt tự nhiên ở viền đáy khung thật (0 đường kẻ ngang cắt đáy khung!), (2) KHÓA CHẾT TỐI ĐA 3 BÓNG THOẠI / KHUNG (TAM GIÁC 3 GÓC — TUYỆT ĐỐI CẤM VẼ 4 BÓNG 4 GÓC LÀM ÉP NHỎ NHÂN VẬT!), mở rộng bóng thoại ngang tối đa & đẩy MỌI TỪ KHÓA (KW) TO GẤP ĐÔI (1.8X–2.0X) + IN ĐẬM SIÊU DÀY NỔI BẬT HẲN SO VỚI TỪ NỐI MẢNH NHỎ, dời 12 micro-SFX (6-8%) gọn ra hông; DÙNG ĐÚNG 100% TỪ KHÓA ĐƯỢC CHIA Ở TỪNG KHUNG (CẤM BỊA TỪ KHÓA GIẢ Ở P12!), (3) NHỊ PHÂN 2 MÀU 1-BIT 30/70 ĐEN ĐẶC / GIẤY TRẮNG TINH + ĐƯỜNG SPEEDLINES SHONEN SẮC BÉN TRÊN NỀN TRẮNG TINH (0 tô xám mờ, 0 nước xám P8, 0 nền phong cảnh xám cao!), (4) STORY-ERA ADAPTER + MR. TIẾN Ở P4/P10/P11 tròng kính CHỈ có 1 nét cong đen đóng kín \'^ ^\' + 3 biển ngang ngực 38% \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' + P11 búi tóc kiếm hiệp cao & phản diện ngã lộn nhào. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (740-920 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Weekly Shonen Jump action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black panel borders — ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'MATURE WEEKLY SHONEN/SEINEN MANGA ANATOMY & CINEMATIC CLOSE-UP FRAMING (ZERO CHIBI, ZERO KIDS-BOOK CARTOONS, ZERO TINY FULL-BODY STANDING FIGURES IN P1-P9!):',
      '- Art Benchmark: Authentic 1990s-2000s high-craft Japanese Shonen/Seinen manga mastery (inspired by Demon Slayer, Jujutsu Kaisen, and Slam Dunk ink precision) — sharp angular chiseled jawlines, fierce intense mature anime eyes with crisp white catchlights, defined cheekbones, athletic shoulders, glossy solid jet-black hair with sharp triangular white shine cuts, dynamic foreshortened hands and weapons, bold tapered 3.8pt G-pen foreground contours and crisp 1.2pt inner cloth/facial linework!',
      '- STRICT 7.5-TO-8-HEAD-TALL TEEN/ADULT PROPORTIONS FOR HERO, HEROINE & VILLAIN: STRICTLY FORBIDDEN cute chibi proportions, big round toddler heads, stubby child legs, or childish western cartoon faces! (ONLY Mr. Tien is adorably chubby/round — every story hero, heroine, and villain MUST look cool, sharp, and mature!)',
      '- MANDATORY EXTREME CLOSE-UPS & CHEST-UP / WAIST-UP FRAMING ACROSS P1-P9 (BAN FULL-BODY HEAD-TO-TOE STANDING SHOTS!): Across Panels P1 through P9, zoom 2.5X CLOSER so characters are framed strictly CHEST-UP, SHOULDERS-UP, FACE CLOSE-UP, or WAIST-UP (their torso/waist extends cleanly off the true bottom panel border — NEVER show tiny full-body figures with feet standing in the middle of an empty white box!). Follow the EXACT 12 varied cinematic camera angles specified in [APP_DATA_BLOCK]!',
      '- SINGLE UNDIVIDED SEAMLESS SCENE PER PANEL (ZERO SPLIT PANELS, ZERO BOTTOM INSET STRIPS, ZERO INTERNAL HORIZONTAL DIVIDER LINES!): Every panel is ONE unified continuous manga frame from top border to bottom border!',
      '',
      'STRICT BINARY 2-COLOR 30/70 PURE B&W MANGA INK + SHONEN SPEEDLINES ON PURE WHITE SKY (ZERO GRAY WASHES, ZERO TALL SCENIC BACKGROUNDS!):',
      '- EXCLUSIVELY TWO VALUES ACROSS ALL 12/12 PANELS: SOLID JET-BLACK (#000000, 30% punchy ink fills on glossy hair, villain dark armor, bold clothing accents, dramatic cast shadows) AND PURE BLINDING UNTOUCHED WHITE (#FFFFFF, 70% pure blank paper on skin, white robes, AND open sky!).',
      '- STRICTLY ZERO GRAY WASHES, ZERO GRAY WATER, ZERO GRAY CLOUDS, ZERO GRAY MOUNTAINS, ZERO GRAY SKIN/CLOTHES, ZERO HALFTONE SCREENTONES, ZERO PENCIL SHADING!',
      '- DYNAMIC SHONEN ENERGY ON PURE WHITE PAPER: Keep the open backdrop behind heads and speech bubbles 100% PURE BLANK WHITE (#FFFFFF) accented ONLY with crisp razor-sharp pure-black G-pen speedlines / impact bursts in intense action panels (P1, P3, P6, P11) — NEVER dull gray scenic mountains, tall temples, or gray underwater fills!',
      '- 100% STORY-ERA ADAPTER: Keep ALL hero/villain costumes strictly faithful to Story 10A\'s era (for underwater action in an ancient story, frame the bare-faced ancient hero CHEST-UP with crisp white-and-black ink splashes and air bubbles on PURE WHITE PAPER — NEVER a modern rubber wetsuit or gray water!). ONLY Mr. Tien\'s 3 comedy props may clash anachronistically!',
      '',
      'STRICTLY MAX 3 WIDE SPEECH BUBBLES PER PANEL (3-CORNER TRIANGLE ONLY — NEVER 4 BUBBLES!) + MASSIVE 2X ULTRA-BOLD IMPACT-BLACK KEYWORDS:',
      '- HARD 3-BUBBLE CEILING (CRITICAL!): Draw STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL arranged in an asymmetric 3-corner triangle: 2 WIDE staggered bubbles at TOP-LEFT & TOP-RIGHT + 1 WIDE bubble at BOTTOM-LEFT OR BOTTOM-RIGHT (leaving the opposite bottom corner completely OPEN for huge foreground character torso/action!). STRICTLY FORBIDDEN placing 4 bubbles in all 4 corners!',
      '- SIDE-TUCKED 12 UNIQUE MICRO-SFX: Tuck the 12 assigned DISTINCT compact SFX (WHOOSH!, CRACK!, BOOM!, POOF!, THUD!, ZAP!, GASP!, SPLASH!, SWISH!, HONK!, BLAST!, SHING!) at compact 7-9% width neatly beside the character\'s action (NEVER squeezing between the 2 top bubbles!).',
      '- EXTREME 2-TIER KEYWORD POP (VISIBLY 1.8X-2.0X TALLER & ULTRA-HEAVY BLACK DISPLAY BLOCK!): Inside EVERY speech bubble, create UNMISTAKABLE graphic hierarchy:',
      '  * NON-KEYWORD CONNECTING WORDS (strictly 1-2 short words max, e.g., "Our", "burns!", "Stop", "Save"): Tiny, delicate, hairline-thin regular sentence-case text (~7pt height) on a small subtle top/bottom line!',
      '  * TARGET KEYWORDS (EVERY ALL-CAPS KEYWORD from [APP_DATA_BLOCK]): Centered on prominent line(s) in MASSIVE, ULTRA-HEAVY, EXTRA-FAT IMPACT/ANTON SOLID JET-BLACK (#000000) BLOCK DISPLAY LETTERING — UNMISTAKABLY 1.8X TO 2.0X TALLER AND 4X THICKER/BOLDER STROKE WEIGHT than the tiny thin connecting words! (When a 4-keyword panel pairs 2 keywords in the wide bottom bubble, stack each keyword cleanly in giant bold display caps!).',
      '- 100% EXACT KEYWORD FIDELITY (ZERO INVENTED FAKE KEYWORDS, ZERO DUPLICATES!): Render ONLY the EXACT ' + keywords.length + ' keywords assigned panel-by-panel in [APP_DATA_BLOCK] — STRICTLY FORBIDDEN inventing new capitalized phrases in P12 or repeating earlier keywords!',
      '',
      'CAST & ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + PURE INK-GEOMETRY CLOSED \'^ ^\' ARCHES & CHEST-LEVEL 38% \'BAIGIAIDENROI.COM\' PLATES (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — ZOOMED CHEST-UP / WAIST-UP LARGE BESIDE MATURE SHONEN LEADS!): ' + MR_TIEN_PURE_CLOSED_SPEC + ' — LOCK THIS EXACT LAUGHING-SHUT CRESCENT-ARCH LENS GEOMETRY (\'^ ^\' / \'∩ ∩\', 100% pure blank white below each black arch inside the glasses!) IN ALL THREE PANELS P4, P10, AND P11!',
      '- MANDATORY CHEST-LEVEL HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD (WIDTH >= 38% OF PANEL, SPELL LETTER-BY-LETTER \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' WITH CAPITAL \'I\' BEFORE \'.COM\'!) IN ALL 3/3 MR. TIEN PANELS:',
      '  * P4: Tight chest-up two-shot — Mr. Tien with spiky anime hair + crisp striped headband + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + polka-dot outfit + giant illogical prop 1 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' plate squarely at CHEST LEVEL beside shocked handsome Shonen lead!',
      '  * P10: Dynamic waist-up diagonal chase — Mr. Tien with huge fluffy wavy curly anime hair + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + checkerboard outfit + giant illogical ride/prop 2 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front plate squarely at CHEST/HANDLEBAR LEVEL beside mature Shonen leads!',
      '  * P11 (EXPLOSIVE CLIMAX VS. VILLAIN!): Dynamic waist-up action — Mr. Tien with TALL dramatic Wuxia topknot bun + long fluttering solid-black ribbon tails + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + bold black-and-white striped jacket + blasting giant megaphone with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front bracket plate at CHEST LEVEL alongside fierce Shonen hero while dark-armored villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT!',
      '',
      'EXACT 12-PANEL WEEKLY SHONEN JUMP MANGA SCRIPT (TIGHT CLOSE-UPS P1-P9 — MAX 3 BUBBLES/PANEL — 2X ULTRA-BOLD KW — ZERO FAKE KWS!):',
      '[Điền ngắn gọn P1 đến P12 bám sát 1:1 diễn biến 4 Hồi & ĐÚNG 12 GÓC MÁY CẬN CẢNH trong [APP_DATA_BLOCK]: NHÂN VẬT CHÍNH & PHẢN DIỆN TỶ LỆ TRƯỞNG THÀNH 7.5–8 ĐẦU SẮC SẢO (CẤM VẼ CHIBI CON NÍT, CẤM ĐỨNG TOÀN THÂN LỌT THỎM TỪ ĐẦU TỚI CHÂN Ở P1–P9!); MỖI KHUNG TỐI ĐA ĐÚNG 3 BÓNG THOẠI (TAM GIÁC 3 GÓC — CẤM 4 BÓNG 4 GÓC!) với TỪ KHÓA (KW) TO GẤP 1.8X–2.0X & DÀY GẤP 4 LẦN từ nối mảnh 7pt; DÙNG CHÍNH XÁC 100% TỪ KHÓA ĐƯỢC CHIA Ở MỖI KHUNG (CẤM BỊA TỪ MỚI Ở P12!); NHỊ PHÂN 30/70 ĐEN ĐẶC / GIẤY TRẮNG TINH + SPEEDLINES SẮC BÉN (0 tô xám, 0 cắt đôi đáy khung!); 12 MICRO-SFX bên hông; và NHẮC LẠI ở P4, P10, P11 tròng kính Mr. Tiến chỉ có 2 nét cong đen đóng kín \'^ ^\' + biển ngang ngực BAIGIAIDENROI.COM!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. High-craft MATURE 7.5-to-8-head-tall Weekly Shonen/Seinen manga anatomy (ZERO chibi, ZERO kids-cartoon faces, ZERO tiny full-body standing figures in P1-P9 — P1-P9 MUST be tight chest-up/shoulders-up/face close-ups with torsos cutting off at the true bottom border!). Single undivided seamless scene per panel (ZERO horizontal split lines, ZERO bottom inset boxes!). Strict 2-color binary 30/70 ink on pure white sky with crisp black Shonen speedlines (ZERO gray washes, ZERO gray water!). STRICTLY MAX 3 WIDE SPEECH BUBBLES PER PANEL (NEVER 4 corners!) where EVERY ALL-CAPS KEYWORD is VISIBLY 1.8X-2.0X TALLER & 4X THICKER ULTRA-BOLD than tiny hairline connecting words, using ONLY the exact ' + keywords.length + ' listed keywords (ZERO invented fake keywords in P12, ZERO duplicates!), 12 distinct side-tucked micro-SFX, CHEST-LEVEL 38%-width \'BAIGIAIDENROI.COM\' plates (capital I before .COM!) in P4/P10/P11, TALL Wuxia bun + villain tumbling in P11, AND Mr. Tien\'s round glasses lenses showing ONLY two joyful curved upward black arches \'^ ^\' with pure blank white underneath in P4, P10, AND P11!',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - DIỆT 100% NÉT VẼ CON NÍT / CHIBI / ĐỨNG TOÀN THÂN BÉ XÍU]: Nhân vật chính & phản diện đạt chuẩn giải phẫu Shonen/Seinen 7.5–8 đầu sắc sảo (hàm góc cạnh, mắt dữ dội trưởng thành); P1–P9 100% là CẬN CẢNH NGỰC/VAI/MẶT (thân cắt tự nhiên ở đáy khung, KHÔNG có cảnh đứng toàn thân lộ chân giữa nền trống!)?',
      '2. [Cổng 2 - KHÓA CHẾT TỐI ĐA 3 BÓNG THOẠI / KHUNG (CẤM 4 BÓNG 4 GÓC!)]: Cả 12/12 khung chỉ có ĐÚNG 3 bóng tam giác (2 trên + 1 dưới, để hở hẳn 1 góc đáy cho nhân vật lớn) — những khung có 4 KW đã gộp 2 KW vào bóng đáy rộng?',
      '3. [Cổng 3 - TỪ KHÓA (KW) TO GẤP 1.8X–2.0X & DÀY GẤP 4 LẦN]: Trong mọi bóng thoại, từ nối siêu mảnh ~7pt còn TỪ KHÓA IN HOA dày khổng lồ bật nổi ngay lập tức?',
      '4. [Cổng 4 - ĐỦ 100% ' + keywords.length + '/' + keywords.length + ' TỪ KHÓA & CẤM BỊA TỪ GIẢ Ở P12]: Soi từng khung P1..P12 khớp nguyên văn 100% [APP_DATA_BLOCK], 0 từ bịa thêm ở P12, 0 lặp từ?',
      '5. [Cổng 5 - NHỊ PHÂN 2 MÀU 30/70 + SPEEDLINES SHONEN TRÊN NỀN TRẮNG TINH & 0 CẮT ĐÔI ĐÁY]: Cả 12/12 khung 0 mảng xám, 0 nước xám P8, 0 đường kẻ ngang cắt đáy khung, có đường speedlines đen sắc nét ở khung hành động?',
      '6. [Cổng 6 - 12 GÓC MÁY ĐIỆN ẢNH ĐA DẠNG + 12 MICRO-SFX BÊN HÔNG]: Mỗi khung 1 góc máy khác biệt theo [APP_DATA_BLOCK] và 12 SFX không trùng nằm gọn bên hông?',
      '7. [Cổng 7 - HÌNH HỌC MỰC THUẦN TÚY TRÒNG KÍNH MR. TIẾN Ở CẢ P4, P10, P11]: Cả 3 khung P4, P10, P11 tròng kính tròn CHỈ CÓ 1 NÉT CONG ĐEN HƯỚNG LÊN ^ ^ với khoảng trắng tinh phía dưới?',
      '8. [Cổng 8 - Chính Tả BAIGIAIDENROI.COM & 3 Biển Ngang Ngực 38% + Cao Trào P11]: Chữ I hoa trước .COM trên cả 3 biển đặt ngang ngực, P11 búi tóc cao + phản diện ngã?',
      '9. [Cổng 9 - BỘ CHUYỂN THỂ THỜI ĐẠI TRUYỆN (ERA-ADAPTER)]: Cấm đồ lặn cao su hiện đại trên nhân vật cổ trang ở P8/P9?',
      '10. [Cổng 10 - Độ Dài Ngọt 740-920 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A — Nguồn cốt truyện & thời đại gốc):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- EXACT 12-PANEL CAMERA + 3-BUBBLE PLAN + ' + keywords.length + ' KEYWORDS (USE EVERY KEYWORD EXACTLY ONCE IN ITS ASSIGNED PANEL — ZERO INVENTED KEYWORDS!):',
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
      '1. Kiểm tra chính tả từng ký tự của thương hiệu B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (chữ cuối trước .COM phải là chữ I hoa, sửa ngay nếu bị nhầm thành L như ROL.COM) và rà soát chính tả 100% từ tiếng Anh.',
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
      { id: 'R2_BRAND', ok: txt.indexOf('B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M') !== -1 && txt.indexOf('BAIGIAIDENROL') === -1 },
      { id: 'R3_BW3070', ok: txt.indexOf('30/70') !== -1 && txt.indexOf('#000000') !== -1 && txt.indexOf('#FFFFFF') !== -1 },
      { id: 'R4_MR_TIEN_ARCHES', ok: txt.indexOf('ONLY ONE thick joyful upward-curved solid-black ink crescent arch') !== -1 && low.indexOf('open eyeballs') === -1 && low.indexOf('dot pupils') === -1 },
      { id: 'R5_TEXT_ONLY_TURN1', ok: txt.indexOf('TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH') !== -1 },
      { id: 'R6_11GATES', ok: txt.indexOf('BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG') !== -1 }
    ];

    if (kind === 'WF') {
      checks.push({ id: 'R7_WF_SLIM_PILL', ok: txt.indexOf('ONLY 11-13% OF CELL HEIGHT MAX') !== -1 && txt.indexOf('26% OF CELL HEIGHT') === -1 });
      checks.push({ id: 'R8_WF_GIANT_DERIVS', ok: txt.indexOf('1.8X TO 2.0X TALLER CAP HEIGHT') !== -1 && txt.indexOf('1.4X TO 1.6X TALLER') !== -1 });
    } else if (kind === 'PREP') {
      checks.push({ id: 'R7_PREP_BOX_MAIN', ok: txt.indexOf('SOLID JET-BLACK (#000000) RECTANGULAR FRAME') !== -1 });
      checks.push({ id: 'R8_PREP_MACRO', ok: txt.indexOf('40-46% OF CELL HEIGHT') !== -1 });
    } else if (kind === 'VOCAB') {
      checks.push({ id: 'R7_VOCAB_MAXTEXT', ok: txt.indexOf('94-98% ACROSS CELL WIDTH') !== -1 });
      checks.push({ id: 'R8_VOCAB_1LINE_2COL', ok: txt.indexOf('ONE MASSIVE SINGLE HORIZONTAL LINE') !== -1 });
    } else if (kind === 'STORY') {
      checks.push({ id: 'R7_STORY_MATURE_CLOSEUP_NO_CHIBI', ok: low.indexOf('bottom 15% strip') === -1 && low.indexOf('0.5pt horizon line') === -1 && txt.indexOf('7.5-TO-8-HEAD-TALL') !== -1 && txt.indexOf('BAN FULL-BODY HEAD-TO-TOE STANDING SHOTS') !== -1 });
      checks.push({ id: 'R8_STORY_MAX3BUBBLES_2XKW_NO_FAKE', ok: txt.indexOf('STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL') !== -1 && txt.indexOf('1.8X TO 2.0X TALLER') !== -1 && txt.indexOf('ZERO INVENTED FAKE KEYWORDS') !== -1 });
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
      badge: 'V9.7 • ' + passed + '/' + checks.length + ' Luật Khóa Cứng'
    };
  }

  global.ELT_V91_ENGINE = {
    auditCompiledPrompt: auditCompiledPrompt,
    version: '9.7.0',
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
