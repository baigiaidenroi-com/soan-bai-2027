// =========================================================================
// FILE: 03D_Guard_And_VaultFee.gs | S16 V9.0
// MO TA: 1. Linh Ve Si 5 Canh Gioi + Luong Tuan (0 am vi khi het tien).
//        2. Phi Bao Hiem Ngan Kho Hoang Gia (>300k: 0.18%, >800k: 0.45%, VIP giam).
//        3. Moc Tich Diem VIP DAI GIA (60k / 120k / 200k -> Ruong Dai Gia)
//           & Phieu Co-Pay giam 40%-50% han 48h.
//        4. Khoa 72h Thi L1 dau Unit moi (Chi mo Flashcard 3 ngay dau).
// =========================================================================

var GuardVaultS16 = (function () {
  var GUARD_TIERS = [
    { lv: 1, name: 'Tập Sự', upCost: 0, upkeep: 0, l1Pct: 0, goldFrame: false },
    { lv: 2, name: 'Hộ Vệ', upCost: 12000, upkeep: 800, l1Pct: 3, goldFrame: false },
    { lv: 3, name: 'Đại Tướng', upCost: 30000, upkeep: 1600, l1Pct: 6, goldFrame: false },
    { lv: 4, name: 'Nguyên Soái', upCost: 60000, upkeep: 2400, l1Pct: 9, goldFrame: false },
    { lv: 5, name: 'Chí Tôn', upCost: 110000, upkeep: 3200, l1Pct: 12, goldFrame: true }
  ];
  var TYCOON_MILES = [60000, 120000, 200000];

  function weekKeyVN_() { return Utilities.formatDate(CoreHub.nowVN(), S16_META.tz, "yyyy'W'ww"); }
  function writeInv_(stuSh, rowNum, sid, inv) {
    CoreHub.safeWriteVault(stuSh, rowNum, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(inv || {}), sid + '_INV');
  }

  // 1. LINH VE SI 5 CANH GIOI + LUONG TUAN
  function getGuardState(inv) {
    var g = (inv && inv._guard && typeof inv._guard === 'object') ? inv._guard : {};
    var lv = Math.max(1, Math.min(5, parseInt(g.lv, 10) || 1));
    var tier = GUARD_TIERS[lv - 1], next = lv < 5 ? GUARD_TIERS[lv] : null;
    var wk = weekKeyVN_(), paid = (lv === 1) || (String(g.paidWeek || '') === wk);
    var resting = (lv > 1) && (!paid || !!g.resting);
    return {
      lv: lv, name: tier.name, upkeep: tier.upkeep, goldFrame: tier.goldFrame,
      baseL1Pct: tier.l1Pct, l1Pct: resting ? 0 : tier.l1Pct,
      paidWeek: String(g.paidWeek || ''), currentWeek: wk, active: !resting, resting: resting,
      nextLv: next ? next.lv : 0, nextName: next ? next.name : '', nextCost: next ? next.upCost : 0,
      nextUpkeep: next ? next.upkeep : 0, nextL1Pct: next ? next.l1Pct : tier.l1Pct,
      tiers: GUARD_TIERS
    };
  }

  function ensureWeeklyUpkeep(gSS, stuSh, rowNum, sid, inv, curBal) {
    if (!inv || !inv._guard) return { charged: false, amount: 0, resting: false, balance: curBal };
    var lv = Math.max(1, Math.min(5, parseInt(inv._guard.lv, 10) || 1));
    if (lv < 2) return { charged: false, amount: 0, resting: false, balance: curBal };
    var wk = weekKeyVN_(), tier = GUARD_TIERS[lv - 1];
    if (String(inv._guard.paidWeek || '') === wk && !inv._guard.resting) {
      return { charged: false, amount: 0, resting: false, balance: curBal };
    }
    if (curBal < tier.upkeep) {
      if (!inv._guard.resting) { inv._guard.resting = true; writeInv_(stuSh, rowNum, sid, inv); }
      return { charged: false, amount: 0, resting: true, needGold: tier.upkeep, balance: curBal, message: 'Linh Vệ Sĩ [' + tier.name + '] tạm nghỉ tuần này do chưa đủ ' + tier.upkeep.toLocaleString('vi-VN') + 'V lương tuần (0% bonus, không trừ âm ví).' };
    }
    var rU = Ledger.commitInternal_(gSS, {
      txId: 'GRDUP_' + wk + '_' + sid, studentId: sid, category: 'SHOP',
      description: 'Lương tuần Linh Vệ Sĩ Cấp ' + lv + ' (' + tier.name + ')', deltaGold: -tier.upkeep
    });
    inv._guard.paidWeek = wk; inv._guard.resting = false;
    trackVipSpend(inv, Math.abs(rU.delta || 0), Date.now());
    writeInv_(stuSh, rowNum, sid, inv);
    return { charged: rU.delta < 0, amount: Math.abs(rU.delta || 0), resting: false, balance: rU.balance, message: 'Đã trả lương tuần Linh Vệ Sĩ [' + tier.name + '] (-' + tier.upkeep.toLocaleString('vi-VN') + 'V · +' + tier.l1Pct + '% Thi L1)!' };
  }

  function upgradeGuard(gSS, stuSh, rowNum, sid, inv, bal, rules, useCoupon) {
    var st = getGuardState(inv), nowMs = Date.now();
    if (st.lv >= 5) return { status: 'error', message: 'Linh Vệ Sĩ đã đạt đỉnh Cấp 5 (Chí Tôn · +12% L1 & Khung Hoàng Kim)!' };
    var next = GUARD_TIERS[st.lv];
    var cpn = useCoupon ? peekBestCoupon(inv, 'GUARD', nowMs) : null;
    var pr = (typeof EconomyS16 !== 'undefined' && EconomyS16.calcShopPrice)
      ? EconomyS16.calcShopPrice(next.upCost, rules, inv, { allowVip: true, allowFlash: false, couponPct: cpn ? cpn.pct : 0 })
      : { finalPrice: next.upCost, discPct: 0, usedCoupon: false };
    if (bal < pr.finalPrice) return { status: 'error', message: 'Không đủ ' + pr.finalPrice.toLocaleString('vi-VN') + ' Vàng để đột phá lên [' + next.name + ']!' };
    var rG = Ledger.commitInternal_(gSS, {
      txId: 'GRD_' + next.lv + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP',
      description: 'Luyện Linh Vệ Sĩ lên Cấp ' + next.lv + ' (' + next.name + ')' + (pr.discPct ? (' (-' + pr.discPct + '%)') : ''),
      deltaGold: -pr.finalPrice
    });
    if (pr.usedCoupon && cpn) consumeCouponById(inv, cpn.id);
    inv._guard = { lv: next.lv, paidWeek: weekKeyVN_(), resting: false };
    var tyMsg = trackVipSpend(inv, Math.abs(rG.delta || 0), nowMs);
    writeInv_(stuSh, rowNum, sid, inv);
    var nextSt = getGuardState(inv);
    return {
      status: 'ok', balance: rG.balance, goldDelta: rG.delta, inventory: inv, guardState: nextSt,
      message: '⚔️ ĐỘT PHÁ THÀNH CÔNG! Linh Vệ Sĩ lên Cấp ' + next.lv + ' [' + next.name + '] (+' + next.l1Pct + '% Thi L1 · Lương ' + next.upkeep.toLocaleString('vi-VN') + 'V/tuần)' + (next.goldFrame ? ' + KHUNG HOÀNG KIM!' : '!') + (tyMsg ? (' ' + tyMsg) : '')
    };
  }

  // 2. PHI BAO HIEM NGAN KHO HOANG GIA (LUY TIEN >300kV: 0.18%, >800kV: 0.45%, VIP GIAM 25/45/65%)
  function calcVaultFeeQuote(gold, vipTier, rules) {
    var bal = Math.max(0, Math.round(parseFloat(gold) || 0));
    var r = rules || {}, t1Min = parseInt(r.VAULT_FEE_T1_MIN, 10) || 300000, t2Min = parseInt(r.VAULT_FEE_T2_MIN, 10) || 800000;
    if (Number(r.VAULT_FEE_ON) === 0 || bal < t1Min) return { fee: 0, ratePct: 0, vipCutPct: 0, tier: 0, notice: '' };
    var t1Pct = parseFloat(r.VAULT_FEE_T1_PCT); if (isNaN(t1Pct)) t1Pct = 0.18;
    var t2Pct = parseFloat(r.VAULT_FEE_T2_PCT); if (isNaN(t2Pct)) t2Pct = 0.45;
    var raw = bal <= t2Min ? (bal - t1Min) * (t1Pct / 100) : ((t2Min - t1Min) * (t1Pct / 100) + (bal - t2Min) * (t2Pct / 100));
    var vT = parseInt(vipTier, 10) || 0;
    var vipCut = vT >= 3 ? 65 : (vT === 2 ? 45 : (vT === 1 ? 25 : 0));
    var fee = Math.max(0, Math.round(raw * (100 - vipCut) / 100));
    return {
      fee: fee, ratePct: bal > t2Min ? t2Pct : t1Pct, vipCutPct: vipCut, tier: bal > t2Min ? 2 : 1,
      notice: '🛡️ Cẩm Y Vệ đang canh kho Vàng lớn (>300kV) — Lên VIP giảm tới 65% phí bảo hiểm!'
    };
  }

  function processVaultInsuranceFee(gSS, sid, curBal, inv, rules, missedDays, season) {
    var vipT = (typeof EconomyS16 !== 'undefined' && EconomyS16.getVipInfo) ? EconomyS16.getVipInfo(inv, rules).tier : 0;
    var q = calcVaultFeeQuote(curBal, vipT, rules);
    if (q.fee <= 0) return { charged: false, amount: 0, balance: curBal, notice: '' };
    var days = Math.max(1, Math.min(7, parseInt(missedDays, 10) || 1));
    var totalFee = Math.min(curBal, q.fee * days);
    if (totalFee <= 0) return { charged: false, amount: 0, balance: curBal, notice: '' };
    var rF = Ledger.commitInternal_(gSS, {
      txId: 'VFEE_' + season + '_' + sid + '_' + CoreHub.todayKeyCompact(),
      studentId: sid, category: 'VAULT_FEE',
      description: 'Phí Bảo Hiểm Ngân Khố Hoàng Gia (' + days + 'N' + (q.vipCutPct ? (', VIP -' + q.vipCutPct + '%') : '') + ')',
      deltaGold: -totalFee, floorGold: 0
    });
    return { charged: rF.delta < 0, amount: Math.abs(rF.delta || 0), balance: rF.balance, vipCutPct: q.vipCutPct, notice: q.notice };
  }

  // 3. MOC TICH DIEM VIP DAI GIA (60k / 120k / 200k TRONG 30 NGAY) & PHIEU CO-PAY 40-50% (48H)
  function getTycoonState(inv, nowMs) {
    var now = nowMs || Date.now(), sp = (inv && inv._vipSpend30 && typeof inv._vipSpend30 === 'object') ? inv._vipSpend30 : null;
    if (!sp || !sp.startMs || (now - sp.startMs) > 30 * 86400000) {
      return { total: 0, claimed: [], nextMilestone: TYCOON_MILES[0], chests: parseInt(inv && inv._cTycoon, 10) || 0, milestones: TYCOON_MILES };
    }
    var cl = Array.isArray(sp.claimed) ? sp.claimed : [];
    var nxt = TYCOON_MILES.find(function (m) { return cl.indexOf(m) === -1; }) || 0;
    return { total: Math.round(sp.total || 0), claimed: cl, nextMilestone: nxt, chests: parseInt(inv && inv._cTycoon, 10) || 0, milestones: TYCOON_MILES, resetAt: sp.startMs + 30 * 86400000 };
  }

  function trackVipSpend(inv, absGold, nowMs) {
    var amt = Math.round(parseFloat(absGold) || 0);
    if (!inv || amt <= 0) return '';
    var now = nowMs || Date.now(), sp = (inv._vipSpend30 && typeof inv._vipSpend30 === 'object') ? inv._vipSpend30 : null;
    if (!sp || !sp.startMs || (now - sp.startMs) > 30 * 86400000) sp = { startMs: now, total: 0, claimed: [] };
    sp.total = Math.round((sp.total || 0) + amt);
    sp.claimed = Array.isArray(sp.claimed) ? sp.claimed : [];
    var awarded = [];
    TYCOON_MILES.forEach(function (m) {
      if (sp.total >= m && sp.claimed.indexOf(m) === -1) {
        sp.claimed.push(m);
        inv._cTycoon = (parseInt(inv._cTycoon, 10) || 0) + 1;
        awarded.push((m / 1000) + 'kV');
      }
    });
    inv._vipSpend30 = sp;
    return awarded.length ? ('👑 Chạm mốc VIP ĐẠI GIA (' + awarded.join(', ') + '): Tặng +' + awarded.length + ' 👑 Rương Đại Gia!') : '';
  }

  function cleanCoupons_(inv, nowMs) {
    var now = nowMs || Date.now();
    var arr = Array.isArray(inv && inv._coupons) ? inv._coupons : [];
    return arr.filter(function (c) { return c && (parseInt(c.expMs, 10) || 0) > now && (parseInt(c.pct, 10) || 0) >= 40; });
  }
  function addCoupon(inv, scope, pct, nowMs) {
    if (!inv) return null;
    var now = nowMs || Date.now(), list = cleanCoupons_(inv, now);
    var cpn = { id: 'CPN_' + now.toString(36) + '_' + Math.floor(Math.random() * 999), scope: String(scope || 'GUARD').toUpperCase(), pct: Math.min(50, Math.max(40, parseInt(pct, 10) || 40)), expMs: now + 48 * 3600000 };
    list.push(cpn);
    inv._coupons = list.slice(-6);
    return cpn;
  }
  function peekBestCoupon(inv, scope, nowMs) {
    var sc = String(scope || '').toUpperCase(), list = cleanCoupons_(inv, nowMs);
    var hits = list.filter(function (c) { return c.scope === sc || c.scope === 'ANY'; }).sort(function (a, b) { return b.pct - a.pct; });
    return hits.length ? hits[0] : null;
  }
  function consumeCouponById(inv, cpnId) {
    if (!inv || !Array.isArray(inv._coupons)) return false;
    var before = inv._coupons.length;
    inv._coupons = inv._coupons.filter(function (c) { return c && c.id !== cpnId; });
    return inv._coupons.length < before;
  }

  // 4. KHOA 72H THI L1 DAU UNIT MOI (HIEN CHUONG DIEU 3)
  function checkUnitL1Lock(gSS, grade, sid, unitPart, rules) {
    if (!rules || Number(rules.NEWBIE_LOCK_ON) === 0) return { locked: false };
    var g = CoreHub.normalizeGrade(grade);
    if (g === 'SANDBOX' && CoreHub.isTestBypassId(sid)) return { locked: false };
    var m = String(unitPart || '').match(/Unit\s*(\d+)/i);
    if (!m) return { locked: false };
    var uNum = parseInt(m[1], 10) || 0;
    if (uNum <= 0) return { locked: false };
    var cfg = SchemaManager.readGradeConfig(gSS);
    var rawOpen = cfg['UNIT_OPEN_' + uNum] || cfg['UNIT' + uNum + '_OPEN'] || '';
    if (!rawOpen) return { locked: false };
    var openMs = CoreHub.parseDateMs(rawOpen);
    if (!openMs) return { locked: false };
    var lockDays = Math.max(0, parseFloat(rules.NEWBIE_LOCK_DAYS));
    if (isNaN(lockDays)) lockDays = 3;
    var unlockMs = openMs + lockDays * 86400000, nowMs = Date.now();
    if (nowMs < unlockMs) {
      var remH = Math.max(1, Math.ceil((unlockMs - nowMs) / 3600000));
      return { locked: true, remainHrs: remH, unlockAtStr: CoreHub.formatDateVN(new Date(unlockMs), true), unit: uNum };
    }
    return { locked: false };
  }

  return {
    GUARD_TIERS: GUARD_TIERS, getGuardState: getGuardState, ensureWeeklyUpkeep: ensureWeeklyUpkeep,
    upgradeGuard: upgradeGuard, calcVaultFeeQuote: calcVaultFeeQuote, processVaultInsuranceFee: processVaultInsuranceFee,
    getTycoonState: getTycoonState, trackVipSpend: trackVipSpend,
    addCoupon: addCoupon, peekBestCoupon: peekBestCoupon, consumeCouponById: consumeCouponById,
    checkUnitL1Lock: checkUnitL1Lock
  };
})();
