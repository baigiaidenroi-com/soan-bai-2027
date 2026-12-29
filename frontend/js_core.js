// =========================================================================
// FILE: js_core.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-V8.3)
// MO TA: AppState tap trung (0 bien global rac), escapeHtml chong XSS,
//        Smart Matcher dong nghia/Anh-My, IndexedDB + SeasonGuard don cache HK1,
//        ApiClient, Modal Lazy-Render & Clean-Unmount, 1 Heartbeat 60s duy nhat.
// =========================================================================
var S16_CONFIG = {
  API_URL: '__MASTER_EXEC_URL__',
  ENV_MODE: '__ENV_MODE__',
  CLIENT_VERSION: 'V16.15.10-AUDIT-R2',
  BUILD_ID: 'BLD-20261226-S16-AUDIT-R2'
};
var PETS_S16 = [
  { icon: '🧲', img: 'pet_01', name: 'Người Sắt Chạy Deadline' }, { icon: '🕷️', img: 'pet_02', name: 'Nhện Nhọ Quên Máy Tính' },
  { icon: '⚡', img: 'pet_03', name: 'Thần Sấm Tịt Ngòi' }, { icon: '🐜', img: 'pet_04', name: 'Người Kiến Trốn Tiết' },
  { icon: '🐺', img: 'pet_05', name: 'Người Sói Cáu Gắt' }, { icon: '☝️', img: 'pet_06', name: 'Thanos Búng Tay Bay Điểm' },
  { icon: '🐎', img: 'pet_07', name: 'Phù Đổng Nước Đến Chân' }, { icon: '⛰️', img: 'pet_08', name: 'Sơn Tinh Dời Non Đội Sổ' },
  { icon: '🌊', img: 'pet_09', name: 'Thủy Tinh Khóc Lụt Trường' }, { icon: '🦹', img: 'pet_10', name: 'Lý Thông Cướp Công Nhóm' },
  { icon: '🪓', img: 'pet_11', name: 'Thạch Sanh Còng Lưng Gánh' }, { icon: '🍉', img: 'pet_12', name: 'An Tiêm Ra Đảo Ôn Bài' },
  { icon: '🥥', img: 'pet_13', name: 'Sọ Dừa Lăn Lóc' }, { icon: '👹', img: 'pet_14', name: 'Ông Kẹ Trừ Điểm' },
  { icon: '🌕', img: 'pet_15', name: 'Chị Hằng Vào Trễ' }, { icon: '🦎', img: 'pet_16', name: 'Thạch Sùng Tiếc Nửa Điểm' },
  { icon: '🐸', img: 'pet_17', name: 'Cậu Ông Trời Kiện Cáo' }, { icon: '🐒', img: 'pet_18', name: 'Tề Thiên Phép Màu' },
  { icon: '🐷', img: 'pet_19', name: 'Thiên Bồng Tiết 1' }, { icon: '🎅', img: 'pet_20', name: 'Ông Già Noel Quên Lịch' },
  { icon: '🐂', img: 'pet_21', name: 'Ngưu Ma Vương Ngủ Ngáy' }, { icon: '👁️', img: 'pet_22', name: 'Nhị Lang Ba Mắt' },
  { icon: '👻', img: 'pet_23', name: 'Vô Thường Sổ Đầu Bài' }, { icon: '🐢', img: 'pet_24', name: 'Kim Quy Nộp Bài Trễ' }
];
var PRANK_IMG_MAP_S16 = { '🥔': 'prank_01', '🦆': 'prank_02', '🐼': 'prank_03', '🤡': 'prank_04', '🐌': 'prank_05' };
// TRANG THAI TAP TRUNG DUY NHAT (KHONG RAI BIEN GLOBAL)
var AppState = {
  screen: 'login',
  grade: '',
  seasonId: '',
  fleetStatus: 'LIVE',
  studentId: '',
  studentName: '',
  petIcon: '',
  petImg: '',
  petName: '',
  deviceId: S16Local.getItem('s16_dev_id') || ('DV_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)),
  sessionToken: S16Session.getItem('s16_ses_tk') || (Date.now().toString(36) + Math.random().toString(36).slice(2, 7)),
  tbbCollapsed: false,
  pendingAlerts: [],
  kickStrikes: 0,
  adminToken: S16Session.getItem('s16_adm_tk') || '',
  adminAuthRequired: true, studentToken: '', parentToken: '',
  liteMode: S16Local.getItem('s16_lite_mode') === '1',
  semesterStartUnit: 7,
  maxUnit: 7,
  targetUnit: 7,
  vocabVersion: 'V16_1',
  baoBai: '',
  noteManual: '',
  deadlines: [],
  students: [],
  rules: {},
  profile: null,
  recentLogs: [],
  totalLogs: 0,
  dashboardCache: {},
  pvpState: null,
  bank: {},
  globalContent: null,
  quickReviewed: {},
  updatePendingVer: '',
  activeChart: null,
  activeVKInput: null,
  exam: null,
  marketTab: 'basic',
  spellFilter: 'ALL', pvpAttackOn: true, goldPerVnd: 10, hudMoreOpen: false
};
try { S16Local.setItem('s16_dev_id', AppState.deviceId); S16Session.setItem('s16_ses_tk', AppState.sessionToken); } catch (e) {}
function isBusyInStudyScreen() { return AppState.screen === 'exam' || AppState.screen === 'flashcard' || !!AppState.duel; }
// 1. TIEN ICH AN TOAN (ESCAPE HTML CHONG XSS + SMART ANSWER MATCHER)
function escapeHtml(raw) {
  return String(raw === undefined || raw === null ? '' : raw)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function stripVN(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}
function fmtGold(n) { return Math.round(parseFloat(n) || 0).toLocaleString('vi-VN'); }
var UK_US_FE = [
  ['colour', 'color'], ['favourite', 'favorite'], ['honour', 'honor'], ['neighbour', 'neighbor'],
  ['centre', 'center'], ['theatre', 'theater'], ['metre', 'meter'], ['programme', 'program'],
  ['organise', 'organize'], ['realise', 'realize'], ['recognise', 'recognize'], ['apologise', 'apologize'],
  ['travelled', 'traveled'], ['cancelled', 'canceled'], ['defence', 'defense'], ['licence', 'license'],
  ['practise', 'practice'], ['grey', 'gray'], ['catalogue', 'catalog'], ['dialogue', 'dialog']
];
function normWordFE(raw) {
  var s = String(raw || '').toLowerCase().replace(/[\*~]/g, '').replace(/\([^)]*\)/g, '')
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`?'"\s]+/g, '').trim();
  for (var i = 0; i < UK_US_FE.length; i++) {
    if (s.indexOf(UK_US_FE[i][0]) > -1) s = s.split(UK_US_FE[i][0]).join(UK_US_FE[i][1]);
  }
  return s;
}
function matchSmartFE(userAns, expectedRaw) {
  var u = normWordFE(userAns); if (!u) return false;
  return String(expectedRaw || '').split('/').some(function (v) { return u === normWordFE(v); });
}
// 2. KHO INDEXEDDB + SEASON GUARD (TU DON CACHE HK1 KHI DOI HOC KY)
var IDBStore = (function () {
  var DB = 'TraBaiS16_IDB', p = null, mem = {};
  function open() {
    if (p) return p;
    p = new Promise(function (res) {
      if (!window.indexedDB) { res(null); return; }
      try {
        var req = indexedDB.open(DB, 1);
        req.onupgradeneeded = function (e) { if (!e.target.result.objectStoreNames.contains('kv')) e.target.result.createObjectStore('kv'); };
        req.onsuccess = function () { res(req.result); };
        req.onerror = function () { res(null); };
      } catch (e) { res(null); }
    });
    return p;
  }
  return {
    get: function (k) {
      return open().then(function (db) {
        if (!db) return mem[k] || null;
        return new Promise(function (r) {
          try { var q = db.transaction('kv', 'readonly').objectStore('kv').get(k); q.onsuccess = function () { r(q.result || null); }; q.onerror = function () { r(null); }; }
          catch (e) { r(null); }
        });
      });
    },
    set: function (k, v) {
      mem[k] = v;
      return open().then(function (db) {
        if (!db) return true;
        return new Promise(function (r) {
          try { var tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = function () { r(true); }; tx.onerror = function () { r(false); }; }
          catch (e) { r(false); }
        });
      });
    },
    clearAll: function () {
      mem = {};
      return open().then(function (db) {
        if (!db) return true;
        return new Promise(function (r) {
          try { var tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').clear(); tx.oncomplete = function () { r(true); }; tx.onerror = function () { r(false); }; }
          catch (e) { r(false); }
        });
      });
    }
  };
})();
var EpochGuard = {
  reloading: false,
  check: function (serverEp) {
    if (!serverEp) return;
    var saved = S16Local.getItem('s16_epoch_boot');
    if (saved && saved !== serverEp) {
      S16Local.setItem('s16_epoch_boot', serverEp);
      S16Local.keys().forEach(function (k) {
        if (k.indexOf('s16_') === 0 && k.indexOf('s16_api_url_') !== 0 && k !== 's16_adm_tk' && k !== 's16_lite_mode' && k !== 's16_dev_id' && k !== 's16_epoch_boot' && k !== 's16_dev_id') S16Local.removeItem(k);
      });
      try { IDBStore.clearAll(); } catch (e) {}
      try { if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }); } catch (e) {}
      try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }); } catch (e) {}
      if (!isBusyInStudyScreen()) {
        EpochGuard.reloading = true;
        if (typeof AppUI !== 'undefined') AppUI.toast('Đang tự động cập nhật bản mới (2 giây)...');
        var base = window.location.href.split('?')[0];
        setTimeout(function () { window.location.replace(base + '?_ep=' + encodeURIComponent(serverEp)); }, 400);
      }
      return;
    }
    S16Local.setItem('s16_epoch_boot', serverEp);
  }
};
var SeasonGuard = {
  check: async function (grade, serverSeasonId) {
    if (!grade || !serverSeasonId) return;
    var key = 's16_season_' + grade, saved = S16Local.getItem(key);
    if (saved && saved !== serverSeasonId) {
      S16Local.keys().forEach(function (k) {
        if (k.indexOf('s16_') === 0 && k.indexOf('s16_api_url_') !== 0 && k !== 's16_adm_tk' && k !== 's16_lite_mode' && k !== 's16_dev_id') S16Local.removeItem(k);
      });
      try { await IDBStore.clearAll(); } catch (idbErr) {}
      AppUI.toast('Đã sang học kỳ mới [' + serverSeasonId + '] — Tự động làm sạch bộ nhớ cũ!');
    }
    S16Local.setItem(key, serverSeasonId);
    AppState.seasonId = serverSeasonId;
  }
};
// 3. API CLIENT THONG NHAT (TU DONG GAN GRADE & KIEM TRA VERSION)
function s16ApiStorageKey() { return 's16_api_url_' + S16_CONFIG.ENV_MODE + '_audit2'; }
function getApiUrl() {
  var saved = S16Local.getItem(s16ApiStorageKey());
  if (saved && saved.indexOf('https://script.google.com/') === 0) return saved;
  if (S16_CONFIG.API_URL && S16_CONFIG.API_URL.indexOf('https://script.google.com/') === 0) return S16_CONFIG.API_URL;
  var cur = window.location.href.split('?')[0];
  return (cur.indexOf('/exec') > -1 || cur.indexOf('/dev') > -1) ? cur : '';
}
// 4. MODAL LAZY-RENDER & CLEAN-UNMOUNT + TOAST + DIALOG (0 ALERT/CONFIRM GOC)
var AppUI = (function () {
  var toastTid = null;
  function toast(msg, ms) {
    if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('TOAST', msg);
    var el = document.getElementById('s16Toast'); if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('show');
    clearTimeout(toastTid);
    toastTid = setTimeout(function () { el.classList.remove('show'); }, ms || 3800);
  }
  function dialog(title, msg, isConfirm, okText, cancelText) {
    return new Promise(function (resolve) {
      var ov = document.getElementById('s16DialogOv'), okB = document.getElementById('s16DlgOk'), caB = document.getElementById('s16DlgCancel');
      document.getElementById('s16DlgTitle').textContent = title || 'Thông báo';
      document.getElementById('s16DlgBody').textContent = msg || '';
      okB.textContent = okText || 'ĐỒNG Ý';
      caB.textContent = cancelText || 'HỦY';
      caB.classList.toggle('hidden', !isConfirm);
      okB.onclick = function () { ov.classList.remove('show'); resolve(true); };
      caB.onclick = function () { ov.classList.remove('show'); resolve(false); };
      ov.classList.add('show');
    });
  }
  function openModal(title, bodyHtml, headBg, headColor, footHtml, optIcon) {
    if (typeof S16FlightLog !== 'undefined') S16FlightLog.record('MODAL', title);
    destroyActiveChart();
    var ov = document.getElementById('s16ModalOv'), hd = document.getElementById('s16ModalHead');
    hd.style.background = headBg || '#facc15'; hd.style.color = headColor || '#111';
    var ttlEl = document.getElementById('s16ModalTitle');
    if (optIcon && typeof s16ArtImg === 'function') ttlEl.innerHTML = '<span style="display:inline-flex;align-items:center;gap:7px;">' + s16ArtImg(optIcon, 'modal-head-ic', '', '') + '<span>' + escapeHtml(title || '') + '</span></span>'; else ttlEl.textContent = title || '';
    document.getElementById('s16ModalBody').innerHTML = bodyHtml || '';
    var ft = document.getElementById('s16ModalFoot');
    ft.innerHTML = footHtml || ''; ft.classList.toggle('hidden', !footHtml);
    ov.classList.add('show');
  }
  function closeModal() {
    destroyActiveChart();
    var ov = document.getElementById('s16ModalOv');
    if (ov) ov.classList.remove('show');
    var bd = document.getElementById('s16ModalBody'), ft = document.getElementById('s16ModalFoot');
    if (bd) bd.innerHTML = '';
    if (ft) ft.innerHTML = '';
  }
  function destroyActiveChart() {
    if (AppState.activeChart && typeof AppState.activeChart.destroy === 'function') {
      try { AppState.activeChart.destroy(); } catch (e) {}
    }
    AppState.activeChart = null;
  }
  function showUpdateBanner(ver) {
    if (typeof isBusyInStudyScreen === 'function' && isBusyInStudyScreen()) return;
    var b = document.getElementById('s16UpdateBar'); if (!b) return;
    document.getElementById('s16UpdateVer').textContent = ver;
    b.classList.remove('hidden');
  }
  return {
    toast: toast, openModal: openModal, closeModal: closeModal, destroyActiveChart: destroyActiveChart, showUpdateBanner: showUpdateBanner,
    alert: function (t, m, ok) { return dialog(t, m, false, ok || 'ĐÃ HIỂU'); },
    confirm: function (t, m, ok, c) { return dialog(t, m, true, ok, c); }
  };
})();
// 5. LOA PHAT AM UK/US, CHE DO MAY YEU, DRAFT EXAM & 1 VONG LAP NHIP DUY NHAT
function speakText(text, accent) {
  if (!('speechSynthesis' in window)) { AppUI.toast('Trình duyệt không hỗ trợ phát âm!'); return; }
  try { window.speechSynthesis.cancel(); } catch (e) {}
  var u = new SpeechSynthesisUtterance(String(text || '').replace(/[\*~\|:]/g, ' ').trim());
  u.lang = accent === 'UK' ? 'en-GB' : 'en-US'; u.rate = 0.85;
  window.speechSynthesis.speak(u);
}
function applyLiteModeToggle(nextOn) {
  AppState.liteMode = (nextOn !== undefined) ? !!nextOn : !AppState.liteMode;
  S16Local.setItem('s16_lite_mode', AppState.liteMode ? '1' : '0');
  document.body.classList.toggle('lite-mode', AppState.liteMode);
  AppUI.toast(AppState.liteMode ? '🌿 Đã BẬT Chế Độ Máy Yếu — Siêu nhẹ RAM!' : '⚡ Đã TẮT Chế Độ Máy Yếu — Hiệu ứng đầy đủ!');
  if (typeof renderCurrentScreen === 'function') renderCurrentScreen();
}
function toggleLiteMode() {
  if (typeof openLiteModeInfoModal === 'function') { openLiteModeInfoModal(); return; }
  applyLiteModeToggle();
}
var DraftExamStore = {
  key: function () { return 's16_draft_v2_' + AppState.grade + '_' + AppState.studentId; },
  save: function (payload) { var clean = Object.assign({}, payload); ['adminToken','studentToken','parentToken','password','pin','loginCode'].forEach(function(k){ delete clean[k]; }); S16Local.setItem(this.key(), JSON.stringify({ version: 2, expires: Date.now() + 7200000, payload: clean })); },
  load: function () { try { var x = JSON.parse(S16Local.getItem(this.key()) || 'null'); return x && x.version === 2 && x.expires > Date.now() && x.payload && x.payload.assessmentId ? x.payload : null; } catch (e) { return null; } },
  clear: function () { S16Local.removeItem(this.key()); }
};
var HeartbeatMgr = (function () {
  var tid = null;
  function tick() {
    if (document.hidden || AppState.impersonating || !AppState.studentId || AppState.studentId === 'T11') return;
    ApiClient.get('heartbeat', { studentId: AppState.studentId, deviceId: AppState.deviceId, token: AppState.sessionToken }, 15000).then(function (res) {
      if (!res) return;
      if (res.status === 'kicked') {
        stop();
        if (typeof showSkullKickOverlay === 'function') showSkullKickOverlay(AppState.studentId);
        else { AppState.studentId = ''; AppState.profile = null; goScreen('login'); }
      } else {
        AppState.kickStrikes = 0;
        if (res.alerts && res.alerts.length && typeof queueOrShowPvpAlerts === 'function') queueOrShowPvpAlerts(res.alerts);
        if (res.fleetStatus && AppState.fleetStatus && res.fleetStatus !== AppState.fleetStatus) { AppState.fleetStatus = res.fleetStatus; if (!isBusyInStudyScreen()) { AppUI.toast(res.fleetStatus === 'PREVIEW' ? '📚 Thầy vừa bật Chế Độ Khởi Động (Chỉ học Flashcard)!' : '🚀 Hệ thống vừa mở Khai Trương chính thức!'); renderCurrentScreen(); } }
        if (!isBusyInStudyScreen() && res.seasonId && AppState.seasonId && res.seasonId !== AppState.seasonId) {
          SeasonGuard.check(AppState.grade, res.seasonId).then(function () { window.location.reload(); });
        }
      }
    }).catch(function () {});
  }
  function start() {
    stop();
    tid = setInterval(tick, 60000);
  }
  function stop() { if (tid) { clearInterval(tid); tid = null; } if (typeof LivePulseMgr !== 'undefined') LivePulseMgr.stop(); }
  return { start: start, stop: stop };
})();
function isZaloWebView() { return /Zalo/i.test(navigator.userAgent || ''); }
function copyPlainText(text, doneMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { AppUI.toast(doneMsg || 'Đã sao chép!'); });
  } else {
    var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); AppUI.toast(doneMsg || 'Đã sao chép!');
  }
}
// HIEU UNG SO VANG NHAY LUNG TUNG + DONG XU VANG ROI (100% CSS, 0 LAG MAY YEU)
function spawnGoldCoinRain(count) {
  if (AppState.liteMode) return;
  var old = document.getElementById('s16CoinLayer'); if (old) old.remove();
  var layer = document.createElement('div'); layer.id = 's16CoinLayer'; layer.className = 'coin-rain-layer';
  var n = Math.min(18, count || 14);
  for (var i = 0; i < n; i++) {
    var c = document.createElement('div'); c.className = 'coin-drop'; c.textContent = '$';
    c.style.left = (4 + Math.random() * 90).toFixed(1) + '%';
    c.style.animationDelay = (Math.random() * 0.55).toFixed(2) + 's';
    c.style.animationDuration = (1.1 + Math.random() * 0.65).toFixed(2) + 's';
    layer.appendChild(c);
  }
  document.body.appendChild(layer);
  setTimeout(function () { if (layer.parentNode) layer.remove(); }, 2100);
}
function animateGoldRoll(elId, targetGold, withCoins) {
  var el = document.getElementById(elId); if (!el) return;
  var endVal = Math.round(parseFloat(targetGold) || 0);
  if (withCoins) spawnGoldCoinRain(14);
  if (AppState.liteMode) { el.textContent = fmtGold(endVal); return; }
  var steps = 16, curStep = 0;
  el.classList.add('pop');
  var tid = setInterval(function () {
    curStep++;
    if (curStep >= steps) {
      clearInterval(tid);
      el.textContent = fmtGold(endVal);
      el.classList.remove('pop');
    } else {
      var jitter = Math.round(endVal * (0.4 + Math.random() * 0.9) + (Math.random() * 999 - 499));
      el.textContent = fmtGold(Math.abs(jitter));
    }
  }, 55);
}
function compressPhotoFile(file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var maxW = 1280, w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        var dataUrl = cv.toDataURL('image/jpeg', 0.72);
        resolve({ mimeType: 'image/jpeg', preview: dataUrl, data: dataUrl.split(',')[1] || '' });
      };
      img.onerror = reject; img.src = ev.target.result;
    };
    reader.onerror = reject; reader.readAsDataURL(file);
  });
}
