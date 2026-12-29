'use strict';
const fs = require('node:fs');
const path = require('node:path');

function escHtml(s) {
  return String(s || '')
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;');
}

const EVENT_GROUPS = [
  { id: 'G1', label: '🔒 G1. Bảo Mật, Cách Ly & Sổ Cái R2-03', desc: 'Khóa Khối 6 LIVE, chặn HS thiếu mã, Reset T1/T2, trừ âm -100V & set 0V' },
  { id: 'G2', label: '📚 G2. Học Tập 4 Môn, Kính Lúp L1 & Sổ Đen (-600V)', desc: 'Flashcard ⚡ BẪY, Ký Ức UK/US, Thi L1 (+700V/câu, Kính Lúp, +45s), Phục Thù (-600V)' },
  { id: 'G3', label: '🏪 G3. Thanh TOP 4 Ô, Hiến Chương 10 Điều & ROI 7N/15N/30N', desc: 'Thanh TOP đúng 4 ô + Popover +N ▼, Hiến Chương 10 điều, Bảng [XEM] ROI 3 mốc' },
  { id: 'G4', label: '🔥 G4. Ghép 3 Siêu Combo V9 & Audit Log', desc: 'Rèn Ấn Thiên Đỉnh, Pháp Đỉnh & Thần Giáp 3N (4/5 Giáp 85% + 2 Phản Đòn +3.740V)' },
  { id: 'G5', label: '🎁 G5. Kho Rương 7 Nấc, Rương VIP 9k/20k & Thiên Cơ', desc: 'Mở Kho Rương 7 nấc giảm dần, Rương Nhiệm Vụ (0 bán tiền), Rương VIP 2/3 & Thiên Cơ' },
  { id: 'G6', label: '🐉 G6. Boss Thế Giới 20.000 HP LIVE & Hái Lộc', desc: 'Bảng Phân Tích Mua Vé Boss A–Z (6k/11k), Đột Kích 20k HP, Sổ Lộc Khố & Hái Lộc' },
  { id: 'G7', label: '⚔️ G7. TƯƠNG TÁC 2 CHIỀU LIVE (T1 ↔ T2 — 9 MÀN V9 (ĐỦ 100% A–Z)!)', desc: '2 cửa sổ T1 & T2: 3 Tầng Bơm (+0/+2k/+4k), Kim Thân 12h, Xóa Dấu 4k, Thần Giáp 3N, 4 Quà Ẩn Danh, 1v1!' },
  { id: 'G8', label: '👑 G8. Admin T11 Full 7 Tab (VNĐ, Hòa Bình, Tab 7 TS10 & Smoke 8)', desc: 'Quy đổi VNĐ 10V=1đ, Hòa Bình Khối 6, Mở Unit 72h, Tab 7 🎯 KHO TS10, Két Sắt R2-02 & Smoke 8' },
  { id: 'G9', label: '🎯 G9. Ôn Thi TS10 TP.HCM 2027, Linh Vệ Sĩ 5 Cấp & livePulse', desc: 'livePulse 0.2s, Luyện Linh Vệ Sĩ, TS10 Countdown 2027, 4 IPA & Reading tô sáng evidence_quote!' }
];

const CODE_MAP_LOOKUP = {
  doLogin: { fe: 'frontend/js_auth_dash.js -> doStudentLogin()', be: 'backend/02_API_Router.gs -> s16ApiLoginFast_ / 00A_Audit_Security.gs' },
  pickGrade: { fe: 'frontend/js_auth_dash.js -> selectGrade()', be: 'backend/02_API_Router.gs -> s16ApiInit_ / 00A_Audit_Security.gs -> assertGrade' },
  toggleLite: { fe: 'frontend/js_pvp_boss_tet.js -> confirmToggleLite', be: 'Client-only (localStorage s16_lite_mode)' },
  pickArenaChoice: { fe: 'frontend/js_study_exam.js -> openArenaScreen() + extractFcTrap_()', be: 'backend/02_API_Router.gs -> s16ApiGetBank_' },
  flipFc: { fe: 'frontend/js_study_exam.js -> renderFlashcardScreen() + extractFcTrap_()', be: 'backend/03_Study_And_Revenge.gs -> submitFlashcard' },
  openMem: { fe: 'frontend/js_parent_social.js -> openMemoryBoxModal() / delMem', be: 'backend/03_Study_And_Revenge.gs -> toggleMemoryBox' },
  startSpy: { fe: 'frontend/js_study_prepare.js -> startSpy()', be: 'backend/03_Study_And_Revenge.gs -> useBasicItem(ITM1)' },
  checkAns: { fe: 'frontend/js_study_exam.js -> checkExamAnswer()', be: 'backend/03C_Server_Assessment.gs -> openAssessment / submitAssessment' },
  startRevenge: { fe: 'frontend/js_market_pvp.js -> launchRevengeExam()', be: 'backend/03_Study_And_Revenge.gs -> submitRevenge' },
  buyShopToBalo: { fe: 'frontend/js_balo_actions.js + js_roi_and_hud.js (ROI 30N)', be: 'backend/04D_Balo_Buy_Use.gs -> buyIntoBalo / 03_Study_And_Revenge.gs' },
  craftComboItem: { fe: 'frontend/js_combo_guide.js -> handleComboClick()', be: 'backend/04D_Balo_Buy_Use.gs -> craftComboItem (CRAFT Ledger + CRAFT_COMBO Event)' },
  confirmExecBaloUse: { fe: 'frontend/js_item_guides_v158.js + js_roi_and_hud.js (Top HUD)', be: 'backend/04D_Balo_Buy_Use.gs / 04C_PvP_Boss_Tet.gs' },
  sellBaloItem: { fe: 'frontend/js_economy_ui.js -> sellBaloItem', be: 'backend/03B_Economy_VIP_Perks.gs -> sellBaloItem' },
  openDailyChest: { fe: 'frontend/js_chest_ui.js + js_roi_and_hud.js (expandChestBag)', be: 'backend/05B_Chest_Combo_Engine.gs + 04E_BossWorld_And_ChestBag.gs' },
  buyLotto: { fe: 'frontend/js_chest_ui.js -> buyLotto', be: 'backend/05_Community_Recovery.gs -> buyLotto' },
  buyPerk: { fe: 'frontend/js_economy_ui.js -> submitPerkForm / openAuctionBidModal', be: 'backend/03B_Economy_VIP_Perks.gs -> buyPerk / placeAuctionBid' },
  giftItem: { fe: 'frontend/js_economy_ui.js -> submitGiftItem (anonymous)', be: 'backend/03B_Economy_VIP_Perks.gs -> giftItemToFriend' },
  startTetHaiLoc: { fe: 'frontend/js_pvp_boss_tet.js -> startTetHaiLoc / launchBossRaid_', be: 'backend/04C_PvP_Boss_Tet.gs + 04E_BossWorld_And_ChestBag.gs -> processWorldBossRaid' },
  dualPvpAttack: { fe: 'frontend/js_pvp_boss_tet.js + js_market_pvp.js + js_roi_and_hud.js', be: 'backend/04C_PvP_Boss_Tet.gs (castArmorBreak/spyCheck/wipeTrace) + 04B_PvP_Engine.gs' },
  dualPvpReflect: { fe: 'frontend/js_pvp_boss_tet.js -> execArmorBreak vs COMBO_PVP', be: 'backend/04C_PvP_Boss_Tet.gs + 04D_Balo_Buy_Use.gs -> useSuperComboPvp' },
  dualAnonGift: { fe: 'frontend/js_economy_ui.js + js_market_pvp.js + js_ui_hk2.js (2 Logs)', be: 'backend/03B_Economy_VIP_Perks.gs + 04B_PvP_Engine.gs + 04D_Balo_Buy_Use.gs' },
  dualDuelRain: { fe: 'frontend/js_market_pvp.js + js_router_events.js (1v1 Duel & Rain)', be: 'backend/05_Community_Recovery.gs + 04C_PvP_Boss_Tet.gs' },
  goParent: { fe: 'frontend/js_parent_portal.js + js_student_penalty.js + js_beta_bug_ui.js', be: 'backend/02_API_Router.gs + 09B_Student_Penalty_Submit.gs + 08C_Beta_Lab_Bug_Checkpoint.gs' },
  admTab: { fe: 'frontend/js_admin_suite.js + js_admin_rules_sim.js + js_admin_vault.js', be: 'backend/07_Admin_Cockpit.gs + 07D_Secret_Vault.gs' },
  admGold: { fe: 'frontend/js_admin_rules_sim.js -> admGold', be: 'backend/00C_Audit_Gateway.gs + 07_Admin_Cockpit.gs -> adminGold' },
  admExec: { fe: 'frontend/js_admin_suite.js -> admExec(seedTestPair / setFleetStatus)', be: 'backend/07_Admin_Cockpit.gs -> seedTestPair / setFleetStatus' },
  admRunP1: { fe: 'frontend/js_admin_rules_sim.js -> admRunP1', be: 'backend/02_API_Router.gs -> runPhase1SmokeTest' },
  gsheetProof: { fe: 'Google Sheets Trực Tiếp (Real Chrome Deep-Link)', be: 'backend/07_Admin_Cockpit.gs -> getSheetLinks (#gid & exact lastRow)' },
  ts10Practice: { fe: 'frontend/js_ts10_student.js + js_admin_ts10.js (TS10 2027)', be: 'backend/10_TS10_Exam_Engine.gs -> handleAction(submitBatch / getAdminRadar)' },
  v9LiveGuard: { fe: 'frontend/js_v9_charter_live.js + js_ui_hk2.js (V9 LivePulse & Guard)', be: 'backend/04F_LivePulse_And_V9Pvp.gs + 03B_Economy_VIP_Perks.gs (upgradeGuard)' }
};

function lookupCodeRef(key) {
  return CODE_MAP_LOOKUP[key] || { fe: 'frontend/js_router_events.js', be: 'backend/02_API_Router.gs + 00C_Audit_Gateway.gs' };
}

