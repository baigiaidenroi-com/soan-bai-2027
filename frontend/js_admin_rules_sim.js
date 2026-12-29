// =========================================================================
// FILE: js_admin_rules_sim.js | DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-V8.3)
// MO TA: Trung Tam Admin 5 Tab (Phan 2/2): Tab 3 Luat 7 Ngan Accordion + EV
//        Realtime + Quay Thien Co, Tab 4 Phong Thi Nghiem 6 Si Tu Mau E2E,
//        Tab 5 Cong 1-Click GitHub + Rollback 10s + Chuyen giao HK2 & Su kien.
// =========================================================================

function calcEvLocal_(r) {
  var cost = Math.max(1, parseFloat(r.KEY_ROYAL_COST) || 2400);
  var ev = 0.10 * 1200 + 0.01 * 6000;
  var pct = Math.round((ev / cost) * 1000) / 10;
  return { cost: cost, ev: Math.round(ev), pct: pct, burn: Math.round((100 - pct) * 10) / 10, safe: pct <= 95 };
}

function renderEvBarHtml_() {
  var r = AdminState.rulesDraft || {}, st = calcEvLocal_(r);
  var dirty = Object.keys(r).filter(function (k) { return String(r[k]) !== String(AdminState.rulesOrig[k]); }).length;
  var bg = st.safe ? '#dcfce7;border-color:#16a34a;color:#166534;' : '#fef2f2;border-color:#dc2626;color:#b91c1c;';
  var msg = st.safe
    ? ('CHỐNG LẠM PHÁT AN TOÀN: Rương Nhiệm Vụ thu ' + st.cost + 'V / Trả trung bình ' + st.ev + 'V (EV = ' + st.pct + '% — Đốt ròng ' + st.burn + '%)')
    : ('CẢNH BÁO LẠM PHÁT! EV Rương Nhiệm Vụ đang là ' + st.pct + '% (> 95%) — hệ thống sẽ in thêm Vàng!');
  return '<div id="s16EvBar" class="neo-card" style="background:' + bg + 'font-size:12px;font-weight:900;padding:9px 12px;">' + msg + (dirty ? (' | Đang sửa: ' + dirty + ' mục chưa lưu') : ' | Đã đồng bộ') + '</div>';
}

// TAB 3: BANG TINH CHINH 133 THONG SO DANG 7 NGAN ACCORDION
function renderAdmTabRules_() {
  if (!AdminState.rulesSchema) return '<div class="neo-card" style="text-align:center;padding:20px;font-weight:800;">Đang tải 7 ngăn cấu hình thông số động...</div>';
  var q = stripVN(AdminState.rulesSearch).trim();
  var accHtml = AdminState.rulesSchema.map(function (g) {
    var items = (g.items || []).filter(function (it) {
      return !q || stripVN(it.n).indexOf(q) > -1 || stripVN(it.k).indexOf(q) > -1 || stripVN(g.title).indexOf(q) > -1;
    });
    if (!items.length) return '';
    var isOpen = !!q || (AdminState.rulesOpen[g.id] !== undefined ? !!AdminState.rulesOpen[g.id] : !!g.pending);
    var body = isOpen ? ('<div class="acc-body">' + items.map(function (it) {
      var val = AdminState.rulesDraft[it.k] !== undefined ? AdminState.rulesDraft[it.k] : it.d;
      var dirty = String(val) !== String(AdminState.rulesOrig[it.k]);
      var ctrl = it.t === 'bool'
        ? '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" data-chg="ruleBool" data-k="' + it.k + '" ' + (Number(val) !== 0 ? 'checked' : '') + ' style="width:19px;height:19px;"><span class="pill" style="background:' + (Number(val) !== 0 ? '#16a34a;color:#fff;' : '#64748b;color:#fff;') + '">' + (Number(val) !== 0 ? 'BẬT' : 'TẮT') + '</span></label>'
        : (it.t === 'str' ? '<div style="display:flex;align-items:center;gap:5px;"><input type="text" class="inp" data-in="ruleStr" data-k="' + it.k + '" value="' + escapeHtml(val) + '" style="width:118px;padding:5px 7px;font-size:12px;text-align:center;"><span style="font-size:11px;font-weight:800;color:var(--muted);">' + escapeHtml(it.u) + '</span></div>'
        : '<div style="display:flex;align-items:center;gap:5px;"><input type="number" class="inp" data-in="ruleNum" data-k="' + it.k + '" value="' + val + '" min="' + it.min + '" max="' + it.max + '" step="' + it.st + '" style="width:96px;padding:5px 7px;font-size:13px;text-align:right;"><span style="font-size:11px;font-weight:800;color:var(--muted);">' + escapeHtml(it.u) + '</span></div>');
      return '<div style="background:' + (dirty ? '#fffbeb' : '#fff') + ';border:2px solid ' + (dirty ? '#d97706' : '#cbd5e1') + ';border-radius:8px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;color:#111;">' +
        '<div style="flex:1;min-width:0;"><div style="font-size:12px;font-weight:800;">' + escapeHtml(it.n) + '</div><div style="font-size:10px;color:#64748b;">' + it.k + ' | Gốc: ' + (it.t === 'bool' ? (it.d ? 'BẬT' : 'TẮT') : it.d) + '</div></div>' + ctrl + '</div>';
    }).join('') + '</div>') : '';
    return '<div class="acc-wrap"><div class="acc-head" style="background:' + g.color + ';" data-act="admAccToggle" data-id="' + g.id + '"><span>' + escapeHtml(g.title) + ' (' + items.length + ')</span><span>' + (isOpen ? '▲ THU GỌN' : '▼ MỞ RA') + '</span></div>' + body + '</div>';
  }).join('');

  var pendG = (AdminState.rulesSchema || []).find(function (x) { return x.pending; });
  var pendBox = pendG ? '<div class="pending-banner"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><b>⚠️ CÁC CON SỐ CHƯA CHỐT — CẦN THẦY DUYỆT (' + pendG.items.length + ' MỤC)</b><button class="btn btn-sm btn-red" data-act="admJumpPending">MỞ NGĂN CHƯA CHỐT</button></div><div style="font-size:12px;font-weight:700;margin-top:4px;">Gồm: Lì Xì Khai Xuân Dương Vàng, 3 Chặng Hoàn Lương Âm Vàng, Tỷ giá quy đổi VNĐ dự kiến &amp; Thưởng Báo Lỗi 1 Chạm. Mọi giá vật phẩm / VIP / Đặc Quyền bên dưới sửa xong bấm <b>[LƯU &amp; ÁP DỤNG NGAY]</b> là có hiệu lực tức thì!</div></div>' : '';
  return pendBox + '<div class="neo-card">' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
        '<b style="font-size:13px;">' + Object.keys(AdminState.rulesDraft || {}).length + ' THÔNG SỐ ĐỘNG PHÂN NHÓM KHOA HỌC (ÁP DỤNG TỨC THÌ 4 KHỐI)</b>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button class="btn btn-sm btn-yellow" data-act="admRulesReset">MẶC ĐỊNH</button>' +
          '<button class="btn btn-sm btn-purple" data-act="admDrawLotto">KHAI BẢNG THIÊN CƠ</button>' +
          '<button class="btn btn-sm btn-green" data-act="admRulesSave">LƯU &amp; ÁP DỤNG NGAY</button>' +
        '</div></div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<input class="inp" data-in="admRuleSearch" value="' + escapeHtml(AdminState.rulesSearch) + '" style="flex:1;min-width:170px;padding:7px 10px;font-size:12px;" placeholder="Tìm nhanh thông số (thuế, hút vàng, rương, combo...)">' +
        '<button class="btn btn-sm" data-act="admAccAll" data-open="1">MỞ HẾT</button>' +
        '<button class="btn btn-sm" data-act="admAccAll" data-open="0">ĐÓNG GỌN</button>' +
      '</div></div>' + renderEvBarHtml_() + accHtml;
}

