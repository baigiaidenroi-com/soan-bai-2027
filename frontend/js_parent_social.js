// =========================================================================
// FILE: js_parent_social.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-V8.3)
// MO TA: Hop Ky Uc, B2-C Level/Phrasal Verb, 4 Bang Phong Than, Ma Tran Vai
//        Phu, Bao Bai & Cam Nang Bi Tich, Thi Phi Huyen An & Hom Thu 2 chieu.
// =========================================================================

function formatCardEntryForList_(tp, w) {
  var cVn = String(w.vn || '').replace(/[\*~]/g, '').trim(), cEn = String(w.en || '').replace(/[\*~]/g, '').trim(), cMn = String(w.meaning || '').trim();
  if (tp === 'prep') {
    var hasGap = /(\.{3}|_{2,})/.test(cVn);
    var fullP = hasGap ? cVn.replace(/(\.{3}|_{2,})/g, cEn) : (cVn + ' ' + cEn);
    return { title: fullP, sub: cMn || '', speak: fullP };
  }
  if (tp === 'wordform' || cEn.indexOf('|') > -1) {
    var segs = cEn.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    var mps = cMn.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    var lines = segs.map(function (s, i) {
      var p = s.split(':'), pos = p.length > 1 ? ('[' + p[0].trim().toUpperCase() + '] ') : '', wd = (p.length > 1 ? p[1] : p[0]).trim();
      return pos + wd + (mps[i] ? (' — ' + mps[i]) : '');
    });
    var spk = segs.map(function (s) { return (s.indexOf(':') > -1 ? s.split(':')[1] : s).replace(/\([^)]*\)/g, '').trim(); }).join(', ');
    return { title: cVn.toUpperCase(), sub: lines.join(' · '), speak: spk };
  }
  return { title: cEn || cVn, sub: cVn + (cMn ? (' — ' + cMn) : ''), speak: cEn.replace(/\([^)]*\)/g, '').trim() };
}

function openMemoryBoxModal() {
  var mem = (AppState.profile && AppState.profile.memoryBox) || { vocab: [], prep: [], wordform: [] };
  var rows = [];
  ['vocab', 'prep', 'wordform'].forEach(function (tp) {
    (mem[tp] || []).forEach(function (w, idx) {
      var fm = formatCardEntryForList_(tp, w);
      rows.push('<div class="neo-card" style="padding:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div style="flex:1;min-width:180px;"><span class="pill" style="background:#facc15;font-size:10px;">' + tp.toUpperCase() + '</span> <b style="color:var(--blue);">' + escapeHtml(fm.title) + '</b>' + (fm.sub ? '<div style="font-size:12.5px;color:#334155;font-weight:700;margin-top:3px;line-height:1.45;">' + escapeHtml(fm.sub) + '</div>' : '') + '</div><div style="display:flex;gap:4px;"><button class="btn btn-sm btn-yellow" data-act="speakText" data-txt="' + escapeHtml(fm.speak) + '" data-acc="UK">🇬🇧 UK</button><button class="btn btn-sm btn-blue" data-act="speakText" data-txt="' + escapeHtml(fm.speak) + '" data-acc="US">🇺🇸 US</button><button class="btn btn-sm btn-red" data-act="delMem" data-tp="' + tp + '" data-idx="' + idx + '">XÓA</button></div></div>');
    });
  });
  AppUI.openModal('❤️ HỘP KÝ ỨC (' + rows.length + ' TỪ)', rows.join('') || '<div style="text-align:center;padding:20px;font-weight:800;color:var(--muted);">Chưa lưu từ nào! Hãy bấm biểu tượng ❤️ trên mặt sau Flashcard để lưu từ khó cần ôn nhé.</div>', '#fbcfe8', '#111', '');
}