const DIRECTOR_INIT_SCRIPT = () => {
  if (window.__s16DirectorV7Installed) return;
  window.__s16DirectorV7Installed = true;

  function mountDirector() {
    if (!document.body || document.getElementById('s16DirectorDock')) return;

    const style = document.createElement('style');
    style.id = 's16DirectorStyle';
    style.textContent = `
      .pc-couplet-col, .pc-couplet-left, .pc-couplet-right { display: none !important; }
      html { padding-right: 472px !important; box-sizing: border-box !important; overflow-x: hidden !important; }
      body.dash-wide .app-shell { max-width: 1120px !important; margin-left: auto !important; margin-right: auto !important; }
      .modal-ov, #s16UseStageOv, #s16ChestOv, #s16SkullKick { right: 472px !important; width: auto !important; }
      #s16Toast, #s16UpdateBar { left: calc((100vw - 472px) / 2) !important; max-width: calc(100vw - 508px) !important; }

      #s16PovCursor {
        position: fixed; left: -100px; top: -100px; width: 32px; height: 32px;
        z-index: 2147483646; pointer-events: none;
        transition: left 0.30s cubic-bezier(.22,1,.36,1), top 0.30s cubic-bezier(.22,1,.36,1), transform 0.14s ease;
        filter: drop-shadow(0 3px 6px rgba(0,0,0,0.45));
      }
      #s16PovCursor.clicking { transform: scale(0.72); }
      #s16PovRing {
        position: fixed; left: -200px; top: -200px; width: 10px; height: 10px;
        border: 4px solid #dc2626; border-radius: 10px;
        box-shadow: 0 0 0 3px rgba(250,204,21,0.92), 0 0 20px rgba(220,38,38,0.7);
        z-index: 2147483645; pointer-events: none; opacity: 0; transition: all 0.22s ease;
      }
      #s16PovTip {
        position: fixed; left: -300px; top: -300px; max-width: 350px;
        background: #ffffff; color: #0f172a; border: 2px solid #dc2626; border-radius: 8px;
        padding: 6px 10px; font: 600 13px/1.4 'Segoe UI', Arial, sans-serif;
        box-shadow: 0 6px 18px rgba(15,23,42,0.25); z-index: 2147483646; pointer-events: none; opacity: 0;
        transition: opacity 0.18s ease, left 0.22s ease, top 0.22s ease;
      }

      #s16DirectorDock {
        position: fixed; top: 0; right: 0; bottom: 0; width: 468px;
        background: #f8fafc; color: #0f172a;
        border-left: 3px solid #cbd5e1;
        z-index: 2147483647;
        font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
        font-weight: 400; -webkit-font-smoothing: antialiased;
        display: flex; flex-direction: column;
        box-shadow: -6px 0 24px rgba(15,23,42,0.12);
        user-select: text !important; -webkit-user-select: text !important;
      }
      #s16DirectorDock button { user-select: none; -webkit-user-select: none; }
      #s16DirectorDock.paused { border-left: 4px solid #dc2626; }
      #s16DirectorDock.win-t2 .dir-head { background: #7e22ce !important; border-bottom-color: #6b21a8 !important; }
      #s16DirectorDock.side-mode .dir-scroll { padding: 7px 10px; gap: 6px; }

      /* CHE DO 2 MAN HINH / 2 CUA SO SONG SONG SIEU SACH (0% SIDEBAR ROI MAT!) */
      body.s16-dual-t1, body.s16-dual-t2 { box-sizing: border-box !important; }
      body.s16-win-acting::after {
        content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 2147483644;
        border: 5px solid #22c55e;
      }
      body.s16-dual-t2.s16-win-acting::after {
        border-color: #a855f7;
      }
      html.s16-dual-t1-html { padding-right: 0 !important; padding-top: 124px !important; }
      html.s16-dual-t2-html { padding-right: 0 !important; padding-top: 68px !important; }
      html.s16-dual-t1-html .modal-ov, html.s16-dual-t1-html #s16UseStageOv, html.s16-dual-t1-html #s16ChestOv { right: 0 !important; top: 124px !important; }
      html.s16-dual-t2-html .modal-ov, html.s16-dual-t2-html #s16UseStageOv, html.s16-dual-t2-html #s16ChestOv { right: 0 !important; top: 68px !important; }
      html.s16-dual-t1-html #s16Toast, html.s16-dual-t2-html #s16Toast { left: 50% !important; max-width: 90vw !important; }

      /* WINDOW 1 (T1): THANH DIEU KHIEN TOP MONG 120px — NUT TOC DO & PAUSE NGAY TREN CUNG! */
      body.s16-dual-t1 #s16DirectorDock {
        top: 0 !important; left: 0 !important; right: 0 !important; bottom: auto !important;
        width: 100% !important; height: 120px !important;
        border-left: none !important; border-bottom: 3px solid #1e3a8a !important;
        box-shadow: 0 4px 16px rgba(15,23,42,0.2) !important;
      }
      body.s16-dual-t1 #s16DirectorDock .dir-sub,
      body.s16-dual-t1 #s16DirectorDock .dir-prog-box,
      body.s16-dual-t1 #s16DirectorDock .dir-code-box,
      body.s16-dual-t1 #s16DirectorDock .dir-feed,
      body.s16-dual-t1 #s16DirectorDock .dir-sheets-box,
      body.s16-dual-t1 #s16DirectorDock .dir-narr-card,
      body.s16-dual-t1 #s16DirectorDock #dirGsVerifyCard,
      body.s16-dual-t1 #s16DirectorDock .dir-stat-bar { display: none !important; }
      body.s16-dual-t1 #s16DirectorDock .dir-scroll { padding: 4px 10px !important; flex: none !important; overflow: visible !important; }
      body.s16-dual-t1 #s16DirectorDock .dir-live-act { padding: 4px 10px !important; font-size: 13px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      body.s16-dual-t1 #s16DirectorDock .dir-ctrl { padding: 4px 10px !important; border-top: 1px solid #cbd5e1 !important; display: flex !important; gap: 6px !important; align-items: center !important; overflow-x: auto !important; }
      body.s16-dual-t1 #s16DirectorDock .dir-btn-row { margin: 0 !important; flex-wrap: nowrap !important; gap: 5px !important; }
      body.s16-dual-t1 #s16DirectorDock .dir-btn { flex: none !important; min-width: auto !important; padding: 4px 9px !important; font-size: 12px !important; white-space: nowrap !important; }
      body.s16-dual-t1 #s16DirectorDock #dirFilterBox.open { position: fixed !important; top: 122px !important; left: 16px !important; right: 16px !important; max-width: 560px !important; max-height: 75vh !important; overflow-y: auto !important; z-index: 2147483647 !important; }

      /* WINDOW 2 (T2): 0% SIDEBAR! CHI 1 DAI ROLE BANNER 64px SIEU RONG CHO APP! */
      body.s16-dual-t2 #s16DirectorDock {
        top: 0 !important; left: 0 !important; right: 0 !important; bottom: auto !important;
        width: 100% !important; height: 64px !important;
        border-left: none !important; border-bottom: 3px solid #7e22ce !important;
        box-shadow: 0 4px 14px rgba(126,34,206,0.22) !important;
      }
      body.s16-dual-t2 #s16DirectorDock .dir-scroll,
      body.s16-dual-t2 #s16DirectorDock .dir-ctrl,
      body.s16-dual-t2 #s16DirectorDock .dir-pause-alert { display: none !important; }
      body.s16-dual-t2 #s16DirectorDock .dir-head { height: 100% !important; display: flex !important; flex-direction: column !important; justify-content: center !important; padding: 6px 14px !important; }
      .dir-turn-pill {
        display: inline-block; padding: 2px 10px; border-radius: 99px; font-size: 12px; font-weight: 700;
        background: #22c55e; color: #052e16; border: 1.5px solid #ffffff;
      }
      .dir-turn-pill.wait { background: #475569; color: #e2e8f0; border-color: #94a3b8; }
      .dir-top-speedbar {
        display: flex; gap: 4px; padding: 6px 10px; background: #e2e8f0; border-bottom: 1.5px solid #cbd5e1;
      }
      .dir-top-speedbar .dir-btn { padding: 4px 6px; font-size: 11.5px; min-width: 0; }
      body.s16-dual-t1 .dir-top-speedbar, body.s16-dual-t2 .dir-top-speedbar { display: none !important; }


      /* CINEMA SPOTLIGHT GUIDE CARD (TREN MAN HINH SAP THAO TAC) + WAIT VEIL (TREN MAN HINH CHO) */
      #s16GuideCard {
        display: none; position: fixed; top: 134px; left: 50%; transform: translateX(-50%);
        width: min(640px, 92vw); z-index: 2147483647;
        background: #ffffff; color: #0f172a;
        border: 4px solid #16a34a; border-radius: 16px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.3), 0 0 0 4px #facc15;
        font-family: 'Segoe UI', Arial, sans-serif; overflow: hidden;
      }
      body.s16-dual-t2 #s16GuideCard { top: 82px; border-color: #7e22ce; }
      #s16GuideCard.show { display: block; }
      .gc-head {
        background: #15803d; color: #fef08a; padding: 10px 16px;
        font-size: 16px; font-weight: 700; display: flex; justify-content: space-between; align-items: center; gap: 10px;
      }
      body.s16-dual-t2 .gc-head { background: #7e22ce; }
      .gc-body { padding: 13px 16px; font-size: 14.5px; line-height: 1.55; }
      .gc-row { background: #eff6ff; border-left: 5px solid #2563eb; border-radius: 8px; padding: 8px 11px; margin-bottom: 8px; }
      .gc-row.watch { background: #fefce8; border-left-color: #ca8a04; margin-bottom: 10px; }
      .gc-foot { display: flex; gap: 8px; align-items: center; }
      .gc-btn { flex: 1; padding: 8px 12px; border-radius: 9px; border: 1.5px solid #94a3b8; font-weight: 600; font-size: 13px; cursor: pointer; }
      .gc-btn.pause { background: #fef08a; border-color: #ca8a04; color: #713f12; }
      .gc-btn.go { background: #16a34a; border-color: #14532d; color: #ffffff; }

      #s16WaitVeil {
        display: none; position: fixed; inset: 0; top: 68px; z-index: 2147483640;
        background: rgba(15, 23, 42, 0.36); pointer-events: none;
        align-items: flex-start; justify-content: center; padding-top: 28px;
      }
      body.s16-dual-t1 #s16WaitVeil { top: 124px; }
      #s16WaitVeil.show { display: flex; }
      .wv-pill {
        background: rgba(15, 23, 42, 0.94); color: #fef08a;
        border: 3px solid #facc15; border-radius: 14px;
        padding: 12px 22px; text-align: center; max-width: 86vw;
        box-shadow: 0 12px 32px rgba(0,0,0,0.45);
        font-family: 'Segoe UI', Arial, sans-serif;
      }
      .wv-title { font-size: 17px; font-weight: 700; margin-bottom: 3px; }
      .wv-sub { font-size: 13.5px; color: #e2e8f0; font-weight: 400; }

      .dir-head { background: #1e3a8a; color: #ffffff; padding: 10px 14px; border-bottom: 1px solid #1e40af; }
      .dir-head-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-weight: 600; font-size: 14px; }
      .dir-acc-pill { background: #fef08a; color: #1e293b; border-radius: 99px; padding: 2px 10px; font-size: 12px; font-weight: 600; white-space: nowrap; }
      .dir-sub { font-size: 11.5px; color: #dbeafe; margin-top: 2px; }
      .dir-pause-alert { display: none; background: #fee2e2; color: #991b1b; padding: 8px 12px; font-weight: 600; font-size: 12.5px; text-align: center; border-bottom: 2px solid #dc2626; }
      #s16DirectorDock.paused .dir-pause-alert { display: block; }
      .dir-copy-toast { display: none; background: #166534; color: #ffffff; padding: 6px 12px; font-size: 12.5px; font-weight: 600; text-align: center; }

      .dir-scroll { flex: 1; overflow-y: auto; padding: 10px 12px; display: flex; flex-direction: column; gap: 9px; }
      .dir-prog-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 9px 11px; }
      .dir-prog-lbl { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: #1e293b; }
      .dir-track { width: 100%; height: 9px; background: #e2e8f0; border-radius: 99px; overflow: hidden; margin-bottom: 7px; }
      .dir-fill-phase { height: 100%; background: #2563eb; transition: width 0.3s ease; }
      .dir-fill-step  { height: 100%; background: #16a34a; transition: width 0.3s ease; }

      /* INTERACTIVE FILTER PANEL (OPEN AT LAUNCH OR ANYTIME VIA BUTTON) */
      #dirFilterBox {
        display: none; background: #ffffff; border: 2.5px solid #2563eb; border-radius: 12px;
        padding: 11px 12px; box-shadow: 0 6px 20px rgba(37,99,235,0.2);
      }
      #dirFilterBox.open { display: block; }
      .flt-head { font-size: 13.5px; font-weight: 700; color: #1e3a8a; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
      .flt-presets { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 8px; }
      .flt-pbtn { border: 1.5px solid #2563eb; background: #eff6ff; color: #1e3a8a; border-radius: 7px; padding: 4px 8px; font-size: 11.5px; font-weight: 600; cursor: pointer; }
      .flt-pbtn:hover { background: #dbeafe; }
      .flt-pbtn.hot { background: #fef08a; border-color: #ca8a04; color: #713f12; }
      .flt-list { display: flex; flex-direction: column; gap: 5px; margin-bottom: 8px; }
      .flt-item { display: flex; gap: 7px; align-items: flex-start; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 8px; cursor: pointer; font-size: 12.5px; }
      .flt-item:hover { background: #eff6ff; }
      .flt-item input { margin-top: 2px; width: 16px; height: 16px; flex-shrink: 0; }

      /* GLOWING GSHEET VERIFICATION CARD */
      #dirGsVerifyCard {
        display: none; background: linear-gradient(155deg, #ecfdf5 0%, #fef9c3 100%);
        border: 3px solid #16a34a; border-radius: 12px; padding: 11px 13px;
      }
      #dirGsVerifyCard.active { display: block; animation: gsPulseBorder 1.6s ease-in-out infinite; }
      @keyframes gsPulseBorder {
        0%, 100% { box-shadow: 0 0 0 3px rgba(22,163,74,0.22); border-color: #16a34a; }
        50%      { box-shadow: 0 0 0 6px rgba(234,179,8,0.45); border-color: #ca8a04; }
      }
      .gs-v-head { font-size: 13.5px; font-weight: 700; color: #14532d; display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 7px; }
      .gs-v-grid { background: #ffffff; border: 1.5px solid #86efac; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.55; color: #0f172a; }
      .gs-v-row { margin-bottom: 4px; } .gs-v-row:last-child { margin-bottom: 0; }
      .gs-v-lbl { font-weight: 600; color: #166534; }
      .gs-v-open-btn {
        width: 100%; margin-top: 8px; padding: 9px 11px; border-radius: 9px;
        border: 2px solid #14532d; background: #16a34a; color: #ffffff;
        font-size: 13px; font-weight: 700; cursor: pointer; text-align: center;
      }
      .gs-v-open-btn:hover { background: #15803d; }

      .dir-narr-card { background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 11px; padding: 11px 13px; }
      .dir-card-bar { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 5px; }
      .dir-tag { display: inline-block; background: #e0e7ff; color: #1e3a8a; font-weight: 600; font-size: 11.5px; padding: 2px 8px; border-radius: 6px; }
      .dir-mini-cp { border: 1px solid #94a3b8; background: #f8fafc; color: #334155; border-radius: 6px; padding: 2px 7px; font-size: 11px; font-weight: 600; cursor: pointer; }
      .dir-title { font-size: 15px; font-weight: 600; color: #0f172a; line-height: 1.4; margin-bottom: 8px; }
      .dir-sec-lbl { font-size: 11.5px; font-weight: 600; color: #1d4ed8; text-transform: uppercase; letter-spacing: 0.3px; margin-bottom: 3px; }
      .dir-willdo { font-size: 13.5px; font-weight: 400; color: #0f172a; line-height: 1.55; background: #eff6ff; border-left: 4px solid #2563eb; padding: 7px 10px; border-radius: 6px; margin-bottom: 8px; }
      .dir-expect { font-size: 13.5px; font-weight: 400; color: #0f172a; line-height: 1.55; background: #fefce8; border-left: 4px solid #ca8a04; padding: 7px 10px; border-radius: 6px; margin-bottom: 6px; }

      .dir-cd-box { background: #fff7ed; border: 1.5px solid #fb923c; border-radius: 9px; padding: 8px 10px; margin-top: 6px; }
      .dir-cd-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; color: #9a3412; margin-bottom: 5px; }
      .dir-cd-track { width: 100%; height: 7px; background: #fed7aa; border-radius: 99px; overflow: hidden; }
      .dir-cd-fill { height: 100%; background: #ea580c; transition: width 0.15s linear; }
      .dir-cd-btns { display: flex; gap: 6px; margin-top: 7px; }

      .dir-live-act { font-size: 13px; font-weight: 500; color: #14532d; background: #f0fdf4; border: 1px solid #86efac; border-radius: 8px; padding: 7px 10px; line-height: 1.45; }
      .dir-sheets-box { background: #ffffff; border: 1.5px solid #16a34a; border-radius: 10px; padding: 9px 11px; }
      .dir-sheets-lbl { font-size: 12px; font-weight: 600; color: #166534; margin-bottom: 6px; }
      .dir-sheet-btns { display: flex; gap: 5px; flex-wrap: wrap; }
      .dir-sbtn { border: 1.5px solid #86efac; background: #f0fdf4; color: #14532d; border-radius: 6px; padding: 4px 8px; font-size: 12px; font-weight: 600; cursor: pointer; }
      .dir-sbtn.glow { background: #16a34a !important; color: #ffffff !important; border-color: #14532d !important; box-shadow: 0 0 0 3px #facc15 !important; transform: scale(1.05); }

      .dir-code-box, .dir-feed { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 9px; padding: 8px 11px; font-size: 12.5px; line-height: 1.5; color: #334155; }
      .dir-feed-item { padding: 3px 0; border-bottom: 1px solid #f1f5f9; display: flex; gap: 6px; line-height: 1.4; }
      .dir-feed-item:last-child { border-bottom: none; }

      .dir-ctrl { background: #ffffff; border-top: 2px solid #cbd5e1; padding: 9px 12px; }
      .dir-btn-row { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 6px; }
      .dir-btn {
        flex: 1; min-width: 70px; border: 1.5px solid #94a3b8; border-radius: 8px; padding: 6px 7px;
        cursor: pointer; font-weight: 600; font-size: 12px; color: #0f172a; background: #f1f5f9; text-align: center;
      }
      .dir-btn.yellow { background: #fef08a; border-color: #ca8a04; color: #713f12; }
      .dir-btn.green  { background: #bbf7d0; border-color: #16a34a; color: #14532d; }
      .dir-btn.blue   { background: #bae6fd; border-color: #0284c7; color: #0c4a6e; }
      .dir-btn.orange { background: #fed7aa; border-color: #ea580c; color: #7c2d12; }
      .dir-btn.purple { background: #ede9fe; border-color: #7c3aed; color: #4c1d95; }
      .dir-btn.red    { background: #fecaca; border-color: #dc2626; color: #991b1b; }
      .dir-btn.active { background: #1e3a8a; border-color: #1e3a8a; color: #ffffff; }
      .dir-stat-bar { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; padding-top: 3px; color: #334155; }
    `;
    document.head.appendChild(style);

    const cur = document.createElement('div'); cur.id = 's16PovCursor';
    cur.innerHTML = `<svg viewBox="0 0 28 28" width="32" height="32"><path d="M3 2 L24 13 L15 16 L12 25 Z" fill="#facc15" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
    document.body.appendChild(cur);
    const ring = document.createElement('div'); ring.id = 's16PovRing'; document.body.appendChild(ring);
    const tip = document.createElement('div'); tip.id = 's16PovTip'; document.body.appendChild(tip);

    const dock = document.createElement('aside');
    dock.id = 's16DirectorDock';
    dock.innerHTML = `
      <div class="dir-head">
        <div class="dir-head-top">
          <span id="dirWinLabel">🎬 Robot POV V8.4 (2 Cửa Sổ Song Song)</span>
          <span class="dir-turn-pill" id="dirTurnPill">🟢 ĐANG CHẠY</span>
          <span class="dir-acc-pill" id="dirAccPill">🔒 KHỞI ĐỘNG</span>
        </div>
        <div class="dir-sub" id="dirSubLine">2 Màn Hình Song Song · 0% Che App · Chọn Tốc Độ Ngay Dưới</div>
      </div>
      <div class="dir-top-speedbar">
        <button class="dir-btn" id="povSpXSlowTop" type="button">🐌 Siêu Chậm</button>
        <button class="dir-btn active" id="povSpSlowTop" type="button">🐢 Chậm</button>
        <button class="dir-btn" id="povSpNormTop" type="button">🚶 TB</button>
        <button class="dir-btn" id="povSpFastTop" type="button">⚡ Nhanh</button>
      </div>
      <div class="dir-pause-alert">⏸ ĐANG TẠM DỪNG — Thầy cứ soi App, lọc nhóm test, mở Google Sheets hoặc Tải Full Log!</div>
      <div class="dir-copy-toast" id="dirCopyToast"></div>
      <div class="dir-scroll">
        <!-- BANG LOC NHOM SU KIEN TRUC QUAN NGAY TREN DAO DIEN! -->
        <div id="dirFilterBox">
          <div class="flt-head">
            <span>🎯 CHỌN NHÓM SỰ KIỆN MUỐN TEST</span>
            <button class="dir-mini-cp" id="btnCloseFilter" type="button">Đóng ✕</button>
          </div>
          <div class="flt-presets">
            <button class="flt-pbtn hot" id="preDual" type="button">⚔️ Chỉ Tương Tác 2 Chiều T1↔T2</button>
            <button class="flt-pbtn" id="preCombo" type="button">🔥 Ghép Combo + Rương + Boss</button>
            <button class="flt-pbtn" id="preStudy" type="button">📚 Học Tập + ⚡ Bẫy + ROI</button>
            <button class="flt-pbtn" id="preAdmin" type="button">👑 Admin T11 + Smoke 8</button>
            <button class="flt-pbtn" id="preAll" type="button">🚀 Chọn Full 8 Nhóm</button>
          </div>
          <div class="flt-list" id="dirFilterList"></div>
          <button class="gs-v-open-btn" style="background:#2563eb;border-color:#1e3a8a;" id="btnApplyFilter" type="button">▶ CHẠY NGAY CÁC NHÓM ĐÃ TICK!</button>
        </div>

        <div class="dir-prog-box">
          <div class="dir-prog-lbl"><span id="dirPhaseLbl">Nhóm G1</span><span id="dirPhasePct">0%</span></div>
          <div class="dir-track"><div class="dir-fill-phase" id="dirPhaseBar" style="width:0%"></div></div>
          <div class="dir-prog-lbl"><span id="dirStepLbl">Bước 0/0</span><span id="dirStepPct">0%</span></div>
          <div class="dir-track" style="margin-bottom:0;"><div class="dir-fill-step" id="dirStepBar" style="width:0%"></div></div>
        </div>

        <div id="dirGsVerifyCard">
          <div class="gs-v-head">
            <span id="gsVTitle">📊 ĐỐI CHIẾU GOOGLE SHEETS NGAY!</span>
            <button class="dir-mini-cp" id="btnCopyGsCard" type="button">📋 Copy</button>
          </div>
          <div class="gs-v-grid">
            <div class="gs-v-row"><span class="gs-v-lbl">📁 Mở File:</span> <span id="gsVFile">—</span></div>
            <div class="gs-v-row"><span class="gs-v-lbl">📑 Vào Tab:</span> <span id="gsVTab">—</span></div>
            <div class="gs-v-row"><span class="gs-v-lbl">📍 Nhìn Dòng:</span> <span id="gsVRow">—</span></div>
            <div class="gs-v-row"><span class="gs-v-lbl">👀 Trông chờ thấy:</span> <span id="gsVExpect">—</span></div>
          </div>
          <button type="button" class="gs-v-open-btn" id="gsVOpenBtn">🔗 MỞ THẲNG ĐÚNG TAB &amp; DÒNG NÀY (TỰ DỪNG SOI)</button>
        </div>

        <div class="dir-narr-card">
          <div class="dir-card-bar">
            <span class="dir-tag" id="dirStepTag">CHUẨN BỊ</span>
            <button class="dir-mini-cp" id="btnCopyNarr" type="button">📋 Copy bước này</button>
          </div>
          <div class="dir-title" id="dirTitle">Đang khởi động Robot POV V8.4...</div>
          <div class="dir-sec-lbl">📢 Tôi sắp làm việc này:</div>
          <div class="dir-willdo" id="dirWillDo">Sẵn sàng chọn nhóm sự kiện để chạy...</div>
          <div class="dir-sec-lbl" style="color:#a16207;">🎯 Kết quả trông chờ sẽ thấy:</div>
          <div class="dir-expect" id="dirExpect">Mọi tương tác 2 chiều sẽ lật trực tiếp giữa Cửa sổ T1 &amp; Cửa sổ T2 để thầy nhìn tận mắt!</div>
          <div class="dir-cd-box" id="dirCdBox" style="display:none;">
            <div class="dir-cd-top">
              <span id="dirCdTxt">⏳ Đang dừng để thầy đọc: 5.0s</span>
              <span style="font-size:11.5px;font-weight:400;">Phím F8 = Dừng hẳn</span>
            </div>
            <div class="dir-cd-track"><div class="dir-cd-fill" id="dirCdFill" style="width:100%"></div></div>
            <div class="dir-cd-btns">
              <button class="dir-btn yellow" id="dirBtnPauseRead" type="button">⏸ Tạm dừng đọc (F8)</button>
              <button class="dir-btn orange" id="dirBtnSkipRead" type="button">⏩ Đọc xong, làm luôn!</button>
            </div>
          </div>
        </div>

        <div class="dir-live-act" id="dirLiveAct">▸ Đang chuẩn bị...</div>

        <div class="dir-sheets-box">
          <div class="dir-sheets-lbl">📊 Mở nhanh Google Sheets thật trên Chrome đang đăng nhập (nút phát sáng = Tab bước này):</div>
          <div class="dir-sheet-btns">
            <button class="dir-sbtn" id="jumpLedger" data-gskey="Ledger" type="button">📊 Sổ Cái (Ledger)</button>
            <button class="dir-sbtn" id="jumpStudentsT1" data-gskey="Students:T1" type="button">👤 HS (T1)</button>
            <button class="dir-sbtn" id="jumpStudentsT2" data-gskey="Students:T2" type="button">👤 HS (T2)</button>
            <button class="dir-sbtn" id="jumpLogs" data-gskey="Logs" type="button">📜 Bài Thi (Logs)</button>
            <button class="dir-sbtn" id="jumpHumanLog" data-gskey="Nhat_Ky_Su_Kien" type="button">📖 Nhật Ký TV</button>
            <button class="dir-sbtn" id="jumpEvents" data-gskey="Events" type="button">⚡ Events Gốc</button>
            <button class="dir-sbtn" id="jumpMaster" data-gskey="Master" type="button">🧠 Master Brain</button>
          </div>
        </div>

        <div class="dir-code-box">
          <div class="dir-card-bar" style="margin-bottom:3px;">
            <b>🧩 Mã nguồn &amp; Hàm đang kiểm định:</b>
            <button class="dir-mini-cp" id="btnCopyCode" type="button">📋 Copy</button>
          </div>
          <div id="dirCodeFe">• Giao diện (FE): —</div>
          <div id="dirCodeBe">• Máy chủ (BE): —</div>
          <div id="dirLastApi" style="margin-top:4px;color:#0369a1;">• API gần nhất: Chưa có</div>
        </div>

        <div class="dir-feed">
          <div class="dir-card-bar" style="margin-bottom:4px;">
            <span style="font-weight:600;font-size:12px;color:#475569;">📋 Các bước vừa chạy:</span>
            <button class="dir-mini-cp" id="btnCopyBugs" type="button">📋 Copy lỗi &amp; Prompt</button>
          </div>
          <div id="dirFeedList"><div style="color:#64748b;">Chưa có bước nào...</div></div>
        </div>
      </div>

      <div class="dir-ctrl">
        <div class="dir-btn-row">
          <button class="dir-btn blue" id="povBtnFilter" type="button">🎯 LỌC NHÓM TEST</button>
          <button class="dir-btn green" id="povBtnHumanSheetTop" type="button">📖 Nhật Ký TV</button>
          <button class="dir-btn purple" id="povBtnExportNow" type="button">📥 TẢI LOG</button>
          <button class="dir-btn" id="povBtnClearPass" style="flex:0.65;" type="button" title="Xóa nhớ các bước đã PASS">🔄 Reset PASS</button>
        </div>
        <div class="dir-btn-row">
          <button class="dir-btn yellow" id="povBtnPause" type="button">⏸ Tạm dừng (F8)</button>
          <button class="dir-btn blue" id="povBtnStep" type="button">⏭ 1 Bước</button>
          <button class="dir-btn" id="povBtnShot" type="button">📸 Chụp</button>
          <button class="dir-btn red" id="povBtnStop" type="button">⏹ Dừng &amp; Xuất</button>
        </div>
        <div class="dir-btn-row">
          <button class="dir-btn" id="povSpXSlow" type="button">🐌 Siêu Chậm</button>
          <button class="dir-btn active" id="povSpSlow" type="button">🐢 Chậm</button>
          <button class="dir-btn" id="povSpNorm" type="button">🚶 TB</button>
          <button class="dir-btn" id="povSpFast" type="button">⚡ Nhanh</button>
        </div>
        <div class="dir-stat-bar">
          <span id="dirScore">✅ 0 Đạt · ⏭ 0 Lướt · ❌ 0 Lỗi</span>
          <span id="dirApiStat">API: 0 · 0s</span>
        </div>
      </div>
    `;
    document.body.appendChild(dock);

    const gCard = document.createElement('div');
    gCard.id = 's16GuideCard';
    gCard.innerHTML = `
      <div class="gc-head"><span id="gcHeadTxt">👀 HÃY NHÌN MÀN HÌNH NÀY!</span><span id="gcCdPill" style="background:#111;color:#facc15;padding:2px 10px;border-radius:99px;font-size:13px;">4.0s</span></div>
      <div class="gc-body">
        <div class="gc-row"><b style="color:#1d4ed8;">🎬 Sắp diễn ra:</b> <span id="gcNextTxt"></span></div>
        <div class="gc-row watch"><b style="color:#a16207;">🎯 Chú ý quan sát:</b> <span id="gcWatchTxt"></span></div>
        <div class="gc-foot">
          <button type="button" class="gc-btn pause" id="gcBtnPause">⏸ Dừng đọc (F8)</button>
          <button type="button" class="gc-btn go" id="gcBtnSkip">⏩ Đã hiểu, chạy ngay!</button>
        </div>
      </div>`;
    document.body.appendChild(gCard);

    const wVeil = document.createElement('div');
    wVeil.id = 's16WaitVeil';
    wVeil.innerHTML = '<div class="wv-pill"><div class="wv-title" id="wvTitle">👉 HÃY NHÌN SANG MÀN HÌNH BÊN KIA!</div><div class="wv-sub" id="wvSub">Đang chờ bên kia hoàn tất thao tác...</div></div>';
    document.body.appendChild(wVeil);

    const flashCopy = (msg) => {
      const el = document.getElementById('dirCopyToast'); if (!el) return;
      el.textContent = msg; el.style.display = 'block';
      clearTimeout(window.__dirCpTid);
      window.__dirCpTid = setTimeout(() => { el.style.display = 'none'; }, 2400);
    };
    const copyStr = (txt, lbl) => {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => flashCopy('✅ Đã copy ' + lbl + '!')).catch(() => {});
    };

    const send = (cmd, val) => { if (typeof window.__povSendCmd === 'function') window.__povSendCmd(cmd, val || ''); };
    const setFilterChecked = (ids) => {
      const set = new Set(ids);
      document.querySelectorAll('#dirFilterList input[type="checkbox"]').forEach(cb => { cb.checked = set.has(cb.value); });
    };
    const getFilterChecked = () => Array.from(document.querySelectorAll('#dirFilterList input[type="checkbox"]:checked')).map(cb => cb.value);

    document.getElementById('povBtnFilter').onclick = () => send('openFilter');
    document.getElementById('btnCloseFilter').onclick = () => send('closeFilter');
    document.getElementById('preDual').onclick = () => setFilterChecked(['G7']);
    document.getElementById('preCombo').onclick = () => setFilterChecked(['G4', 'G5', 'G6']);
    document.getElementById('preStudy').onclick = () => setFilterChecked(['G2', 'G3']);
    document.getElementById('preAdmin').onclick = () => setFilterChecked(['G8']);
    document.getElementById('preAll').onclick = () => setFilterChecked(['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8']);
    document.getElementById('btnApplyFilter').onclick = () => {
      const sel = getFilterChecked();
      if (!sel.length) { flashCopy('⚠️ Hãy chọn ít nhất 1 nhóm sự kiện!'); return; }
      send('applyFilter', sel.join(','));
      flashCopy('▶ Đã áp dụng bộ lọc: ' + sel.join(', ') + '!');
    };

    document.getElementById('povBtnPause').onclick = () => send('togglePause');
    const gbp = document.getElementById('gcBtnPause'); if (gbp) gbp.onclick = () => send('togglePause');
    const gbs = document.getElementById('gcBtnSkip'); if (gbs) gbs.onclick = () => send('skipRead');
    document.getElementById('dirBtnPauseRead').onclick = () => send('togglePause');
    document.getElementById('dirBtnSkipRead').onclick = () => send('skipRead');
    document.getElementById('povBtnStep').onclick = () => send('stepOnce');
    document.getElementById('povBtnShot').onclick = () => send('manualShot');
    document.getElementById('povBtnExportNow').onclick = () => { send('exportNow'); flashCopy('📥 Đang xuất Full Log + Hồ Sơ Bugs & mở thư mục!'); };
    document.getElementById('povBtnClearPass').onclick = () => { send('clearPassCache'); flashCopy('🔄 Đã xóa bộ nhớ PASS!'); };
    document.getElementById('povBtnStop').onclick = () => send('stopNow');
    ['povSpXSlow', 'povSpXSlowTop'].forEach(id => { const e = document.getElementById(id); if (e) e.onclick = () => send('speed', 'xslow'); });
    ['povSpSlow', 'povSpSlowTop'].forEach(id => { const e = document.getElementById(id); if (e) e.onclick = () => send('speed', 'slow'); });
    ['povSpNorm', 'povSpNormTop'].forEach(id => { const e = document.getElementById(id); if (e) e.onclick = () => send('speed', 'normal'); });
    ['povSpFast', 'povSpFastTop'].forEach(id => { const e = document.getElementById(id); if (e) e.onclick = () => send('speed', 'fast'); });
    const hst = document.getElementById('povBtnHumanSheetTop'); if (hst) hst.onclick = () => send('jumpSheetAndPause', 'sandbox:Nhat_Ky_Su_Kien');

    document.getElementById('jumpLedger').onclick = () => send('jumpSheet', 'sandbox:Ledger');
    document.getElementById('jumpStudentsT1').onclick = () => send('jumpSheet', 'sandbox:Students:T1');
    document.getElementById('jumpStudentsT2').onclick = () => send('jumpSheet', 'sandbox:Students:T2');
    document.getElementById('jumpLogs').onclick = () => send('jumpSheet', 'sandbox:Logs');
    document.getElementById('jumpHumanLog').onclick = () => send('jumpSheet', 'sandbox:Nhat_Ky_Su_Kien');
    document.getElementById('jumpEvents').onclick = () => send('jumpSheet', 'sandbox:Events');
    document.getElementById('jumpMaster').onclick = () => send('jumpSheet', 'master:Fleet_Registry');
    document.getElementById('gsVOpenBtn').onclick = () => {
      const u = document.getElementById('gsVOpenBtn').getAttribute('data-url') || 'sandbox:Ledger';
      send('jumpSheetAndPause', u);
      flashCopy('🔗 Đã mở Google Sheets trên Chrome thật & Tự dừng Robot!');
    };
    document.getElementById('btnCopyGsCard').onclick = () => copyStr(`FILE: ${document.getElementById('gsVFile').textContent}\nTAB: ${document.getElementById('gsVTab').textContent}\nDÒNG: ${document.getElementById('gsVRow').textContent}\nKỲ VỌNG: ${document.getElementById('gsVExpect').textContent}`, 'hướng dẫn GSheet');
    document.getElementById('btnCopyNarr').onclick = () => copyStr(`[${document.getElementById('dirStepTag').textContent}] ${document.getElementById('dirTitle').textContent}\n- Sắp làm: ${document.getElementById('dirWillDo').textContent}\n- Kỳ vọng: ${document.getElementById('dirExpect').textContent}`, 'thuyết minh');
    document.getElementById('btnCopyCode').onclick = () => copyStr(`${document.getElementById('dirCodeFe').textContent}\n${document.getElementById('dirCodeBe').textContent}\n${document.getElementById('dirLastApi').textContent}`, 'mã nguồn');
    document.getElementById('btnCopyBugs').onclick = () => { send('copyBugs'); flashCopy('📋 Đã copy danh sách Lỗi + Hàm Bug vào Clipboard!'); };

    window.addEventListener('keydown', ev => { if (ev.key === 'F8') { ev.preventDefault(); send('togglePause'); } });
  }

  window.__povUpdateHud = (st) => {
    mountDirector();
    const dock = document.getElementById('s16DirectorDock');
    if (!dock) return;
    dock.classList.toggle('paused', !!st.paused);
    const isT2 = st.windowTag === 'T2';
    dock.classList.toggle('win-t2', isT2);
    const isDual = !!st.dualActive;
    document.body.classList.toggle('s16-dual-t1', isDual && !isT2);
    document.body.classList.toggle('s16-dual-t2', isDual && isT2);
    document.documentElement.classList.toggle('s16-dual-t1-html', isDual && !isT2);
    document.documentElement.classList.toggle('s16-dual-t2-html', isDual && isT2);
    const isActing = !!st.isActiveWin;
    document.body.classList.toggle('s16-win-acting', isDual && isActing);
    if (isDual) document.body.classList.add('lite-mode');

    const setT = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
    const setW = (id, p) => { const e = document.getElementById(id); if (e) e.style.width = Math.max(0, Math.min(100, p)) + '%'; };

    const dynLbl = isT2 ? (st.roleRight || '🟣 T2 (TÂN THỦ) — MÀN HÌNH PHẢI') : (st.roleLeft || '🔵 T1 (PHÚ HÀO) — MÀN HÌNH TRÁI');
    setT('dirWinLabel', dynLbl);
    const gCardEl = document.getElementById('s16GuideCard'), wVeilEl = document.getElementById('s16WaitVeil');
    if (gCardEl) {
      const cg = st.cueGuide || null;
      if (isDual && cg && isActing) {
        gCardEl.classList.add('show');
        setT('gcHeadTxt', cg.headline || '👀 HÃY NHÌN MÀN HÌNH NÀY!');
        setT('gcNextTxt', cg.whatNext || '');
        setT('gcWatchTxt', cg.watchFor || '');
        setT('gcCdPill', st.paused ? '⏸ ĐÃ DỪNG' : (st.readWaitLeftMs > 0 ? ((st.readWaitLeftMs / 1000).toFixed(1) + 's') : 'LIVE'));
        const gbp2 = document.getElementById('gcBtnPause');
        if (gbp2) gbp2.textContent = st.paused ? '▶ Tiếp tục (F8)' : '⏸ Dừng đọc (F8)';
      } else {
        gCardEl.classList.remove('show');
      }
    }
    if (wVeilEl) {
      if (isDual && !isActing && !st.paused) {
        wVeilEl.classList.add('show');
        setT('wvTitle', isT2 ? '👈 HÃY NHÌN SANG MÀN HÌNH TRÁI (T1 ĐANG THAO TÁC!)' : '👉 HÃY NHÌN SANG MÀN HÌNH PHẢI (T2 ĐANG THAO TÁC!)');
        setT('wvSub', st.curAction || 'Đang xử lý bên màn hình đối diện...');
      } else {
        wVeilEl.classList.remove('show');
      }
    }
    const tp = document.getElementById('dirTurnPill');
    if (tp) {
      if (st.paused) { tp.textContent = '⏸ ĐÃ TẠM DỪNG (F8)'; tp.className = 'dir-turn-pill wait'; }
      else if (isDual) {
        tp.textContent = isActing ? (isT2 ? '🔥 ĐANG XỬ LÝ BÊN T2!' : '⚡ ĐANG XỬ LÝ BÊN T1!') : (isT2 ? '⏳ Đang chờ T1 ra đòn...' : '⏳ Đang chờ T2 phản ứng...');
        tp.className = 'dir-turn-pill' + (isActing ? '' : ' wait');
      } else { tp.textContent = '🟢 ĐANG CHẠY'; tp.className = 'dir-turn-pill'; }
    }
    setT('dirSubLine', isT2 ? (st.curAction || 'Quan sát Thanh TOP Khiên & Nhật Ký Cá Nhân 72h trên T2!') : (`[${st.speedKey === 'xslow' ? '🐌 SIÊU CHẬM' : (st.speedKey === 'slow' ? '🐢 CHẬM' : (st.speedKey === 'fast' ? '⚡ NHANH' : '🚶 TB'))}] ` + (st.curTitle || '')));
    setT('dirAccPill', st.curAccount || '🔒 KHỞI ĐỘNG');

    // Filter Drawer rendering
    const fBox = document.getElementById('dirFilterBox');
    const fList = document.getElementById('dirFilterList');
    if (fBox) {
      fBox.classList.toggle('open', !!st.filterOpen);
      if (fList && Array.isArray(st.allGroups) && fList.getAttribute('data-built') !== '1') {
        fList.setAttribute('data-built', '1');
        const activeSet = new Set(st.selectedGroups || []);
        fList.innerHTML = st.allGroups.map(g =>
          `<label class="flt-item"><input type="checkbox" value="${g.id}" ${activeSet.has(g.id) ? 'checked' : ''}><div><b>${g.label}</b><div style="font-size:11.5px;color:#475569;">${g.desc}</div></div></label>`
        ).join('');
      }
    }

    const totS = Math.max(1, st.totalSteps || 1);
    const stPct = Math.round(((st.stepIdx || 0) / totS) * 100);
    setT('dirPhaseLbl', `Nhóm ${st.groupId || 'G1'}: ${st.phaseName || ''}`);
    setT('dirPhasePct', stPct + '%'); setW('dirPhaseBar', stPct);
    setT('dirStepLbl', `Bước ${st.stepIdx || 0}/${totS}`);
    setT('dirStepPct', stPct + '%'); setW('dirStepBar', stPct);

    setT('dirStepTag', `${st.groupId || 'G1'} · BƯỚC ${st.stepIdx || 0}/${totS}`);
    setT('dirTitle', st.curTitle || '');
    setT('dirWillDo', st.curWillDo || st.curTitle || '');
    setT('dirExpect', st.curExpected || '');
    setT('dirLiveAct', st.curAction ? ('▸ ' + st.curAction) : '▸ Đang chạy...');
    setT('dirCodeFe', '• Giao diện (FE): ' + (st.codeFe || '—'));
    setT('dirCodeBe', '• Máy chủ (BE): ' + (st.codeBe || '—'));
    setT('dirLastApi', '• API gần nhất: ' + (st.lastApi || 'Chưa có'));

    const gsCard = document.getElementById('dirGsVerifyCard'), gsBtn = document.getElementById('gsVOpenBtn'), gv = st.gsVerify || null;
    document.querySelectorAll('.dir-sbtn').forEach(b => b.classList.remove('glow'));
    if (gsCard && gv && gv.tabName) {
      gsCard.classList.add('active');
      setT('gsVTitle', gv.ready ? '📊 ĐÃ GHI XONG — ĐỐI CHIẾU GOOGLE SHEETS NGAY!' : '📊 BƯỚC NÀY SẼ GHI XUỐNG GOOGLE SHEETS:');
      setT('gsVFile', gv.fileName || 'DATA_SANDBOX_S16');
      setT('gsVTab', '[' + gv.tabName + ']');
      setT('gsVRow', gv.rowLabel || 'Dòng mới nhất cuối bảng');
      setT('gsVExpect', gv.expectSee || '');
      if (gsBtn) {
        const spec = gv.url || ((gv.which || 'sandbox') + ':' + gv.tabName + (gv.studentId ? (':' + gv.studentId) : ''));
        gsBtn.setAttribute('data-url', spec);
        gsBtn.textContent = `🔗 MỞ NGAY: ${gv.fileName || 'GSHEET'} → [${gv.tabName}] ${gv.rowNum > 1 ? ('· Dòng #' + gv.rowNum) : ''} (Tự dừng soi)`;
      }
      const mk = gv.which === 'master' ? 'Master' : (gv.tabName === 'Students' ? ('Students:' + (gv.studentId || 'T1')) : gv.tabName);
      const mel = document.querySelector(`.dir-sbtn[data-gskey="${mk}"]`);
      if (mel) mel.classList.add('glow');
    } else if (gsCard) gsCard.classList.remove('active');

    const cdBox = document.getElementById('dirCdBox');
    if (cdBox) {
      if (st.readWaitLeftMs > 0 && st.readWaitTotalMs > 0) {
        cdBox.style.display = 'block';
        setT('dirCdTxt', `${st.readPhaseLabel || '⏳ Đang dừng để thầy đọc'}: ${(st.readWaitLeftMs / 1000).toFixed(1)}s`);
        setW('dirCdFill', Math.round((st.readWaitLeftMs / st.readWaitTotalMs) * 100));
      } else cdBox.style.display = 'none';
    }

    const bp = document.getElementById('povBtnPause'), bp2 = document.getElementById('dirBtnPauseRead');
    if (bp) { bp.textContent = st.paused ? '▶ Tiếp tục (F8)' : '⏸ Tạm dừng (F8)'; bp.className = 'dir-btn ' + (st.paused ? 'green' : 'yellow'); }
    if (bp2) { bp2.textContent = st.paused ? '▶ Tiếp tục (F8)' : '⏸ Tạm dừng đọc (F8)'; bp2.className = 'dir-btn ' + (st.paused ? 'green' : 'yellow'); }
    [['xslow', 'povSpXSlow', 'povSpXSlowTop'], ['slow', 'povSpSlow', 'povSpSlowTop'], ['normal', 'povSpNorm', 'povSpNormTop'], ['fast', 'povSpFast', 'povSpFastTop']].forEach(([k, id1, id2]) => {
      [id1, id2].forEach(id => { const b = document.getElementById(id); if (b) b.classList.toggle('active', st.speedKey === k); });
    });

    setT('dirScore', `✅ ${st.passed} Đạt · ⏭ ${st.skipped || 0} Lướt · ❌ ${st.failed} Lỗi` + (st.warned ? ` · ⚠️ ${st.warned}` : ''));
    setT('dirApiStat', `API: ${st.apiCount || 0} · ${st.elapsedSec || 0}s`);

    const feed = document.getElementById('dirFeedList');
    const fSig = JSON.stringify(st.recentSteps || []);
    if (feed && Array.isArray(st.recentSteps) && st.recentSteps.length && feed.getAttribute('data-sig') !== fSig) {
      feed.setAttribute('data-sig', fSig);
      feed.innerHTML = st.recentSteps.map(r => {
        const ic = r.status === 'PASS' ? '✅' : (r.status === 'SKIP' ? '⏭' : (r.status === 'WARN' ? '⚠️' : '❌'));
        return `<div class="dir-feed-item"><span>${ic}</span><span><b>#${r.idx}</b> ${r.title.replace(/</g, '&lt;').slice(0, 60)}</span></div>`;
      }).join('');
    }
  };

  window.__povHighlight = (rect, label, clicking) => {
    mountDirector();
    const cur = document.getElementById('s16PovCursor'), ring = document.getElementById('s16PovRing'), tip = document.getElementById('s16PovTip');
    if (!cur || !ring || !tip) return;
    if (!rect) { ring.style.opacity = '0'; tip.style.opacity = '0'; return; }
    cur.style.left = Math.round(rect.x + rect.width / 2 - 4) + 'px';
    cur.style.top = Math.round(rect.y + rect.height / 2 - 4) + 'px';
    cur.classList.toggle('clicking', !!clicking);
    ring.style.left = Math.max(0, rect.x - 4) + 'px'; ring.style.top = Math.max(0, rect.y - 4) + 'px';
    ring.style.width = (rect.width + 8) + 'px'; ring.style.height = (rect.height + 8) + 'px'; ring.style.opacity = '1';
    if (label) {
      tip.textContent = label;
      const maxX = Math.max(20, window.innerWidth - 484 - 350);
      tip.style.left = Math.max(8, Math.min(maxX, rect.x)) + 'px';
      tip.style.top = (rect.y > 54 ? (rect.y - 44) : (rect.y + rect.height + 10)) + 'px';
      tip.style.opacity = '1';
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountDirector);
  else mountDirector();
};

