/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.3 MAX-SCALE SUPER META-PROMPT ENGINE
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * V9.3 MAX-SCALE Upgrades ("CHU + HINH PHAI TO NHAT HET CO"):
 *  1. WORD FORM: Hybrid Dual-Geometry — 1-2 derivative cells use GIANT 100%-root-height
 *     text + L-SHAPED MAX ARTWORK filling both right AND lower-left (0% dead white void!);
 *     3-5 derivative cells stretch full top-to-bottom + full-bleed right macro icon;
 *     bans all stray icon text (MONEY, DONATE, LEFT?, RIGHT?, APPROVED).
 *  2. PREP & PHRASAL VERBS: Giant 38-45%-height top-left text + black pill block;
 *     bans tiny full-body figures -> extreme waist-up/shoulders-up/macro close-ups filling
 *     90-95% of the L-zone; keeps double-wide featured cell for odd counts; bans 'HELP'/'SNIP'.
 *  3. VOCABULARY: Colossal edge-to-edge 2-line keywords stretching 92-98% cell width &
 *     30-34% cell height + full-bleed macro foreground subjects touching left/right/bottom
 *     borders on pure 30/70 binary white paper (bans distant landscapes & gray skies).
 *  4. STORY COMIC 12 PANELS: Massive wide speech bubbles with ultra-short 2-4 word lines
 *     & 1.7x GIGANTIC keywords; compact punchy SFX (never shrinking bubbles!); huge 72-80%
 *     panel-height characters; 100% POSITIVE-GEOMETRY closed '^ ^' smile-arcs for Mr. Tien
 *     across P4, P10, P11 (zero negative eye-token leaks!); chest-level 38%-width
 *     BAIGIAIDENROI.COM plates (never colliding with top bubbles!) + tall Wuxia bun in P11!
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
  var NEGATIVE_CAMEO_REGEX = /(HESITAT|DESTROY|DANGER|HARM|POLLUT|SUFFER|ERUPT|DAMAG|WASTE|RISK|DESERT|RESTRICT|CRISIS|KILL|DIE|LOSS|FEAR|WORR|CONCERNED)/i;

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
      totalColsDesc: '4 equal-height rows (' + n + ' cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.3 tự căn lưới 5x4 không lệch cột).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.3 tự căn lưới 4x4).') : null };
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
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.3 tự mở rộng 1 ô thành rộng 2 cột để đường kẻ dọc thẳng tắp 100%.')
        : null
    };
  }

  // ==========================================================================
  // BUILDER 1: VOCABULARY (V9.3 MAX-SCALE — 92-98% WIDTH TEXT + FULL-BLEED ART)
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
      grid.gridBottom = describeAlignedZoneGrid(z3.length, 2, mrTienCell).spec;
    }

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + items.length + ' từ vựng (đã chia chuẩn 3 Theme) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang theo TIÊU CHUẨN TỐI ĐA V9.3 ("CHỮ + HÌNH PHẢI TO NHẤT HẾT CỠ"): (1) CHỮ TỪ KHÓA 2 DÒNG PHÓNG KHỔNG LỒ TRÀN 92-98% BỀ NGANG Ô & 30-34% CHIỀU CAO Ô (chỉ chừa 1.5mm mép trái/phải — CẤM thu nhỏ từ ngắn như SAND DUNE, BLUE CORAL, YEAR ROUND!), (2) HÌNH CẬN CẢNH MACRO CỰC ĐẠI CHIẾM TRỌN 68-70% PHÍA DƯỚI CHẠM SÁT 3 MÉP TRÁI-PHẢI-ĐÁY (CẤM phong cảnh xa nhỏ bé & CẤM người tí hon!), (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH — DIỆT 100% NỀN TRỜI/NƯỚC/NÚI XÁM, và Mr. Tiến mắt cười cong đóng kín ^ ^ ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-830 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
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
      'EXACT 3-THEME ALIGNED ARCHITECTURE (' + grid.totalColsDesc + ') + ULTRA-THIN 2.0% BARS:',
      '- TOP ULTRA-THIN BAR (2.0% height ONLY, flush with grid edges, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- TOP-LEFT ZONE (' + z1.length + ' items): ' + grid.gridTopLeft + '.',
      '- TOP-RIGHT ZONE (' + z2.length + ' items): ' + grid.gridTopRight + '.',
      '- MIDDLE ULTRA-THIN BAR (2.0% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec3 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO frame).',
      '- BOTTOM ZONE (' + z3.length + ' items): ' + grid.gridBottom + '.',
      '- Keep EVERY word STRICTLY inside its assigned Theme zone from [APP_DATA_BLOCK].',
      '',
      'MAX-SCALE EDGE-TO-EDGE COLOSSAL KEYWORDS ACROSS ALL ' + items.length + '/' + items.length + ' CELLS (92-98% CELL WIDTH & 30-34% CELL HEIGHT!):',
      '- ZERO horizontal divider lines, ZERO pill boxes, ZERO cell numbers, ZERO extra sign text inside illustrations!',
      '- ALL ' + items.length + '/' + items.length + ' cell tops MUST keep a PURE WHITE (#FFFFFF) top band with CENTER-ALIGNED, COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON BLOCK SOLID JET-BLACK (#000000) UPPERCASE LETTERING (NEVER invert any cell to white-on-black!).',
      '- MAXIMIZE FONT SIZE TO THE PHYSICAL LIMIT: Every 2-word/3-word phrase stacks tightly on 2 GIANT FAT LINES stretching 92-98% ACROSS THE CELL WIDTH (only 1.5mm left/right breathing margin!) and filling 30-34% OF CELL HEIGHT — scale short phrases (like SAND DUNE, BLUE CORAL, TAKE STEPS, YEAR ROUND) UP HUGE so there is ZERO empty left/right shoulder space! Wrap lettering with a crisp 3pt pure-white knockout halo.',
      '',
      'FULL-BLEED MACRO FOREGROUND ARTWORK (68-70% CELL HEIGHT — ZERO TINY DISTANT SCENES!):',
      '- Immediately below the giant 2-line keyword, ZOOM 3X CLOSER to fill 100% of the lower 68-70% with ONE colossal foreground manga macro object/animal/hands OR tight shoulders-up portrait BLEEDING DIRECTLY INTO THE LEFT, RIGHT, AND BOTTOM CELL BORDERS (ZERO tiny distant hikers, ZERO wide-angle miniature scenery, ZERO museum crowds, ZERO speech bubbles!).',
      '- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the entire lower 70% of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses with JOYFUL TIGHTLY-SHUT CURVED BLACK SMILE-ARCS (\'^ ^\' cheerful closed happy rainbows behind lenses!), wide beaming smile, PURE-WHITE collared shirt, solid jet-black polka-dot bowtie!',
      '',
      'EXACT ' + items.length + ' CELLS CONTENT (3 TRUE THEMES — MAX-SCALE 95%-WIDTH TEXT + FULL-BLEED 30/70 MACRO ART):',
      '[Điền gọn ' + items.length + ' ô ĐÚNG 100% theo 3 Theme của [APP_DATA_BLOCK] bằng tiếng Anh (6-10 từ/ô): ghi rõ ngắt 2 dòng phóng cực đại tràn 92-98% ngang ô; đối tượng cận cảnh macro khổng lồ chạm 3 mép trái-phải-đáy trên giấy trắng tinh 100% + 30% mảng đen đặc (0 phong cảnh xa xám); KHÔNG biển chữ thừa; MR. TIEN trên \'' + mrTienCell + '\' có mắt cười cong đóng kín \'^ ^\' hạnh phúc + áo sơ mi trắng tinh]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.0% bars, 100% aligned grid columns (using double-wide featured cell if any zone count is odd!), ALL ' + items.length + ' cells edge-to-edge 92-98% width x 30-34% height colossal black 2-line keywords on pure white top (NEVER invert any cell!), full-bleed macro 30/70 foreground art touching left/right/bottom borders, 100% exact English spelling. Hex codes are color values only, never print them. ZERO gray pixels, ZERO distant scenic backgrounds, ZERO extra sign text.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lưới Thẳng Cột]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], viền đen 4 cạnh nguyên vẹn, dùng ô rộng 2 cột nếu nhóm lẻ?',
      '2. [Cổng 2 - Đúng 100% 3 Theme & Đủ ' + items.length + '/' + items.length + ' Từ]: Đúng thứ tự 3 Theme từ [APP_DATA_BLOCK], 0 sai chính tả, 0 dấu *?',
      '3. [Cổng 3 - CHỮ TO HẾT CỠ (92-98% NGANG × 30-34% CAO)]: Mọi từ khóa kể cả cụm ngắn đều phóng tràn sát mép trái/phải, không bị co bé giữa ô, không đảo nền đen?',
      '4. [Cổng 4 - HÌNH MACRO FULL-BLEED CHẠM 3 MÉP]: Mọi ô zoom cận cảnh cực đại 1 chủ thể lớn chạm mép trái-phải-đáy (0 phong cảnh xa nhỏ bé, 0 người tí hon)?',
      '5. [Cổng 5 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: Mọi bầu trời/nước/núi giữ thuần trắng #FFFFFF với 30% mảng đen đặc #000000?',
      '6. [Cổng 6 - Cấm Biển Chữ Thừa Trong Tranh]: Không có chữ biển báo thừa trong tranh?',
      '7. [Cổng 7 - Mr. Tiến Mắt Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', má mochi siêu phính, mắt cười cong đóng kín ^ ^ hạnh phúc, áo trắng tinh + nơ chấm bi đen?',
      '8. [Cổng 8 - Ẩn Dụ 1 Giây Bật Nghĩa]: Mỗi ô nhìn 1 giây hiểu ngay nghĩa cụm từ?',
      '9. [Cổng 9 - Thanh Tiêu Đề 2.0% Đồng Trục]: Căn thẳng mép cột 1 và cột cuối?',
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
  // BUILDER 2: WORD FORM (V9.3 MAX-SCALE — HYBRID L-SHAPE FOR 1-2 DERIVS!)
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
        ? ' [TYPE-A COMPACT: GIANT 100%-ROOT-SIZE TEXT + HUGE L-SHAPED ART FILLING RIGHT & LOWER-LEFT!]'
        : ' [TYPE-B DENSE: FULL-HEIGHT 84%-ROOT-SIZE TEXT STACK + FULL-BLEED RIGHT MACRO ART!]';
      if (dLen <= 2) compactCount++;
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + geoTag + (families[i].root === mrTienCell ? ' (ONLY human cameo: Mr. Tien)' : ''));
    }

    var warnParts = [];
    if (grid.warning) warnParts.push(grid.warning);
    if (totalAvailable > 20) warnParts.push('Bước 4 có ' + totalAvailable + ' gốc -> đang chọn 20 gốc đầu tiên để chữ & hình to tối đa trên lưới 5x4.');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh, trong đó có ' + compactCount + ' ô 1-2 từ cần giãn L-Shape!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Tài liệu Luyện Thi Word Form (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') theo TIÊU CHUẨN TỐI ĐA V9.3 ("CHỮ + HÌNH PHẢI TO NHẤT HẾT CỠ — 0% KHOẢNG TRẮNG CHẾT!"): (1) ÁP DỤNG HÌNH HỌC KÉP THÔNG MINH: với ' + compactCount + ' ô [TYPE-A] chỉ có 1-2 từ phát sinh, phóng TỪ GỐC + 1-2 TỪ PHÁT SINH TO KHỔNG LỒ BẰNG NHAU Ở GÓC TRÊN-TRÁI (KHÔNG kéo dây dọc trống xuống đáy!) rồi MỞ RỘNG HÌNH MINH HỌA THÀNH CHỮ L CỰC ĐẠI LẤP ĐẦY CẢ BÊN PHẢI LẪN TOÀN BỘ GÓC DƯỚI-TRÁI (chiếm 65-70% ô!); với các ô [TYPE-B] có 3-5 từ, xếp chữ SIÊU TO CAO DÀY tràn từ trên xuống tận 97% đáy trái + hình macro tràn sát 3 mép phải; (2) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH (DIỆT 100% TRANH CHÌ XÁM NHẠT!), (3) CẤM TUYỆT ĐỐI CHỮ PHỤ TRONG BIỂU TƯỢNG (NO MONEY, NO DONATE, NO LEFT?, NO RIGHT?, NO APPROVED!), và duy nhất Mr. Tiến siêu mũm mĩm áo trắng tinh mắt cười cong đóng kín ^ ^ ở ô \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PENCIL SHADING!):',
      '- PUNCHY 30/70 INK SPOTTING: Every single illustration MUST feature thick 3.2pt solid jet-black outer contours AND bold 30% SOLID JET-BLACK (#000000) ink fills/silhouettes/shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- STRICTLY FORBIDDEN washed-out light-gray pencil sketches, gray washes on jars/chests/mountains/cameras/temples/compasses, halftone dots, or soft shading!',
      '- STRICTLY ZERO EXTRA TEXT LABELS INSIDE ANY ICON (NEVER write MONEY, DONATE, LEFT?, RIGHT?, APPROVED, HELP, or any stray words inside artwork!).',
      '',
      'ULTRA-THIN 2.0% TOP HEADER STRIP ONLY (FLUSH WITH GRID EDGES - 1MM GAP TO ROW 1):',
      '- Flush with Column 1 left edge: razor-thin slanted solid-black ribbon with sleek bold ITALIC pure-white text "' + secTitle + '".',
      '- Flush with rightmost column edge: sleek PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO filler subtitles!).',
      '- Directly below (1mm gap) sits ' + grid.formula + ' filling 97% of image height edge-to-edge.',
      '',
      'V9.3 HYBRID DUAL-GEOMETRY MAX-SCALE CELL ARCHITECTURE (MAXIMUM TEXT + MAXIMUM ART — ZERO DEAD WHITE VOIDS!):',
      '- TYPE-A CELLS (1-2 DERIVATIVES — MASSIVE TOP-LEFT TEXT + GIANT L-SHAPED ART FILLING 65-70% OF CELL!):',
      '  * Top-left block (1mm corner padding): GIANT snug solid jet-black (#000000) rounded pill (24% cell height, 2px padding) hugging COLOSSAL pure-white uppercase ROOT WORD, followed IMMEDIATELY below by 1-2 MASSIVE EXTRA-TALL SUPER-FAT IMPACT/ANTON CONDENSED SOLID-BLACK UPPERCASE DERIVATIVES at 95-105% OF THE ROOT PILL HEIGHT (connected by a short stubby 2.5pt bracket that STOPS RIGHT AT THE LAST DERIVATIVE — ZERO empty vertical trunk dangling down!). Wrap text with a crisp 3pt pure-white knockout halo.',
      '  * GIANT L-SHAPED ARTWORK: Expand the bold 30/70 Japanese manga icon DRAMATICALLY into BOTH the ENTIRE right half (touching top-right & right borders!) AND the ENTIRE lower-left space underneath the 1-2 giant derivatives (touching bottom-left & bottom borders — ZERO blank lower-left void!).',
      '- TYPE-B CELLS (3-5 DERIVATIVES — FULL-HEIGHT MAX-SIZE TEXT STACK + FULL-BLEED RIGHT MACRO ART):',
      '  * Left 56%: Giant snug jet-black root pill (20% cell height) + crisp 2.5pt vertical trunk stacking ALL 3-5 derivatives in EXTRA-TALL SUPER-FAT CONDENSED SOLID-BLACK UPPERCASE LETTERS (82-88% of root height) stretching tightly down to 96% of cell height with a clean 2mm white buffer protecting long words from touching artwork! ZERO asterisks *, ZERO cell numbers!',
      '  * Right 44%: Full-bleed high-contrast 30/70 Japanese manga concept icon filling 95% of right zone from top border to bottom border!',
      '- Include a human ONLY in \'' + mrTienCell + '\' for the single unmistakable adorable Mr. Tien cameo: giant shoulders-up Japanese manga close-up of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses with JOYFUL TIGHTLY-SHUT CURVED BLACK SMILE-ARCS (\'^ ^\' cheerful closed happy rainbows behind lenses!), wide beaming smile, PURE-WHITE collared shirt, solid jet-black polka-dot bowtie!',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' — 100% EXACT SPELLING, HYBRID TYPE-A/TYPE-B MAX SCALE):',
      '[Điền đầy đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh gọn sắc (5-9 từ mô tả biểu tượng manga 30/70 đen đặc / trắng tinh, ghi rõ ô TYPE-A mở rộng hình chữ L lấp kín bên phải & đáy trái, ô TYPE-B hình tràn 3 mép phải, CẤM chữ phụ MONEY/DONATE/LEFT/RIGHT/APPROVED, duy nhất \'' + mrTienCell + '\' là Mr. Tiến mắt cười cong đóng kín \'^ ^\')]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.0% top bar. Hex codes are color values only, never print them. Render ALL ' + families.length + ' roots and ALL ' + totalDerivs + ' derivatives with 100% PERFECT SPELLING at MAXIMUM PHYSICAL FONT SIZE (95-105% root height on TYPE-A with giant L-shaped art filling lower-left & right; 82-88% root height full-column on TYPE-B with 2mm right buffer), punchy 30% solid jet-black contrast (ZERO gray pencil washes!), ZERO stray text inside icons (NO MONEY/DONATE/LEFT?/RIGHT?/APPROVED!), ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lề 0.5%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], viền đen 4 cạnh nguyên vẹn, thanh đỉnh 2.0%?',
      '2. [Cổng 2 - Kiểm Đếm Tuyệt Đối]: Đủ ' + families.length + '/' + families.length + ' gốc và đủ ' + totalDerivs + '/' + totalDerivs + ' từ phát sinh trong [APP_DATA_BLOCK]?',
      '3. [Cổng 3 - Soi Chính Tả Từng Chữ Cái]: 0 lỗi chính tả trên toàn bộ từ dài, 0 dấu *?',
      '4. [Cổng 4 - HÌNH HỌC KÉP CHỮ TO HẾT CỠ + HÌNH TO HẾT CỠ]: Toàn bộ ' + compactCount + ' ô TYPE-A (1-2 từ) đều phóng chữ to 95-105% cỡ gốc + mở rộng hình chữ L lấp kín đáy trái & phải (0 khoảng trắng chết!)?',
      '5. [Cổng 5 - Ô TYPE-B (3-5 Từ) Kín Đáy + Khe Đệm 2mm]: Xếp kín từ 20% đến 96% chiều cao ô, không từ dài nào chạm hình phải?',
      '6. [Cổng 6 - Diệt 100% Chữ Phụ Trong Biểu Tượng]: Không có MONEY, DONATE, LEFT?, RIGHT?, APPROVED lọt vào hình?',
      '7. [Cổng 7 - Diệt 100% Tranh Chì Xám Nhạt — Đạt 30/70 Đen Đặc]: Mọi biểu tượng có mảng đen đặc 30% sắc cạnh trên giấy trắng tinh 70%?',
      '8. [Cổng 8 - Mr. Tiến Mắt Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', má mochi siêu phính, mắt cười cong đóng kín ^ ^ hạnh phúc, áo sơ mi trắng tinh + nơ chấm bi đen?',
      '9. [Cổng 9 - Diệt Nhân Vật Vô Nghĩa]: 19 ô còn lại 100% là biểu tượng/vật thể/bàn tay sát nghĩa 1 giây?',
      '10. [Cổng 10 - Độ Dài Ngọt 620-800 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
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
  // BUILDER 3: PREPOSITIONS & PHRASAL VERBS (V9.3 MAX-SCALE — 42% PILLS + MACRO CROP)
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
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo TIÊU CHUẨN TỐI ĐA V9.3 ("CHỮ + HÌNH PHẢI TO NHẤT HẾT CỠ"): (1) KHỐI CHỮ GÓC TRÊN-TRÁI + VIÊN THUỐC ĐEN PHÓNG KHỔNG LỒ CHIẾM 38-45% CHIỀU CAO Ô & 52-62% BỀ NGANG Ô (CẤM viên thuốc bé xíu!), (2) HÌNH CẬN CẢNH MACRO CHỮ L TRÀN KỊCH 90-95% KHÔNG GIAN CÒN LẠI (chạm mép trên-phải, phải, đáy & đáy-trái — CẤM TUYỆT ĐỐI vẽ người toàn thân nhỏ đứng xa ở BE READY TO / LEAVE FOR / HIKE DOWN / ASK FOR!), (3) ĐƯỜNG KẺ DỌC THẲNG TẮP 100% (ô rộng 2 cột nếu tầng lẻ), (4) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH (0 nền phong cảnh xám, 0 chữ phụ HELP/STOP/SNIP/COUGH!), và Mr. Tiến mắt cười cong đóng kín ^ ^ ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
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
      'ULTRA-THIN 2.0% HORIZONTAL BARS + 100% ALIGNED VERTICAL GRID BORDERS (ZERO JAGGED MISALIGNED ROWS!):',
      '- TOP ULTRA-THIN BAR (2.0% height ONLY, flush with Column 1 left edge and rightmost column edge, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst!).',
      '- TOP ZONE (48% height): ' + grid.gridTop + '.',
      '- MIDDLE ULTRA-SLIM BAR (2.0% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- BOTTOM ZONE (48% height): ' + grid.gridBottom + '.',
      '',
      'COLOSSAL 38-45%-HEIGHT TOP-LEFT CORNER TEXT + EXTREME MACRO L-SHAPED ART FILLING 92-95% OF EVERY CELL:',
      '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
      '- MAXIMIZE CORNER TEXT SIZE TO THE PHYSICAL LIMIT (1mm top-left padding, occupying a MASSIVE 38-45% OF CELL HEIGHT and 52-62% OF CELL WIDTH — NEVER tiny stubby pills!):',
      '  * Line 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS.',
      '  * Line 2 (snugly 1mm directly underneath): A BIG TIGHT-FIT SOLID JET-BLACK (#000000) ROUNDED PILL hugging COLOSSAL EXTRA-TALL PURE-WHITE (#FFFFFF) CONDENSED UPPERCASE PREPOSITION/PARTICLE letters (IDENTICAL GIANT HEIGHT to Line 1, 2px tight black wrap!). Wrap text with a crisp 3pt pure-white knockout halo so giant artwork hugs right up against it with ZERO empty white air gap!',
      '- EXTREME MACRO CLOSE-UP L-SHAPED ART (BAN ALL TINY FULL-BODY FIGURES!): Zoom 3X closer on EVERY cell! Fill 92-95% of the right zone (bleeding into top-right & right borders!) AND bottom zone (bleeding into bottom-left & bottom borders!) with giant hands/props OR tight shoulders-up/waist-up manga close-ups (e.g., giant hiking boot stepping down steep rocky edge for HIKE DOWN, giant hands gripping suitcase handle + airplane nose for LEAVE FOR, giant hands clutching shiny jet-black trophy for GO FOR, huge dynamic anime face/hands for BE READY TO / ASK FOR — NEVER tiny distant full-body figures!).',
      '- STRICTLY ZERO STRAY TEXT BOXES OR INVENTED SFX WORDS INSIDE ANY CELL (NO HELP, NO STOP, NO SNIP, NO COUGH, NO CLICK, NO OK!).',
      '- Include Mr. Tien ONLY in \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the right & bottom L-zone of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses with JOYFUL TIGHTLY-SHUT CURVED BLACK SMILE-ARCS (\'^ ^\' cheerful closed happy rainbows behind lenses!), wide beaming smile, PURE-WHITE collared shirt, solid jet-black polka-dot bowtie!',
      '',
      'EXACT ' + allItems.length + ' CELLS CONTENT (ALIGNED GRID + COLOSSAL 42%-HEIGHT TEXT + EXTREME MACRO 30/70 L-SHAPED ART):',
      '[Điền đủ ' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs theo [APP_DATA_BLOCK] bằng tiếng Anh sắc gọn: 100% phóng cực đại cận cảnh macro chạm mép trên-phải & đáy trên giấy trắng tinh 30/70 đen đặc (CẤM người toàn thân nhỏ, CẤM hộp chữ HELP/SNIP/COUGH/STOP!), MR. TIEN trên \'' + mrTienCell + '\' có mắt cười cong đóng kín \'^ ^\' hạnh phúc + áo sơ mi trắng tinh]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.0% bars, 100% aligned vertical grid lines (using 1 double-wide featured cell if a zone count is odd!), COLOSSAL 38-45%-height top-left base words + giant jet-black pills hugging massive white prepositions (NO literal brackets), extreme macro close-up art touching borders (ZERO tiny full-body figures!), minimal prop labels ONLY (OFF, E, F, CO2). Hex codes are color values only, never print them. ZERO gray washes, ZERO stray words (NO HELP/SNIP/COUGH), ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lưới Thẳng Cột 100%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], dùng ô rộng 2 cột cho tầng lẻ để không bị lệch đường kẻ dọc?',
      '2. [Cổng 2 - Khớp Đủ ' + allItems.length + '/' + allItems.length + ' Cụm]: Đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV khớp [APP_DATA_BLOCK], 0 dấu *, 0 ngoặc vuông?',
      '3. [Cổng 3 - CHỮ + VIÊN THUỐC TO HẾT CỠ (38-45% CAO × 52-62% NGANG)]: Chữ gốc và viên thuốc đen góc trên-trái to đậm vượt trội, không bị co bé?',
      '4. [Cổng 4 - HÌNH CẬN CẢNH MACRO CHỮ L TRÀN 92-95% Ô]: Cấm hoàn toàn người toàn thân nhỏ đứng xa (BE READY TO, LEAVE FOR, HIKE DOWN, ASK FOR đều zoom cận cảnh cực đại chạm 3 mép)?',
      '5. [Cổng 5 - Diệt 100% Chữ Phụ & SFX Tự Bịa]: Không có HELP, SNIP, COUGH, STOP, CLICK lọt vào hình?',
      '6. [Cổng 6 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: Mọi ô đều nổi bật trên nền giấy trắng tinh 70% + mảng đen đặc 30% (0 thác nước xám, 0 áo xám, 0 giấy xám)?',
      '7. [Cổng 7 - Mr. Tiến Áo Trắng Tinh + Mắt Cười Đóng Kín ^ ^]: Duy nhất ô ' + mrTienCell + ', má mochi siêu phính, mắt cười cong đóng kín ^ ^ hạnh phúc, áo trắng tinh + nơ chấm bi đen?',
      '8. [Cổng 8 - Ẩn Dụ 1 Giây Khác Biệt Rõ Rệt]: Không vẽ khuôn mặt giống nhau; mỗi cụm có đạo cụ + mũi tên đen đặc bật nghĩa ngay?',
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
  // BUILDER 4: STORY COMIC 12 PANELS (V9.3 MAX-SCALE — HUGE BUBBLES & 1.7X KW!)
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
    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var tag = idx === 3
        ? ' (Act 2 - MR. TIEN CAMEO #1: spiky hair + headband, joyful shut curved ^ ^ smile-arcs, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate)'
        : (idx === 9
          ? ' (Act 4 - MR. TIEN CAMEO #2: huge fluffy curly hair, joyful shut curved ^ ^ smile-arcs, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate)'
          : (idx === 10
            ? ' (Act 4 - MR. TIEN CAMEO #3 CLIMAX VS VILLAIN: TALL dramatic Wuxia topknot bun with flowing black ribbon, joyful shut curved ^ ^ smile-arcs, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate, villain tumbling)'
            : (' (Act ' + actNum + ')')));
      return '  * P' + (idx + 1) + tag + ': ' + b.join(' | ');
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.'
      : (synced.matchedCount < Math.floor(synced.totalCount * 0.6)
        ? ('Đã tự xếp theo mạch Truyện 10A (' + synced.matchedCount + '/' + synced.totalCount + ' từ khớp trực tiếp).')
        : null);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa (đã xếp đúng 100% thứ tự thời gian Truyện 10A!) đã nạp đủ ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Weekly Shonen/Seinen Manga Director) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA trong [APP_DATA_BLOCK] thành 12 khung manga 3:2 ngang theo TIÊU CHUẨN TỐI ĐA V9.3 ("CHỮ BÓNG THOẠI + HÌNH NHÂN VẬT PHẢI TO NHẤT HẾT CỠ"): (1) BÓNG THOẠI KHỔNG LỒ & THOẠI SIÊU GỌN 2-4 TỪ/BÓNG (từ khóa in HOA SIÊU DÀY TO GẤP 1.7 LẦN từ nối để đọc rõ mồn một từ xa trên giấy A4!), SFX thu gọn vừa sắc nét (10% ngang khung, KHÔNG chiếm chỗ làm teo bóng thoại!), (2) NHÂN VẬT CẬN CẢNH CỰC ĐẠI CHIẾM 72-80% CHIỀU CAO KHUNG (P1-P11 chạm mép đáy, cấm thu nhỏ nhân vật ở P9-P11!), (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH & 82% BẦU TRỜI TRẮNG TINH (diệt sạch nền xám, đá xám, nước xám, áo xám!), (4) MR. TIẾN Ở CẢ 3 KHUNG P4, P10, P11 ĐỀU DÙNG MÔ TẢ DƯƠNG TÍNH MẮT CƯỜI CONG ĐÓNG KÍN \'^ ^\' HẠNH PHÚC + 3 BIỂN PHẲNG NGANG 38% BAIGIAIDENROI.COM ĐẶT NGANG TẦM NGỰC/BỤNG (KHÔNG đặt sát mép trên kẻo bị bóng thoại che!) + P11 BÚI CỦ TỎI KIẾM HIỆP CAO RÕ & PHẢN DIỆN NGÃ LỘN NHÀO. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (700-880 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black panel borders — ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR JAPANESE SHONEN/SEINEN MANGA G-PEN ART (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PIXELS!):',
      '- Art quality: Published Japanese Shonen/Seinen manga mastery — handsome sharp teenage/adult anime jawlines, intense expressive anime eyes with crisp white catchlights, glossy solid-black hair with sharp triangular white shine cuts, dynamic anime foreshortening and tapered G-pen strokes! STRICTLY FORBIDDEN childish western cartoons!',
      '- STRICT 2-COLOR BINARY 30/70 RULE: Exclusively solid jet-black (#000000) fills (30% on hair, dramatic shadows, dark robes) and pure untouched blinding white (#FFFFFF) paper (70%)! STRICTLY ZERO gray tones, ZERO gray rocks/water/clouds/ground/robes/skin, ZERO halftone dots, ZERO crosshatching!',
      '- 100% STORY-ERA CONSISTENCY: Keep ALL costumes and minimal bottom-15% cues strictly faithful to the era/world of Story 10A (ONLY Mr. Tien\'s 3 comedy props may clash anachronistically!).',
      '- 3-Tier Ink Weights: ULTRA-BOLD 3.8pt solid-black foreground character & prop contours; crisp tapered 1.2pt inner facial/cloth lines; ultra-thin 0.5pt minimal pure-white-interior lineart STRICTLY confined to the BOTTOM 15% strip!',
      '',
      'MAX-SCALE CHARACTERS (72-80% PANEL HEIGHT!) + 82% PURE BLANK WHITE UPPER SKY + COMPACT PUNCHY SFX:',
      '- Every single panel (12/12) MUST keep the ENTIRE UPPER 82% 100% PURE BLANK WHITE PAPER (#FFFFFF) — confine ONLY 1 thin 0.5pt horizon line and 1-2 minimalist pure-white cues to the BOTTOM 15% strip!',
      '- COLOSSAL FOREGROUND CHARACTERS: Across P1-P11, zoom dramatically close so main characters occupy a COMMANDING 72-80% OF PANEL HEIGHT touching the bottom border (huge expressive manga faces & upper torsos — ZERO tiny distant full-body figures in P9-P11!). ONLY Panel 12 uses a heroic back-view victory finale.',
      '- COMPACT PUNCHY SFX IN ALL 12 PANELS: Include ONE crisp, compact (8-12% panel width ONLY!) white-outlined solid-black manga SFX (WHOOSH!, CRACK!, BOOM!, ZAP!, SPLASH!, SHING!) tucked neatly into a mid-side gap — NEVER huge oversized SFX banners stealing space from the speech bubbles!',
      '',
      'MASSIVE HIGH-LEGIBILITY 3-CORNER SPEECH BUBBLES + ULTRA-SHORT 2-4 WORD LINES + 1.7X GIANT KEYWORDS:',
      '- Place 2 LARGE WIDE staggered bubbles at TOP-LEFT & TOP-RIGHT AND 1 LARGE WIDE bubble cleanly in the BOTTOM-LEFT or BOTTOM-RIGHT corner BELOW characters (never covering faces or Mr. Tien\'s chest-level brand plates!).',
      '- MAXIMIZE PRINT LEGIBILITY ON A4 PAPER: Keep EVERY speech bubble ULTRA-SHORT (strictly 2-4 punchy grammatical English words per bubble — NEVER long 6-8 word sentences!) packed 92% edge-to-edge inside wide white ovals so lettering prints HUGE! Render EVERY TARGET KEYWORD in COLOSSAL, EXTRA-HEAVY IMPACT/ANTON CONDENSED ALL-CAPS (1.7x BIGGER than tiny light connecting words!) so every keyword jumps off the page from 1 meter away!',
      '',
      'CAST & ULTRA-CHUBBY ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + JOYFUL SHUT \'^ ^\' SMILE-ARCS & CHEST-LEVEL 38% \'BAIGIAIDENROI.COM\' PLATES (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — INTERACTING LIVE WITH STORY LEADS IN 3 DIFFERENT ANGLES!): Youthful ~30-year-old VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') Vietnamese teacher with extra-wide squishy mochi cheeks, adorable soft round double chin, plump round torso, thick round black-rimmed glasses, AND IN ALL THREE PANELS (P4, P10, AND P11) HIS EYES ARE DRAWN STRICTLY AS TWO THICK JOYFUL TIGHTLY-SHUT UPWARD BLACK SMILE-ARCS (\'^ ^\' pure happy closed crescent rainbows behind the glass lenses, beaming with pure warmth!).',
      '- MANDATORY CHEST-LEVEL HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD (WIDTH >= 38% OF PANEL) IN ALL 3/3 MR. TIEN PANELS (NEVER AT TOP EDGE WHERE BUBBLES COLLIDE!):',
      '  * P4: Spiky anime hair + crisp striped headband + joyful tightly-shut curved \'^ ^\' happy smile-arcs behind thick round glasses + polka-dot outfit + holding giant illogical prop 1 with a LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' signboard mounted squarely at CHEST/WAIST LEVEL right in front of his belly (far below top speech bubbles!) beside shocked lead!',
      '  * P10: Huge fluffy wavy curly anime hair + joyful tightly-shut curved \'^ ^\' happy smile-arcs behind thick round glasses + checkerboard outfit + riding/wielding giant illogical prop 2 with a LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front plate squarely at CHEST/HANDLEBAR LEVEL beside lead!',
      '  * P11 (CLIMAX VS. VILLAIN!): TALL, DRAMATIC, HIGH Wuxia topknot bun with long fluttering solid-black ribbon tails + joyful tightly-shut curved \'^ ^\' happy smile-arcs behind thick round glasses + bold black-and-white striped jacket + blasting giant megaphone with a LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front bracket plate cleanly at CHEST LEVEL alongside lead while the villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT!',
      '',
      'EXACT 12-PANEL CINEMATIC SHONEN MANGA SCRIPT (CHRONOLOGICALLY SYNCED 1:1 TO STORY 10A — MAX-SIZE BUBBLES & 75%-HEIGHT CHARACTERS):',
      '[Điền ngắn gọn P1 đến P12 bám sát 1:1 diễn biến 4 Hồi trong [APP_DATA_BLOCK] (Hồi 1=P1-3, Hồi 2=P4-6, Hồi 3=P7-9, Hồi 4=P10-12): mỗi khung ghi rõ góc máy cận cảnh cực đại 72-80% chiều cao khung, nền đáy 15% mảnh trắng tinh, 82% bầu trời trắng tinh, 1 SFX gọn sắc (10% rộng), 3 bóng thoại CỰC LỚN ở 3 góc chỉ 2-4 từ/bóng (KW in hoa dày gấp 1.7 lần!), và NHẮC LẠI rõ \'joyful tightly-shut curved ^ ^ smile-arcs behind round glasses\' + biển BAIGIAIDENROI.COM ngang ngực ở cả P4, P10 và P11!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. High-craft Japanese Shonen/Seinen manga G-pen art ONLY, strict 2-color binary 30/70 ink (ZERO gray pixels!), 82% pure blank white upper sky, HUGE 72-80% panel-height characters, compact punchy SFX in all 12 panels, MASSIVE wide speech bubbles with ultra-short 2-4 word lines & 1.7x GIGANTIC keywords matching Story 10A chronologically, CHEST-LEVEL 38%-width horizontal \'BAIGIAIDENROI.COM\' plates in P4/P10/P11, TALL Wuxia bun + villain tumbling in P11, AND Mr. Tien VERY CHUBBY with JOYFUL TIGHTLY-SHUT CURVED \'^ ^\' SMILE-ARCS behind round glasses in ALL THREE panels P4, P10, AND P11!',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Nét Manga Shonen/Seinen]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], lề 0.5% giữ trọn 4 viền đen?',
      '2. [Cổng 2 - BÓNG THOẠI CỰC LỚN + THOẠI 2-4 TỪ + KW TO GẤP 1.7 LẦN]: Đã cắt gọn mọi câu thoại xuống 2-4 từ sắc bén để chữ trong bóng thoại to tối đa, đọc rõ trên giấy A4?',
      '3. [Cổng 3 - SFX GỌN SẮC (10% RỘNG) KHÔNG ÉP BÓNG THOẠI + NHÂN VẬT TO 72-80%]: Đủ SFX 12/12 khung nhưng gọn không lấn bóng thoại; nhân vật P1-P11 cận cảnh lớn chạm đáy?',
      '4. [Cổng 4 - Đồng Bộ 1:1 Thứ Tự Thời Gian & Thời Đại Truyện 10A]: Hồi 1=P1-3 .. Hồi 4=P10-12 khớp tuyệt đối mạch truyện & trang phục đúng thời đại?',
      '5. [Cổng 5 - Khóa Dương Tính Mắt Cười Đóng Kín ^ ^ Trên CẢ 3 KHUNG P4, P10, P11]: Cả 3 khung P4, P10, P11 đều mô tả mắt cười cong đóng kín \'^ ^\' hạnh phúc (KHÔNG viết từ kích mắt mở!)?',
      '6. [Cổng 6 - 3 Biển BAIGIAIDENROI.COM Ngang Ngực 38% + Tóc Búi Cao P11 + Cao Trào Phản Diện Ngã]: Biển P4 đặt ngang ngực không bị bóng thoại trên che, P11 búi củ tỏi cao rõ + phản diện ngã góc dưới-phải?',
      '7. [Cổng 7 - Nhị Phân 2 Màu 30/70 Sạch Xám & 82% Trời Trắng Tinh]: Cả 12/12 khung giữ 82% phía trên trắng tinh, 0 mảng xám trên núi/nước/áo/đất?',
      '8. [Cổng 8 - Đủ ' + keywords.length + '/' + keywords.length + ' Từ Khóa & Tiếng Anh Chuẩn 100%]: Khớp trọn vẹn [APP_DATA_BLOCK], 0 câu gãy nghĩa, 0 dấu *?',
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
      '1. Tẩy sạch toàn bộ lớp tô xám mờ (gray wash) trên nền/núi/nước/quần áo — đưa về chuẩn 1-bit nhị phân 2 màu (30% mảng đen đặc #000000 + 70% giấy trắng tinh #FFFFFF).',
      '2. Phóng TO chữ tiếng Anh (từ khóa, từ phát sinh Word Form, viên thuốc Prep, chữ trong bóng thoại Story) và phóng TO hình minh họa cận cảnh chạm sát mép ô, xóa bỏ khoảng trắng thừa.',
      '3. Rà soát chính tả 100%, kiểm tra chữ BAIGIAIDENROI.COM (trên thanh tiêu đề hoặc cả 3 biển ngang ngực P4/P10/P11 của Story) to rõ không bị che, và xóa sạch chữ thừa tự bịa trong tranh (MONEY, DONATE, LEFT?, RIGHT?, APPROVED, HELP, SNIP, COUGH, STOP).',
      '4. Kiểm tra mắt Thầy Tiến ở TẤT CẢ các khung xuất hiện (đặc biệt P10, P11 của Story và ô cameo WF/Prep/Vocab): vẽ đúng hai nét cong cười đóng kín ^ ^ hạnh phúc sau kính tròn + má mochi siêu phính + áo sơ mi trắng tinh nơ chấm bi đen.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }

  global.ELT_V91_ENGINE = {
    version: '9.3.0',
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
