// =========================================================================
// FILE: 04E_BossWorld_And_ChestBag.gs | S16 V9.0
// MO TA: 1. Mo Rong Kho Ruong 7 Nac Giam Dan (8k -> 7k -> 6k -> 4.4k -> 3k -> 2k -> 1.6k = 32kV len 25 o).
//        2. Boss The Gioi Tu Bao Bon 20.000 HP (chu ky 14 ngay, tran 4.000 HP/HS, Ve Thuong 3 tu 1.400 HP /
//           Ve Dai Gia 5 tu 2.800 HP, no chia 75% giu 25% + 2 Ruong MVP & Last-Hit, het han 14N roi 45% giu 55%).
//        3. Atomic Cycle Rollover (+15% Don Khai Man), an danh tuyet doi 0 dame & day livePulse 0.2s!
// =========================================================================

var BossWorldChestS16 = (function () {
  // 7 nac mo rong Kho Ruong "Cang ve sau cang re" (tong +20 o tu 5 -> 25 o, tong dot 32.000V)
  var BAG_STEPS = [
    { step: 1, add: 2, cost: 8000 },
    { step: 2, add: 2, cost: 7000 },
    { step: 3, add: 2, cost: 6000 },
    { step: 4, add: 3, cost: 4400 },
    { step: 5, add: 3, cost: 3000 },
    { step: 6, add: 3, cost: 2000 },
    { step: 7, add: 5, cost: 1600 }
  ];
  var STD_DMG = [0, 400, 850, 1400];
  var VIP_DMG = [0, 500, 1000, 1550, 2150, 2800];

  function readCfg_(gSS, key, fb) {
    var sh = gSS.getSheetByName('Config_LichHoc'); if (!sh || sh.getLastRow() < 2) return fb;
    var vs = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
    for (var i = 0; i < vs.length; i++) if (String(vs[i][0] || '').trim() === key) { var n = parseFloat(vs[i][1]); return isNaN(n) ? fb : n; }
    return fb;
  }
  function writeCfg_(gSS, key, val) {
    var sh = gSS.getSheetByName('Config_LichHoc'); if (!sh) return;
    var lr = sh.getLastRow(), vs = lr > 1 ? sh.getRange(2, 1, lr - 1, 2).getValues() : [];
    for (var i = 0; i < vs.length; i++) if (String(vs[i][0] || '').trim() === key) { sh.getRange(i + 2, 2).setValue(val); return; }
    sh.getRange(lr + 1, 1, 1, 2).setValues([[key, val]]);
  }
  function getGradeCode_(gSS) { return String(SchemaManager.readGradeConfig(gSS).GRADE_CODE || 'SANDBOX').trim().toUpperCase(); }

  // 1. KHO RUONG 7 NAC GIAM DAN (NGAN 1 VAT PHAM LUON KHONG GIOI HAN!)
  function getBagStepIdx_(inv) {
    var extra = Math.max(0, Math.min(20, parseInt(inv && inv._cBagExtra, 10) || 0));
    var acc = 0;
    for (var i = 0; i < BAG_STEPS.length; i++) {
      if (extra <= acc) return i;
      acc += BAG_STEPS[i].add;
    }
    return BAG_STEPS.length;
  }
  function getChestBagInfo(inv, vipTier, rules) {
    var o = inv || {}, t = parseInt(vipTier, 10) || 0;
    var baseCap = parseInt((rules && rules.CHEST_BAG_BASE) || 5, 10) || 5;
    var extra = Math.max(0, Math.min(20, parseInt(o._cBagExtra, 10) || 0));
    var vipBonus = t >= 3 ? 6 : (t === 2 ? 4 : (t === 1 ? 2 : 0));
    var totalCap = baseCap + extra + vipBonus;
    var used = (parseInt(o._cQuest, 10) || 0) + (parseInt(o._cDaily, 10) || 0) + (parseInt(o._freeChest, 10) || 0) + (parseInt(o._cVip2, 10) || 0) + (parseInt(o._cVip3, 10) || 0);
    var idx = getBagStepIdx_(o), nxt = idx < BAG_STEPS.length ? BAG_STEPS[idx] : null;
    return {
      used: used, cap: totalCap, baseCap: baseCap, extra: extra, extraMax: 20, vipBonus: vipBonus,
      free: Math.max(0, totalCap - used), stepIdx: idx,
      nextExpand: nxt ? { step: nxt.step, add: nxt.add, cost: nxt.cost, capAfter: Math.min(25 + vipBonus, totalCap + nxt.add) } : null,
      steps: BAG_STEPS
    };
  }

  function buyChestBagExpand(gSS, stuSh, f, sid, inv, bal, packId, rules, nowMs) {
    var vip = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(inv, rules) : { tier: 0 };
    var info0 = getChestBagInfo(inv, vip.tier, rules);
    if (!info0.nextExpand) return { status: 'error', message: 'Kho Rương đã mở tối đa 7/7 nấc (+20 ô -> 25 ô cơ bản)! Ngăn Vật Phẩm luôn không giới hạn.' };
    var nxt = info0.nextExpand;
    var pr = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(nxt.cost, rules, inv, { allowVip: true, allowFlash: false }) : { finalPrice: nxt.cost, discPct: 0 };
    if (bal < pr.finalPrice) return { status: 'error', message: 'Không đủ ' + pr.finalPrice.toLocaleString('vi-VN') + ' Vàng cho Nấc ' + nxt.step + ' (+' + nxt.add + ' ô Rương)!' };
    var rEx = Ledger.commitInternal_(gSS, {
      txId: 'BAGL' + nxt.step + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP',
      description: 'Mở rộng Kho Rương L' + nxt.step + ' (+' + nxt.add + ' ô' + (pr.discPct ? (', -' + pr.discPct + '%') : '') + ')',
      deltaGold: -pr.finalPrice
    });
    inv._cBagExtra = Math.min(20, info0.extra + nxt.add);
    if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rEx.delta || 0), nowMs);
    CoreHub.safeWriteVault(stuSh, f.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(inv), sid + '_INV');
    var bi = getChestBagInfo(inv, vip.tier, rules);
    return { status: 'ok', balance: rEx.balance, goldDelta: rEx.delta, inventory: inv, bagInfo: bi, message: '🎒 Đã mở Nấc ' + nxt.step + '/7 (+' + nxt.add + ' ô Rương)! Sức chứa: ' + bi.used + '/' + bi.cap + ' ô' + (bi.nextExpand ? (' · Nấc sau chỉ còn ' + bi.nextExpand.cost.toLocaleString('vi-VN') + 'V!') : ' (Đạt tối đa!)') };
  }

  // 2. BOSS TU BAO BON 20.000 HP (CHU KY 14 NGAY, TRAN 4.000 HP/HS, ATOMIC ROLLOVER +15%, AN DANH 0 DAME)
  function collectCycleDmg_(events, cycle) {
    var dmgMap = {}, nameMap = {}, totalDmg = 0;
    (events || []).forEach(function (e) {
      if (e.type !== 'BOSS_DMG' || !e.payload || parseInt(e.payload.cycle, 10) !== cycle) return;
      var d = Math.max(0, parseInt(e.payload.dmg, 10) || 0); if (!d) return;
      dmgMap[e.sender] = (dmgMap[e.sender] || 0) + d;
      nameMap[e.sender] = e.payload.name || nameMap[e.sender] || e.sender;
      totalDmg += d;
    });
    return { dmgMap: dmgMap, nameMap: nameMap, totalDmg: totalDmg };
  }

  function pushBossLivePulse_(gSS, wb, poolNow, lastHit, events) {
    try {
      if (typeof V9PvpS16 === 'undefined') return;
      var logs = (events || []).filter(function (e) { return e.type === 'TREASURY_LOG'; }).slice(-6).reverse().map(function (e) {
        return { time: e.timeStr, actor: e.payload.actor || 'Hệ thống', delta: parseInt(e.payload.delta, 10) || 0, balAfter: parseInt(e.payload.balAfter, 10) || 0, reason: e.payload.reason || '' };
      });
      V9PvpS16.publishLivePulse(getGradeCode_(gSS), {
        pool: poolNow, cycle: wb.cycle, hp: wb.hp, maxHp: wb.maxHp, hpPct: wb.hpPct,
        cycleEndMs: wb.cycleEndMs, contributorCount: wb.contributorCount,
        topContributors: wb.topContributors, lastHit: lastHit || null, recentLog: logs
      });
    } catch (e) {}
  }

  function settleBossCycle_(gSS, cycle, maxHp, poolNow, dmgAll, nmAll, lastHitSid, lastHitName, expired14d, nowMs) {
    var splitPct = expired14d ? 0.45 : 0.75;
    var sumDmg = 0, ids = Object.keys(dmgAll).filter(function (k) { return (dmgAll[k] || 0) > 0; });
    ids.forEach(function (k) { sumDmg += dmgAll[k]; });
    ids.sort(function (a, b) { return dmgAll[b] - dmgAll[a]; });
    var splitPool = ids.length ? Math.round(poolNow * splitPct) : 0;
    var seedKeep = Math.max(0, poolNow - splitPool);
    var mvpId = ids[0] || '', myReward = 0, topLines = [], stuSh = gSS.getSheetByName('Students');

    ids.forEach(function (cid) {
      var pct = Math.round((dmgAll[cid] * 1000) / Math.max(1, sumDmg)) / 10;
      var share = Math.max(100, Math.round(splitPool * (dmgAll[cid] / Math.max(1, sumDmg))));
      var tag = expired14d ? 'Hết hạn 14N Boss #' : 'Nổ Boss Tụ Bảo Bồn #';
      var rC = Ledger.commitInternal_(gSS, { txId: 'BOSSWIN_C' + cycle + '_' + cid, studentId: cid, category: 'LOTTERY', description: tag + cycle + ' (' + pct + '% công lao)', deltaGold: share });
      if (cid === lastHitSid) myReward = share;
      var chestAdd = expired14d ? 0 : ((cid === lastHitSid ? 2 : 0) + (cid === mvpId ? 2 : 0));
      if (chestAdd > 0 && stuSh) {
        var fC = Ledger.findStudentRow_(stuSh, cid);
        if (fC) {
          var invC = CoreHub.safeJsonParse(CoreHub.safeReadVault(fC.data[COL_MAP.STUDENTS.INV_JSON]), {});
          invC._cQuest = (parseInt(invC._cQuest, 10) || 0) + chestAdd;
          CoreHub.safeWriteVault(stuSh, fC.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(invC), cid + '_INV');
        }
      }
      BossTetPvpS16.pushAlert_(gSS, cid, expired14d ? '⏳ CHU KỲ BOSS 14 NGÀY KHÉP LẠI!' : '💥 BOSS TỤ BẢO BỒN ĐÃ NỔ TUNG!', 'Bạn nhận +' + share.toLocaleString('vi-VN') + 'V (' + pct + '% công lao)' + (chestAdd ? (' + ' + chestAdd + ' 🟡 Rương Nhiệm Vụ!') : '!'), 'WIN');
      if (topLines.length < 3) topLines.push((nmAll[cid] || cid) + ' (+' + share.toLocaleString('vi-VN') + 'V)');
    });

    writeCfg_(gSS, 'TREASURY_POOL', seedKeep);
    writeCfg_(gSS, 'BOSS_WORLD_CYCLE', cycle + 1);
    writeCfg_(gSS, 'BOSS_WORLD_HP', maxHp);
    writeCfg_(gSS, 'BOSS_CYCLE_START_MS', nowMs);
    var reasonL = expired14d
      ? ('⏳ Hết hạn 14N Boss #' + cycle + ': rơi 45% (' + splitPool.toLocaleString('vi-VN') + 'V), giữ 55% (' + seedKeep.toLocaleString('vi-VN') + 'V) mồi Boss #' + (cycle + 1))
      : ('💥 BOSS #' + cycle + ' NỔ TUNG! Chia 75% (' + splitPool.toLocaleString('vi-VN') + 'V) cho ' + ids.length + ' HS, giữ 25% (' + seedKeep.toLocaleString('vi-VN') + 'V) mồi Boss #' + (cycle + 1));
    PvPS16.appendEvent(gSS, 'TREASURY_LOG', 'SYS', 'POOL', 'CONG_KHAI', 'DONE', nowMs + 30 * 86400000, { actor: expired14d ? 'Triều Đình' : (lastHitName || 'Hệ thống'), delta: -splitPool, balAfter: seedKeep, reason: reasonL });
    if (ids.length) {
      PvPS16.appendEvent(gSS, 'HOT_NEWS', lastHitSid || 'SYS', 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 72 * 3600000, { tag: expired14d ? '⏳ BOSS 14N' : '💥 BOSS NỔ!', msg: (expired14d ? ('Chu kỳ 14 ngày Boss #' + cycle + ' kết thúc! Chia 45% Hũ: ') : (lastHitName + ' KẾT LIỄU Boss #' + cycle + '! Chia 75% Hũ: ')) + topLines.join(', ') + '!' });
    }
    return { splitPool: splitPool, seedKeep: seedKeep, myReward: myReward, participantCount: ids.length, nextCycle: cycle + 1 };
  }

  function getWorldBossState(gSS, rules, events, sid) {
    var maxHp = Math.max(5000, parseInt((rules && rules.BOSS_WORLD_MAX_HP) || 20000, 10));
    var userCapHp = Math.max(1000, parseInt((rules && rules.BOSS_USER_CAP_HP) || 4000, 10));
    var cycleDays = Math.max(7, parseInt((rules && rules.BOSS_CYCLE_DAYS) || 14, 10));
    var cycle = Math.max(1, Math.round(readCfg_(gSS, 'BOSS_WORLD_CYCLE', 1)));
    var hp = Math.max(0, Math.min(maxHp, Math.round(readCfg_(gSS, 'BOSS_WORLD_HP', maxHp))));
    var nowMs = Date.now(), startMs = Math.round(readCfg_(gSS, 'BOSS_CYCLE_START_MS', 0));
    if (!startMs) { startMs = nowMs; writeCfg_(gSS, 'BOSS_CYCLE_START_MS', startMs); }
    var endMs = startMs + cycleDays * 86400000;
    var agg = collectCycleDmg_(events, cycle);
    var list = Object.keys(agg.dmgMap).map(function (id) {
      return { id: id, name: agg.nameMap[id] || id, dmg: agg.dmgMap[id], pct: agg.totalDmg > 0 ? Math.round((agg.dmgMap[id] * 1000) / agg.totalDmg) / 10 : 0 };
    }).sort(function (a, b) { return b.dmg - a.dmg; });
    var myDmg = sid ? (agg.dmgMap[sid] || 0) : 0;
    return {
      cycle: cycle, hp: hp, maxHp: maxHp, hpPct: Math.round((hp * 100) / maxHp),
      userCapHp: userCapHp, cycleDays: cycleDays, cycleStartMs: startMs, cycleEndMs: endMs,
      expired: nowMs >= endMs, totalDmg: agg.totalDmg, myDmg: myDmg,
      myPct: agg.totalDmg > 0 ? Math.round((myDmg * 1000) / agg.totalDmg) / 10 : 0,
      topContributors: list.slice(0, 5), contributorCount: list.length
    };
  }

  function processWorldBossRaid(gSS, sid, me, rules, events, evR, okCnt, totalW, aborted, nowMs) {
    var wb = getWorldBossState(gSS, rules, events, sid);
    // Neu chu ky 14 ngay da het han truoc khi HS nop -> tu dong chot chu ky cu (45/55) truoc khi tinh don!
    if (wb.expired && wb.hp > 0) {
      var aggExp = collectCycleDmg_(events, wb.cycle), poolExp = Math.max(0, Math.round(readCfg_(gSS, 'TREASURY_POOL', 15000)));
      settleBossCycle_(gSS, wb.cycle, wb.maxHp, poolExp, aggExp.dmgMap, aggExp.nameMap, '', '', true, nowMs);
      events = PvPS16.readEvents(gSS);
      wb = getWorldBossState(gSS, rules, events, sid);
    }
    var raidCycle = parseInt(evR.payload.cycle, 10) || wb.cycle, openingStrike = (wb.cycle > raidCycle);
    var feeR = parseInt(evR.payload.fee, 10) || 6000, isVipR = evR.payload.tier === 'VIP';
    var rawDmg = aborted ? 0 : (isVipR ? (VIP_DMG[Math.min(5, Math.max(0, okCnt))] || 0) : (STD_DMG[Math.min(3, Math.max(0, okCnt))] || 0));
    if (openingStrike && rawDmg > 0) rawDmg = Math.round(rawDmg * 1.15);
    var remCap = Math.max(0, wb.userCapHp - wb.myDmg);
    var dmg = Math.min(rawDmg, remCap);

    // 0 SAT THUONG -> AN DANH TUYET DOI (HIEN CHUONG DIEU 9: 0 neu ten cong khai!)
    if (dmg <= 0) {
      var poolF = BossTetPvpS16.addTreasury(gSS, feeR, 'Một sĩ tử ẩn danh', 'Vé Đột Kích Boss #' + wb.cycle + ' (0 sát thương — ẩn danh)');
      PvPS16.updateEvent(gSS, evR.rowNum, 'CAUGHT', 'AN_DANH', Object.assign(evR.payload, { okCnt: okCnt, dmg: 0, cycleApplied: wb.cycle }));
      pushBossLivePulse_(gSS, wb, poolF, { actor: 'Một sĩ tử ẩn danh', dmg: 0, openingStrike: false, exploded: false, ts: nowMs }, events);
      return { status: 'ok', won: false, caught: true, dmg: 0, okCnt: okCnt, total: totalW, balance: me.gold, poolAfter: poolF, hpAfter: wb.hp, maxHp: wb.maxHp, cycle: wb.cycle, raidId: evR.id, message: '🕊️ Rất tiếc, lượt này đạt 0 sát thương (' + (aborted ? 'hết giờ/rời tab' : (okCnt + '/' + totalW + ' từ')) + '). Tên của bạn được BẢO MẬT ẨN DANH 100%, tiền vé +' + feeR.toLocaleString('vi-VN') + 'V góp vào Tụ Bảo Bồn!' };
    }

    var poolAfterFee = BossTetPvpS16.addTreasury(gSS, feeR, me.name, 'Vé Đột Kích Boss #' + wb.cycle + (openingStrike ? ' (⚡ Khai Màn +15%)' : ''));
    var newHp = Math.max(0, wb.hp - dmg);
    writeCfg_(gSS, 'BOSS_WORLD_HP', newHp);
    PvPS16.appendEvent(gSS, 'BOSS_DMG', sid, 'POOL', 'CONG_KHAI', 'DONE', nowMs + 30 * 86400000, { cycle: wb.cycle, dmg: dmg, name: me.name, openingStrike: openingStrike });
    var openTag = openingStrike ? ' ⚡ ĐÒN KHAI MÀN +15%!' : '';

    if (newHp > 0) {
      var totNow = wb.totalDmg + dmg, myNow = wb.myDmg + dmg, pctNow = Math.round((myNow * 1000) / Math.max(1, totNow)) / 10;
      PvPS16.updateEvent(gSS, evR.rowNum, 'HIT', null, Object.assign(evR.payload, { okCnt: okCnt, dmg: dmg, openingStrike: openingStrike, cycleApplied: wb.cycle }));
      PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, { tag: openingStrike ? '⚡ KHAI MÀN BOSS' : '⚔️ ĐỘT KÍCH BOSS', msg: me.name + ' chém Boss #' + wb.cycle + ' -' + dmg.toLocaleString('vi-VN') + ' HP' + openTag + ' (Còn ' + newHp.toLocaleString('vi-VN') + '/' + wb.maxHp.toLocaleString('vi-VN') + ' HP)' });
      var evsUpd = PvPS16.readEvents(gSS), wbUpd = getWorldBossState(gSS, rules, evsUpd, sid);
      pushBossLivePulse_(gSS, wbUpd, poolAfterFee, { actor: me.name, dmg: dmg, openingStrike: openingStrike, exploded: false, ts: nowMs }, evsUpd);
      return { status: 'ok', won: false, hitBoss: true, openingStrike: openingStrike, cycle: wb.cycle, dmg: dmg, okCnt: okCnt, total: totalW, myPct: pctNow, balance: me.gold, poolAfter: poolAfterFee, hpAfter: newHp, maxHp: wb.maxHp, message: '⚔️ CHÉM TRÚNG BOSS #' + wb.cycle + ' -' + dmg.toLocaleString('vi-VN') + ' HP' + openTag + ' (Đúng ' + okCnt + '/' + totalW + ' từ)!\n• Công lao của bạn: ' + myNow.toLocaleString('vi-VN') + '/' + wb.userCapHp.toLocaleString('vi-VN') + ' HP (' + pctNow + '% Quỹ)!\n• Máu Boss còn lại: ' + newHp.toLocaleString('vi-VN') + '/' + wb.maxHp.toLocaleString('vi-VN') + ' HP.' };
    }

    // BOSS NO TUNG (0 HP) -> CHIA 75% HU, GIU 25% + 2 RUONG MVP & LAST-HIT!
    var aggAll = collectCycleDmg_(events, wb.cycle);
    aggAll.dmgMap[sid] = (aggAll.dmgMap[sid] || 0) + dmg; aggAll.nameMap[sid] = me.name;
    var settled = settleBossCycle_(gSS, wb.cycle, wb.maxHp, poolAfterFee, aggAll.dmgMap, aggAll.nameMap, sid, me.name, false, nowMs);
    PvPS16.updateEvent(gSS, evR.rowNum, 'WON', null, Object.assign(evR.payload, { okCnt: okCnt, dmg: dmg, loot: settled.myReward, winnerName: me.name, cycleApplied: wb.cycle }));
    var stuSh = gSS.getSheetByName('Students'), fMeNow = Ledger.findStudentRow_(stuSh, sid);
    var balEnd = fMeNow ? Math.round(parseFloat(fMeNow.data[COL_MAP.STUDENTS.GOLD]) || me.gold) : (me.gold + settled.myReward);
    var evsEnd = PvPS16.readEvents(gSS), wbEnd = getWorldBossState(gSS, rules, evsEnd, sid);
    pushBossLivePulse_(gSS, wbEnd, settled.seedKeep, { actor: me.name, dmg: dmg, openingStrike: openingStrike, exploded: true, killedCycle: wb.cycle, splitPool: settled.splitPool, ts: nowMs }, evsEnd);
    return { status: 'ok', won: true, bossExploded: true, openingStrike: openingStrike, cycle: settled.nextCycle, dmg: dmg, loot: settled.myReward, balance: balEnd, goldDelta: settled.myReward, poolAfter: settled.seedKeep, hpAfter: wb.maxHp, maxHp: wb.maxHp, message: '💥 ĐÒN KẾT LIỄU! BOSS TỤ BẢO BỒN #' + wb.cycle + ' ĐÃ NỔ TUNG!\n• Bạn nhận +' + settled.myReward.toLocaleString('vi-VN') + 'V + 2 🟡 Rương Nhiệm Vụ (Last-Hit)!\n• Chia 75% Hũ (' + settled.splitPool.toLocaleString('vi-VN') + 'V) cho ' + settled.participantCount + ' bạn · Giữ 25% (' + settled.seedKeep.toLocaleString('vi-VN') + 'V) mồi Boss #' + settled.nextCycle + '!' };
  }

  // 3. NHAT KY SU KIEN TIENG VIET TRUC QUAN
  function getNameMapQuick_(gSS) {
    var sh = gSS.getSheetByName('Students'), map = { SYS: '🏛️ Hệ Thống', ALL: '🌍 Cả Khối', POOL: '🏺 Tụ Bảo Bồn', T11: '👑 Thầy Tiến (Admin)' };
    if (!sh || sh.getLastRow() < 2) return map;
    var vs = sh.getRange(2, 1, Math.min(sh.getLastRow() - 1, 250), 2).getValues();
    for (var i = 0; i < vs.length; i++) { var id = String(vs[i][0] || '').trim().toUpperCase(), nm = String(vs[i][1] || '').trim(); if (id) map[id] = nm ? (id + ' — ' + nm) : id; }
    return map;
  }
  function ensureHumanLogSheet_(gSS) {
    var sh = gSS.getSheetByName('Nhat_Ky_Su_Kien'); if (sh) return sh;
    sh = gSS.insertSheet('Nhat_Ky_Su_Kien');
    sh.getRange(1, 1, 1, 8).setValues([['Thời Gian', 'Loại Sự Kiện', 'Người Thực Hiện', 'Người Nhận / Tác Động', 'Chế Độ', 'Diễn Giải Chi Tiết', 'Trạng Thái', 'Hiệu Lực Đến']])
      .setFontFamily('Segoe UI').setFontSize(10).setFontWeight('bold').setBackground('#1e3a8a').setFontColor('#fef08a').setHorizontalAlignment('center');
    sh.setRowHeight(1, 32); sh.setFrozenRows(1);
    return sh;
  }
  function appendHumanEventLog(gSS, type, sender, target, anon, state, expVal, payloadObj) {
    try {
      var tp = String(type || '').toUpperCase();
      if (!tp || tp.indexOf('AUDIT_') === 0 || tp === 'HOT_NEWS') return;
      var sh = ensureHumanLogSheet_(gSS), nmMap = getNameMapQuick_(gSS), p = payloadObj || {};
      var sLbl = nmMap[String(sender || '').toUpperCase()] || sender || 'Hệ thống', tLbl = nmMap[String(target || '').toUpperCase()] || target || '—';
      var desc = p.msg || p.victimMsg || p.reason || p.reply || (tp === 'BOSS_DMG' ? ('Chém Boss #' + (p.cycle || 1) + ' -' + (p.dmg || 0) + ' HP') : JSON.stringify(p).slice(0, 140));
      var rIdx = sh.getLastRow() + 1;
      sh.getRange(rIdx, 1, 1, 8).setValues([[CoreHub.nowVN(), tp, sLbl, tLbl, String(anon || 'CONG_KHAI'), desc, String(state || ''), expVal || '—']]);
      sh.getRange(rIdx, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    } catch (eLog) {}
  }

  return {
    BAG_STEPS: BAG_STEPS, getChestBagInfo: getChestBagInfo, buyChestBagExpand: buyChestBagExpand,
    getWorldBossState: getWorldBossState, processWorldBossRaid: processWorldBossRaid,
    pushBossLivePulse_: pushBossLivePulse_, appendHumanEventLog: appendHumanEventLog
  };
})();
