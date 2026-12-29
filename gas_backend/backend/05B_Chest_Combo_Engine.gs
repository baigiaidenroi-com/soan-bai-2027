// =========================================================================
// FILE: 05B_Chest_Combo_Engine.gs | S16 V9.0
// MO TA: 1. Ruong Nhiem Vu CAM ban bang tien (chi roi tu hoc that), ban nhanh +600V.
//        2. Thuat toan Anti-Complete (<2% roi manh thu 3 khi da co 2/3 Combo)
//           + Tang ty le Phieu giam gia Co-Pay 40%-50% (han 48h).
//        3. Ruong Phu Hao VIP 2 (9k, max 2/N), Sieu Ruong De Vuong VIP 3 (20k, max 1/N,
//           doc quyen Chien Giap 14N) & Ruong Dai Gia (moc chi 60k/120k/200k).
//        4. 3 Sieu Ghep 3 V9.0 (An Thien Dinh tran +4.5k, Phap Dinh +600V/tu, Than Giap 3N).
// =========================================================================

var ChestS16 = (function () {
  var ITEM_NAMES = {
    ITM1: '🔮 Gương Soi Đề', ITM2: '🍵 Linh Đan Tập Trung 25p', ITM3: '🔔 Chuông Đỡ Phạt',
    ITM5: '📜 Thánh Chỉ Ân Xá', LOUPE: '🔍 Kính Lúp Soi Chữ', STREAK: '🩹 Bùa Vá Chuỗi',
    SP_KIM2: '⚡ Bùa Kim - Phản Đòn', SP_KIM3: '🏅 Bùa Kim - Nhân Điểm 10',
    SP_HOA2: '🔥 Bùa Hỏa - Giữ Chuỗi L1', SP_THO3: '⏳ Bùa Thổ - Thêm 45 Giây',
    SP_THUY3: '❄️ Bùa Thủy - Hoãn Thuế 72h', PEACE_3D: '🛡️ Bùa Thổ - Bình An 3N', KEY_ROYAL: '🗝️ Chìa Khóa Rương'
  };
  var COMBO_TRIOS = [['ITM1', 'SP_KIM3', 'SP_HOA2'], ['ITM3', 'LOUPE', 'SP_THUY3'], ['PEACE_3D', 'SP_KIM2', 'SP_THUY3']];

  function getInv_(row) { return CoreHub.safeJsonParse(CoreHub.safeReadVault(row[COL_MAP.STUDENTS.INV_JSON]), {}); }
  function writeInv_(stuSh, rowNum, sid, inv) { CoreHub.safeWriteVault(stuSh, rowNum, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(inv || {}), sid + '_INV'); }
  function weekKeyVN_() { return Utilities.formatDate(CoreHub.nowVN(), S16_META.tz, "yyyy'W'ww"); }
  function yestKeyVN_() { return Utilities.formatDate(new Date(Date.now() - 86400000), S16_META.tz, 'yyyyMMdd'); }
  function pick_(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function addInv_(inv, k, n) { inv[k] = (parseInt(inv[k], 10) || 0) + (parseInt(n, 10) || 1); }

  // Anti-Complete: neu da co 2/3 manh cua 1 bo Combo -> xac suat roi manh thu 3 ha < 2% (ep vao Shop mua not / doi sang Phieu Co-Pay!)
  function wouldCompleteCombo_(inv, itemId) {
    for (var i = 0; i < COMBO_TRIOS.length; i++) {
      var trio = COMBO_TRIOS[i]; if (trio.indexOf(itemId) === -1) continue;
      if ((parseInt(inv[itemId], 10) || 0) > 0) continue;
      var ownedOthers = trio.filter(function (k) { return k !== itemId && (parseInt(inv[k], 10) || 0) > 0; }).length;
      if (ownedOthers >= 2) return true;
    }
    return false;
  }
  function awardDropSmart_(inv, itemId, rewardsArr, nowMs) {
    if (wouldCompleteCombo_(inv, itemId) && Math.random() >= 0.015) {
      var sc = pick_(['GUARD', 'VIP', 'SHIELD']), pct = pick_([40, 45, 50]);
      if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.addCoupon(inv, sc, pct, nowMs);
      var scName = sc === 'VIP' ? 'Gói VIP' : (sc === 'SHIELD' ? 'Bùa Bình An' : 'Luyện Linh Vệ Sĩ');
      rewardsArr.push('🎟️ Phiếu Co-Pay Giảm ' + pct + '% [' + scName + '] (48h)');
      return;
    }
    addInv_(inv, itemId, 1);
    rewardsArr.push(ITEM_NAMES[itemId] || itemId);
  }
  function awardCoupon_(inv, rewardsArr, nowMs) {
    var sc = pick_(['GUARD', 'VIP', 'SHIELD']), pct = pick_([40, 45, 50]);
    if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.addCoupon(inv, sc, pct, nowMs);
    var scName = sc === 'VIP' ? 'Gói VIP 30N' : (sc === 'SHIELD' ? 'Bùa Bình An' : 'Luyện Linh Vệ Sĩ');
    rewardsArr.push('🎟️ Phiếu Giảm ' + pct + '% [' + scName + '] (hạn 48h)');
  }

  function getQuestRates_(vipTier) {
    var t = parseInt(vipTier, 10) || 0;
    if (t >= 3) return [0, 55, 33, 12];
    if (t === 2) return [22, 48, 23, 7];
    if (t === 1) return [35, 43, 17, 5];
    return [45, 40, 12, 3];
  }
  function getProbTables() {
    return {
      daily: [
        { pct: 45, tier: 'Thường', rarity: 'COMMON', desc: 'Quà Vàng Chuyên Cần (+200V đến +400V)' },
        { pct: 40, tier: 'Học Tập', rarity: 'COMMON', desc: '1 món cơ bản (Kính Lúp / Thêm 45s / Chuông Đỡ Phạt) hoặc Phiếu Co-Pay 40%' },
        { pct: 15, tier: 'Hiếm', rarity: 'RARE', desc: 'Mảnh Combo (Nhân Điểm 10 / Giữ Chuỗi L1) hoặc 🗝️ 1 Chìa Khóa Rương!' }
      ],
      quest: [
        { name: 'Bậc 1 — Cơ Bản', rarity: 'COMMON', v0: 45, v1: 35, v2: 22, v3: 0, desc: 'Phiếu giảm 40–50% (48h) / Hoãn Thuế 72h / +1.200V / Mảnh Combo' },
        { name: 'Bậc 2 — Cao Cấp', rarity: 'COMMON', v0: 40, v1: 43, v2: 48, v3: 55, desc: 'Gương Soi Đề / Phản Đòn / Linh Đan 25p / Bình An 1N / Phiếu 45%' },
        { name: 'Bậc 3 — Hiếm', rarity: 'RARE', v0: 12, v1: 17, v2: 23, v3: 33, desc: 'Bình An 3N / Thánh Chỉ Ân Xá / Cặp Combo + Phiếu 50%' },
        { name: 'Bậc 4 — Siêu Hiếm', rarity: 'EPIC', v0: 3, v1: 5, v2: 7, v3: 12, desc: 'Bình An 7N (12kV) / Cặp Học Bá VIP / 👑 Kim Nguyên Bảo +6.000V!' }
      ],
      vip2: [
        { pct: 55, tier: 'Bộ Đôi Phú Hào', rarity: 'RARE', desc: 'Gương Soi Đề + Linh Đan 25p + Phiếu Co-Pay 45% (48h)' },
        { pct: 30, tier: 'Bộ Đôi Hộ Mệnh', rarity: 'RARE', desc: 'Bình An 3N + Thánh Chỉ Ân Xá + 1 Chìa Khóa' },
        { pct: 15, tier: '👑 Siêu Phẩm Phú Hào', rarity: 'EPIC', desc: 'Bình An 7N (5 Giáp) + Gương Soi Đề + Phiếu Giảm 50% (48h)!' }
      ],
      vip3: [
        { pct: 50, tier: 'Gói 3 Món Đế Vương', rarity: 'RARE', desc: '2 Gương Soi Đề + Linh Đan 25p + Thánh Chỉ + Phiếu 50% (48h)' },
        { pct: 35, tier: '👑 Siêu Phẩm Hoàng Kim', rarity: 'EPIC', desc: 'Gói Phản Đòn 7N (4 lần) + Bình An 7N (5 Giáp) + Gương Soi Đề!' },
        { pct: 15, tier: '👑 ĐỘC QUYỀN CHÍ TÔN', rarity: 'LEGEND', desc: '👑 CHIẾN GIÁP ĐẾ VƯƠNG 14 NGÀY (6 Giáp 85% + 4 Phản Đòn) + Cặp Săn Điểm 10!' }
      ]
    };
  }

  function getStudentChestState(inv, rules, events, sid) {
    var o = inv || {}, tr = (o._cTrack && typeof o._cTrack === 'object') ? o._cTrack : {};
    var todayC = CoreHub.todayKeyCompact(), todayVN = CoreHub.todayVN(), wk = weekKeyVN_();
    var vip2Used = 0, vip3Used = 0;
    (events || []).forEach(function (e) {
      if (e.sender === sid && e.type === 'CHEST_VIP_OPEN' && e.timeMs && Utilities.formatDate(new Date(e.timeMs), S16_META.tz, 'yyyy-MM-dd') === todayVN) {
        if (e.payload && e.payload.tier === 'VIP3') vip3Used++; else vip2Used++;
      }
    });
    var dailyCnt = (parseInt(o._cDaily, 10) || 0) + (parseInt(o._freeChest, 10) || 0);
    var vipT = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(o, rules).tier : 0;
    var bi = (typeof BossWorldChestS16 !== 'undefined') ? BossWorldChestS16.getChestBagInfo(o, vipT, rules) : { used: dailyCnt + (parseInt(o._cQuest, 10) || 0), cap: 5, extra: 0, extraMax: 20, vipBonus: 0, free: 5 };
    return {
      daily: dailyCnt, dailyCap: parseInt(rules.CHEST_DAILY_CAP, 10) || 5,
      quest: parseInt(o._cQuest, 10) || 0, questCap: bi.cap,
      tycoon: parseInt(o._cTycoon, 10) || 0,
      bagUsed: bi.used, bagCap: bi.cap, bagExtra: bi.extra, bagExtraMax: bi.extraMax, vipBagBonus: bi.vipBonus, nextExpand: bi.nextExpand || null,
      keys: parseInt(o._keys, 10) || 0,
      vip2Bag: parseInt(o._cVip2, 10) || 0, vip3Bag: parseInt(o._cVip3, 10) || 0,
      vip2Used: vip2Used, vip2Max: parseInt(rules.CHEST_VIP2_MAX_DAY, 10) || 2,
      vip3Used: vip3Used, vip3Max: parseInt(rules.CHEST_VIP3_MAX_DAY, 10) || 1,
      dailyGot: tr.day === todayC, streak: parseInt(tr.streak, 10) || 0,
      l1HighStreak: parseInt(tr.l1High, 10) || 0,
      revFixWk: tr.wk === wk ? (parseInt(tr.revFix, 10) || 0) : 0,
      probTables: getProbTables()
    };
  }

  function onStudyAwardChests(gSS, stuSh, rowNum, sid, actType, subj, unitPart, score, secStatus, fixedCount) {
    if (!sid || sid === 'T11' || secStatus !== 'OK') return [];
    var rules = SchemaManager.readGlobalRules(false), f = Ledger.findStudentRow_(stuSh, sid);
    if (!f) return [];
    var inv = getInv_(f.data), tr = (inv._cTrack && typeof inv._cTrack === 'object') ? inv._cTrack : {};
    var todayC = CoreHub.todayKeyCompact(), yestC = yestKeyVN_(), wk = weekKeyVN_();
    var vipT0 = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(inv, rules).tier : 0;
    var bi0 = (typeof BossWorldChestS16 !== 'undefined') ? BossWorldChestS16.getChestBagInfo(inv, vipT0, rules) : { used: parseInt(inv._cQuest, 10) || 0, cap: 5 };
    var bagUsed = bi0.used, qCap = bi0.cap, msgs = [], changed = false;
    var giveQuest = function (reason) {
      if (bagUsed < qCap) { addInv_(inv, '_cQuest', 1); bagUsed++; changed = true; msgs.push('🟡 +1 Rương Nhiệm Vụ (' + reason + ')!'); }
      else msgs.push('⚠️ Kho Rương đầy (' + bagUsed + '/' + qCap + ') — mở bớt hoặc mở rộng Kho Rương!');
    };
    if (tr.day !== todayC) {
      tr.streak = (tr.day === yestC) ? ((parseInt(tr.streak, 10) || 0) + 1) : 1; tr.day = todayC; changed = true;
      giveQuest('Điểm danh có học thật hôm nay');
      if (tr.streak > 0 && tr.streak % 3 === 0) giveQuest('Chuỗi chuyên cần ' + tr.streak + ' ngày');
    }
    if (tr.wk !== wk) { tr.wk = wk; tr.revFix = 0; tr.revAwarded = false; changed = true; }
    tr.cl = (tr.cl && typeof tr.cl === 'object') ? tr.cl : {};
    if (actType === 'FLASHCARD' && unitPart) {
      var fcK = 'FC_' + subj + '_' + unitPart;
      if (!tr.cl[fcK]) { tr.cl[fcK] = 1; giveQuest('Hoàn thành Flashcard lần đầu'); }
    }
    if (actType === 'TEST_L1') {
      if (score >= 10) giveQuest('Tuyệt đối 10/10 Thi L1');
      if (score >= 9.0) {
        tr.l1High = (parseInt(tr.l1High, 10) || 0) + 1; changed = true;
        if (tr.l1High >= 3) { tr.l1High = 0; giveQuest('Chuỗi 3 bài L1 >= 9.0đ'); }
      } else if (tr.l1High) { tr.l1High = 0; changed = true; }
      var um = String(unitPart || '').match(/Unit\s*(\d+)/i), semU = parseInt(SchemaManager.readGradeConfig(gSS).SEMESTER_START_UNIT, 10) || 7;
      if (um && parseInt(um[1], 10) >= semU && score >= 7.5) {
        var uNum = parseInt(um[1], 10), mKey = 'U' + uNum + '_' + subj;
        if (!tr.cl[mKey]) {
          var logSh = gSS.getSheetByName('Logs'), lr = logSh ? logSh.getLastRow() : 0, hasP1 = false, hasP2 = false;
          if (logSh && lr > 1) {
            var cLogs = logSh.getRange(2, 3, lr - 1, 15).getValues();
            for (var i = 0; i < cLogs.length; i++) {
              if (String(cLogs[i][0] || '').trim().toUpperCase() !== sid || String(cLogs[i][2] || '') !== 'TEST_L1' || String(cLogs[i][3] || '') !== subj) continue;
              var axL = (cLogs[i][14] === true || String(cLogs[i][14]).toUpperCase() === 'TRUE');
              if (!axL && CoreHub.secCode(cLogs[i][12]) !== 'OK') continue;
              var up = String(cLogs[i][4] || '').trim();
              if (up === 'Unit ' + uNum + ' - P1' || up === 'Unit ' + uNum) hasP1 = true;
              if (up === 'Unit ' + uNum + ' - P2' || subj === 'grammar') hasP2 = true;
            }
          }
          if (hasP1 && hasP2) { tr.cl[mKey] = 1; giveQuest('Trọn môn ' + subj.toUpperCase() + ' Unit ' + uNum); }
        }
      }
    }
    if (actType === 'REVENGE' && fixedCount > 0) {
      tr.revFix = (parseInt(tr.revFix, 10) || 0) + fixedCount; changed = true;
      if (tr.revFix >= 5 && !tr.revAwarded) { tr.revAwarded = true; giveQuest('Diệt >= 5 từ Sổ Đen tuần này'); }
    }
    if (changed) { inv._cTrack = tr; writeInv_(stuSh, f.row, sid, inv); }
    return msgs;
  }

  function grantPeaceOrReflect_(gSS, sid, stuName, hours, hp, blk, withRef) {
    var nowMs = Date.now(), exp = nowMs + hours * 3600000;
    PvPS16.appendEvent(gSS, 'PEACE_SHIELD', sid, sid, 'CONG_KHAI', 'ACTIVE', exp, { tier: hours >= 336 ? 'PEACE_14D' : (hours >= 168 ? 'PEACE_7D' : (hours >= 72 ? 'PEACE_3D' : 'PEACE_1D')), hp: hp, maxHp: hp, blockPct: blk });
    if (withRef) PvPS16.appendEvent(gSS, 'REFLECT_7D', sid, sid, 'CONG_KHAI', 'ACTIVE', exp, { studentName: stuName, charges: 4, maxCharges: 4 });
  }

  function handleAction(grade, params) {
    var act = String(params.action || '').trim(), sid = String(params.studentId || '').trim().toUpperCase();
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var S = COL_MAP.STUDENTS, sName = String(f.data[S.NAME] || sid), bal = Math.round(parseFloat(f.data[S.GOLD]) || 0);
      var rules = SchemaManager.readGlobalRules(false), inv = getInv_(f.data), nowMs = Date.now();
      var vip = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(inv, rules) : { tier: 0, discPct: 0 };
      var events = PvPS16.readEvents(gSS);

      if (act === 'deferGhostOnce') {
        var foundG = false, alreadyDef = false;
        events.forEach(function (e) {
          if (e.type === 'GHOST_QUEST' && e.target === sid && e.state === 'ACTIVE' && (!e.expMs || e.expMs > nowMs)) {
            foundG = true;
            if (e.payload.deferredOnce) alreadyDef = true;
            else { e.payload.deferredOnce = true; e.payload.deferredAt = nowMs; PvPS16.updateEvent(gSS, e.rowNum, null, null, e.payload); }
          }
        });
        if (!foundG) return { status: 'ok', message: 'Không có bài khảo Sổ Tay Thù Vặt nào!' };
        if (alreadyDef) return { status: 'error', message: 'Bạn đã hết lượt xin khất! Bắt buộc phải trả bài ngay.' };
        return { status: 'ok', message: 'Đã chấp thuận xin khất 1 lần duy nhất!' };
      }
      if (act === 'buyKey') {
        var kBase = parseInt(rules.KEY_ROYAL_COST, 10) || 2400;
        var prK = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(kBase, rules, inv, { allowVip: true, allowFlash: true, itemId: 'KEY_ROYAL' }) : { finalPrice: kBase, discPct: 0 };
        if (bal < prK.finalPrice) return { status: 'error', message: 'Không đủ ' + prK.finalPrice.toLocaleString('vi-VN') + ' Vàng để mua Chìa Khóa!' };
        var rK = Ledger.commitInternal_(gSS, { txId: 'KEY_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua Chìa Khóa Rương' + (prK.discPct ? (' (-' + prK.discPct + '%)') : ''), deltaGold: -prK.finalPrice });
        addInv_(inv, '_keys', 1); if (prK.usedFlash && prK.flashKey) inv[prK.flashKey] = 1;
        if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rK.delta || 0), nowMs);
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', balance: rK.balance, goldDelta: rK.delta, inventory: inv, chestState: getStudentChestState(inv, rules, events, sid), message: '🎒 Đã mua 🗝️ 1 Chìa Khóa Rương (-' + prK.finalPrice.toLocaleString('vi-VN') + 'V)!' };
      }
      if (act === 'expandChestBag' && typeof BossWorldChestS16 !== 'undefined') {
        var rEx = BossWorldChestS16.buyChestBagExpand(gSS, stuSh, f, sid, inv, bal, params.packId, rules, nowMs);
        if (rEx.status === 'ok') rEx.chestState = getStudentChestState(rEx.inventory, rules, events, sid);
        return rEx;
      }
      // V9.0: Ruong Nhiem Vu KHONG ban bang tien! Chi roi tu hoc that!
      if (act === 'buyQuestChest') {
        return { status: 'error', message: '🟡 Rương Nhiệm Vụ KHÔNG bán bằng Vàng — chỉ rơi miễn phí từ học thật (Điểm danh có học bài, Flashcard lần đầu, 10/10 L1, Boss)!' };
      }
      if (act === 'buyVipChest') {
        var tVb = String(params.tier || 'VIP2').toUpperCase(), isV3b = tVb === 'VIP3', needVb = isV3b ? 3 : 2, bagK = isV3b ? '_cVip3' : '_cVip2';
        if (vip.tier < needVb) return { status: 'error', message: '🔒 Rương ' + (isV3b ? 'Đế Vương' : 'Phú Hào') + ' dành riêng cho VIP ' + needVb + ' trở lên!' };
        var stB = getStudentChestState(inv, rules, events, sid), usedB = isV3b ? stB.vip3Used : stB.vip2Used, maxB = isV3b ? stB.vip3Max : stB.vip2Max, inBag = parseInt(inv[bagK], 10) || 0;
        if (usedB + inBag >= maxB) return { status: 'error', message: 'Đã đạt giới hạn ' + maxB + '/' + maxB + ' Rương hôm nay!' };
        var costVb = isV3b ? (parseInt(rules.CHEST_VIP3_COST, 10) || 20000) : (parseInt(rules.CHEST_VIP2_COST, 10) || 9000);
        if (bal < costVb) return { status: 'error', message: 'Không đủ ' + costVb.toLocaleString('vi-VN') + ' Vàng!' };
        var rVb = Ledger.commitInternal_(gSS, { txId: 'BUYVC_' + tVb + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua cất Balo: Rương ' + (isV3b ? 'Đế Vương (VIP 3)' : 'Phú Hào (VIP 2)'), deltaGold: -costVb });
        addInv_(inv, bagK, 1); if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rVb.delta || 0), nowMs); writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', balance: rVb.balance, goldDelta: rVb.delta, inventory: inv, chestState: getStudentChestState(inv, rules, events, sid), message: '🎒 Đã mua 👑 1 Rương ' + (isV3b ? 'Đế Vương' : 'Phú Hào') + ' (-' + costVb.toLocaleString('vi-VN') + 'V)!' };
      }
      if (act === 'openDailyChest') {
        var cD = parseInt(inv._cDaily, 10) || 0, cF = parseInt(inv._freeChest, 10) || 0;
        if (cD + cF < 1) return { status: 'error', message: 'Bạn chưa có Rương Chuyên Cần nào!' };
        if (cD > 0) inv._cDaily = cD - 1; else inv._freeChest = cF - 1;
        var r1 = Math.random() * 100, rar = 'COMMON', rewards = [], gWin = 0;
        if (r1 < 45) { gWin = pick_([200, 250, 300, 400]); bal = Ledger.commitInternal_(gSS, { txId: 'CHD_' + sid + '_' + nowMs, studentId: sid, category: 'LOTTERY', description: 'Mở Rương Chuyên Cần (+' + gWin + 'V)', deltaGold: gWin }).balance; rewards.push('💰 +' + gWin + ' Vàng'); }
        else if (r1 < 85) { var pD = pick_(['LOUPE', 'SP_THO3', 'ITM3', 'COUPON']); if (pD === 'COUPON') awardCoupon_(inv, rewards, nowMs); else awardDropSmart_(inv, pD, rewards, nowMs); }
        else { rar = 'RARE'; var itR = pick_(['SP_KIM3', 'SP_HOA2', 'KEY_ROYAL']); if (itR === 'KEY_ROYAL') { addInv_(inv, '_keys', 1); rewards.push('✨ ' + ITEM_NAMES.KEY_ROYAL); } else awardDropSmart_(inv, itR, rewards, nowMs); }
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', chestType: 'DAILY', rarity: rar, rewards: rewards, balance: bal, goldDelta: gWin, inventory: inv, chestState: getStudentChestState(inv, rules, events, sid), message: 'Mở Rương Chuyên Cần nhận: ' + rewards.join(' + ') };
      }
      if (act === 'openQuestChest') {
        var cQ = parseInt(inv._cQuest, 10) || 0;
        if (cQ < 1) return { status: 'error', message: 'Bạn chưa có Rương Nhiệm Vụ nào!' };
        var modeQ = String(params.openMode || 'key').toLowerCase();
        if (modeQ === 'cash') {
          var cashV = parseInt(rules.CHEST_QUEST_CASH, 10) || 600;
          var rCs = Ledger.commitInternal_(gSS, { txId: 'CHQC_' + sid + '_' + (params.txId || params.requestId || nowMs), studentId: sid, category: 'LOTTERY', description: 'Bán nhanh Rương Nhiệm Vụ (+600V)', deltaGold: cashV });
          if (!rCs.duplicate) { inv._cQuest = cQ - 1; writeInv_(stuSh, f.row, sid, inv); }
          return { status: 'ok', chestType: 'QUEST', rarity: 'COMMON', rewards: ['💰 +' + cashV + ' Vàng (Bán nhanh Rương)'], balance: rCs.balance, goldDelta: rCs.delta, inventory: inv, chestState: getStudentChestState(inv, rules, events, sid), message: 'Đã bán nhanh Rương Nhiệm Vụ nhận +' + cashV + ' Vàng!' };
        }
        var curK = parseInt(inv._keys, 10) || 0, spentG = 0;
        if (curK > 0) inv._keys = curK - 1;
        else if (params.autoBuyKey) {
          var kb2 = parseInt(rules.KEY_ROYAL_COST, 10) || 2400;
          var pr2 = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(kb2, rules, inv, { allowVip: true, allowFlash: true, itemId: 'KEY_ROYAL' }) : { finalPrice: kb2, discPct: 0 };
          if (bal < pr2.finalPrice) return { status: 'error', message: 'Không đủ ' + pr2.finalPrice.toLocaleString('vi-VN') + ' Vàng mua Chìa Khóa! Bạn có thể Bán nhanh (+600V).' };
          var rBk = Ledger.commitInternal_(gSS, { txId: 'QKEY_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua Chìa Khóa mở Rương Nhiệm Vụ', deltaGold: -pr2.finalPrice });
          bal = rBk.balance; spentG = pr2.finalPrice; if (pr2.usedFlash && pr2.flashKey) inv[pr2.flashKey] = 1;
        } else return { status: 'error', message: 'Bạn chưa có Chìa Khóa Rương!' };
        inv._cQuest = cQ - 1;
        var rts = getQuestRates_(vip.tier), roll = Math.random() * 100, rarQ = 'COMMON', rewQ = [], gWinQ = 0;
        if (roll < rts[0]) {
          var p1 = pick_(['COUPON', 'SP_KIM3', 'SP_HOA2', 'SP_THUY3', 'GOLD1200']);
          if (p1 === 'GOLD1200') { gWinQ = 1200; bal = Ledger.commitInternal_(gSS, { txId: 'CHQW_' + sid + '_' + nowMs, studentId: sid, category: 'LOTTERY', description: 'Rương Nhiệm Vụ: +1.200V', deltaGold: 1200 }).balance; rewQ.push('💰 +1.200 Vàng'); }
          else if (p1 === 'COUPON') awardCoupon_(inv, rewQ, nowMs);
          else awardDropSmart_(inv, p1, rewQ, nowMs);
        } else if (roll < rts[0] + rts[1]) {
          var p2 = pick_(['ITM1', 'ITM2', 'SP_KIM2', 'COUPON', 'PEACE24']);
          if (p2 === 'PEACE24') { grantPeaceOrReflect_(gSS, sid, sName, 24, 2, 70, false); rewQ.push('🛡️ Bùa Bình An 1N (2 Giáp)'); }
          else if (p2 === 'COUPON') awardCoupon_(inv, rewQ, nowMs);
          else awardDropSmart_(inv, p2, rewQ, nowMs);
        } else if (roll < rts[0] + rts[1] + rts[2]) {
          rarQ = 'RARE'; var p3 = pick_(['PEACE3D', 'ITM5', 'COMBO_CPN']);
          if (p3 === 'PEACE3D') { awardDropSmart_(inv, 'PEACE_3D', rewQ, nowMs); }
          else if (p3 === 'ITM5') { addInv_(inv, 'ITM5', 1); rewQ.push(ITEM_NAMES.ITM5); }
          else { awardDropSmart_(inv, 'SP_KIM3', rewQ, nowMs); awardCoupon_(inv, rewQ, nowMs); }
        } else {
          rarQ = 'EPIC'; var p4 = pick_(['PEACE7D', 'COMBO_VIP', 'GOLD6000']);
          if (p4 === 'PEACE7D') { grantPeaceOrReflect_(gSS, sid, sName, 168, 5, 80, false); rewQ.push('👑 Bùa Bình An 7N (5 Giáp)'); }
          else if (p4 === 'COMBO_VIP') { awardDropSmart_(inv, 'ITM1', rewQ, nowMs); addInv_(inv, 'ITM2', 1); rewQ.push(ITEM_NAMES.ITM2); }
          else { gWinQ = 6000; bal = Ledger.commitInternal_(gSS, { txId: 'CHQJ_' + sid + '_' + nowMs, studentId: sid, category: 'LOTTERY', description: 'Rương Nhiệm Vụ: Kim Nguyên Bảo +6.000V', deltaGold: 6000 }).balance; rewQ.push('👑 KIM NGUYÊN BẢO +6.000 Vàng!'); }
          PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, { tag: '🎁 RƯƠNG HIẾM', msg: sName + ' mở Rương Nhiệm Vụ trúng đồ SIÊU HIẾM: ' + rewQ.join(' + ') + '!' });
        }
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', chestType: 'QUEST', rarity: rarQ, rewards: rewQ, balance: bal, goldDelta: gWinQ - spentG, inventory: inv, chestState: getStudentChestState(inv, rules, events, sid), message: 'Mở Rương Nhiệm Vụ nhận: ' + rewQ.join(' + ') };
      }
      // MO RUONG DAI GIA (moc chi 60k / 120k / 200k trong 30N)
      if (act === 'openTycoonChest') {
        var cTy = parseInt(inv._cTycoon, 10) || 0;
        if (cTy < 1) return { status: 'error', message: 'Bạn chưa có 👑 Rương Đại Gia! Đạt mốc chi 60k / 120k / 200kV trong 30 ngày để nhận miễn phí.' };
        inv._cTycoon = cTy - 1; if (inv._cTycoon <= 0) delete inv._cTycoon;
        var rewTy = [];
        awardCoupon_(inv, rewTy, nowMs);
        awardDropSmart_(inv, pick_(['ITM1', 'SP_KIM3', 'SP_HOA2', 'SP_KIM2', 'SP_THUY3']), rewTy, nowMs);
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', chestType: 'TYCOON', rarity: 'EPIC', rewards: rewTy, balance: bal, goldDelta: 0, inventory: inv, chestState: getStudentChestState(inv, rules, events, sid), message: '👑 Mở Rương Đại Gia nhận: ' + rewTy.join(' + ') + '!' };
      }
      if (act === 'openVipChest') {
        var tierV = String(params.tier || 'VIP2').toUpperCase(), isV3 = tierV === 'VIP3', needV = isV3 ? 3 : 2;
        if (vip.tier < needV) return { status: 'error', message: '🔒 Rương ' + (isV3 ? 'Đế Vương' : 'Phú Hào') + ' dành riêng cho VIP ' + needV + ' trở lên!' };
        var stNow = getStudentChestState(inv, rules, events, sid), usedV = isV3 ? stNow.vip3Used : stNow.vip2Used, maxV = isV3 ? stNow.vip3Max : stNow.vip2Max;
        if (usedV >= maxV) return { status: 'error', message: 'Hôm nay bạn đã mở đủ ' + maxV + '/' + maxV + ' Rương rồi!' };
        var bagKeyV = isV3 ? '_cVip3' : '_cVip2', bagCntV = parseInt(inv[bagKeyV], 10) || 0, spentV = 0;
        if (params.fromBalo || bagCntV > 0) {
          if (bagCntV < 1) return { status: 'error', message: 'Balo chưa có Rương này! Hãy ghé Chợ Đen mua nhé.' };
          inv[bagKeyV] = bagCntV - 1; if (inv[bagKeyV] <= 0) delete inv[bagKeyV];
        } else {
          spentV = isV3 ? (parseInt(rules.CHEST_VIP3_COST, 10) || 20000) : (parseInt(rules.CHEST_VIP2_COST, 10) || 9000);
          if (bal < spentV) return { status: 'error', message: 'Không đủ ' + spentV.toLocaleString('vi-VN') + ' Vàng!' };
          bal = Ledger.commitInternal_(gSS, { txId: 'CHV_' + tierV + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mở Rương ' + (isV3 ? 'Đế Vương (VIP 3)' : 'Phú Hào (VIP 2)'), deltaGold: -spentV }).balance;
          if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, spentV, nowMs);
        }
        var rv = Math.random() * 100, rarV = 'RARE', rewV = [];
        if (!isV3) {
          if (rv < 55) { awardDropSmart_(inv, 'ITM1', rewV, nowMs); addInv_(inv, 'ITM2', 1); rewV.push(ITEM_NAMES.ITM2); awardCoupon_(inv, rewV, nowMs); }
          else if (rv < 85) { grantPeaceOrReflect_(gSS, sid, sName, 72, 3, 75, false); addInv_(inv, 'ITM5', 1); addInv_(inv, '_keys', 1); rewV = ['🛡️ Bình An 3N (3 Giáp)', ITEM_NAMES.ITM5, ITEM_NAMES.KEY_ROYAL]; }
          else { rarV = 'EPIC'; grantPeaceOrReflect_(gSS, sid, sName, 168, 5, 80, false); awardDropSmart_(inv, 'ITM1', rewV, nowMs); rewV.unshift('👑 Bình An 7N (5 Giáp)'); awardCoupon_(inv, rewV, nowMs); }
        } else {
          if (rv < 50) { addInv_(inv, 'ITM1', 2); addInv_(inv, 'ITM2', 1); addInv_(inv, 'ITM5', 1); rewV = ['2x ' + ITEM_NAMES.ITM1, ITEM_NAMES.ITM2, ITEM_NAMES.ITM5]; awardCoupon_(inv, rewV, nowMs); }
          else if (rv < 85) { rarV = 'EPIC'; grantPeaceOrReflect_(gSS, sid, sName, 168, 5, 80, true); awardDropSmart_(inv, 'ITM1', rewV, nowMs); rewV.unshift('👑 Phản Đòn 7N (4 lần) + Bình An 7N (5 Giáp)'); }
          else { rarV = 'LEGEND'; grantPeaceOrReflect_(gSS, sid, sName, 336, 6, 85, true); awardDropSmart_(inv, 'SP_KIM3', rewV, nowMs); awardDropSmart_(inv, 'SP_HOA2', rewV, nowMs); rewV.unshift('👑 CHIẾN GIÁP ĐẾ VƯƠNG 14N (6 Giáp 85% + 4 Phản Đòn)'); }
        }
        writeInv_(stuSh, f.row, sid, inv);
        PvPS16.appendEvent(gSS, 'CHEST_VIP_OPEN', sid, sid, 'CONG_KHAI', 'DONE', nowMs + 2 * 86400000, { tier: tierV, rewards: rewV });
        if (rarV === 'EPIC' || rarV === 'LEGEND') PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, { tag: '👑 RƯƠNG VIP', msg: sName + ' mở Rương ' + (isV3 ? 'Đế Vương' : 'Phú Hào') + ' trúng siêu phẩm: ' + rewV.join(' + ') + '!' });
        return { status: 'ok', chestType: tierV, rarity: rarV, rewards: rewV, balance: bal, goldDelta: -spentV, inventory: inv, chestState: getStudentChestState(inv, rules, PvPS16.readEvents(gSS), sid), message: 'Mở Rương ' + (isV3 ? 'Đế Vương' : 'Phú Hào') + ' nhận: ' + rewV.join(' + ') };
      }
      return { status: 'error', message: 'Không hỗ trợ chestAction: ' + act };
    }, 12000);
  }

  function evalTestL1Combo(gSS, sid, sName, inv, params, score, secStatus, grossG, tnBonus, rules) {
    if (secStatus !== 'OK' || !inv) return { bonusGold: 0, comboMsg: '', invChanged: false };
    if (params && params.useSuperComboTen && (parseInt(inv.COMBO_TEN, 10) || 0) > 0) {
      inv.COMBO_TEN--; if (inv.COMBO_TEN <= 0) delete inv.COMBO_TEN;
      var bonusS = Math.min(4500, Math.round(grossG * 0.25)), gotCh = false;
      if (score >= 9.5) {
        addInv_(inv, '_cQuest', 1); gotCh = true; addInv_(inv, '_keys', 1);
        PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', Date.now() + 48 * 3600000, { tag: '👑 ẤN THIÊN ĐỈNH', msg: sName + ' kích hoạt [👑 Ấn Thiên Đỉnh] đạt ' + score + 'đ — nhận +' + bonusS + 'V + 1 Rương + 1 Chìa!' });
      }
      return { bonusGold: bonusS, comboMsg: '👑 ẤN THIÊN ĐỈNH (GHÉP 3): +25% Vàng L1 (+' + bonusS + 'V, trần 4.500V)' + (score >= 9.5 ? (' + 1 🗝️ Chìa' + (gotCh ? ' & 1 🟡 Rương!' : '!')) : '!'), invChanged: true };
    }
    var hasSpy = (parseInt(inv._spiedUntil, 10) || 0) > Date.now(), hasTN = !!params.useTrangNguyen, hasCS = !!params.usedComboSave || (!!params.hasComboSave && (parseInt(inv.SP_HOA2, 10) || 0) > 0);
    var cnt = (hasSpy ? 1 : 0) + (hasTN ? 1 : 0) + (hasCS ? 1 : 0);
    if (cnt < 2) return { bonusGold: 0, comboMsg: '', invChanged: false };
    var invChanged = false, bonusG = Math.min(3000, Math.round(grossG * 0.15)), msg = '';
    if (hasSpy) { delete inv._spiedUntil; invChanged = true; }
    if (hasCS && !params.usedComboSave && (parseInt(inv.SP_HOA2, 10) || 0) > 0) { inv.SP_HOA2--; if (inv.SP_HOA2 <= 0) delete inv.SP_HOA2; invChanged = true; }
    if (cnt >= 3 && score >= 9.5) { addInv_(inv, '_cQuest', 1); invChanged = true; msg = '🔥 BỘ SĂN ĐIỂM 10 (3/3): +' + bonusG + 'V + 1 🟡 Rương Nhiệm Vụ!'; }
    else msg = '🔥 BỘ SĂN ĐIỂM 10 (' + cnt + '/3): Cộng thêm +' + bonusG + 'V!';
    return { bonusGold: bonusG, comboMsg: msg, invChanged: invChanged };
  }

  function evalRevengeCombo(inv, params, rewPer, usedKC, usedEye, usedLp) {
    if (!inv) return { rewPer: rewPer, comboMsg: '', invChanged: false };
    if (params && params.useSuperComboRev && (parseInt(inv.COMBO_REV, 10) || 0) > 0) {
      inv.COMBO_REV--; if (inv.COMBO_REV <= 0) delete inv.COMBO_REV;
      inv._unlockRevenge = (parseInt(inv._unlockRevenge, 10) || 0) + 1;
      return { rewPer: Math.max(rewPer, 600), extraShieldHits: 5, comboMsg: '⚖️ PHÁP ĐỈNH (GHÉP 3): Đỡ 5 đòn + 5 soi + Thưởng +600V/từ & +1 lượt Phục Thù!', invChanged: true };
    }
    var c1 = !!usedKC, c2 = !!usedEye, c3 = (parseInt(usedLp, 10) || 0) > 0, invChanged = false;
    if (params && params.equipComboRev) {
      if (!c1 && (parseInt(inv.ITM3, 10) || 0) > 0) { inv.ITM3--; if (inv.ITM3 <= 0) delete inv.ITM3; c1 = true; invChanged = true; }
      if (!c3 && (parseInt(inv.LOUPE, 10) || 0) > 0) { inv.LOUPE--; if (inv.LOUPE <= 0) delete inv.LOUPE; c3 = true; invChanged = true; }
    }
    var cnt = (c1 ? 1 : 0) + (c2 ? 1 : 0) + (c3 ? 1 : 0);
    if (cnt >= 2) return { rewPer: Math.max(rewPer, 450), comboMsg: '⚖️ BỘ KHẮC TINH SỔ ĐEN: Thưởng sửa đúng nâng lên +450V/từ!', invChanged: invChanged };
    return { rewPer: rewPer, comboMsg: '', invChanged: invChanged };
  }

  function onPvpReflectCombo(gSS, peaceEv) {
    if (!peaceEv || !peaceEv.payload) return '';
    var curHp = parseInt(peaceEv.payload.hp, 10) || 0, maxHp = parseInt(peaceEv.payload.maxHp, 10) || 5;
    var newHp = Math.min(maxHp, curHp + 1);
    peaceEv.payload.hp = newHp;
    PvPS16.updateEvent(gSS, peaceEv.rowNum, 'ACTIVE', null, peaceEv.payload);
    return ' | ⚔️ THẦN GIÁP 3N: Tự hồi +1 Lớp Giáp (' + newHp + '/' + maxHp + ')!';
  }

  return { getProbTables: getProbTables, getStudentChestState: getStudentChestState, onStudyAwardChests: onStudyAwardChests, evalTestL1Combo: evalTestL1Combo, evalRevengeCombo: evalRevengeCombo, onPvpReflectCombo: onPvpReflectCombo, handleAction: handleAction };
})();