function openVocabDictModal(mode) {
  var list = [];
  Object.keys(AppState.bank || {}).forEach(function (k) {
    (AppState.bank[k] || []).forEach(function (w) {
      var lv = String(w.cefr || 'B1').toUpperCase();
      if (mode === 'cefr' && (lv === 'B2' || lv === 'C1' || lv === 'C2' || lv === 'C')) list.push(w);
      if (mode === 'phrasal' && w.type === 'prep') list.push(w);
    });
  });
  var html = list.slice(0, 80).map(function (w) {
    var fm = formatCardEntryForList_(w.type || 'vocab', w);
    return '<div class="neo-card" style="padding:10px;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><div style="flex:1;min-width:180px;"><b style="color:var(--blue);font-size:14px;">' + escapeHtml(fm.title) + '</b> <span class="pill" style="background:#fef08a;font-size:10px;">' + escapeHtml(w.cefr || 'B2') + '</span>' + (fm.sub ? '<div style="font-size:12.5px;color:#334155;font-weight:700;margin-top:3px;">' + escapeHtml(fm.sub) + '</div>' : '') + '</div><div style="display:flex;gap:4px;"><button class="btn btn-sm btn-yellow" data-act="speakText" data-txt="' + escapeHtml(fm.speak) + '" data-acc="UK">🇬🇧 UK</button><button class="btn btn-sm btn-blue" data-act="speakText" data-txt="' + escapeHtml(fm.speak) + '" data-acc="US">🇺🇸 US</button></div></div>' + (w.examples ? '<div style="font-size:12px;color:var(--muted);margin-top:6px;border-top:1px dashed #cbd5e1;padding-top:6px;">' + escapeHtml(w.examples).replace(/\n/g, '<br>') + '</div>' : '') + '</div>';
  }).join('') || '<div style="text-align:center;padding:20px;font-weight:800;">Chưa có dữ liệu từ vựng trong mục này!</div>';
  AppUI.openModal(mode === 'cefr' ? 'TỪ VỰNG B2 - C LEVEL (' + list.length + ' TỪ)' : 'TỪ ĐIỂN GIỚI TỪ & PHRASAL VERB (' + list.length + ' CỤM)', html, mode === 'cefr' ? '#facc15' : '#2563eb', mode === 'cefr' ? '#111' : '#fff', '');
}

async function openLeaderboardModal(tabName) {
  var tab = tabName || 'bxh';
  var dc = AppState.dashboardCache || {}, isPv = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
  var bar = '<div class="grid-2" style="margin-bottom:10px;">' +
    '<button class="btn btn-sm ' + (tab === 'bxh' ? 'btn-yellow' : 'btn-dark') + '" data-act="lbTab" data-tab="bxh">🏆 4 BẢNG PHONG THẦN</button>' +
    '<button class="btn btn-sm ' + (tab === 'social' ? 'btn-blue' : 'btn-dark') + '" data-act="lbTab" data-tab="social">🗞️ THỊ PHI &amp; HUYỀN ÁN</button></div>';
  var body = '';
  if (tab === 'social') {
    if (!AppState.globalContent) { try { var r = await ApiClient.get('getGlobalContent', {}); if (r && r.status === 'ok') AppState.globalContent = r; } catch (e) {} }
    var stories = (AppState.globalContent && AppState.globalContent.stories) || [], th = dc.tuHuyet || [];
    body = '<div class="neo-card"><b>TỬ HUYỆT LỚP HỌC</b>' + (isPv ? '<div style="font-size:12.5px;color:#475569;font-weight:700;margin-top:4px;">🔒 Thống kê Tử Huyệt toàn lớp sẽ tự cập nhật sau ngày Khai Trương chính thức!</div>' : (th.length ? th.map(function (t) { return '<div style="font-size:12px;color:#b91c1c;font-weight:800;margin-top:5px;">• ' + escapeHtml(t) + '</div>'; }).join('') : '<div style="font-size:12px;">Chưa có thống kê.</div>')) + '</div>' +
      '<div class="neo-card"><b>HUYỀN ÁN CỐT TRUYỆN HOÀNG CUNG</b>' + (stories.length ? stories.map(function (s) { return '<div style="margin-top:6px;padding:8px;background:#fffbeb;border:2px solid #b45309;border-radius:8px;font-size:12px;"><b>' + escapeHtml(s.group + ' — ' + s.title) + ':</b> ' + escapeHtml(s.body) + '</div>'; }).join('') : '<div style="font-size:12px;">Chưa có chương mới.</div>') + '</div>';
  } else if (isPv) {
    body = '<div class="neo-card" style="background:#fef9c3;border-color:#d97706;text-align:center;font-size:13.5px;font-weight:800;color:#9a3412;">🔒 4 Bảng Phong Thần (Học Bá · Bộ Não 10đ · Kiên Trì · Chữa Lành) sẽ mở công khai vào ngày Khai Trương!<br><span style="font-size:12px;color:#475569;">Bạn có thể bấm Tab <b>🗞️ THỊ PHI &amp; HUYỀN ÁN</b> ở trên để đọc cốt truyện Hoàng Cung nhé!</span></div>';
  } else {
    var sec = function (imgN, title, arr, fmt) {
      return '<div class="neo-card"><div style="display:flex;align-items:center;gap:7px;margin-bottom:4px;">' + (typeof s16ArtImg === 'function' ? s16ArtImg(imgN, 'bxh-med-ic', title, '🏆') : '') + '<b style="color:var(--blue);">' + title + '</b></div>' + ((arr && arr.length) ? arr.map(function (u, i) {
        return '<div style="display:flex;justify-content:space-between;padding:5px 0;border-top:1px dashed #cbd5e1;font-size:12px;font-weight:800;"><span>#' + (i + 1) + ' ' + escapeHtml(u.name) + '</span><span style="color:var(--red);">' + escapeHtml(fmt(u)) + '</span></div>';
      }).join('') : '<div style="font-size:12px;color:var(--muted);margin-top:4px;">Chưa có dữ liệu.</div>') + '</div>';
    };
    body = sec('bxh_1_hocba', '1. HỌC BÁ HOÀNG GIA (TỔNG ĐIỂM L1)', dc.bxh1, function (u) { return u.l1Sum + 'đ'; }) +
      sec('bxh_2_bonao', '2. BỘ NÃO HOÀN MỸ (SỐ BÀI 10Đ)', dc.bxh2, function (u) { return u.perfCnt + ' bài 10đ'; }) +
      sec('bxh_3_kientri', '3. HẢO HÁN KIÊN TRÌ (LƯỢT HỌC)', dc.bxh3, function (u) { return u.sessions + ' lượt'; }) +
      sec('bxh_4_chualanh', '4. BẬC THẦY CHỮA LÀNH (SỬA SỔ ĐEN)', dc.bxh4, function (u) { return u.fixedCnt + ' từ'; }) +
      '<div style="text-align:center;font-size:11px;color:var(--muted);font-weight:800;">Cập nhật: ' + escapeHtml(dc.lastUpdate || 'Mới đây') + '</div>';
  }
  AppUI.openModal('🏆 BẢNG PHONG THẦN & THỊ PHI', bar + body, '#facc15', '#111', '');
}

