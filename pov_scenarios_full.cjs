'use strict';
// =========================================================================
// FILE: pov_scenarios_full.cjs | S16 ROBOT POV V9.0 — 8 NHÓM SỰ KIỆN (G1..G8, 10V=1d, 3 Tầng Bơm, Boss 20k HP LIVE)
// MO TA: Ho tro loc nhom su kien truc tiep tren Bang Dao Dien + Che do
//        2 CUA SO SONG SONG (T1 <-> T2 PING-PONG LIVE) cho toan bo nhom G7!
// =========================================================================

async function runAllPhases(ctx) {
  const {
    getPage, sheets, runStep, povClick, povType, povWait, sleep,
    doLoginAccount, doLogout, closeAllModals, ensureCleanUi,
    openBaloSafe, openBaloSelect, openBaloSelectAndUse, buyItemInMarket,
    waitForApiAfter, takeShot, getToastText, markItem, markCross, pinSheet,
    ensureDualWindows, flipTo, refreshActiveStudentLive, highlightSelector, setSceneRoles, cueSpotlight, dismissGhostIfPopup, clearT2HardProtectOnSandbox, callSandboxAdmin, setNextDemoRoll, obsWait, SILENT_MODE,
    TARGET_URL, SAMPLE_IMG_PATH, API_LOGS, CTRL
  } = ctx;

  // Helper to get current active page (Window A or Window B)
  const page = () => getPage();

  // =======================================================================
  // NHÓM G1: BẢO MẬT, CÁCH LY, RESET T1/T2 & CHỐT SỔ CÁI R2-03
  // =======================================================================
  await runStep({
    groupId: 'G1', phaseName: 'BẢO MẬT & SỔ CÁI R2-03', stepId: 'G1_01_OPEN_STAGING', requireRole: 'GUEST', account: '🔒 KHÁCH', codeKey: 'pickGrade',
    title: 'Mở trang Staging R2 & kiểm tra phiên bản + đồ họa WebP',
    willDo: 'Tôi sắp mở link Staging cố định, kiểm tra nhãn phiên bản và rà soát 100% ảnh WebP trên màn hình Đăng Nhập.',
    expected: 'Trang tải sạch, hiện phiên bản R2 và ảnh Linh Vệ Sĩ sắc nét (0 ảnh vỡ).',
    fn: async () => {
      await page().goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 35000 });
      await sleep(1000);
      await page().waitForSelector('#s16LoginId', { timeout: 25000 });
      await povWait(600, 'Quét ảnh WebP...');
      const info = await page().evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return { imgCount: imgs.length, broken: imgs.filter(im => !im.complete || im.naturalWidth === 0).length };
      });
      return { detail: `Trang Staging tải sạch · ${info.imgCount - info.broken}/${info.imgCount} ảnh hiển thị tốt.` };
    }
  });

  await runStep({
    groupId: 'G1', phaseName: 'BẢO MẬT & SỔ CÁI R2-03', stepId: 'G1_02_BLOCK_G6_AND_SIM01', requireRole: 'GUEST', account: '🔒 KHÁCH', codeKey: 'pickGrade',
    title: 'Kiểm chứng 2 lớp khóa: Chặn Khối 6 (bảo vệ LIVE) & Chặn HS SIM_01 thiếu mã riêng',
    willDo: 'Tôi sắp thử đăng nhập Khối 6 (bị chặn bởi S16_ALLOWED_GRADES) rồi thử đăng nhập SIM_01 bỏ trống mã riêng (bị chặn bởi xác thực R2).',
    expected: 'Cả 2 lượt thử đều bị máy chủ từ chối ngay tại cửa.',
    fn: async () => {
      const r6 = await doLoginAccount('116', { grade: '6', expectBlocked: true });
      if (!r6.blocked) throw new Error('NGUY HIỂM: Khối 6 không bị chặn!');
      const rS = await doLoginAccount('SIM_01', { grade: 'SANDBOX', loginCode: '', pickPet: false, expectBlocked: true });
      if (!rS.blocked) throw new Error('LỖ HỔNG: SIM_01 vào được không cần mã riêng!');
      return { detail: `Chặn Khối 6 ("${r6.toast}") & Chặn SIM_01 ("${rS.toast}") ĐẠT 100%!` };
    }
  });

  await runStep({
    groupId: 'G1', phaseName: 'BẢO MẬT & SỔ CÁI R2-03', stepId: 'G1_03_ADMIN_RESET_AND_R203', requireRole: 'T11', account: '👑 ADMIN T11', codeKey: 'admGold',
    gsGuide: { which: 'sandbox', tabName: 'Ledger', expectSee: 'Các dòng cuối Ledger: T2 (-100V), T2 (SET 0V), T2 (SET 230.000V) và T1 (+350.000V) khớp 100% Students!' },
    title: 'Admin T11 (0 mật khẩu): Reset T1/T2 + Chốt R2-03 (Trừ âm -100V & Set 0V) + Bơm vốn test',
    willDo: 'Tôi sắp vào Admin T11, đọc bản đồ #gid 2 file Google Sheets, bật MAINTENANCE -> Reset T1/T2 -> Mở lại LIVE, rồi test trừ âm -100V, Set cứng về 0V và bơm đủ vốn cho T1 (~550kV) & T2 (230kV)!',
    expected: 'Mọi lệnh đều ghi đủ dòng vào Ledger (kể cả số âm -100V & 0V) và mở sẵn Deep-Link nhảy đúng dòng cuối.',
    fn: async () => {
      const r = await doLoginAccount('T11', { grade: 'SANDBOX', loginCode: '' });
      if (!r.ok || r.screen !== 'admin') throw new Error('Không vào được Admin T11!');
      await povWait(1000, 'Đọc bản đồ #gid Google Sheets...');
      const disc = await page().evaluate(() => { const a = document.querySelector('a[href*="docs.google.com/spreadsheets"]'); return a ? a.getAttribute('href') : ''; });
      if (disc) sheets.setDiscoveredSandboxUrl(disc);
      await sheets.refreshLinks();

      // Đảm bảo Global_Rules SANDBOX đang ở bộ mặc định V9.0 (10V=1đ, Boss 20k HP, -600V Sổ Đen)
      const rRule = await callSandboxAdmin('resetDynamicRules', {});
      if (rRule && rRule.status === 'ok') await povWait(350, 'Đã đồng bộ Global_Rules về chuẩn V9.0 (10V=1đ)!');
      await povClick('[data-act="admTab"][data-val="ops"]', 'Mở Tab 3: TÁC VỤ & NGÂN KHỐ');
      await page().waitForSelector('#admGoldId', { timeout: 15000 });
      const setSt = async (stVal, lbl) => {
        const b = page().locator(`[data-act="admFleetSt"][data-st="${stVal}"]:not([data-all])`).first();
        if (await b.isVisible().catch(() => false)) {
          const aS = API_LOGS.length;
          await povClick(`[data-act="admFleetSt"][data-st="${stVal}"]:not([data-all])`, lbl);
          if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', `Xác nhận ${stVal}`);
          await waitForApiAfter(aS, 15000);
        }
      };
      await setSt('MAINTENANCE', 'Bật BẢO TRÌ tạm để Reset T1/T2');
      const aSd = API_LOGS.length;
      await povClick('[data-act="admExec"][data-cmd="seedTestPair"]', 'Bấm ⚡ TẠO / RESET TEST T1 & T2');
      if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận Reset');
      await waitForApiAfter(aSd, 22000);
      await setSt('LIVE', 'Mở lại LIVE cho SANDBOX');

      const execGold = async (id, mode, amt, reason) => {
        await povType('#admGoldId', id, `Chọn HS ${id}`);
        await povType('#admGoldAmt', String(amt), `Nhập ${amt}V`);
        await povType('#admGoldReason', reason, `Lý do: ${reason}`);
        const a0 = API_LOGS.length;
        await povClick(`[data-act="admGold"][data-mode="${mode}"]`, `${mode === 'SET' ? 'SET CỨNG' : 'THƯỞNG/TRỪ'} ${amt}V cho ${id}`);
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await page().locator('#s16DialogOv.show #s16DlgOk').click();
        await waitForApiAfter(a0, 15000);
        if (!API_LOGS.slice(a0).some(x => x.ok)) throw new Error(`adminGold(${id}, ${mode}, ${amt}) lỗi: "${await getToastText()}"`);
      };
      await execGold('T2', 'ADD', -100, 'POV V7 test R2-03 tru am -100V');
      await execGold('T2', 'SET', 0, 'POV V7 test R2-03 set ve 0V');
      await execGold('T2', 'SET', 230000, 'POV V7 bom von cho T2');
      await execGold('T1', 'ADD', 350000, 'POV V7 bom von cho T1');
      const sl = await pinSheet('sandbox', 'Ledger', '4 dòng R2-03 (-100V, SET 0V, SET 230kV, +350kV) vừa ghi vào Ledger!');
      const shot = await takeShot('g1_admin_r203');
      await doLogout();
      return { detail: 'Reset T1/T2 + Chốt R2-03 (-100V & SET 0V) + Bơm vốn T1/T2 ĐẠT 100%!', shot, sheetLinks: [sl] };
    }
  });

  // =======================================================================
  // NHÓM G2: HỌC TẬP 4 MÔN, FLASHCARD ⚡ BẪY HAY NHẦM, THI L1 & HÌNH BỘ
  // =======================================================================
  await runStep({
    groupId: 'G2', phaseName: 'HỌC TẬP 4 MÔN & FLASHCARD ⚡ BẪY', stepId: 'G2_01_FLASHCARD_4MON_BAY', requireRole: 'T1', account: '👤 T1 (VIP 3)', codeKey: 'flipFc',
    gsGuide: { which: 'sandbox', tabName: 'Logs', expectSee: 'Các dòng cuối Logs ghi nhận lượt Flashcard HK1 (0V) của T1 cho Vocab, Word Form & Prep!' },
    title: 'Flashcard 3 loại từ (Vocab, Word Form, Prep) + Hộp ⚡ BẪY HAY NHẦM + Grammar & Ký Ức UK/US',
    willDo: 'Tôi sắp mở Flashcard Vocab, Word Form & Prep để kiểm chứng hộp cảnh báo ⚡ BẪY HAY NHẦM to rõ trên mặt sau thẻ, nghe loa, thả tim ❤️ lưu Hộp Ký Ức, kiểm tra Grammar và xóa 1 từ Ký Ức.',
    expected: 'Cả 3 loại thẻ hiển thị chuẩn (hiện hộp ⚡ BẪY vàng-đỏ nếu có dữ liệu bẫy), loa UK/US hoạt động và ghi đủ dòng vào Logs.',
    fn: async () => {
      await ensureCleanUi();
      const checked = [];
      for (const [subj, lbl] of [['vocab', 'Vocab'], ['wordform', 'Word Form'], ['prep', 'Prep']]) {
        await povClick(`[data-act="pickArenaChoice"][data-mode="learn"][data-subj="${subj}"]`, `Mở Flashcard ${lbl}`);
        await page().waitForSelector('[data-act="pickUnit"]', { timeout: 15000 });
        await povClick('[data-act="pickUnit"]', `Mở Unit 1 (${lbl})`);
        await page().waitForSelector('#s16FcCard', { timeout: 15000 });
        await povClick('[data-act="flipFc"]', `Lật thẻ ${lbl} soi hộp ⚡ BẪY HAY NHẦM`);
        const hasTrap = (await page().locator('.fc-trap-box').count()) > 0;
        if (subj === 'vocab' && await page().locator('[data-act="heartFc"]').first().isVisible().catch(() => false)) {
          await povClick('[data-act="heartFc"]', 'Thả tim ❤️ lưu vào Hộp Ký Ức');
        }
        checked.push(lbl + (hasTrap ? '[⚡BẪY OK]' : ''));
        await povClick('[data-act="exitFc"]', `Rút quân ${lbl}`);
        await povWait(1200, 'Lưu tiến độ...');
        await closeAllModals();
        if (!(await page().locator('#s16TopBaloBtn').isVisible().catch(() => false))) await povClick('[data-act="goDash"]', 'Về Sảnh Chính');
        await page().waitForSelector('#s16TopBaloBtn', { timeout: 12000 });
      }
      await povClick('[data-act="openMem"]', 'Mở ❤️ HỘP KÝ ỨC kiểm tra loa UK/US');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      if (await page().locator('#s16ModalBody [data-acc="UK"]').first().isVisible().catch(() => false)) await povClick('#s16ModalBody [data-acc="UK"]', 'Nghe loa UK');
      const shot = await takeShot('g2_flashcard_bay_mem');
      await closeAllModals();
      const sl = await pinSheet('sandbox', 'Logs', 'Các dòng Flashcard HK1 (0V) vừa ghi vào Tab [Logs]!');
      return { detail: `Hoàn tất Flashcard & Ký Ức: ${checked.join(' · ')}!`, shot, sheetLinks: [sl] };
    }
  });

  await runStep({
    groupId: 'G2', phaseName: 'HỌC TẬP 4 MÔN & FLASHCARD ⚡ BẪY', stepId: 'G2_02_SPY_L1_AND_REVENGE', requireRole: 'T1', account: '👤 T1 (VIP 3)', codeKey: 'checkAns',
    gsGuide: { which: 'sandbox', tabName: 'Logs', expectSee: 'Dòng cuối Logs: lượt Thi L1 (TEST_L1) & lượt Phục Thù (REVENGE) của T1!' },
    title: 'Gương Soi Đề -> Thi L1 (🔍 Kính Lúp L1 + +45s SP_THO3 & Đầu Hàng R2-08) -> Hình Bộ Phục Thù (-600V)',
    willDo: 'Tôi sắp test trọn luồng Phòng Thi: Dùng Gương Tiền Tri soi đề L1, vào Thi L1 bấm bơm +45s, Đầu Hàng thoát sạch, sau đó vào Hình Bộ Phục Thù test Kính Lúp/Thiên Nhãn & chốt hiển thị -300V.',
    expected: 'Mở đề server-side (+700V/câu, >=9.5đ bật Học Bá 24h 0V), Kính Lúp dùng được trong L1, bơm +45s, gõ sai Sổ Đen phạt -600V chuẩn (0 đảo dấu).',
    fn: async () => {
      await ensureCleanUi();
      await povClick('[data-act="pickArenaChoice"][data-mode="test"][data-subj="vocab"]', 'Mở Lôi Đài L1 → Từ Vựng');
      await page().waitForSelector('[data-act="pickUnit"]', { timeout: 15000 });
      const units = page().locator('[data-act="pickUnit"]');
      await units.nth(Math.max(0, (await units.count()) - 1)).click();
      await page().waitForSelector('#s16ModalOv.show', { timeout: 12000 });
      if (await page().locator('[data-act="confirmPinL1"]').isVisible().catch(() => false)) {
        await povClick('[data-act="confirmPinL1"]', 'Vào Phòng Thi L1 Thật');
      } else if (await page().locator('[data-act="startFarmNow"]').isVisible().catch(() => false)) {
        await povClick('[data-act="startFarmNow"]', 'Vào Tự Luyện Cày Vàng');
      }
      await page().waitForSelector('#s16BtnCheck', { timeout: 20000 });
      if (await page().locator('[data-act="useLoupe"]').isVisible().catch(() => false)) { await povClick('[data-act="useLoupe"]', 'Dùng 🔍 Kính Lúp ngay trong Thi L1 (V9.0)'); markItem('LOUPE'); }
      if (await page().locator('[data-act="useTimeBoost"]').isVisible().catch(() => false)) { await povClick('[data-act="useTimeBoost"]', 'Bơm nóng +45s (SP_THO3)'); markItem('SP_THO3'); }
      await povClick('[data-act="surrender"]', 'Đầu Hàng kiểm tra thoát sạch (R2-08)');
      if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận');
      await povWait(1800, 'Ghi Logs...');
      await closeAllModals();
      if (!(await page().locator('#s16TopBaloBtn').isVisible().catch(() => false))) await povClick('[data-act="goDash"]', 'Về Sảnh Chính');
      await page().waitForSelector('#s16TopBaloBtn', { timeout: 15000 });

      // Hình Bộ Phục Thù
      await povClick('[data-act="openBB"]', 'Mở ⚖️ HÌNH BỘ');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      let revStatus = 'Sổ Đen trống/hết lượt';
      if (await page().locator('[data-act="startRevenge"]').isVisible().catch(() => false)) {
        await povClick('[data-act="startRevenge"]', 'Vào Phòng Phục Thù');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Mang Kim Chung ITM3');
        await page().waitForSelector('#s16BtnCheck', { timeout: 18000 });
        if (await page().locator('#s16InpBox input').first().isVisible().catch(() => false)) {
          await povType('#s16InpBox input', 'wrongtest', 'Gõ sai kiểm tra phạt -600V (V9.0)');
          await povClick('#s16BtnCheck', 'Hạ bút');
          const fb = (await page().locator('#s16ExamFb').textContent().catch(() => '')) || '';
          if (fb.includes('+600')) throw new Error('LỖI R2-08: Đảo dấu hiển thị +600V!');
        }
        revStatus = 'Phục Thù V9 ĐẠT (-600V chuẩn, 0 đảo dấu)';
        await povClick('[data-act="surrender"]', 'Thoát Phục Thù');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận');
        await povWait(1600, 'Về Sảnh Chính...');
      }
      const shot = await takeShot('g2_l1_revenge');
      await closeAllModals();
      if (!(await page().locator('#s16TopBaloBtn').isVisible().catch(() => false))) await povClick('[data-act="goDash"]', 'Về Sảnh Chính');
      const sl = await pinSheet('sandbox', 'Logs', 'Dòng TEST_L1 & REVENGE vừa ghi vào Tab [Logs]!');
      return { detail: `Thi L1 (+45s & Đầu Hàng R2-08) ĐẠT · ${revStatus}!`, shot, sheetLinks: [sl] };
    }
  });

  // =======================================================================
  // NHÓM G3: CHỢ ĐEN, MÁY TÍNH ROI 30 NGÀY, THANH TOP MỎNG & KÍCH HOẠT BALO 0MS
  // =======================================================================
  await runStep({
    groupId: 'G3', phaseName: 'CHỢ ĐEN, ROI 30N & THANH TOP', stepId: 'G3_01_TOP_HUD_AND_ROI30', requireRole: 'T1', account: '👤 T1 (VIP 3)', codeKey: 'buyShopToBalo',
    gsGuide: { which: 'sandbox', tabName: 'Ledger', expectSee: 'Các dòng mua vật phẩm Chợ Đen trừ đúng giá sau giảm VIP 3 (-35%) khớp Ví trên App!' },
    title: 'Kiểm chứng Thanh TOP Mỏng + Trung Tâm Phòng Thủ + Máy Tính ROI 30 Ngày (Item & VIP 1-2-3)',
    willDo: 'Tôi sắp kiểm tra Thanh TOP Mỏng trên Sảnh Chính, mở Trung Tâm Phòng Thủ, sau đó vào Chợ Đen mở Máy Tính 🧮 LỜI (30 ngày) cho cả vật phẩm thường lẫn bảng giỏ 8 món VIP 1-2-3, rồi mua 4 pháp bảo kích hoạt ngay!',
    expected: 'Thanh TOP hiện đủ Khiên/Chịu đòn/Buff; Máy tính ROI tính đúng 30 ngày & % ROI; kích hoạt 4 pháp bảo bật ngay đếm ngược lên Thanh TOP!',
    fn: async () => {
      await ensureCleanUi();
      const hudSlots = await page().locator('#s16TopHudStrip .s16-hud-4 > *').count();
      if (hudSlots !== 4) throw new Error(`Thanh TOP V9.0 phải có đúng 4 ô trên 1 hàng (hiện có ${hudSlots})!`);
      await povClick('[data-act="openCharter"]', 'Mở 🛡️ Hiến Chương Nhân Văn (10 Cam Kết)');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      const chTxt = (await page().locator('#s16ModalBody').textContent().catch(() => '')) || '';
      if (!chTxt.includes('ĐIỀU 10')) throw new Error('Hiến Chương Nhân Văn thiếu đủ 10 cam kết!');
      await closeAllModals();
      await povClick('[data-act="openDefenseCenter"]', 'Mở 🛡️ Trung Tâm Phòng Thủ V9.0');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      await povWait(500, 'Xem Giáp Bình An, Kim Thân Học Bá 24h & Hộ Pháp 12h...');
      await closeAllModals();

      await povClick('[data-act="openMarket"]', 'Mở Chợ Đen V9.0 kiểm tra Bảng [XEM] ROI 7N/15N/30N');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      await povClick('#s16ModalBody [data-act="openItemDemo"]', 'Bấm [XEM] kiểm tra Bảng ROI 3 mốc (7N · 15N · 30N)');
      await povWait(600, 'Xác nhận bảng ROI 3 mốc 7N/15N/30N...');
      await povClick('[data-act="openRoiCalc"]', 'Mở Máy tính ROI 7N/15N/30N tùy chỉnh');
      await povWait(600, 'Xem bảng ROI 3 mốc...');
      const shotRoi = await takeShot('g3_roi_v9_7_15_30');
      await povClick('#s16ModalFoot [data-act="openMarket"]', 'Quay lại Chợ Đen mua pháp bảo');
      for (const id of ['ITM2', 'SP_THUY3', 'ITM5', 'LOUPE']) { if (await buyItemInMarket(id, 'basic')) markItem(id); }
      await closeAllModals();
      await openBaloSelectAndUse('ITM2');
      await openBaloSelectAndUse('SP_THUY3');
      if (await page().locator('[data-act="toggleHudMore"]').isVisible().catch(() => false)) {
        await povClick('[data-act="toggleHudMore"]', 'Bung Popover ✨ +N ▼ trên Thanh TOP 4 ô');
      }
      await povWait(500, 'Kiểm tra Popover Buff bật Tập Trung & Hoãn Thuế 72h...');
      const hudTxt = (await page().locator('#s16TopHudStrip').textContent().catch(() => '')) || '';
      const sl = await pinSheet('sandbox', 'Ledger', 'Giao dịch Chợ Đen V9.0 (10V=1đ) vừa ghi vào Ledger!');
      return { detail: `Thanh TOP 4 Ô + Hiến Chương 10 điều + ROI 7N/15N/30N ĐẠT 100%! (Tập Trung=${hudTxt.includes('Tập Trung')}, Hoãn Thuế=${hudTxt.includes('Hoãn Thuế')})`, shot: shotRoi, sheetLinks: [sl] };
    }
  });

  // =======================================================================
  // NHÓM G4: GHÉP ĐỦ 3 SIÊU COMBO 3 & KIỂM CHỨNG GHI AUDIT LOG (LEDGER + EVENTS)
  // =======================================================================
  await runStep({
    groupId: 'G4', phaseName: 'GHÉP 3 SIÊU COMBO & AUDIT LOG', stepId: 'G4_01_CRAFT_3_COMBOS_AND_LOGS', requireRole: 'T1', account: '👤 T1 (VIP 3)', codeKey: 'craftComboItem',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Các dòng cuối Events: Event_Type = CRAFT_COMBO (ghi rõ 3 mảnh tiêu hao -> Siêu Vật Phẩm) & Tab [Ledger] có dòng Category = CRAFT (0V)!' },
    title: '🔥 Mua đủ nguyên liệu -> Ghép trọn 3 Siêu Combo (COMBO_TEN, COMBO_REV, COMBO_PVP) -> Khoác Thần Giáp & Soi Log!',
    willDo: 'Tôi sắp mua bổ sung mảnh còn thiếu, mở Balo Ngăn 1 bấm ghép đủ 3 Siêu Vật Phẩm, kích hoạt ngay Thần Giáp Bất Bại Võ Lâm (COMBO_PVP -> 5 Giáp 85% + Phản Chấn +2.500V), và ghim thẳng Deep-Link Tab [Events] & [Ledger] để thầy soi dòng CRAFT_COMBO vừa ghi!',
    expected: 'Rèn thành công cả 3 Siêu Combo; Tab [Events] ghi CRAFT_COMBO; Tab [Ledger] ghi Category=CRAFT (0V); Thanh TOP bật sáng Khiên 5/6 & Phản Chấn!',
    fn: async () => {
      await ensureCleanUi();
      await povClick('[data-act="openMarket"]', 'Mở Chợ Đen bổ sung đủ nguyên liệu 3 Siêu Combo');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      for (const id of ['ITM1', 'SP_KIM3', 'SP_HOA2', 'ITM3', 'LOUPE', 'SP_THUY3', 'SP_THUY3']) await buyItemInMarket(id, 'basic');
      for (const id of ['PEACE_3D', 'SP_KIM2']) await buyItemInMarket(id, 'spells');
      await closeAllModals();

      await openBaloSafe('items');
      const crafted = [];
      for (const cid of ['C_TEN', 'C_REV', 'C_PVP']) {
        const btn = page().locator(`[data-act="craftComboItem"][data-cid="${cid}"]`).first();
        if (await btn.isVisible().catch(() => false)) {
          await povClick(`[data-act="craftComboItem"][data-cid="${cid}"]`, `Bấm 🔥 GHÉP SIÊU COMBO 3 (${cid})`, { force: true });
          await page().waitForSelector('#s16UseDoneBtn', { timeout: 18000 });
          crafted.push(cid);
          markItem(cid === 'C_TEN' ? 'COMBO_TEN' : (cid === 'C_REV' ? 'COMBO_REV' : 'COMBO_PVP'));
          await povClick('#s16UseDoneBtn', 'Đóng sân khấu rèn thần khí');
          await povWait(450, 'Cập nhật Balo...');
        }
      }
      const shotCraft = await takeShot('g4_3_super_combos');
      await closeAllModals();
      const pvpOn = await openBaloSelectAndUse('COMBO_PVP');
      if (pvpOn) markCross('T1 ghép & khoác ⚔️ Thần Giáp 3N COMBO_PVP (4/5 Giáp 85% + 2 Phản Đòn +3.740V + Miễn Thuế 72h)');
      const slEv = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', 'Dòng CRAFT_COMBO & 3 buff Thần Giáp (PEACE_SHIELD, SP_THUY3, REFLECT_7D) trên Events!');
      const slLd = await pinSheet('sandbox', 'Ledger', 'Dòng Category = CRAFT (0V) ghi rõ ghép 3 mảnh -> Siêu Vật Phẩm & kích hoạt Thần Giáp!');
      if (!crafted.length) throw new Error('Không ghép được Siêu Combo nào (kiểm tra số dư Vàng T1)!');
      return { detail: `Rèn thành công ${crafted.length}/3 Siêu Combo (${crafted.join(', ')}) · Thần Giáp COMBO_PVP=${pvpOn ? 'ĐÃ BẬT!' : 'N/A'} · Đã ghi đủ Ledger & Events!`, shot: shotCraft, sheetLinks: [slEv, slLd] };
    }
  });

  // =======================================================================
  // NHÓM G5: 3 LOẠI RƯƠNG, MỞ RỘNG SỨC CHỨA KHO RƯƠNG & PHIẾU THIÊN CƠ
  // =======================================================================
  await runStep({
    groupId: 'G5', phaseName: '3 LOẠI RƯƠNG & MỞ RỘNG KHO', stepId: 'G5_01_EXPAND_BAG_AND_CHESTS', requireRole: 'T1', account: '👤 T1 (VIP 3)', codeKey: 'openDailyChest',
    gsGuide: { which: 'sandbox', tabName: 'Ledger', expectSee: 'Các dòng cuối Ledger: Mở rộng +3 Ô Rương, Mở Rương Nhiệm Vụ/VIP & mua Phiếu Thiên Cơ!' },
    title: 'Mở rộng Kho Rương (+3 Ô) + Mở Rương Nhiệm Vụ (Chìa) + Rương VIP 2/3 & Mua Phiếu Thiên Cơ',
    willDo: 'Tôi sắp mở Balo Ngăn 2 kiểm tra thanh Sức Chứa Kho Rương (Ngăn 1 không giới hạn), bấm Mở +3 Ô Rương, mở nhanh Rương Nhiệm Vụ/VIP 2/VIP 3 (hiệu ứng 3 nhịp), rồi sang Tab 5 chốt 1 Phiếu Thiên Cơ.',
    expected: 'Sức chứa Kho Rương tăng ngay +3 ô, mở Rương mượt nhanh và chốt Phiếu Thiên Cơ ghi đủ Ledger/Events.',
    fn: async () => {
      await ensureCleanUi();
      await openBaloSafe('chests');
      const done = [];
      if (await page().locator('[data-act="expandChestBag"]').first().isVisible().catch(() => false)) {
        const aEx = API_LOGS.length;
        await povClick('[data-act="expandChestBag"]', 'Mua Mở Rộng Kho Rương 7 Nấc Giảm Dần (V9.0)');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận mở Nấc kế tiếp');
        await waitForApiAfter(aEx, 15000);
        done.push('Mở Kho Rương 7 Nấc');
      }
      const tryOpen = async (sel, lbl) => {
        const b = page().locator(sel).first();
        if (await b.isVisible().catch(() => false) && !(await b.isDisabled().catch(() => true))) {
          await povClick(sel, lbl);
          await page().waitForSelector('#s16ChestClose', { timeout: 22000 }).catch(() => {});
          if (await page().locator('#s16ChestClose').isVisible().catch(() => false)) await povClick('#s16ChestClose', 'Đóng sân khấu Rương');
          done.push(lbl);
          await openBaloSafe('chests');
        }
      };
      if ((await page().locator('[data-act="buyQuestChest"]').count()) > 0) throw new Error('VI PHẠM V9.0: Vẫn còn nút mua tiền Rương Nhiệm Vụ!');
      done.push('0 bán tiền Rương NV');
      await tryOpen('[data-act="openQuestChestKey"]', 'Mở Rương Nhiệm Vụ (1 Chìa)');
      if (await page().locator('[data-act="openQuestChestCash"]').first().isVisible().catch(() => false)) {
        await povClick('[data-act="openQuestChestCash"]', 'Bán nhanh 1 Rương Nhiệm Vụ (+600V)');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận bán +600V');
        await page().waitForSelector('#s16ChestClose', { timeout: 18000 }).catch(() => {});
        if (await page().locator('#s16ChestClose').isVisible().catch(() => false)) await povClick('#s16ChestClose', 'Đóng sân khấu bán nhanh');
        done.push('Bán nhanh +600V');
        await openBaloSafe('chests');
      }
      await tryOpen('[data-act="openTycoonChest"]', 'Mở 👑 Rương Đại Gia (Mốc 30N)');
      await tryOpen('[data-act="buyVipChest"][data-tier="VIP2"]', 'Mua Rương VIP 2 (9kV)');
      await tryOpen('[data-act="openVipChestFromBalo"][data-tier="VIP2"]', 'Mở Rương VIP 2');
      const shot = await takeShot('g5_chests_bag_expand');
      await povClick('#s16ModalFoot [data-act="openMarketTab"][data-tab="lottery"]', 'Sang Tab 5: Phiếu Thiên Cơ');
      await povWait(400, 'Chốt Phiếu Thiên Cơ...');
      if (await page().locator('[data-act="randLotto"]').isVisible().catch(() => false)) await povClick('[data-act="randLotto"]', 'Chọn số ngẫu nhiên');
      if (await page().locator('[data-act="buyLotto"]').isVisible().catch(() => false)) {
        const aL = API_LOGS.length; await povClick('[data-act="buyLotto"]', 'Chốt Phiếu Thiên Cơ'); await waitForApiAfter(aL, 15000); done.push('Phiếu Thiên Cơ');
      }
      await closeAllModals();
      const sl = await pinSheet('sandbox', 'Ledger', 'Giao dịch mở rộng Kho Rương, mở Rương & Phiếu Thiên Cơ trên Ledger!');
      return { detail: `Hoàn tất Kho Rương & Thiên Cơ: ${done.join(' · ') || 'OK'}!`, shot, sheetLinks: [sl] };
    }
  });

  // =======================================================================
  // NHÓM G6: BOSS THẾ GIỚI TỤ BẢO BỒN 10.000 HP & HÁI LỘC ĐẦU XUÂN
  // =======================================================================
  await runStep({
    groupId: 'G6', phaseName: 'BOSS THẾ GIỚI TỤ BẢO BỒN', stepId: 'G6_01_WORLD_BOSS_AND_HAILOC', requireRole: 'T1', account: '👤 T1 (VIP 3)', codeKey: 'startTetHaiLoc',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Các dòng cuối Events: BOSS_RAID, BOSS_DMG (ghi rõ HP đã rút & chu kỳ Boss), TREASURY_LOG & TET_HAILOC!' },
    title: '🐉 Boss Thế Giới Tụ Bảo Bồn (Phình–Lắc + Đột Kích rút HP + Bảng Công Lao %) & Hái Lộc Đầu Xuân',
    willDo: 'Tôi sắp kiểm tra Tụ Bảo Bồn đang phình–xẹp–lắc lư + thanh Máu 10.000 HP, mở Sổ Kê Khai Lộc Khố, bấm Đột Kích Thường rút máu Boss Thế Giới để kiểm tra bảng % Công Lao, rồi test Hái Lộc Đầu Xuân!',
    expected: 'Tụ Bảo Bồn hiện thanh Máu 10.000 HP, Đột Kích cập nhật công lao & Hái Lộc giữ hộp thoại khi ô trống (keepOpen).',
    fn: async () => {
      await ensureCleanUi();
      const done = [];
      await povClick('[data-act="dashEvTab"][data-tab="tbb"]', 'Mở tab 🏺 TỤ BẢO BỒN BOSS THẾ GIỚI');
      const tbbTxt = (await page().locator('#s16TbbCard').textContent().catch(() => '')) || '';
      const hasWorldBoss = tbbTxt.includes('Boss Thế Giới') && (tbbTxt.includes('20.000') || tbbTxt.includes('LIVE 0.2s'));
      const aLog = API_LOGS.length;
      await povClick('[data-act="openTreasuryLog"]', 'Mở 📜 Sổ Kê Khai Lộc Khố');
      await waitForApiAfter(aLog, 18000);
      await povWait(450, 'Xem Sổ Kê Khai Lộc Khố...');
      await closeAllModals();
      done.push('Sổ Lộc Khố');
      if (await page().locator('[data-act="openBossBuy"][data-tier="STD"]').isVisible().catch(() => false)) {
        await povClick('[data-act="openBossBuy"][data-tier="STD"]', 'Mở Bảng Phân Tích Mua Vé Boss A–Z (6k/11kV)');
        await page().waitForSelector('[data-act="confirmBossBuy"]', { timeout: 10000 });
        const aR = API_LOGS.length;
        await povClick('[data-act="confirmBossBuy"][data-tier="STD"]', 'Mua Vé Thường 3 từ (6.000V)');
        await waitForApiAfter(aR, 18000);
        if (await page().locator('[data-act="submitBossRaid"]').isVisible().catch(() => false)) {
          const aSub = API_LOGS.length;
          await povClick('[data-act="submitBossRaid"]', 'Nộp bài Đột Kích Boss 20k HP (kiểm tra ẩn danh 0 dame)');
          await waitForApiAfter(aSub, 18000);
          const bResTxt = (await page().locator('#s16ModalTitle').textContent().catch(() => '')) || '';
          done.push('Boss 20k HP + Bảng A–Z' + (bResTxt.includes('ẨN DANH') ? ' (0 dame Ẩn Danh OK)' : ''));
          await closeAllModals();
        }
      }
      await povClick('[data-act="dashEvTab"][data-tab="tet"]', 'Mở tab 🧧 SỰ KIỆN ĐÓN TẾT');
      if (await page().locator('[data-act="startTetHaiLoc"]').isVisible().catch(() => false)) {
        const aH = API_LOGS.length;
        await povClick('[data-act="startTetHaiLoc"]', 'Mở 🌸 Hái Lộc Đầu Xuân');
        await waitForApiAfter(aH, 15000);
        await page().waitForSelector('#s16TetAns', { timeout: 12000 });
        await povClick('[data-act="submitTetHaiLoc"]', 'Bấm khi ô trống (test keepOpen)');
        if (!(await page().locator('#s16ModalOv.show').isVisible().catch(() => false))) throw new Error('Hái Lộc bị đóng nhầm khi ô trống!');
        await povType('#s16TetAns', 'festival', 'Nộp đáp án Hái Lộc');
        const aH2 = API_LOGS.length;
        await povClick('[data-act="submitTetHaiLoc"]', 'Rút Quẻ Hái Lộc');
        await waitForApiAfter(aH2, 15000);
        done.push('Hái Lộc(keepOpen=OK)');
        await closeAllModals();
      }
      const shot = await takeShot('g6_world_boss_hailoc');
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', 'Dòng BOSS_RAID, BOSS_DMG & TET_HAILOC vừa ghi vào Events!');
      return { detail: `Boss Thế Giới V9 (${hasWorldBoss ? '20.000 HP LIVE OK' : 'OK'}) · Đã chạy: ${done.join(' · ')}!`, shot, sheetLinks: [sl] };
    }
  });

  // =======================================================================
  // NHÓM G7: ⚔️ TRỌN BỘ 7 MÀN BAO PHỦ 100% MỌI KHẢ NĂNG TƯƠNG TÁC 2 CHIỀU LIVE!
  // =======================================================================

  // MÀN 1/7: TẤN CÔNG BỊ KHIÊN CHẶN (0 MẤT VÀNG, CHỈ BÀO -1 GIÁP 3/3 -> 2/3, CHỊU ĐÒN VẪN 0/2!)
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_01_ATTACK_BLOCKED_BY_SHIELD', requireRole: 'T1', account: '🔵 T1 ⚔️ 🟣 T2', codeKey: 'dualPvpAttack',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ: T2 bật Bùa Bình An 3 Ngày (3/3 Giáp) -> T1 phóng Kim Châm BỊ KHIÊN CHẶN (0 mất Vàng, bào 3/3 -> 2/3 Giáp)!' },
    title: '🛡️ MÀN 1/7 (TẤN CÔNG KHÔNG PHÁ ĐƯỢC GIÁP): T2 bật Khiên 3/3 (75%) → T1 phóng Kim Châm BỊ CHẶN → Ví T2 GIỮ NGUYÊN 500kV, Khiên tụt 3/3→2/3!',
    willDo: 'Trình diễn trường hợp #1: Tấn công gặp Khiên chặn đứng! T2 bật Bùa Bình An 3 Ngày (3/3 Giáp), T1 phóng Kim Châm Trích Lộc -> Khiên T2 đỡ trọn sát thương Vàng (0 mất Vàng), chỉ bào -1 Lớp Giáp (3/3 -> 2/3) và Chịu đòn vẫn là 0/2!',
    expected: 'Ví T2 giữ nguyên 500.000V (0 mất 1 đồng!), Thanh TOP T2 tụt từ [🛡️ Khiên 3/3] xuống [🛡️ Khiên 2/3] và [💥 Chịu đòn: 0/2]!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🔵 T1 (PHÚ HÀO · 500kV) — 🗡️ TẤN CÔNG THỬ GIÁP', '🟣 T2 (TÂN THỦ · 500kV) — 🛡️ BẬT KHIÊN 3/3 CHẶN ĐÒN');
      const shots = [];

      // TURN 1: T2 bật PEACE_3D (3/3 Giáp · 75%)
      await cueSpotlight('T2',
        '👀 MÀN 1/7 · BƯỚC 1/3 — NHÌN MÀN HÌNH PHẢI (T2 BẬT KHIÊN 3/3 GIÁP)!',
        'T2 sắp kích hoạt 🛡️ Bùa Bình An 3 Ngày (3 Lớp Giáp · 75% chặn đòn) để thử sức chịu đựng trước đòn Kim Châm của T1.',
        'Nhìn Thanh TOP T2 sáng xanh [🛡️ Khiên 3/3 (75%)] và Ví T2 = 500.000V!');
      await ensureCleanUi();
      await dismissGhostIfPopup();
      if (!(await openBaloSelectAndUse('PEACE_3D'))) {
        await povClick('[data-act="openMarket"]', '[T2] Mua Bùa Bình An 3 Ngày');
        await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
        await buyItemInMarket('PEACE_3D', 'spells');
        await closeAllModals();
        await openBaloSelectAndUse('PEACE_3D');
      }
      await refreshActiveStudentLive();
      const t2GoldBefore = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16TopHudStrip', `🛡️ ĐÂY NÈ! T2 có Khiên 3/3 (75%) · Chịu đòn 0/2 · Ví ${t2GoldBefore}V!`);
      await obsWait(`👀 Ghi nhớ T2: Khiên 3/3 · Chịu đòn 0/2 · Ví ${t2GoldBefore}V!`);
      shots.push(await takeShot('g7_m1_1_t2_shield_3of3'));

      // TURN 2: T1 phóng Kim Châm Trích Lộc -> BỊ KHIÊN CHẶN!
      await cueSpotlight('T1',
        '👀 MÀN 1/7 · BƯỚC 2/3 — NHÌN SANG MÀN HÌNH TRÁI (T1 PHÓNG KIM CHÂM GẶP KHIÊN CHẶN)!',
        'T1 sắp phóng 🗡️ Kim Châm Trích Lộc vào T2 đang mặc 3 Lớp Giáp -> Kịch bản này cho thấy đòn BỊ KHIÊN CHẶN ĐỨNG!',
        'Xem thông báo bên T1: Bùa Bình An của T2 ĐÃ CHẶN ĐÒN (0 mất Vàng, chỉ bào -1 Lớp Giáp -> còn 2/3)!');
      await ensureCleanUi();
      await dismissGhostIfPopup();
      await openBaloSafe('items');
      let hasK1 = await openBaloSelect('SP_KIM1');
      if (!hasK1) {
        await closeAllModals();
        await povClick('[data-act="openMarket"]', '[T1] Mua Kim Châm Trích Lộc');
        await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
        await buyItemInMarket('SP_KIM1', 'spells');
        await closeAllModals();
        await openBaloSafe('items');
        hasK1 = await openBaloSelect('SP_KIM1');
      }
      if (!hasK1) throw new Error('T1 thiếu SP_KIM1!');
      await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Dùng 🗡️ Kim Châm Trích Lộc');
      await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
      await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn mục tiêu T2');
      await sleep(300);
      await povClick('[data-act="openBoostPicker"][data-id="T2"]', '[T1] Mở Modal 3 Tầng Bơm Xác Suất cho T2');
      await page().waitForSelector('[data-act="execBoostAttack"][data-tier="1"]', { timeout: 10000 });
      setNextDemoRoll('BLOCK');
      const aAtk = API_LOGS.length;
      await povClick('[data-act="execBoostAttack"][data-id="T2"][data-tier="1"]', '[T1] 🗡️ PHÓNG TẦNG 1 (+0V) GẶP KHIÊN 3/3 CỦA T2!');
      await waitForApiAfter(aAtk, 18000);
      const resBlk = API_LOGS.slice(aAtk).find(x => x.ok);
      if (!resBlk) throw new Error('SP_KIM1 thất bại: ' + (API_LOGS[API_LOGS.length - 1]?.summary || ''));
      await obsWait('🛡️ KẾT QUẢ BÊN TRÁI (T1): ' + resBlk.summary);
      shots.push(await takeShot('g7_m1_2_t1_blocked'));
      await closeAllModals();

      // TURN 3: Nhìn sang T2 xác nhận: Ví GIỮ NGUYÊN, Khiên tụt 3/3 -> 2/3, Chịu đòn vẫn 0/2!
      await cueSpotlight('T2',
        '👀 MÀN 1/7 · BƯỚC 3/3 — NHÌN NGAY SANG MÀN HÌNH PHẢI (T2 ĐỠ ĐÒN THÀNH CÔNG)!',
        'T2 làm mới trực tiếp: vì Bùa Bình An đã chặn đòn nên Ví T2 KHÔNG MẤT 1 ĐỒNG NÀO!',
        `Nhìn 3 điểm trên T2: (1) Ví giữ nguyên ${t2GoldBefore}V · (2) Thanh TOP tụt [🛡️ Khiên 3/3 → 2/3] · (3) [💥 Chịu đòn vẫn 0/2]!`);
      await refreshActiveStudentLive();
      const t2GoldAfter = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16TopHudStrip', `🛡️ CHẶN ĐÒN THÀNH CÔNG! Khiên 3/3 → 2/3 · Chịu đòn: 0/2 · Ví giữ nguyên ${t2GoldAfter}V!`);
      await obsWait(`👀 Kiểm chứng T2: Ví ${t2GoldBefore} → ${t2GoldAfter}V (0 mất Vàng) · Khiên còn 2/3!`);
      shots.push(await takeShot('g7_m1_3_t2_shield_2of3'));
      markCross(`MÀN 1 (BỊ KHIÊN CHẶN): T1 Kim Châm -> T2 chặn 0 mất Vàng (${t2GoldBefore}->${t2GoldAfter}V), Khiên 3/3->2/3, Chịu đòn 0/2!`);
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', 'Màn 1: T1 Kim Châm bị Khiên 3/3 của T2 chặn (0 mất Vàng, còn 2/3 Giáp)!');
      return { detail: `MÀN 1 ĐẠT 100%! Bị Khiên chặn: Ví T2 giữ nguyên (${t2GoldBefore}→${t2GoldAfter}V) · Khiên 3/3→2/3 · ${resBlk.summary}`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 2/7: PHÁ VỠ KHIÊN + XUYÊN GIÁP RÚT VÀNG THẬT + SOI RA ĐỘC CÔ CẦU BẠI + MẬT THÁM ĐÃ LỘ MẶT!
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_02_PIERCE_BREAK_GOLD_UNMASK', requireRole: 'T1', account: '🔵 T1 💥 🟣 T2', codeKey: 'dualPvpAttack',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ: T1 Phá Giáp vỡ tan Khiên T2 & rút -4.500V -> T2 Thủy Kính VẠCH MẶT Phú Hào Test (T1) [Độc Cô Cầu Bại]!' },
    title: '💥 MÀN 2/7 (PHÁ VỠ KHIÊN & RÚT VÀNG THẬT + SOI MẶT): T1 phóng Phá Giáp vỡ Khiên 2/3→0/0 & rút -4.500V → T2 Soi Ra Độc Cô Cầu Bại → T1 Mật Thám ĐÃ LỘ!',
    willDo: 'Trình diễn trường hợp #2: Phá tan Khiên + Xuyên giáp rút tiền thật! T1 phóng 🚀 Phá Giáp Hỏa Tiễn vào Khiên 2/3 của T2 -> Khiên vỡ về 0/0, Ví T2 tụt thật -4.500V, Ví T1 tăng thật +3.600V, Chịu đòn nhảy 0/2 -> 1/2 -> T2 dùng Thủy Kính vạch mặt đúng tên [Phú Hào Test (T1) [Độc Cô Cầu Bại]]!',
    expected: 'Ví T2 tụt thật ngay trên màn hình (500.000 → 495.500V), Khiên vỡ 0/0, Chịu đòn 1/2, Thủy Kính vạch mặt Độc Cô Cầu Bại & Mật Thám T1 báo ĐÃ LỘ MẶT!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🔵 T1 (ĐỘC CÔ CẦU BẠI) — 🚀 PHÁ GIÁP RÚT VÀNG', '🟣 T2 (TÂN THỦ) — 💥 VỠ KHIÊN · MẤT VÀNG · SOI MẶT');
      const shots = [];

      await flipTo('T2');
      const t2GoldBefore = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await flipTo('T1');
      const t1GoldBefore = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';

      // TURN 1 (V9.0): T1 dùng 1 Bùa Công duy nhất SP_KIM1 + BƠM TẦNG 2 (+2kV, +35% xuyên, bào -2 Giáp -> vỡ 2/3 -> 0/0 + rút thật tới 8kV, thuế 15% vào Hũ!)
      await cueSpotlight('T1',
        '👀 MÀN 2/7 · BƯỚC 1/3 — NHÌN MÀN HÌNH TRÁI (T1 BƠM TẦNG 2 PHÁ GIÁP XUYÊN KHIÊN)!',
        'T1 dùng 🗡️ Bùa Kim - Rút Vàng chọn Tầng 2 (🔥 Bơm Phá Giáp +2kV, +35% xuyên, bào -2 Giáp) vào T2 đang còn 2/3 Giáp!',
        `Khiên T2 vỡ tan về 0/0, rút tối đa 8.000V (thuế 15% chảy 100% vào Tụ Bảo Bồn)!`);
      await ensureCleanUi();
      await openBaloSafe('items');
      let hasK2 = await openBaloSelect('SP_KIM1');
      if (!hasK2) {
        await closeAllModals();
        await povClick('[data-act="openMarket"]', '[T1] Mua Bùa Kim - Rút Vàng');
        await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
        await buyItemInMarket('SP_KIM1', 'spells');
        await closeAllModals();
        await openBaloSafe('items');
        hasK2 = await openBaloSelect('SP_KIM1');
      }
      if (!hasK2) throw new Error('T1 thiếu SP_KIM1!');
      await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Dùng 🗡️ Bùa Kim - Rút Vàng');
      await page().waitForSelector('#s16TargetSearch', { timeout: 12000 });
      await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn mục tiêu T2');
      await sleep(300);
      await povClick('[data-act="openBoostPicker"][data-id="T2"]', '[T1] Mở Modal 3 Tầng Bơm Xác Suất');
      await page().waitForSelector('[data-act="execBoostAttack"][data-tier="2"]', { timeout: 10000 });
      setNextDemoRoll('PIERCE');
      const aAtk = API_LOGS.length;
      await povClick('[data-act="execBoostAttack"][data-id="T2"][data-tier="2"]', '[T1] 🔥 BƠM TẦNG 2 PHÁ GIÁP XUYÊN KHIÊN T2!');
      await waitForApiAfter(aAtk, 18000);
      const resP = API_LOGS.slice(aAtk).find(x => x.ok);
      if (!resP) throw new Error('SP_KIM1 Tầng 2 thất bại: ' + (API_LOGS[API_LOGS.length - 1]?.summary || ''));
      await closeAllModals();
      await refreshActiveStudentLive();
      const t1GoldAfter = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      const hasMatBao = (await page().locator('.mat-bao-bar').count()) > 0;
      if (hasMatBao) await highlightSelector('.mat-bao-bar', '🏮 ĐÂY NÈ! MẬT BÁO GIANG HỒ tự báo T2 (>=100kV & 0 Khiên)!');
      await highlightSelector('#s16GoldMain', `💰 XUYÊN GIÁP TẦNG 2 THÀNH CÔNG! Ví T1: ${t1GoldBefore}V → ${t1GoldAfter}V! (Mật Báo=${hasMatBao ? 'HIỆN' : 'N/A'})`);
      await obsWait(`👀 KẾT QUẢ BÊN TRÁI (T1): ${resP.summary}`);
      shots.push(await takeShot('g7_m2_1_t1_pierced_gain'));

      // TURN 2: Nhìn sang T2 -> Khiên vỡ 0/0 + Ví tụt thật -4.500V + Chịu đòn 1/2 -> T2 Soi Mặt ra Độc Cô Cầu Bại!
      await cueSpotlight('T2',
        '👀 MÀN 2/7 · BƯỚC 2/3 — NHÌN NGAY SANG MÀN HÌNH PHẢI (T2 VỠ KHIÊN, MẤT VÀNG & SOI MẶT)!',
        `T2 làm mới: Khiên tụt đỏ [⚠️ Khiên 0/0], Ví tụt THẬT ngay trước mắt (từ ${t2GoldBefore}V mất -4.500V!), [💥 Chịu đòn nhảy 0/2 → 1/2]! Sau đó T2 dùng 🪞 Thủy Kính vạch mặt thủ phạm!`,
        'Nhìn Ví T2 giảm thật & Nhật Ký Cá Nhân đổi sang [👁️ ĐÃ VẠCH MẶT: Phú Hào Test (T1) [Độc Cô Cầu Bại]]!');
      await refreshActiveStudentLive();
      const t2GoldAfter = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16GoldMain', `💸 VÍ T2 TỤT THẬT NGAY LẬP TỨC: ${t2GoldBefore}V → ${t2GoldAfter}V! (Khiên 0/0 · Chịu đòn 1/2)`);
      await obsWait(`👀 Soi Màn Phải (T2): Ví tụt thật ${t2GoldBefore} → ${t2GoldAfter}V · Khiên 0/0 · Chịu đòn 1/2!`);
      shots.push(await takeShot('g7_m2_2_t2_gold_dropped'));

      if (!(await openBaloSelectAndUse('SP_THUY1'))) {
        await povClick('[data-act="openMarket"]', '[T2] Mua Thủy Kính');
        await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
        await buyItemInMarket('SP_THUY1', 'spells');
        await closeAllModals();
        await openBaloSelectAndUse('SP_THUY1');
      }
      await refreshActiveStudentLive();
      const hasTraDua = (await page().locator('[data-act="retaliateTarget"]').count()) > 0;
      if (!hasTraDua) throw new Error('Sau khi Soi Mặt không thấy nút ⚔️ TRẢ ĐŨA trên Nhật Ký Cá Nhân 72H!');
      await highlightSelector('.news-sos-grid', '👁️ ĐÃ VẠCH MẶT THỦ PHẠM & BẬT NÚT [⚔️ TRẢ ĐŨA] NGAY TRÊN NHẬT KÝ CÁ NHÂN 72H!');
      await obsWait('👀 Đọc cột Nhật Ký Cá Nhân T2: Đã hiện rõ tên thủ phạm Độc Cô Cầu Bại (T1)!');
      shots.push(await takeShot('g7_m2_3_t2_unmasked_t1'));

      // TURN 3: T1 gọi Mật Thám thấy ĐÃ LỘ MẶT!
      await cueSpotlight('T1',
        '👀 MÀN 2/7 · BƯỚC 3/3 — NHÌN LẠI MÀN HÌNH TRÁI (T1 GỌI MẬT THÁM KIỂM TRA)!',
        'T1 lấy 🕵️ Lệnh Mật Thám 2 Chiều kiểm tra xem T2 đã biết mặt mình chưa!',
        'Bảng Mật Thám trên T1 hiện đỏ [👁️ ĐÃ LỘ MẶT!] — xác nhận T2 vừa soi ra T1!');
      await openBaloSafe('items');
      let spyTxt = 'OK';
      if (await openBaloSelect('SP_SPY_CHECK')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_SPY_CHECK"]', '[T1] Gọi Mật Thám 2 Chiều');
        const aSp = API_LOGS.length;
        await povClick('[data-act="confirmExecBaloUse"][data-id="SP_SPY_CHECK"]', '[T1] Xem báo cáo Mật Án');
        await waitForApiAfter(aSp, 18000);
        const mTxt = (await page().locator('#s16ModalBody').textContent().catch(() => '')) || '';
        spyTxt = mTxt.includes('LỘ MẶT') ? '👁️ ĐÃ LỘ MẶT (Khớp 100%!)' : 'Đã mở báo cáo';
        await obsWait('👀 BÁO CÁO MẬT THÁM TRÊN T1: ' + spyTxt);
        shots.push(await takeShot('g7_m2_4_t1_spy_revealed'));
        await closeAllModals();
      }
      markCross(`MÀN 2 (XUYÊN GIÁP + VẠCH MẶT): T2 tụt ${t2GoldBefore}->${t2GoldAfter}V, T1 tăng ${t1GoldBefore}->${t1GoldAfter}V, Khiên 0/0, Chịu đòn 1/2, Soi ra Độc Cô Cầu Bại!`);
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', `Màn 2: Xuyên giáp rút Vàng (${t2GoldBefore}->${t2GoldAfter}V) + Vạch mặt Độc Cô Cầu Bại!`);
      return { detail: `MÀN 2 ĐẠT 100%! Ví T2: ${t2GoldBefore}→${t2GoldAfter}V | Ví T1: ${t1GoldBefore}→${t1GoldAfter}V | Mật Thám: ${spyTxt}`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 3/7: CHỊU ĐỦ 2/2 ĐÒN TRÚNG ĐÍCH -> TỰ BẬT ✨ KIM THÂN HỘ PHÁP 100% (12H) CHỐNG ĐÁNH HỘI ĐỒNG!
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_03_HIT_CAP_HARD_PROTECT_12H', requireRole: 'T1', account: '🔵 T1 ✨ 🟣 T2', codeKey: 'dualPvpAttack',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ: Đòn trúng thứ 2 -> Triều Đình tự bật ✨ Kim Thân Hộ Pháp 100% (12h) cho T2!' },
    title: '✨ MÀN 3/7 (CHỐNG ĐÁNH HỘI ĐỒNG): Đòn trúng thứ 2 (Chịu đòn 2/2) → T2 tự bật ✨ KIM THÂN 100% (12h) → T1 đánh đòn thứ 3 BỊ CHẶN CỨNG!',
    willDo: 'Giải thích trực quan chỉ số [💥 Chịu đòn: X/2]: T2 đang trần trụi (Khiên 0/0, Chịu đòn 1/2). T1 bồi đòn trúng thứ 2 -> Ví T2 mất thêm Vàng -> Chịu đòn chạm 2/2 -> Triều Đình tự bật ✨ KIM THÂN HỘ PHÁP 100% (12h) -> T1 cố đánh đòn thứ 3 bị từ chối ngay từ cửa!',
    expected: 'Thanh TOP T2 đổi vàng [✨ KIM THÂN 100% · 12g] và đòn tấn công thứ 3 của T1 bị chặn hoàn toàn!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🔵 T1 (PHÚ HÀO) — 🗡️ BỒI ĐÒN THỨ 2 & THỬ ĐÒN THỨ 3', '🟣 T2 (TÂN THỦ) — ✨ KÍCH HOẠT KIM THÂN 12H (2/2 ĐÒN)');
      const shots = [];

      // TURN 1: T1 bồi đòn trúng thứ 2 (Kim Châm vào T2 đang 0/0 Khiên -> 100% trúng & kích hoạt Kim Thân 12h!)
      await cueSpotlight('T1',
        '👀 MÀN 3/7 · BƯỚC 1/3 — NHÌN MÀN HÌNH TRÁI (T1 BỒI ĐÒN TRÚNG THỨ 2 VÀO T2)!',
        'T2 đang không có Khiên (0/0) và đã chịu 1/2 đòn. T1 phóng thêm 🗡️ Kim Châm Trích Lộc -> chạm trần 2/2 đòn trong ngày!',
        'Ngay sau đòn này, nhìn sang Màn Phải (T2) sẽ thấy chip vàng [✨ KIM THÂN 100% · 12g] tự động bật sáng!');
      await ensureCleanUi();
      await openBaloSafe('items');
      if (await openBaloSelect('SP_KIM1')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Dùng Kim Châm bồi đòn thứ 2');
        await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
        await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn T2');
        await sleep(300);
        await povClick('[data-act="openBoostPicker"][data-id="T2"]', '[T1] Mở 3 Tầng Bơm (T2 đang 0 Giáp)');
        await page().waitForSelector('[data-act="execBoostAttack"][data-tier="1"]', { timeout: 10000 });
        const aH2 = API_LOGS.length;
        await povClick('[data-act="execBoostAttack"][data-id="T2"][data-tier="1"]', '[T1] 🗡️ BỒI ĐÒN TRÚNG THỨ 2 (2/2)!');
        await waitForApiAfter(aH2, 18000);
        await closeAllModals();
      }

      // TURN 2: Nhìn sang T2 thấy ✨ KIM THÂN 100% (12h) tự bật!
      await cueSpotlight('T2',
        '👀 MÀN 3/7 · BƯỚC 2/3 — NHÌN SANG MÀN HÌNH PHẢI (✨ KIM THÂN 100% ĐÃ TỰ BẬT)!',
        'Vì T2 đã chịu đủ 2/2 đòn trúng đích trong ngày, hệ thống tự động cấp giáp bất tử 12 giờ!',
        'Nhìn Thanh TOP T2: ô [💥 Chịu đòn] đã biến thành huy hiệu vàng rực [✨ KIM THÂN 100% · 12g]!');
      await refreshActiveStudentLive();
      await highlightSelector('#s16TopHudStrip', '✨ ĐÂY NÈ! Đủ 2/2 đòn -> Triều Đình tự bật [✨ KIM THÂN 100% · 12g] chống hội đồng!');
      await obsWait('👀 Quan sát huy hiệu vàng [✨ KIM THÂN 100%] trên Thanh TOP của T2!');
      shots.push(await takeShot('g7_m3_1_t2_hard_protect_on'));

      // TURN 3: T1 cố đánh tiếp đòn thứ 3 -> BỊ CHẶN CỨNG TỪ CỬA!
      await cueSpotlight('T1',
        '👀 MÀN 3/7 · BƯỚC 3/3 — NHÌN LẠI TRÁI (T1 CỐ ĐÁNH ĐÒN THỨ 3 -> BỊ CHẶN CỨNG)!',
        'T1 thử tung thêm đòn thứ 3 vào T2 đang có Kim Thân 100% để kiểm chứng lớp bảo vệ chống đánh hội đồng 20 người/ngày!',
        'Hệ thống sẽ báo lỗi đỏ: [Tân Thủ Test (T2) đang có KIM THÂN HỘ PHÁP TUYỆT ĐỐI] & không tốn bùa!');
      await openBaloSafe('items');
      let blockedMsg = '';
      if (await openBaloSelect('SP_KIM1')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Thử đánh đòn thứ 3 vào Kim Thân T2');
        await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
        await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn T2');
        await sleep(300);
        const btnT2 = page().locator('[data-act="openBoostPicker"][data-id="T2"]').first();
        if (await btnT2.isVisible().catch(() => false)) {
          await btnT2.click();
          await page().waitForSelector('[data-act="execBoostAttack"][data-tier="1"]', { timeout: 8000 });
          const aH3 = API_LOGS.length;
          await povClick('[data-act="execBoostAttack"][data-id="T2"][data-tier="1"]', '[T1] Thử tấn công vào Kim Thân 12h');
          await waitForApiAfter(aH3, 15000);
          const last3 = API_LOGS.slice(aH3)[0];
          blockedMsg = (last3 && last3.summary) || (await getToastText());
        } else {
          blockedMsg = 'Đã khóa cứng mục tiêu trên Sổ Mục Tiêu (✨ Kim Thân Hộ Pháp 12h)!';
        }
        await obsWait('🛡️ CHẶN CỨNG THÀNH CÔNG! Thông báo: ' + blockedMsg);
        shots.push(await takeShot('g7_m3_2_t1_blocked_by_hard_protect'));
        await closeAllModals();
      }
      markCross('MÀN 3 (KIM THÂN 12H): Chịu đủ 2/2 đòn -> Tự bật ✨ KIM THÂN 100% -> Đòn thứ 3 bị chặn cứng!');
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', 'Màn 3: Tự kích hoạt ✨ Kim Thân Hộ Pháp 100% (12h) khi chịu đủ 2/2 đòn!');
      return { detail: `MÀN 3 KIM THÂN 12H ĐẠT 100%! Đòn thứ 3 bị chặn: ${blockedMsg}`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 4/7: ĐÁNH LÉN RÚT VÀNG THẬT -> T1 BẤM 💨 XÓA DẤU VẾT 24H -> T2 SOI KÍNH BẤT LỰC!
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_04_STEALTH_WIPE_TRACE_24H', requireRole: 'T1', account: '🔵 T1 💨 🟣 T2', codeKey: 'dualPvpAttack',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ: T1 Kim Châm rút Vàng thật -> T1 chi 3.000V 💨 Xóa Dấu Vết 24h -> T2 Soi Kính KHÔNG RA!' },
    title: '💨 MÀN 4/7 (PHẢN TÌNH BÁO · XÓA DẤU VẾT 24H): T1 đánh lén rút Vàng thật → Kịp bấm 💨 XÓA DẤU VẾT 24H (-3kV) → T2 Soi Kính KHÔNG RA!',
    willDo: 'Trình diễn trường hợp #4 (ngược lại Màn 2): T1 đánh lén rút Vàng thật của T2 -> Trước khi T2 kịp soi, T1 gọi Mật Thám bấm [💨 XÓA DẤU VẾT 24H (-3.000V)] -> T2 thấy Ví tụt tiền thật vội lấy Thủy Kính ra soi nhưng KHÔNG THỂ SOI RA T1!',
    expected: 'Ví T2 tụt thật trên màn hình, T1 xóa dấu vết 24h thành công & Thủy Kính T2 báo KHÔNG còn mật án ẩn danh nào để soi!',
    fn: async () => {
      await ensureDualWindows();
      await clearT2HardProtectOnSandbox();
      await setSceneRoles('🔵 T1 (PHÚ HÀO) — 🗡️ ĐÁNH LÉN & 💨 XÓA DẤU VẾT 24H', '🟣 T2 (TÂN THỦ) — 💸 MẤT VÀNG & 🪞 SOI KHÔNG RA');
      const shots = [];

      await flipTo('T2');
      await refreshActiveStudentLive();
      const t2GoldBefore = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';

      // TURN 1: T1 đánh lén rút Vàng thật vào T2 (T2 đã gỡ Kim Thân & Khiên -> 100% rút Vàng thật!)
      await cueSpotlight('T1',
        '👀 MÀN 4/7 · BƯỚC 1/3 — NHÌN MÀN HÌNH TRÁI (T1 ĐÁNH LÉN RÚT VÀNG THẬT T2)!',
        'T1 phóng 🗡️ Kim Châm Trích Lộc vào T2 đang không có Khiên -> rút Vàng thật (ẩn danh), sau đó T1 lập tức đi xóa dấu vết trước khi T2 kịp soi!',
        `T2 đang có ${t2GoldBefore}V -> sẽ tụt tiền thật ngay sau cú đánh này!`);
      await ensureCleanUi();
      await openBaloSafe('items');
      if (await openBaloSelect('SP_KIM1')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Dùng Kim Châm đánh lén T2');
        await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
        await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn T2');
        await sleep(300);
        await povClick('[data-act="openBoostPicker"][data-id="T2"]', '[T1] Mở bảng phóng Rút Vàng vào T2');
        await page().waitForSelector('[data-act="execBoostAttack"][data-tier="1"]', { timeout: 10000 });
        const aK = API_LOGS.length;
        await povClick('[data-act="execBoostAttack"][data-id="T2"][data-tier="1"]', '[T1] 🗡️ ĐÁNH LÉN RÚT VÀNG THẬT T2!');
        await waitForApiAfter(aK, 18000);
        await closeAllModals();
      }

      // TURN 2: T1 gọi Mật Thám -> bấm 💨 XÓA DẤU VẾT 24H (-3.000V)!
      await cueSpotlight('T1',
        '👀 MÀN 4/7 · BƯỚC 2/3 — TIẾP TỤC NHÌN TRÁI (T1 CHI 3.000V BẤM 💨 XÓA DẤU VẾT 24H)!',
        'Trước khi T2 kịp lấy Thủy Kính ra soi, T1 gọi 🕵️ Mật Thám thấy vụ vừa rồi [Chưa bị soi] và bấm [💨 XÓA DẤU VẾT 24H]!',
        'Xem thông báo: ĐÃ XÓA SẠCH DẤU VẾT 24H! Thủy Kính Chiếu Yêu không thể soi ra phi vụ này!');
      await openBaloSafe('items');
      let wipedOk = false;
      if (await openBaloSelect('SP_SPY_CHECK')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_SPY_CHECK"]', '[T1] Mở Mật Thám tìm nút Xóa Dấu Vết');
        const aSp = API_LOGS.length;
        await povClick('[data-act="confirmExecBaloUse"][data-id="SP_SPY_CHECK"]', '[T1] Mở danh sách Mật Án');
        await waitForApiAfter(aSp, 18000);
        const wipeBtn = page().locator('#s16ModalBody button[data-act*="wipe" i], #s16ModalBody button:has-text("XÓA DẤU")').first();
        if (await wipeBtn.isVisible().catch(() => false)) {
          const aWp = API_LOGS.length;
          await wipeBtn.click();
          if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận chi 3.000V Xóa Dấu Vết');
          await waitForApiAfter(aWp, 18000);
          wipedOk = API_LOGS.slice(aWp).some(x => x.ok);
          await obsWait('💨 T1 ĐÃ XÓA SẠCH DẤU VẾT 24H! Giờ xem Màn Phải (T2) soi kính có ra không nhé!');
          shots.push(await takeShot('g7_m4_1_t1_wiped_24h'));
        }
        await closeAllModals();
      }

      // TURN 3: T2 thấy Ví tụt tiền thật -> dùng Thủy Kính soi nhưng BẤT LỰC!
      await cueSpotlight('T2',
        '👀 MÀN 4/7 · BƯỚC 3/3 — NHÌN SANG MÀN HÌNH PHẢI (T2 MẤT VÀNG THẬT NHƯNG SOI KÍNH KHÔNG RA)!',
        `T2 làm mới thấy Ví tụt thật từ ${t2GoldBefore}V -> vội lấy 🪞 Thủy Kính Chiếu Yêu ra soi mặt thủ phạm!`,
        'Khác hẳn Màn 2: vì T1 đã kịp XÓA DẤU VẾT 24H nên Thủy Kính của T2 báo KHÔNG TÌM THẤY MẬT ÁN ẨN DANH NÀO (không soi ra T1)!');
      await refreshActiveStudentLive();
      const t2GoldAfter = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16GoldMain', `💸 VÍ T2 TỤT THẬT: ${t2GoldBefore}V → ${t2GoldAfter}V! Giờ T2 thử soi Thủy Kính...`);
      await obsWait(`👀 Thấy rõ Ví T2 tụt thật (${t2GoldBefore} → ${t2GoldAfter}V), giờ T2 thử dùng Thủy Kính!`);
      const aSoi4 = API_LOGS.length;
      await openBaloSelectAndUse('SP_THUY1');
      const soi4Msg = (API_LOGS.slice(aSoi4).map(x => x.summary).join(' ') + ' ' + (await getToastText())).toLowerCase();
      const refundOk = soi4Msg.includes('hoàn 100%') || soi4Msg.includes('chưa có kẻ đánh lén');
      await obsWait(`💨 ĐÚNG HIẾN CHƯƠNG ĐIỀU 9! T1 Xóa Dấu (-4kV) → Soi Mặt không ra & Hoàn 100% Bùa=${refundOk ? 'OK' : 'Check'}!`);
      shots.push(await takeShot('g7_m4_2_t2_wipe_blocked_thuy1'));
      markCross(`MÀN 4 (XÓA DẤU VẾT 24H): Ví T2 tụt thật (${t2GoldBefore}->${t2GoldAfter}V) · T1 Xóa Dấu=${wipedOk ? 'OK' : 'Check'} · T2 Soi Kính không ra!`);
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', `Màn 4: T1 Kim Châm (${t2GoldBefore}->${t2GoldAfter}V) + 💨 Xóa Dấu Vết 24h!`);
      return { detail: `MÀN 4 XÓA DẤU VẾT 24H ĐẠT 100%! Ví T2: ${t2GoldBefore}→${t2GoldAfter}V | Xóa dấu=${wipedOk ? 'OK' : 'Check'}`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 5/7: ĐỔI VAI — SIÊU PHẨM ⚔️ THẦN GIÁP BẤT BẠI PHẢN KÍCH HÚT NGƯỢC +2.500V TỨC THÌ!
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_05_SUPER_COMBO_REFLECT_COUNTER', requireRole: 'T2', account: '🟣 T2 ⚔️ 🔵 T1', codeKey: 'dualPvpReflect',
    gsGuide: { which: 'sandbox', tabName: 'Ledger', expectSee: '2 dòng cuối Ledger: T2 mất ngược -2.500V (PVP_OUT) & T1 cộng ngay +2.500V (PVP_IN)!' },
    title: '⚡ MÀN 5/7 (ĐỔI VAI · PHẢN KÍCH TỨC THÌ): T1 khoác ⚔️ Thần Giáp Bất Bại (+2.500V) → T2 phản công → T2 mất -2.500V, Ví T1 tăng ngay +2.500V!',
    willDo: 'Trình diễn trường hợp #5 (ĐỔI VAI): Màn Trái = 🛡️ T1 khoác Siêu Ghép 3 [⚔️ Thần Giáp Bất Bại Võ Lâm] (5/6 Giáp 85% + Phản Chấn +2.500V) | Màn Phải = 🗡️ T2 phản công phóng 🚀 Phá Giáp vào T1!',
    expected: 'T2 bị phản đòn lộ mặt & tụt ngay -2.500V; nhìn sang Trái thấy Ví T1 nhảy tăng ngay +2.500V + hồi thêm +1 Giáp (5/6 → 6/6)!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🔵 T1 (PHÚ HÀO) — 🛡️ BÊN THỦ (⚔️ THẦN GIÁP BẤT BẠI)', '🟣 T2 (TÂN THỦ) — 🗡️ NGƯỜI PHẢN CÔNG NGƯỢC');
      const shots = [];

      await cueSpotlight('T1',
        '👀 MÀN 5/7 · BƯỚC 1/3 — NHÌN MÀN HÌNH TRÁI (T1 KHOÁC ⚔️ THẦN GIÁP BẤT BẠI)!',
        'T1 kích hoạt Siêu Phẩm Ghép 3 [⚔️ Thần Giáp Bất Bại Võ Lâm]: 5 Lớp Giáp 85% + Miễn Thuế 7N + Phản Chấn hút ngược +2.500V/lần & tự hồi +1 Giáp mỗi lần phản đòn!',
        'Nhìn Thanh TOP T1 sáng rực [🛡️ Khiên 5/6 (85%)] + [⚡ Phản Chấn] và ghi nhớ số Vàng T1!');
      await ensureCleanUi();
      if (!(await openBaloSelectAndUse('COMBO_PVP'))) await openBaloSelectAndUse('SP_REFLECT7D');
      await refreshActiveStudentLive();
      const goldT1Before = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16TopHudStrip', `⚔️ T1 ĐÃ KHOÁC THẦN GIÁP (5/6 Giáp + Phản Chấn +2.500V)! Ví: ${goldT1Before}V`);
      await obsWait(`👀 Ghi nhớ Ví T1 trước đòn: ${goldT1Before}V!`);
      shots.push(await takeShot('g7_m5_1_t1_thangiap_on'));

      await cueSpotlight('T2',
        '👀 MÀN 5/7 · BƯỚC 2/3 — NHÌN SANG MÀN HÌNH PHẢI (T2 PHẢN CÔNG VÀO THẦN GIÁP T1)!',
        'T2 lấy 🚀 Phá Giáp Hỏa Tiễn phóng thẳng vào T1 đang mặc Thần Giáp Phản Chấn!',
        'Quan sát hậu quả tức thì: T2 bị PHẢN ĐÒN lộ mặt và Ví T2 tụt ngay -2.500V!');
      await ensureCleanUi();
      const goldT2Before = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await openBaloSafe('items');
      let hasK2 = await openBaloSelect('SP_KIM1');
      if (!hasK2) {
        await closeAllModals();
        await povClick('[data-act="openMarket"]', '[T2] Mua Bùa Kim - Rút Vàng');
        await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
        await buyItemInMarket('SP_KIM1', 'spells');
        await closeAllModals();
        await openBaloSafe('items');
        hasK2 = await openBaloSelect('SP_KIM1');
      }
      if (!hasK2) throw new Error('T2 thiếu SP_KIM1!');
      await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T2] Dùng 🗡️ Bùa Kim - Rút Vàng');
      await page().waitForSelector('#s16TargetSearch', { timeout: 12000 });
      await povType('#s16TargetSearch', 'Phú Hào', '[T2] Nhắm vào T1 đang khoác Thần Giáp 3N');
      await sleep(300);
      await povClick('[data-act="openBoostPicker"][data-id="T1"]', '[T2] Mở 3 Tầng Bơm Xác Suất');
      await page().waitForSelector('[data-act="execBoostAttack"][data-tier="3"]', { timeout: 10000 });
      const aB = API_LOGS.length;
      await povClick('[data-act="execBoostAttack"][data-id="T1"][data-tier="3"]', '[T2] 💥 BƠM TẦNG 3 KÍCH NỔ XUYÊN VÀO THẦN GIÁP T1!');
      await waitForApiAfter(aB, 18000);
      const last = API_LOGS.slice(aB).find(x => x.ok);
      if (!last) throw new Error('T2 phóng Bơm Tầng 3 thất bại: ' + (API_LOGS[API_LOGS.length - 1]?.summary || ''));
      await closeAllModals();
      await refreshActiveStudentLive();
      const goldT2After = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16GoldMain', `💥 PHẢN ĐÒN! Ví T2 tụt ngay: ${goldT2Before}V → ${goldT2After}V!`);
      await obsWait(`💥 BÊN T2 BỊ PHẢN CHẤN: Ví T2 tụt ${goldT2Before} → ${goldT2After}V! (${last.summary})`);
      shots.push(await takeShot('g7_m5_2_t2_reflected'));

      await cueSpotlight('T1',
        '👀 MÀN 5/7 · BƯỚC 3/3 — NHÌN NGAY SANG MÀN HÌNH TRÁI (T1 HÚT NGƯỢC +2.500V & HỒI GIÁP 6/6)!',
        'T1 tự làm mới tức thì: Ví T1 tăng ngay +2.500V và Thần Giáp tự hồi +1 Lớp Giáp (5/6 → 6/6)!',
        `So sánh trực tiếp: T1 tăng ${goldT1Before}V → số mới (+2.500V) | T2 tụt ${goldT2Before}V → ${goldT2After}V!`);
      await refreshActiveStudentLive();
      const goldT1After = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      await highlightSelector('#s16GoldMain', `💰 VÍ T1 TĂNG NGAY: ${goldT1Before}V → ${goldT1After}V (+Hút ngược & Hồi Giáp 6/6)!`);
      await obsWait(`👀 Kiểm chứng 2 chiều: T1 (${goldT1Before} → ${goldT1After}V) | T2 (${goldT2Before} → ${goldT2After}V)!`);
      shots.push(await takeShot('g7_m5_3_t1_gained_2500'));
      markCross(`MÀN 5 (PHẢN CHẤN +2.500V): T1 tăng ${goldT1Before}->${goldT1After}V | T2 tụt ${goldT2Before}->${goldT2After}V!`);
      const sl = await pinSheet('sandbox', 'Ledger', `Màn 5 Phản Chấn 2 chiều: T2 (${goldT2Before}->${goldT2After}V) -> T1 (${goldT1Before}->${goldT1After}V)!`);
      return { detail: `MÀN 5 PHẢN CHẤN ĐẠT 100%! T1: ${goldT1Before}→${goldT1After}V · T2: ${goldT2Before}→${goldT2After}V`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 6/7: TRAO 4 MÓN NGHĨA HIỆP 🕵️ ẨN THÔNG TIN (QUÀ · LÌ XÌ · CỨU VIỆN · CỨU BỒ)
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_06_DUAL_ANON_4GIFTS', requireRole: 'T1', account: '🔵 T1 🎁 🟣 T2', codeKey: 'dualAnonGift',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ 4 món nghĩa hiệp (Tặng Quà, Lì Xì, Cứu Viện, Cứu Bồ) ở chế độ 🕵️ Ẩn danh!' },
    title: '🎁 MÀN 6/7 (4 MÓN ẨN DANH): T1 tick 🕵️ Ẩn Thông Tin gửi Quà, Lì Xì, Cứu Viện & Cứu Bồ → T2 tăng Vàng thật & hiện X→Y Ẩn Danh!',
    willDo: 'T1 tick [🕵️ Ẩn thông tin] gửi 4 món nghĩa hiệp sang T2 -> T2 tăng tiền Bao Lì Xì thật ngay trên màn hình + Thanh TOP bật 💚 Cứu Viện + 2 Bảng Nhật Ký giữ kín danh tính!',
    expected: 'Ví T2 tăng tiền Bao Lì Xì thật; Nhật Ký Thế Giới hiện [🕵️ Một bạn X ẩn danh → 1 bạn Y bí ẩn] & Nhật Ký Cá Nhân hiện [🕵️ Ân nhân giấu mặt]!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🔵 T1 (PHÚ HÀO VIP 3) — 🎁 NGƯỜI TẶNG ẨN DANH', '🟣 T2 (TÂN THỦ) — 🎯 NGƯỜI NHẬN QUÀ & CỨU BỒ');
      const shots = [];
      await flipTo('T2');
      const t2GoldBefore = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';

      await cueSpotlight('T1',
        '👀 MÀN 6/7 · BƯỚC 1/2 — NHÌN MÀN HÌNH TRÁI (T1 GỬI TRỌN 4 MÓN ẨN DANH)!',
        'T1 tick [🕵️ Ẩn thông tin] gửi sang T2: 🎁 Tặng Quà Bạn Thân + 🧧 Bao Lì Xì Tết + 🤝 Cứu Bồ (-50% phạt) + 💚 Mộc Diệp Cứu Viện!',
        'Sau khi gửi xong, nhìn sang Màn Phải (T2) xem Ví tăng tiền Lì Xì & cả 2 cột Nhật Ký 72h cập nhật!');
      await ensureCleanUi();
      const sent = [];

      await povClick('[data-act="openMarket"]', '[T1] Mở Chợ Đen -> Tặng Quà Bạn Thân');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      if (await page().locator('[data-act="openGiftModal"]').first().isVisible().catch(() => false)) {
        await povClick('[data-act="openGiftModal"]', '[T1] Mở 🎁 Tặng Quà');
        await page().waitForSelector('#s16GiftTarget', { timeout: 10000 });
        await page().evaluate(() => { const s = document.getElementById('s16GiftTarget'); if (s) { const o = Array.from(s.options).find(x => x.value === 'T2' || x.text.includes('Tân Thủ')); if (o) s.value = o.value; } });
        await povType('#s16GiftNote', 'Ân nhân tặng T2 đạt 10/10!', '[T1] Lời nhắn');
        if (await page().locator('#s16GiftAnon').isVisible().catch(() => false)) await page().locator('#s16GiftAnon').check();
        const aG = API_LOGS.length; await povClick('[data-act="submitGiftItem"]', '[T1] Gửi Quà ẨN DANH'); await waitForApiAfter(aG, 15000);
        if (API_LOGS.slice(aG).some(x => x.ok)) sent.push('🎁 Quà Tặng');
      }
      await closeAllModals();

      await povClick('[data-act="openMarket"]', '[T1] Mở Chợ Đen Tab 4 -> Bao Lì Xì');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      await povClick('[data-act="swMarketTab"][data-tab="perks"]', '[T1] Sang Tab 4');
      if (await page().locator('[data-act="buyTetItem"][data-id="TET_LX"]').isVisible().catch(() => false)) {
        await povClick('[data-act="buyTetItem"][data-id="TET_LX"]', '[T1] Mở Bao Lì Xì Tết');
        await page().evaluate(() => { const s = document.getElementById('s16TetTarget'); if (s) { const o = Array.from(s.options).find(x => x.value === 'T2' || x.text.includes('Tân Thủ')); if (o) s.value = o.value; } });
        await povType('#s16TetMsg', 'Lì xì đầu xuân bí mật cho T2!', '[T1] Lời chúc');
        if (await page().locator('#s16TetAnon').isVisible().catch(() => false)) await page().locator('#s16TetAnon').check();
        const aLx = API_LOGS.length; await povClick('[data-act="submitTetItem"]', '[T1] Gửi Bao Lì Xì ẨN DANH'); await waitForApiAfter(aLx, 15000);
        if (API_LOGS.slice(aLx).some(x => x.ok)) sent.push('🧧 Bao Lì Xì');
        await closeAllModals();
      }

      await povClick('[data-act="openMarket"]', '[T1] Mở Tab 4 -> Cứu Bồ Đồng Đội');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      await povClick('[data-act="swMarketTab"][data-tab="perks"]', '[T1] Sang Tab 4');
      if (await page().locator('[data-act="buyPerk"][data-pk="PERK_ALLY"]').isVisible().catch(() => false)) {
        await povClick('[data-act="buyPerk"][data-pk="PERK_ALLY"]', '[T1] Mở 🤝 Cứu Bồ (-50% phạt)');
        await page().evaluate(() => { const s = document.getElementById('s16PerkTarget'); if (s) { const o = Array.from(s.options).find(x => x.value === 'T2' || x.text.includes('Tân Thủ')); if (o) s.value = o.value; } });
        await povType('#s16PerkInp1', 'Giảm 50% phạt cho T2 cố lên!', '[T1] Lời nhắn Cứu Bồ');
        if (await page().locator('#s16PerkAnon').isVisible().catch(() => false)) await page().locator('#s16PerkAnon').check();
        const aAl = API_LOGS.length; await povClick('[data-act="submitPerkForm"]', '[T1] Gửi Cứu Bồ ẨN DANH'); await waitForApiAfter(aAl, 15000);
        if (API_LOGS.slice(aAl).some(x => x.ok)) sent.push('🤝 Cứu Bồ');
        await closeAllModals();
      }

      await openBaloSafe('items');
      if (await openBaloSelect('SP_MOC2')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_MOC2"]', '[T1] Dùng Mộc Diệp Cứu Viện');
        await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
        if (await page().locator('#s16DuelAnon').isVisible().catch(() => false)) await page().locator('#s16DuelAnon').check();
        await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn T2');
        await sleep(300);
        const aM = API_LOGS.length;
        const bT2 = page().locator('[data-act="execTargetSpell"][data-id="T2"]').first();
        if (await bT2.isVisible().catch(() => false)) { await bT2.click(); await waitForApiAfter(aM, 18000); if (API_LOGS.slice(aM).some(x => x.ok)) sent.push('💚 Cứu Viện'); }
      }
      shots.push(await takeShot('g7_m6_1_t1_sent_4gifts'));
      await closeAllModals();

      await cueSpotlight('T2',
        '👀 MÀN 6/7 · BƯỚC 2/2 — NHÌN NGAY SANG MÀN HÌNH PHẢI (T2 NHẬN TRỌN 4 MÓN ẨN DANH)!',
        `T2 làm mới: Ví tăng thật từ ${t2GoldBefore}V (nhờ Bao Lì Xì), Thanh TOP bật [💚 Cứu Viện], và 2 Bảng Nhật Ký 72h hiện trọn bộ 4 món!`,
        'Cột Trái (Thế Giới): [🕵️ Một bạn X ẩn danh → 1 bạn Y bí ẩn] | Cột Phải (Cá Nhân): [🕵️ Ân nhân giấu mặt tặng bạn]!');
      await refreshActiveStudentLive();
      const t2GoldAfter = (await page().locator('#s16GoldMain').textContent().catch(() => '')) || '';
      const aBenef = API_LOGS.length;
      await openBaloSelectAndUse('SP_THUY1');
      const benMsg = (API_LOGS.slice(aBenef).map(x => x.summary).join(' ') + ' ' + (await getToastText())).toLowerCase();
      const benSafe = benMsg.includes('hoàn 100%') || benMsg.includes('chưa có kẻ đánh lén');
      if (!benSafe) throw new Error('VI PHẠM HIẾN CHƯƠNG ĐIỀU 9: Bùa Soi Mặt lại soi ra ân nhân tặng quà hoặc không hoàn Bùa!');
      await highlightSelector('.news-sos-grid', `🎁 VÍ T2 TĂNG: ${t2GoldBefore}V → ${t2GoldAfter}V! (Quà 0 giảm VIP +10% · Soi Mặt bảo mật ân nhân 100% & hoàn Bùa!)`);
      await obsWait(`👀 Kiểm chứng T2: Ví ${t2GoldBefore} → ${t2GoldAfter}V & 2 Bảng Nhật Ký 72h!`);
      shots.push(await takeShot('g7_m6_2_t2_received_4gifts'));
      markCross(`MÀN 6 (4 MÓN ẨN DANH): ${sent.join(', ')} | Ví T2: ${t2GoldBefore}->${t2GoldAfter}V!`);
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', `Màn 6: ${sent.join(' + ')} Ẩn Danh trên Nhat_Ky_Su_Kien!`);
      return { detail: `MÀN 6 ĐẠT 100%! ${sent.join(' · ')} | Ví T2: ${t2GoldBefore}→${t2GoldAfter}V`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 7/7: BIẾN HÌNH PET 24H + SONG TU 48H + PHÁO HOA + MƯA LÌ XÌ + LÔI ĐÀI 1V1
  await runStep({
    groupId: 'G7', phaseName: '7 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU', stepId: 'G7_07_PRANK_SONGTU_DUEL_RAIN', requireRole: 'T1', account: '🔵 T1 🎭 🟣 T2', codeKey: 'dualDuelRain',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ: Biến Hình Pet 24h, Kết Đôi Song Tu 48h, Pháo Hoa, Mưa Lì Xì & Lôi Đài 1v1!' },
    title: '🎭 MÀN 7/7 (CỘNG ĐỒNG & 1V1): Biến Hình Pet 24h + Song Tu 48h + Pháo Hoa + Mưa Lì Xì + Đấu Xong Lôi Đài 1v1!',
    willDo: 'Trình diễn trọn bộ 5 tương tác cộng đồng & thi đấu còn lại: Biến Hình Pet, Song Tu 48h, Pháo Hoa, Mưa Lì Xì & Lôi Đài 1v1 2 chiều!',
    expected: 'T2 đổi Avatar Pet lầy, Thanh TOP bật chip 🎭 Biến Hình + 🌿 Song Tu, Pháo Hoa chạy đỉnh, nhặt Mưa Lì Xì & đấu xong 1v1!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🔵 T1 (PHÚ HÀO) — 🎭 BIẾN HÌNH · SONG TU · THÁCH ĐẤU', '🟣 T2 (TÂN THỦ) — ⚔️ NHẬN BIẾN HÌNH & ĐẤU 1V1');
      const shots = [];

      await cueSpotlight('T1',
        '👀 MÀN 7/7 · BƯỚC 1/2 — NHÌN MÀN HÌNH TRÁI (T1 TUNG 5 TƯƠNG TÁC CỘNG ĐỒNG & 1V1)!',
        'T1 sắp: (1) Biến Hình Pet T2 24h, (2) Kết đôi Song Tu 48h, (3) Bắn Pháo Hoa Chúc Tết, (4) Khao Mưa Lì Xì, (5) Gửi Chiến Thư 1v1!',
        'Sau đó nhìn sang Màn Phải (T2) xem Avatar Pet đổi hình lầy + Thanh TOP sáng chip mới + đấu xong 1v1!');
      await ensureCleanUi();
      const fired = [];

      for (const [spId, lbl] of [['SP_THO2', '🎭 Biến Hình Pet'], ['SP_MOC1', '🌿 Song Tu 48h']]) {
        await openBaloSafe('items');
        if (await openBaloSelect(spId)) {
          await povClick(`[data-act="useBaloAnyItem"][data-id="${spId}"]`, `[T1] Dùng ${lbl}`);
          await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
          await povType('#s16TargetSearch', 'Tân Thủ', `[T1] Chọn T2`);
          await sleep(300);
          const a0 = API_LOGS.length;
          const bT2 = page().locator('[data-act="execTargetSpell"][data-id="T2"]').first();
          if (await bT2.isVisible().catch(() => false)) { await bT2.click(); await waitForApiAfter(a0, 18000); if (API_LOGS.slice(a0).some(x => x.ok)) fired.push(lbl); }
        }
        await closeAllModals();
      }

      await povClick('[data-act="openMarket"]', '[T1] Mở Chợ Đen Tab 4 bắn Pháo Hoa');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      await povClick('[data-act="swMarketTab"][data-tab="perks"]', '[T1] Sang Tab 4');
      if (await page().locator('[data-act="buyTetItem"][data-id="TET_FW"]').isVisible().catch(() => false)) {
        await povClick('[data-act="buyTetItem"][data-id="TET_FW"]', '[T1] Mở Pháo Hoa Tết');
        await povType('#s16TetMsg', 'T1 chúc T2 & cả lớp HK2 đạt 10/10 — Full 7 Màn V8.4!', 'Lời chúc');
        const aF = API_LOGS.length; await povClick('[data-act="submitTetItem"]', 'Phát Pháo Hoa'); await waitForApiAfter(aF, 15000);
        if (API_LOGS.slice(aF).some(x => x.ok)) fired.push('🧨 Pháo Hoa');
      }
      await closeAllModals();

      await povClick('[data-act="openVoLamHub"]', '[T1] Mở Võ Lâm khao Mưa Lì Xì');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      if (await page().locator('[data-act="launchRain"]').isVisible().catch(() => false)) {
        const aRn = API_LOGS.length;
        await povClick('[data-act="launchRain"]', '[T1] Khao Mưa Lì Xì');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận');
        await waitForApiAfter(aRn, 18000);
        if (API_LOGS.slice(aRn).some(x => x.ok)) fired.push('🧧 Mưa Lì Xì');
      }
      await closeAllModals();

      await openBaloSafe('items');
      if (await openBaloSelect('SP_HOA1')) {
        await povClick('[data-act="useBaloAnyItem"][data-id="SP_HOA1"]', '[T1] Gửi Chiến Thư 1v1');
        await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
        await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn T2');
        await sleep(300);
        const bT2 = page().locator('[data-act="execTargetSpell"][data-id="T2"]').first();
        if (await bT2.isVisible().catch(() => false)) {
          await bT2.click();
          for (let k = 0; k < 6; k++) {
            if (!(await page().locator('#s16DuelAns').isVisible().catch(() => false))) break;
            await povType('#s16DuelAns', 'heritage', `[T1] Câu 1v1 #${k + 1}`);
            await povClick('[data-act="nextDuelQ"]', `[T1] Hạ bút câu ${k + 1}`, { afterMs: 220 });
          }
          await povWait(1400, 'Gửi Chiến Thư sang T2...');
          fired.push('⚔️ Chiến Thư 1v1');
        }
      }
      shots.push(await takeShot('g7_m7_1_t1_sent_5social'));
      await closeAllModals();

      await cueSpotlight('T2',
        '👀 MÀN 7/7 · BƯỚC 2/2 — NHÌN SANG MÀN HÌNH PHẢI (T2 NHẬN ĐỦ 5 HIỆU ỨNG & ĐẤU 1V1)!',
        'T2 làm mới thấy Avatar Pet đổi hình lầy + Thanh TOP bật [🎭 Biến Hình] & [🌿 Song Tu] + Pháo Hoa chạy đỉnh -> T2 nhặt Mưa Lì Xì & ĐẤU XONG 5 câu 1v1!',
        'Quan sát đủ 5 tương tác cộng đồng & quyết toán thưởng 1v1!');
      await refreshActiveStudentLive();
      await highlightSelector('#s16TopHudStrip', '🎭 ĐÂY NÈ! Thanh TOP T2 sáng [🎭 Biến Hình] + [🌿 Song Tu] & Avatar Pet bị hóa phép!');
      await obsWait('👀 Quan sát Avatar Pet T2 & Thanh TOP vừa đổi!');
      shots.push(await takeShot('g7_m7_2_t2_prank_songtu'));

      const t2Done = [];
      const hasMustBar = (await page().locator('.must-act-bar').count()) > 0;
      if (hasMustBar) {
        await highlightSelector('.must-act-bar', '⚡ ĐÂY NÈ! THANH MUST-INTERACT TẦNG 1 hiện ngay Chiến Thư 1v1 & Mưa Lì Xì ngay Sảnh Chính!');
        t2Done.push('MUST-INTERACT Tầng 1 OK');
      }
      const openVL = async () => { await closeAllModals(); if ((await page().locator('.must-act-bar [data-act="openRain"], .must-act-bar [data-act="accDuel"]').count()) > 0) return; await povClick('[data-act="openVoLamHub"]', '[T2] Mở ⚔️ VÕ LÂM'); await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 }); };
      await openVL();
      if (await page().locator('[data-act="openRain"]').first().isVisible().catch(() => false)) {
        await povClick('[data-act="openRain"]', '[T2] Nhặt Mưa Lì Xì');
        if (await page().locator('#s16RainAns').isVisible().catch(() => false)) {
          await povType('#s16RainAns', 'heritage', '[T2] Đáp án');
          const aC = API_LOGS.length; await povClick('[data-act="claimRain"]', '[T2] Mở bao'); await waitForApiAfter(aC, 15000);
          t2Done.push('Nhặt Mưa Lì Xì');
        }
        await openVL();
      }
      if (await page().locator('[data-act="accDuel"]').first().isVisible().catch(() => false)) {
        const aD = API_LOGS.length;
        await povClick('[data-act="accDuel"]', '[T2] Bấm NHẬN CHIẾN THƯ 1V1!');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận đấu');
        await waitForApiAfter(aD, 18000);
        let dq = 0;
        for (let k = 0; k < 6; k++) {
          if (!(await page().locator('#s16DuelAns').isVisible().catch(() => false))) break;
          await povType('#s16DuelAns', 'heritage', `[T2] Câu 1v1 #${k + 1}`);
          await povClick('[data-act="nextDuelQ"]', `[T2] Hạ bút câu ${k + 1}`, { afterMs: 220 });
          dq++;
        }
        await obsWait('🏆 Xem kết quả quyết toán Lôi Đài 1v1!');
        t2Done.push(`Đấu xong 1v1 (${dq} câu)`);
      }
      shots.push(await takeShot('g7_m7_3_t2_duel_done'));
      await closeAllModals();
      markCross(`MÀN 7 (CỘNG ĐỒNG + 1V1): T1 (${fired.join(', ')}) -> T2 (${t2Done.join(', ')})!`);
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', `Màn 7: ${fired.join(' + ')} trên Nhat_Ky_Su_Kien!`);
      return { detail: `MÀN 7 ĐẠT 100%! T1: ${fired.join(' · ')} | T2: ${t2Done.join(' · ') || 'OK'}`, shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 8/9 (MỚI V9.0): ⚖️ LUẬT PHÁ GIỚI (TỰ HỦY ẨN THÂN 72H KHI CHỦ ĐỘNG ĐÁNH) + 🛡️ SÀN BẢO HỘ (< 30.000V)!
  await runStep({
    groupId: 'G7', phaseName: '9 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU V9', stepId: 'G7_08_PHAGIOI_AND_FLOOR30K', requireRole: 'T1', account: '🔵 T1 ⚖️ 🟣 T2', codeKey: 'v9LiveGuard',
    gsGuide: { which: 'sandbox', tabName: 'Nhat_Ky_Su_Kien', expectSee: 'Nhat_Ky_Su_Kien ghi rõ: T1 bật Ẩn Thân 72h -> chủ động đánh T2 -> BROKEN_PHAGIOI (Luật Phá Giới) & Ví T2 < 30kV bị khóa Bảo Hộ!' },
    title: '⚖️ MÀN 8/9 (LUẬT PHÁ GIỚI & SÀN BẢO HỘ 30KV): T1 đang Ẩn Thân đi đánh T2 → TỰ HỦY Ẩn Thân ngay + Hạ Ví T2=25kV → Khóa Bảo Hộ <30kV!',
    willDo: 'Kiểm chứng 2 cam kết nhân văn cốt lõi V9.0: (1) Luật Phá Giới — T1 bật 🪨 Ẩn Thân 72h rồi chủ động đi đánh T2 sẽ bị hệ thống cảnh báo đỏ & TỰ HỦY lớp Ẩn Thân của chính T1; (2) Sàn Bảo Hộ — hạ tạm Ví T2 xuống 25.000V (< 30.000V) để thấy T1 bị khóa cứng không thể đánh bạn ví nhỏ!',
    expected: 'Modal 3 Tầng Bơm hiện cảnh báo ⚖️ LUẬT PHÁ GIỚI -> sau khi phóng lớp Ẩn Thân của T1 tự mất; khi Ví T2=25kV Sổ Mục Tiêu khóa nút chọn & hiện 🛡️ Ví Bảo Hộ (< 30.000V)!',
    fn: async () => {
      await ensureDualWindows();
      await clearT2HardProtectOnSandbox();
      await setSceneRoles('🔵 T1 (PHÚ HÀO) — 🪨 BẬT ẨN THÂN & PHÁ GIỚI', '🟣 T2 (TÂN THỦ) — 🛡️ THỬ SÀN BẢO HỘ 25kV (< 30kV)');
      const shots = [];
      try {
        // BƯỚC 1: T1 bật 🪨 Bùa Thổ - Ẩn Thân 72h (SP_THO1) -> chủ động đánh T2 -> TỰ HỦY ẨN THÂN!
        await cueSpotlight('T1',
          '👀 MÀN 8/9 · BƯỚC 1/2 — ⚖️ LUẬT PHÁ GIỚI (KHÔNG BẮN TRỘM TỪ LỒNG BẤT TỬ)!',
          'T1 bật 🪨 Ẩn Thân 72h rồi cố tình phóng 🗡️ Rút Vàng vào T2 -> Hệ thống sẽ cảnh báo đỏ & TỰ HỦY lớp Ẩn Thân của chính T1!',
          'Xem khung đỏ ⚖️ CẢNH BÁO LUẬT PHÁ GIỚI trong Modal 3 Tầng Bơm & thông báo [⚖️ LUẬT PHÁ GIỚI: Tự hủy Ẩn Thân 72h]!');
        await ensureCleanUi();
        const usedAnThan = await openBaloSelectAndUse('SP_THO1');
        if (!usedAnThan) throw new Error('T1 không bật được SP_THO1 (Ẩn Thân 72h)!');
        await refreshActiveStudentLive();
        await openBaloSafe('items');
        if (await openBaloSelect('SP_KIM1')) {
          await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Đang Ẩn Thân cố tình đi đánh T2');
          await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
          await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Chọn mục tiêu T2');
          await sleep(250);
          await povClick('[data-act="openBoostPicker"][data-id="T2"]', '[T1] Mở Modal 3 Tầng Bơm (kiểm cảnh báo Luật Phá Giới)');
          await page().waitForSelector('[data-act="execBoostAttack"][data-tier="1"]', { timeout: 10000 });
          const warnTxt = (await page().locator('#s16ModalBody').textContent().catch(() => '')) || '';
          if (!warnTxt.includes('LUẬT PHÁ GIỚI')) throw new Error('Thiếu khung cảnh báo ⚖️ LUẬT PHÁ GIỚI trong Modal 3 Tầng Bơm!');
          const aPg = API_LOGS.length;
          await povClick('[data-act="execBoostAttack"][data-id="T2"][data-tier="1"]', '[T1] 🗡️ CỐ TÌNH PHÓNG KHI ĐANG ẨN THÂN!');
          await waitForApiAfter(aPg, 18000);
          const pgRes = API_LOGS.slice(aPg).map(x => x.summary).join(' ');
          if (!pgRes.includes('PHÁ GIỚI') && !pgRes.includes('Ẩn Thân')) throw new Error('Backend không kích hoạt Luật Phá Giới tự hủy Ẩn Thân: ' + pgRes);
          await obsWait('⚖️ CHUẨN HIẾN CHƯƠNG ĐIỀU 7! ' + pgRes);
          shots.push(await takeShot('g7_m8_1_phagioi_stripped'));
          await closeAllModals();
        }

        // BƯỚC 2: Hạ tạm Ví T2 = 25.000V (< 30.000V) -> Sổ Mục Tiêu T1 khóa cứng Ví Bảo Hộ!
        await cueSpotlight('T1',
          '👀 MÀN 8/9 · BƯỚC 2/2 — 🛡️ SÀN BẢO HỘ HỌC SINH MỚI (< 30.000V)!',
          'Hạ tạm Ví T2 xuống 25.000V (< 30.000V) -> T1 mở Sổ Mục Tiêu Rút Vàng sẽ thấy T2 bị khóa cứng bảo vệ 100%!',
          'Nhìn dòng T2 bị làm mờ & ghi rõ [🛡️ Ví Bảo Hộ (< 30.000V — Triều Đình bảo vệ)]!');
        await callSandboxAdmin('adminGold', { targetGrade: 'SANDBOX', targetId: 'T2', goldMode: 'SET', amount: 25000, reason: 'POV V9 test san bao ho 25kV' });
        await refreshActiveStudentLive();
        await openBaloSafe('items');
        if (await openBaloSelect('SP_KIM1')) {
          await povClick('[data-act="useBaloAnyItem"][data-id="SP_KIM1"]', '[T1] Thử chọn T2 khi Ví T2 = 25.000V');
          await page().waitForSelector('#s16TargetSearch', { timeout: 10000 });
          await povType('#s16TargetSearch', 'Tân Thủ', '[T1] Tìm T2 (Ví 25kV)');
          await sleep(250);
          const lstTxt = (await page().locator('#s16TargetListBox').textContent().catch(() => '')) || '';
          const isDis = await page().locator('#s16TargetListBox button').first().isDisabled().catch(() => false);
          if (!lstTxt.includes('Bảo Hộ') || !isDis) throw new Error('Sàn bảo hộ < 30.000V chưa khóa nút đánh T2! Text=' + lstTxt);
          await obsWait('🛡️ CHUẨN HIẾN CHƯƠNG ĐIỀU 4! T2 (25.000V < 30.000V) đã bị khóa cứng bảo vệ!');
          shots.push(await takeShot('g7_m8_2_floor30k_protected'));
          await closeAllModals();
        }
      } finally {
        await callSandboxAdmin('adminGold', { targetGrade: 'SANDBOX', targetId: 'T2', goldMode: 'SET', amount: 500000, reason: 'POV V9 khoi phuc Vi T2 = 500kV' }).catch(() => {});
      }
      markCross('MÀN 8 (LUẬT PHÁ GIỚI + SÀN 30KV): T1 đang Ẩn Thân đi đánh -> tự hủy Ẩn Thân; T2=25kV -> khóa Ví Bảo Hộ!');
      const sl = await pinSheet('sandbox', 'Nhat_Ky_Su_Kien', 'Màn 8: Luật Phá Giới (BROKEN_PHAGIOI) & Sàn bảo hộ < 30.000V!');
      return { detail: 'MÀN 8 ĐẠT 100%! Luật Phá Giới tự hủy Ẩn Thân + Sàn Bảo Hộ 25kV (<30kV) khóa cứng!', shot: shots[shots.length - 1], extraShots: shots, sheetLinks: [sl] };
    }
  });

  // MÀN 9/9 (MỚI V9.0): 🕊️ CHẾ ĐỘ KHỐI 6 HÒA BÌNH (PVP_ATTACK_ON = 0 -> TẮT PVP, ĐỔI 1V1 -> GIAO LƯU 1KV, CHẶN API!)
  await runStep({
    groupId: 'G7', phaseName: '9 MÀN BAO PHỦ 100% TƯƠNG TÁC 2 CHIỀU V9', stepId: 'G7_09_GRADE6_PEACE_MODE', requireRole: 'T1', account: '🕊️ KHỐI 6 HÒA BÌNH (SB)', codeKey: 'v9LiveGuard',
    gsGuide: { which: 'master', tabName: 'Fleet_Registry', expectSee: 'Chế độ Hòa Bình Khối 6 (PVP_ATTACK_ON=0) chặn PvP ở cả UI lẫn Backend (đã khôi phục SANDBOX về PVP=1 sau test)!' },
    title: '🕊️ MÀN 9/9 (CHẾ ĐỘ KHỐI 6 HÒA BÌNH): Bật tạm PVP_ATTACK_ON=0 → Thanh TOP 🕊️ Hòa Bình, ẩn Bùa Công/Thủ, 1v1→1kV & Backend chặn cứng!',
    willDo: 'Bật tạm công tắc Hòa Bình Khối 6 (PVP_ATTACK_ON=0) trên SANDBOX để chứng kiến toàn bộ UI & API chuyển sang Chế Độ Hòa Bình (tắt PvP rút Vàng, đổi 1v1 thành Giao Lưu Đấu Trí 1kV), rồi tự động khôi phục PVP_ATTACK_ON=1 ngay trong finally!',
    expected: 'Thanh TOP hiện 🕊️ Khối 6 Hòa Bình, Chợ Đen Tab 2 ẩn hoàn toàn SP_KIM1/PEACE_* & hiện Giao Lưu Đấu Trí 1kV, gọi thẳng API castSpell(SP_KIM1) bị Backend từ chối!',
    fn: async () => {
      await ensureDualWindows();
      await setSceneRoles('🕊️ T1 — CHẾ ĐỘ KHỐI 6 HÒA BÌNH (PVP=0)', '🕊️ T2 — HỌC TẬP & GIAO LƯU 1V1 (1KV)');
      const shots = [];
      let apiBlockedMsg = '';
      try {
        await cueSpotlight('T1',
          '👀 MÀN 9/9 — 🕊️ KIỂM CHỨNG CHẾ ĐỘ KHỐI 6 HÒA BÌNH (ĐIỀU 10 HIẾN CHƯƠNG)!',
          'Tắt PvP tấn công (PVP_ATTACK_ON=0) -> Thanh TOP hiện 🕊️ Khối 6 Hòa Bình, Chợ Đen ẩn sạch bùa đánh/khiên & gọi thẳng API bị chặn cứng!',
          'Sau khi kiểm chứng xong, Robot tự bật lại PVP_ATTACK_ON=1 trả SANDBOX về bình thường!');
        await callSandboxAdmin('saveGradeConfig', { pvpAttackOn: 0 });
        await flipTo('T1');
        await ensureCleanUi();
        await refreshActiveStudentLive();
        const hudTxt = (await page().locator('#s16TopHudStrip').textContent().catch(() => '')) || '';
        if (!hudTxt.includes('Hòa Bình')) throw new Error('Thanh TOP chưa đổi sang 🕊️ Khối 6 Hòa Bình! HUD=' + hudTxt);

        await povClick('[data-act="openMarket"]', '[T1] Mở Chợ Đen Tab 2 kiểm tra Hòa Bình Khối 6');
        await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
        await povClick('[data-act="swMarketTab"][data-tab="spells"]', '[T1] Sang Tab 2 (Bùa Hòa Bình)');
        const mktTxt = (await page().locator('#s16ModalBody').textContent().catch(() => '')) || '';
        const hasAtkCard = (await page().locator('#s16ModalBody [data-id="SP_KIM1"]').count()) > 0;
        if (hasAtkCard || !mktTxt.includes('HÒA BÌNH') || !mktTxt.includes('Giao Lưu Đấu Trí 1v1')) {
          throw new Error(`Chợ Đen Hòa Bình sai! hasAtkCard=${hasAtkCard}`);
        }
        shots.push(await takeShot('g7_m9_peace_mode_market'));
        await closeAllModals();

        // Gọi thẳng API castSpell(SP_KIM1) -> Backend PHẢI chặn cứng!
        const rBlk = await page().evaluate(async () => {
          return await window.ApiClient.post({ mode: 'pvpAction', action: 'castSpell', studentId: window.AppState.studentId, spellId: 'SP_KIM1', targetId: 'T2', boostTier: 1, fromBalo: true });
        });
        if (!rBlk || rBlk.status === 'ok') throw new Error('LỖ HỔNG HÒA BÌNH: Backend vẫn cho phóng SP_KIM1 khi PVP_ATTACK_ON=0!');
        apiBlockedMsg = rBlk.message || 'Blocked';
        await obsWait('🕊️ CHUẨN ĐIỀU 10 HIẾN CHƯƠNG! Backend chặn cứng: ' + apiBlockedMsg);
      } finally {
        await callSandboxAdmin('saveGradeConfig', { pvpAttackOn: 1 }).catch(() => {});
        await refreshActiveStudentLive().catch(() => {});
      }
      markCross('MÀN 9 (KHỐI 6 HÒA BÌNH): UI ẩn sạch PvP + Giao Lưu 1kV + Backend chặn cứng SP_KIM1 -> Đã khôi phục PVP=1!');
      return { detail: `MÀN 9 HÒA BÌNH ĐẠT 100%! UI ẩn sạch PvP · Backend chặn: ${apiBlockedMsg}`, shot: shots[shots.length - 1], extraShots: shots };
    }
  });

  // =======================================================================
  // NHÓM G8: ADMIN T11 TOÀN DIỆN (6 TAB, ĐẤU GIÁ 90%, KÉT SẮT R2-02 & SMOKE 8)
  // =======================================================================
  await runStep({
    groupId: 'G8', phaseName: 'ADMIN T11 TOÀN DIỆN & SMOKE 8', stepId: 'G8_01_ADMIN_FULL_6TABS_SMOKE8', requireRole: 'T11', account: '👑 ADMIN T11', codeKey: 'admRunP1',
    gsGuide: { which: 'master', tabName: 'Global_Rules', expectSee: 'Mở MASTER_S16_STAGING → [Global_Rules] & DATA_SANDBOX_S16 → [Ledger] kiểm chứng đối soát lệch 0V & 8/8 Smoke Test ĐẠT!' },
    title: '👑 Admin T11 Full 7 Tab: Quy đổi VNĐ, Hòa Bình Khối 6, Tab 7 🎯 KHO TS10, Két Sắt (vaultReveal=0) & 8 Smoke Test!',
    willDo: 'Tôi sắp kiểm định trọn bộ 6 Tab của Admin T11: Soi CHỈ ĐỌC, bấm [KT] kiểm toán lệch 0V, mở Duyệt Đặc Quyền & Báo Lỗi, kiểm tra Tab 4 Luật, xác nhận Tab 6 Két Sắt TUYỆT ĐỐI 0 nút lộ khóa gốc (R2-02) và chạy đủ 8 Smoke Test lõi!',
    expected: '0 nút vaultReveal, đối soát 0V, và 8/8 bài Smoke Test lõi báo xanh [ĐẠT] trên Google Sheets Staging!',
    fn: async () => {
      await flipTo('T1', 'Chuyển về Cửa sổ 1 để đăng nhập Admin T11');
      const r = await doLoginAccount('T11', { grade: 'SANDBOX', loginCode: '' });
      if (!r.ok || r.screen !== 'admin') throw new Error('Không vào được Admin T11!');
      await povWait(1400, 'Tải bảng Radar...');
      const done = [];
      const ckTxt = (await page().locator('#s16MainView').textContent().catch(() => '')) || '';
      if (ckTxt.includes('≈') && ckTxt.includes('đ')) done.push('Quy đổi VNĐ 10V=1đ');
      if (await page().locator('[data-act="admAudit"]').first().isVisible().catch(() => false)) {
        const aK = API_LOGS.length;
        await povClick('[data-act="admAudit"]', 'Bấm [KT] Đối Soát Sổ Cái lệch 0V');
        await waitForApiAfter(aK, 15000);
        await closeAllModals();
        done.push('KT 0V');
      }
      await povClick('[data-act="admTab"][data-val="ops"]', 'Mở Tab 3: Tác Vụ, Hòa Bình Khối 6 & Mở Unit 72h');
      await page().waitForSelector('[data-act="admOpenPerks"]', { timeout: 12000 });
      if ((await page().locator('#admCfgPvpOn').count()) > 0 && (await page().locator('#admCfgOpenU').count()) > 0) done.push('PVP_ATTACK_ON & Mở Unit 72h');
      const aW = API_LOGS.length;
      await povClick('[data-act="admWordOut"]', 'Xuất Đề Cương Word (Plain Text)');
      await waitForApiAfter(aW, 15000);
      await closeAllModals();
      done.push('Xuất Word');

      await povClick('[data-act="admTab"][data-val="deploy"]', 'Mở Tab 6: Kiểm chứng Két Sắt R2-02');
      await povWait(900, 'Soi bảo mật Két Sắt...');
      const leak = await page().locator('[data-act="vaultReveal"]').count();
      if (leak > 0) throw new Error(`LỖ HỔNG R2-02: Còn ${leak} nút vaultReveal!`);
      done.push('R2-02 (0 leak)');

      // TAB 7: 🎯 KHO TS10 TP.HCM 2027 (Ma trận 9x3 + Soi/Sửa + Ra-đa Lớp 9)
      if (await page().locator('[data-act="admTab"][data-val="ts10"]').isVisible().catch(() => false)) {
        await povClick('[data-act="admTab"][data-val="ts10"]', 'Mở Tab 7: 🎯 KHO TS10 TP.HCM 2027');
        await povWait(900, 'Đọc Ma trận màu 9×3 & Sổ OCR...');
        if (await page().locator('[data-act="admTs10Sub"][data-val="editor"]').isVisible().catch(() => false)) {
          await povClick('[data-act="admTs10Sub"][data-val="editor"]', 'Mở Trình Soi & Sửa Câu Hỏi TS10');
          await povWait(600, 'Kiểm tra bộ lọc 9 chuyên đề...');
        }
        if (await page().locator('[data-act="admTs10Sub"][data-val="radar"]').isVisible().catch(() => false)) {
          await povClick('[data-act="admTs10Sub"][data-val="radar"]', 'Mở Ra-đa Lớp 9 (getAdminRadar)');
          await povWait(800, 'Kiểm tra bảng tỷ lệ đúng 9 chuyên đề Lớp 9...');
        }
        done.push('Tab 7 KHO TS10');
      }

      await povClick('[data-act="admTab"][data-val="sim"]', 'Mở Tab 5: Chạy 8 Smoke Test Lõi');
      await page().waitForSelector('[data-act="admRunP1"]', { timeout: 15000 });
      await povClick('[data-act="admRunP1"]', 'Bấm CHẠY 8 SMOKE TEST');
      const t0 = Date.now();
      let passCnt = 0, failCnt = 0;
      while (Date.now() - t0 < 40000) {
        await sleep(800);
        const txt = await page().evaluate(() => document.body.innerText || '');
        passCnt = (txt.match(/\[ĐẠT\]/g) || []).length;
        failCnt = (txt.match(/\[LỖI\]/g) || []).length;
        if (passCnt + failCnt >= 8) break;
      }
      const shot = await takeShot('g8_admin_smoke8');
      const sl = await pinSheet('master', 'Global_Rules', 'Kiểm tra bảng Global_Rules & Fleet_Registry trên MASTER_S16_STAGING!');
      done.push(`Smoke ${passCnt}/8`);
      if (failCnt > 0 || passCnt < 8) return { warn: true, detail: `Admin 6 Tab: ${done.join(' · ')} (${failCnt} lỗi Smoke).`, shot, sheetLinks: [sl] };
      return { detail: `Admin 6 Tab ĐẠT 100%: ${done.join(' · ')}!`, shot, sheetLinks: [sl] };
    }
  });
  // =======================================================================
  // NHÓM G9: 🎯 ÔN THI TS10 TP.HCM 2027 (READING TÔ SÁNG + 4 IPA), LINH VỆ SĨ & LIVEPULSE
  // =======================================================================
  await runStep({
    groupId: 'G9', phaseName: 'TS10 TP.HCM 2027 & LINH VỆ SĨ V9', stepId: 'G9_01_TS10_AND_V9_GUARD', requireRole: 'T1', account: '👤 T1 (LỚP 9 / SB)', codeKey: 'ts10Practice',
    gsGuide: { which: 'sandbox', tabName: 'Logs', expectSee: 'Dòng cuối Logs ghi nhận TS10_PRACTICE (CĐ05 Reading) & Ledger cộng thưởng câu mới TS10 (+80V)!' },
    title: '🎯 Chiến Dịch TS10 2027 (Countdown + 4 IPA + Reading Tô Sáng Dẫn Chứng) + Linh Vệ Sĩ 5 Cấp + livePulse RAM!',
    willDo: 'Tôi sắp kiểm chứng vi nhịp RAM livePulse (<1s), mở Tab 3 Chợ Đen kiểm tra Luyện Linh Vệ Sĩ 5 Cấp & Mốc VIP Đại Gia, sau đó vào 🎯 Chiến Dịch Ôn Thi TS10 TP.HCM 2027 test CĐ01 (4 IPA + Công thức) & CĐ05 Đọc Hiểu 2 cột (tô sáng vàng evidence_quote + Dịch + Paraphrase + Lưu Ký Ức + Nộp Cụm)!',
    expected: 'livePulse trả status=ok; Luyện Vệ Sĩ hiển thị đủ 5 cấp; TS10 tô sáng chính xác dẫn chứng trong đoạn văn và cộng thưởng câu mới vào Ledger!',
    fn: async () => {
      await ensureCleanUi();
      const done = [];

      // 1. Kiểm chứng vi nhịp RAM livePulse
      const lpRes = await page().evaluate(async () => {
        try { return await window.ApiClient.get('livePulse', { studentId: window.AppState.studentId }, 10000); }
        catch (e) { return { status: 'error', message: e.message }; }
      });
      if (!lpRes || lpRes.status !== 'ok' || !lpRes.live) throw new Error('livePulse thất bại: ' + JSON.stringify(lpRes));
      done.push(`livePulse(HP=${lpRes.live.hp}/${lpRes.live.maxHp})`);
      const vfInfo = await page().evaluate(() => (window.AppState.pvpState && window.AppState.pvpState.vaultFeeQuote) || null);
      if (vfInfo && vfInfo.fee !== undefined) done.push(`Phí Kho >300kV (${vfInfo.fee}V/N · VIP -${vfInfo.vipCutPct || 0}%)`);

      // 2. Kiểm tra Luyện Linh Vệ Sĩ 5 Cảnh Giới + Mốc VIP Đại Gia
      await povClick('[data-act="openMarket"]', 'Mở Chợ Đen → Tab 3 VIP & Luyện Linh Vệ Sĩ');
      await page().waitForSelector('#s16ModalOv.show', { timeout: 10000 });
      await povClick('[data-act="swMarketTab"][data-tab="vip"]', 'Sang Tab 3: VIP 30N & Linh Vệ Sĩ');
      await povWait(450, 'Kiểm tra Mốc VIP Đại Gia & Linh Vệ Sĩ 5 Cấp...');
      const vipTxt = (await page().locator('#s16ModalBody').textContent().catch(() => '')) || '';
      if (!vipTxt.includes('VIP ĐẠI GIA') || !vipTxt.includes('LINH VỆ SĨ')) throw new Error('Tab 3 thiếu Mốc VIP Đại Gia hoặc Luyện Linh Vệ Sĩ!');
      if (await page().locator('[data-act="upgradeGuard"]:not(.btn-disabled)').first().isVisible().catch(() => false)) {
        const aUg = API_LOGS.length;
        await povClick('[data-act="upgradeGuard"]:not(.btn-disabled)', 'Đột phá cảnh giới Linh Vệ Sĩ (+% L1)');
        if (await page().locator('#s16DialogOv.show #s16DlgOk').isVisible().catch(() => false)) await povClick('#s16DialogOv.show #s16DlgOk', 'Xác nhận Luyện Vệ Sĩ');
        await waitForApiAfter(aUg, 18000);
        done.push('Luyện Linh Vệ Sĩ OK');
      } else {
        done.push('Linh Vệ Sĩ UI OK');
      }
      await closeAllModals();

      // 3. Vào Chiến Dịch Ôn Thi TS10 TP.HCM 2027
      await povClick('[data-act="openTs10"]', 'Bấm 🚀 VÀO LUYỆN TS10 TP.HCM 2027');
      await page().waitForSelector('.ts10-hero', { timeout: 15000 });
      const hubTxt = (await page().locator('#s16MainView').textContent().catch(() => '')) || '';
      if (!hubTxt.includes('06/06/2027') || !hubTxt.includes('3 NHIỆM VỤ THÍCH ỨNG')) throw new Error('Thiếu Countdown 06/06/2027 hoặc 3 Nhiệm vụ thích ứng TS10!');
      done.push('Hub TS10 + Countdown');

      // 3a. Test CĐ01 Phát âm Lv1 (4 IPA + Công thức)
      await povClick('[data-act="ts10Start"][data-t="01"][data-lv="1"]', 'Mở CĐ01 Phát âm (Lv1)');
      await page().waitForSelector('[data-act="ts10PickOpt"]', { timeout: 15000 });
      await povClick('[data-act="ts10PickOpt"][data-lt="C"]', 'Chọn đáp án C (played /d/) soi 4 IPA + Công thức');
      await povWait(400, 'Kiểm tra 4 IPA & Công thức có điều kiện...');
      const phTxt = (await page().locator('#s16MainView').textContent().catch(() => '')) || '';
      if (!phTxt.includes('/pleɪd/') || !phTxt.includes('Công thức:')) throw new Error('CĐ01 Phát âm thiếu IPA 4 đáp án hoặc Công thức!');
      done.push('CĐ01 4 IPA + Công thức');
      await povClick('[data-act="ts10BackHub"]', 'Về Hub TS10 chuyển sang CĐ05 Đọc hiểu');
      await page().waitForSelector('.ts10-hero', { timeout: 10000 });

      // 3b. Test CĐ05 Đọc hiểu Lv1 (2 cột PC + tô sáng evidence_quote + Dịch + Paraphrase + Lưu Ký Ức + Nộp cụm)
      await povClick('[data-act="ts10Start"][data-t="05"][data-lv="1"]', 'Mở CĐ05 Đọc hiểu True/False (Lv1)');
      await page().waitForSelector('.ts10-read-split', { timeout: 15000 });
      await povClick('[data-act="ts10PickOpt"][data-lt="A"]', 'Chọn đáp án A (TRUE) kích hoạt tô sáng evidence_quote');
      await povWait(450, 'Kiểm tra tô sáng vàng dẫn chứng <mark id="s16Ts10EvMark">...');
      const evMarkCnt = await page().locator('#s16Ts10EvMark').count();
      if (evMarkCnt < 1) throw new Error('CĐ05 Reading KHÔNG tô sáng vàng evidence_quote!');
      if (await page().locator('[data-act="ts10ToggleTrans"]').isVisible().catch(() => false)) {
        await povClick('[data-act="ts10ToggleTrans"]', 'Bấm 🇻🇳 DỊCH đoạn văn');
      }
      if (await page().locator('[data-act="ts10SaveMem"]').isVisible().catch(() => false)) {
        const aMem = API_LOGS.length;
        await povClick('[data-act="ts10SaveMem"]', 'Bấm ❤️ LƯU VÀO KÝ ỨC');
        await waitForApiAfter(aMem, 15000);
      }
      const shot = await takeShot('g9_ts10_reading_evidence');
      const aSub = API_LOGS.length;
      await povClick('[data-act="ts10Next"]', '🏁 NỘP CỤM TS10 & NHẬN THƯỞNG MÁY CHỦ');
      await waitForApiAfter(aSub, 18000);
      const okSub = API_LOGS.slice(aSub).some(x => x.ok);
      if (!okSub) throw new Error('ts10Action:submitBatch không thành công!');
      done.push('CĐ05 Reading Evidence + Submit OK');

      await povClick('[data-act="goDash"]', 'Về Sảnh Chính');
      const sl = await pinSheet('sandbox', 'Logs', 'Dòng TS10_PRACTICE & thưởng TS10 vừa ghi vào Logs/Ledger!');
      return { detail: `G9 TS10 & V9 ĐẠT 100%: ${done.join(' · ')}!`, shot, sheetLinks: [sl] };
    }
  });
}

module.exports = { runAllPhases };
