// =========================================================================
// FILE: js_ts10_student.js | S16 V9.0 — ON THI TS10 TP.HCM 2027 (KHOI 9)
// MO TA: Countdown 2027, 3 Nhiem vu thich ung, 9 Chuyen de x 3 Level,
//        Reading 2 cot PC / lat nhanh Mobile to sang evidence_quote nguyen van
//        + Dich + Paraphrase + Bay So + luu Ky Uc + 4 IPA & Cong thuc + So Den CD.
// =========================================================================

var Ts10State = {
  matrix: null, server: null, cache: {}, view: 'hub', mobTab: 'q',
  session: null, loading: false, showTrans: false, savedKeys: {}
};

async function fetchTs10Json_(fileName) {
  if (Ts10State.cache[fileName]) return Ts10State.cache[fileName];
  var resp = await fetch('data/ts10/' + fileName + '?v=v9_4b', { cache: 'no-cache' });
  if (!resp.ok) throw new Error('Không tải được kho TS10 (' + fileName + ')!');
  var data = await resp.json();
  Ts10State.cache[fileName] = data;
  return data;
}

async function enterTs10Hub() {
  var g = String(AppState.grade || '').toUpperCase();
  if (g !== '9' && g !== 'SANDBOX') {
    AppUI.toast('🎯 Chiến dịch Ôn Thi TS10 TP.HCM 2027 dành riêng cho Khối 9!');
    return;
  }
  AppState.screen = 'ts10'; Ts10State.view = 'hub'; Ts10State.loading = true;
  renderCurrentScreen();
  try {
    var tasks = [
      fetchTs10Json_('matrix_hcm_2027.json').then(function (m) { Ts10State.matrix = m; }),
      ApiClient.get('ts10Action', { action: 'getState', studentId: AppState.studentId }, 20000).then(function (r) {
        if (r && r.status === 'ok') Ts10State.server = r;
      })
    ];
    await Promise.all(tasks);
  } catch (e) { AppUI.toast('Lỗi nạp TS10: ' + e.message); }
  finally { Ts10State.loading = false; if (AppState.screen === 'ts10') renderCurrentScreen(); }
}

