// =========================================================================
// FILE: 04D_Balo_Buy_Use.gs | S16 V9.0
// MO TA: 1. Mua-Cat-Balo thong nhat cho 14 Bua Ngu Hanh (cam PvP o Khoi 6).
//        2. 3 Sieu Ghep 3 chuan V9.0 (An Thien Dinh, Phap Dinh, Than Giap 3N).
//        3. Nhat Ky Ca Nhan 72H (30 dong, 2 chieu, xoa Ke Giau Mat sau khi soi,
//           GIAU trang thai lo mat o ATK_OUT de bao ve gia tri Bua Mat Tham).
// =========================================================================

var BaloShopS16 = (function () {
  var PVP_ONLY_IDS = { SP_KIM1: 1, SP_BREAK: 1, SP_KIM2: 1, SP_REFLECT7D: 1, SP_THUY1: 1, SP_SPY_CHECK: 1, PEACE_1D: 1, PEACE_3D: 1, PEACE_7D: 1, PEACE_14D: 1, SP_THO1: 1 };

  function getCatalog_(rules) {
    var r = rules || {};
    return {
      SP_KIM1: { n: 'Bùa Kim - Rút Vàng', c: parseInt(r.SP_KIM1_COST, 10) || 2000, onKey: 'SP_KIM1_ON' },
      SP_KIM2: { n: 'Bùa Kim - Phản Đòn (1 lần)', c: parseInt(r.SP_KIM2_COST, 10) || 2000, onKey: 'SP_KIM2_ON', maxDay: 2 },
      SP_KIM3: { n: 'Bùa Kim - Nhân Điểm 10', c: parseInt(r.SP_KIM3_COST, 10) || 2000, onKey: 'SP_KIM3_ON' },
      SP_MOC1: { n: 'Bùa Mộc - Học Chung 48h', c: parseInt(r.SP_MOC1_COST, 10) || 2000, onKey: 'SP_MOC1_ON' },
      SP_MOC2: { n: 'Bùa Mộc - Cứu Bạn Sổ Đen', c: parseInt(r.SP_MOC2_COST, 10) || 2400, onKey: 'SP_MOC2_ON', allowVip: false },
      SP_MOC3: { n: 'Mộc Linh Khai Ngục (cũ)', c: parseInt(r.SP_MOC3_COST, 10) || 1200, onKey: 'SP_MOC3_ON' },
      SP_THUY1: { n: 'Bùa Thủy - Soi Mặt', c: parseInt(r.SP_THUY1_COST, 10) || 2000, onKey: 'SP_THUY1_ON' },
      SP_THUY2: { n: 'Thủy Nguyệt Thiên Nhãn (cũ)', c: parseInt(r.SP_THUY2_COST, 10) || 1200, onKey: 'SP_THUY2_ON' },
      SP_THUY3: { n: 'Bùa Thủy - Hoãn Thuế 72h', c: parseInt(r.SP_THUY3_COST, 10) || 2000, onKey: 'SP_THUY3_ON' },
      SP_HOA1: { n: 'Bùa Hỏa - Thách Đấu 1v1', c: parseInt(r.SP_HOA1_COST, 10) || 3000, onKey: 'SP_HOA1_ON', allowVip: false },
      SP_HOA2: { n: 'Bùa Hỏa - Giữ Chuỗi L1', c: parseInt(r.SP_HOA2_COST, 10) || 2400, onKey: 'SP_HOA2_ON' },
      SP_HOA3: { n: 'Bùa Hỏa - Loa Toàn Khối 48h', c: parseInt(r.SP_HOA3_COST, 10) || 7000, onKey: 'SP_HOA3_ON' },
      SP_THO1: { n: 'Bùa Thổ - Ẩn Thân 72h', c: parseInt(r.SP_THO1_COST, 10) || 9600, onKey: 'SP_THO1_ON' },
      SP_THO2: { n: 'Bùa Thổ - Hóa Hình 24h', c: parseInt(r.SP_THO2_COST, 10) || 2400, onKey: 'SP_THO2_ON' },
      SP_THO3: { n: 'Bùa Thổ - Thêm 45 Giây', c: parseInt(r.SP_THO3_COST, 10) || 2000, onKey: 'SP_THO3_ON' },
      PEACE_1D: { n: 'Bùa Thổ - Bình An 1N (2 Giáp)', c: parseInt(r.PEACE_1D_COST, 10) || 2500 },
      PEACE_3D: { n: 'Bùa Thổ - Bình An 3N (3 Giáp)', c: parseInt(r.PEACE_3D_COST, 10) || 6000 },
      PEACE_7D: { n: 'Bùa Thổ - Bình An 7N (5 Giáp)', c: parseInt(r.PEACE_7D_COST, 10) || 12000, minVip: 1 },
      SP_REFLECT7D: { n: 'Gói Phản Đòn 7N (4 lần)', c: parseInt(r.SP_REFLECT7D_COST, 10) || 16000, minVip: 2 },
      SP_BREAK: { n: 'Bùa Kim - Rút Vàng (Phá Giáp)', c: parseInt(r.SP_KIM1_COST, 10) || 2000, onKey: 'SP_KIM1_ON' },
      SP_SPY_CHECK: { n: 'Bùa Thủy - Mật Thám', c: parseInt(r.SP_SPY_CHECK_COST, 10) || 1600 }
    };
  }

  function buyIntoBalo(gSS, sid, me, rules, rawItemId, grade) {
    var itemId = String(rawItemId || '').trim().toUpperCase();
    if (itemId === 'SP_BREAK') itemId = 'SP_KIM1';
    var meta = getCatalog_(rules)[itemId];
    if (!meta) return { status: 'error', message: 'Vật phẩm không hợp lệ: ' + itemId };
    var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade || 'SANDBOX') : true;
    if (!pvpOn && PVP_ONLY_IDS[itemId]) return { status: 'error', message: '🕊️ Khối 6 đang bật Chế Độ Hòa Bình — không bán bùa PvP công/thủ!' };
    if (meta.onKey && !Number(rules[meta.onKey])) return { status: 'error', message: 'Vật phẩm [' + meta.n + '] đang tạm đóng!' };
    var myVip = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(me.inv, rules).tier : 0;
    if (meta.minVip && myVip < meta.minVip) return { status: 'error', message: '🔒 [' + meta.n + '] chỉ dành cho VIP ' + meta.minVip + ' trở lên!' };
    var dK = CoreHub.todayKeyCompact(), bcKey = '_db_' + itemId + '_' + dK;
    if (meta.maxDay && (parseInt(me.inv[bcKey], 10) || 0) >= meta.maxDay) return { status: 'error', message: 'Món [' + meta.n + '] chỉ mua tối đa ' + meta.maxDay + ' lần/ngày!' };
    var baseC = (itemId === 'SP_HOA1' && !pvpOn) ? (parseInt(rules.SP_HOA1_G6_COST, 10) || 1000) : meta.c;
    var pr = (typeof EconomyS16 !== 'undefined' && EconomyS16.calcShopPrice)
      ? EconomyS16.calcShopPrice(baseC, rules, me.inv, { allowVip: meta.allowVip !== false, allowFlash: meta.allowVip !== false, itemId: itemId })
      : { finalPrice: baseC, discPct: 0, usedFlash: false };
    if (me.gold < pr.finalPrice) return { status: 'error', message: 'Không đủ ' + pr.finalPrice.toLocaleString('vi-VN') + ' Vàng!' };
    var rBuy = Ledger.commitInternal_(gSS, {
      txId: 'BUYB_' + itemId + '_' + sid + '_' + Date.now(), studentId: sid, category: 'SHOP',
      description: 'Mua cất Balo: ' + meta.n + (pr.discPct ? (' (-' + pr.discPct + '%)') : ''), deltaGold: -pr.finalPrice
    });
    var invRes = StudyS16.modifyInvInLock(gSS, sid, itemId, 1);
    var inv = invRes.inv || {}, dirty = false;
    if (meta.maxDay) { inv[bcKey] = (parseInt(inv[bcKey], 10) || 0) + 1; dirty = true; }
    if (pr.usedFlash && pr.flashKey) { inv[pr.flashKey] = 1; dirty = true; }
    var tyM = (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.trackVipSpend(inv, Math.abs(rBuy.delta || 0), Date.now()) : '';
    if (tyM || dirty) CoreHub.safeWriteVault(gSS.getSheetByName('Students'), me.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(inv), sid + '_INV');
    return {
      status: 'ok', balance: rBuy.balance, goldDelta: rBuy.delta, inventory: inv,
      message: '🎒 Đã mua [' + meta.n + '] (-' + pr.finalPrice.toLocaleString('vi-VN') + 'V) cất vào Balo!' + (tyM ? (' ' + tyM) : '')
    };
  }

  function consumeOrCharge(gSS, sid, me, itemId, cost, txId, desc, fromBalo) {
    if (fromBalo) {
      var used = StudyS16.modifyInvInLock(gSS, sid, itemId, -1);
      if (!used.ok) return { ok: false, message: 'Balo không còn vật phẩm [' + itemId + ']! Hãy ghé Chợ Đen mua thêm nhé.' };
      return { ok: true, balance: me.gold, delta: 0, usedBalo: true, inventory: used.inv };
    }
    var c = Number(cost); if (!isFinite(c) || c < 0 || c > 1000000000) throw new Error('Giá vật phẩm không hợp lệ.'); c = Math.round(c);
    if (me.gold < c) return { ok: false, message: 'Không đủ ' + c.toLocaleString('vi-VN') + ' Vàng!' };
    var r = Ledger.commitInternal_(gSS, { txId: txId, studentId: sid, category: 'SHOP', description: desc, deltaGold: -c });
    var invNow = me.inv || {};
    if (typeof GuardVaultS16 !== 'undefined') {
      GuardVaultS16.trackVipSpend(invNow, Math.abs(r.delta || 0), Date.now());
      CoreHub.safeWriteVault(gSS.getSheetByName('Students'), me.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(invNow), sid + '_INV');
    }
    return { ok: true, balance: r.balance, delta: r.delta, usedBalo: false, inventory: invNow };
  }

  function getSuperComboRecipes_() {
    return {
      C_TEN: {
        outId: 'COMBO_TEN', outName: '👑 Ấn Thiên Đỉnh (Siêu Ghép 3)',
        slots: [['ITM1'], ['SP_KIM3'], ['SP_HOA2']],
        powerNote: '+25% tổng Vàng Thi L1 (trần +4.500V) + cứu 2 câu giữ Combo + đạt >= 9.5đ tặng 1 🟡 Rương Nhiệm Vụ + 1 🗝️ Chìa Khóa!'
      },
      C_REV: {
        outId: 'COMBO_REV', outName: '⚖️ Pháp Đỉnh (Siêu Ghép 3)',
        slots: [['ITM3'], ['LOUPE'], ['SP_THUY3', 'SP_THUY2']],
        powerNote: 'Đỡ 5 đòn sai Sổ Đen 0 mất Vàng + 5 lượt soi gợi ý + thưởng sửa đúng nâng lên +600V/từ & +1 lượt Phục Thù!'
      },
      C_PVP: {
        outId: 'COMBO_PVP', outName: '⚔️ Thần Giáp 3N (Siêu Ghép 3)',
        slots: [['PEACE_3D', 'PEACE_7D', 'PEACE_1D'], ['SP_KIM2'], ['SP_THUY3', 'SP_THO1', 'SP_REFLECT7D']],
        powerNote: '4/5 Lớp Giáp Chí Tôn (85% chặn trong 72h) + 2 lần Phản Đòn Chí Tôn (+3.740V & tự hồi +1 Giáp) + Miễn Thuế Sổ Đen 72h!'
      }
    };
  }

  function craftComboItem(gSS, sid, me, rules, rawComboId) {
    var cid = String(rawComboId || '').trim().toUpperCase(), rec = getSuperComboRecipes_()[cid];
    if (!rec) return { status: 'error', message: 'Mã Bộ Siêu Ghép 3 không hợp lệ!' };
    var stuSh = gSS.getSheetByName('Students'), inv = Object.assign({}, me.inv || {}), picked = [];
    for (var i = 0; i < rec.slots.length; i++) {
      var opts = rec.slots[i], foundKey = '';
      for (var j = 0; j < opts.length; j++) if ((parseInt(inv[opts[j]], 10) || 0) >= 1) { foundKey = opts[j]; break; }
      if (!foundKey) return { status: 'error', message: 'Balo chưa đủ cả 3 mảnh nguyên liệu để ghép [' + rec.outName + ']! Hãy mua nốt mảnh còn thiếu ở Chợ Đen nhé.' };
      picked.push(foundKey);
    }
    picked.forEach(function (k) { inv[k] = Math.max(0, (parseInt(inv[k], 10) || 0) - 1); if (inv[k] <= 0) delete inv[k]; });
    inv[rec.outId] = (parseInt(inv[rec.outId], 10) || 0) + 1;
    CoreHub.safeWriteVault(stuSh, me.row, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(inv), sid + '_INV');
    var nowC = Date.now();
    try {
      Ledger.commitInternal_(gSS, { txId: 'CRAFT_' + cid + '_' + sid + '_' + nowC, studentId: sid, category: 'CRAFT', description: 'Ghép Siêu Combo: ' + rec.outName + ' (' + picked.join(' + ') + ')', deltaGold: 0 });
      PvPS16.appendEvent(gSS, 'CRAFT_COMBO', sid, sid, 'CONG_KHAI', 'DONE', nowC + 90 * 86400000, { craftedId: rec.outId, craftedName: rec.outName, consumed: picked });
      PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowC + 48 * 3600000, { tag: '✨ RÈN THẦN KHÍ', msg: me.name + ' vừa ghép thành công [' + rec.outName + ']!' });
    } catch (e) {}
    return { status: 'ok', craftedId: rec.outId, craftedName: rec.outName, consumed: picked, balance: me.gold, inventory: inv, message: '🔥 GHÉP THÀNH CÔNG 1 [' + rec.outName + ']!\n' + rec.powerNote };
  }

  function useSuperComboPvp(gSS, sid, me, events, rules, grade) {
    var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade || 'SANDBOX') : true;
    if (!pvpOn) return { status: 'error', message: '🕊️ Khối 6 Hòa Bình không cần kích hoạt Thần Giáp PvP!' };
    var used = StudyS16.modifyInvInLock(gSS, sid, 'COMBO_PVP', -1);
    if (!used.ok) return { status: 'error', message: 'Balo chưa có [⚔️ Thần Giáp 3N]! Hãy ghép từ Bình An 3N + Phản Đòn + Hoãn Thuế 72h nhé.' };
    var nowMs = Date.now(), hrs = 72;
    events.forEach(function (e) {
      if (e.type === 'PEACE_SHIELD' && e.target === sid && e.state === 'ACTIVE') PvPS16.updateEvent(gSS, e.rowNum, 'REPLACED', null, e.payload);
      if (e.type === 'REFLECT_7D' && e.target === sid && e.state === 'ACTIVE') PvPS16.updateEvent(gSS, e.rowNum, 'REPLACED', null, e.payload);
    });
    // 4/5 Giap 85% + 2 Phan Don Chi Ton (phat 4.400 -> +3.740V & 660V vao Hu, hoi +1 Giap) + Mien Thue 72h
    PvPS16.appendEvent(gSS, 'PEACE_SHIELD', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + hrs * 3600000, { tier: 'COMBO_PVP', hp: 4, maxHp: 5, blockPct: 85 });
    PvPS16.appendEvent(gSS, 'SP_THUY3', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + hrs * 3600000, { fromSuperCombo: true });
    PvPS16.appendEvent(gSS, 'REFLECT_7D', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + hrs * 3600000, { studentName: me.name, charges: 2, maxCharges: 2, superBonus: 4400 });
    try {
      Ledger.commitInternal_(gSS, { txId: 'USE_CPVP_' + sid + '_' + nowMs, studentId: sid, category: 'CRAFT', description: 'Kích hoạt [⚔️ Thần Giáp 3N] (4/5 Giáp 85% + 2 Phản Đòn +3.740V + Miễn Thuế 72h)', deltaGold: 0 });
      PvPS16.appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, { tag: '⚔️ THẦN GIÁP 3N', msg: me.name + ' vừa khoác [⚔️ Thần Giáp 3N]: 4/5 Giáp 85% + 2 Phản Đòn Chí Tôn + Miễn Thuế 72h!' });
    } catch (e) {}
    return { status: 'ok', balance: me.gold, goldDelta: 0, inventory: used.inv, message: '⚔️ ĐÃ KHOÁC [THẦN GIÁP 3N] (72 GIỜ)!\n• 4/5 Lớp Giáp Chí Tôn (chặn 85%).\n• 2 lần Phản Đòn Chí Tôn (+3.740V & tự hồi +1 Giáp).\n• Đóng băng 100% Thuế Sổ Đen 72 giờ!' };
  }

  // NHAT KY CA NHAN (72H): Du 2 chieu 30 dong, xoa Ke Giau Mat sau khi soi, GIAU trang thai lo mat o ATK_OUT!
  function buildPersonalLog72h(events, stuMap, sid, nowMs, h72) {
    var out = [];
    (events || []).forEach(function (e) {
      if (!e.timeMs || e.timeMs < h72) return;
      var remH = Math.max(1, Math.ceil(((e.timeMs + 72 * 3600000) - nowMs) / 3600000));
      if (e.target === sid && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK' || e.type === 'SP_THO2')) {
        var isHid = (e.anon === 'AN_DANH'), sNmIn = (stuMap[e.sender] && stuMap[e.sender].name) || e.sender;
        var baseMsg = String(e.payload.victimMsg || 'Đã tấn công bạn!');
        if (!isHid) baseMsg = baseMsg.replace(/Kẻ Giấu Mặt/g, sNmIn);
        out.push({ kind: 'ATK_IN', time: e.timeStr, remH: remH, revealed: !isHid, senderId: isHid ? '' : e.sender, senderName: isHid ? 'Kẻ Giấu Mặt' : sNmIn, canRetaliate: (!isHid && e.type !== 'SP_THO2'), tag: isHid ? '🕵️ BỊ ĐÁNH LÉN (ẨN DANH)' : ('👁️ ĐÃ VẠCH MẶT: ' + sNmIn), txt: baseMsg });
      } else if (e.sender === sid && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK')) {
        var tgNm = (stuMap[e.target] && stuMap[e.target].name) || e.target;
        var stL = e.anon === 'WIPED_24H' ? '💨 Đã Xóa Dấu 24h' : '🕵️ Đã phóng (dùng Mật Thám để kiểm tra lộ mặt)';
        out.push({ kind: 'ATK_OUT', time: e.timeStr, remH: remH, targetId: e.target, tag: '🗡️ PHI VỤ → ' + tgNm, txt: 'Bùa Kim - Rút Vàng · ' + stL });
      } else if (e.target === sid && e.type === 'PERK_VOUCHER' && e.payload.perkId === 'PERK_ALLY') {
        var gNm = (e.anon === 'AN_DANH' || e.payload.anonymous) ? '🕵️ Ân nhân giấu mặt' : (e.payload.studentName || 'Đồng môn');
        out.push({ kind: 'GIFT', time: e.timeStr, remH: remH, tag: '🤝 ĐƯỢC CỨU BỒ', txt: gNm + ' đã chi ' + (parseInt(e.payload.cost, 10) || 60000).toLocaleString('vi-VN') + 'V giảm 50% phạt tặng bạn!' });
      } else if (e.target === sid && e.type === 'MAIL_INBOX' && /QUÀ TẶNG|LÌ XÌ|CỨU BỒ|CỨU BẠN|CỨU VIỆN/i.test(String(e.payload.msg || ''))) {
        out.push({ kind: 'GIFT', time: e.timeStr, remH: remH, tag: String(e.payload.msg || '🎁 QUÀ TẶNG').slice(0, 26), txt: String(e.payload.reply || '') });
      } else if (e.target === sid && e.type === 'CRAFT_COMBO') {
        out.push({ kind: 'WIN', time: e.timeStr, remH: remH, tag: '🔥 RÈN SIÊU COMBO', txt: 'Đã ghép [' + (e.payload.craftedName || e.payload.craftedId) + '] từ ' + (e.payload.consumed || []).join(' + ') });
      } else if (e.target === sid && e.type === 'PVP_ALERT') {
        out.push({ kind: e.payload.kind === 'WIN' ? 'WIN' : 'SOS', time: e.timeStr, remH: remH, tag: e.payload.title || '⚡ THÔNG BÁO', txt: e.payload.body || '' });
      }
    });
    return out.reverse().slice(0, 30);
  }
  return { buyIntoBalo: buyIntoBalo, consumeOrCharge: consumeOrCharge, craftComboItem: craftComboItem, useSuperComboPvp: useSuperComboPvp, buildPersonalLog72h: buildPersonalLog72h };
})();