function buildAiFixPrompt(stepResults, targetUrl, stamp, isPartial) {
  const failures = stepResults.filter(r => r.status === 'FAIL' || r.status === 'WARN');
  if (!failures.length) return `KẾT QUẢ TEST ROBOT S16 V9.0 (${stamp}): ${stepResults.length} bước -> 0 LỖI & 0 CẢNH BÁO!`;
  return [
    `BÁO CÁO LỖI TỪ ROBOT S16 V9.0 (${stamp} | ${isPartial ? 'XUẤT GIỮA CHỪNG' : 'HOÀN TẤT'})`,
    `URL: ${targetUrl}`,
    `HÃY PHÂN TÍCH NGUYÊN NHÂN GỐC & CUNG CẤP CODE VÁ CHÍNH XÁC CHO TỪNG LỖI SAU:`,
    ...failures.map((f, i) => {
      const fn = f.forensic || {};
      const apis = (fn.recentApis || []).map(a => `      * [${a.time}] ${a.label} (${a.ms}ms) ok=${a.ok} | ${a.summary}`).join('\n');
      return `\n${i + 1}. [${f.status}] Bước #${f.idx} (${f.groupId}: ${f.phaseName}) — ${f.title}\n` +
        `   - Kỳ vọng: ${f.expected}\n   - Lỗi thực tế: ${f.detail}\n   - FE: ${f.codeFe}\n   - BE: ${f.codeBe}\n` +
        `   - Snapshot: Screen=${fn.screen || '?'}, User=${fn.user || '?'}, Gold=${fn.gold || '?'}, Modal="${fn.modalTitle || ''}", Toast="${fn.toast || ''}"\n` +
        `   - API gần nhất:\n${apis || '      (Không có)'}\n   - Ảnh: ${f.shot || 'N/A'}`;
    })
  ].join('\n');
}

