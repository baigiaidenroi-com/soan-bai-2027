/**
 * ============================================================================
 * ELT STUDIO 2027 - PHASE 4: 1-BIT PHOTOCOPY ENHANCER & AUTO-TRIM 0.5% ENGINE
 * Pure browser HTML5 Canvas processing (0 external dependencies, low-RAM safe).
 * Capabilities:
 *  1. Auto-Trim excess AI outer white margins (3-6%) by scanning dark ink bounds
 *  2. Add exact 0.5% uniform pure-white bleed (min 6px) keeping 4 outer borders intact
 *  3. White-Point Clipping 1-Bit filter: wipes light gray washes to pure #FFFFFF
 *     and deepens ink to solid #000000 while keeping G-pen curves smooth & legible
 *  4. Optional Strict Binary 1-Bit mode for extreme photocopy sharpness
 *  5. Built-in synthetic dirty poster generator for instant offline verification
 * ============================================================================
 */
(function (global) {
  'use strict';

  var PRESETS = {
    photocopy_smooth: {
      label: 'Chuẩn In Photo Mịn 1-Bit (Khuyên dùng)',
      enableFilter: true,
      strictBinary: false,
      whiteClip: 170,
      blackClip: 98,
      autoTrim: true,
      borderRatio: 0.005,
      minBorderPx: 6
    },
    story_pure_white: {
      label: 'Tẩy Xám Mạnh Cho Story 12 Khung (Nền Trắng Tinh)',
      enableFilter: true,
      strictBinary: false,
      whiteClip: 156,
      blackClip: 102,
      autoTrim: true,
      borderRatio: 0.005,
      minBorderPx: 6
    },
    strict_1bit: {
      label: 'Siêu Tương Phản Nhị Phân 1-Bit Cứng',
      enableFilter: true,
      strictBinary: true,
      threshold: 168,
      whiteClip: 168,
      blackClip: 168,
      autoTrim: true,
      borderRatio: 0.005,
      minBorderPx: 6
    },
    trim_only: {
      label: 'Chỉ Cắt Viền 0.5% (Giữ nguyên sắc độ gốc)',
      enableFilter: false,
      strictBinary: false,
      whiteClip: 255,
      blackClip: 0,
      autoTrim: true,
      borderRatio: 0.005,
      minBorderPx: 6
    }
  };

  function releaseCanvas(canvas) {
    if (!canvas) return;
    try {
      canvas.width = 0;
      canvas.height = 0;
    } catch (e) {}
  }

  function dataUrlToUint8Array(dataUrl) {
    var parts = String(dataUrl || '').split(',');
    var base64 = parts.length > 1 ? parts[1] : parts[0];
    var binary = atob(base64);
    var len = binary.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function loadImageFromSource(source) {
    return new Promise(function (resolve, reject) {
      if (!source) {
        reject(new Error('Không có dữ liệu ảnh đầu vào.'));
        return;
      }
      var img = new Image();
      var objectUrl = null;

      function cleanup() {
        if (objectUrl && typeof URL !== 'undefined' && URL.revokeObjectURL) {
          URL.revokeObjectURL(objectUrl);
        }
      }

      img.onload = function () {
        cleanup();
        resolve(img);
      };
      img.onerror = function () {
        cleanup();
        reject(new Error('Không thể đọc định dạng ảnh này. Vui lòng chọn tệp PNG, JPG hoặc WEBP.'));
      };

      if (typeof source === 'string') {
        img.src = source;
      } else if (typeof Blob !== 'undefined' && source instanceof Blob) {
        objectUrl = URL.createObjectURL(source);
        img.src = objectUrl;
      } else {
        reject(new Error('Nguồn ảnh không hợp lệ.'));
      }
    });
  }

  /**
   * Detect outermost ink bounding box, ignoring faint background noise.
   */
  function detectInkBounds(pixels, width, height, inkThreshold) {
    inkThreshold = typeof inkThreshold === 'number' ? inkThreshold : 215;
    var minRowHits = Math.max(3, Math.floor(width * 0.002));
    var minColHits = Math.max(3, Math.floor(height * 0.002));

    var top = 0;
    var bottom = height - 1;
    var left = 0;
    var right = width - 1;
    var foundTop = false;
    var foundBottom = false;
    var foundLeft = false;
    var foundRight = false;

    var x, y, idx, lum, hits;

    // Scan top down
    for (y = 0; y < height; y++) {
      hits = 0;
      for (x = 0; x < width; x++) {
        idx = (y * width + x) * 4;
        if (pixels[idx + 3] < 20) continue;
        lum = 0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2];
        if (lum < inkThreshold) {
          hits++;
          if (hits >= minRowHits) {
            top = y;
            foundTop = true;
            break;
          }
        }
      }
      if (foundTop) break;
    }

    // Scan bottom up
    for (y = height - 1; y >= top; y--) {
      hits = 0;
      for (x = 0; x < width; x++) {
        idx = (y * width + x) * 4;
        if (pixels[idx + 3] < 20) continue;
        lum = 0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2];
        if (lum < inkThreshold) {
          hits++;
          if (hits >= minRowHits) {
            bottom = y;
            foundBottom = true;
            break;
          }
        }
      }
      if (foundBottom) break;
    }

    // Scan left to right (within top..bottom)
    for (x = 0; x < width; x++) {
      hits = 0;
      for (y = top; y <= bottom; y++) {
        idx = (y * width + x) * 4;
        if (pixels[idx + 3] < 20) continue;
        lum = 0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2];
        if (lum < inkThreshold) {
          hits++;
          if (hits >= minColHits) {
            left = x;
            foundLeft = true;
            break;
          }
        }
      }
      if (foundLeft) break;
    }

    // Scan right to left (within top..bottom)
    for (x = width - 1; x >= left; x--) {
      hits = 0;
      for (y = top; y <= bottom; y++) {
        idx = (y * width + x) * 4;
        if (pixels[idx + 3] < 20) continue;
        lum = 0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2];
        if (lum < inkThreshold) {
          hits++;
          if (hits >= minColHits) {
            right = x;
            foundRight = true;
            break;
          }
        }
      }
      if (foundRight) break;
    }

    if (!foundTop || !foundBottom || !foundLeft || !foundRight) {
      return { left: 0, top: 0, width: width, height: height, trimmed: false };
    }

    var cropW = right - left + 1;
    var cropH = bottom - top + 1;
    // Safety guard: never crop down to an implausibly tiny box (< 40% of image)
    if (cropW < width * 0.4 || cropH < height * 0.4) {
      return { left: 0, top: 0, width: width, height: height, trimmed: false };
    }

    return {
      left: left,
      top: top,
      width: cropW,
      height: cropH,
      trimmed: (left > 0 || top > 0 || cropW < width || cropH < height)
    };
  }

  /**
   * Apply White-Point Clipping / 1-Bit Photocopy filter in-place on ImageData.
   */
  function applyPhotocopyFilter(imageData, opts) {
    var data = imageData.data;
    var strictBinary = !!opts.strictBinary;
    var whiteClip = typeof opts.whiteClip === 'number' ? opts.whiteClip : 198;
    var blackClip = typeof opts.blackClip === 'number' ? opts.blackClip : 82;
    var threshold = typeof opts.threshold === 'number' ? opts.threshold : 168;

    if (whiteClip <= blackClip) {
      strictBinary = true;
      threshold = whiteClip;
    }
    var span = Math.max(1, whiteClip - blackClip);

    for (var i = 0; i < data.length; i += 4) {
      var a = data[i + 3];
      var r = data[i];
      var g = data[i + 1];
      var b = data[i + 2];

      // Flatten transparent pixels onto pure white paper
      if (a < 255) {
        var alpha = a / 255;
        r = r * alpha + 255 * (1 - alpha);
        g = g * alpha + 255 * (1 - alpha);
        b = b * alpha + 255 * (1 - alpha);
      }

      var lum = 0.299 * r + 0.587 * g + 0.114 * b;
      var outVal;

      if (strictBinary) {
        outVal = lum >= threshold ? 255 : 0;
      } else if (lum >= whiteClip) {
        outVal = 255;
      } else if (lum <= blackClip) {
        outVal = 0;
      } else {
        outVal = Math.round(((lum - blackClip) / span) * 255);
      }

      data[i] = outVal;
      data[i + 1] = outVal;
      data[i + 2] = outVal;
      data[i + 3] = 255;
    }
    return imageData;
  }

  /**
   * Main entry: Process an image (File, Blob, or DataURL) into a photocopy-ready PNG.
   */
  async function processPosterImage(source, options) {
    var presetName = (options && options.preset && PRESETS[options.preset]) ? options.preset : 'photocopy_smooth';
    var baseOpts = PRESETS[presetName];
    var opts = Object.assign({}, baseOpts, options || {});

    var img = await loadImageFromSource(source);
    var origW = img.naturalWidth || img.width;
    var origH = img.naturalHeight || img.height;

    var srcCanvas = document.createElement('canvas');
    srcCanvas.width = origW;
    srcCanvas.height = origH;
    var srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
    srcCtx.fillStyle = '#FFFFFF';
    srcCtx.fillRect(0, 0, origW, origH);
    srcCtx.drawImage(img, 0, 0, origW, origH);

    var imgData = srcCtx.getImageData(0, 0, origW, origH);

    // Step 1: Apply 1-bit / white-point clipping filter FIRST so gray washes vanish before edge scan
    if (opts.enableFilter) {
      applyPhotocopyFilter(imgData, opts);
      srcCtx.putImageData(imgData, 0, 0);
    }

    // Step 2: Detect ink bounds and compute 0.5% uniform white padding
    var bounds = opts.autoTrim
      ? detectInkBounds(imgData.data, origW, origH, 215)
      : { left: 0, top: 0, width: origW, height: origH, trimmed: false };

    var pad = opts.autoTrim
      ? Math.max(opts.minBorderPx || 6, Math.round(Math.max(bounds.width, bounds.height) * (opts.borderRatio || 0.005)))
      : 0;

    var finalW = bounds.width + pad * 2;
    var finalH = bounds.height + pad * 2;

    var outCanvas = document.createElement('canvas');
    outCanvas.width = finalW;
    outCanvas.height = finalH;
    var outCtx = outCanvas.getContext('2d');
    outCtx.fillStyle = '#FFFFFF';
    outCtx.fillRect(0, 0, finalW, finalH);
    outCtx.drawImage(
      srcCanvas,
      bounds.left, bounds.top, bounds.width, bounds.height,
      pad, pad, bounds.width, bounds.height
    );

    var dataUrl = outCanvas.toDataURL('image/png');
    var bytes = dataUrlToUint8Array(dataUrl);
    var blob = new Blob([bytes], { type: 'image/png' });

    // Free canvas RAM immediately
    releaseCanvas(srcCanvas);
    releaseCanvas(outCanvas);

    var savedMarginPct = origW > 0
      ? Math.max(0, Math.round((1 - (bounds.width * bounds.height) / (origW * origH)) * 100))
      : 0;

    return {
      dataUrl: dataUrl,
      blob: blob,
      bytes: bytes,
      width: finalW,
      height: finalH,
      originalWidth: origW,
      originalHeight: origH,
      paddingPx: pad,
      trimmed: bounds.trimmed,
      savedMarginPct: savedMarginPct,
      presetUsed: presetName
    };
  }

  /**
   * Generates a realistic synthetic 3:2 poster WITH thick 6% outer white margin + gray wash clouds
   * so the user can test Auto-Trim 0.5% and 1-Bit White-Point Clipping offline in 1 click.
   */
  function createMockDirtyPosterDataUrl(slotKey, unitTitle) {
    var w = 1200;
    var h = 800;
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var ctx = c.getContext('2d');

    // Thick 6% wasted outer white margin
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    var mx = 72;
    var my = 52;
    var gw = w - mx * 2;
    var gh = h - my * 2;

    // Header bar
    ctx.fillStyle = '#000000';
    ctx.fillRect(mx, my, 320, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold italic 16px Arial';
    ctx.fillText('// ' + String(slotKey || 'POSTER').toUpperCase(), mx + 12, my + 19);

    ctx.fillStyle = '#000000';
    ctx.font = 'bold 17px Arial';
    ctx.textAlign = 'right';
    ctx.fillText((unitTitle || 'BAIGIAIDENROI.COM / UNIT 7') + ': ' + String(slotKey || '').toUpperCase(), mx + gw, my + 19);
    ctx.textAlign = 'left';

    // Grid with simulated gray washes inside cells
    var topY = my + 34;
    var gridH = gh - 34;
    var cols = 4;
    var rows = 3;
    var cw = gw / cols;
    var ch = gridH / rows;

    ctx.lineWidth = 3;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(mx, topY, gw, gridH);

    for (var r = 0; r < rows; r++) {
      for (var col = 0; col < cols; col++) {
        var cx = mx + col * cw;
        var cy = topY + r * ch;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(cx, cy, cw, ch);

        // Simulated annoying gray wash background (lum ~215) that 1-bit filter must wipe to pure white
        ctx.fillStyle = '#D8D8D8';
        ctx.beginPath();
        ctx.arc(cx + cw * 0.65, cy + ch * 0.62, ch * 0.26, 0, Math.PI * 2);
        ctx.fill();

        // Crisp black ink outline over gray wash
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx + cw * 0.65, cy + ch * 0.62, ch * 0.26, 0, Math.PI * 2);
        ctx.stroke();

        // Bold text
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 19px Arial';
        ctx.fillText('SAMPLE #' + (r * cols + col + 1), cx + 12, cy + 32);
        ctx.font = 'bold 13px Arial';
        ctx.fillStyle = '#333333';
        ctx.fillText('Gray wash test -> #FFF', cx + 12, cy + 54);
      }
    }

    var url = c.toDataURL('image/png');
    releaseCanvas(c);
    return url;
  }

  global.ELT_V91_IMAGE_PROCESSOR = {
    version: '4.3.0',
    PRESETS: PRESETS,
    processPosterImage: processPosterImage,
    detectInkBounds: detectInkBounds,
    applyPhotocopyFilter: applyPhotocopyFilter,
    dataUrlToUint8Array: dataUrlToUint8Array,
    createMockDirtyPosterDataUrl: createMockDirtyPosterDataUrl
  };
})(typeof window !== 'undefined' ? window : globalThis);