function escapeRxTs10_(s) { return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function highlightEvidenceHtml_(passage, quote, active) {
  var raw = String(passage || '');
  if (!active || !quote) return escapeHtml(raw).replace(/\n/g, '<br>');
  var qClean = String(quote || '').trim();
  if (!qClean) return escapeHtml(raw).replace(/\n/g, '<br>');
  var parts = qClean.split(/\s+/).map(escapeRxTs10_);
  var rx = new RegExp(parts.join('\\s+'), 'i'), m = raw.match(rx);
  if (!m) return escapeHtml(raw).replace(/\n/g, '<br>');
  var idx = m.index, hit = m[0];
  return (escapeHtml(raw.slice(0, idx)) + '<mark id="s16Ts10EvMark" class="ts10-ev-hl">' + escapeHtml(hit) + '</mark>' + escapeHtml(raw.slice(idx + hit.length))).replace(/\n/g, '<br>');
}

function renderTs10HubHtml_() {
  var sv = Ts10State.server || { daysLeft: 0, daily: { gold: 0, chest: 0, batches: 0 }, rewards: { lv1: 80, lv2: 120, lv3: 180, dailyCap: 1200 }, seenCount: 0, bbCount: 0, bb: [], missions: [], topicSummary: [] };
  var mx = Ts10State.matrix || { topics: [] }, dCap = (sv.rewards && sv.rewards.dailyCap) || 1200;
  var dGold = (sv.daily && sv.daily.gold) || 0, dPct = Math.min(100, Math.round((dGold * 100) / Math.max(1, dCap)));
  var statMap = {}; (sv.topicSummary || []).forEach(function (x) { statMap[x.id] = x; });

  var hero = '<div class="neo-card ts10-hero">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<div><div style="font-size:16.5px;font-weight:900;color:#fef08a;">🎯 CHIẾN DỊCH TUYỂN SINH 10 TP.HCM 2027 (KHỐI 9)</div>' +
      '<div style="font-size:12.5px;font-weight:800;color:#e0f2fe;margin-top:3px;">Cụm câu mới đạt &ge; 60% nhận <b>+' + (sv.rewards.lv1 || 80) + ' / +' + (sv.rewards.lv2 || 120) + ' / +' + (sv.rewards.lv3 || 180) + 'V</b> (trần ' + fmtGold(dCap) + 'V/ngày) + <b>1 🟡 Rương Nhiệm Vụ</b>!</div></div>' +
      '<div class="ts10-cd-pill"><div style="font-size:10px;font-weight:900;">ĐẾM NGƯỢC 06/06/2027</div><div style="font-size:22px;font-weight:900;line-height:1.1;">⏳ ' + (sv.daysLeft || 0) + ' NGÀY</div></div>' +
    '</div>' +
    '<div class="grid-3" style="margin-top:10px;">' +
      '<div class="ts10-kpi"><span>💰 Vàng TS10 hôm nay</span><b>' + fmtGold(dGold) + ' / ' + fmtGold(dCap) + 'V</b><div class="vltk-prog-track"><div class="vltk-prog-fill" style="width:' + dPct + '%;"></div></div></div>' +
      '<div class="ts10-kpi"><span>🟡 Rương hôm nay</span><b>' + (sv.daily && sv.daily.chest ? '✅ Đã nhận 1/1' : 'Chưa nhận (0/1)') + '</b><small>Đạt &ge;60% 1 cụm để nhận!</small></div>' +
      '<div class="ts10-kpi"><span>📚 Đã chinh phục</span><b>' + (sv.seenCount || 0) + ' câu mới</b><small>Sổ Đen CĐ: ' + (sv.bbCount || 0) + ' câu</small></div>' +
    '</div></div>';

  var misHtml = '<div class="neo-card" style="background:#fffbeb;border-color:#d97706;">' +
    '<div style="font-weight:900;font-size:13.5px;color:#9a3412;margin-bottom:7px;">⚡ 3 NHIỆM VỤ THÍCH ỨNG HÔM NAY (ƯU TIÊN CHUYÊN ĐỀ YẾU NHẤT)</div>' +
    '<div class="grid-3">' + ((sv.missions || []).map(function (m) {
      return '<div class="neo-card" style="margin:0;background:' + (m.doneToday ? '#f0fdf4;border-color:#16a34a;' : '#fff;border-color:#111;') + 'padding:9px;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div><div style="display:flex;justify-content:space-between;gap:4px;"><span class="pill" style="background:#111;color:#facc15;">NV ' + m.slot + ' · Lv' + m.level + '</span>' + (m.doneToday ? '<span class="pill" style="background:#16a34a;color:#fff;">✓ XONG</span>' : '') + '</div>' +
        '<div style="font-weight:900;font-size:13px;margin:5px 0 3px 0;color:#0f172a;">CĐ' + escapeHtml(m.topic) + ': ' + escapeHtml(m.topicName) + '</div>' +
        '<div style="font-size:11.5px;font-weight:700;color:#475569;">' + escapeHtml(m.reason) + '</div></div>' +
        '<button class="btn btn-sm btn-red" style="width:100%;margin-top:8px;" data-act="ts10Start" data-t="' + escapeHtml(m.topic) + '" data-lv="' + m.level + '">⚡ LUYỆN NGAY</button></div>';
    }).join('') || '<div style="font-size:12.5px;color:var(--muted);">Đang tải 3 nhiệm vụ thích ứng...</div>') + '</div></div>';

  var grid9 = '<div class="neo-card"><div style="font-weight:900;font-size:13.5px;color:#1e3a8a;margin-bottom:8px;">📖 9 CHUYÊN ĐỀ CHUẨN SỞ GD TP.HCM 2027 (3 LEVEL)</div>' +
    '<div class="grid-3">' + (mx.topics || []).map(function (tp) {
      var st = statMap[tp.id] || { correct: 0, total: 0, acc: -1 };
      var accTxt = st.acc < 0 ? 'Chưa luyện' : (st.acc + '% (' + st.correct + '/' + st.total + ')');
      var accClr = st.acc < 0 ? '#64748b' : (st.acc >= 80 ? '#15803d' : (st.acc >= 60 ? '#d97706' : '#dc2626'));
      return '<div class="neo-card" style="margin:0;background:#f8fafc;padding:9px 10px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;"><b style="font-size:13px;color:#0f172a;">' + tp.id + '. ' + escapeHtml(tp.name) + '</b><span class="pill" style="background:#e0f2fe;color:#0369a1;font-size:10px;">' + tp.exam_count + ' câu đề</span></div>' +
        '<div style="font-size:11.5px;font-weight:800;color:' + accClr + ';margin:4px 0 7px 0;">Độ vững: ' + accTxt + '</div>' +
        '<div class="grid-3" style="gap:4px;">' +
          '<button class="btn btn-sm btn-green" style="padding:5px 3px;font-size:11px;" data-act="ts10Start" data-t="' + tp.id + '" data-lv="1">Lv1<br>+80V</button>' +
          '<button class="btn btn-sm btn-blue" style="padding:5px 3px;font-size:11px;" data-act="ts10Start" data-t="' + tp.id + '" data-lv="2">Lv2<br>+120V</button>' +
          '<button class="btn btn-sm btn-purple" style="padding:5px 3px;font-size:11px;" data-act="ts10Start" data-t="' + tp.id + '" data-lv="3">Lv3<br>+180V</button>' +
        '</div></div>';
    }).join('') + '</div></div>';

  var bbList = (sv.bb || []).slice(0, 12);
  var bbHtml = '<div class="neo-card" style="background:#fef2f2;border-color:#dc2626;"><div style="font-weight:900;font-size:13.5px;color:#991b1b;margin-bottom:7px;">⚖️ SỔ ĐEN CHUYÊN ĐỀ TS10 (' + (sv.bbCount || 0) + ' CÂU CẦN ÔN LẠI)</div>' +
    (bbList.length ? bbList.map(function (b) {
      return '<div style="background:#fff;border:2px solid #111;border-radius:9px;padding:8px 10px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<div style="flex:1;min-width:180px;"><span class="pill" style="background:#dc2626;color:#fff;font-size:10px;">CĐ' + escapeHtml(b.topic) + ' · Lv' + b.level + '</span> <b style="font-size:12.5px;">' + escapeHtml(b.prompt) + '</b><div style="font-size:12px;color:#15803d;font-weight:800;margin-top:2px;">Đáp án: ' + escapeHtml(b.answer) + (b.trap ? (' · ⚡ ' + escapeHtml(b.trap)) : '') + '</div></div>' +
        '<div style="display:flex;gap:4px;"><button class="btn btn-sm btn-yellow" data-act="ts10Start" data-t="' + escapeHtml(b.topic) + '" data-lv="' + b.level + '">ÔN LẠI</button><button class="btn btn-sm btn-green" data-act="ts10ClearErr" data-qh="' + escapeHtml(b.q_hash) + '">✓ ĐÃ THUỘC</button></div></div>';
    }).join('') : '<div style="font-size:12.5px;font-weight:800;color:#15803d;text-align:center;padding:8px;">🎉 Sổ Đen Chuyên Đề đang sạch 0 câu!</div>') + '</div>';

  return hero + misHtml + grid9 + bbHtml;
}

function renderTs10PlayHtml_() {
  var s = Ts10State.session, q = s && s.items[s.idx];
  if (!q) return '<div class="neo-card">Không có câu hỏi!</div>';
  var hasPass = !!q.passage, isMcq = Array.isArray(q.options) && q.options.length > 0;
  var letters = ['A', 'B', 'C', 'D'];

  var topRow = '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px;padding-bottom:8px;border-bottom:2.5px solid #111;">' +
    '<button class="btn btn-sm" style="background:#fff;" data-act="ts10BackHub">← QUAY LẠI TS10</button>' +
    '<span class="pill" style="background:#111;color:#facc15;">CĐ' + escapeHtml(s.topic) + ': ' + escapeHtml(s.topicName) + ' · Lv' + s.level + '</span>' +
    '<span class="pill" style="background:#2563eb;color:#fff;">Câu ' + (s.idx + 1) + '/' + s.items.length + ' · Đúng: ' + s.correctHashes.length + '</span></div>';

  var mobFlip = hasPass ? ('<div class="ts10-mob-tabs">' +
    '<button class="btn btn-sm ' + (Ts10State.mobTab === 'p' ? 'btn-yellow' : 'btn-dark') + '" data-act="ts10MobTab" data-tab="p">📖 ĐOẠN VĂN / BÀI ĐỌC</button>' +
    '<button class="btn btn-sm ' + (Ts10State.mobTab === 'q' ? 'btn-yellow' : 'btn-dark') + '" data-act="ts10MobTab" data-tab="q">❓ CÂU HỎI (' + (s.idx + 1) + '/' + s.items.length + ')</button></div>') : '';

  var passCol = hasPass ? ('<div class="neo-card ts10-pass-col' + (Ts10State.mobTab === 'q' ? ' mob-hide-ts' : '') + '">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;border-bottom:2px dashed #cbd5e1;padding-bottom:6px;">' +
      '<b style="font-size:13.5px;color:#1e3a8a;">📖 ĐOẠN VĂN / DỮ LIỆU GỐC</b>' +
      '<div style="display:flex;gap:4px;">' +
        (q.evidence_quote && s.checked ? '<button class="btn btn-sm btn-yellow" data-act="ts10ScrollEv">🔍 SOI DẪN CHỨNG</button>' : '') +
        (q.passage_vi ? '<button class="btn btn-sm btn-blue" data-act="ts10ToggleTrans">' + (Ts10State.showTrans ? 'ẨN DỊCH' : '🇻🇳 DỊCH') + '</button>' : '') +
      '</div></div>' +
    '<div id="s16Ts10PassBox" class="ts10-pass-text">' + highlightEvidenceHtml_(q.passage, q.evidence_quote, s.checked) + '</div>' +
    (Ts10State.showTrans && q.passage_vi ? ('<div class="neo-card" style="background:#f0fdf4;border-color:#16a34a;margin-top:8px;margin-bottom:0;font-size:12.5px;font-weight:700;color:#14532d;line-height:1.55;"><b>🇻🇳 DỊCH THAM KHẢO:</b><br>' + escapeHtml(q.passage_vi) + '</div>') : '') +
  '</div>') : '';

  var signBox = q.sign_text ? ('<div class="ts10-sign-box">⚠️ ' + escapeHtml(q.sign_text) + '</div>') : '';
  var promptHtml = '<div style="font-size:15.5px;font-weight:900;color:#0f172a;line-height:1.5;margin-bottom:10px;">' + escapeHtml(q.prompt).replace(/&lt;u&gt;/g, '<u style="color:#dc2626;text-decoration-thickness:2.5px;">').replace(/&lt;\/u&gt;/g, '</u>').replace(/\n/g, '<br>') + '</div>';

  var ansArea = '';
  if (isMcq) {
    ansArea = q.options.map(function (opt, i) {
      var lt = letters[i] || String(i + 1), isAns = String(q.answer).toUpperCase() === lt, isPicked = s.picked === lt;
      var cls = !s.checked ? '' : (isAns ? 'ts10-opt-ok' : (isPicked ? 'ts10-opt-bad' : ''));
      var ipaTag = (s.checked && Array.isArray(q.ipa) && q.ipa[i]) ? (' <span class="pill" style="background:#fef08a;color:#9a3412;font-size:11px;">' + escapeHtml(q.ipa[i]) + '</span>') : '';
      return '<button type="button" class="ts10-opt-btn ' + cls + '" ' + (s.checked ? 'disabled' : ('data-act="ts10PickOpt" data-lt="' + lt + '"')) + '><b>' + lt + '.</b> <span>' + escapeHtml(opt) + ipaTag + '</span></button>';
    }).join('');
  } else {
    ansArea = (q.root_word ? '<div class="pill" style="background:#fef08a;color:#9a3412;margin-bottom:6px;">Từ gốc: ' + escapeHtml(q.root_word) + '</div>' : '') +
      '<input id="s16Ts10Inp" class="inp" value="' + escapeHtml(s.userText || '') + '" ' + (s.checked ? 'disabled' : '') + ' placeholder="Gõ đáp án chính xác vào đây..." autocomplete="off">' +
      (!s.checked ? '<button class="btn btn-green" style="width:100%;margin-top:8px;" data-act="ts10CheckInp">✅ KIỂM TRA ĐÁP ÁN</button>' : '');
  }

  var fbHtml = '';
  if (s.checked) {
    var paraHtml = (Array.isArray(q.paraphrase_table) && q.paraphrase_table.length)
      ? '<div class="tbl-wrap" style="margin-top:7px;"><table class="s16-tbl"><thead><tr><th>Cụm trong Câu hỏi</th><th>Paraphrase trong Đoạn văn</th></tr></thead><tbody>' +
        q.paraphrase_table.map(function (pr) { return '<tr><td>' + escapeHtml(pr.question_phrase) + '</td><td><b style="color:#15803d;">' + escapeHtml(pr.passage_phrase) + '</b></td></tr>'; }).join('') + '</tbody></table></div>'
      : '';
    var spkWord = (isMcq && Array.isArray(q.ipa)) ? q.options.join(', ') : (q.answer || '');
    var savedM = !!Ts10State.savedKeys[q.q_hash];
    fbHtml = '<div class="neo-card" style="margin-top:10px;background:' + (s.isRight ? '#f0fdf4;border-color:#16a34a;' : '#fef2f2;border-color:#dc2626;') + '">' +
      '<div style="font-size:15px;font-weight:900;color:' + (s.isRight ? '#15803d' : '#b91c1c') + ';margin-bottom:5px;">' + (s.isRight ? '✅ CHÍNH XÁC TUYỆT VỜI!' : ('❌ CHƯA ĐÚNG — Đáp án chuẩn: ' + escapeHtml(q.answer))) + '</div>' +
      (q.formula ? ('<div style="font-size:12.5px;font-weight:800;color:#1e3a8a;margin-bottom:4px;">📐 <b>Công thức:</b> ' + escapeHtml(q.formula) + '</div>') : '') +
      (q.word_family ? ('<div style="font-size:12.5px;font-weight:800;color:#6b21a8;margin-bottom:4px;">🧬 <b>Word Family:</b> ' + escapeHtml(q.word_family) + '</div>') : '') +
      (q.explain_vi ? ('<div style="font-size:12.5px;font-weight:700;color:#1e293b;margin-bottom:4px;">💡 <b>Giải thích:</b> ' + escapeHtml(q.explain_vi) + '</div>') : '') +
      (q.trap_note ? ('<div style="background:#fef08a;border:2px solid #dc2626;border-radius:8px;padding:6px 8px;font-size:12px;font-weight:900;color:#991b1b;margin-top:5px;">⚡ BẪY SỞ GD: ' + escapeHtml(q.trap_note) + '</div>') : '') +
      paraHtml +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;">' +
        '<button class="btn btn-sm ' + (savedM ? 'btn-disabled' : 'btn-purple') + '" ' + (savedM ? 'disabled' : 'data-act="ts10SaveMem"') + '>' + (savedM ? '❤️ ĐÃ LƯU KÝ ỨC' : '❤️ LƯU VÀO KÝ ỨC') + '</button>' +
        (spkWord ? '<button class="btn btn-sm btn-yellow" data-act="speakText" data-txt="' + escapeHtml(spkWord) + '" data-acc="UK">🇬🇧 UK</button><button class="btn btn-sm btn-blue" data-act="speakText" data-txt="' + escapeHtml(spkWord) + '" data-acc="US">🇺🇸 US</button>' : '') +
        '<button class="btn btn-sm btn-green" style="flex:1;" data-act="ts10Next">' + (s.idx + 1 < s.items.length ? 'CÂU TIẾP THEO →' : '🏁 NỘP CỤM &amp; NHẬN VÀNG') + '</button>' +
      '</div></div>';
  }

  var qCol = '<div class="neo-card ts10-q-col' + (hasPass && Ts10State.mobTab === 'p' ? ' mob-hide-ts' : '') + '">' + signBox + promptHtml + ansArea + fbHtml + '</div>';
  return topRow + mobFlip + (hasPass ? ('<div class="ts10-read-split">' + passCol + qCol + '</div>') : qCol);
}

function renderTs10ResultHtml_() {
  var s = Ts10State.session, r = (s && s.serverRes) || {};
  return '<div class="neo-card" style="text-align:center;background:#fff;">' +
    '<div style="font-size:44px;margin-bottom:4px;">' + (r.passed60 ? '🏆' : '💪') + '</div>' +
    '<h2 style="margin:0 0 6px 0;">KẾT QUẢ CỤM ÔN THI TS10 — CĐ' + escapeHtml(s.topic) + ' (Lv' + s.level + ')</h2>' +
    '<div style="font-size:36px;font-weight:900;color:' + (r.passed60 ? '#16a34a' : '#dc2626') + ';">' + s.correctHashes.length + ' / ' + s.items.length + ' (' + (r.pct || 0) + '%)</div>' +
    '<div class="neo-card" style="background:' + (r.passed60 ? '#f0fdf4;border-color:#16a34a;color:#14532d;' : '#fef2f2;border-color:#dc2626;color:#991b1b;') + 'font-size:13.5px;font-weight:900;margin:10px 0;">' + escapeHtml(r.message || 'Đã lưu kết quả!') + '</div>' +
    '<div class="grid-2"><button class="btn btn-yellow" data-act="ts10Start" data-t="' + escapeHtml(s.topic) + '" data-lv="' + s.level + '">🔁 LUYỆN TIẾP CĐ' + escapeHtml(s.topic) + '</button><button class="btn btn-blue" data-act="ts10BackHub">🎯 VỀ TRUNG TÂM TS10</button></div></div>';
}

function renderTs10Screen(root) {
  var inner = Ts10State.loading ? '<div class="neo-card" style="text-align:center;padding:28px;font-weight:900;">⏳ Đang tải kho chuyên đề TS10 TP.HCM 2027...</div>'
    : (Ts10State.view === 'play' ? renderTs10PlayHtml_() : (Ts10State.view === 'result' ? renderTs10ResultHtml_() : renderTs10HubHtml_()));
  root.innerHTML = buildImpersonateBarHtml() + '<div class="royal-frame">' + buildStudyFrameHead_('<span class="pill" style="background:#dc2626;color:#fef08a;">🎯 TS10 TP.HCM 2027</span>') +
    '<div class="royal-body" style="background:#FFF8E6;">' + inner + '</div></div>';
  if (Ts10State.view === 'play' && Ts10State.session && Ts10State.session.checked) {
    setTimeout(function () { var mk = document.getElementById('s16Ts10EvMark'); if (mk && mk.scrollIntoView) mk.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
  }
}

async function startTs10Practice_(topicId, lvNum) {
  var tid = String(topicId || '01').padStart(2, '0'), lv = Math.max(1, Math.min(3, parseInt(lvNum, 10) || 1));
  if (!Ts10State.matrix) Ts10State.matrix = await fetchTs10Json_('matrix_hcm_2027.json');
  var meta = (Ts10State.matrix.topics || []).find(function (t) { return t.id === tid; });
  if (!meta) { AppUI.toast('Không tìm thấy chuyên đề ' + tid); return; }
  var data = await fetchTs10Json_(meta.file), all = Array.isArray(data.items) ? data.items.slice() : [];
  var byLv = all.filter(function (x) { return Number(x.level) === lv; });
  var pool = byLv.length ? byLv : all;
  if (!pool.length) { AppUI.toast('Chuyên đề này chưa có câu hỏi — hãy nạp file OCR qua 1_CLICK_XU_LY_OCR_TS10.bat!'); return; }
  var seen = {}; ((Ts10State.server && Ts10State.server.seenHashes) || []).forEach(function (h) { seen[h] = true; });
  pool.sort(function (a, b) { return (seen[a.q_hash] ? 1 : 0) - (seen[b.q_hash] ? 1 : 0); });
  Ts10State.session = { topic: tid, topicName: meta.name, level: lv, items: pool.slice(0, 10), idx: 0, checked: false, picked: '', userText: '', isRight: false, correctHashes: [], wrongItems: [], startMs: Date.now(), serverRes: null };
  Ts10State.view = 'play'; Ts10State.mobTab = 'q'; Ts10State.showTrans = false;
  renderCurrentScreen();
}

function gradeTs10Current_(userVal, isMcq) {
  var s = Ts10State.session; if (!s || s.checked) return;
  var q = s.items[s.idx], ok = false;
  if (isMcq) { s.picked = String(userVal || '').toUpperCase(); ok = s.picked === String(q.answer || '').toUpperCase(); }
  else {
    s.userText = String(userVal || '').trim();
    var acc = Array.isArray(q.accepted_answers) && q.accepted_answers.length ? q.accepted_answers : [q.answer];
    ok = acc.some(function (a) { return matchSmartFE(s.userText, a); });
  }
  s.checked = true; s.isRight = ok;
  if (ok) s.correctHashes.push(q.q_hash || q.id);
  else s.wrongItems.push({ q_hash: q.q_hash || q.id, id: q.id, prompt: q.prompt, answer: q.answer, trap_note: q.trap_note || '' });
  renderCurrentScreen();
}

async function finishTs10Batch_() {
  var s = Ts10State.session; if (!s) return;
  var dur = Math.max(1, Math.round((Date.now() - s.startMs) / 1000));
  AppUI.toast('⏳ Đang chấm cụm TS10 & cộng thưởng máy chủ...', 5000);
  var res = await ApiClient.post({
    mode: 'ts10Action', action: 'submitBatch', studentId: AppState.studentId,
    txId: 'TS10_' + AppState.studentId + '_' + s.startMs, topic: s.topic, level: s.level,
    totalCount: s.items.length, correctCount: s.correctHashes.length,
    correctHashes: s.correctHashes, wrongItems: s.wrongItems, durationSec: dur
  }, 25000);
  if (res && res.status === 'ok') {
    syncGoldAndInvFromRes(res);
    if (Ts10State.server) {
      Ts10State.server.daily = res.daily; Ts10State.server.bbCount = res.bbCount; Ts10State.server.bb = res.bb;
      Ts10State.server.missions = res.missions; Ts10State.server.topicSummary = res.topicSummary;
    }
    s.serverRes = res; Ts10State.view = 'result';
    if (res.goldDelta > 0 && typeof spawnGoldCoinRain === 'function') spawnGoldCoinRain(12);
    renderCurrentScreen();
  } else { AppUI.toast((res && res.message) || 'Lỗi nộp bài TS10!'); }
}

async function handleTs10Click(act, el) {
  if (act === 'openTs10') { await enterTs10Hub(); return true; }
  if (act === 'ts10BackHub') { Ts10State.view = 'hub'; Ts10State.session = null; renderCurrentScreen(); return true; }
  if (act === 'ts10Start') { await startTs10Practice_(el.getAttribute('data-t'), el.getAttribute('data-lv')); return true; }
  if (act === 'ts10MobTab') { Ts10State.mobTab = el.getAttribute('data-tab') || 'q'; renderCurrentScreen(); return true; }
  if (act === 'ts10ToggleTrans') { Ts10State.showTrans = !Ts10State.showTrans; renderCurrentScreen(); return true; }
  if (act === 'ts10ScrollEv') {
    Ts10State.mobTab = 'p'; renderCurrentScreen();
    setTimeout(function () { var mk = document.getElementById('s16Ts10EvMark'); if (mk && mk.scrollIntoView) mk.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    return true;
  }
  if (act === 'ts10PickOpt') { gradeTs10Current_(el.getAttribute('data-lt'), true); return true; }
  if (act === 'ts10CheckInp') {
    var v = String((document.getElementById('s16Ts10Inp') || {}).value || '').trim();
    if (!v) { AppUI.toast('Hãy nhập đáp án trước khi kiểm tra!'); return true; }
    gradeTs10Current_(v, false); return true;
  }
  if (act === 'ts10Next') {
    var s = Ts10State.session; if (!s) return true;
    if (s.idx + 1 < s.items.length) { s.idx++; s.checked = false; s.picked = ''; s.userText = ''; s.isRight = false; Ts10State.mobTab = 'q'; renderCurrentScreen(); }
    else await finishTs10Batch_();
    return true;
  }
  if (act === 'ts10SaveMem') {
    var sM = Ts10State.session, qM = sM && sM.items[sM.idx]; if (!qM || !AppState.profile) return true;
    var box = JSON.parse(JSON.stringify(AppState.profile.memoryBox || { vocab: [], prep: [], wordform: [] }));
    var enVal = Array.isArray(qM.options) ? (qM.options[['A','B','C','D'].indexOf(String(qM.answer).toUpperCase())] || qM.answer) : qM.answer;
    var card = { vn: '[TS10 CĐ' + qM.topic + '] ' + String(qM.prompt || '').replace(/<[^>]+>/g, '').slice(0, 120), en: String(enVal || qM.answer), type: 'vocab', meaning: String(qM.trap_note || qM.explain_vi || '').slice(0, 160) };
    box.vocab = box.vocab || [];
    if (!box.vocab.some(function (x) { return x.vn === card.vn; })) box.vocab.push(card);
    var rM = await ApiClient.post({ mode: 'saveMemoryBox', studentId: AppState.studentId, memoryBox: box });
    if (rM && rM.status === 'ok') { AppState.profile.memoryBox = box; Ts10State.savedKeys[qM.q_hash] = true; AppUI.toast('❤️ Đã lưu câu TS10 vào Hộp Ký Ức!'); renderCurrentScreen(); }
    return true;
  }
  if (act === 'ts10ClearErr') {
    var qh = el.getAttribute('data-qh');
    var rC = await ApiClient.post({ mode: 'ts10Action', action: 'clearTopicError', studentId: AppState.studentId, qHash: qh });
    if (rC && rC.status === 'ok') { if (Ts10State.server) { Ts10State.server.bbCount = rC.bbCount; Ts10State.server.bb = rC.bb; } AppUI.toast(rC.message); renderCurrentScreen(); }
    return true;
  }
  return false;
}
