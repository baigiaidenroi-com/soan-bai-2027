// =========================================================================
// FILE: 03B_Economy_VIP_Perks.gs | S16 V9.0
// MO TA: Kinh te V9.0 (10V=1d): VIP 30N (11k/25k/44k) + Qua ngay + Moc VIP Dai Gia,
//        Flash Sale max -35% (0 cong don VIP), Linh Ve Si 5 Bac, Upsale nong 2x,
//        Tang Qua (allowVip: false + 10% goi, cam tang Chia/Ruong/Bua cong).
// =========================================================================

var EconomyS16 = (function () {
  var BAD_WORDS = ['dm', 'dcm', 'vcl', 'vl', 'cc', 'ngu', 'chet', 'fuck', 'shit', 'bitch', 'địt', 'đụ', 'lồn', 'cặc', 'chó'];
  var BANNED_GIFT_IDS = { KEY_ROYAL: 1, CHEST_QUEST: 1, CHEST_VIP2: 1, CHEST_VIP3: 1, SP_KIM1: 1, SP_BREAK: 1, SP_HOA1: 1 };

  function isCleanText_(text) {
    var clean = CoreHub.stripAccents(String(text || '').toLowerCase());
    for (var i = 0; i < BAD_WORDS.length; i++) if (new RegExp('\\b' + BAD_WORDS[i] + '\\b', 'i').test(clean)) return false;
    return true;
  }

  function getInv_(row) { return CoreHub.safeJsonParse(CoreHub.safeReadVault(row[COL_MAP.STUDENTS.INV_JSON]), {}); }
  function writeInv_(stuSh, rowNum, sid, invObj) { CoreHub.safeWriteVault(stuSh, rowNum, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(invObj || {}), sid + '_INV'); }

  function getVipInfo(inv, rules) {
    var tier = parseInt(inv && inv._vipTier, 10) || 0, exp = parseInt(inv && inv._vipExp, 10) || 0;
    if (tier < 1 || tier > 3 || exp <= Date.now()) return { tier: 0, expMs: 0, active: false, discPct: 0, vaultCutPct: 0 };
    var r = rules || {};
    var pct = tier === 3 ? (parseFloat(r.VIP3_DISC_PCT) || 35) : (tier === 2 ? (parseFloat(r.VIP2_DISC_PCT) || 25) : (parseFloat(r.VIP1_DISC_PCT) || 15));
    var vCut = tier === 3 ? 65 : (tier === 2 ? 45 : 25);
    return { tier: tier, expMs: exp, active: true, discPct: pct, vaultCutPct: vCut };
  }

  function getFlashDealsForSlot_(dKey, slotNum) {
    var seed = (parseInt(String(dKey || '20261225').slice(-6), 10) || 1) + (slotNum === 2 ? 17 : 0);
    var p1 = ['ITM1', 'ITM2', 'SP_KIM3', 'SP_HOA2', 'SP_THO3'];
    var p2 = ['PEACE_3D', 'SP_KIM1', 'SP_KIM2', 'SP_REFLECT7D', 'SP_THUY3'];
    var p3 = ['KEY_ROYAL', 'SP_DAIXA', 'SP_HOA3', 'PEACE_7D', 'LOUPE'];
    var map = {};
    map[p1[seed % p1.length]] = slotNum === 2 ? 35 : 30;
    map[p2[(seed * 3 + 1) % p2.length]] = slotNum === 2 ? 35 : 30;
    map[p3[(seed * 5 + 2) % p3.length]] = 35;
    return map;
  }
  function getFlashSlotNow_() {
    var hm = Utilities.formatDate(CoreHub.nowVN(), S16_META.tz, 'HH:mm').split(':');
    var tot = (parseInt(hm[0], 10) || 0) * 60 + (parseInt(hm[1], 10) || 0), dKey = CoreHub.todayKeyCompact();
    if (tot >= 17 * 60 + 30 && tot <= 19 * 60) return { active: true, slotKey: dKey + '_S1', deals: getFlashDealsForSlot_(dKey, 1) };
    if (tot >= 19 * 60 + 30 && tot <= 21 * 60) return { active: true, slotKey: dKey + '_S2', deals: getFlashDealsForSlot_(dKey, 2) };
    return { active: false, slotKey: '', deals: {} };
  }
  // Flash Sale max -35%, KHONG cong don VIP; ho tro Phieu Co-Pay 40-50% (lay 1 muc giam cao nhat)
  function calcShopPrice(baseCost, rules, inv, opts) {
    var rawBase = Number(baseCost);
    if (!isFinite(rawBase) || rawBase < 0 || rawBase > 1000000000) throw new Error('Giá cơ sở không hợp lệ.');
    var base = Math.round(rawBase), r = rules || {};
    var allowVip = !(opts && opts.allowVip === false), allowFlash = !(opts && opts.allowFlash === false), itId = String((opts && opts.itemId) || '').toUpperCase();
    var vip = allowVip ? getVipInfo(inv, r) : { active: false, discPct: 0, tier: 0 };
    var fs = (allowFlash && Number(r.FLASH_SALE_ON) !== 0) ? getFlashSlotNow_() : { active: false, slotKey: '', deals: {} };
    var dealPct = (fs.active && itId && fs.deals[itId]) ? fs.deals[itId] : 0;
    var fsKey = itId ? ('_fs_' + fs.slotKey + '_' + itId) : '_fsUsed';
    var fsCan = dealPct > 0 && !(inv && inv[fsKey]);
    var fsCap = Math.min(35, parseFloat(r.FLASH_SALE_DISC_PCT) || 35);
    var fsPct = fsCan ? Math.min(fsCap, dealPct) : 0;
    var cpnPct = Math.min(50, Math.max(0, Number(opts && opts.couponPct) || 0));
    var bestPct = Math.min(50, Math.max(0, Number(vip.discPct) || 0, fsPct, cpnPct));
    var usedCoupon = cpnPct > 0 && cpnPct >= Math.max(Number(vip.discPct) || 0, fsPct);
    var usedFlash = !usedCoupon && fsCan && fsPct > 0 && fsPct >= (Number(vip.discPct) || 0);
    var usedVip = !usedCoupon && !usedFlash && vip.active && vip.discPct > 0;
    var finalPrice = Math.max(0, Math.round(base * (100 - bestPct) / 100));
    return { base: base, finalPrice: finalPrice, discPct: bestPct, usedCoupon: usedCoupon, usedFlash: usedFlash, flashSlot: usedFlash ? fs.slotKey : '', flashKey: usedFlash ? fsKey : '', usedVip: usedVip, vipTier: vip.tier };
  }

  function postHotNews_(gSS, sid, tag, msg) {
    try { if (typeof PvPS16 !== 'undefined' && PvPS16.appendEvent) PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', Date.now() + 48 * 3600000, { tag: tag, msg: msg }); } catch (e) {}
  }

  function getSwapCatalog_(rules) {
    var r = rules || {};
    return {
      ITM1: { n: 'Gương Soi Đề', c: parseInt(r.ITM1_COST, 10) || 2400 },
      ITM2: { n: 'Linh Đan Tập Trung 25p', c: parseInt(r.ITM2_COST, 10) || 5000 },
      ITM3: { n: 'Chuông Đỡ Phạt', c: parseInt(r.ITM3_COST, 10) || 1600 },
      ITM4: { n: 'Bùa Ngưng Đọng', c: parseInt(r.ITM4_COST, 10) || 4000 },
      ITM5: { n: 'Thánh Chỉ Ân Xá', c: parseInt(r.ITM5_COST, 10) || 5000 },
      LOUPE: { n: 'Kính Lúp Soi Chữ', c: parseInt(r.LOUPE_COST, 10) || 1200 },
      STREAK: { n: 'Bùa Vá Chuỗi Ngày', c: parseInt(r.STREAK_FIX_COST, 10) || 1500 },
      SP_KIM2: { n: 'Bùa Kim - Phản Đòn', c: parseInt(r.SP_KIM2_COST, 10) || 2000 },
      SP_KIM3: { n: 'Bùa Kim - Nhân Điểm 10', c: parseInt(r.SP_KIM3_COST, 10) || 2000 },
      SP_HOA2: { n: 'Bùa Hỏa - Giữ Chuỗi L1', c: parseInt(r.SP_HOA2_COST, 10) || 2400 },
      SP_THO3: { n: 'Bùa Thổ - Thêm 45 Giây', c: parseInt(r.SP_THO3_COST, 10) || 2000 },
      SP_THUY3: { n: 'Bùa Thủy - Hoãn Thuế 72h', c: parseInt(r.SP_THUY3_COST, 10) || 2000 }
    };
  }

  function handleAction(grade, params) {
    var act = String(params.action || '').trim(), sid = String(params.studentId || '').trim().toUpperCase();
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy tài khoản Học sinh!' };
      var S = COL_MAP.STUDENTS, sName = String(f.data[S.NAME] || sid), bal = Math.round(parseFloat(f.data[S.GOLD]) || 0);
      var rules = SchemaManager.readGlobalRules(false), inv = getInv_(f.data), nowMs = Date.now();

      // 0. LINH VE SI 5 CANH GIOI + LUONG TUAN
      if (act === 'upgradeGuard' && typeof GuardVaultS16 !== 'undefined') {
        return GuardVaultS16.upgradeGuard(gSS, stuSh, f.row, sid, inv, bal, rules, !!params.useCoupon);
      }
      if (act === 'payGuardUpkeep' && typeof GuardVaultS16 !== 'undefined') {
        var rUpk = GuardVaultS16.ensureWeeklyUpkeep(gSS, stuSh, f.row, sid, inv, bal);
        return { status: rUpk.resting ? 'error' : 'ok', balance: rUpk.balance, goldDelta: -(rUpk.amount || 0), inventory: inv, guardState: GuardVaultS16.getGuardState(inv), message: rUpk.message || 'Linh Vệ Sĩ đang trực chiến sẵn sàng!' };
      }

      // 1. KICH HOAT GOI VIP 1 / 2 / 3 (TAT CA HAN 30 NGAY + QUA NGAY CHUAN V9.0)
      if (act === 'buyVip') {
        var tierId = String(params.tierId || '').toUpperCase();
        var metaV = {
          VIP1: { tier: 1, days: 30, name: 'VIP 1 — ẤN TÍN ĐỒNG (30N)', cost: parseInt(rules.VIP1_COST, 10) || 11000, gifts: { ITM1: 1 }, giftTxt: '1 🔮 Gương Soi Đề' },
          VIP2: { tier: 2, days: 30, name: 'VIP 2 — KIM BÀI BẠC (30N)', cost: parseInt(rules.VIP2_COST, 10) || 25000, gifts: { ITM1: 1, PEACE_1D: 1, _keys: 1 }, giftTxt: '1 🔮 Gương + 1 🛡️ Bình An 1N + 1 🗝️ Chìa' },
          VIP3: { tier: 3, days: 30, name: 'VIP 3 — HOÀNG KIM ĐẾ VƯƠNG (30N)', cost: parseInt(rules.VIP3_COST, 10) || 44000, gifts: { ITM1: 2, PEACE_3D: 1, _keys: 1 }, giftTxt: '2 🔮 Gương + 1 🛡️ Bình An 3N + 1 🗝️ Chìa' }
        }[tierId];
        if (!metaV) return { status: 'error', message: 'Gói VIP không hợp lệ!' };
        var curV = getVipInfo(inv, rules);
        if (curV.active && curV.tier >= metaV.tier) return { status: 'error', message: curV.tier === metaV.tier ? ('Bạn đang sở hữu sẵn [' + metaV.name + '] rồi — không thể mua trùng!') : ('Bạn đang sở hữu gói VIP ' + curV.tier + ' cao hơn — không thể mua gói thấp hơn!') };
        var cpnV = (params.useCoupon && typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.peekBestCoupon(inv, 'VIP', nowMs) : null;
        var payV = cpnV ? Math.max(0, Math.round(metaV.cost * (100 - cpnV.pct) / 100)) : metaV.cost;
        if (bal < payV) return { status: 'error', message: 'Không đủ ' + payV.toLocaleString('vi-VN') + ' Vàng để kích hoạt ' + metaV.name + '!' };
        var rV = Ledger.commitInternal_(gSS, { txId: 'VIP_' + tierId + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Kích hoạt ' + metaV.name + (cpnV ? (' (Phiếu -' + cpnV.pct + '%)') : ''), deltaGold: -payV });
        if (cpnV && typeof GuardVaultS16 !== 'undefined') GuardVaultS16.consumeCouponById(inv, cpnV.id);
        inv._vipTier = metaV.tier; inv._vipExp = nowMs + metaV.days * 86400000;
        Object.keys(metaV.gifts).forEach(function (gk) { inv[gk] = (parseInt(inv[gk], 10) || 0) + metaV.gifts[gk]; });
        var tyV = (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.trackVipSpend(inv, Math.abs(rV.delta || 0), nowMs) : '';
        writeInv_(stuSh, f.row, sid, inv);
        postHotNews_(gSS, sid, '👑 PHÚ HÀO VIP', sName + ' vừa kích hoạt ' + metaV.name + '!');
        return { status: 'ok', balance: rV.balance, goldDelta: rV.delta, inventory: inv, message: 'Chúc mừng! Đã kích hoạt [' + metaV.name + '] + tặng ngay ' + metaV.giftTxt + '!' + (tyV ? (' ' + tyV) : '') };
      }

      // 2. MUA VAT PHAM MO RONG: SAC LENH DAI XA (24k, VIP1+), KINH LUP (1.2k), VA CHUOI
      if (act === 'buyExtraItem') {
        var exId = String(params.itemId || '').toUpperCase();
        var exMap = {
          SP_DAIXA: { n: 'Sắc Lệnh Đại Xá', c: parseInt(rules.SP_DAIXA_COST, 10) || 24000 },
          LOUPE: { n: 'Kính Lúp Soi Chữ', c: parseInt(rules.LOUPE_COST, 10) || 1200 },
          STREAK: { n: 'Bùa Vá Chuỗi Ngày', c: parseInt(rules.STREAK_FIX_COST, 10) || 1500 }
        };
        var exMeta = exMap[exId]; if (!exMeta) return { status: 'error', message: 'Vật phẩm mở rộng không hợp lệ!' };
        var pr = calcShopPrice(exMeta.c, rules, inv, { allowVip: true, allowFlash: true, itemId: exId });
        if (bal < pr.finalPrice) return { status: 'error', message: 'Không đủ ' + pr.finalPrice.toLocaleString('vi-VN') + ' Vàng!' };
        if (exId === 'SP_DAIXA') {
          if (getVipInfo(inv, rules).tier < 1) return { status: 'error', message: '🔒 Sắc Lệnh Đại Xá yêu cầu từ VIP 1 trở lên!' };
          if (params.storeOnly) {
            var rDxB = Ledger.commitInternal_(gSS, { txId: 'DAIXAB_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua cất Balo: Sắc Lệnh Đại Xá' + (pr.discPct ? (' (-' + pr.discPct + '%)') : ''), deltaGold: -pr.finalPrice });
            inv.SP_DAIXA = (parseInt(inv.SP_DAIXA, 10) || 0) + 1; if (pr.usedFlash && pr.flashKey) inv[pr.flashKey] = 1;
            if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rDxB.delta || 0), nowMs);
            writeInv_(stuSh, f.row, sid, inv);
            return { status: 'ok', balance: rDxB.balance, goldDelta: rDxB.delta, inventory: inv, message: '🎒 Đã mua [Sắc Lệnh Đại Xá] (-' + pr.finalPrice.toLocaleString('vi-VN') + 'V) cất vào Balo!' };
          }
          var bb = CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]);
          if (!bb.errors.length) return { status: 'error', message: 'Sổ Đen của bạn đang sạch 0 từ, không cần dùng Sắc Lệnh Đại Xá!' };
          var removedAll = bb.errors.slice();
          var rDx = Ledger.commitInternal_(gSS, { txId: 'DAIXA_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua Sắc Lệnh Đại Xá (' + removedAll.length + ' từ' + (pr.discPct ? (', -' + pr.discPct + '%') : '') + ')', deltaGold: -pr.finalPrice });
          bb.errors = []; CoreHub.safeWriteVault(stuSh, f.row, S.BB_JSON + 1, JSON.stringify(bb), sid + '_BB');
          if (pr.usedFlash && pr.flashKey) inv[pr.flashKey] = 1; inv._hasGhost = 1;
          if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rDx.delta || 0), nowMs);
          writeInv_(stuSh, f.row, sid, inv);
          PvPS16.appendEvent(gSS, 'GHOST_QUEST', 'SYS', sid, 'CONG_KHAI', 'ACTIVE', nowMs + 30 * 86400000, { words: removedAll, loginCount: 0, triggerAtLogin: 2 + Math.floor(Math.random() * 4) });
          postHotNews_(gSS, sid, '📜 ĐẠI XÁ', sName + ' vừa dùng Sắc Lệnh Đại Xá quét sạch ' + removedAll.length + ' từ Sổ Đen!');
          return { status: 'ok', balance: rDx.balance, goldDelta: rDx.delta, inventory: inv, blackbook: bb, message: 'ĐẠI XÁ THÀNH CÔNG! Quét sạch ' + removedAll.length + ' từ Sổ Đen (Thầy sẽ khảo lại sau 2–5 lần đăng nhập tới!).' };
        }
        var rEx = Ledger.commitInternal_(gSS, { txId: 'EX_' + exId + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua ' + exMeta.n + (pr.discPct ? (' (-' + pr.discPct + '%)') : ''), deltaGold: -pr.finalPrice });
        inv[exId] = (parseInt(inv[exId], 10) || 0) + 1; if (pr.usedFlash && pr.flashKey) inv[pr.flashKey] = 1;
        if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rEx.delta || 0), nowMs);
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', balance: rEx.balance, goldDelta: rEx.delta, inventory: inv, message: 'Đã mua [' + exMeta.n + '] với giá ' + pr.finalPrice.toLocaleString('vi-VN') + 'V (còn x' + inv[exId] + ')!' };
      }
      if (act === 'useExtraItem') {
        if (String(params.itemId || '').toUpperCase() !== 'SP_DAIXA') return { status: 'error', message: 'Vật phẩm không hỗ trợ kích hoạt trực tiếp!' };
        if ((parseInt(inv.SP_DAIXA, 10) || 0) < 1) return { status: 'error', message: 'Balo không có Sắc Lệnh Đại Xá!' };
        var bbU = CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]);
        if (!bbU.errors.length) return { status: 'error', message: 'Sổ Đen đang sạch 0 từ, hãy giữ Sắc Lệnh Đại Xá dùng lúc cần nhé!' };
        var remU = bbU.errors.slice(); bbU.errors = [];
        CoreHub.safeWriteVault(stuSh, f.row, S.BB_JSON + 1, JSON.stringify(bbU), sid + '_BB');
        inv.SP_DAIXA = (parseInt(inv.SP_DAIXA, 10) || 1) - 1; if (inv.SP_DAIXA <= 0) delete inv.SP_DAIXA; inv._hasGhost = 1;
        writeInv_(stuSh, f.row, sid, inv);
        PvPS16.appendEvent(gSS, 'GHOST_QUEST', 'SYS', sid, 'CONG_KHAI', 'ACTIVE', nowMs + 30 * 86400000, { words: remU, loginCount: 0, triggerAtLogin: 2 + Math.floor(Math.random() * 4) });
        postHotNews_(gSS, sid, '📜 ĐẠI XÁ', sName + ' vừa kích hoạt Sắc Lệnh Đại Xá quét sạch ' + remU.length + ' từ Sổ Đen!');
        return { status: 'ok', balance: bal, goldDelta: 0, inventory: inv, blackbook: bbU, message: 'ĐẠI XÁ THÀNH CÔNG! Đã quét sạch ' + remU.length + ' từ Sổ Đen!' };
      }

      // 3. 3 UPSALE NONG 2X NGAY TRONG PHONG THI (4.000V / 4.800V / 3.200V)
      if (act === 'hotUpsale') {
        var uId = String(params.upsaleId || '').toUpperCase();
        var uMap = {
          UPSALE_TIME: { n: 'Thêm 45 Giây Cấp Tốc (2x)', c: parseInt(rules.UPSALE_TIME_COST, 10) || 4000 },
          UPSALE_COMBO: { n: 'Giữ Chuỗi L1 Cấp Tốc (2x)', c: parseInt(rules.UPSALE_COMBO_COST, 10) || 4800 },
          UPSALE_SHIELD: { n: 'Chuông Đỡ Phạt Khẩn Cấp (2x)', c: parseInt(rules.UPSALE_SHIELD_COST, 10) || 3200 }
        };
        var uMeta = uMap[uId]; if (!uMeta) return { status: 'error', message: 'Lệnh Upsale không hợp lệ!' };
        var prU = calcShopPrice(uMeta.c, rules, inv, { allowVip: true, allowFlash: false });
        if (bal < prU.finalPrice) return { status: 'error', message: 'Không đủ ' + prU.finalPrice.toLocaleString('vi-VN') + ' Vàng!' };
        var rUp = Ledger.commitInternal_(gSS, { txId: 'UPS_' + uId + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Upsale phòng thi: ' + uMeta.n + (prU.discPct ? (' (-' + prU.discPct + '%)') : ''), deltaGold: -prU.finalPrice });
        if (uId === 'UPSALE_SHIELD') inv.ITM3 = (parseInt(inv.ITM3, 10) || 0) + 1;
        if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rUp.delta || 0), nowMs);
        writeInv_(stuSh, f.row, sid, inv);
        if ((uId === 'UPSALE_COMBO' || uId === 'UPSALE_SHIELD') && typeof S16Assessment !== 'undefined' && S16Assessment.recordUpsale) S16Assessment.recordUpsale(grade, sid, params.assessmentId || '', uId);
        return { status: 'ok', balance: rUp.balance, goldDelta: rUp.delta, inventory: inv, upsaleId: uId, message: 'Kích hoạt ngay [' + uMeta.n + '] (-' + prU.finalPrice.toLocaleString('vi-VN') + 'V)!' };
      }

      // 4. DAU GIA KIN CUOI THANG
      if (act === 'placeAuctionBid') {
        var minBid = parseInt(rules.AUCTION_MIN_BID, 10) || 20000, amt = Math.round(parseFloat(params.bidAmount) || 0);
        if (amt < minBid) return { status: 'error', message: 'Mức đặt tối thiểu là ' + minBid.toLocaleString('vi-VN') + ' Vàng!' };
        var events = PvPS16.readEvents(gSS), myOld = events.find(function (e) { return e.type === 'AUCTION_BID' && e.sender === sid && e.state === 'ACTIVE'; });
        var oldAmt = myOld ? (parseInt(myOld.payload.amount, 10) || 0) : 0;
        if (amt <= oldAmt) return { status: 'error', message: 'Mức giá mới phải cao hơn mức cũ (' + oldAmt.toLocaleString('vi-VN') + 'V)!' };
        var diff = amt - oldAmt; if (bal < diff) return { status: 'error', message: 'Bạn cần thêm ' + diff.toLocaleString('vi-VN') + ' Vàng để nâng giá đấu!' };
        var rAu = Ledger.commitInternal_(gSS, { txId: 'AUC_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Đặt cọc Đấu Giá Kín cuối tháng (tổng ' + amt + 'V)', deltaGold: -diff });
        if (myOld) { myOld.payload.amount = amt; myOld.payload.updatedAt = CoreHub.formatDateVN(CoreHub.nowVN(), true); PvPS16.updateEvent(gSS, myOld.rowNum, 'ACTIVE', null, myOld.payload); }
        else PvPS16.appendEvent(gSS, 'AUCTION_BID', sid, 'T11', 'CONG_KHAI', 'ACTIVE', nowMs + 35 * 86400000, { studentName: sName, amount: amt });
        return { status: 'ok', balance: rAu.balance, goldDelta: rAu.delta, myBid: amt, message: 'Đã ghi nhận phiếu Đấu Giá Kín mức ' + amt.toLocaleString('vi-VN') + ' Vàng!' };
      }

      // 5. DAC QUYEN LOP HOC
      if (act === 'buyPerk') {
        var pkId = String(params.perkId || '').toUpperCase(), eventsP = PvPS16.readEvents(gSS);
        if (pkId === 'PERK_NICK') {
          var costN = parseInt(rules.PERK_NICKNAME_COST, 10) || 18000, nick = String(params.nickname || '').trim().substring(0, 24);
          if (nick.length < 2 || !isCleanText_(nick)) return { status: 'error', message: 'Biệt danh dài 2-24 ký tự và phải lịch sự, chuẩn mực!' };
          if (bal < costN) return { status: 'error', message: 'Không đủ ' + costN.toLocaleString('vi-VN') + ' Vàng!' };
          var taken = eventsP.find(function (e) { return e.type === 'PERK_NICK' && e.state === 'ACTIVE' && e.expMs > nowMs && String(e.payload.nickname || '').toLowerCase() === nick.toLowerCase(); });
          var rNk = Ledger.commitInternal_(gSS, { txId: 'NICK_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Mua Phiếu Đổi Biệt Danh: [' + nick + ']', deltaGold: -costN });
          if (typeof GuardVaultS16 !== 'undefined') GuardVaultS16.trackVipSpend(inv, Math.abs(rNk.delta || 0), nowMs);
          if (taken) {
            inv._nickSwapCredit = (parseInt(inv._nickSwapCredit, 10) || 0) + costN; writeInv_(stuSh, f.row, sid, inv);
            return { status: 'ok', swapRequired: true, credit: inv._nickSwapCredit, takenBy: taken.payload.studentName || taken.sender, balance: rNk.balance, goldDelta: rNk.delta, inventory: inv, message: 'Biệt danh [' + nick + '] đã có người khóa trước! Đã chuyển thành Tín Dụng Đổi Ngang (' + inv._nickSwapCredit.toLocaleString('vi-VN') + 'V).' };
          }
          inv._nickname = nick; inv._nickExp = nowMs + 30 * 86400000; writeInv_(stuSh, f.row, sid, inv);
          PvPS16.appendEvent(gSS, 'PERK_NICK', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', inv._nickExp, { studentName: sName, nickname: nick });
          postHotNews_(gSS, sid, '🏷️ BIỆT DANH', sName + ' đã khóa độc quyền biệt danh [' + nick + '] suốt 30 ngày!');
          return { status: 'ok', balance: rNk.balance, goldDelta: rNk.delta, inventory: inv, message: 'Đã khóa độc quyền Biệt Danh [' + nick + '] trong 30 ngày!' };
        }
        var pkCfg = {
          PERK_SEAT: { title: 'Chọn Chỗ Ngồi VIP 1 Tuần', cost: parseInt(rules.PERK_SEAT_COST, 10) || 35000, minVip: 1 },
          PERK_HALF: { title: 'Giảm 50% Dòng Viết Phạt (1 Unit)', cost: parseInt(rules.PERK_PENALTY_HALF_COST, 10) || 50000, minVip: 2 },
          PERK_ALLY: { title: 'Cứu Bồ Đồng Đội (Giảm 50% Phạt)', cost: parseInt(rules.PERK_RESCUE_ALLY_COST, 10) || 60000, minVip: 3 }
        }[pkId];
        if (!pkCfg) return { status: 'error', message: 'Đặc quyền không hợp lệ!' };
        if (pkCfg.minVip && getVipInfo(inv, rules).tier < pkCfg.minVip) return { status: 'error', message: '🔒 [' + pkCfg.title + '] dành riêng cho VIP ' + pkCfg.minVip + ' trở lên!' };
        if (pkId === 'PERK_SEAT' && eventsP.filter(function (e) { return e.type === 'PERK_VOUCHER' && e.payload.perkId === 'PERK_SEAT' && e.timeMs >= nowMs - 7 * 86400000; }).length >= 2) return { status: 'error', message: 'Tuần này lớp đã hết 2/2 suất Chọn Chỗ Ngồi VIP!' };
        if (pkId === 'PERK_HALF' && eventsP.some(function (e) { return e.type === 'PERK_VOUCHER' && e.sender === sid && e.payload.perkId === 'PERK_HALF' && e.timeMs >= nowMs - 30 * 86400000; })) return { status: 'error', message: 'Mỗi tháng chỉ được đổi tối đa 1 lần Giảm 50% dòng viết phạt!' };
        var allyId = String(params.targetId || '').trim().toUpperCase(), allyName = '';
        if (pkId === 'PERK_ALLY') {
          var sMap = PvPS16.getStudentMap(gSS); if (!allyId || allyId === sid || !sMap[allyId]) return { status: 'error', message: 'Hãy chọn đúng Mã HS người bạn muốn cứu bồ!' };
          allyName = sMap[allyId].name;
        }
        if (bal < pkCfg.cost) return { status: 'error', message: 'Không đủ ' + pkCfg.cost.toLocaleString('vi-VN') + ' Vàng!' };
        var rPk = Ledger.commitInternal_(gSS, { txId: 'PK_' + pkId + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Đổi Đặc Quyền: ' + pkCfg.title + (allyName ? (' cho ' + allyName) : ''), deltaGold: -pkCfg.cost });
        if (typeof GuardVaultS16 !== 'undefined') { GuardVaultS16.trackVipSpend(inv, Math.abs(rPk.delta || 0), nowMs); writeInv_(stuSh, f.row, sid, inv); }
        var noteP = String(params.note || '').trim().substring(0, 120), isAnonP = !!params.anonymous && pkId === 'PERK_ALLY';
        PvPS16.appendEvent(gSS, 'PERK_VOUCHER', sid, allyId || 'T11', isAnonP ? 'AN_DANH' : 'CONG_KHAI', 'PENDING_TEACHER', nowMs + 45 * 86400000, { perkId: pkId, title: pkCfg.title, cost: pkCfg.cost, studentName: sName, targetId: allyId, targetName: allyName, note: noteP, anonymous: isAnonP });
        var giverP = isAnonP ? '🕵️ Một ân nhân giấu mặt' : sName;
        if (allyId) {
          PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', allyId, isAnonP ? 'AN_DANH' : 'CONG_KHAI', 'UNREAD', nowMs + 30 * 86400000, { msg: '🤝 CỨU BỒ ĐỒNG ĐỘI', reply: giverP + ' vừa chi ' + pkCfg.cost.toLocaleString('vi-VN') + 'V đổi Phiếu Giảm 50% viết phạt tặng bạn!' + (noteP ? (' Lời nhắn: "' + noteP + '"') : '') });
          if (typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.pushAlert_(gSS, allyId, '🤝 BẠN VỪA ĐƯỢC CỨU BỒ!', giverP + ' tặng bạn Phiếu Giảm 50% viết phạt!', 'WIN');
        }
        postHotNews_(gSS, sid, '🌟 ĐẶC QUYỀN', isAnonP ? ('🕵️ Một ân nhân ẩn danh vừa chi ' + pkCfg.cost.toLocaleString('vi-VN') + 'V Cứu Bồ (-50% phạt) tặng bạn trong lớp!') : (sName + ' vừa đổi [' + pkCfg.title + ']' + (allyName ? (' tặng ' + allyName) : '') + '!'));
        return { status: 'ok', balance: rPk.balance, goldDelta: rPk.delta, message: 'Đổi thành công [' + pkCfg.title + ']! Phiếu đã gửi về bảng Admin để Thầy duyệt trao.' };
      }

      // 6. DOI NGANG VAT PHAM TU PHIEU BIET DANH TRUNG
      if (act === 'claimNickSwap') {
        var cred = parseInt(inv._nickSwapCredit, 10) || 0; if (cred <= 0) return { status: 'error', message: 'Bạn không có Tín Dụng Đổi Ngang Vật Phẩm nào!' };
        var picks = Array.isArray(params.items) ? params.items : [], cat = getSwapCatalog_(rules), tot = 0, summary = [];
        for (var i = 0; i < picks.length; i++) {
          var id = String(picks[i].id || '').toUpperCase(), qty = Math.max(0, Math.min(20, parseInt(picks[i].qty, 10) || 0));
          if (!cat[id] || qty <= 0) continue; tot += cat[id].c * qty; summary.push(cat[id].n + ' x' + qty);
        }
        if (tot <= 0) return { status: 'error', message: 'Hãy chọn ít nhất 1 vật phẩm muốn đổi!' };
        if (tot > cred) return { status: 'error', message: 'Tổng giá trị chọn vượt hạn mức phiếu (' + cred.toLocaleString('vi-VN') + 'V)!' };
        picks.forEach(function (pk) { var id = String(pk.id || '').toUpperCase(), qty = Math.max(0, Math.min(20, parseInt(pk.qty, 10) || 0)); if (cat[id] && qty > 0) inv[id] = (parseInt(inv[id], 10) || 0) + qty; });
        inv._nickSwapCredit = Math.max(0, cred - tot); if (inv._nickSwapCredit < 1200) delete inv._nickSwapCredit;
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', inventory: inv, remainingCredit: inv._nickSwapCredit || 0, message: 'Đổi ngang thành công: ' + summary.join(', ') + '!' };
      }

      // 7. BAN LAI VAT PHAM DU TRONG BALO (50% GIA SAN)
      if (act === 'sellBaloItem') {
        var sellId = String(params.itemId || '').trim().toUpperCase(), catS = getSwapCatalog_(rules);
        var sMeta = catS[sellId]; if (!sMeta) return { status: 'error', message: 'Vật phẩm này không hỗ trợ bán lại!' };
        var curQty = parseInt(inv[sellId], 10) || 0, qtySell = Math.max(1, Math.min(curQty, parseInt(params.qty, 10) || 1));
        if (curQty < 1) return { status: 'error', message: 'Balo không còn [' + sMeta.n + '] để bán!' };
        var maxDisc = Math.max(35, parseFloat(rules.VIP3_DISC_PCT) || 35, parseFloat(rules.FLASH_SALE_DISC_PCT) || 35);
        var unitRefund = Math.max(50, Math.floor((Math.round(sMeta.c * (100 - Math.min(50, maxDisc)) / 100) * 0.50) / 10) * 10), totalRefund = unitRefund * qtySell;
        inv[sellId] = curQty - qtySell; if (inv[sellId] <= 0) delete inv[sellId]; writeInv_(stuSh, f.row, sid, inv);
        var rSl = Ledger.commitInternal_(gSS, { txId: 'SELL_' + sellId + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP_SELL', description: 'Bán lại Balo: ' + sMeta.n + ' x' + qtySell, deltaGold: totalRefund });
        return { status: 'ok', balance: rSl.balance, goldDelta: rSl.delta, inventory: inv, unitRefund: unitRefund, message: 'Đã bán x' + qtySell + ' [' + sMeta.n + '] thu về +' + totalRefund.toLocaleString('vi-VN') + ' Vàng!' };
      }

      // 8. TANG QUA CHO BAN (V9.0: allowVip=false + 10% GOI QUA, CAM TANG CHIA/RUONG/BUA CONG!)
      if (act === 'giftItemToFriend') {
        var gItem = String(params.itemId || '').trim().toUpperCase(), tgId = String(params.targetId || '').trim().toUpperCase();
        if (BANNED_GIFT_IDS[gItem]) return { status: 'error', message: 'Chống rửa Vàng: Không được tặng Chìa Khóa, Rương hoặc Bùa tấn công!' };
        var gMeta = getSwapCatalog_(rules)[gItem];
        if (!gMeta) return { status: 'error', message: 'Vật phẩm này không hỗ trợ tặng bạn!' };
        if (!tgId || tgId === sid || tgId === 'T11') return { status: 'error', message: 'Hãy chọn 1 người bạn hợp lệ trong lớp!' };
        var fTg = Ledger.findStudentRow_(stuSh, tgId); if (!fTg) return { status: 'error', message: 'Không tìm thấy Mã HS người nhận!' };
        var tgName = String(fTg.data[S.NAME] || tgId);
        var prG = calcShopPrice(gMeta.c, rules, inv, { allowVip: false, allowFlash: false });
        var wrapFee = Math.max(100, Math.round(prG.finalPrice * 0.10)), totalCost = prG.finalPrice + wrapFee;
        if (bal < totalCost) return { status: 'error', message: 'Không đủ ' + totalCost.toLocaleString('vi-VN') + ' Vàng (giá gốc + 10% phí đóng gói)!' };
        var rGf = Ledger.commitInternal_(gSS, { txId: 'GIFT_' + gItem + '_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Tặng [' + gMeta.n + '] cho ' + tgName + ' (0 giảm VIP + 10% gói)', deltaGold: -totalCost });
        if (typeof GuardVaultS16 !== 'undefined') { GuardVaultS16.trackVipSpend(inv, Math.abs(rGf.delta || 0), nowMs); writeInv_(stuSh, f.row, sid, inv); }
        StudyS16.modifyInvInLock(gSS, tgId, gItem, 1);
        var noteG = String(params.note || 'Chúc bạn học tốt đạt 10 điểm nhé!').trim().substring(0, 80), isAnonG = !!params.anonymous;
        var giverG = isAnonG ? '🕵️ Một ân nhân giấu mặt' : sName;
        PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', tgId, isAnonG ? 'AN_DANH' : 'CONG_KHAI', 'UNREAD', nowMs + 30 * 86400000, { msg: isAnonG ? '🎁 QUÀ TẶNG BÍ ẨN' : ('🎁 QUÀ TẶNG TỪ ' + sName.toUpperCase()), reply: giverG + ' vừa mua tặng 1 [' + gMeta.n + '] cất vào Balo của bạn! Lời nhắn: "' + noteG + '"' });
        if (typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.pushAlert_(gSS, tgId, '🎁 NHẬN QUÀ TẶNG!', giverG + ' tặng bạn 1 [' + gMeta.n + ']! Lời nhắn: "' + noteG + '"', 'WIN');
        postHotNews_(gSS, sid, '🎁 QUÀ TẶNG', isAnonG ? ('🕵️ Một ân nhân ẩn danh vừa tặng [' + gMeta.n + '] cho 1 bạn trong lớp!') : (sName + ' vừa tặng [' + gMeta.n + '] cho ' + tgName + '!'));
        return { status: 'ok', balance: rGf.balance, goldDelta: rGf.delta, message: 'Đã gói & gửi tặng 1 [' + gMeta.n + '] tới Balo của ' + tgName + ' (-' + totalCost.toLocaleString('vi-VN') + 'V)!' };
      }
      return { status: 'error', message: 'Không hỗ trợ economyAction: ' + act };
    }, 12000);
  }

  function adminListPerks(grade) {
    var gSS = CoreHub.getGradeSS(grade), events = PvPS16.readEvents(gSS);
    var vouchers = events.filter(function (e) { return e.type === 'PERK_VOUCHER'; }).reverse().slice(0, 40).map(function (e) {
      return { eventId: e.id, time: e.timeStr, studentId: e.sender, studentName: e.payload.studentName || e.sender, perkId: e.payload.perkId, title: e.payload.title, cost: e.payload.cost, targetName: e.payload.targetName || '', note: e.payload.note || '', state: e.state };
    });
    var bids = events.filter(function (e) { return e.type === 'AUCTION_BID' && e.state === 'ACTIVE'; }).map(function (e) {
      return { eventId: e.id, time: e.timeStr, studentId: e.sender, studentName: e.payload.studentName || e.sender, amount: parseInt(e.payload.amount, 10) || 0 };
    }).sort(function (a, b) { return b.amount - a.amount; });
    return { status: 'ok', vouchers: vouchers, bids: bids };
  }
  function adminApprovePerk(grade, eventId) {
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), ev = PvPS16.readEvents(gSS).find(function (e) { return e.id === eventId && e.type === 'PERK_VOUCHER'; });
      if (!ev) return { status: 'error', message: 'Không tìm thấy phiếu đặc quyền!' };
      PvPS16.updateEvent(gSS, ev.rowNum, 'APPROVED', null, Object.assign(ev.payload, { approvedAt: CoreHub.formatDateVN(CoreHub.nowVN(), true) }));
      PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', ev.sender, 'CONG_KHAI', 'UNREAD', Date.now() + 30 * 86400000, { msg: 'DUYỆT ĐẶC QUYỀN', reply: 'Thầy đã duyệt & xác nhận trao [' + (ev.payload.title || 'Đặc quyền') + '] cho bạn!' });
      return { status: 'ok', message: 'Đã duyệt & gửi thư xác nhận cho ' + (ev.payload.studentName || ev.sender) + '!' };
    }, 10000);
  }
  function adminSettleAuction(grade) {
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), bids = PvPS16.readEvents(gSS).filter(function (e) { return e.type === 'AUCTION_BID' && e.state === 'ACTIVE'; }).sort(function (a, b) { return (parseInt(b.payload.amount, 10) || 0) - (parseInt(a.payload.amount, 10) || 0); });
      if (!bids.length) return { status: 'error', message: 'Chưa có phiếu Đấu Giá Kín nào đang mở!' };
      var win = bids[0], winAmt = parseInt(win.payload.amount, 10) || 0, winName = win.payload.studentName || win.sender;
      PvPS16.updateEvent(gSS, win.rowNum, 'WON', null, win.payload);
      PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', win.sender, 'CONG_KHAI', 'UNREAD', Date.now() + 30 * 86400000, { msg: 'TRÚNG ĐẤU GIÁ KÍN', reply: 'CHÚC MỪNG! Bạn đã thắng Đấu Giá Kín tháng này với mức ' + winAmt.toLocaleString('vi-VN') + ' Vàng!' });
      postHotNews_(gSS, win.sender, '🔨 ĐẤU GIÁ', winName + ' vừa thắng Đấu Giá Kín cuối tháng với mức ' + winAmt.toLocaleString('vi-VN') + 'V!');
      var refunded = 0;
      for (var i = 1; i < bids.length; i++) {
        var b = bids[i], back = Math.round((parseInt(b.payload.amount, 10) || 0) * 0.9);
        if (back > 0) Ledger.commitInternal_(gSS, { txId: 'AUCRF_' + b.id, studentId: b.sender, category: 'AUCTION_REFUND', description: 'Hoàn 90% Đấu Giá Kín (đốt 10% phí)', deltaGold: back });
        PvPS16.updateEvent(gSS, b.rowNum, 'REFUNDED_90', null, b.payload); refunded++;
      }
      return { status: 'ok', winner: winName, winAmount: winAmt, refundedCount: refunded, message: 'ĐÃ CHỐT ĐẤU GIÁ! Người thắng: ' + winName + ' (' + winAmt.toLocaleString('vi-VN') + 'V) | Đã hoàn 90% cho ' + refunded + ' bạn khác!' };
    }, 15000);
  }

  return {
    getVipInfo: getVipInfo, calcShopPrice: calcShopPrice, handleAction: handleAction,
    adminListPerks: adminListPerks, adminApprovePerk: adminApprovePerk, adminSettleAuction: adminSettleAuction
  };
})();