function writeForensicReports({ runDir, stamp, targetUrl, durationSec, ctrl, stepResults, apiLogs, consoleLogs, timeline, testedItems, crossInteractions, sheetHistory, isPartial, silentMode }) {
  const avgMs = apiLogs.length ? Math.round(apiLogs.reduce((s, a) => s + (a.ms || 0), 0) / apiLogs.length) : 0;
  const failures = stepResults.filter(r => r.status === 'FAIL' || r.status === 'WARN');
  const aiFixPrompt = buildAiFixPrompt(stepResults, targetUrl, stamp, isPartial);
  const tagPart = isPartial ? `_GIUA_CHUNG_${stepResults.length}BUOC` : '';

  const bugDossierHtml = failures.length ? failures.map((f, idx) => {
    const fn = f.forensic || {};
    const apiSnap = (fn.recentApis || []).map(a => `<li>[${escHtml(a.time)}] <b>${escHtml(a.label)}</b> (${a.ms}ms) → ${a.ok ? '✅' : '❌'} ${escHtml(a.summary)}</li>`).join('') || '<li>Không có API.</li>';
    const imgH = f.shot ? `<a href="${f.shot}" target="_blank"><img src="${f.shot}" style="width:270px;border:2px solid #dc2626;border-radius:8px;"></a>` : '';
    return `<div class="bug-card ${f.status === 'FAIL' ? 'bug-fail' : 'bug-warn'}"><div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;"><div style="flex:1;min-width:280px;"><div style="font-size:15.5px;font-weight:600;color:${f.status === 'FAIL' ? '#991b1b' : '#92400e'};">${f.status === 'FAIL' ? '❌ BUG #' + (idx + 1) : '⚠️ CẢNH BÁO #' + (idx + 1)} — Bước #${f.idx} [${escHtml(f.groupId || '')}]: ${escHtml(f.title)}</div><div style="margin:6px 0;"><b>Lỗi phát sinh:</b> <span style="color:#b91c1c;">${escHtml(f.detail)}</span></div><div class="bug-grid"><div><b>🧩 FE:</b><br>${escHtml(f.codeFe)}</div><div><b>⚙️ BE:</b><br>${escHtml(f.codeBe)}</div><div><b>🖥️ AppState:</b><br>Screen=${escHtml(fn.screen)} · User=${escHtml(fn.user)} · Gold=${escHtml(fn.gold)} · Toast="${escHtml(fn.toast)}"</div><div><b>🔍 Nguyên nhân:</b><br>${escHtml(fn.probableCause)}</div></div><div style="margin-top:8px;"><b>🌐 5 API gần nhất:</b><ul style="margin:4px 0 0 18px;padding:0;font-size:13px;">${apiSnap}</ul></div></div><div>${imgH}</div></div></div>`;
  }).join('') : '<div style="background:#dcfce7;border:2px solid #16a34a;border-radius:10px;padding:14px;font-weight:600;color:#166534;font-size:15px;">🎉 TUYỆT VỜI! 0 LỖI & 0 CẢNH BÁO trong ' + stepResults.length + ' bước!</div>';

  const sheetTableHtml = (sheetHistory || []).length ? ('<table><thead><tr><th>#</th><th>Bước</th><th>File & Tab Google Sheets</th><th>Trông chờ nhìn thấy</th><th>Mở thẳng đúng Tab & Dòng</th></tr></thead><tbody>' + sheetHistory.map((s, i) => `<tr><td>${i + 1}</td><td><b>#${s.stepIdx || '—'}</b><br><small>${escHtml(s.time)}</small></td><td><b>${escHtml(s.fileName)}</b> → <span class="b pass">${escHtml(s.tabName)}</span>${s.rowNum > 1 ? (' · Dòng <b>#' + s.rowNum + '</b>') : ''}</td><td>${escHtml(s.note)}</td><td><a href="${escHtml(s.url)}" target="_blank" class="gs-link-btn">🔗 MỞ ĐÚNG TAB &amp; DÒNG</a></td></tr>`).join('') + '</tbody></table>') : '<div style="color:#64748b;">Chưa có đợt chạm Google Sheets.</div>';

  const rowsHtml = stepResults.map(r => {
    const badge = r.status === 'PASS' ? '<span class="b pass">✅ ĐẠT</span>' : (r.status === 'SKIP' ? '<span class="b skip">⏭ ĐÃ ĐẠT</span>' : (r.status === 'WARN' ? '<span class="b warn">⚠️ CẢNH BÁO</span>' : '<span class="b fail">❌ LỖI</span>'));
    const shots = Array.isArray(r.extraShots) && r.extraShots.length ? r.extraShots : (r.shot ? [r.shot] : []);
    const imgHtml = shots.length ? shots.map(sh => `<a href="${sh}" target="_blank"><img src="${sh}" class="thumb" style="margin-bottom:4px;"></a>`).join('') : '—';
    const gsBtns = (r.sheetLinks || []).map(sl => `<a href="${escHtml(sl.url)}" target="_blank" class="gs-link-sm">📊 ${escHtml(sl.tabName)}${sl.rowNum > 1 ? (' #' + sl.rowNum) : ''}</a>`).join(' ');
    return `<tr class="row-${r.status.toLowerCase()}"><td><b>#${r.idx}</b><br><small>${escHtml(r.account || '')}</small></td><td><div class="chap">${escHtml(r.groupId || '')}: ${escHtml(r.phaseName)}</div><b>${escHtml(r.title)}</b><div style="font-size:12.5px;color:#475569;margin-top:3px;">${escHtml(r.willDo || '')}</div></td><td>${escHtml(r.expected)}</td><td>${badge}<div class="det">${escHtml(r.detail)}</div>${gsBtns ? ('<div style="margin-top:6px;">' + gsBtns + '</div>') : ''}<div style="font-size:12px;color:#64748b;margin-top:4px;">FE: ${escHtml(r.codeFe)}<br>BE: ${escHtml(r.codeBe)} · ${(r.ms / 1000).toFixed(1)}s</div></td><td>${imgHtml}</td></tr>`;
  }).join('');

  const apiHtml = apiLogs.map((a, i) => `<tr><td>${i + 1}</td><td>${escHtml(a.time)}</td><td><b>${escHtml(a.label)}</b></td><td>${a.ms}ms</td><td>${a.ok ? '✅' : '❌'} ${escHtml(a.summary)}</td></tr>`).join('');
  const errHtml = consoleLogs.length ? consoleLogs.map(c => `<div><b>[${c.level}] ${c.time}:</b> ${escHtml(c.text)}</div>`).join('') : '<div style="color:#16a34a;font-weight:600;">0 lỗi JavaScript / Console!</div>';
  const itemsPills = Array.from(testedItems).sort().map(k => `<span class="pill-ok">✓ ${escHtml(k)}</span>`).join(' ');
  const crossPills = crossInteractions.map(c => `<span class="pill-cross">⚔️ ${escHtml(c)}</span>`).join(' ');

  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>BÁO CÁO FORENSIC S16 V9.0 (${silentMode ? 'AUTO NGẦM' : 'TRỰC QUAN'}) — ${stamp}</title>
<style>
  body{font-family:'Segoe UI',Arial,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:22px;line-height:1.5;}
  .wrap{max-width:1380px;margin:0 auto;} .hero{background:#1e3a8a;color:#fff;border-radius:14px;padding:18px 22px;margin-bottom:18px;}
  .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:18px;}
  .kpi{background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px 14px;} .kpi b{font-size:25px;font-weight:600;display:block;margin-top:4px;}
  .card{background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:16px 18px;margin-bottom:18px;overflow-x:auto;}
  .bug-card{border:1.5px solid #cbd5e1;border-radius:10px;padding:12px 14px;margin-bottom:12px;} .bug-fail{background:#fef2f2;border-color:#dc2626;} .bug-warn{background:#fffbeb;border-color:#d97706;}
  .bug-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;font-size:13px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;margin-top:6px;}
  .gs-link-btn{display:inline-block;background:#16a34a;color:#fff;text-decoration:none;padding:6px 11px;border-radius:8px;font-weight:600;font-size:12.5px;white-space:nowrap;}
  .gs-link-sm{display:inline-block;background:#dcfce7;color:#14532d;border:1px solid #16a34a;text-decoration:none;padding:2px 8px;border-radius:6px;font-weight:600;font-size:11.5px;margin:2px 2px 0 0;}
  table{width:100%;border-collapse:collapse;font-size:13.5px;} th,td{border:1px solid #cbd5e1;padding:9px 10px;text-align:left;vertical-align:top;} th{background:#1e293b;color:#fff;font-weight:600;}
  tr.row-fail{background:#fef2f2;} tr.row-warn{background:#fffbeb;} tr.row-skip{background:#f0f9ff;}
  .b{display:inline-block;padding:2px 8px;border-radius:6px;font-weight:600;font-size:12px;} .b.pass{background:#dcfce7;color:#166534;border:1px solid #16a34a;} .b.skip{background:#e0f2fe;color:#0369a1;border:1px solid #38bdf8;} .b.warn{background:#fef9c3;color:#854d0e;border:1px solid #ca8a04;} .b.fail{background:#fee2e2;color:#991b1b;border:1px solid #dc2626;}
  .chap{font-size:11.5px;font-weight:600;color:#4f46e5;margin-bottom:2px;} .det{margin-top:4px;} .thumb{width:185px;border:1.5px solid #94a3b8;border-radius:8px;display:block;}
  .pill-ok{display:inline-block;background:#dcfce7;color:#166534;border:1px solid #86efac;border-radius:6px;padding:3px 8px;font-size:12.5px;margin:2px;}
  .pill-cross{display:inline-block;background:#f3e8ff;color:#581c87;border:1px solid #d8b4fe;border-radius:6px;padding:3px 8px;font-size:12.5px;margin:2px;}
  pre,textarea{background:#0f172a;color:#f1f5f9;padding:12px;border-radius:8px;max-height:360px;overflow:auto;font-size:12.5px;width:100%;box-sizing:border-box;font-family:Consolas,monospace;}
  .cp-big{background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer;margin-bottom:6px;}
</style></head><body><div class="wrap">
  <div class="hero"><h1 style="margin:0 0 6px 0;font-size:21px;font-weight:600;">${silentMode ? '🥷 Báo Cáo Auto-Test Ngầm S16 V9.0 (Headless Siêu Nhẹ RAM)' : '🎬 Báo Cáo Forensic Robot POV V9.0 — 2 Cửa Sổ Live (T1 ↔ T2)'}</h1><div style="font-size:13.5px;color:#dbeafe;">Link: ${escHtml(targetUrl)} · Thời điểm: ${stamp} · Thời lượng: ${durationSec}s</div></div>
  <div class="kpis">
    <div class="kpi" style="background:#f0fdf4;"><span>✅ Đạt</span><b style="color:#15803d;">${ctrl.passed}</b></div>
    <div class="kpi" style="background:#f0f9ff;"><span>⏭ Lướt</span><b style="color:#0369a1;">${ctrl.skipped || 0}</b></div>
    <div class="kpi" style="background:#fef2f2;"><span>❌ Lỗi</span><b style="color:#b91c1c;">${ctrl.failed}</b></div>
    <div class="kpi" style="background:#f5f3ff;"><span>⚔️ Tương Tác 2 Chiều</span><b style="color:#6d28d9;">${crossInteractions.length}</b></div>
    <div class="kpi" style="background:#ecfdf5;"><span>🔗 Deep-Link GSheet</span><b style="color:#047857;">${(sheetHistory || []).length}</b></div>
    <div class="kpi"><span>🌐 API · TB</span><b>${apiLogs.length} · ${avgMs}ms</b></div>
  </div>
  <div class="card"><h2 style="margin:0 0 10px 0;font-size:17px;font-weight:600;color:#b91c1c;">🚨 0. Hồ Sơ Lỗi & Prompt Fix</h2>${bugDossierHtml}<div style="margin-top:12px;"><button class="cp-big" onclick="navigator.clipboard.writeText(document.getElementById('aiFixBox').value);this.textContent='✅ ĐÃ COPY PROMPT FIX LỖI!';">📋 1-CLICK COPY PROMPT FIX LỖI GỬI GEMINI</button><textarea id="aiFixBox" rows="8" readonly onclick="this.select()">${escHtml(aiFixPrompt)}</textarea></div></div>
  <div class="card"><h2 style="margin:0 0 10px 0;font-size:17px;font-weight:600;color:#166534;">🔗 1. Danh Sách Nút Mở Thẳng Google Sheets</h2>${sheetTableHtml}</div>
  <div class="card"><h2 style="margin:0 0 8px 0;font-size:16px;font-weight:600;">⚔️ 2. Vật Phẩm & Bằng Chứng Tương Tác 2 Chiều LIVE (T1 ↔ T2)</h2><div style="margin-bottom:8px;"><b>Vật phẩm (${testedItems.size}):</b><br>${itemsPills || '—'}</div><div><b>Tương tác 2 chiều đã chứng kiến trực tiếp (${crossInteractions.length}):</b><br>${crossPills || '—'}</div></div>
  <div class="card"><h2 style="margin:0 0 10px 0;font-size:16px;font-weight:600;">📋 3. Ma Trận Chi Tiết Từng Bước</h2><div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;"><button class="cp-big" style="background:#0f172a;margin:0;" onclick="filterRows('ALL')">📋 Tất cả (${stepResults.length})</button><button class="cp-big" style="background:#dc2626;margin:0;" onclick="filterRows('FAIL')">❌ Chỉ Lỗi (${ctrl.failed})</button><button class="cp-big" style="background:#d97706;margin:0;" onclick="filterRows('WARN')">⚠️ Cảnh báo (${ctrl.warned || 0})</button><button class="cp-big" style="background:#16a34a;margin:0;" onclick="filterRows('PASS')">✅ Đạt (${ctrl.passed})</button></div><table id="stepTbl"><thead><tr><th>#</th><th>Nhóm & Hành động</th><th>Kỳ vọng</th><th>Thực tế, Nút GSheet & Mã nguồn</th><th>Ảnh hiện trường</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
  <div class="card"><h2 style="margin:0 0 10px 0;font-size:16px;font-weight:600;">🌐 4. Nhật Ký API GAS (${apiLogs.length})</h2><table><thead><tr><th>#</th><th>Giờ</th><th>Lệnh API</th><th>Tốc độ</th><th>Phản hồi</th></tr></thead><tbody>${apiHtml}</tbody></table></div>
  <div class="card"><h2 style="margin:0 0 10px 0;font-size:16px;font-weight:600;">⚠️ 5. Lỗi Console / JS Ngầm</h2>${errHtml}</div>
  <div class="card"><h2 style="margin:0 0 10px 0;font-size:16px;font-weight:600;">🖤 6. Hộp Đen (${timeline.length} Dòng)</h2><pre>${escHtml(timeline.join('\n'))}</pre></div>
</div><script>function filterRows(st){document.querySelectorAll('#stepTbl tbody tr').forEach(function(tr){tr.style.display=(st==='ALL'||tr.classList.contains('row-'+st.toLowerCase()))?'':'none';});}</script></body></html>`;

  const htmlPath = path.join(runDir, `BAO_CAO_FORENSIC_V9_${stamp}${tagPart}.html`);
  fs.writeFileSync(htmlPath, html, 'utf8');

  const txtPath = path.join(runDir, `LOG_FULL_VA_BUGS_GUI_AI_${stamp}${tagPart}.txt`);
  const txtLines = [
    '========================================================================',
    `S16 ROBOT POV V9.0 (${silentMode ? 'AUTO SILENT' : 'DUAL-LIVE'}) — FULL FORENSIC LOG ${isPartial ? '(MID-RUN)' : '(COMPLETE)'}`,
    '========================================================================',
    `URL: ${targetUrl} | Time: ${stamp} | Duration: ${durationSec}s`,
    `Summary: PASS=${ctrl.passed} | SKIP=${ctrl.skipped || 0} | WARN=${ctrl.warned} | FAIL=${ctrl.failed} | CROSS_2WAY=${crossInteractions.length} | API=${apiLogs.length}`,
    '', '[0] AI FIX PROMPT:', aiFixPrompt,
    '', '[1] GSHEET DEEP-LINKS:', ...(sheetHistory || []).map((s, i) => `  ${i + 1}. [Step #${s.stepIdx}] ${s.label} -> ${s.url} | ${s.note}`),
    '', '[2] STEP RESULTS:', ...stepResults.map(r => `  #${r.idx} [${r.status}] (${r.groupId}) ${r.title} -> ${r.detail} | FE=${r.codeFe} | BE=${r.codeBe}`),
    '', '[3] CROSS 2-WAY INTERACTIONS: ' + crossInteractions.join(' | '),
    '', '[4] TIMELINE:', ...timeline
  ];
  fs.writeFileSync(txtPath, txtLines.join('\r\n'), 'utf8');
  const jsonPath = path.join(runDir, 'RESULTS.json');
  const summaryObj = { version: 'V9.0', mode: silentMode ? 'SILENT' : 'VISUAL', stamp, targetUrl, durationSec, isPartial: !!isPartial, passed: ctrl.passed, skipped: ctrl.skipped || 0, warned: ctrl.warned || 0, failed: ctrl.failed, apiCount: apiLogs.length, avgMs, consoleErrors: consoleLogs.filter(c => c.level === 'ERROR' || c.level === 'PAGEERROR').length, crossInteractions: crossInteractions.length, htmlPath, txtPath, aiFixPrompt, steps: stepResults.map(r => ({ idx: r.idx, groupId: r.groupId, title: r.title, status: r.status, detail: r.detail, ms: r.ms, shot: r.shot })) };
  fs.writeFileSync(jsonPath, JSON.stringify(summaryObj, null, 2), 'utf8');
  return { htmlPath, txtPath, jsonPath, aiFixPrompt };
}

module.exports = { EVENT_GROUPS, DIRECTOR_INIT_SCRIPT, lookupCodeRef, buildAiFixPrompt, writeForensicReports, escHtml };