// TAB 4: PHONG THI NGHIEM TRUC QUAN E2E (10 CHANG SIEU NHANH + 2 LOG RIENG BIET)
function renderAdmTabSim_() {
  var sim = AdminState.simResult, p1 = AdminState.p1Result;
  var canImp = AdminState.simExists || !!(sim && sim.keptForInspect);
  var simBtns = [
    { id: 'SIM_01', n: 'SIM_01 Phú Hào Học Bá' }, { id: 'SIM_02', n: 'SIM_02 Cao Thủ Lôi Đài' },
    { id: 'SIM_03', n: 'SIM_03 Nạn Nhân Ẩn Danh' }, { id: 'SIM_04', n: 'SIM_04 Đôi Bạn Song Tu' },
    { id: 'SIM_05', n: 'SIM_05 Âm Vàng Hoàn Lương' }, { id: 'SIM_06', n: 'SIM_06 Ví Bảo Hộ & Gian Lận' }
  ];
  var impPanel = '<div class="neo-card" style="background:' + (canImp ? '#fef9c3;border-color:#b45309;' : '#f8fafc;border-style:dashed;') + '">' +
    '<div style="font-weight:900;font-size:13px;margin-bottom:8px;color:' + (canImp ? '#78350f' : '#475569') + ';">' +
    (canImp ? '6 NÚT HÓA THÂN TEST THẬT (Đã mở tương tác 100%: mua đồ, ném bùa chọn bạn, quay rương, thi thật thoải mái!):' : '6 NÚT TÍM HÓA THÂN (SIM_01..SIM_06) SẼ SÁNG LÊN NGAY SAU KHI BẤM NÚT XANH LÁ SỐ 1:') + '</div>' +
    '<div class="grid-3">' + simBtns.map(function (b) {
      return '<button class="btn btn-sm ' + (canImp ? 'btn-purple' : 'btn-disabled') + '" ' + (canImp ? ('data-act="admImp" data-id="' + b.id + '"') : 'disabled') + '>' + b.n + '</button>';
    }).join('') + '</div></div>';

  var doneCnt = (sim && sim.steps) ? sim.steps.length : 0, pctVal = Math.min(100, Math.round((doneCnt / 48) * 100));
  var progPanel = AdminState.simRunning ? ('<div class="neo-card" style="background:#fef08a;border-color:#b45309;">' +
    '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13px;font-weight:900;color:#78350f;"><span>⏳ ' + escapeHtml(AdminState.simStatusText || 'Đang khởi chạy...') + '</span><span>Đã xong: <b>' + doneCnt + '/48</b> • <b id="s16SimClock">Đang chạy...</b></span></div>' +
    '<div class="prog-track"><div class="prog-fill" style="width:' + pctVal + '%;"></div></div></div>')
    : ((sim && sim.total) ? ('<div class="neo-card" style="background:' + (sim.failed === 0 ? '#dcfce7;border-color:#16a34a;color:#166534;' : '#fef2f2;border-color:#dc2626;color:#991b1b;') + 'font-size:13px;font-weight:900;">' + (sim.failed === 0 ? '✅ LAB ĐÃ CHẠY XONG HOÀN TẤT 100%: ' : '⚠️ LAB ĐÃ CHẠY XONG: ') + sim.passed + '/' + sim.total + ' ĐẠT (' + Math.round((sim.durationMs || 0) / 1000) + 's) — Xem chi tiết ngay bảng bên dưới hoặc bấm [📥 TẢI ALL LOG] góc trên!</div>') : '');

  var stepRows = (sim && sim.steps && sim.steps.length) ? sim.steps.map(function (s, i) {
    return '<tr style="background:' + (s.ok ? '#f0fdf4' : '#fef2f2') + ';"><td>' + (i + 1) + '</td><td><b>' + escapeHtml(s.actor) + '</b></td><td style="text-align:left;"><b>' + escapeHtml(s.name) + '</b></td><td style="text-align:left;font-size:12px;">' + escapeHtml(s.result) + '</td><td><span class="pill" style="background:' + (s.ok ? '#16a34a;color:#fff;' : '#dc2626;color:#fff;') + '">' + (s.ok ? 'ĐẠT' : 'LỖI') + '</span></td></tr>';
  }).join('') : '<tr><td colspan="5" style="padding:14px;color:var(--muted);">Chưa có dữ liệu. Bấm nút Xanh Lá số 1 (tự xóa log cũ &amp; chạy mượt 10 chặng không bao giờ timeout).</td></tr>';

  var p1Box = '<div class="neo-card" style="background:#eff6ff;border-color:#2563eb;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;"><b>HỘP LOG RIÊNG #1 — SMOKE TEST LÕI (8 MỤC)' + (p1 ? (': ' + p1.passed + '/' + p1.total + ' ĐẠT (' + p1.durationMs + 'ms)') : '') + '</b>' +
    '<div style="display:flex;gap:6px;align-items:center;"><small style="color:var(--muted);font-weight:800;">Gom chung vào nút [📥 TẢI ALL LOG] góc trên</small><button class="btn btn-sm btn-blue" ' + (AdminState.p1Running ? 'disabled' : '') + ' data-act="admRunP1">' + (AdminState.p1Running ? 'ĐANG CHẠY...' : 'CHẠY 8 SMOKE TEST') + '</button></div></div>' +
    (p1 ? (p1.checks || []).map(function (c) { return '<div style="font-size:12px;margin-top:3px;font-weight:700;color:' + (c.ok ? '#166534' : '#b91c1c') + ';">[' + (c.ok ? 'ĐẠT' : 'LỖI') + '] ' + escapeHtml(c.name + ' => ' + c.detail) + '</div>'; }).join('') : '<div style="font-size:12px;color:var(--muted);">Bấm "CHẠY 8 SMOKE TEST" để kiểm tra lõi Schema, Khóa khối, Điểm danh, Thuế &amp; Ledger.</div>') + '</div>';

  var pendG = (AdminState.rulesSchema || []).find(function (x) { return x.pending; });
  var pendBox = pendG ? '<div class="pending-banner"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><b>⚠️ CÁC CON SỐ CHƯA CHỐT — CẦN THẦY DUYỆT (' + pendG.items.length + ' MỤC)</b><button class="btn btn-sm btn-red" data-act="admJumpPending">MỞ NGĂN CHƯA CHỐT</button></div><div style="font-size:12px;font-weight:700;margin-top:4px;">Gồm: Lì Xì Khai Xuân Dương Vàng, 3 Chặng Hoàn Lương Âm Vàng, Tỷ giá quy đổi VNĐ dự kiến &amp; Thưởng Báo Lỗi 1 Chạm. Mọi giá vật phẩm / VIP / Đặc Quyền bên dưới sửa xong bấm <b>[LƯU &amp; ÁP DỤNG NGAY]</b> là có hiệu lực tức thì!</div></div>' : '';
  return pendBox + '<div class="neo-card">' +
      '<div style="font-weight:900;font-size:14px;margin-bottom:8px;">PHÒNG THÍ NGHIỆM TRỰC QUAN E2E — LAB 48 KỊCH BẢN TOÀN DIỆN (14 CHẶNG)</div>' +
      '<div class="grid-3">' +
        '<button class="btn btn-green" ' + (AdminState.simRunning ? 'disabled' : '') + ' data-act="admRunSim">' + (AdminState.simRunning ? '⏳ ĐANG CHẠY 14 CHẶNG...' : '1. CHẠY 48 KỊCH BẢN (AUTO)') + '</button>' +
        '<button class="btn btn-blue" ' + (AdminState.simRunning ? 'disabled' : '') + ' data-act="admSeedDemo">🚀 2. NẠP FULL DATA DEMO (8 CHẶNG)</button>' +
        '<button class="btn btn-red" data-act="admCleanSim">3. DỌN SẠCH 6 SIM MẪU</button>' +
      '</div></div>' + progPanel + (typeof renderBetaCoverageHtml === 'function' ? renderBetaCoverageHtml() : '') + (typeof renderRealPersonasPanelHtml === 'function' ? renderRealPersonasPanelHtml() : '') + impPanel +
    '<div class="neo-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;"><b>HỘP LOG RIÊNG #2 — 48 KỊCH BẢN TOÀN DIỆN (' + escapeHtml(S16_CONFIG.CLIENT_VERSION) + ')' + (sim && sim.total ? (' • ' + sim.passed + '/' + sim.total + ' ĐẠT (' + Math.round(sim.durationMs / 1000) + 's)') : '') + '</b><small style="color:var(--muted);font-weight:800;">Gom chung vào nút [📥 TẢI ALL LOG] góc trên</small></div>' +
      '<div class="tbl-wrap" style="max-height:56vh;overflow-y:auto;"><table class="s16-tbl"><thead><tr><th>#</th><th>Nhân Vật</th><th>Kịch Bản</th><th>Kết Quả Thực Tế Trên Sheet</th><th>Trạng Thái</th></tr></thead><tbody>' + stepRows + '</tbody></table></div></div>' + p1Box;
}

