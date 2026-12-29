/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.2 SUPER META-PROMPT ENGINE (ZERO-DEFECT MASTER)
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * V9.2 Upgrades:
 *  1. Chronological Story-Keyword Sync (extracts keywords in exact Story 10A order)
 *  2. True 3-Theme Semantic Grouping for Vocab (never mixes Theme 1/2/3 words)
 *  3. Odd-Count Double-Wide Featured Cell (colspan=2 -> 0 jagged grid borders!)
 *  4. Adaptive Derivative Font Scaling in Word Form (1-2 derivs = 90-100% root height)
 *  5. Pure Binary 2-Color 30/70 Ink Lock (bans gray scenic backgrounds & attention-leak triggers)
 *  6. Smart Positive-Emotion Mr. Tien Picker (blacklists negative/confused words like HESITATE)
 *     + Per-Panel Closed '^ ^' Smiling Eyes Lock on P4, P10, and P11!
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

  var POSITIVE_CAMEO_REGEX = /(EDUCAT|TEACH|LEARN|SCHOOL|CLASS|STUDY|PUBLIC|RESPONSIB|ADMIR|DISCOVER|CONTRIB|AWARENESS|FUTURE|PRESERV|PROTECT|SUSTAIN|EXPLOR|EXCITED|AMAZED|TAKE CARE|KNOW|GUIDE|TRAIN|ADVICE|POSSESS TALENT|RAISE AWARENESS)/i;
  var NEGATIVE_CAMEO_REGEX = /(HESITAT|DESTROY|DANGER|HARM|POLLUT|SUFFER|ERUPT|DAMAG|WASTE|RISK|DESERT|RESTRICT|CRISIS|KILL|DIE|LOSS|FEAR|WORR|CONCERNED|POLLUT)/i;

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

  function sanitizePrepList(rawItems) {
    var arr = Array.isArray(rawItems) ? rawItems : String(rawItems || '').split(/[\n,|]+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var item = arr[i];
      var parsed = (item && typeof item === 'object' && item.base)
        ? { base: cleanToken(item.base), prep: cleanToken(item.prep) }
        : splitPrepPhrase(item);
      if (parsed && parsed.base && parsed.prep) {
        var key = parsed.base + '+' + parsed.prep;
        if (!seen[key]) {
          seen[key] = true;
          out.push(parsed);
        }
      }
    }
    return out;
  }

  function itemLabelOf(x) {
    return typeof x === 'string' ? x : (x.root || (x.base + ' + ' + x.prep));
  }

  /**
   * Smart Positive-Emotion Mr. Tien Cameo Picker:
   * 1) Prefers joyful/teaching/positive words (ADMIRE, EDUCATE, BE RESPONSIBLE FOR, RAISE AWARENESS...)
   * 2) Blacklists negative/confused/scary words (HESITATE, DESTROY, DANGER, ERUPT, SUFFER...)
   */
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

  /**
   * Chronological Story-Keyword Extractor (V9.2):
   * Sorts all vocabulary keywords by their EXACT chronological appearance inside Story 10A
   * so P1-P3 match Act 1, P4-P6 match Act 2, P7-P9 match Act 3, P10-P12 match Act 4!
   */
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
      // Allow optional trailing s/es/ed/ing on the last word to catch conjugated forms in Story 10A
      var rx = new RegExp('\\b' + esc + '(?:S|ES|D|ED|ING)?\\b', 'i');
      var m = storyUpper.match(rx);
      if (m && typeof m.index === 'number') {
        matched.push({ kw: kw, pos: m.index });
      } else {
        // Fallback: check substring match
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

  /**
   * Exact grid layout helper for a zone with `count` items across `rows` rows.
   * If `count` is odd on 2 rows or doesn't divide evenly into `cols`, explicitly designates
   * ONE double-wide (2-column span) featured cell so ALL vertical grid lines stay 100% aligned!
   */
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
        spec: cols + ' columns x ' + rows + ' rows = ' + count + ' identical rectangular cells (100% aligned vertical borders)'
      };
    }
    if (diff === 1) {
      var spanNote = preferredSpanLabel
        ? ('make the featured cell \'' + preferredSpanLabel + '\' DOUBLE-WIDE spanning 2 columns')
        : ('make the last cell on the bottom row DOUBLE-WIDE spanning 2 columns');
      return {
        cols: cols,
        rows: rows,
        hasSpan: true,
        spec: cols + ' aligned columns x ' + rows + ' equal-height rows = ' + count + ' cells total (' + spanNote + ' so EVERY vertical grid line aligns 100% cleanly across all rows — ZERO jagged misaligned columns!)'
      };
    }
    // General fallback for diff >= 2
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
      spec: rows + ' equal-height rows (' + rowCounts.map(function (c, idx) { return 'Row ' + (idx + 1) + ': ' + c + ' cells'; }).join('; ') + ' = ' + count + ' cells total, full-width flush alignment)'
    };
  }

  function computeVocabGrid(n, themedGroups) {
    // Support true 3-Theme semantic arrays if provided!
    if (Array.isArray(themedGroups) && themedGroups.length === 3) {
      var g1 = sanitizeVocabList(themedGroups[0]);
      var g2 = sanitizeVocabList(themedGroups[1]);
      var g3 = sanitizeVocabList(themedGroups[2]);
      var total = g1.length + g2.length + g3.length;
      if (total > 0) {
        var rTop = (Math.max(g1.length, g2.length) >= 9) ? 3 : 2;
        var z1Spec = describeAlignedZoneGrid(g1.length, rTop, '');
        var z2Spec = describeAlignedZoneGrid(g2.length, rTop, '');
        var z3Spec = describeAlignedZoneGrid(g3.length, 2, '');
        return {
          mode: 'themed',
          z1: g1, z2: g2, z3: g3,
          topLeftCount: g1.length, topRightCount: g2.length, bottomCount: g3.length,
          gridTopLeft: z1Spec.spec,
          gridTopRight: z2Spec.spec,
          gridBottom: z3Spec.spec,
          totalColsDesc: (rTop + 2) + ' equal-height rows (' + total + ' cells across 3 true Themes: ' + g1.length + ' + ' + g2.length + ' + ' + g3.length + ')',
          warning: (z1Spec.hasSpan || z2Spec.hasSpan || z3Spec.hasSpan)
            ? ('Số từ theo 3 Theme là ' + g1.length + '/' + g2.length + '/' + g3.length + ' (có nhóm lẻ -> V9.2 tự dùng 1 ô rộng 2 cột để giữ thẳng tắp 100% đường kẻ dọc).')
            : null
        };
      }
    }

    // Flat fallback
    if (n >= 32) {
      var tl = 12, tr = 12, bot = n - 24;
      var botSpec = describeAlignedZoneGrid(bot, 2, '');
      return {
        mode: 'flat',
        topLeftCount: tl, topRightCount: tr, bottomCount: bot,
        gridTopLeft: '4 columns x 3 rows = 12 identical rectangular cells',
        gridTopRight: '4 columns x 3 rows = 12 identical rectangular cells',
        gridBottom: botSpec.spec,
        totalColsDesc: '5 equal-height rows (' + n + ' cells)',
        warning: botSpec.hasSpan ? ('Hiện có ' + n + ' từ (hàng đáy lẻ -> V9.2 tự gộp 1 ô rộng 2 cột để thẳng hàng tuyệt đối).') : null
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
      totalColsDesc: '4 equal-height rows (' + n + ' cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.2 tự căn lưới 5x4 không lệch cột).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.2 tự căn lưới 4x4).') : null };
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
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.2 tự mở rộng 1 ô thành rộng 2 cột để đường kẻ dọc thẳng tắp 100%.')
        : null
    };
  }

  // ==========================================================================
  // BUILDER 1: VOCABULARY (V9.2)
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
    // Recompute bottom span with mrTienCell if mrTienCell is inside z3 and z3 is odd
    if (z3.indexOf(mrTienCell) !== -1 && z3.length % 2 === 1) {
      grid.gridBottom = describeAlignedZoneGrid(z3.length, 2, mrTienCell).spec;
    }

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + items.length + ' từ vựng (đã phân nhóm CHUẨN 100% theo 3 Theme) đã nạp đủ ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang, bằng nét MANGA SHONEN/SEINEN G-PEN 1-BIT NHỊ PHÂN SẮC NÉT (30% MẢNG ĐEN ĐẶC / 70% GIẤY TRẮNG TINH — CẤM NỀN PHONG CẢNH XÁM MỜ, CẤM ĐẢO NỀN ĐEN CHỮ TRẮNG, CẤM CHỮ BIỂN PHỤ TRONG TRANH!), tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-830 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational vocabulary poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (EXCLUSIVELY #000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY PIXELS!):',
      '- High-craft mature Japanese Shonen/Seinen manga G-pen linework (sharp tapered strokes, cool anime eyes with crisp white catchlights, glossy solid-black hair with sharp triangular white shine cuts, bold 2.8pt outer contours, crisp sparse 1pt inner lines — NEVER childish western cartoons!).',
      '- HIGH-CONTRAST 30/70 INK-SPOTTING RULE: Every cell MUST have punchy 30% SOLID JET-BLACK (#000000) fills (silhouettes, hair, deep cast shadows, dark accents) contrasted against 70% PURE UNTOUCHED BLINDING WHITE (#FFFFFF) PAPER!',
      '- ZERO SCENIC BACKGROUNDS & ZERO GRAYS: STRICTLY FORBIDDEN gray skies, gray water, gray mountains, gray walls, gray clouds, halftone dots, pencil shading, or midtone washes! Isolate bold foreground manga subjects floating cleanly on 100% pure blank #FFFFFF white paper!',
      '',
      'EXACT 3-THEME ALIGNED ARCHITECTURE (' + grid.totalColsDesc + ') + ULTRA-THIN 2.2% BARS:',
      '- TOP ULTRA-THIN BAR (2.2% height ONLY, flush with grid edges, 1.5mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- TOP-LEFT ZONE (' + z1.length + ' items): ' + grid.gridTopLeft + '.',
      '- TOP-RIGHT ZONE (' + z2.length + ' items): ' + grid.gridTopRight + '.',
      '- MIDDLE ULTRA-THIN BAR (2.2% height ONLY, 1.5mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec3 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO frame).',
      '- BOTTOM ZONE (' + z3.length + ' items): ' + grid.gridBottom + '.',
      '- Keep EVERY word STRICTLY inside its assigned Theme zone from [APP_DATA_BLOCK] — NEVER move words across Themes!',
      '',
      'UNIFORM CENTERED COLOSSAL 2-LINE KEYWORDS ACROSS ALL ' + items.length + '/' + items.length + ' CELLS (NEVER INVERT ANY CELL TOP TO BLACK!):',
      '- ZERO horizontal divider lines, ZERO pill boxes, ZERO cell numbers, ZERO extra text signs inside illustrations (NO \'RESTRICTED NO ENTRY\', NO shop boards; ONLY tiny 2-3 char scientific symbols CO2/O3/EV/OFF when scientifically required)!',
      '- ALL ' + items.length + '/' + items.length + ' cell tops MUST keep a PURE WHITE (#FFFFFF) background with CENTER-ALIGNED, GIGANTIC, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED ALL-CAPS SOLID JET-BLACK (#000000) BLOCK LETTERING (NEVER invert any cell into white text on black!).',
      '- EVERY phrase of 2+ words MUST stack tightly on 2 GIANT CENTERED FAT LINES occupying 88-96% of cell width and 28-30% of cell height, wrapped with a crisp 3pt pure-white knockout halo. Keep all dark ink strictly below text baseline!',
      '',
      'EXTREME FOREGROUND CLOSE-UPS & SOLO ADORABLE MR. TIEN CAMEO:',
      '- Immediately below each colossal 2-line keyword, frame EVERY cell as a bold macro foreground object/animal/hands OR 1-2 tight shoulders-up mature manga close-ups touching left, right, and bottom edges (ZERO tiny distant hikers or museum crowds, ZERO speech bubbles!).',
      '- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': tight shoulders-up Japanese manga close-up of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses with STRICTLY CLOSED HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' joyful closed arcs — ZERO open eyeballs, ZERO dot pupils!!), wide beaming smile, PURE-WHITE collared shirt (ZERO gray vest!), solid jet-black polka-dot bowtie!',
      '',
      'EXACT ' + items.length + ' CELLS CONTENT (3 TRUE THEMES — PURE 2-COLOR 30/70 MANGA CLOSE-UPS):',
      '[Điền gọn ' + items.length + ' ô ĐÚNG 100% theo 3 Theme của [APP_DATA_BLOCK] bằng tiếng Anh (6-10 từ/ô): ghi rõ ngắt 2 dòng căn giữa cho cụm >= 2 từ; tất cả đối tượng nổi trên nền giấy trắng tinh 100% (ZERO scenic gray background!), nhấn 30% mảng đen đặc; KHÔNG có biển chữ thừa trong tranh; MR. TIEN trên \'' + mrTienCell + '\' bắt buộc mắt cười cong đóng kín \'^ ^\']',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, 100% aligned grid columns (using double-wide featured cell if any zone count is odd!), ALL ' + items.length + ' cells centered colossal solid-black 2-line keywords on pure white top sky (NEVER invert any cell!), 100% exact English spelling. Hex codes are color values only, never print them. ZERO gray pixels, ZERO scenic gray backgrounds, ZERO extra sign text inside art, ZERO open dot-eyes on Mr. Tien.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Căn Thẳng Lưới]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], giữ 4 viền đen, dùng ô rộng 2 cột nếu nhóm lẻ để không bị lệch đường kẻ dọc?',
      '2. [Cổng 2 - Đúng 100% 3 Theme & Đủ ' + items.length + '/' + items.length + ' Từ]: Không từ nào nhảy nhầm sang Theme khác, 0 sai chính tả, 0 dấu *?',
      '3. [Cổng 3 - Diệt 100% Nền Phong Cảnh Xám Mờ & Đạt 30/70 Đen-Trắng]: Mọi ô đều nổi bật trên nền giấy trắng tinh 70% với mảng đen đặc 30% (không trời xám, không biển xám, không núi xám)?',
      '4. [Cổng 4 - Chữ Căn Giữa Siêu Dày 2 Dòng & Cấm Đảo Nền Đen]: 100% ô chữ đen đặc căn giữa trên đỉnh trắng?',
      '5. [Cổng 5 - Cấm Biển Chữ Thừa Trong Tranh]: Không có biển \'RESTRICTED NO ENTRY\' hay chữ tiếng Anh thừa trong hình?',
      '6. [Cổng 6 - Mr. Tiến Mắt Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', má mochi siêu phính, mắt cười cong đóng kín ^ ^ (0 tròng mắt mở, 0 chấm đen), áo trắng tinh + nơ chấm bi đen?',
      '7. [Cổng 7 - Cận Cảnh Cực Lớn (Cấm Người Nhỏ Đứng Xa)]: Các ô du lịch/triển lãm/leo núi đều cắt cận vai hoặc vật thể macro thật to?',
      '8. [Cổng 8 - Ẩn Dụ 1 Giây Hiểu Nghĩa]: Mọi cụm từ trừu tượng nhìn 1 giây bật nghĩa ngay?',
      '9. [Cổng 9 - Căn Lề Đồng Trục]: 2 thanh mảnh 2.2% căn thẳng mép lưới?',
      '10. [Cổng 10 - Độ Dài Ngọt 650-830 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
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
  // BUILDER 2: WORD FORM (V9.2)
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
    var sparseCount = 0;
    var lines = [];
    for (var i = 0; i < families.length; i++) {
      var dLen = families[i].derivatives.length;
      totalDerivs += dLen;
      if (dLen <= 2) sparseCount++;
      var scaleHint = dLen <= 2 ? ' [GIANT 95%-ROOT-HEIGHT DERIVATIVES]' : ' [78%-ROOT-HEIGHT DERIVATIVES]';
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + scaleHint + (families[i].root === mrTienCell ? ' (ONLY human cameo: Mr. Tien)' : ''));
    }

    var warnParts = [];
    if (grid.warning) warnParts.push(grid.warning);
    if (totalAvailable > 20) warnParts.push('Bước 4 có ' + totalAvailable + ' gốc -> đang chọn 20 gốc đầu tiên để chữ luôn sắc nét tối đa.');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Tài liệu Luyện Thi Word Form (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') chở đủ ' + families.length + ' gốc + ' + totalDerivs + ' từ phát sinh với: (1) Nét MANGA G-PEN 1-BIT NHỊ PHÂN TƯƠNG PHẢN MẠNH 30% ĐEN ĐẶC / 70% TRẮNG TINH (DIỆT SẠCH TRANH CHÌ XÁM NHẠT!), (2) CO GIÃN CỠ CHỮ THÔNG MINH THEO SỐ TỪ PHÁT SINH (ô 1-2 từ phóng TO 95% CỠ TỪ GỐC kín đáy trái không thừa khoảng trắng chết; ô 3-5 từ cỡ 78% kín đáy trái + khe đệm 2mm bảo vệ chữ dài), (3) 19 biểu tượng sát nghĩa 1 giây + duy nhất Mr. Tiến siêu mũm mĩm áo trắng tinh mắt cười cong đóng kín ^ ^ ở ô \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (EXCLUSIVELY #000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY PENCIL SHADING!):',
      '- High-contrast 30/70 ink spotting: EVERY SINGLE ICON MUST feature bold 3pt solid jet-black contours AND punchy 30% SOLID JET-BLACK (#000000) ink masses/silhouettes/shadows contrasted against 70% PURE UNTOUCHED BLINDING WHITE (#FFFFFF) PAPER!',
      '- STRICTLY FORBIDDEN washed-out light-gray pencil drawings, gray fills, gray jars/mountains/chests/cameras/temples, halftone dots, or soft shading! Use expressive Japanese manga G-pen linework with dynamic black-ink punch!',
      '',
      'ULTRA-THIN 2.2% TOP HEADER STRIP ONLY (FLUSH WITH GRID EDGES - 1.5MM GAP TO ROW 1):',
      '- Flush with Column 1 left edge: razor-thin slanted solid-black ribbon with sleek bold ITALIC pure-white text "' + secTitle + '".',
      '- Flush with rightmost column edge: sleek PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO filler subtitles!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.5% of image height edge-to-edge.',
      '',
      '58/42 ADAPTIVE-SCALE CELL ARCHITECTURE — ZERO DEAD WHITE VOID ON 1-2 DERIVATIVE CELLS + 2MM TEXT BUFFER:',
      '- LEFT 58% OF EVERY CELL (1MM LEFT PADDING + MANDATORY 2MM CLEAN WHITE BUFFER ON RIGHT OF LONGEST WORD — ZERO ART EVER TOUCHING ANY LETTER!):',
      '  * Top-left (19% cell height): Tight-fit snug solid jet-black (#000000) rounded pill hugging bold condensed pure-white (#FFFFFF) uppercase ROOT WORD (2px padding).',
      '  * Lower 79% of left zone (1mm below root pill down to 95% cell height): Crisp 2.5pt vertical solid-black trunk with ultra-short 2px branch stubs stacking ALL listed derivatives in EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED ALL-CAPS SOLID JET-BLACK BLOCK LETTERING:',
      '    - ADAPTIVE SIZE RULE FOR 1-2 DERIVATIVES: Scale letters GIGANTIC at 90-100% of the root pill height (huge fat extra-tall uppercase words!) stretching down to fill 80%+ of the left column so 1-word and 2-word cells NEVER look tiny or leave huge blank bottom-left voids!',
      '    - ADAPTIVE SIZE RULE FOR 3-5 DERIVATIVES: Scale letters TALL & BOLD at 75-80% of root height evenly filling down to 95% of cell height with 100% PERFECT ENGLISH SPELLING, ZERO asterisks *, ZERO cell numbers!',
      '- RIGHT 42% OF EVERY CELL (PUNCHY 30/70 1-BIT MANGA CONCEPT SYMBOL — ZERO RANDOM STANDING PEOPLE!): Fill 92% of the right zone cleanly inside its boundary with ONE high-contrast 30% solid-black / 70% pure-white Japanese manga graphic metaphor proving the root meaning in 1 second! Include a human ONLY in \'' + mrTienCell + '\' for the single unmistakable adorable Mr. Tien cameo: tight shoulders-up Japanese manga close-up of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses with STRICTLY CLOSED HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' joyful closed arcs — ZERO open eyeballs, ZERO dot pupils, ZERO worried frowns!), wide joyful beaming smile, PURE-WHITE collared shirt (ZERO gray vest!), solid jet-black polka-dot bowtie!',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' — 100% EXACT SPELLING):',
      '[Điền đầy đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh gọn sắc (5-8 từ mô tả biểu tượng manga 1-bit có mảng đen đặc 30% nổi trên giấy trắng tinh 70%, 0 mảng xám, duy nhất \'' + mrTienCell + '\' là Mr. Tiến mắt cười đóng kín \'^ ^\')]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% top bar. Hex codes are color values only, never print them. Render ALL ' + families.length + ' roots and ALL ' + totalDerivs + ' derivatives with 100% PERFECT SPELLING, GIGANTIC 90-100% scale on 1-2 derivative cells, 75-80% scale on 3-5 derivative cells, 2mm right text buffer, and punchy 30% solid jet-black ink contrast (ZERO washed-out gray sketches!). ZERO open dot-eyes on Mr. Tien, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lề 0.5%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], viền đen 4 cạnh nguyên vẹn, thanh đỉnh 2.2%?',
      '2. [Cổng 2 - Kiểm Đếm Tuyệt Đối]: Đủ ' + families.length + '/' + families.length + ' gốc và đủ ' + totalDerivs + '/' + totalDerivs + ' từ phát sinh trong [APP_DATA_BLOCK]?',
      '3. [Cổng 3 - Soi Chính Tả Từng Chữ Cái]: Rà từng ký tự của toàn bộ từ dài, 0 lỗi chính tả, 0 dấu *?',
      '4. [Cổng 4 - Co Giãn Chữ Thông Minh Diệt Khoảng Trắng Chết]: Đã ép các ô 1-2 từ phát sinh phóng to 90-100% cỡ từ gốc (không bị bé tí bỏ trống 70% đáy trái)?',
      '5. [Cổng 5 - Diệt 100% Tranh Chì Xám Nhạt — Đạt Tương Phản 30/70 Đen Đặc]: Mọi biểu tượng đều có mảng đen đặc 30% trên giấy trắng tinh 70%, 0 tô xám mờ trên lọ/núi/rương/máy ảnh/đền?',
      '6. [Cổng 6 - Khe Đệm 2mm Bảo Vệ Chữ Dài]: Không từ dài nào chạm vào nét hình bên phải?',
      '7. [Cổng 7 - Mr. Tiến Mắt Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ' (nghĩa tích cực!), mắt cười cong đóng kín ^ ^ (0 tròng mắt mở, 0 chấm đen), áo trắng tinh + nơ chấm bi đen?',
      '8. [Cổng 8 - Diệt Nhân Vật Vô Nghĩa]: Các ô còn lại 100% là biểu tượng/động vật/vật thể/bàn tay sát nghĩa 1 giây?',
      '9. [Cổng 9 - Căn Lề Đồng Trục]: Thanh tiêu đề căn thẳng mép cột 1 và cột cuối?',
      '10. [Cổng 10 - Độ Dài Ngọt 620-800 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
      '- Section Title: ' + secTitle,
      '- Grid: ' + grid.formula,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Word Form List (' + families.length + ' roots, ' + totalDerivs + ' derivatives, ' + sparseCount + ' sparse 1-2 deriv cells need GIANT 95% text):',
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
  // BUILDER 3: PREPOSITIONS & PHRASAL VERBS (V9.2)
  // ==========================================================================
  function buildPrepMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: PREP & PHRASAL VERBS';
    var sec1 = cfg.section1 || '// 1. PREPOSITIONS';
    var sec2 = cfg.section2 || '// 2. PHRASAL VERBS';
    var preps = sanitizePrepList(cfg.prepositions || []);
    var pvs = sanitizePrepList(cfg.phrasalVerbs || []);
    var allItems = preps.concat(pvs);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(allItems, Math.min(5, Math.max(0, preps.length - 1)));
    var grid = computePrepGrid(preps.length, pvs.length, mrTienCell);

    var prepText = preps.map(function (p) {
      var k = p.base + ' + ' + p.prep;
      return k + (k === mrTienCell ? ' (Mr. Tien cameo)' : '');
    }).join(' | ');
    var pvText = pvs.map(function (p) {
      var k = p.base + ' + ' + p.prep;
      return k + (k === mrTienCell ? ' (Mr. Tien cameo)' : '');
    }).join(' | ');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + allItems.length + ' cụm (' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Nhật Bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang với: (1) ĐƯỜNG KẺ DỌC THẲNG TẮP 100% (nếu tầng trên/dưới lẻ như 9 cụm thì mở rộng ô nổi bật thành RỘNG 2 CỘT để 0 bị lệch cột!), (2) NÉT MANGA G-PEN 1-BIT NHỊ PHÂN 30% ĐEN ĐẶC / 70% GIẤY TRẮNG TINH — CẤM TUYỆT ĐỐI NỀN PHONG CẢNH XÁM (thác nước/núi/rừng/biển xám), (3) CHỮ GỐC + VIÊN THUỐC ĐEN GÓC TRÊN-TRÁI PHÓNG TO CHIẾM 35% CHIỀU CAO Ô + HÌNH CHỮ L CHẠM 4 MÉP, (4) CẤM CHỮ SFX TỰ BỊA (SNIP/COUGH/STOP), và Mr. Tiến siêu mũm mĩm áo trắng tinh nơ chấm bi mắt cười cong đóng kín ^ ^ ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D Japanese manga educational poster for PREPOSITIONS & PHRASAL VERBS filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (EXCLUSIVELY #000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY SCENIC BACKGROUNDS!):',
      '- Mature expressive Japanese Shonen/Shojo manga G-pen linework (sharp eyes with white catchlights, glossy solid-black hair with sharp triangular white shine cuts, dynamic 3/4 poses, bold 3pt outer contours, sparse 1pt inner lines — NEVER childish cartoons!).',
      '- HIGH-CONTRAST 30/70 ISOLATED FOREGROUND RULE: Isolate EVERY bold foreground manga subject + bold solid jet-black directional arrow directly on 100% PURE EMPTY BLINDING WHITE (#FFFFFF) PAPER! STRICTLY FORBIDDEN full-frame scenic backgrounds, gray waterfalls, gray mountains, gray forests, gray oceans, gray skies, gray clothes, halftone dots, or pencil washes!',
      '',
      'ULTRA-THIN 2.2% HORIZONTAL BARS + 100% ALIGNED VERTICAL GRID BORDERS (ZERO JAGGED MISALIGNED ROWS!):',
      '- TOP ULTRA-THIN BAR (2.2% height ONLY, flush with Column 1 left edge and rightmost column edge, 1.5mm gap to Row 1 — NO extra title above!): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst!).',
      '- TOP ZONE (47.5% height): ' + grid.gridTop + '.',
      '- MIDDLE ULTRA-SLIM BAR (2.2% height ONLY, 1.5mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- BOTTOM ZONE (47.5% height): ' + grid.gridBottom + '.',
      '',
      'GIANT TOP-LEFT CORNER-PACKED TEXT (34-38% CELL HEIGHT!) + L-SHAPED FOREGROUND ARTWORK (ALL ' + allItems.length + '/' + allItems.length + ' CELLS):',
      '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
      '- TUCK ALL TEXT TIGHTLY INTO THE TOP-LEFT CORNER OF EVERY CELL (1mm corner padding, left-aligned, occupying a BOLD 34-38% of cell height and 48-55% of cell width — NEVER tiny shrunk pills!):',
      '  * Line 1: Base word(s) in MASSIVE, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS.',
      '  * Line 2 (snugly 1mm directly underneath): A TIGHT-FIT SNUG SOLID JET-BLACK (#000000) ROUNDED PILL tightly hugging COLOSSAL EXTRA-TALL PURE-WHITE (#FFFFFF) CONDENSED UPPERCASE PREPOSITION/PARTICLE letters (IDENTICAL GIANT HEIGHT to Line 1, minimal 2px black padding!). Wrap with a 3pt pure-white knockout halo wherever art approaches.',
      '- L-SHAPED ISOLATED FOREGROUND MANGA ART: Expand EVERY clean isolated subject into the right 55% (touching top-right border!) and bottom 65% (touching bottom borders) on 100% PURE WHITE PAPER! Use unmistakable 1-second visual props + bold solid-black directional arrows (NEVER generic smiling anime faces that look identical across BE AMAZED AT and BE EXCITED TO!). STRICTLY ZERO invented comic SFX words (NO SNIP, NO COUGH, NO STOP, NO CLICK!).',
      '- Include Mr. Tien ONLY in \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses with STRICTLY CLOSED HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' joyful closed arcs — ZERO open eyeballs, ZERO dot pupils!!), wide beaming smile, PURE-WHITE collared shirt (ZERO gray vest!), solid jet-black polka-dot bowtie!',
      '',
      'EXACT ' + allItems.length + ' CELLS CONTENT (ALIGNED GRID + GIANT TOP-LEFT PILLS + ISOLATED 30/70 MANGA ART ON PURE WHITE PAPER):',
      '[Điền đủ ' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs theo [APP_DATA_BLOCK] bằng tiếng Anh sắc gọn: 100% đối tượng nổi trên nền giấy trắng tinh KHÔNG phong cảnh xám, nhấn 30% mảng đen đặc + mũi tên đen đặc 1 giây hiểu nghĩa, CẤM chữ SFX tự bịa, MR. TIEN trên \'' + mrTienCell + '\' mặc áo trắng tinh + nơ đen chấm bi + mắt cười đóng kín \'^ ^\']',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, 100% aligned vertical grid lines (using 1 double-wide featured cell if a zone count is odd!), GIANT 34-38%-height top-left base words + snug giant black pills hugging massive white prepositions (NO literal brackets), minimal prop labels ONLY (OFF, E, F, CO2). Hex codes are color values only, never print them. ZERO gray scenic backgrounds, ZERO gray washes, ZERO invented SFX words, ZERO open dot-eyes on Mr. Tien.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lưới Thẳng Cột 100%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], dùng ô rộng 2 cột cho tầng lẻ để không bị lệch đường kẻ dọc giữa Hàng 1 và Hàng 2?',
      '2. [Cổng 2 - Khớp Đủ ' + allItems.length + '/' + allItems.length + ' Cụm]: Đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV khớp [APP_DATA_BLOCK], 0 dấu *, 0 ngoặc vuông?',
      '3. [Cổng 3 - Diệt 100% Nền Phong Cảnh Xám Mờ]: 100% ô vẽ nhân vật/đạo cụ nổi trên giấy trắng tinh 70% + mảng đen đặc 30% (0 thác nước xám, 0 núi xám, 0 rừng xám, 0 áo xám)?',
      '4. [Cổng 4 - Chữ & Viên Thuốc Góc Trên-Trái Siêu Lớn 34-38% Cao]: Chữ gốc và chữ trắng trong viên thuốc đen cao to bằng nhau, không bị bé tí?',
      '5. [Cổng 5 - Cấm Chữ SFX Tự Bịa]: Không có SNIP, COUGH, STOP, CLICK?',
      '6. [Cổng 6 - Mr. Tiến Áo Trắng Tinh + Mắt Cười Đóng Kín ^ ^]: Duy nhất ô ' + mrTienCell + ', má mochi siêu phính, mắt cười cong đóng kín ^ ^ (0 tròng mắt mở, 0 chấm đen), áo trắng tinh + nơ chấm bi đen?',
      '7. [Cổng 7 - Ẩn Dụ 1 Giây Khác Biệt Rõ Rệt]: Không vẽ mặt anime cười giống nhau giữa các cụm cảm xúc; mỗi cụm có đạo cụ/mũi tên đen đậm chứng minh nghĩa ngay trong 1 giây?',
      '8. [Cổng 8 - Cận Cảnh Đậm Nét]: Không vẽ người toàn thân nhỏ đứng xa?',
      '9. [Cổng 9 - Độ Dài Ngọt 620-800 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '10. [Cổng 10 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '11. [Cổng 11 - Tương Phản In Photo]: Tỷ lệ 30% đen đặc / 70% trắng sạch, sẵn sàng in photocopy A4?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Top (' + preps.length + ' — ' + grid.gridTop + ') — ' + sec1 + ': ' + prepText,
      '- Bottom (' + pvs.length + ' — ' + grid.gridBottom + ') — ' + sec2 + ': ' + pvText
    ].join('\n');

    return {
      ready: allItems.length > 0,
      count: allItems.length,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 4: STORY COMIC 12 PANELS (V9.2 — CHRONOLOGICAL STORY SYNC!)
  // ==========================================================================
  function buildStoryMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitName = cfg.unitName || 'UNIT: STORY COMIC';
    var setting = cfg.storySetting || 'Bám sát 100% bối cảnh, thời đại và nhân vật trong Truyện 4 Hồi (10A) bên dưới.';
    var castBible = cfg.castBible || 'Giữ nguyên 100% tạo hình nhân vật chính và phản diện của Truyện 10A theo nét Manga Shonen/Seinen Nhật Bản trưởng thành (tóc đen đặc bóng, trang phục thuần trắng/đen đặc 1-bit phù hợp đúng thời đại truyện!).';
    var storyText = String(cfg.storyText || '').trim();

    // V9.2 CORE FIX: Sort keywords in EXACT CHRONOLOGICAL ORDER of appearance in Story 10A!
    var synced = extractKeywordsInStoryOrder(storyText, cfg.keywords || []);
    var keywords = synced.ordered;

    var panelBuckets = [];
    for (var p = 0; p < 12; p++) panelBuckets.push([]);
    for (var i = 0; i < keywords.length; i++) {
      var pIdx = Math.min(11, Math.floor((i * 12) / Math.max(1, keywords.length)));
      panelBuckets[pIdx].push(keywords[i]);
    }
    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var tag = idx === 3
        ? ' (Act 2 - MR. TIEN CAMEO #1: spiky hair + headband, CLOSED ^ ^ eyes, 35% BAIGIAIDENROI.COM plate)'
        : (idx === 9
          ? ' (Act 4 - MR. TIEN CAMEO #2: huge fluffy curly hair, CLOSED ^ ^ eyes, 35% BAIGIAIDENROI.COM plate)'
          : (idx === 10
            ? ' (Act 4 - MR. TIEN CAMEO #3 CLIMAX VS VILLAIN: towering Wuxia topknot bun, CLOSED ^ ^ eyes, 35% BAIGIAIDENROI.COM plate, villain tumbling)'
            : (' (Act ' + actNum + ')')));
      return '  * P' + (idx + 1) + tag + ': ' + b.join(' | ');
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.'
      : (synced.matchedCount < Math.floor(synced.totalCount * 0.6)
        ? ('Đã tự xếp theo mạch Truyện 10A (' + synced.matchedCount + '/' + synced.totalCount + ' từ khớp trực tiếp).')
        : null);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa (ĐÃ TỰ XẾP ĐÚNG THỨ TỰ THỜI GIAN CỦA TRUYỆN 10A!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Weekly Shonen/Seinen Manga Director) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA (đã đồng bộ thứ tự Hồi 1=P1-3, Hồi 2=P4-6, Hồi 3=P7-9, Hồi 4=P10-12) trong [APP_DATA_BLOCK] thành 12 khung manga 3:2 ngang với 5 KHÓA SẮT V9.2: (1) NHỊ PHÂN 2 MÀU 1-BIT (30% MẢNG ĐEN ĐẶC / 70% TRẮNG TINH — DIỆT SẠCH MẢNG XÁM MỜ & ĐẨY HẬU CẢNH XUỐNG ĐÁY 15% ĐỂ 82% PHÍA TRÊN TRẮNG TINH!), (2) ĐỒNG BỘ 100% THỜI ĐẠI TRUYỆN (nếu truyện cổ trang/thần thoại thì CẤM tự nhét đồ lặn hiện đại hay phòng triển lãm hiện đại — chỉ 3 đạo cụ hài của Mr. Tiến mới được phép phi logic!), (3) BẮT BUỘC CÓ SFX VIỀN TRẮNG IN ĐẬM Ở MỌI KHUNG & NHÂN VẬT CẬN CẢNH LỚN 65-75% KHUNG, (4) KHÓA CHẾT MẮT CƯỜI ĐÓNG KÍN ^ ^ (0 TRÒNG MẮT MỞ, 0 CHẤM ĐEN!) TRÊN CẢ 3 KHUNG MR. TIẾN (P4, P10, P11) + 3 KIỂU TÓC KHÁC HẲN + 3 BIỂN PHẲNG NGANG 35% BAIGIAIDENROI.COM + PHẢN DIỆN NGÃ LỘN NHÀO Ở P11, (5) THOẠI TIẾNG ANH 100% TỰ NHIÊN KHỚP CẢNH VẼ TRONG KHUNG (KW TO DÀY VƯỢT TRỘI TỪ THƯỜNG). Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (700-880 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black panel borders — ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR JAPANESE SHONEN/SEINEN MANGA G-PEN ART (EXCLUSIVELY #000000 SOLID JET-BLACK INK + #FFFFFF PURE WHITE PAPER — ZERO GRAY WASHES!):',
      '- Art quality: Published Japanese Shonen/Seinen manga mastery — handsome sharp teenage/adult anime jawlines, intense expressive anime eyes with crisp white catchlights, glossy solid-black hair with sharp triangular white shine cuts, dynamic anime foreshortening and tapered G-pen strokes! STRICTLY FORBIDDEN childish western cartoons!',
      '- STRICT 2-COLOR BINARY 30/70 RULE: Exclusively solid jet-black (#000000) fills (30%) and pure untouched blinding white (#FFFFFF) paper (70%)! STRICTLY ZERO gray tones, ZERO gray skies, ZERO gray ruins/mountains/water/ground/walls/skin/clothes, ZERO halftone dots, ZERO crosshatching!',
      '- 100% STORY-ERA CONSISTENCY: Keep ALL costumes, props, and minimal bottom-15% cues strictly faithful to the era/world of Story 10A (NEVER inject random modern scuba gear, modern art galleries, or out-of-context props into ancient/mythological stories — ONLY Mr. Tien\'s 3 comedy props may clash anachronistically!).',
      '- 3-Tier Ink Weights: ULTRA-BOLD 3.8pt solid-black foreground character & prop contours; crisp tapered 1.2pt inner facial/cloth lines; ultra-thin 0.5pt minimal pure-white-interior lineart STRICTLY confined to the BOTTOM 15% strip!',
      '',
      'MANDATORY 82% PURE BLANK WHITE UPPER SKY + LARGE 65-75% FOREGROUND CLOSE-UPS + BOLD SFX (ALL 12/12 PANELS!):',
      '- Every single panel (12/12) MUST keep the ENTIRE UPPER 82% 100% PURE BLANK WHITE PAPER (#FFFFFF) — NO tall mountains, NO tall ruins, NO museum walls, NO gray clouds climbing behind characters! Confine ONLY 1 thin 0.5pt horizon line and 1-2 minimalist unshaded cues to the BOTTOM 15% strip!',
      '- Characters are HUGE and commanding across P1-P11 (occupying 65-75% of panel height — full clear expressive manga faces cleanly in the middle band; ZERO headless arm-only shots, ZERO tiny distant full-body figures in P9-P11!). ONLY Panel 12 uses a heroic back-view victory finale.',
      '- MANDATORY BOLD MANGA SFX IN ALL 12 PANELS: Include ONE punchy, dynamic, hand-lettered white-outlined solid-black manga SFX (e.g., WHOOSH!, CRACK!, SPLASH!, BOOM!, ZAP!, TA-DA!, SHING!) in EVERY panel for explosive Shonen energy!',
      '',
      'HARD-WIRED 3-CORNER ASYMMETRIC SPEECH BUBBLES + ULTRA-BOLD OVERSIZED KEYWORDS (100% NATURAL GRAMMATICAL ENGLISH):',
      '- STRICTLY FORBIDDEN to line up 3 bubbles across the top! Place ONLY 2 staggered bubbles at TOP-LEFT & TOP-RIGHT AND anchor the 3rd bubble cleanly inside the BOTTOM-LEFT or BOTTOM-RIGHT corner BELOW characters (never covering faces or Mr. Tien\'s brand plates!).',
      '- Pack every crisp white oval tightly (88% filled!) with 100% natural, grammatical, scene-matched 2-5 word English dialogue (ZERO nonsense lines like \'You POSSESS TALENT, fire!\' or \'Murals FEATURE WONDER!\') where EVERY TARGET KEYWORD is VISIBLY 1.4x BIGGER AND EXTRA-HEAVY SOLID-BLACK ALL-CAPS compared to smaller thin non-keyword words!',
      '',
      'CAST & ULTRA-CHUBBY ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + LOCKED CLOSED \'^ ^\' EYES IN ALL 3/3 PANELS (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — INTERACTING LIVE WITH STORY LEADS IN 3 DIFFERENT ANGLES!): Youthful ~30-year-old VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') Vietnamese teacher with extra-wide squishy mochi cheeks, adorable soft round double chin, plump round torso, thick round black-rimmed glasses, AND MANDATORY CLOSED HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' joyful closed upward arcs in EVERY SINGLE ONE of P4, P10, AND P11 — STRICTLY FORBIDDEN open round eyeballs or creepy dot pupils in P10 or P11!!).',
      '- MANDATORY LARGE HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD (WIDTH >= 35% OF PANEL) IN ALL 3/3 MR. TIEN PANELS:',
      '  * P4: Spiky anime hair + crisp striped headband + CLOSED \'^ ^\' happy curved arc eyes behind thick round glasses (ZERO open eyeballs!) + polka-dot outfit + giant illogical prop 1 beside shocked lead + LARGE 35%-width flat horizontal \'BAIGIAIDENROI.COM\' signboard!',
      '  * P10: Huge fluffy wavy curly anime hair + CLOSED \'^ ^\' happy curved arc eyes behind thick round glasses (ZERO open eyeballs, ZERO dot pupils!) + checkerboard outfit + riding/wielding giant illogical prop 2 beside lead (directly matching P10\'s scene action!) + LARGE 35%-width flat horizontal \'BAIGIAIDENROI.COM\' front plate!',
      '  * P11 (CLIMAX VS. VILLAIN!): Towering dramatic Wuxia topknot bun with long flowing ribbon + CLOSED \'^ ^\' happy curved arc eyes behind thick round glasses (ZERO open eyeballs, ZERO dot pupils!) + bold black-and-white striped jacket + blasting giant megaphone (with LARGE 35%-width flat horizontal \'BAIGIAIDENROI.COM\' bracket plate!) alongside lead while the villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT!',
      '',
      'EXACT 12-PANEL CINEMATIC SHONEN MANGA SCRIPT (CHRONOLOGICALLY SYNCED 1:1 TO STORY 10A — ALL ' + keywords.length + ' KEYWORDS):',
      '[Điền ngắn gọn P1 đến P12 bám sát 1:1 diễn biến 4 Hồi trong [APP_DATA_BLOCK] (Hồi 1=P1-3, Hồi 2=P4-6, Hồi 3=P7-9, Hồi 4=P10-12): mỗi khung ghi rõ góc máy cận cảnh lớn 65-75%, nền đáy 15% mảnh trắng tinh, 82% bầu trời trắng tinh, 1 SFX in đậm viền trắng, 3 bóng thoại 3 góc khớp 100% cảnh vẽ trong khung, tiếng Anh tự nhiên chuẩn ngữ pháp, và NHẮC LẠI rõ mắt cười đóng kín \'^ ^\' (ZERO open eyeballs) ở cả P4, P10 và P11!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. High-craft Japanese Shonen/Seinen manga G-pen art ONLY, strict 2-color binary 30/70 ink (ZERO gray washes!), 82% pure blank white upper sky (ZERO tall gray ruins/mountains/walls!), bold SFX in ALL 12 panels, ALL ' + keywords.length + ' keywords in 1.4x bigger extra-heavy caps matching Story 10A chronologically, LARGE 35%-width horizontal \'BAIGIAIDENROI.COM\' plates in P4/P10/P11, villain tumbling in P11, AND Mr. Tien VERY CHUBBY with STRICTLY CLOSED \'^ ^\' SMILING EYES in ALL THREE panels P4, P10, AND P11 (ZERO creepy open dot-eyes anywhere!).',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Nét Manga Shonen/Seinen]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], lề 0.5% giữ trọn 4 viền đen?',
      '2. [Cổng 2 - Đồng Bộ 1:1 Thứ Tự Thời Gian & Thời Đại Của Truyện 10A]: Hồi 1=P1-3, Hồi 2=P4-6, Hồi 3=P7-9, Hồi 4=P10-12 khớp 100% mạch Truyện 10A; cấm nhét đồ lặn/phòng tranh hiện đại vào truyện cổ trang?',
      '3. [Cổng 3 - Diệt 100% Nền Xám & Giữ 82% Trời Trắng Tinh]: Cả 12/12 khung chỉ để hậu cảnh nét mảnh trắng tinh ở dải đáy 15% (0 tường xám, 0 núi xám cao quá nửa khung, 0 mảng xám)?',
      '4. [Cổng 4 - Khóa Mắt Cười Đóng Kín ^ ^ Trên CẢ 3 KHUNG P4, P10, P11]: Soi riêng từng khung P4, P10, P11 — cả 3 đều ghi rõ CLOSED ^ ^ happy arc eyes (tuyệt đối không để P10 hay P11 bị tròng mắt mở chấm đen ghê!)?',
      '5. [Cổng 5 - 3 Kiểu Tóc Khác Hẳn + 3 Biển Phẳng 35% BAIGIAIDENROI.COM + Cao Trào P11]: P4 tóc dựng băng đô, P10 tóc xoăn xù to, P11 búi củ tỏi kiếm hiệp cao có dải lụa + phản diện ngã lộn nhào góc dưới-phải?',
      '6. [Cổng 6 - Bắt Buộc SFX Đậm Ở Đủ 12/12 Khung & Cận Cảnh Lớn 65-75%]: Mọi khung có SFX viền trắng nổi bật; P1-P11 cận cảnh lớn không bị bé xa?',
      '7. [Cổng 7 - Đủ ' + keywords.length + '/' + keywords.length + ' Từ Khóa & Tiếng Anh Tự Nhiên 100%]: Khớp trọn vẹn [APP_DATA_BLOCK], 0 câu tối nghĩa, 0 lỗi ngữ pháp, 0 dấu *, từ khóa to gấp 1.4 lần từ thường?',
      '8. [Cổng 8 - Khớp 100% Hình <-> Thoại Trong Từng Khung]: Mọi từ khóa nói ra ở khung nào đều có vật thể/hành động nhìn thấy trực tiếp trong khung đó?',
      '9. [Cổng 9 - Bóng 3 Góc Tam Giác & Không Che Mặt/Biển]: 12/12 khung ghi rõ TOP-LEFT + TOP-RIGHT + BOTTOM-RIGHT/LEFT?',
      '10. [Cổng 10 - Độ Dài Ngọt 700-880 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A — Nguồn cốt truyện & thời đại gốc):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- ' + keywords.length + ' Keywords Chronologically Synced to 12 Panels (Act 1=P1-3, Act 2=P4-6, Act 3=P7-9, Act 4=P10-12):',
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
      '1. Tẩy sạch toàn bộ lớp tô xám mờ (gray wash) và nền phong cảnh xám phía sau — đưa về chuẩn 1-bit nhị phân 2 màu (30% mảng đen đặc #000000 + 70% giấy trắng tinh #FFFFFF).',
      '2. Rà soát chính tả 100% từ tiếng Anh và kiểm tra chữ BAIGIAIDENROI.COM (trên thanh tiêu đề hoặc trên cả 3 biển phẳng P4, P10, P11 của Story) phải to đậm đọc rõ từng ký tự.',
      '3. Xóa sạch chữ thừa tự bịa trong tranh (như SNIP, COUGH, STOP, RESTRICTED NO ENTRY) và đảm bảo không ô Vocab nào bị đảo nền đen chữ trắng.',
      '4. Kiểm tra kỹ mắt Thầy Tiến ở TẤT CẢ các khung xuất hiện (đặc biệt P10, P11 của Story và ô cameo của Vocab/WF/Prep): BẮT BUỘC sửa mọi tròng mắt mở hoặc chấm đen ghê thành mắt cười cong đóng kín ^ ^ ấm áp sau kính tròn + má mochi siêu phính + áo sơ mi trắng tinh nơ chấm bi đen.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }

  global.ELT_V91_ENGINE = {
    version: '9.2.0',
    sanitizeVocabList: sanitizeVocabList,
    sanitizeWordFormList: sanitizeWordFormList,
    sanitizePrepList: sanitizePrepList,
    splitPrepPhrase: splitPrepPhrase,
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
