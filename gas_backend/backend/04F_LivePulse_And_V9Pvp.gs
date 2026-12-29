// =========================================================================
// FILE: 04F_LivePulse_And_V9Pvp.gs | S16 V9.0
// MO TA: 1. Che do Khoi 6 Hoa Binh (PVP_ATTACK_ON=0).
//        2. Luat Pha Gioi (tu huy bat tu khi chu dong di danh) & Kim Than Hoc Ba 24h.
//        3. 3 Tang Bom Xac Suat (+0 / +2k / +4k, giam VIP) & Bay Phan Don truoc Khien.
//        4. Mat Bao Giang Ho (Top 3 dai gia >=100kV dang 0 Giap).
//        5. Cache livePulse RAM (S16_LIVE_<grade>) cho dong bo 0.2s khong ScriptLock.
// =========================================================================

var V9PvpS16 = (function () {
  function isPvpAttackEnabled(gSS, grade) {
    var g = CoreHub.normalizeGrade(grade);
    var cfg = gSS ? SchemaManager.readGradeConfig(gSS) : {};
    if (cfg.PVP_ATTACK_ON !== undefined && cfg.PVP_ATTACK_ON !== '') {
      return Number(cfg.PVP_ATTACK_ON) !== 0 && String(cfg.PVP_ATTACK_ON).toUpperCase() !== 'FALSE';
    }
    return g !== '6';
  }

  // Kim Than Hoc Ba 24h (0V): dat >= 9.5d o 1 bai Thi L1 that trong 24h gan nhat & chua Pha Gioi
  function getHocusProtectUntil(gSS, events, sid, rules, nowMs) {
    var now = nowMs || Date.now(), cut24 = now - 24 * 3600000;
    var minSc = parseFloat((rules && rules.PVP_HOCUS_PROTECT_SCORE) || 9.5);
    var logSh = gSS.getSheetByName('Logs'), L = COL_MAP.LOGS;
    if (!logSh || logSh.getLastRow() < 2) return 0;
    var vals = logSh.getDataRange().getValues(), bestMs = 0;
    for (var i = vals.length - 1; i > 0; i--) {
      var r = vals[i], tMs = CoreHub.parseDateMs(r[L.TIME]);
      if (tMs && tMs < cut24) break;
      if (String(r[L.SID] || '').trim().toUpperCase() !== sid || String(r[L.ACT_TYPE] || '') !== 'TEST_L1') continue;
      var ax = (r[L.AN_XA] === true || String(r[L.AN_XA]).toUpperCase() === 'TRUE');
      if ((ax || CoreHub.secCode(r[L.SEC_STATUS]) === 'OK') && (parseFloat(r[L.SCORE]) || 0) >= minSc) { bestMs = tMs || now; break; }
    }
    if (!bestMs) return 0;
    var broken = (events || []).some(function (e) { return e.type === 'HOCUS_BROKEN' && e.target === sid && e.timeMs >= bestMs; });
    return broken ? 0 : (bestMs + 24 * 3600000);
  }

  // Luat Pha Gioi: Dang co Hoc Ba 24h / Kim Than 12h / An Than 72h ma di danh -> tu huy lop bat tu
  function stripAttackerImmortality(gSS, events, sid, rules, nowMs) {
    var now = nowMs || Date.now(), stripped = [];
    (events || []).forEach(function (e) {
      if (e.target === sid && e.state === 'ACTIVE' && (!e.expMs || e.expMs > now)) {
        if (e.type === 'HARD_PROTECT') { PvPS16.updateEvent(gSS, e.rowNum, 'BROKEN_PHAGIOI', null, e.payload); stripped.push('Kim Thân 12h'); }
        else if (e.type === 'SP_THO1') { PvPS16.updateEvent(gSS, e.rowNum, 'BROKEN_PHAGIOI', null, e.payload); stripped.push('Ẩn Thân 72h'); }
        else if (e.type === 'SHIELD_AUTO') { PvPS16.updateEvent(gSS, e.rowNum, 'BROKEN_PHAGIOI', null, e.payload); stripped.push('Miễn Chiến'); }
      }
    });
    if (getHocusProtectUntil(gSS, events, sid, rules, now) > now) {
      PvPS16.appendEvent(gSS, 'HOCUS_BROKEN', sid, sid, 'CONG_KHAI', 'DONE', now + 24 * 3600000, { reason: 'Phá Giới chủ động tấn công' });
      stripped.push('Kim Thân Học Bá 24h');
    }
    return { stripped: stripped.length > 0, labels: stripped, note: stripped.length ? (' ⚖️ Luật Phá Giới: Đã tự hủy [' + stripped.join(', ') + '] của bạn!') : '' };
  }

  // 3 Tang Bom Xac Suat (ap dung giam VIP cho ca tien bom!)
  function resolveAttackBoost(rawTier, hasShield, rules, inv) {
    var r = rules || {}, tier = hasShield ? Math.max(1, Math.min(3, parseInt(rawTier, 10) || 1)) : 1;
    var addBase = tier === 3 ? (parseInt(r.SP_BOOST3_COST, 10) || 4000) : (tier === 2 ? (parseInt(r.SP_BOOST2_COST, 10) || 2000) : 0);
    var pr = (addBase > 0 && typeof EconomyS16 !== 'undefined' && EconomyS16.calcShopPrice)
      ? EconomyS16.calcShopPrice(addBase, r, inv, { allowVip: true, allowFlash: false })
      : { finalPrice: addBase, discPct: 0 };
    return {
      tier: tier, addBase: addBase, addFinal: pr.finalPrice, discPct: pr.discPct || 0,
      bonusPierce: tier === 3 ? 65 : (tier === 2 ? 35 : 0), erodeHp: tier,
      maxDrain: tier === 3 ? (parseInt(r.SP_BOOST3_MAX, 10) || 10000) : (tier === 2 ? (parseInt(r.SP_BOOST2_MAX, 10) || 8000) : (parseInt(r.SP_KIM1_MAX, 10) || 6000)),
      label: tier === 3 ? '💥 Kích Nổ Xuyên (Tầng 3)' : (tier === 2 ? '🔥 Bơm Phá Giáp (Tầng 2)' : '🗡️ Phóng Thường (Tầng 1)')
    };
  }

  // Bay Phan Don Bi Mat (no TRUOC Khien — huy ca Tang 3 — 15% thue -> Tu Bao Bon!)
  function consumeReflectTrap(gSS, tid, def, rules) {
    var r = rules || {}, taxPct = parseFloat(r.PVP_TAX_BURN_PCT); if (isNaN(taxPct)) taxPct = 15;
    if (def && def.reflect7d) {
      var pl = def.reflect7d.payload || {}, isSuper = !!pl.superBonus;
      var curCh = pl.charges !== undefined ? (parseInt(pl.charges, 10) || 0) : 4;
      if (curCh > 0) {
        var nextCh = curCh - 1; pl.charges = nextCh;
        PvPS16.updateEvent(gSS, def.reflect7d.rowNum, nextCh <= 0 ? 'USED_UP' : 'ACTIVE', null, pl);
        var pen = isSuper ? (parseInt(pl.superBonus, 10) || 4400) : (parseInt(r.SP_KIM2_REFLECT, 10) || 4000);
        var tax = Math.round(pen * taxPct / 100);
        return { triggered: true, isSuper: isSuper, penalty: pen, netDefender: pen - tax, taxToPool: tax, remainCharges: nextCh };
      }
    }
    if (Number(r.SP_KIM2_ON) !== 0 && StudyS16.modifyInvInLock(gSS, tid, 'SP_KIM2', -1).ok) {
      var pen1 = parseInt(r.SP_KIM2_REFLECT, 10) || 4000, tax1 = Math.round(pen1 * taxPct / 100);
      return { triggered: true, isSuper: false, penalty: pen1, netDefender: pen1 - tax1, taxToPool: tax1, remainCharges: 0 };
    }
    return { triggered: false };
  }

  // Dong co thuc thi don Bua Kim - Rut Vang (1 Bua Cong + 3 Tang Bom)
  function executeGoldDrainAttack(gSS, grade, sid, me, targetId, tg, spell, params, events, rules, nowMs, onReflectCb) {
    if (!isPvpAttackEnabled(gSS, grade)) return { status: 'error', message: '🕊️ Khối 6 đang bật Chế Độ Hòa Bình — không hỗ trợ tấn công PvP!' };
    if (!Number(rules.SP_KIM1_ON)) return { status: 'error', message: 'Bùa Rút Vàng đang tạm tắt!' };
    var isSbT = (CoreHub.normalizeGrade(grade) === 'SANDBOX' && (sid === 'T1' || sid === 'T2')), fromBalo = !!params.fromBalo;
    if (!isSbT && PvPS16.hasOverdueDeadline(gSS, sid, rules)) return { status: 'error', message: 'Bạn đang nợ bài quá hạn Deadline! Hoàn thành bài trước khi dùng Bùa PvP.' };
    var minAtk = parseInt(rules.PVP_MIN_ATTACKER_GOLD, 10) || 10000;
    if (!isSbT && me.gold < minAtk) return { status: 'error', message: 'Ví cần tối thiểu ' + minAtk.toLocaleString('vi-VN') + 'V mới được phóng Bùa Rút Vàng!' };
    var lockH = parseInt(rules.PVP_PAIR_LOCK_HOURS, 10) || 24;
    if (!isSbT && PvPS16.hasPairLock(events, sid, targetId, lockH, nowMs, 'PVP')) return { status: 'error', message: 'Luật Khóa Cặp: Hai bạn đã giao chiến PvP trong ' + lockH + 'h qua!' };
    var todayVN = CoreHub.todayVN(), cToday = events.filter(function (e) { return e.sender === sid && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK') && e.timeMs && Utilities.formatDate(new Date(e.timeMs), S16_META.tz, 'yyyy-MM-dd') === todayVN; }).length;
    if (!isSbT && cToday >= (parseInt(rules.PVP_MAX_CAST_DAY, 10) || 5)) return { status: 'error', message: 'Hôm nay bạn đã đạt trần ' + (parseInt(rules.PVP_MAX_CAST_DAY, 10) || 5) + ' lượt tấn công PvP!' };
    if (PvPS16.getActiveShieldUntil(events, targetId, nowMs) > nowMs) return { status: 'error', message: tg.name + ' đang bật Bùa Ẩn Thân 72h!' };
    var minProt = parseInt(rules.PVP_PROTECT_MIN_GOLD, 10) || 30000;
    if (tg.gold < minProt) return { status: 'error', message: tg.name + ' đang ở Ví Bảo Hộ (< ' + minProt.toLocaleString('vi-VN') + 'V) — Triều Đình bảo vệ tuyệt đối!' };
    var defT = (typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getDefenseInfo(events, targetId, nowMs) : { peace: null, reflect7d: null, hardUntil: 0, hitsToday: 0 };
    if (defT.hardUntil > nowMs) return { status: 'error', message: tg.name + ' đang có ✨ KIM THÂN HỘ PHÁP 12h (đã chịu đủ 2/2 đòn hôm nay)!' };

    var reqTier = spell === 'SP_BREAK' ? Math.max(2, parseInt(params.boostTier, 10) || 2) : (parseInt(params.boostTier, 10) || 1);
    var boost = resolveAttackBoost(reqTier, !!defT.peace, rules, me.inv);
    var baseCost = parseInt(rules.SP_KIM1_COST, 10) || 2000;
    var prBase = (typeof EconomyS16 !== 'undefined') ? EconomyS16.calcShopPrice(baseCost, rules, me.inv, { allowVip: true, allowFlash: true, itemId: 'SP_KIM1' }) : { finalPrice: baseCost, discPct: 0 };
    var needGold = (fromBalo ? 0 : prBase.finalPrice) + boost.addFinal;
    if (me.gold < needGold) return { status: 'error', message: 'Không đủ ' + needGold.toLocaleString('vi-VN') + ' Vàng (gồm phí ' + boost.label + ')!' };
    var baloKey = (spell === 'SP_BREAK' && fromBalo && (parseInt(me.inv.SP_BREAK, 10) || 0) > 0) ? 'SP_BREAK' : 'SP_KIM1';
    var rCast = BaloShopS16.consumeOrCharge(gSS, sid, me, baloKey, prBase.finalPrice, 'KIM1_' + sid + '_' + nowMs, 'Bùa Kim - Rút Vàng', fromBalo);
    if (!rCast.ok) return { status: 'error', message: rCast.message };
    var spentDelta = rCast.delta || 0, balAfter = rCast.balance;
    if (boost.addFinal > 0) {
      var rBoost = Ledger.commitInternal_(gSS, { txId: 'BST' + boost.tier + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: boost.label + (boost.discPct ? (' (-' + boost.discPct + '%)') : ''), deltaGold: -boost.addFinal });
      spentDelta += rBoost.delta; balAfter = rBoost.balance;
    }
    var pg = stripAttackerImmortality(gSS, events, sid, rules, nowMs);

    // 1) BAY PHAN DON BI MAT (no TRUOC Khien — huy ca Tang 3!)
    var trap = consumeReflectTrap(gSS, targetId, defT, rules);
    if (trap.triggered) {
      var rRA = Ledger.commitInternal_(gSS, { txId: 'REFA_' + sid + '_' + nowMs, studentId: sid, category: 'PVP_OUT', description: 'Dẫm bẫy Bùa Kim - Phản Đòn của ' + tg.name, deltaGold: -trap.penalty });
      Ledger.commitInternal_(gSS, { txId: 'REFB_' + targetId + '_' + nowMs, studentId: targetId, category: 'PVP_IN', description: 'Phản Đòn chặn ' + me.name + ' (thuế 15% = ' + trap.taxToPool + 'V vào Tụ Bảo Bồn)', deltaGold: trap.netDefender });
      if (trap.taxToPool > 0 && typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.addTreasury(gSS, trap.taxToPool, tg.name, '100% thuế 15% Phản Đòn');
      var cbP = (onReflectCb && defT.peace && trap.isSuper) ? onReflectCb(defT.peace) : '';
      PvPS16.appendEvent(gSS, 'SP_KIM1', sid, targetId, 'DA_LO_MAT', 'REFLECTED', nowMs + 72 * 3600000, { victimMsg: '⚡ Phản Đòn bẻ gãy [' + boost.label + '] của ' + me.name + ' & thu +' + trap.netDefender.toLocaleString('vi-VN') + 'V (thuế ' + trap.taxToPool + 'V vào Hũ)!' + cbP });
      if (typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.pushAlert_(gSS, targetId, '⚡ PHẢN ĐÒN THÀNH CÔNG!', 'Bạn chặn đòn của ' + me.name + ' & thu +' + trap.netDefender.toLocaleString('vi-VN') + 'V!' + cbP, 'WIN');
      return { status: 'ok', reflected: true, balance: rRA.balance, goldDelta: spentDelta - trap.penalty, inventory: rCast.inventory, message: '⚡ ' + tg.name + ' gài sẵn BÙA PHẢN ĐÒN! Hủy toàn bộ đòn, lật mặt ngay & phạt -' + trap.penalty.toLocaleString('vi-VN') + 'V!' + pg.note };
    }
    // 2) KIM THAN HOC BA 24H
    if (getHocusProtectUntil(gSS, events, targetId, rules, nowMs) > nowMs) {
      PvPS16.appendEvent(gSS, 'SP_KIM1', sid, targetId, 'AN_DANH', 'BLOCKED_HOCUS', nowMs + 72 * 3600000, { victimMsg: '🎓 Kim Thân Học Bá 24h (>=9.5đ L1) đã đánh bật đòn Rút Vàng của Kẻ Giấu Mặt!' });
      return { status: 'ok', blocked: true, balance: balAfter, goldDelta: spentDelta, inventory: rCast.inventory, message: '🎓 THẤT BẠI! ' + tg.name + ' có Kim Thân Học Bá 24h (>= 9.5đ L1) miễn nhiễm 100% PvP!' + pg.note };
    }
    // 3) KHIEN BINH AN + 3 TANG BOM
    var shieldNote = '';
    if (defT.peace) {
      var nHp = Math.max(0, (parseInt(defT.peace.payload.hp, 10) || 1) - boost.erodeHp);
      var blkP = parseInt(defT.peace.payload.blockPct, 10) || 70;
      var pierceChance = Math.min(95, Math.max(5, (100 - blkP) + boost.bonusPierce));
      defT.peace.payload.hp = nHp;
      PvPS16.updateEvent(gSS, defT.peace.rowNum, nHp <= 0 ? 'BROKEN' : 'ACTIVE', null, defT.peace.payload);
      var rollP = (isSbT && params.demoRoll === 'PIERCE') ? 0 : ((isSbT && params.demoRoll === 'BLOCK') ? 999 : (Math.random() * 100));
      shieldNote = nHp <= 0 ? (' 💥 Khiên ' + tg.name + ' đã VỠ VỤN!') : (' Bào -' + boost.erodeHp + ' Giáp (còn ' + nHp + ').');
      if (rollP >= pierceChance) {
        PvPS16.appendEvent(gSS, 'SP_KIM1', sid, targetId, 'AN_DANH', 'BLOCKED', nowMs + 72 * 3600000, { drained: 0, tier: boost.tier, victimMsg: '🛡️ Khiên chặn thành công [' + boost.label + '] của Kẻ Giấu Mặt (0 mất Vàng, bào -' + boost.erodeHp + ' Giáp, còn ' + nHp + ')!' });
        if (typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.pushAlert_(gSS, targetId, nHp <= 0 ? '💥 KHIÊN BÌNH AN VỠ VỤN!' : '🛡️ KHIÊN ĐỠ ĐÒN!', 'Chặn đòn Rút Vàng (0 mất Vàng, còn ' + nHp + ' Giáp)!', 'SOS');
        return { status: 'ok', blocked: true, boostTier: boost.tier, pierceChance: pierceChance, balance: balAfter, goldDelta: spentDelta, inventory: rCast.inventory, message: '🛡️ Khiên của ' + tg.name + ' ĐÃ CHẶN ĐÒN (tỉ lệ xuyên ' + pierceChance + '%)!' + shieldNote + pg.note };
      }
    }
    // 4) RUT VANG + 100% THUE 15% VAO TU BAO BON
    var rawD = Math.round(tg.gold * (parseFloat(rules.SP_KIM1_PCT) || 6) / 100);
    var drain = Math.max(parseInt(rules.SP_KIM1_MIN, 10) || 2500, Math.min(boost.maxDrain, rawD));
    var taxPct = parseFloat(rules.PVP_TAX_BURN_PCT); if (isNaN(taxPct)) taxPct = 15;
    var taxPool = Math.round(drain * taxPct / 100), netGain = drain - taxPool;
    Ledger.commitInternal_(gSS, { txId: 'K1T_' + targetId + '_' + nowMs, studentId: targetId, category: 'PVP_OUT', description: 'Bị Kẻ Giấu Mặt dùng Bùa Kim - Rút Vàng (' + boost.label + ')', deltaGold: -drain });
    var rGain = Ledger.commitInternal_(gSS, { txId: 'K1S_' + sid + '_' + nowMs, studentId: sid, category: 'PVP_IN', description: 'Rút Vàng trúng đích (thuế ' + taxPct + '% = ' + taxPool + 'V vào Tụ Bảo Bồn)', deltaGold: netGain });
    if (taxPool > 0 && typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.addTreasury(gSS, taxPool, 'Thuế PvP', '100% thuế 15% PvP Rút Vàng');
    PvPS16.appendEvent(gSS, 'SP_KIM1', sid, targetId, 'AN_DANH', 'DONE', nowMs + 72 * 3600000, { drained: drain, taxPool: taxPool, tier: boost.tier, victimMsg: '🗡️ Kẻ Giấu Mặt tung [' + boost.label + '] rút ' + drain.toLocaleString('vi-VN') + 'V (' + taxPool.toLocaleString('vi-VN') + 'V thuế vào Tụ Bảo Bồn)!' });
    if (typeof BossTetPvpS16 !== 'undefined') {
      BossTetPvpS16.pushAlert_(gSS, targetId, '🚨 BỊ RÚT VÀNG ẨN DANH!', 'Kẻ Giấu Mặt vừa rút ' + drain.toLocaleString('vi-VN') + 'V! Dùng 🪞 Bùa Thủy - Soi Mặt để vạch trần!', 'SOS');
      if (defT.hitsToday + 1 >= (parseInt(rules.PVP_MAX_HITS_PROTECT, 10) || 2)) PvPS16.appendEvent(gSS, 'HARD_PROTECT', 'SYS', targetId, 'CONG_KHAI', 'ACTIVE', BossTetPvpS16.calcHardProtectExp_(rules, nowMs), {});
    }
    return { status: 'ok', boostTier: boost.tier, balance: rGain.balance, goldDelta: netGain + spentDelta, inventory: rCast.inventory, drained: drain, gained: netGain, taxToPool: taxPool, message: '🗡️ RÚT VÀNG THÀNH CÔNG (' + boost.label + ')! Đối thủ -' + drain.toLocaleString('vi-VN') + 'V · Bạn +' + netGain.toLocaleString('vi-VN') + 'V · 🏺 Hũ +' + taxPool.toLocaleString('vi-VN') + 'V!' + shieldNote + pg.note };
  }

  // Mat Bao Giang Ho (Khoi 7-9): Top 3 dai gia >= 100.000V dang 0 Giap & 0 Bat Tu
  function buildMatBaoList(gSS, stuMap, events, sid, rules, nowMs, pvpAttackOn) {
    if (!pvpAttackOn) return [];
    var now = nowMs || Date.now(), shielded = {};
    (events || []).forEach(function (e) {
      if (e.state === 'ACTIVE' && (!e.expMs || e.expMs > now)) {
        if ((e.type === 'PEACE_SHIELD' && (parseInt(e.payload.hp, 10) || 0) > 0) || e.type === 'HARD_PROTECT' || e.type === 'SP_THO1' || e.type === 'SHIELD_AUTO') shielded[e.target] = true;
      }
    });
    var cands = Object.keys(stuMap).filter(function (id) {
      if (id === sid || shielded[id]) return false;
      if (!CoreHub.isStealthTestId(sid) && CoreHub.isStealthTestId(id)) return false;
      return (stuMap[id].gold || 0) >= 100000;
    }).sort(function (a, b) { return (stuMap[b].gold || 0) - (stuMap[a].gold || 0); });
    var out = [];
    for (var i = 0; i < cands.length && out.length < 3; i++) {
      var cid = cands[i], s = stuMap[cid];
      if (getHocusProtectUntil(gSS, events, cid, rules, now) > now) continue;
      out.push({ id: cid, name: s.name, gold: s.gold, msg: '🏮 MẬT BÁO: Phú Hào ' + s.name + ' (' + Math.round(s.gold / 1000) + 'kV) hôm nay ra phố quên mang Khiên...' });
    }
    return out;
  }

  function publishLivePulse(grade, patch) {
    try {
      var g = CoreHub.normalizeGrade(grade), key = 'S16_LIVE_' + g, cache = CacheService.getScriptCache();
      var prev = {}, hit = cache.get(key);
      if (hit) { try { prev = JSON.parse(hit) || {}; } catch (e) {} }
      var next = Object.assign({}, prev, patch || {}, { grade: g, ts: Date.now() });
      cache.put(key, JSON.stringify(next), 300);
      return next;
    } catch (e) { return null; }
  }
  function readLivePulse(grade) {
    try { var hit = CacheService.getScriptCache().get('S16_LIVE_' + CoreHub.normalizeGrade(grade)); return hit ? JSON.parse(hit) : null; } catch (e) { return null; }
  }

  return {
    isPvpAttackEnabled: isPvpAttackEnabled, getHocusProtectUntil: getHocusProtectUntil,
    stripAttackerImmortality: stripAttackerImmortality, resolveAttackBoost: resolveAttackBoost,
    consumeReflectTrap: consumeReflectTrap, executeGoldDrainAttack: executeGoldDrainAttack,
    buildMatBaoList: buildMatBaoList, publishLivePulse: publishLivePulse, readLivePulse: readLivePulse
  };
})();
