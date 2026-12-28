/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.1 SUPER META-PROMPT ENGINE (CORE MODULE)
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * Includes:
 *  1. Clean Resource Sanitizer (Vocab / Word Form / Prep & Phrasal Verbs / Story)
 *  2. Auto-Grid Engine (handles dynamic n: 18-40 Vocab, 12-20 WF, 12-20 Prep)
 *  3. Frozen V9.1 Verbatim Shells (with all 5 final audit patches baked in)
 *  4. Pre-Flight Validator + Post-Generation Audit Command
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
          if (d) derivs.push(d);
        }
        if (root && derivs.length > 0) families.push({ root: root, derivatives: derivs });
      }
    } else {
      var lines = String(rawFamilies || '').split(/\n+/);
      for (var k = 0; k < lines.length; k++) {
        var parts = lines[k].split(/->|=>|:/);
        if (parts.length >= 2) {
          var r = cleanToken(parts[0]);
          var ds = parts[1].split(/[,;|]+/).map(cleanToken).filter(Boolean).slice(0, maxDerivs);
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

  function detectMrTienCell(items, fallbackIndex) {
    if (!items || !items.length) return '';
    fallbackIndex = fallbackIndex || 0;
    var eduRegex = /(EDUCAT|TEACH|LEARN|SCHOOL|CLASS|STUDY|PUBLIC|RESPONSIB|KNOW|GUIDE|TRAIN|ADVICE)/i;
    for (var i = 0; i < items.length; i++) {
      var x = items[i];
      var label = typeof x === 'string' ? x : (x.root || (x.base + ' + ' + x.prep));
      if (eduRegex.test(label)) return label;
    }
    var fb = items[Math.min(fallbackIndex, items.length - 1)];
    return typeof fb === 'string' ? fb : (fb.root || (fb.base + ' + ' + fb.prep));
  }

  function computeVocabGrid(n) {
    if (n >= 38) {
      var bottom40 = n - 24;
      var bCols40 = Math.ceil(bottom40 / 2);
      return {
        topLeftCount: 12,
        topRightCount: 12,
        bottomCount: bottom40,
        gridTopLeft: '4 cols x 3 rows = 12 equal cells',
        gridTopRight: '4 cols x 3 rows = 12 equal cells',
        gridBottom: bCols40 + ' cols x 2 rows = ' + bottom40 + ' equal cells',
        totalColsDesc: bCols40 + ' columns x 5 rows',
        warning: n !== 40 ? ('Hiện có ' + n + ' từ (khuyến nghị 40 từ cho lưới 8x5 vuông vức tuyệt đối).') : null
      };
    }
    if (n >= 32) {
      var bottom36 = n - 24;
      var bCols36 = Math.ceil(bottom36 / 2);
      return {
        topLeftCount: 12,
        topRightCount: 12,
        bottomCount: bottom36,
        gridTopLeft: '4 cols x 3 rows = 12 equal cells',
        gridTopRight: '4 cols x 3 rows = 12 equal cells',
        gridBottom: bCols36 + ' cols x 2 rows = ' + bottom36 + ' wide cells',
        totalColsDesc: '5 equal-height rows (' + n + ' cells)',
        warning: n !== 36 ? ('Hiện có ' + n + ' từ (khuyến nghị 36 hoặc 40 từ để không lệch hàng cuối).') : null
      };
    }
    var perZone = Math.max(1, Math.ceil(n / 3));
    var cols = Math.max(1, Math.ceil(perZone / 2));
    var rem = Math.max(0, n - perZone * 2);
    return {
      topLeftCount: perZone,
      topRightCount: perZone,
      bottomCount: rem,
      gridTopLeft: cols + ' cols x 2 rows = ' + perZone + ' equal cells',
      gridTopRight: cols + ' cols x 2 rows = ' + perZone + ' equal cells',
      gridBottom: Math.max(1, Math.ceil(Math.max(1, rem) / 2)) + ' cols x 2 rows = ' + rem + ' equal cells',
      totalColsDesc: '4 equal-height rows (' + n + ' cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 19) return { formula: '5 columns x 4 rows = ' + n + ' equal rectangular cells', cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (khuyến nghị 20 gốc cho lưới 5x4).') : null };
    if (n >= 16) return { formula: '4 columns x 4 rows = ' + n + ' equal rectangular cells', cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (khuyến nghị 16 hoặc 20 gốc).') : null };
    if (n >= 13) return { formula: '5 columns x 3 rows = ' + n + ' equal rectangular cells', cols: 5, rows: 3, warning: n !== 15 ? ('Hiện có ' + n + ' gốc (khuyến nghị 15 hoặc 16 gốc).') : null };
    return { formula: '4 columns x 3 rows = ' + n + ' equal rectangular cells', cols: 4, rows: 3, warning: null };
  }

  function computePrepGrid(prepCount, pvCount) {
    var topCols = Math.max(1, Math.ceil(prepCount / 2));
    var botCols = Math.max(1, Math.ceil(pvCount / 2));
    return {
      gridTop: topCols + ' columns x 2 rows = ' + prepCount + ' equal rectangular cells',
      gridBottom: botCols + ' columns x 2 rows = ' + pvCount + ' equal rectangular cells',
      topCols: topCols,
      botCols: botCols,
      warning: (prepCount % 2 !== 0 || pvCount % 2 !== 0)
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) - nên chỉnh chẵn để 2 hàng mỗi tầng cân tuyệt đối.')
        : null
    };
  }

  function buildVocabMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: VOCABULARY';
    var sec1 = cfg.section1 || '// SECTION 1';
    var sec2 = cfg.section2 || '// SECTION 2';
    var sec3 = cfg.section3 || '// SECTION 3';
    var items = sanitizeVocabList(cfg.items || []);
    var grid = computeVocabGrid(items.length);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(items, Math.min(20, Math.max(0, items.length - 1)));

    var z1 = items.slice(0, grid.topLeftCount);
    var z2 = items.slice(grid.topLeftCount, grid.topLeftCount + grid.topRightCount);
    var z3 = items.slice(grid.topLeftCount + grid.topRightCount);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + items.length + ' từ vựng đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang, bằng nét MANGA SHONEN/SEINEN G-PEN NHẬT BẢN 1-BIT (KHÔNG HOẠT HÌNH CON NÍT, KHÔNG ĐẢO NỀN ĐEN CHỮ TRẮNG Ở BẤT KỲ Ô NÀO!), tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-830 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational vocabulary poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter bleed outside the outermost 3pt solid-black grid borders - ultra-tight against all four image edges with ZERO wasted wide margin, YET preserving 100% of the crisp solid-black outer border lines cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'RAW UN-TONED HIGH-CRAFT JAPANESE SHONEN/SEINEN MANGA G-PEN INK ART (PRE-SCREENTONE PURE 1-BIT - UNFILLED PURE-WHITE INTERIOR RULE): Exclusively TWO values across ALL ' + items.length + ' cells - solid jet-black (#000000) India ink on pure blinding white (#FFFFFF) Kent paper BEFORE any screentone sheets or gray washes exist! Strictly ZERO gray washes on globes, pipes, turtles, appliances, solar panels, clouds, or clothes, ZERO halftone, ZERO diagonal hatch shading! Mature Japanese manga G-pen linework (sharp tapered strokes, glossy solid-black hair with sharp triangular white shine cuts, bold 2.8pt contours, sparse 1pt inner lines, 30% flat solid jet-black fills vs 70% pure untouched white paper - NEVER childish cartoons!).',
      '',
      'UNIFORM ARCHITECTURE (' + grid.totalColsDesc + ') + ULTRA-THIN 2.2% BARS:',
      '- ALL cell rows have IDENTICAL vertical height so top and bottom cells share the EXACT SAME huge font size:',
      '  * TOP ULTRA-THIN BAR (2.2% height ONLY, flush with grid edges, 1.5mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '  * TOP ZONE: Top-Left (' + grid.gridTopLeft + ') + crisp narrow center gutter + Top-Right (' + grid.gridTopRight + ').',
      '  * MIDDLE ULTRA-THIN BAR (2.2% height ONLY, 1.5mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec3 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO frame).',
      '  * BOTTOM ZONE: ' + grid.gridBottom + '.',
      '',
      'UNIFORM CENTERED COLOSSAL 2-LINE KEYWORDS ACROSS ALL ' + items.length + '/' + items.length + ' CELLS (NEVER INVERT ANY CELL TOP TO BLACK!):',
      '- ZERO horizontal divider lines, ZERO pill boxes, ZERO cell numbers!',
      '- ALL ' + items.length + '/' + items.length + ' cell tops MUST keep a PURE WHITE (#FFFFFF) background with CENTER-ALIGNED, GIGANTIC, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED ALL-CAPS SOLID JET-BLACK (#000000) BLOCK LETTERING (NEVER invert any cell top into white text on black, NEVER left-align thin text!).',
      '- EVERY multi-word phrase (2+ words) MUST stack tightly on 2 GIANT CENTERED FAT LINES occupying 88-96% of cell width and 28-30% of cell height, wrapped with a crisp 3pt pure-white knockout halo. Keep all dark clouds/smoke strictly below the text baseline!',
      '',
      'BOLD MANGA EXTREME CLOSE-UPS & 1-SECOND LITERAL METAPHORS:',
      '- Immediately below each giant centered 2-line keyword, frame EVERY cell as a sharp Japanese manga macro object/hands OR 1-2 large tight shoulders-up mature manga portraits touching left, right, and bottom edges (ZERO tiny distant people, ZERO speech bubbles!).',
      '- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': tight shoulders-up Japanese manga close-up of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back solid-black hair, thick round black-rimmed glasses with WARM HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' - STRICTLY NO staring round eyeballs or creepy dot pupils!), wide beaming smile, pure-white collared shirt, solid-black polka-dot bowtie, happily pointing at foreground chart!',
      '',
      'EXACT ' + items.length + ' CELLS CONTENT (UNIFORM 1-BIT MANGA CLOSE-UPS):',
      '[Điền gọn ' + items.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh (6-10 từ/ô): ghi rõ ngắt 2 dòng căn giữa cho cụm >= 2 từ; tất cả bề mặt giữ thuần giấy trắng nét đen + mảng đen đặc; nhân vật vẽ chuẩn manga trưởng thành]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, ALL ' + items.length + ' cells uniform centered colossal solid-black 2-line keywords on pure white top sky (NEVER invert any cell to white-on-black!), 100% exact English spelling. Hex codes are color values only, never print them. ZERO gray washes, ZERO childish cartoons, ZERO creepy dot-eyes on Mr. Tien.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lề 0.5%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], viền đen 4 cạnh nguyên vẹn, 2 thanh mảnh 2.2%?',
      '2. [Cổng 2 - Đủ ' + items.length + '/' + items.length + ' Từ & Chính Tả]: Khớp 100% [APP_DATA_BLOCK], 0 sai chính tả, 0 trùng từ, 0 dấu *?',
      '3. [Cổng 3 - Chữ Căn Giữa Siêu Dày & Cấm Đảo Nền Đen]: 100% ô dùng chữ đen đặc căn giữa trên đỉnh trắng (cấm đảo nền đen chữ trắng ở bất kỳ ô nào)?',
      '4. [Cổng 4 - Ngắt 2 Dòng Cho Mọi Cụm >= 2 Từ]: Toàn bộ cụm >= 2 từ xếp 2 dòng lớn đều nhau?',
      '5. [Cổng 5 - Nét Manga Trưởng Thành & Unfilled White 1-Bit]: Sạch 100% từ gợi xám/gạch sọc, không hoạt hình con nít?',
      '6. [Cổng 6 - Mr. Tiến Mắt Cười ^ ^ & Má Mochi]: Duy nhất ô ' + mrTienCell + ', solo cận vai lớn, mắt cười cong ^ ^ sau kính tròn?',
      '7. [Cổng 7 - Ẩn Dụ 1 Giây & Nhãn Đúng Ô]: Các thuật ngữ trừu tượng có ẩn dụ trực diện, không rò rỉ nhãn phụ sang ô khác?',
      '8. [Cổng 8 - Cận Cảnh Lớn]: Không có người đứng xa nhỏ xíu?',
      '9. [Cổng 9 - Căn Lề Đồng Trục]: Dải đen trái thẳng mép cột 1, tiêu đề phải thẳng mép cột cuối?',
      '10. [Cổng 10 - Độ Dài Ngọt 650-830 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Top-Left (' + z1.length + ') - ' + sec1 + ': ' + z1.join(' | '),
      '- Top-Right (' + z2.length + ') - ' + sec2 + ': ' + z2.join(' | '),
      '- Bottom (' + z3.length + ') - ' + sec3 + ': ' + z3.join(' | ')
    ].join('\n');

    return {
      ready: items.length > 0,
      count: items.length,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      prompt: prompt
    };
  }

  function buildWordFormMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: WORD FORM';
    var secTitle = cfg.sectionTitle || '// WORD FORM FAMILIES';
    var families = sanitizeWordFormList(cfg.families || [], 20, 5);
    var grid = computeWordFormGrid(families.length);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(families, Math.min(7, Math.max(0, families.length - 1)));
    var totalDerivs = 0;
    var lines = [];
    for (var i = 0; i < families.length; i++) {
      totalDerivs += families[i].derivatives.length;
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + (families[i].root === mrTienCell ? ' (ONLY human cameo: Mr. Tien)' : ''));
    }

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Tài liệu Luyện Thi Word Form (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') chở đủ ' + families.length + ' gốc + toàn bộ ' + totalDerivs + ' từ phát sinh với nét MANGA G-PEN NHẬT BẢN 1-BIT SẮC SẢO (KHÔNG CLIPART KHÔ CỨNG, KHÔNG XÁM!), khe đệm ngang 2mm bảo vệ chữ dài không chạm hình, thanh đỉnh 2.2%, viền 0.5% bảo toàn 4 cạnh đen, và Mr. Tiến siêu mũm mĩm má mochi mắt cười ^ ^ ở ô ' + mrTienCell + '. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter bleed outside the outermost 3pt solid-black grid borders - ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'RAW UN-TONED HIGH-CRAFT JAPANESE MANGA G-PEN INK ART (PRE-SCREENTONE PURE 1-BIT - UNFILLED PURE-WHITE INTERIOR RULE): Exclusively TWO values across ALL ' + families.length + ' cells - solid jet-black (#000000) India ink on pure blinding white (#FFFFFF) Kent paper BEFORE any screentone sheets or gray washes exist! Strictly ZERO gray fills on smoke, shields, rocks, gears, scales, globes, or clothes, ZERO halftone, ZERO diagonal hatch shading! Expressive dynamic Japanese manga G-pen linework (sharp tapered strokes, crisp sparkles, bold 3pt outer contours, sparse 1pt inner lines, 30% flat solid jet-black contrast shapes vs 70% pure untouched white paper - NEVER stiff office clipart!).',
      '',
      'ULTRA-THIN 2.2% TOP HEADER STRIP ONLY (FLUSH WITH GRID EDGES - 1.5MM GAP TO ROW 1):',
      '- Flush with Column 1 left edge: razor-thin slanted solid-black ribbon with sleek bold ITALIC pure-white text "' + secTitle + '".',
      '- Flush with rightmost column edge: sleek PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO filler subtitles!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.5% of image height edge-to-edge.',
      '',
      '62/38 HIGH-DENSITY CELL ARCHITECTURE - 70-75% ROOT-SCALE DERIVATIVES + 2MM TEXT-SAFETY BUFFER + EXPRESSIVE MANGA SYMBOLS:',
      '- LEFT 62% OF EVERY CELL (1MM LEFT PADDING + MANDATORY 2MM CLEAN WHITE BUFFER ON RIGHT OF LONGEST WORD - ZERO ART EVER TOUCHING ANY LETTER!):',
      '  * Top-left (17% cell height): Tight-fit snug solid jet-black (#000000) rounded pill hugging bold condensed pure-white (#FFFFFF) uppercase ROOT WORD (2px padding).',
      '  * Lower 80% of left zone (1mm below root pill down to 95% cell height - leaving clean 2mm breathing space above bottom border!): Crisp 2pt vertical solid-black trunk with ultra-short 2px branch stubs stacking ALL listed derivatives in TALL, SUPER-BOLD, ULTRA-CONDENSED ALL-CAPS SOLID JET-BLACK BLOCK LETTERING (70-75% root height, evenly spaced, 100% PERFECT ENGLISH SPELLING, ZERO asterisks *, ZERO cell numbers!).',
      '- RIGHT 38% OF EVERY CELL (EXPRESSIVE 1-BIT MANGA CONCEPT SYMBOL - ZERO RANDOM STANDING PEOPLE!): Fill 90% of the right zone cleanly inside its boundary with ONE lively Japanese manga-ink graphic metaphor/object/animal/action-hands proving the root meaning in 1 second! Include a human ONLY in \'' + mrTienCell + '\' for the single adorable Mr. Tien cameo: tight shoulders-up Japanese manga close-up of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back solid-black hair, thick round black-rimmed glasses with WARM HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' - STRICTLY NO staring round eyeballs or creepy dot pupils!), wide beaming smile, pure-white collared shirt, solid-black polka-dot bowtie, pointing at crisp unfilled Earth globe & open book!',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' - 100% EXACT SPELLING):',
      '[Điền đầy đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh gọn sắc (5-8 từ mô tả hình manga 1-bit unfilled white/ô, duy nhất ' + mrTienCell + ' là Mr. Tiến mắt cười ^ ^)]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% top bar. Hex codes are color values only, never print them. Render ALL ' + families.length + ' roots and ALL ' + totalDerivs + ' listed derivatives with 100% PERFECT ENGLISH SPELLING and a clean 2mm white buffer separating long words from artwork. ZERO gray washes, ZERO clipart stiffness, ZERO creepy dot-eyes on Mr. Tien, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lề 0.5%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], viền đen 4 cạnh nguyên vẹn, thanh đỉnh 2.2%?',
      '2. [Cổng 2 - Kiểm Đếm Tuyệt Đối]: Đủ ' + families.length + '/' + families.length + ' gốc và đủ ' + totalDerivs + '/' + totalDerivs + ' từ phát sinh trong [APP_DATA_BLOCK]?',
      '3. [Cổng 3 - Soi Chính Tả Từng Chữ Cái]: Rà từng ký tự của toàn bộ từ dài, 0 lỗi chính tả, 0 dấu *?',
      '4. [Cổng 4 - Khe Đệm 2mm Bảo Vệ Chữ Dài & Đáy Ô]: Khóa rõ không từ dài nào chạm hình phải và dòng cuối không dính sát viền đáy?',
      '5. [Cổng 5 - Chất Mực Manga G-Pen Unfilled White 1-Bit]: Sạch 100% từ gợi xám trên khói, khiên, đá, bánh răng, cân, địa cầu?',
      '6. [Cổng 6 - Mr. Tiến Mắt Cười ^ ^ & Má Mochi Siêu Phính]: Duy nhất ô ' + mrTienCell + ', mắt cười cong ^ ^ sau kính tròn + má phính mũm mĩm?',
      '7. [Cổng 7 - Diệt Nhân Vật Vô Nghĩa]: Các ô còn lại 100% là biểu tượng/động vật/vật thể/bàn tay sát nghĩa 1 giây?',
      '8. [Cổng 8 - Căn Lề Đồng Trục]: Thanh tiêu đề căn thẳng mép cột 1 và cột cuối?',
      '9. [Cổng 9 - Cỡ Chữ Phát Sinh 70-75% Cỡ Gốc]: Font Super-Bold Condensed sắc nét, không co nhỏ?',
      '10. [Cổng 10 - Độ Dài Ngọt 620-800 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
      '- Section Title: ' + secTitle,
      '- Grid: ' + grid.formula,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Word Form List (' + families.length + ' roots, ' + totalDerivs + ' derivatives):',
      lines.join('\n')
    ].join('\n');

    return {
      ready: families.length > 0,
      count: families.length,
      totalDerivs: totalDerivs,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      prompt: prompt
    };
  }

  function buildPrepMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: PREP & PHRASAL VERBS';
    var sec1 = cfg.section1 || '// 1. PREPOSITIONS';
    var sec2 = cfg.section2 || '// 2. PHRASAL VERBS';
    var preps = sanitizePrepList(cfg.prepositions || []);
    var pvs = sanitizePrepList(cfg.phrasalVerbs || []);
    var allItems = preps.concat(pvs);
    var grid = computePrepGrid(preps.length, pvs.length);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(allItems, Math.min(7, Math.max(0, preps.length - 1)));

    var prepText = preps.map(function (p) {
      var k = p.base + ' + ' + p.prep;
      return k + (k === mrTienCell ? ' (Mr. Tien)' : '');
    }).join(' | ');
    var pvText = pvs.map(function (p) {
      var k = p.base + ' + ' + p.prep;
      return k + (k === mrTienCell ? ' (Mr. Tien)' : '');
    }).join(' | ');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + allItems.length + ' cụm (' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Nhật Bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo phong cách MANGA SHONEN/SHOJO G-PEN 1-BIT TRƯỞNG THÀNH (UNFILLED WHITE INTERIOR - CẤM CHỮ SFX TỰ BỊA NHƯ SNIP, COUGH, STOP!), lề 0.5% giữ nguyên 4 viền đen, 2 thanh mảnh 2.2%, chữ gom góc trên-trái + viên thuốc đen ôm sát chữ trắng khổng lồ + hình chữ L chạm 4 mép, Mr. Tiến siêu mũm mĩm má mochi mắt cười ^ ^ ở ' + mrTienCell + '. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (620-800 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D Japanese manga educational poster for PREPOSITIONS & PHRASAL VERBS filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter bleed outside the outermost 3pt solid-black grid borders - ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'RAW UN-TONED HIGH-CRAFT JAPANESE SHONEN/SHOJO MANGA G-PEN INK ART (PRE-SCREENTONE PURE 1-BIT - UNFILLED PURE-WHITE INTERIOR RULE): Exclusively TWO values across ALL ' + allItems.length + ' cells - solid jet-black (#000000) India ink on pure blinding white (#FFFFFF) Kent paper BEFORE any screentone sheets or gray washes exist! Strictly ZERO gray washes on globes, shields, rivers, turtles, smoke, bottles, bins, exhaust pipes, bags, megaphones, hair, or clothes, ZERO halftone, ZERO diagonal hatch shading! Mature expressive Japanese manga G-pen linework (sharp eyes with white catchlights, glossy solid-black hair with sharp triangular white shine cuts, dynamic 3/4 poses, bold 3pt outer contours, sparse 1pt inner lines, 30% flat solid jet-black fills & directional arrows vs 70% pure untouched white paper).',
      '',
      'ULTRA-THIN 2.2% HORIZONTAL BARS (FLUSH WITH GRID EDGES - 1.5MM GAP TO GRID):',
      '- TOP ULTRA-THIN BAR (2.2% height ONLY, flush with Column 1 left edge and rightmost column edge, 1.5mm gap to Row 1 - NO extra title above!): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper (NO starburst, NO wasted cell!).',
      '- TOP ZONE (47.5% height): ' + grid.gridTop + '.',
      '- MIDDLE ULTRA-THIN BAR (2.2% height ONLY, 1.5mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- BOTTOM ZONE (47.5% height): ' + grid.gridBottom + '.',
      '',
      'OVERSIZED TOP-LEFT CORNER-PACKED TEXT + GIANT L-SHAPED MAX-SCALE MANGA ARTWORK (ALL ' + allItems.length + '/' + allItems.length + ' CELLS):',
      '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
      '- TUCK ALL TEXT TIGHTLY INTO THE TOP-LEFT CORNER ONLY OF EVERY CELL (1mm corner padding, left-aligned):',
      '  * Line 1: Base word(s) in MASSIVE, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS.',
      '  * Line 2 (snugly 1mm directly underneath): A TIGHT-FIT SNUG SOLID JET-BLACK (#000000) ROUNDED PILL tightly hugging COLOSSAL EXTRA-TALL PURE-WHITE (#FFFFFF) CONDENSED UPPERCASE PREPOSITION/PARTICLE letters (same giant height as Line 1, minimal 2px black padding!). Wrap with a 3pt pure-white knockout halo wherever art rises near it.',
      '- L-SHAPED EDGE-TO-EDGE MANGA ART FILLING 90-95% OF EVERY CELL: Expand EVERY illustration dramatically into the ENTIRE right zone (touching top-right border!) AND bottom zone (touching bottom-left, bottom, and right borders - ZERO empty corners, ZERO tiny full-body figures!). STRICTLY ZERO invented comic SFX words inside any cell (NO SNIP, NO COUGH, NO STOP, NO CLICK!).',
      '- Include Mr. Tien ONLY in \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the right & bottom L-zone of a VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-round squishy mochi cheeks, soft round double chin, neat short swept-back solid-black hair, thick round black-rimmed glasses with WARM HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' - STRICTLY NO staring round eyeballs or creepy dot pupils!), wide beaming smile, pure-white collared shirt, solid-black polka-dot bowtie!',
      '',
      'EXACT ' + allItems.length + ' CELLS CONTENT (TOP-LEFT MAX-SIZE STACK + EDGE-TO-EDGE 1-BIT MANGA L-SHAPED ART):',
      '[Điền đủ ' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs theo [APP_DATA_BLOCK] bằng tiếng Anh sắc gọn: 100% bề mặt pure-white unfilled G-pen ink hoặc solid jet-black; CẤM mọi chữ SFX phụ như SNIP, COUGH, STOP]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, giant top-left base words + snug giant solid-black pills hugging massive white prepositions (NO literal brackets), minimal prop labels ONLY (OFF, E, F, CO2). Hex codes are color values only, never print them. ZERO gray washes, ZERO invented SFX words (SNIP/COUGH), ZERO creepy dot-eyes on Mr. Tien, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Lề 0.5%]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], viền đen 4 cạnh nguyên vẹn, 2 thanh 2.2% căn thẳng mép lưới?',
      '2. [Cổng 2 - Khớp Đủ ' + allItems.length + '/' + allItems.length + ' Cụm]: Đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV khớp [APP_DATA_BLOCK], 0 dấu *, 0 ngoặc vuông?',
      '3. [Cổng 3 - Cấm Tuyệt Đối Chữ SFX Tự Bịa]: Không có bất kỳ SNIP, COUGH, STOP, CLICK nào lọt vào mô tả?',
      '4. [Cổng 4 - Nét Manga Trưởng Thành & Unfilled White 1-Bit]: Sạch từ gợi xám trên địa cầu, khiên, sông, rùa, thùng rác, chai nhựa, ống xả, khói, túi nilon, loa?',
      '5. [Cổng 5 - Chữ Góc Trên-Trái + Hình Chữ L Chạm 4 Mép]: Từ gốc + viên thuốc đen ôm sát 2px cao bằng nhau, hình tràn kịch góc trên-phải và đáy?',
      '6. [Cổng 6 - Mr. Tiến Mắt Cười ^ ^ & Má Mochi Siêu Phính]: Duy nhất ô ' + mrTienCell + ', mắt cười cong ^ ^ sau kính tròn + má phính mũm mĩm?',
      '7. [Cổng 7 - Logic Trực Quan & Zero-Clone Nhân Vật]: Không trùng mặt giữa các ô có người; đồng hồ xăng chỉ thẳng E, kéo cắt đứt đôi túi...',
      '8. [Cổng 8 - Cận Cảnh Đậm Nét]: Cắt từ ngực/vai/bàn tay, không vẽ toàn thân nhỏ?',
      '9. [Cổng 9 - Độ Dài Ngọt 620-800 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '10. [Cổng 10 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '11. [Cổng 11 - Tương Phản In Photo]: Tỷ lệ 30% đen đặc / 70% trắng sạch, sẵn sàng in photocopy A4?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Top (' + preps.length + ') - ' + sec1 + ': ' + prepText,
      '- Bottom (' + pvs.length + ') - ' + sec2 + ': ' + pvText
    ].join('\n');

    return {
      ready: allItems.length > 0,
      count: allItems.length,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      prompt: prompt
    };
  }

  function buildStoryMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitName = cfg.unitName || 'UNIT: STORY COMIC';
    var setting = cfg.storySetting || 'Modern Vietnamese setting matching Part 10A';
    var castBible = cfg.castBible || 'Define consistent handsome Japanese Shonen manga teen leads + distinct villain matching Part 10A.';
    var storyText = String(cfg.storyText || '').trim();
    var keywords = sanitizeVocabList(cfg.keywords || []);

    var panelBuckets = [];
    for (var p = 0; p < 12; p++) panelBuckets.push([]);
    for (var i = 0; i < keywords.length; i++) {
      var pIdx = Math.min(11, Math.floor((i * 12) / Math.max(1, keywords.length)));
      panelBuckets[pIdx].push(keywords[i]);
    }
    var bucketLines = panelBuckets.map(function (b, idx) {
      var tag = idx === 3 ? ' (Mr. Tien 1)' : (idx === 9 ? ' (Mr. Tien 2)' : (idx === 10 ? ' (Mr. Tien 3 - Climax vs Villain)' : ''));
      return '  * P' + (idx + 1) + tag + ': ' + b.join(' | ');
    }).join('\n');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Weekly Shonen/Seinen Manga Director) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA trong [APP_DATA_BLOCK] thành 12 khung truyện tranh MANGA SHONEN/SEINEN NHẬT BẢN G-PEN ĐẲNG CẤP XUẤT BẢN (PRE-SCREENTONE 1-BIT UNFILLED WHITE), lề 0.5% bảo toàn 4 viền đen, MR. TIẾN SIÊU MŨM MĨM MẮT CƯỜI ^ ^ + 3 KIỂU TÓC KHÁC HẲN + 3 BỘ ĐỒ LÒE LOẸT + BIỂN CHỮ NHẬT PHẲNG 0 ĐỘ RỘNG TỐI THIỂU 35% BỀ NGANG KHUNG IN TO RÕ BAIGIAIDENROI.COM Ở ĐỦ CẢ P4, P10, P11 + CAO TRÀO P11 PHẢI CÓ PHẢN DIỆN NGÃ LỘN NHÀO. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (700-880 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter bleed outside the outermost 3pt solid-black panel borders - ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'AUTHENTIC HIGH-CRAFT 1990s-2000s JAPANESE SHONEN/SEINEN MANGA G-PEN ART - RAW PRE-SCREENTONE 1-BIT INK (UNFILLED PURE-WHITE INTERIOR RULE):',
      '- Art quality: Breathtaking published Japanese Shonen/Seinen manga mastery - handsome sharp teenage/adult anime jawlines, intense expressive anime eyes with crisp white catchlights, glossy solid-black hair with sharp triangular white shine cuts, dynamic anime foreshortening and tapered G-pen strokes! STRICTLY FORBIDDEN childish western cartoons!',
      '- Pure 1-bit ink: Drawn strictly BEFORE any gray tones, gray washes, or screentone sheets exist - exclusively solid jet-black (#000000) India ink on pure blinding white (#FFFFFF) Kent paper! Strictly ZERO gray washes on water, sand, ground, smoke, umbrellas, tricycles, megaphones, clothes, or skin, ZERO halftone, ZERO diagonal hatch shading!',
      '- 3-Tier Photocopy-Proof Ink Weights: ULTRA-BOLD 3.8pt solid-black foreground character & prop contours; crisp tapered 1.2pt inner facial/cloth lines; ultra-thin 0.5pt minimal unshaded pure-white-interior lineart ONLY in the bottom 15% strip. Locked 30% flat solid jet-black fills vs 70% pure untouched blinding white paper.',
      '',
      'MANDATORY FACE-FIRST MAX-SCALE CLOSE-UPS (P1-P11) + PURE-WHITE 82% UPPER SKY:',
      '- Characters are HUGE and expressive across P1-P11 (65-75% of panel height - full clear manga faces cleanly in the middle band; ZERO headless arm/shoulder-only shots!). ONLY Panel 12 uses a heroic back-view victory finale.',
      '- Every single panel (12/12) has ONLY 1 crisp 0.5pt horizon line and 1-2 minimalist unshaded pure-white cues in the BOTTOM 15% strip; the ENTIRE UPPER 82% stays 100% PURE BLANK WHITE PAPER (#FFFFFF).',
      '',
      'HARD-WIRED 3-CORNER ASYMMETRIC SPEECH BUBBLES + ULTRA-BOLD OVERSIZED KEYWORDS (CARRYING ALL ' + keywords.length + ' KEYWORDS):',
      '- STRICTLY FORBIDDEN to line up 3 bubbles across the top! Place ONLY 2 staggered bubbles at TOP-LEFT & TOP-RIGHT AND anchor the 3rd bubble cleanly inside the BOTTOM-LEFT or BOTTOM-RIGHT corner BELOW characters (never covering faces or Mr. Tien\'s brand plates!).',
      '- Pack every crisp white oval tightly (88% filled!) with punchy 2-5 word grammatically correct English lines where EVERY TARGET KEYWORD is VISIBLY BIGGER AND EXTRA-HEAVY SOLID-BLACK ALL-CAPS compared to non-keyword words!',
      '',
      'CAST & ULTRA-CHUBBY ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + LARGE 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD LOCK (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 - INTERACTING LIVE WITH OTHER CHARACTERS IN 3 DIFFERENT ANGLES!): Youthful ~30-year-old VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') Vietnamese teacher with extra-wide squishy mochi cheeks, soft round double chin, plump round torso, thick round black-rimmed glasses, AND MANDATORY WARM HAPPY CURVED CRESCENT-ARC SMILING EYES (\'^ ^\' joyful closed-arc manga smile eyes - STRICTLY FORBIDDEN staring round eyeballs or creepy dot pupils!).',
      '- MANDATORY LARGE HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD IN ALL 3/3 MR. TIEN PANELS (NEVER TINY, NEVER TILTED, NEVER MISSING!): In P4, P10, AND P11, mount a LARGE, FLAT, HORIZONTAL 0-DEGREE FRONT-FACING WHITE-WITH-THICK-BLACK-BORDER RECTANGULAR SIGNBOARD (width AT LEAST 35% of the panel width!) directly on the front of Mr. Tien\'s illogical prop, clearly stamped in LARGE, RAZOR-SHARP EXTRA-BOLD SOLID-BLACK UPPERCASE LETTERS reading \'BAIGIAIDENROI.COM\'!',
      '  * P4: Spiky anime hair + striped headband + polka-dot outfit + giant illogical prop 1 beside shocked lead + LARGE 35%-width flat horizontal \'BAIGIAIDENROI.COM\' plate!',
      '  * P10: Fluffy wavy curly anime hair + checkerboard outfit + riding/wielding giant illogical prop 2 beside lead + LARGE 35%-width flat horizontal \'BAIGIAIDENROI.COM\' front signboard!',
      '  * P11 (CLIMAX VS. VILLAIN!): High Wuxia topknot bun with ribbon + bold striped jacket + blasting giant megaphone (with LARGE 35%-width flat horizontal \'BAIGIAIDENROI.COM\' front bracket plate!) alongside lead while the villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT!',
      '',
      'EXACT 12-PANEL CINEMATIC SHONEN MANGA SCRIPT (100% VISUAL-DIALOGUE SYNC - ALL ' + keywords.length + ' KEYWORDS):',
      '[Điền ngắn gọn P1 đến P12 theo đúng ' + keywords.length + ' từ khóa trong [APP_DATA_BLOCK] - giữ 100% nét manga Shonen ngầu đẹp, 0 gray washes, mắt cười ^ ^ cho Mr. Tiến, 3 góc bóng thoại rõ ràng, 3 biển phẳng ngang 35% BAIGIAIDENROI.COM ở P4, P10, P11, và phản diện ngã lộn nhào ở P11]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. High-craft Japanese Shonen/Seinen manga G-pen art ONLY, pure 1-bit pre-screentone ink (ZERO gray washes!), ALL ' + keywords.length + ' keywords in extra-big extra-bold caps, LARGE 35%-width horizontal \'BAIGIAIDENROI.COM\' plates in ALL 3 panels P4, P10, AND P11, villain tumbling in P11, AND Mr. Tien VERY CHUBBY with WARM CURVED \'^ ^\' SMILING EYES behind round glasses!',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Nét Manga Shonen/Seinen]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], cấm hoạt hình con nít, lề 0.5% giữ trọn 4 viền đen?',
      '2. [Cổng 2 - Khóa Biển Phẳng BAIGIAIDENROI.COM Rộng 35% Ở Đủ Cả P4, P10, P11]: Cả 3 khung đều có biển chữ nhật phẳng ngang 0 độ rộng 35% khung in to rõ BAIGIAIDENROI.COM?',
      '3. [Cổng 3 - Khóa Cao Trào P11 Có Phản Diện Ngã Lộn Nhào]: P11 có đủ Mr. Tiến hét loa + nhân vật chính hành động + phản diện ngã lộn nhào góc dưới-phải?',
      '4. [Cổng 4 - Mr. Tiến Mắt Cười ^ ^ + Siêu Mũm Mĩm + 3 Kiểu Tóc Khác Hẳn]: P4 (tóc dựng + băng đô), P10 (tóc xoăn xù), P11 (búi củ tỏi kiếm hiệp), mắt cười cong ^ ^ sau kính tròn?',
      '5. [Cổng 5 - Đủ ' + keywords.length + '/' + keywords.length + ' Từ Khóa & Chính Tả 100%]: Khớp trọn vẹn [APP_DATA_BLOCK], 0 dấu *?',
      '6. [Cổng 6 - Diệt 100% Gray Wash Pre-Screentone]: Mọi nước, cát, khói, ô, xe, loa, quần áo đều thuần giấy trắng nét đen + mảng đen đặc?',
      '7. [Cổng 7 - Khớp 100% Hình <-> Thoại & Khẩu Ngữ 2-5 Từ]: Thoại khớp hành động trong khung, chia động từ chuẩn 100%, KW to đậm vượt trội từ thường?',
      '8. [Cổng 8 - Diệt Khung Cụt Đầu & Bóng Đè Mặt/Biển]: P1-P11 hiện trọn mặt lớn rõ ràng, không bóng nào đè mặt hay biển BAIGIAIDENROI.COM?',
      '9. [Cổng 9 - Bóng 3 Góc Tam Giác]: 12/12 khung ghi rõ TOP-LEFT + TOP-RIGHT + BOTTOM-RIGHT/LEFT?',
      '10. [Cổng 10 - Độ Dài Ngọt 700-880 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- ' + keywords.length + ' Keywords Synced to 12 Panels:',
      bucketLines
    ].join('\n');

    return {
      ready: keywords.length > 0,
      count: keywords.length,
      warning: !storyText ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.' : null,
      prompt: prompt
    };
  }

  function getPostAuditCommand() {
    return [
      'Soi kỹ từng ô trong bức ảnh vừa vẽ và sửa triệt để 1 lần duy nhất (giữ nguyên toàn bộ các ô đã đạt chuẩn):',
      '1. Rà soát chính tả toàn bộ từ tiếng Anh - sửa ngay bất kỳ chữ cái nào bị lặp, thiếu hoặc méo.',
      '2. Kiểm tra chữ BAIGIAIDENROI.COM (trên thanh tiêu đề hoặc trên cả 3 biển phẳng P4, P10, P11 của Story) phải to đậm đọc rõ 100%.',
      '3. Xóa sạch bất kỳ chữ SFX tự bịa nào (như SNIP, COUGH, STOP) trong ảnh Prep/Vocab, và đảm bảo không ô Vocab nào bị đảo nền đen chữ trắng.',
      '4. Nếu mắt Thầy Tiến lộ chấm đen trừng mắt hoặc má chưa đủ mũm mĩm đáng yêu, sửa thành mắt cười cong ^ ^ ấm áp sau kính tròn + má phính tròn mochi.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }

  global.ELT_V91_ENGINE = {
    version: '9.1.0',
    sanitizeVocabList: sanitizeVocabList,
    sanitizeWordFormList: sanitizeWordFormList,
    sanitizePrepList: sanitizePrepList,
    splitPrepPhrase: splitPrepPhrase,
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