function openVaiPhuModal() {
  var stus = (AppState.students || []).filter(function (s) { return s.id !== 'T11' && s.status === 'ACTIVE'; });
  var doneMap = (AppState.dashboardCache && AppState.dashboardCache.classSummary && AppState.dashboardCache.classSummary.attendanceDoneMap) || {};
  var tgtU = AppState.targetUnit || 1;
  var cols = [{ s: 'wordform', p: 1, n: 'WF1' }, { s: 'wordform', p: 2, n: 'WF2' }, { s: 'vocab', p: 1, n: 'TV1' }, { s: 'vocab', p: 2, n: 'TV2' }, { s: 'prep', p: 1, n: 'PR1' }, { s: 'prep', p: 2, n: 'PR2' }];
  var rows = stus.map(function (st) {
    var cells = cols.map(function (c) {
      var ok = !!doneMap[st.id + '|' + c.s + '|Unit ' + tgtU + ' - P' + c.p];
      return '<td style="background:' + (ok ? '#dcfce7' : '#fef2f2') + ';">' + (ok ? 'XONG' : 'THIẾU') + '</td>';
    }).join('');
    return '<tr><td style="text-align:left;"><b>' + escapeHtml(st.name) + '</b></td>' + cells + '</tr>';
  }).join('') || '<tr><td colspan="7">Chưa có dữ liệu điểm danh lớp.</td></tr>';
  var html = '<div style="font-size:12px;font-weight:800;margin-bottom:8px;">Tiến độ hoàn thành 6 phần của Unit ' + tgtU + ' toàn lớp:</div>' +
    '<div class="tbl-wrap"><table class="s16-tbl"><thead><tr><th>Học Sinh</th><th>WF1</th><th>WF2</th><th>TV1</th><th>TV2</th><th>PR1</th><th>PR2</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  AppUI.openModal('BẢNG VAI PHỤ MỜ NHẠT (UNIT ' + tgtU + ')', html, '#f97316', '#111', '');
}