// TAB 5: CONG 1-CLICK GITHUB + TO CHUC CAY THU MUC [app TRA BAI NEW 2k7] & HK2
function renderAdmTabDeploy_() {
  var pf = AdminState.preflight, ready = !!(pf && pf.readyForLive), ws = AdminState.wsResult;
  var pfHtml = pf ? '<div class="neo-card" style="background:' + (ready ? '#dcfce7;border-color:#16a34a;color:#166534;' : '#fef2f2;border-color:#dc2626;color:#b91c1c;') + 'font-weight:900;font-size:13px;">' + (ready ? 'ĐẠT CHUẨN 100% — ĐÃ MỞ KHÓA NÚT PHÁT HÀNH LÊN LIVE!' : 'CHƯA ĐẠT PRE-FLIGHT! Kiểm tra lại lỗi bên dưới.') + '<div style="font-size:12px;margin-top:4px;">' + escapeHtml(pf.summary) + '</div></div>' : '';
  var wsHtml = ws ? '<div class="neo-card" style="background:#dcfce7;border-color:#16a34a;color:#166534;font-weight:800;font-size:13px;">' + escapeHtml(ws.message) + '<div style="margin-top:4px;font-size:12px;">' + escapeHtml(ws.summary) + '</div>' + (ws.folderUrl ? '<div style="margin-top:8px;"><a href="' + escapeHtml(ws.folderUrl) + '" target="_blank" class="btn btn-sm btn-green" style="text-decoration:none;">MỞ THƯ MỤC [app TRA BAI NEW 2k7] TRÊN DRIVE</a></div>' : '') + '</div>' : '';

  return (typeof renderSecretVaultHtml === 'function' ? renderSecretVaultHtml() : '') + (typeof renderCacheAndCheckpointHtml === 'function' ? renderCacheAndCheckpointHtml() : '') + (typeof renderMigrationCenterHtml === 'function' ? renderMigrationCenterHtml() : '') + '<div class="neo-card" style="border-color:#16a34a;">' +
      '<div style="font-weight:900;font-size:14px;color:#166534;margin-bottom:6px;">1-CLICK TẠO CÂY THƯ MỤC [app TRA BAI NEW 2k7] &amp; ĐỦ 5 KHO DỮ LIỆU (SANDBOX + LIVE 6-9)</div>' +
      '<div style="font-size:12px;color:var(--muted);font-weight:700;margin-bottom:10px;">Tự động tạo thư mục gốc <b>app TRA BAI NEW 2k7</b> chia 5 ngăn khoa học (00_MASTER_BRAIN, 01_SANDBOX_THU_NGHIEM, 02_DATA_LIVE_HK2, 03_ARCHIVE, 04_JSON_VAULT), gom Master Brain &amp; Sandbox vào đúng chỗ và tạo đủ 4 file Live Khối 6-9. Nếu dán link Sheet HK1 cũ vào các ô bên dưới, máy tự hút danh sách HS, giữ Vàng &gt;= 0 (âm về 0) và xóa sạch Balo!</div>' +
      '<div class="grid-2" style="margin-bottom:8px;">' +
        '<input id="admWsSeason" class="inp" style="padding:8px;font-size:13px;" value="HK2_2026_2027" placeholder="Mã Học Kỳ (VD: HK2_2026_2027)">' +
        '<input id="admWsL6" class="inp" style="padding:8px;font-size:12px;" placeholder="Link/ID Sheet HK1 cũ Khối 6 (bỏ trống nếu tạo trắng)">' +
        '<input id="admWsL7" class="inp" style="padding:8px;font-size:12px;" placeholder="Link/ID Sheet HK1 cũ Khối 7 (bỏ trống nếu tạo trắng)">' +
        '<input id="admWsL8" class="inp" style="padding:8px;font-size:12px;" placeholder="Link/ID Sheet HK1 cũ Khối 8 (bỏ trống nếu tạo trắng)">' +
        '<input id="admWsL9" class="inp" style="padding:8px;font-size:12px;" placeholder="Link/ID Sheet HK1 cũ Khối 9 (bỏ trống nếu tạo trắng)">' +
      '</div>' +
      (AdminState.wsRunning ? '<div style="background:#fef08a;border:2px dashed #b45309;border-radius:8px;padding:9px;margin-bottom:8px;font-weight:900;color:#78350f;text-align:center;">' + escapeHtml(AdminState.wsStatusText || 'Đang xử lý...') + '</div>' : '') +
      '<div class="grid-3">' +
        '<button class="btn btn-green" ' + (AdminState.wsRunning ? 'disabled' : '') + ' data-act="admOrgWs">1. TỔ CHỨC THƯ MỤC &amp; HÚT DS HS (5 KHO)</button>' +
        '<button class="btn btn-blue" ' + (AdminState.wsRunning ? 'disabled' : '') + ' data-act="admImpVocab">2. HÚT TỪ VỰNG &amp; BÁO BÀI TỪ HK1 CŨ</button>' +
        '<button class="btn btn-disabled" disabled title="Đã khóa xóa Drive tự động theo Chính sách Audit R2">🔒 3. DỌN DRIVE (KHÓA AUDIT)</button>' +
      '</div>' +
    '</div>' + wsHtml +
    '<div class="neo-card">' +
      '<div style="font-weight:900;font-size:14px;color:var(--blue);margin-bottom:8px;">1-CLICK PHÁT HÀNH SANDBOX =&gt; LIVE GITHUB (KHÔNG KÉO THẢ TAY)</div>' +
      '<div class="grid-2" style="margin-bottom:10px;"><input id="admGhRepo" class="inp" style="padding:8px;font-size:13px;" value="' + escapeHtml(AdminState.ghRepo) + '" placeholder="Kho GitHub (VD: baigiaidenroi-com/tra-bai-chua-lanh)"><input id="admGhNote" class="inp" style="padding:8px;font-size:13px;" placeholder="Ghi chú bản phát hành"></div>' +
      '<div class="grid-3">' +
        '<button class="btn btn-blue" data-act="admPreflight">BƯỚC 1: KIỂM ĐỊNH PRE-FLIGHT</button>' +
        '<button class="btn btn-disabled" disabled title="Phát hành qua quy trình GitHub/Vercel sau nghiệm thu">🔒 BƯỚC 2: LÊN LIVE (KHÓA AUDIT)</button>' +
        '<button class="btn btn-disabled" disabled title="Quay lui qua GitHub/Vercel theo docs/QUAY_LUI.md">🔒 QUAY LÙI (KHÓA AUDIT)</button>' +
      '</div></div>' + pfHtml;
}

