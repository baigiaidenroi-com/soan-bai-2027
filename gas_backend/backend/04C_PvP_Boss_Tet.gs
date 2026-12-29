// =========================================================================
// FILE: 04C_PvP_Boss_Tet.gs | S16 V9.0
// MO TA: 1. Phan bo Dot Vinh Vien vs Tu Bao Bon (90/10 Shop, 75/25 Tax, 50/50 VaultFee).
//        2. Khien Binh An chi thu PvP + Khien nho va +1 Giap (0 de Khien lon).
//        3. Phan Don 7N (4 lan, VIP 2+), Mat Tham 2 Chieu, Boss Raid 0-trung-tu & 0 chan luot/N.
//        4. Tet Hai Loc (1k-4kV, tu khoa theo TET_END_ISO).
// =========================================================================
var BossTetPvpS16 = (function () {
  var TET_WISHES = [
    'Chúc bạn năm mới từ vựng nạp vèo vèo, bài nào cũng trọn 10 điểm!',
    'Khai xuân rực rỡ — Sổ Đen sạch bong, Vàng đầy ngập ví!',
    'Năm mới học nhanh nhớ lâu, vượt mặt Phú Hào lên đỉnh Phong Thần!',
    'Vạn sự như ý — Early Bird đều tay, không bao giờ dính rời Tab!'
  ];
  var PEACE_RANK = { PEACE_1D: 1, TET_PA: 2, PEACE_3D: 2, COMBO_PVP: 3, PEACE_7D: 3, PEACE_14D: 4 };

  function readCfgNum_(gSS, key, fb) { var v = parseFloat(SchemaManager.readGradeConfig(gSS)[key]); return isNaN(v) ? fb : v; }
  function writeCfgKey_(gSS, key, val) {
    var sh = gSS.getSheetByName('Config_LichHoc'); if (!sh) return;
    var vals = sh.getDataRange().getValues();
    for (var i = 1; i < vals.length; i++) if (String(vals[i][0] || '').trim() === key) { sh.getRange(i + 1, 2).setValue(val); return; }
    sh.getRange(Math.max(2, sh.getLastRow() + 1), 1, 1, 2).setValues([[key, val]]);
  }
  function postHotNews_(gSS, sid, tag, msg) {
    try { PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', Date.now() + 48 * 3600000, { tag: tag, msg: msg }); } catch (e) {}
  }
  function pushAlert_(gSS, targetSid, title, body, kind) {
    if (!targetSid || targetSid === 'T11') return;
    try { PvPS16.appendEvent(gSS, 'PVP_ALERT', 'SYS', targetSid, 'CONG_KHAI', 'UNREAD', Date.now() + 72 * 3600000, { title: title, body: body, kind: kind || 'SOS' }); CacheService.getScriptCache().put('S16_ALFLAG_' + gSS.getId() + '_' + String(targetSid).toUpperCase(), '1', 21600); } catch (e) {}
  }
  function getTreasuryState(gSS, rules) {
    var maxHp = Math.max(2, parseInt((rules && rules.BOSS_LOCK_MAX_HP) || 5, 10));
    var pool = Math.max(0, Math.round(readCfgNum_(gSS, 'TREASURY_POOL', 15000)));
    var hp = Math.max(0, Math.min(maxHp, Math.round(readCfgNum_(gSS, 'BOSS_LOCK_HP', maxHp))));
    return { pool: pool, hp: hp, maxHp: maxHp, weakened: hp <= 0 };
  }
  function addTreasury(gSS, delta, actorName, reason) {
    var d = Math.round(parseFloat(delta) || 0); if (!d) return 0;
    var cur = Math.max(0, Math.round(readCfgNum_(gSS, 'TREASURY_POOL', 15000))), next = Math.max(0, cur + d);
    writeCfgKey_(gSS, 'TREASURY_POOL', next);
    try { PvPS16.appendEvent(gSS, 'TREASURY_LOG', 'SYS', 'POOL', 'CONG_KHAI', 'DONE', Date.now() + 30 * 86400000, { actor: String(actorName || 'Hệ thống'), delta: d, balAfter: next, reason: String(reason || '') }); } catch (e) { throw e; }
    try { var gCode = String(SchemaManager.readGradeConfig(gSS).GRADE_CODE || 'SANDBOX'); if (typeof V9PvpS16 !== 'undefined') V9PvpS16.publishLivePulse(gCode, { pool: next, lastLog: { actor: String(actorName || 'Hệ thống'), delta: d, reason: String(reason || '') } }); } catch (eP) {}
    return next;
  }
  // Phan bo V9.0: SHOP 90% dot / 10% Hu | TAX & PENALTY 75% dot / 25% Hu | VAULT_FEE 50% dot / 50% Hu
  function onLedgerExpense(gSS, sid, stuName, category, absAmt, desc) {
    try {
      var amt = Math.round(parseFloat(absAmt) || 0), ds = String(desc || '');
      if (amt <= 0 || ds.indexOf('Đột Kích') > -1 || ds.indexOf('Phiếu Thiên Cơ') > -1 || ds.indexOf('1v1') > -1) return;
      var cat = String(category || '').toUpperCase(), pct = 0, lbl = '';
      if (cat === 'SHOP') { pct = 0.10; lbl = '10% doanh thu Chợ Đen/VIP/Linh Vệ Sĩ (90% đốt)'; }
      else if (cat === 'TAX' || cat === 'PENALTY') { pct = 0.25; lbl = '25% Thuế Sổ Đen/Kỷ luật (75% đốt)'; }
      else if (cat === 'VAULT_FEE') { pct = 0.50; lbl = '50% Phí Bảo Hiểm Ngân Khố (50% đốt)'; }
      var share = Math.round(amt * pct);
      if (share >= 50) addTreasury(gSS, share, stuName || sid, lbl);
    } catch (e) { throw e; }
  }
  function onStudyMilestone(gSS) {
    try {
      var cnt = Math.round(readCfgNum_(gSS, 'BOSS_MILESTONE_CNT', 0)) + 1;
      if (cnt >= 15) {
        writeCfgKey_(gSS, 'BOSS_MILESTONE_CNT', 0);
        var nextP = addTreasury(gSS, 5000, 'Triều Đình', 'Cả lớp đạt mốc 15 bài Unit HK2!');
        postHotNews_(gSS, 'SYS', '🏺 TỤ BẢO BỒN', 'Cả lớp chạm mốc 15 bài HK2! Triều Đình bơm +5.000V vào Tụ Bảo Bồn (' + nextP.toLocaleString('vi-VN') + 'V)!');
      } else writeCfgKey_(gSS, 'BOSS_MILESTONE_CNT', cnt);
    } catch (e) {}
  }
  function pickHk2Words_(gSS, grade, count, excludeMap) {
    var sh = gSS.getSheetByName('VocabBank'), B = COL_MAP.BANK, cfg = SchemaManager.readGradeConfig(gSS), semStart = parseInt(cfg.SEMESTER_START_UNIT, 10) || 7;
    var hk2 = [], all = [], fb = [];
    if (sh && sh.getLastRow() >= 2) {
      var vals = sh.getDataRange().getValues();
      for (var i = 1; i < vals.length; i++) {
        var tp = String(vals[i][B.TYPE] || 'vocab').trim().toLowerCase(), uN = parseInt(vals[i][B.UNIT], 10) || 1;
        var vn = String(vals[i][B.VN] || '').replace(/[\*~]/g, '').trim(), enRaw = String(vals[i][B.EN] || '').replace(/[\*~]/g, '').trim();
        if (!vn || !enRaw) continue;
        var enClean = enRaw.split('|')[0].replace(/^[a-z]+:\s*/i, '').trim();
        var item = { vn: vn, en: enClean, meaning: String(vals[i][B.MEANING] || '').trim(), unit: uN };
        if ((tp === 'vocab' || tp === 'tv' || tp.indexOf('voc') > -1) && enRaw.indexOf('|') === -1) { all.push(item); if (uN >= semStart) hk2.push(item); }
        else if (enClean) fb.push(item);
      }
    }
    var src = hk2.length >= count ? hk2 : (all.length >= count ? all : (fb.length >= count ? fb : all.concat(fb)));
    if (!src.length) src = [{ vn: 'Nghệ nhân', en: 'artisan', meaning: 'Thợ thủ công', unit: 1 }, { vn: 'Di sản', en: 'heritage', meaning: 'Di sản văn hóa', unit: 1 }, { vn: 'Cộng đồng', en: 'community', meaning: 'Cộng đồng', unit: 1 }, { vn: 'Lễ hội', en: 'festival', meaning: 'Lễ hội', unit: 1 }, { vn: 'Truyền thống', en: 'tradition', meaning: 'Truyền thống', unit: 1 }];
    var ex = excludeMap || {}, fresh = src.filter(function (w) { return !ex[w.en.toLowerCase()]; });
    var pool = fresh.length >= count ? fresh : src, out = [], used = {};
    for (var k = 0; k < count && Object.keys(used).length < pool.length; k++) {
      var idx = Math.floor(Math.random() * pool.length);
      if (!used[idx]) { used[idx] = true; out.push(pool[idx]); }
    }
    return { words: out, resetSeen: fresh.length < count };
  }
  function studiedHk2ThisWeek_(gSS, grade, sid) {
    if (CoreHub.normalizeGrade(grade) === 'SANDBOX') return true;
    var sh = gSS.getSheetByName('Logs'), L = COL_MAP.LOGS; if (!sh || sh.getLastRow() < 2) return false;
    var semStart = parseInt(SchemaManager.readGradeConfig(gSS).SEMESTER_START_UNIT, 10) || 7, cut = Date.now() - 7 * 86400000, vals = sh.getDataRange().getValues();
    for (var i = vals.length - 1; i > 0; i--) {
      if (String(vals[i][L.SID] || '').trim().toUpperCase() !== sid) continue;
      if (CoreHub.parseDateMs(vals[i][L.TIME]) < cut) break;
      var um = String(vals[i][L.UNIT_PART] || '').match(/Unit\s*(\d+)/i);
      if (um && (parseInt(um[1], 10) || 0) >= semStart && CoreHub.secCode(vals[i][L.SEC_STATUS]) === 'OK') return true;
    }
    return false;
  }
  function calcHardProtectExp_(rules, nowMs) {
    var hrs = Math.max(12, parseInt(rules.PVP_SHIELD_AUTO_HOURS, 10) || 12), t1 = nowMs + hrs * 3600000;
    var d = new Date(nowMs + 86400000), t6am = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 6, 0, 0).getTime();
    return Math.max(t1, t6am);
  }
  function getDefenseInfo(events, sid, nowMs) {
    var todayVN = CoreHub.todayVN(), peace = null, reflect7d = null, hardUntil = 0, hitsToday = 0;
    events.forEach(function (e) {
      var alive = (!e.expMs || e.expMs > nowMs);
      if (e.target === sid && e.state === 'ACTIVE' && alive) {
        if (e.type === 'PEACE_SHIELD' && (parseInt(e.payload.hp, 10) || 0) > 0) peace = e;
        if (e.type === 'REFLECT_7D' && (e.payload.charges === undefined || (parseInt(e.payload.charges, 10) || 0) > 0)) reflect7d = e;
        if (e.type === 'HARD_PROTECT' && e.expMs > hardUntil) hardUntil = e.expMs;
      }
      if (e.target === sid && e.state === 'DONE' && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK') && e.timeMs) {
        if (Utilities.formatDate(new Date(e.timeMs), S16_META.tz, 'yyyy-MM-dd') === todayVN) hitsToday++;
      }
    });
    return { peace: peace, reflect7d: reflect7d, hardUntil: hardUntil, hitsToday: hitsToday };
  }
  function getUnreadAlerts(grade, rawSid) {
    var sid = String(rawSid || '').trim().toUpperCase(); if (!sid || sid === 'T11') return [];
    var gSS = CoreHub.getGradeSS(grade), events = PvPS16.readEvents(gSS), nowMs = Date.now(), out = [];
    events.forEach(function (e) {
      if (e.type === 'PVP_ALERT' && e.target === sid && e.state === 'UNREAD' && (!e.expMs || e.expMs > nowMs)) out.push({ eventId: e.id, time: e.timeStr, title: e.payload.title || 'CẤP BÁO', body: e.payload.body || '', kind: e.payload.kind || 'SOS' });
    });
    if (!out.length) { try { CacheService.getScriptCache().remove('S16_ALFLAG_' + gSS.getId() + '_' + sid); } catch (e) {} }
    return out.slice(-5);
  }
  function getTreasuryLogs(grade) {
    var gSS = CoreHub.getGradeSS(grade), rules = SchemaManager.readGlobalRules(false), st = getTreasuryState(gSS, rules);
    var logs = PvPS16.readEvents(gSS).filter(function (e) { return e.type === 'TREASURY_LOG'; }).reverse().slice(0, 20).map(function (e) {
      return { time: e.timeStr, actor: e.payload.actor || 'Hệ thống', delta: parseInt(e.payload.delta, 10) || 0, balAfter: parseInt(e.payload.balAfter, 10) || 0, reason: e.payload.reason || '' };
    });
    return { status: 'ok', treasury: st, logs: logs };
  }
  function isTetClosed_(rules) {
    if (Number(rules.TET_EVENT_ON) === 0) return 'Sự kiện Đón Tết hiện đang tắt!';
    var endIso = String(rules.TET_END_ISO || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(endIso) && CoreHub.todayVN() > endIso) return 'Sự kiện Hái Lộc Tết đã khép lại sau ngày ' + endIso + ' (hẹn mùa Xuân sau nhé)!';
    return '';
  }

  function handleAction(grade, params) {
    var act = String(params.action || params.cmd || '').trim();
    if (act === 'getTreasuryLogs') return getTreasuryLogs(grade);
    var sid = String(params.studentId || '').trim().toUpperCase();
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), rules = SchemaManager.readGlobalRules(false), stuMap = PvPS16.getStudentMap(gSS), me = stuMap[sid];
      if (!me) return { status: 'error', message: 'Tài khoản Học sinh không hợp lệ!' };
      var events = PvPS16.readEvents(gSS), nowMs = Date.now(), todayVN = CoreHub.todayVN();
      var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade) : (CoreHub.normalizeGrade(grade) !== '6');

      if (act === 'buyBaloItem') return BaloShopS16.buyIntoBalo(gSS, sid, me, rules, params.itemId, grade);
      if (act === 'craftCombo') return BaloShopS16.craftComboItem(gSS, sid, me, rules, params.comboId);
      if (act === 'useSuperComboPvp') return BaloShopS16.useSuperComboPvp(gSS, sid, me, events, rules, grade);
      var fromBalo = !!params.fromBalo;
      if (act === 'markAlertsRead') {
        events.forEach(function (e) { if (e.type === 'PVP_ALERT' && e.target === sid && e.state === 'UNREAD') PvPS16.updateEvent(gSS, e.rowNum, 'READ', null, null); });
        try { CacheService.getScriptCache().remove('S16_ALFLAG_' + gSS.getId() + '_' + sid); } catch (e) {}
        return { status: 'ok' };
      }

      // 1. BUA BINH AN 1N / 3N / 7N (CHI THU PVP — KHIEN NHO VA +1 GIAP KHONG DE KHIEN LON!)
      if (act === 'buyPeace') {
        if (!pvpOn) return { status: 'error', message: '🕊️ Khối 6 đang bật Chế Độ Hòa Bình (0 PvP), bạn không cần mua Khiên Bình An!' };
        var tier = String(params.tierId || '').toUpperCase();
        var pCfg = {
          PEACE_1D: { n: 'Bùa Thổ - Bình An 1N', hrs: 24, hp: 2, blk: 70, c: parseInt(rules.PEACE_1D_COST, 10) || 2500, minVip: 0 },
          PEACE_3D: { n: 'Bùa Thổ - Bình An 3N', hrs: 72, hp: 3, blk: 75, c: parseInt(rules.PEACE_3D_COST, 10) || 6000, minVip: 0 },
          PEACE_7D: { n: 'Bùa Thổ - Bình An 7N', hrs: 168, hp: 5, blk: 80, c: parseInt(rules.PEACE_7D_COST, 10) || 12000, minVip: 1 },
          PEACE_14D: { n: 'Chiến Giáp Đế Vương 14N', hrs: 336, hp: 6, blk: 85, c: 35000, minVip: 3, withReflect: true }
        }[tier];
        if (!pCfg) return { status: 'error', message: 'Gói Bùa Bình An không hợp lệ!' };
        var myVp = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(me.inv, rules).tier : 0;
        if (!fromBalo && pCfg.minVip && myVp < pCfg.minVip) return { status: 'error', message: '🔒 [' + pCfg.n + '] chỉ dành cho VIP ' + pCfg.minVip + ' trở lên!' };
        if (!fromBalo && tier === 'PEACE_14D') return { status: 'error', message: '👑 Chiến Giáp Đế Vương 14N là vật phẩm độc quyền từ Siêu Rương Đế Vương (VIP 3)!' };
        var cpnS = (!fromBalo && params.useCoupon && typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.peekBestCoupon(me.inv, 'SHIELD', nowMs) : null;
        var pr = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(pCfg.c, rules, me.inv, { allowVip: true, allowFlash: true, itemId: tier, couponPct: cpnS ? cpnS.pct : 0 }) : { finalPrice: pCfg.c, discPct: 0 };
        var rP = BaloShopS16.consumeOrCharge(gSS, sid, me, tier, pr.finalPrice, 'PEACE_' + tier + '_' + sid + '_' + nowMs, 'Kích hoạt ' + pCfg.n + (pr.discPct ? (' (-' + pr.discPct + '%)') : ''), fromBalo);
        if (!rP.ok) return { status: 'error', message: rP.message };
        if (pr.usedCoupon && cpnS && typeof GuardVaultS16 !== 'undefined') { GuardVaultS16.consumeCouponById(rP.inventory, cpnS.id); CoreHub.safeWriteVault(gSS.getSheetByName('Students'), me.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(rP.inventory), sid + '_INV'); }
        var curP = getDefenseInfo(events, sid, nowMs).peace;
        var curRank = curP ? (PEACE_RANK[String(curP.payload.tier || '')] || 1) : 0, newRank = PEACE_RANK[tier] || 1;
        if (curP && newRank < curRank) {
          var patchedHp = Math.min(parseInt(curP.payload.maxHp, 10) || 5, (parseInt(curP.payload.hp, 10) || 1) + 1);
          curP.payload.hp = patchedHp; PvPS16.updateEvent(gSS, curP.rowNum, 'ACTIVE', null, curP.payload);
          return { status: 'ok', patched: true, balance: rP.balance, goldDelta: rP.delta, inventory: rP.inventory, message: '🛡️ Khiên lớn được bảo toàn! Đã vá +1 Lớp Giáp (hiện ' + patchedHp + '/' + curP.payload.maxHp + ' Giáp · ' + curP.payload.blockPct + '% chặn)!' };
        }
        events.forEach(function (e) { if (e.type === 'PEACE_SHIELD' && e.target === sid && e.state === 'ACTIVE') PvPS16.updateEvent(gSS, e.rowNum, 'REPLACED', null, e.payload); });
        PvPS16.appendEvent(gSS, 'PEACE_SHIELD', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + pCfg.hrs * 3600000, { tier: tier, hp: pCfg.hp, maxHp: pCfg.hp, blockPct: pCfg.blk });
        if (pCfg.withReflect) { PvPS16.appendEvent(gSS, 'REFLECT_7D', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + pCfg.hrs * 3600000, { studentName: me.name, charges: 4, maxCharges: 4 }); postHotNews_(gSS, sid, '👑 CHÍ TÔN VIP 3', me.name + ' vừa khoác [Chiến Giáp Đế Vương 14N] — 6 Giáp + 4 Phản Đòn!'); }
        return { status: 'ok', balance: rP.balance, goldDelta: rP.delta, inventory: rP.inventory, message: '🛡️ Đã bật [' + pCfg.n + ']: ' + pCfg.hp + ' Lớp Giáp (' + pCfg.blk + '% chặn PvP, hiệu lực ' + pCfg.hrs + 'h)!' };
      }

      // 2. GOI PHAN DON 7N (4 LAN · VIP 2+ · 16.000V)
      if (act === 'buyReflect7d') {
        if (!pvpOn) return { status: 'error', message: '🕊️ Khối 6 Hòa Bình không dùng bùa Phản Đòn PvP!' };
        var myV2 = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(me.inv, rules).tier : 0;
        if (!fromBalo && myV2 < 2) return { status: 'error', message: '🔒 Gói Phản Đòn 7N (4 lần) yêu cầu từ VIP 2 trở lên!' };
        var rCost = parseInt(rules.SP_REFLECT7D_COST, 10) || 16000;
        var prR = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(rCost, rules, me.inv, { allowVip: true, allowFlash: true, itemId: 'SP_REFLECT7D' }) : { finalPrice: rCost, discPct: 0 };
        var rR = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_REFLECT7D', prR.finalPrice, 'REF7D_' + sid + '_' + nowMs, 'Gói Phản Đòn 7N (4 lần)', fromBalo);
        if (!rR.ok) return { status: 'error', message: rR.message };
        PvPS16.appendEvent(gSS, 'REFLECT_7D', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + 168 * 3600000, { studentName: me.name, charges: 4, maxCharges: 4 });
        return { status: 'ok', balance: rR.balance, goldDelta: rR.delta, inventory: rR.inventory, message: '⚡ Đã gài bí mật [Gói Phản Đòn 7N — 4 lần]! (Nổ trước Khiên, phạt kẻ đánh -4.000V -> bạn +3.400V, Hũ +600V!)' };
      }

      // 3. ALIAS TUONG THICH: castArmorBreak -> chuyen thang ve SP_KIM1 Tang 2/3 (giu T11/T35)
      if (act === 'castArmorBreak') {
        var fwd = Object.assign({}, params, { action: 'castSpell', spellId: 'SP_KIM1', boostTier: parseInt(params.boostTier, 10) || 2 });
        var resBrk = PvPS16.handleAction(grade, fwd);
        if (resBrk && resBrk.reflected && typeof ChestS16 !== 'undefined' && ChestS16.onPvpReflectCombo) resBrk._hasReflectHook = true;
        return resBrk;
      }

      // 4. BUA THUY - MAT THAM (CHECK LO MAT + NUT XOA DAU 24H)
      if (act === 'spyCheck') {
        if (!pvpOn) return { status: 'error', message: '🕊️ Khối 6 Hòa Bình không có mật án PvP!' };
        var sCost = parseInt(rules.SP_SPY_CHECK_COST, 10) || 1600;
        var prS = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(sCost, rules, me.inv, { allowVip: true, allowFlash: false }) : { finalPrice: sCost };
        var cut72 = nowMs - 72 * 3600000, mine = events.filter(function (e) { return e.sender === sid && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK') && e.timeMs >= cut72; }).reverse().slice(0, 8);
        if (!mine.length) return { status: 'error', message: '72 giờ qua bạn chưa đánh lén ai — không tốn Bùa/Vàng!' };
        var rSp = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_SPY_CHECK', prS.finalPrice, 'SPY_' + sid + '_' + nowMs, 'Bùa Thủy - Mật Thám', fromBalo);
        if (!rSp.ok) return { status: 'error', message: rSp.message };
        var report = mine.map(function (e) { return { eventId: e.id, time: e.timeStr, targetName: (stuMap[e.target] && stuMap[e.target].name) || e.target, status: e.anon, revealed: e.anon === 'DA_LO_MAT', wiped: e.anon === 'WIPED_24H' }; });
        return { status: 'ok', balance: rSp.balance, goldDelta: rSp.delta, inventory: rSp.inventory, report: report, wipeCost: parseInt(rules.SP_WIPE_TRACE_COST, 10) || 4000, message: '🕵️ Mật Thám báo cáo tình trạng ' + report.length + ' phi vụ gần nhất!' };
      }
      if (act === 'wipeTrace') {
        var wCost = parseInt(rules.SP_WIPE_TRACE_COST, 10) || 4000;
        var evW = events.find(function (e) { return e.id === params.eventId && e.sender === sid && e.anon === 'AN_DANH'; });
        if (!evW) return { status: 'error', message: 'Mật án đã bị lật mặt hoặc đã xóa dấu vết rồi!' };
        if (me.gold < wCost) return { status: 'error', message: 'Không đủ ' + wCost.toLocaleString('vi-VN') + ' Vàng!' };
        var rW = Ledger.commitInternal_(gSS, { txId: 'WIPE_' + evW.id, studentId: sid, category: 'SHOP', description: 'Xóa Dấu 24h (Mật Thám)', deltaGold: -wCost });
        PvPS16.updateEvent(gSS, evW.rowNum, null, 'WIPED_24H', Object.assign(evW.payload, { wipedUntil: nowMs + 24 * 3600000 }));
        return { status: 'ok', balance: rW.balance, goldDelta: rW.delta, message: '💨 ĐÃ XÓA SẠCH DẤU VẾT 24H! Bùa Soi Mặt không thể soi ra phi vụ này!' };
      }

      // 5. BOSS TU BAO BON V9.0: 0 CHAN LUOT/NGAY, TRAN 4.000 HP/HS, 0% TRUNG TU (_bossSeen)
      if (act === 'startBossRaid') {
        if (PvPS16.isExamLocked(grade)) return { status: 'error', message: 'Đang khóa Tuần Thi — Tạm dừng Đột Kích Tụ Bảo Bồn!' };
        if (!studiedHk2ThisWeek_(gSS, grade, sid)) return { status: 'error', message: 'Cần hoàn thành >= 1 bài Unit HK2 trong tuần mới được Đột Kích Tụ Bảo Bồn!' };
        var wbNow = (typeof BossWorldChestS16 !== 'undefined') ? BossWorldChestS16.getWorldBossState(gSS, rules, events, sid) : { cycle: 1, myDmg: 0, userCapHp: 4000 };
        var uCap = wbNow.userCapHp || parseInt(rules.BOSS_USER_CAP_HP, 10) || 4000;
        if (wbNow.myDmg >= uCap) return { status: 'error', message: '🏆 Bạn đã đạt trần công lao tối đa (' + uCap.toLocaleString('vi-VN') + ' HP = 20% Boss #' + wbNow.cycle + ')! Chờ cả lớp hạ Boss nhận thưởng nhé.' };
        var isVipR = String(params.tier || 'STD').toUpperCase() === 'VIP';
        var baseC = isVipR ? (parseInt(rules.BOSS_RAID_VIP_COST, 10) || 11000) : (parseInt(rules.BOSS_RAID_STD_COST, 10) || 6000);
        var vipInfo = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(me.inv, rules) : { tier: 0 };
        var discR = vipInfo.tier === 3 ? 25 : (vipInfo.tier === 2 ? 15 : 0), fee = Math.round(baseC * (100 - discR) / 100);
        if (me.gold < fee) return { status: 'error', message: 'Không đủ ' + fee.toLocaleString('vi-VN') + ' Vàng để mua vé Đột Kích!' };
        var seenObj = (me.inv._bossSeen && me.inv._bossSeen.c === wbNow.cycle) ? me.inv._bossSeen : { c: wbNow.cycle, w: [] };
        var exMap = {}; (seenObj.w || []).forEach(function (x) { exMap[String(x).toLowerCase()] = true; });
        var wCount = isVipR ? 5 : 3, pickRes = pickHk2Words_(gSS, grade, wCount, exMap), words = pickRes.words;
        if (!words.length) return { status: 'error', message: 'Kho từ vựng chưa sẵn sàng!' };
        seenObj.w = (pickRes.resetSeen ? [] : (seenObj.w || [])).concat(words.map(function (w) { return w.en.toLowerCase(); }));
        me.inv._bossSeen = seenObj;
        CoreHub.safeWriteVault(gSS.getSheetByName('Students'), me.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(me.inv), sid + '_INV');
        var rF = Ledger.commitInternal_(gSS, { txId: 'RAID_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Vé Đột Kích Tụ Bảo Bồn (' + (isVipR ? 'Đại Gia 5 từ' : 'Thường 3 từ') + ')', deltaGold: -fee });
        var timeSec = isVipR ? 35 : 25;
        var raidId = PvPS16.appendEvent(gSS, 'BOSS_RAID', sid, 'POOL', 'CONG_KHAI', 'PLAYING', nowMs + (timeSec + 8) * 1000, { tier: isVipR ? 'VIP' : 'STD', cycle: wbNow.cycle, fee: fee, words: words, transportGraceSec: 8 });
        return { status: 'ok', raidId: raidId, cycle: wbNow.cycle, fee: fee, timeSec: timeSec, balance: rF.balance, goldDelta: rF.delta, words: words.map(function (w) { return { vn: w.vn, meaning: w.meaning }; }) };
      }
      if (act === 'submitBossRaid') {
        var evR = events.find(function (e) { return e.id === params.raidId && e.sender === sid && e.type === 'BOSS_RAID' && e.state === 'PLAYING'; });
        if (!evR) return { status: 'error', message: 'Phiên Đột Kích đã kết thúc hoặc hết giờ!' };
        var ans = Array.isArray(params.answers) ? params.answers : [], ws = evR.payload.words || [], okCnt = 0;
        ws.forEach(function (w, i) { if (StudyS16.matchSmartAnswer(ans[i], w.en)) okCnt++; });
        var aborted = params.aborted === true || !evR.expMs || nowMs > evR.expMs;
        if (typeof BossWorldChestS16 !== 'undefined') return BossWorldChestS16.processWorldBossRaid(gSS, sid, me, rules, events, evR, okCnt, ws.length, aborted, nowMs);
        PvPS16.updateEvent(gSS, evR.rowNum, 'DONE', null, Object.assign(evR.payload, { okCnt: okCnt, winnerName: me.name }));
        return { status: 'ok', won: false, okCnt: okCnt, total: ws.length, balance: me.gold };
      }
      if (act === 'hushRaid') {
        var evH = events.find(function (e) { return e.id === params.raidId && e.sender === sid && e.type === 'BOSS_RAID' && e.payload.hnId && !e.payload.hushed; });
        if (!evH) return { status: 'error', message: 'Tin này đã ẩn danh rồi!' };
        var hCost = Math.max(200, Math.round((parseInt(evH.payload.fee, 10) || 6000) * 0.2));
        if (me.gold < hCost) return { status: 'error', message: 'Không đủ ' + hCost.toLocaleString('vi-VN') + ' Vàng!' };
        var rHu = Ledger.commitInternal_(gSS, { txId: 'HUSH_' + evH.id, studentId: sid, category: 'SHOP', description: 'Ẩn danh tin Đột Kích', deltaGold: -hCost });
        addTreasury(gSS, hCost, 'Đại hiệp giấu tên', 'Phí ẩn danh');
        var hnEv = events.find(function (x) { return x.id === evH.payload.hnId; });
        if (hnEv) PvPS16.updateEvent(gSS, hnEv.rowNum, null, null, Object.assign(hnEv.payload, { msg: String(hnEv.payload.msg || '').split(me.name).join('Một đại hiệp giấu tên') }));
        evH.payload.hushed = true; PvPS16.updateEvent(gSS, evH.rowNum, null, null, evH.payload);
        return { status: 'ok', balance: rHu.balance, goldDelta: rHu.delta, message: 'Đã ẩn danh thành công!' };
      }

      // 6. TET HAI LOC (1.000-4.000V/NGAY, TU KHOA THEO TET_END_ISO)
      if (act === 'startTetHaiLoc') {
        var closedMsg = isTetClosed_(rules); if (closedMsg) return { status: 'error', message: closedMsg };
        if (events.some(function (e) { return e.type === 'TET_HAILOC' && e.sender === sid && (e.state === 'DONE' || e.state === 'FAIL') && e.timeMs && Utilities.formatDate(new Date(e.timeMs), S16_META.tz, 'yyyy-MM-dd') === todayVN; })) return { status: 'error', message: 'Hôm nay bạn đã dùng 1/1 lượt Hái Lộc rồi! Hẹn sáng mai nhé.' };
        var actLoc = events.find(function (e) { return e.type === 'TET_HAILOC' && e.sender === sid && e.state === 'ACTIVE' && e.expMs > nowMs && e.payload && e.payload.word; });
        if (actLoc) return { status: 'ok', locId: actLoc.id, vn: actLoc.payload.word.vn, meaning: actLoc.payload.word.meaning, reused: true };
        var wT = pickHk2Words_(gSS, grade, 1, {}).words[0];
        if (!wT) return { status: 'error', message: 'Chưa có dữ liệu từ vựng!' };
        var locId = PvPS16.appendEvent(gSS, 'TET_HAILOC', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + 600000, { word: wT });
        return { status: 'ok', locId: locId, vn: wT.vn, meaning: wT.meaning };
      }
      if (act === 'submitTetHaiLoc') {
        if (!String(params.answer || '').trim()) return { status: 'error', keepOpen: true, message: 'Hãy nhập đáp án Tiếng Anh trước khi bấm Rút Quẻ!' };
        var evL = events.find(function (e) { return e.id === params.locId && e.sender === sid && e.type === 'TET_HAILOC' && e.state === 'ACTIVE' && e.expMs > nowMs; });
        if (!evL) return { status: 'error', message: 'Lượt Hái Lộc đã hết hạn! Hãy mở lại để nhận câu mới.' };
        var wL = evL.payload.word;
        if (!wL || !StudyS16.matchSmartAnswer(params.answer, wL.en)) {
          PvPS16.updateEvent(gSS, evL.rowNum, 'FAIL', null, evL.payload);
          return { status: 'ok', won: false, balance: me.gold, message: 'Tiếc quá! Đáp án đúng là [' + (wL ? wL.en : '') + ']. Hẹn sáng mai nhận Lì Xì tiếp nhé!' };
        }
        var gifts = [1000, 1500, 2000, 2500, 3000, 4000], luckyG = gifts[Math.floor(Math.random() * gifts.length)], wish = TET_WISHES[Math.floor(Math.random() * TET_WISHES.length)];
        var rLoc = Ledger.commitInternal_(gSS, { txId: 'TETLOC_' + sid + '_' + CoreHub.todayKeyCompact(), studentId: sid, category: 'TET_EVENT', description: 'Hái Lộc Đầu Xuân (' + wL.en + ')', deltaGold: luckyG });
        PvPS16.updateEvent(gSS, evL.rowNum, 'DONE', null, Object.assign(evL.payload, { gold: luckyG }));
        return { status: 'ok', won: true, goldDelta: rLoc.delta, balance: rLoc.balance, wish: wish, message: '🧧 KHAI XUÂN ĐẠI CÁT! Nhận ngay +' + rLoc.delta.toLocaleString('vi-VN') + ' Vàng!\n"' + wish + '"' };
      }
      if (act === 'buyTetItem') {
        var cTet = isTetClosed_(rules); if (cTet) return { status: 'error', message: cTet };
        var tId = String(params.itemId || '').toUpperCase();
        if (tId === 'TET_FW') {
          var fwC = parseInt(rules.TET_FIREWORK_COST, 10) || 4000, msgT = String(params.message || '').trim().substring(0, 80);
          if (!msgT || me.gold < fwC) return { status: 'error', message: !msgT ? 'Hãy nhập lời chúc Tết <= 80 ký tự!' : ('Không đủ ' + fwC.toLocaleString('vi-VN') + ' Vàng!') };
          var rFw = Ledger.commitInternal_(gSS, { txId: 'TETFW_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Pháo Hoa Khai Xuân 24h', deltaGold: -fwC });
          PvPS16.appendEvent(gSS, 'SP_HOA3', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 24 * 3600000, { msg: '🧨 [CHÚC TẾT] ' + msgT });
          postHotNews_(gSS, sid, '🧨 PHÁO HOA', me.name + ' vừa bắn Pháo Hoa Khai Xuân: "' + msgT + '"');
          return { status: 'ok', balance: rFw.balance, goldDelta: rFw.delta, message: 'Đã bắn Pháo Hoa Khai Xuân chúc Tết toàn khối 24h!' };
        }
        if (tId === 'TET_LX') {
          var lxC = parseInt(rules.TET_LIXI_COST, 10) || 3000, tgId = String(params.targetId || '').trim().toUpperCase(), tgL = stuMap[tgId];
          if (!tgL || tgId === sid) return { status: 'error', message: 'Chọn 1 bạn hợp lệ trong lớp!' };
          if (me.gold < lxC) return { status: 'error', message: 'Không đủ ' + lxC.toLocaleString('vi-VN') + ' Vàng!' };
          var giftV = 1500 + Math.floor(Math.random() * 11) * 100, sLbl = params.anonymous ? '🕵️ Ân nhân giấu mặt' : me.name, noteLx = String(params.message || 'Chúc bạn năm mới học giỏi 10 điểm!').trim().substring(0, 80);
          var rLx = Ledger.commitInternal_(gSS, { txId: 'TETLXS_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Gửi Bao Lì Xì Tết cho ' + tgL.name, deltaGold: -lxC });
          Ledger.commitInternal_(gSS, { txId: 'TETLXR_' + tgId + '_' + nowMs, studentId: tgId, category: 'TET_EVENT', description: 'Nhận Bao Lì Xì Tết từ ' + sLbl, deltaGold: giftV });
          PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', tgId, params.anonymous ? 'AN_DANH' : 'CONG_KHAI', 'UNREAD', nowMs + 30 * 86400000, { msg: '🧧 BAO LÌ XÌ TẾT (+' + giftV + 'V)', reply: sLbl + ' vừa lì xì bạn +' + giftV.toLocaleString('vi-VN') + 'V! Lời chúc: "' + noteLx + '"' });
          pushAlert_(gSS, tgId, '🧧 NHẬN BAO LÌ XÌ TẾT!', sLbl + ' lì xì bạn +' + giftV.toLocaleString('vi-VN') + 'V!', 'WIN');
          return { status: 'ok', balance: rLx.balance, goldDelta: rLx.delta, message: 'Đã gửi Bao Lì Xì +' + giftV.toLocaleString('vi-VN') + 'V tới ' + tgL.name + '!' };
        }
        if (tId === 'TET_PA') {
          var paC = parseInt(rules.TET_PEACE_COST, 10) || 5000; if (me.gold < paC) return { status: 'error', message: 'Không đủ ' + paC.toLocaleString('vi-VN') + ' Vàng!' };
          var rPa = Ledger.commitInternal_(gSS, { txId: 'TETPA_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Bùa Bình An Đầu Năm (Tết Limited)', deltaGold: -paC });
          if (pvpOn) PvPS16.appendEvent(gSS, 'PEACE_SHIELD', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + 72 * 3600000, { tier: 'TET_PA', hp: 3, maxHp: 3, blockPct: 75 });
          PvPS16.appendEvent(gSS, 'SP_THUY3', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + 72 * 3600000, { fromTet: true });
          var invRes = StudyS16.modifyInvInLock(gSS, sid, 'LOUPE', 2);
          return { status: 'ok', balance: rPa.balance, goldDelta: rPa.delta, inventory: invRes.inv, message: 'Đã bật Combo Đầu Năm: Hoãn Thuế 72h' + (pvpOn ? ' + 3 Giáp 72h' : '') + ' + 2 Kính Lúp!' };
        }
      }
      return { status: 'error', message: 'Không hỗ trợ bossTetAction: ' + act };
    }, 15000);
  }
  return {
    getTreasuryState: getTreasuryState, addTreasury: addTreasury, onLedgerExpense: onLedgerExpense,
    onStudyMilestone: onStudyMilestone, getDefenseInfo: getDefenseInfo, calcHardProtectExp_: calcHardProtectExp_,
    getUnreadAlerts: getUnreadAlerts, getTreasuryLogs: getTreasuryLogs, handleAction: handleAction, pushAlert_: pushAlert_
  };
})();