async function openBaoBaiBiTichModal() {
  if (!AppState.globalContent) {
    try { var r = await ApiClient.get('getGlobalContent', {}); if (r && r.status === 'ok') AppState.globalContent = r; } catch (e) {}
  }
  var faqs = (AppState.globalContent && AppState.globalContent.faq) || [];
  var guideAtoZ = (typeof renderFullGuideAtoZHtml === 'function') ? renderFullGuideAtoZHtml() : '';
  var charterBtn = '<div class="neo-card" style="background:linear-gradient(135deg,#dcfce7,#fef9c3);border-color:#16a34a;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div style="font-size:13px;font-weight:900;color:#14532d;">🛡️ HIẾN CHƯƠNG NHÂN VĂN — 10 CAM KẾT BẢO VỆ &amp; CÔNG BẰNG HỌC SINH</div><button class="btn btn-sm btn-green" data-act="openCharter">🛡️ ĐỌC 10 CAM KẾT</button></div>';
  var html = charterBtn + '<div class="neo-card" style="background:#eff6ff;"><b>LỊCH BÁO BÀI LỚP ' + escapeHtml(AppState.grade) + '</b><div style="white-space:pre-wrap;font-size:13px;margin-top:6px;">' + escapeHtml(AppState.baoBai || 'Chưa có thông báo.') + '</div></div>' + guideAtoZ +
    '<div class="neo-card"><b>CẨM NANG BÍ TÍCH PHỤ HUYNH &amp; HỌC SINH</b>' + faqs.map(function (f) {
      return '<details style="margin-top:8px;border:2px solid #111;border-radius:8px;padding:8px;"><summary style="font-weight:900;cursor:pointer;font-size:13px;">' + escapeHtml(f.title) + '</summary><div style="margin-top:6px;font-size:12px;">' + escapeHtml(f.body).replace(/\n/g, '<br>') + '</div></details>';
    }).join('') + '</div>';
  AppUI.openModal('BÁO BÀI & CẨM NANG BÍ TÍCH', html, '#14b8a6', '#111', '');
}

async function openSocialModal() {
  if (!AppState.globalContent) {
    try { var r = await ApiClient.get('getGlobalContent', {}); if (r && r.status === 'ok') AppState.globalContent = r; } catch (e) {}
  }
  var stories = (AppState.globalContent && AppState.globalContent.stories) || [];
  var th = (AppState.dashboardCache && AppState.dashboardCache.tuHuyet) || [];
  var isPvS = typeof isStudentPreviewMode === 'function' && isStudentPreviewMode();
  var html = '<div class="neo-card"><b>TỬ HUYỆT LỚP HỌC</b>' + (isPvS ? '<div style="font-size:12.5px;color:#475569;font-weight:700;margin-top:4px;">🔒 Thống kê Tử Huyệt toàn lớp sẽ tự cập nhật sau ngày Khai Trương chính thức!</div>' : (th.length ? th.map(function (t) { return '<div style="font-size:12px;color:#b91c1c;font-weight:800;margin-top:5px;">• ' + escapeHtml(t) + '</div>'; }).join('') : '<div style="font-size:12px;">Chưa có thống kê.</div>')) + '</div>' +
    '<div class="neo-card"><b>HUYỀN ÁN CỐT TRUYỆN</b>' + (stories.length ? stories.map(function (s) { return '<div style="margin-top:6px;padding:8px;background:#fffbeb;border:2px solid #b45309;border-radius:8px;font-size:12px;"><b>' + escapeHtml(s.group + ' — ' + s.title) + ':</b> ' + escapeHtml(s.body) + '</div>'; }).join('') : '<div style="font-size:12px;">Chưa có chương mới.</div>') + '</div>';
  AppUI.openModal('THỊ PHI CÁC & HUYỀN ÁN', html, '#60a5fa', '#111', '');
}

async function openMailModal() {
  if (AppState._pvpPromise) await AppState._pvpPromise;
  var inbox = (AppState.pvpState && AppState.pvpState.inbox) || [];
  ApiClient.post({ mode: 'communityAction', action: 'markMailSeen', studentId: AppState.studentId }).catch(function () {});
  var list = inbox.map(function (m) {
    return '<div style="margin-bottom:8px;padding:9px;border:2px solid #111;border-radius:9px;background:' + (m.fromTeacher ? '#fef08a' : '#fff') + ';font-size:12px;"><b>' + (m.fromTeacher ? 'THÁI PHÓ' : 'BẠN') + '</b> <small>(' + escapeHtml(m.time) + ')</small><div style="margin-top:4px;font-weight:700;">' + escapeHtml(m.reply || m.msg) + '</div></div>';
  }).join('') || '<div style="text-align:center;color:var(--muted);padding:16px;">Hòm thư đang trống.</div>';
  var foot = '<input id="s16MailInp" class="inp" style="flex:1;padding:8px;font-size:13px;" placeholder="Gõ lời nhắn gửi Thầy..."><button class="btn btn-sm btn-red" data-act="sendMail">GỬI THƯ</button>';
  AppUI.openModal('HÒM THƯ BÍ MẬT', list, '#dc2626', '#fff', foot);
}