// BO XU LY SU KIEN TAP TRUNG CHO ADMIN (DUOC GOI TU js_router_events.js)
function handleAdminInput(target) {
  if (!target) return;
  var kind = target.getAttribute('data-in');
  if (kind === 'admRadSearch') { AdminState.radarSearch = target.value; renderCurrentScreen(); }
  else if (kind === 'admRuleSearch') { AdminState.rulesSearch = target.value; renderCurrentScreen(); }
  else if (kind === 'ruleNum') {
    var k = target.getAttribute('data-k'), v = parseFloat(target.value);
    if (!isNaN(v)) { AdminState.rulesDraft[k] = v; var bar = document.getElementById('s16EvBar'); if (bar) bar.outerHTML = renderEvBarHtml_(); }
  } else if (kind === 'ruleStr') {
    AdminState.rulesDraft[target.getAttribute('data-k')] = String(target.value || '').trim();
  }
}

function handleAdminChange(target) {
  if (!target || target.getAttribute('data-chg') !== 'ruleBool') return;
  var k = target.getAttribute('data-k');
  AdminState.rulesDraft[k] = target.checked ? 1 : 0;
  renderCurrentScreen();
}

async function handleAdminClick(act, el) {
  if (act === 'exitImp') { exitImpersonation(); return true; }
  if (act === 'admGrade') { AppState.grade = el.getAttribute('data-val'); AdminState.radar = null; if (typeof PenaltyState !== 'undefined') { PenaltyState.matrix = null; PenaltyState.unit = 0; } renderCurrentScreen(); loadAdminTabData(true); return true; }
  if (act === 'admPrivacy') { AdminState.privacy = !AdminState.privacy; renderCurrentScreen(); return true; }
  if (act === 'admRefresh') { loadAdminTabData(true); AppUI.toast('Đang làm mới số liệu...'); return true; }
  if (act === 'admTab') { AdminState.tab = el.getAttribute('data-val'); renderCurrentScreen(); loadAdminTabData(false); return true; }
  if (act === 'admRadMode') { AdminState.radarMode = AdminState.radarMode === 'DEADLINES' ? 'ALL6' : 'DEADLINES'; AdminState.radar = null; loadAdminTabData(true); return true; }
  if (act === 'admRadFilt') { AdminState.radarFilter = el.getAttribute('data-val'); renderCurrentScreen(); return true; }
  if (act === 'admCopyMiss') {
    var list = (AdminState.radar && AdminState.radar.students || []).filter(function (s) { return s.missCount > 0 || s.bbCount > 0; });
    var lines = ['DANH SACH DON DOC KHOI ' + AppState.grade].concat(list.map(function (s, i) { return (i + 1) + '. ' + s.id + ' - ' + s.name + ' | Thieu: ' + (s.missingList.join(', ') || 'Du') + ' | Hinh Bo: ' + s.bbCount + ' tu'; }));
    copyPlainText(lines.join('\n'), 'Đã copy Danh sách đôn đốc!'); return true;
  }
  if (act === 'admImp') { impersonateStudentReadOnly(AppState.grade, el.getAttribute('data-id')); return true; }
  if (act === 'admRemind') {
    var rId = el.getAttribute('data-id'), rNm = el.getAttribute('data-name');
    var msg = 'Chào ' + rNm + ', Thầy Tiến nhắc con hoàn thành sớm các bài còn thiếu và vào Hình Bộ phục thù trước hạn nhé!';
    AppUI.openModal('NHẮC BÀI 1-CLICK: ' + rId + ' — ' + rNm, '<textarea id="s16RemTxt" class="inp" style="height:100px;">' + escapeHtml(msg) + '</textarea>', '#dc2626', '#fff', '<button class="btn btn-sm btn-green" data-act="admCopyRem">COPY ZALO</button><button class="btn btn-sm btn-red" data-act="admSendRem" data-id="' + escapeHtml(rId) + '">GỬI HÒM THƯ APP</button>');
    return true;
  }
  if (act === 'admCopyRem') { copyPlainText((document.getElementById('s16RemTxt') || {}).value || '', 'Đã copy tin nhắc gửi Zalo!'); return true; }
  if (act === 'admSendRem') {
    var rS = await ApiClient.post({ mode: 'adminAction', cmd: 'sendNotice', studentId: el.getAttribute('data-id'), message: (document.getElementById('s16RemTxt') || {}).value || '' });
    AppUI.closeModal(); AppUI.toast((rS && rS.message) || 'Đã gửi!'); return true;
  }
  if (act === 'admAudit') {
    var rA = await ApiClient.get('adminAction', { cmd: 'auditLedger', studentIds: el.getAttribute('data-id') });
    var a0 = rA && rA.results && rA.results[0];
    if (a0) AppUI.alert('KIỂM TOÁN SỔ CÁI: ' + a0.studentId, 'Ví hiện tại: ' + fmtAdminGoldVnd_(a0.walletGold) + '\nTổng Ledger (' + a0.txCount + ' GD): ' + fmtAdminGoldVnd_(a0.ledgerSum) + '\nChênh lệch: ' + a0.diff + 'V => ' + (a0.matched ? 'KHỚP 100%!' : 'LỆCH SỔ!'));
    return true;
  }
  if (act === 'admUnlock') {
    var rU = await ApiClient.post({ mode: 'adminAction', cmd: 'unlockRevenge', studentId: el.getAttribute('data-id') });
    AppUI.toast((rU && rU.message) || 'Xong!'); return true;
  }
  if (act === 'admPin') {
    var rP = await ApiClient.get('adminAction', { cmd: 'getPinMessage', studentId: el.getAttribute('data-id') });
    if (rP && rP.status === 'ok') copyPlainText(rP.text, 'Đã copy mẫu tin nhắn Mã HS & PIN gửi Phụ Huynh!');
    return true;
  }
  if (act === 'admFleetSt') {
    var st = el.getAttribute('data-st'), all = el.getAttribute('data-all') === '1';
    if (!(await AppUI.confirm('CẦU DAO TỔNG', 'Chuyển ' + (all ? 'CẢ 4 KHỐI' : ('Khối ' + AppState.grade)) + ' sang trạng thái [' + st + ']?'))) return true;
    var rF = await ApiClient.post({ mode: 'adminAction', cmd: 'setFleetStatus', status: st, applyAll: all });
    AppUI.toast((rF && rF.message) || 'Xong!'); loadAdminTabData(true); return true;
  }
  if (act === 'admExec') {
    var rE = await ApiClient.post({ mode: 'adminAction', cmd: el.getAttribute('data-cmd') });
    AppUI.toast((rE && rE.message) || 'Đã thực thi!'); loadAdminTabData(true); return true;
  }
  if (act === 'admWordOut') {
    var rW = await ApiClient.get('adminAction', { cmd: 'exportWordOutline', limit: 40 });
    if (rW && rW.status === 'ok') AppUI.openModal('ĐỀ CƯƠNG ÔN THI (PLAIN TEXT -> DÁN MS WORD)', '<textarea id="s16WordBox" class="inp" style="height:340px;font-family:Consolas,monospace;font-size:12px;">' + escapeHtml(rW.plainText) + '</textarea>', '#7c3aed', '#fff', '<button class="btn btn-green" data-act="admCopyWord">COPY DÁN VÀO WORD</button>');
    return true;
  }
  if (act === 'admCopyWord') { copyPlainText((document.getElementById('s16WordBox') || {}).value || '', 'Đã copy Đề Cương (100% Văn bản thuần)! Dán thẳng vào MS Word.'); return true; }
  if (act === 'admSendMsg') {
    var rM = await ApiClient.post({ mode: 'adminAction', cmd: 'sendNotice', studentId: (document.getElementById('admMsgTarget') || {}).value, message: (document.getElementById('admMsgBody') || {}).value });
    AppUI.toast((rM && rM.message) || 'Đã gửi!'); return true;
  }
  if (act === 'admGold') {
    var gMode = el.getAttribute('data-mode'), tG = (document.getElementById('admGoldGrade') || {}).value || AppState.grade;
    var tId = String((document.getElementById('admGoldId') || {}).value || '').trim().toUpperCase(), amtV = (document.getElementById('admGoldAmt') || {}).value;
    var rsnV = (document.getElementById('admGoldReason') || {}).value || '';
    if (!tId || amtV === '') { AppUI.toast('Vui lòng nhập đủ Mã HS và Số Vàng!'); return true; }
    var gDisp = tG === 'AUTO' ? 'TỰ DÒ 4 KHỐI' : (tG === 'SANDBOX' ? 'KHỐI SANDBOX' : ('KHỐI ' + tG));
    if (!(await AppUI.confirm('XÁC NHẬN NGÂN KHỐ (' + gDisp + ')', (gMode === 'SET' ? 'SET VÀNG CỨNG thành ' : 'THƯỞNG / TRỪ ') + fmtAdminGoldVnd_(amtV) + ' cho [' + tId + '] tại ' + gDisp + '?'))) return true;
    AdminState.goldGrade = tG;
    var rG = await ApiClient.post({ mode: 'adminAction', cmd: 'adminGold', goldMode: gMode, targetGrade: tG, targetId: tId, amount: amtV, reason: rsnV });
    if (rG && (rG.ambiguous || rG.foundElsewhere)) { AdminState.goldMatches = rG.matches || rG.foundElsewhere || []; renderCurrentScreen(); }
    if (rG && rG.suggestSeedTest) {
      if (await AppUI.confirm('CHƯA TẠO TÀI KHOẢN TEST T1 & T2', rG.message + '\n\nBấm ĐỒNG Ý để tạo ngay T1 (200kV, VIP 3) & T2 (50kV) cho Khối ' + (rG.targetGrade || AppState.grade) + '!')) {
        var rSd = await ApiClient.post({ mode: 'adminAction', grade: rG.targetGrade || AppState.grade, cmd: 'seedTestPair' });
        AppUI.toast((rSd && rSd.message) || 'Đã tạo T1 & T2!'); loadAdminTabData(true);
      }
      return true;
    }
    AppUI.toast((rG && rG.message) || 'Xong!');
    if (rG && rG.status === 'ok') { AdminState.goldMatches = []; AdminState.goldLastPicked = null; loadAdminTabData(true); }
    return true;
  }
  if (act === 'admSaveCfg') {
    var pvpChk = document.getElementById('admCfgPvpOn'), opU = (document.getElementById('admCfgOpenU') || {}).value;
    var rC = await ApiClient.post({ mode: 'adminAction', cmd: 'saveGradeConfig', semesterStartUnit: (document.getElementById('admCfgStartU') || {}).value, maxUnit: (document.getElementById('admCfgMaxU') || {}).value, targetUnit: (document.getElementById('admCfgTgtU') || {}).value, baoBai: (document.getElementById('admCfgBaoBai') || {}).value, noteManual: (document.getElementById('admCfgNote') || {}).value, pvpAttackOn: pvpChk ? (pvpChk.checked ? 1 : 0) : undefined, openUnitNum: opU ? parseInt(opU, 10) : 0, bumpVocab: el.getAttribute('data-bump') === '1' });
    AppUI.toast((rC && rC.message) || 'Đã lưu!'); loadAdminTabData(true); return true;
  }
  if (act === 'admJumpPending') { AdminState.tab = 'rules'; AdminState.rulesOpen = { G0_HK2_PENDING: true }; AdminState.rulesSearch = ''; renderCurrentScreen(); if (!AdminState.rulesSchema) loadAdminTabData(false); AppUI.toast('Đã mở Ngăn 0: Các con số chưa chốt cần duyệt!'); return true; }
  if (act === 'admAccToggle') { var gid = el.getAttribute('data-id'); var curO = AdminState.rulesOpen[gid] !== undefined ? AdminState.rulesOpen[gid] : (gid === 'G0_HK2_PENDING'); AdminState.rulesOpen[gid] = !curO; renderCurrentScreen(); return true; }
  if (act === 'admAccAll') {
    AdminState.rulesOpen = {};
    if (el.getAttribute('data-open') === '1' && AdminState.rulesSchema) AdminState.rulesSchema.forEach(function (g) { AdminState.rulesOpen[g.id] = true; });
    renderCurrentScreen(); return true;
  }
  if (act === 'admRulesSave') {
    var rSv = await ApiClient.post({ mode: 'adminAction', cmd: 'saveDynamicRules', rules: AdminState.rulesDraft });
    if (rSv && rSv.status === 'ok') { AdminState.rulesOrig = Object.assign({}, rSv.rules); AdminState.rulesDraft = Object.assign({}, rSv.rules); AppState.rules = Object.assign({}, rSv.rules); AppUI.toast(rSv.message); renderCurrentScreen(); }
    else AppUI.toast((rSv && rSv.message) || 'Lỗi lưu!');
    return true;
  }
  if (act === 'admRulesReset') {
    if (!(await AppUI.confirm('KHÔI PHỤC MẶC ĐỊNH', 'Đặt toàn bộ thông số về chuẩn chống lạm phát HK2?'))) return true;
    var rRs = await ApiClient.post({ mode: 'adminAction', cmd: 'resetDynamicRules' });
    if (rRs && rRs.status === 'ok') { AdminState.rulesOrig = Object.assign({}, rRs.rules); AdminState.rulesDraft = Object.assign({}, rRs.rules); AppState.rules = Object.assign({}, rRs.rules); AppUI.toast(rRs.message); renderCurrentScreen(); }
    return true;
  }
  if (act === 'admDrawLotto') {
    if (!(await AppUI.confirm('KHAI BẢNG THIÊN CƠ', 'Mở thưởng 00-99 cho Khối ' + AppState.grade + '?'))) return true;
    var rDr = await ApiClient.post({ mode: 'adminAction', cmd: 'drawWeeklyLottery' });
    AppUI.alert('KẾT QUẢ THIÊN CƠ BẢNG', (rDr && rDr.message) || 'Lỗi!'); return true;
  }
  if (act === 'toggleImpMode') {
    AppState.impReadOnly = !AppState.impReadOnly;
    AppUI.toast(AppState.impReadOnly ? 'Đã bật CHỈ ĐỌC (khóa nút ghi)' : 'Đã mở TEST THẬT (bấm mua đồ, ném bùa, thi thoải mái!)');
    renderCurrentScreen(); return true;
  }
  if (act === 'admRunSim') {
    AdminState.simRunning = true;
    AdminState.simResult = { total: 0, passed: 0, failed: 0, durationMs: 0, keptForInspect: false, steps: [] };
    var stamp = Date.now(), tAll = Date.now(), tCh = Date.now();
    var cLabels = ['', 'Chặng 1/14 (KB 1-3): Khởi tạo 6 SIM & SIM_01 Thi L1...', 'Chặng 2/14 (KB 4-6): Vật phẩm, Loa Phường, Phản Phệ...', 'Chặng 3/14 (KB 7-9): Khiên 48h, Lôi Đài 1v1, Rương...', 'Chặng 4/14 (KB 10-12): Thiên Cơ, Trích Lộc Ẩn Danh...', 'Chặng 5/14 (KB 13-15): Thủy Kính, Thánh Chỉ, Song Tu...', 'Chặng 6/14 (KB 16-18): Mưa Lì Xì, Kim Thân, Phanh Sàn...', 'Chặng 7/14 (KB 19-21): SOS, Cứu Viện, Ân Xá Hoàn Lương...', 'Chặng 8/14 (KB 22-24): Ví Bảo Hộ, Điểm Danh 5x, Gian Lận...', 'Chặng 9/14 (KB 25-26): Quay Thiên Cơ, Hòm Thư, 4 BXH...', 'Chặng 10/14 (KB 27-28): Xuất Word & Kiểm Toán 6/6...', 'Chặng 11/14 (KB 29-33): VIP 2, Kính Lúp, 3 Upsale, Hộp Bí Mật, Đấu Giá...', 'Chặng 12/14 (KB 34-38): Đặc Quyền Đổi Ngang, Boss Tụ Bảo Bồn, Bịt Miệng...', 'Chặng 13/14 (KB 39-43): Bình An HP, Phá Giáp, Phản Chấn 7N, Mật Thám, Tết...', 'Chặng 14/14 (KB 44-48): Hoàn Lương U7, Báo Lỗi, Cache 5 Tầng, Checkpoint...'];
    var clkTid = setInterval(function () {
      var ck = document.getElementById('s16SimClock');
      if (ck) ck.textContent = 'Chặng này: ' + Math.floor((Date.now() - tCh) / 1000) + 's | Tổng: ' + Math.floor((Date.now() - tAll) / 1000) + 's';
    }, 1000);
    try {
      for (var ch = 1; ch <= 14; ch++) {
        tCh = Date.now(); AdminState.simStatusText = cLabels[ch]; renderCurrentScreen();
        var rc = null;
        for (var tries = 0; tries < 2; tries++) {
          try { rc = await ApiClient.post({ mode: 'simAction', grade: 'SANDBOX', cmd: 'runSimChunk', chunk: ch, stamp: stamp, autoClean: false }, 120000); break; }
          catch (eTry) { if (tries === 1) throw eTry; }
        }
        if (rc && rc.authRequired) { AppState.adminToken = ''; S16Session.removeItem('s16_adm_tk'); enterAdminSuite(); return true; }
        if (!rc || rc.status !== 'ok') { AppUI.alert('LỖI ' + cLabels[ch], (rc && rc.message) || 'Không nhận được phản hồi'); break; }
        AdminState.simResult.steps = AdminState.simResult.steps.concat(rc.steps || []);
        AdminState.simResult.total = AdminState.simResult.steps.length;
        AdminState.simResult.passed = AdminState.simResult.steps.filter(function (x) { return x.ok; }).length;
        AdminState.simResult.failed = AdminState.simResult.total - AdminState.simResult.passed;
        AdminState.simResult.durationMs = Date.now() - tAll;
        AdminState.simResult.keptForInspect = true; AdminState.simExists = true;
        renderCurrentScreen();
      }
      if (typeof loadBetaAndCheckpoints_ === 'function') await loadBetaAndCheckpoints_(true);
      AppUI.toast('HOÀN TẤT ' + AdminState.simResult.passed + '/' + AdminState.simResult.total + ' ĐẠT (' + Math.round((Date.now() - tAll) / 1000) + 's)! Bấm [📥 TẢI ALL LOG] góc trên nếu cần gửi AI!');
    } finally { clearInterval(clkTid); AdminState.simRunning = false; AdminState.simStatusText = ''; renderCurrentScreen(); }
    return true;
  }
  if (act === 'admRunP1') {
    AdminState.p1Running = true; renderCurrentScreen();
    try {
      var r1 = await ApiClient.get('runPhase1SmokeTest', { grade: 'SANDBOX' }, 60000);
      if (r1 && r1.authRequired) { AppState.adminToken = ''; S16Session.removeItem('s16_adm_tk'); enterAdminSuite(); return true; }
      if (r1 && r1.status === 'ok') { AdminState.p1Result = r1; AppUI.toast('Smoke Test Lõi: ' + r1.passed + '/' + r1.total + ' ĐẠT!'); }
      else AppUI.alert('LỖI SMOKE TEST', (r1 && r1.message) || JSON.stringify(r1));
    } finally { AdminState.p1Running = false; renderCurrentScreen(); }
    return true;
  }
  if (act === 'admSeedDemo') {
    if (!(await AppUI.confirm('NẠP AN TOÀN DATA DEMO (KHÔNG XÓA ACC ĐANG CÓ)', 'Bổ sung đủ Từ Vựng U1–U8 (4 môn), set chuẩn HK2 = Unit 7 (MAX_UNIT = 8) và GIỮ NGUYÊN 100% số dư/lịch sử của các acc Demo đang có (chỉ tạo thêm SIM nếu thiếu)?', 'BỔ SUNG AN TOÀN', 'HỦY'))) return true;
    AppUI.toast('Đang bổ sung an toàn Full Data Demo (giữ nguyên acc hiện có)...');
    var rDm = await ApiClient.post({ mode: 'simAction', grade: 'SANDBOX', cmd: 'seedFullDemo', resetSims: false }, 45000);
    if (rDm && rDm.status === 'ok') {
      try { await IDBStore.clearAll(); } catch (eId) {}
      AdminState.simExists = true;
      await AppUI.alert('🚀 NẠP FULL DATA DEMO THÀNH CÔNG!', rDm.message);
      loadAdminTabData(true);
    } else AppUI.alert('THÔNG BÁO', (rDm && rDm.message) || 'Lỗi nạp data demo!');
    return true;
  }
  if (act === 'admCleanSim') {
    var rCl = await ApiClient.post({ mode: 'simAction', grade: 'SANDBOX', cmd: 'cleanupSims' }, 30000);
    AdminState.simResult = null; AdminState.simExists = false; AppUI.toast((rCl && rCl.message) || 'Đã dọn sạch!'); renderCurrentScreen(); return true;
  }
  if (act === 'admImpVocab') {
    var oldLinksV = { '6': (document.getElementById('admWsL6') || {}).value || '', '7': (document.getElementById('admWsL7') || {}).value || '', '8': (document.getElementById('admWsL8') || {}).value || '', '9': (document.getElementById('admWsL9') || {}).value || '' };
    var gradesToImp = ['6', '7', '8', '9'].filter(function (g) { return oldLinksV[g].trim(); });
    if (!gradesToImp.length) { AppUI.toast('Hãy dán ít nhất 1 đường link Sheet HK1 cũ vào các ô Khối 6-9 bên trên!'); return true; }
    AdminState.wsRunning = true; var vMsgs = [];
    try {
      for (var vi = 0; vi < gradesToImp.length; vi++) {
        var vg = gradesToImp[vi];
        AdminState.wsStatusText = 'Đang hút Từ Vựng & Báo Bài Khối ' + vg + ' (' + (vi + 1) + '/' + gradesToImp.length + ')...'; renderCurrentScreen();
        var rv = await ApiClient.post({ mode: 'deployAction', cmd: 'importVocabFromOld', targetGrade: vg, oldSheetUrl: oldLinksV[vg] }, 60000);
        vMsgs.push((rv && rv.message) || ('Khối ' + vg + ': Lỗi'));
      }
      AdminState.wsResult = { message: 'ĐÃ HÚT XONG TỪ VỰNG & BÁO BÀI!', summary: vMsgs.join(' | ') };
      AppUI.toast('Hoàn tất hút Từ Vựng & Báo Bài cho ' + gradesToImp.length + ' khối!'); loadAdminTabData(true);
    } finally { AdminState.wsRunning = false; AdminState.wsStatusText = ''; renderCurrentScreen(); }
    return true;
  }
  if (act === 'admOrgWs') {
    if (!(await AppUI.confirm('TỔ CHỨC CÂY THƯ MỤC & 5 KHO', 'Chạy tuần tự từng kho (SANDBOX -> L6 -> L7 -> L8 -> L9) để tổ chức thư mục [app TRA BAI NEW 2k7] không bao giờ bị timeout?'))) return true;
    AdminState.wsRunning = true;
    var season = (document.getElementById('admWsSeason') || {}).value || 'HK2_2026_2027';
    var oldLinks = { '6': (document.getElementById('admWsL6') || {}).value || '', '7': (document.getElementById('admWsL7') || {}).value || '', '8': (document.getElementById('admWsL8') || {}).value || '', '9': (document.getElementById('admWsL9') || {}).value || '' };
    var order = ['SANDBOX', '6', '7', '8', '9'], doneMsgs = [], fUrl = '';
    try {
      for (var i = 0; i < order.length; i++) {
        var gCode = order[i];
        AdminState.wsStatusText = 'Đang tổ chức kho ' + gCode + ' (' + (i + 1) + '/5)...'; renderCurrentScreen();
        var rw = await ApiClient.post({ mode: 'deployAction', cmd: 'organizeSingleGrade', targetGrade: gCode, oldSheetUrl: oldLinks[gCode] || '', seasonId: season }, 60000);
        if (!rw || rw.status !== 'ok') { AppUI.alert('LỖI KHO ' + gCode, (rw && rw.message) || 'Lỗi xử lý'); break; }
        fUrl = rw.folderUrl || fUrl; doneMsgs.push(rw.message);
      }
      AdminState.wsResult = { folderUrl: fUrl, message: 'ĐÃ TỔ CHỨC XONG CÂY THƯ MỤC [app TRA BAI NEW 2k7]!', summary: doneMsgs.join(' | ') };
      AppUI.toast('Đã hoàn tất cả 5 kho trong [app TRA BAI NEW 2k7]!'); loadAdminTabData(true);
    } finally { AdminState.wsRunning = false; AdminState.wsStatusText = ''; renderCurrentScreen(); }
    return true;
  }
  if (act === 'admDedupeDrive') {
    if (!(await AppUI.confirm('DỌN SẠCH FILE TRÙNG TRONG DRIVE', 'Tự động đưa vào Thùng rác các file trùng thừa trong 02_DATA_LIVE_HK2 và 03_ARCHIVE (giữ nguyên 100% 4 file đang nối trên Fleet_Registry)?'))) return true;
    AdminState.wsRunning = true; AdminState.wsStatusText = 'Đang quét & dọn file trùng trên Drive...'; renderCurrentScreen();
    try {
      var rDd = await ApiClient.post({ mode: 'deployAction', cmd: 'dedupeDrive' }, 45000);
      if (rDd && rDd.status === 'ok') { AdminState.wsResult = { folderUrl: rDd.folderUrl, message: rDd.message, summary: 'Thư mục 02_DATA_LIVE_HK2 giờ chỉ còn đúng 4 file chuẩn!' }; AppUI.toast(rDd.message); }
      else AppUI.alert('THÔNG BÁO', (rDd && rDd.message) || 'Lỗi dọn trùng!');
    } finally { AdminState.wsRunning = false; AdminState.wsStatusText = ''; renderCurrentScreen(); }
    return true;
  }
  if (act === 'admPreflight') {
    AdminState.wsRunning = true; AdminState.wsStatusText = 'Pre-Flight: Kiểm tra Smoke Test Lõi (1/2)...'; renderCurrentScreen();
    try {
      var rp1 = await ApiClient.get('runPhase1SmokeTest', { grade: 'SANDBOX' }, 45000);
      var ev = calcEvLocal_(AdminState.rulesOrig && Object.keys(AdminState.rulesOrig).length ? AdminState.rulesOrig : AppState.rules);
      var okAll = !!(rp1 && rp1.failed === 0) && ev.safe;
      AdminState.preflight = { readyForLive: false, localChecksPassed: okAll, summary: 'Kiểm tra cấu hình: ' + (rp1 ? (rp1.passed + '/' + rp1.total) : 'ERR') + ' | EV: ' + ev.pct + '% | Chưa nghiệm thu LIVE.' };
    } finally { AdminState.wsRunning = false; AdminState.wsStatusText = ''; renderCurrentScreen(); }
    return true;
  }
  if (act === 'admPromoteLive' || act === 'admRollbackLive') {
    var repo = String((document.getElementById('admGhRepo') || {}).value || '').trim();
    if (!repo) { AppUI.toast('Nhập tên kho GitHub (VD: user/repo) trước!'); return true; }
    AdminState.ghRepo = repo; S16Local.setItem('s16_gh_repo', repo);
    var isProm = act === 'admPromoteLive';
    if (!(await AppUI.confirm(isProm ? '1-CLICK PHÁT HÀNH LÊN LIVE' : 'QUAY LÙI BẢN CŨ (10S)', isProm ? ('Chép sandbox.html đè lên index.html trên ' + repo + ' (tự lưu backup)?') : ('Khôi phục bản backup index.html gần nhất trên ' + repo + '?')))) return true;
    var rGh = await ApiClient.post({ mode: 'deployAction', cmd: isProm ? 'promoteLive' : 'rollbackLive', repo: repo, note: (document.getElementById('admGhNote') || {}).value || '' }, 30000);
    AppUI.alert('KẾT QUẢ GITHUB', (rGh && rGh.message) || 'Lỗi!'); return true;
  }
  return false;
}
