// =========================================================================
// FILE: 05_Community_Recovery.gs | S16 V9.0
// MO TA: 1. Loi Dai 1v1 (3k/ben, 0 giam VIP -> thang +5.1k, 900V vao Tu Bao Bon;
//           Khoi 6 Hoa Binh: Giao Luu Dau Tri 1v1 1k/ben -> thang +1.7k, 300V vao Hu).
//           Khoa cap 24h tach rieng cho 1v1.
//        2. Mua Li Xi Kien Thuc, Bang SOS, Hom Thu 2 chieu, Thien Co Bang, An Xa.
// =========================================================================

var CommunityS16 = (function () {
  function pickVocabWords_(gSS, count) {
    var sh = gSS.getSheetByName('VocabBank'), B = COL_MAP.BANK, hk2 = [], all = [], fb = [];
    var semStart = parseInt(SchemaManager.readGradeConfig(gSS).SEMESTER_START_UNIT, 10) || 7;
    if (sh && sh.getLastRow() >= 2) {
      var vals = sh.getDataRange().getValues();
      for (var i = 1; i < vals.length; i++) {
        var tp = String(vals[i][B.TYPE] || 'vocab').trim().toLowerCase(), uN = parseInt(vals[i][B.UNIT], 10) || 1;
        var vn = String(vals[i][B.VN] || '').replace(/[\*~]/g, '').trim(), enRaw = String(vals[i][B.EN] || '').replace(/[\*~]/g, '').trim();
        if (!vn || !enRaw) continue;
        var enClean = enRaw.split('|')[0].replace(/^[a-z]+:\s*/i, '').trim();
        var it = { vn: vn, en: enClean, meaning: String(vals[i][B.MEANING] || '').trim() };
        if ((tp === 'vocab' || tp === 'tv' || tp.indexOf('voc') > -1) && enRaw.indexOf('|') === -1) { all.push(it); if (uN >= semStart) hk2.push(it); }
        else if (enClean) fb.push(it);
      }
    }
    var pool = hk2.length >= count ? hk2 : (all.length >= count ? all : (fb.length >= count ? fb : all.concat(fb)));
    if (!pool.length) pool = [{ vn: 'Nghệ nhân', en: 'artisan', meaning: 'Thợ thủ công' }, { vn: 'Di sản', en: 'heritage', meaning: 'Di sản văn hóa' }, { vn: 'Cộng đồng', en: 'community', meaning: 'Cộng đồng' }];
    var out = [], used = {};
    for (var k = 0; k < count && Object.keys(used).length < pool.length; k++) {
      var idx = Math.floor(Math.random() * pool.length);
      if (!used[idx]) { used[idx] = true; out.push(pool[idx]); }
    }
    return out;
  }

  function handleAction(grade, params) {
    var act = String(params.action || '');
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), rules = SchemaManager.readGlobalRules(false);
      var stuMap = PvPS16.getStudentMap(gSS), sid = String(params.studentId || '').trim().toUpperCase(), me = stuMap[sid];
      var events = PvPS16.readEvents(gSS), nowMs = Date.now();
      if (!me) return { status: 'error', message: 'Tài khoản Học sinh không hợp lệ!' };

      if (act === 'sendMail') {
        var txt = String(params.message || '').trim().substring(0, 400);
        if (!txt) return { status: 'error', message: 'Nội dung thư đang trống!' };
        PvPS16.appendEvent(gSS, 'MAIL_INBOX', sid, 'T11', 'CONG_KHAI', 'UNREAD', nowMs + 30 * 86400000, { msg: txt, reply: '' });
        return { status: 'ok', message: 'Đã gửi Mật Thư tới Thầy!' };
      }
      if (act === 'markMailSeen') {
        events.forEach(function (e) { if (e.type === 'MAIL_INBOX' && e.target === sid && e.state === 'UNREAD') PvPS16.updateEvent(gSS, e.rowNum, 'READ', null, null); });
        return { status: 'ok' };
      }
      if (PvPS16.isExamLocked(grade) && act !== 'startAmnesty' && act !== 'claimAmnesty' && act !== 'postSos') {
        return { status: 'error', message: 'Đang bật Khóa Tuần Thi! Tạm dừng Lôi Đài & Trò chơi.' };
      }

      // 1. LOI DAI 1V1 (7-9: 3.000V -> +5.100V & 900V Hu | KHOI 6: Giao Luu Dau Tri 1.000V -> +1.700V & 300V Hu)
      if (act === 'createDuel') {
        if (!Number(rules.PVP_MASTER_ON) || !Number(rules.SP_HOA1_ON)) return { status: 'error', message: 'Lôi Đài 1v1 đang tạm đóng!' };
        if (PvPS16.hasOverdueDeadline(gSS, sid, rules)) return { status: 'error', message: 'Hoàn thành bài quá hạn Deadline trước khi khiêu chiến!' };
        var tid = String(params.targetId || '').trim().toUpperCase(), tg = stuMap[tid];
        if (!tg || tid === sid) return { status: 'error', message: 'Chọn 1 đối thủ hợp lệ!' };
        var lockH = parseInt(rules.PVP_PAIR_LOCK_HOURS, 10) || 24;
        if (PvPS16.hasPairLock(events, sid, tid, lockH, nowMs, 'DUEL')) return { status: 'error', message: 'Hai bạn đã thi đấu 1v1 trong ' + lockH + 'h qua!' };
        var words = pickVocabWords_(gSS, parseInt(rules.SP_HOA1_WORDS, 10) || 5);
        if (!words.length) return { status: 'error', message: 'VocabBank chưa có đủ từ vựng!' };
        var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade) : (CoreHub.normalizeGrade(grade) !== '6');
        var duelTitle = pvpOn ? '⚔️ Thách Đấu 1v1' : '🎓 Giao Lưu Đấu Trí 1v1';
        var feeSide = pvpOn ? (parseInt(rules.SP_HOA1_COST, 10) || 3000) : (parseInt(rules.SP_HOA1_G6_COST, 10) || 1000);
        var taxPct = parseFloat(rules.PVP_TAX_BURN_PCT); if (isNaN(taxPct)) taxPct = 15;
        var taxPool = Math.round(feeSide * 2 * taxPct / 100), prizeAmt = feeSide * 2 - taxPool;
        var rC = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_HOA1', feeSide, 'DUELC_' + sid + '_' + nowMs, 'Tham gia ' + duelTitle + ' (0 giảm VIP)', !!params.fromBalo);
        if (!rC.ok) return { status: 'error', message: rC.message };
        var evId = PvPS16.appendEvent(gSS, 'DUEL_1V1', sid, tid, params.anonymous ? 'AN_DANH' : 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, {
          stage: 'WAIT_CHALLENGER', title: duelTitle, words: words, costA: Math.abs(rC.delta || 0), paidItem: rC.usedBalo ? 'SP_HOA1' : '', startedA: nowMs,
          joinCost: feeSide, prize: prizeAmt, taxToPool: taxPool,
          victimMsg: (params.anonymous ? 'Kẻ Giấu Mặt' : me.name) + ' gửi lời mời ' + duelTitle + ' (' + words.length + ' từ · giải +' + prizeAmt.toLocaleString('vi-VN') + 'V)!'
        });
        return { status: 'ok', eventId: evId, title: duelTitle, balance: rC.balance, goldDelta: rC.delta, inventory: rC.inventory, words: words.map(function (w) { return { vn: w.vn, meaning: w.meaning }; }) };
      }
      if (act === 'submitDuelChallenger') {
        var evC = events.find(function (e) { return e.type === 'DUEL_1V1' && e.expMs > nowMs && e.id === params.eventId && e.sender === sid && e.state === 'ACTIVE' && e.payload.stage === 'WAIT_CHALLENGER'; });
        if (!evC) return { status: 'error', message: 'Không tìm thấy kèo chờ nộp!' };
        var ansA = Array.isArray(params.answers) ? params.answers : [], scA = 0;
        (evC.payload.words || []).forEach(function (w, i) { if (StudyS16.matchSmartAnswer(ansA[i], w.en)) scA++; });
        evC.payload.scoreA = scA; evC.payload.secA = Math.max(1, Math.round((nowMs - (evC.payload.startedA || evC.timeMs)) / 1000)); evC.payload.stage = 'WAIT_VICTIM';
        PvPS16.updateEvent(gSS, evC.rowNum, 'ACTIVE', null, evC.payload);
        return { status: 'ok', score: scA, total: (evC.payload.words || []).length, message: 'Bạn đạt ' + scA + '/' + evC.payload.words.length + ' câu! Lời mời đã gửi đi!' };
      }
      if (act === 'acceptDuel') {
        var evV = events.find(function (e) { return e.type === 'DUEL_1V1' && e.expMs > nowMs && e.id === params.eventId && e.target === sid && e.state === 'ACTIVE' && e.payload.stage === 'WAIT_VICTIM'; });
        if (!evV) return { status: 'error', message: 'Chiến Thư đã hết hạn!' };
        var jCost = parseInt(evV.payload.joinCost, 10) || parseInt(rules.SP_HOA1_JOIN, 10) || 3000;
        if (me.gold < jCost) return { status: 'error', message: 'Cần ' + jCost.toLocaleString('vi-VN') + ' Vàng để nhận đấu!' };
        var rJ = Ledger.commitInternal_(gSS, { txId: 'DUELJ_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Nhận lời ' + (evV.payload.title || 'Lôi Đài 1v1'), deltaGold: -jCost });
        evV.payload.startedB = nowMs; evV.payload.stage = 'VICTIM_PLAYING'; PvPS16.updateEvent(gSS, evV.rowNum, 'ACTIVE', null, evV.payload);
        return { status: 'ok', eventId: evV.id, balance: rJ.balance, goldDelta: rJ.delta, words: (evV.payload.words || []).map(function (w) { return { vn: w.vn, meaning: w.meaning }; }) };
      }
      if (act === 'submitDuelVictim') {
        var evF = events.find(function (e) { return e.type === 'DUEL_1V1' && e.expMs > nowMs && e.id === params.eventId && e.target === sid && e.state === 'ACTIVE' && e.payload.stage === 'VICTIM_PLAYING'; });
        if (!evF) return { status: 'error', message: 'Không tìm thấy trận đấu đang thi!' };
        var ansB = Array.isArray(params.answers) ? params.answers : [], scB = 0;
        (evF.payload.words || []).forEach(function (w, i) { if (StudyS16.matchSmartAnswer(ansB[i], w.en)) scB++; });
        var secB = Math.max(1, Math.round((nowMs - (evF.payload.startedB || evF.timeMs)) / 1000)), scA2 = evF.payload.scoreA || 0, secA2 = evF.payload.secA || 60;
        var vWon = (scB > scA2) || (scB === scA2 && secB < secA2), winId = vWon ? sid : evF.sender;
        var prize = parseInt(evF.payload.prize, 10) || parseInt(rules.SP_HOA1_PRIZE, 10) || 5100;
        var taxP = parseInt(evF.payload.taxToPool, 10) || Math.round((parseInt(evF.payload.joinCost, 10) || 3000) * 2 * 0.15);
        var newBal = me.gold;
        if (stuMap[winId]) {
          var rW = Ledger.commitInternal_(gSS, { txId: 'DUELW_' + evF.id, studentId: winId, category: 'PVP_IN', description: 'Thắng ' + (evF.payload.title || 'Lôi Đài 1v1') + ' (' + scB + ' vs ' + scA2 + ' · ' + taxP + 'V vào Hũ)', deltaGold: prize });
          if (winId === sid) newBal = rW.balance;
        }
        if (taxP > 0 && typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.addTreasury(gSS, taxP, '1v1', '100% thuế 15% ' + (evF.payload.title || 'Lôi Đài 1v1'));
        evF.payload.scoreB = scB; evF.payload.secB = secB; evF.payload.winnerId = winId; evF.payload.stage = 'DONE';
        PvPS16.updateEvent(gSS, evF.rowNum, 'DONE', null, evF.payload);
        return { status: 'ok', won: vWon, scoreB: scB, scoreA: scA2, taxToPool: taxP, balance: newBal, goldDelta: vWon ? prize : 0, message: vWon ? ('🏆 CHIẾN THẮNG! +' + prize.toLocaleString('vi-VN') + 'V (🏺 +' + taxP.toLocaleString('vi-VN') + 'V vào Tụ Bảo Bồn)!') : ('Thua sát nút (' + scB + ' vs ' + scA2 + ' câu · 🏺 +' + taxP.toLocaleString('vi-VN') + 'V vào Tụ Bảo Bồn).') };
      }
      if (act === 'declineDuel') {
        var evD = events.find(function (e) { return e.type === 'DUEL_1V1' && e.expMs > nowMs && e.id === params.eventId && e.target === sid && e.state === 'ACTIVE' && e.payload.stage === 'WAIT_VICTIM'; });
        if (!evD) return { status: 'error', message: 'Chiến Thư không còn hiệu lực!' };
        var rf = Math.max(0, Number(evD.payload.costA) || 0);
        if (evD.payload.paidItem === 'SP_HOA1' && stuMap[evD.sender]) { if (!StudyS16.modifyInvInLock(gSS, evD.sender, 'SP_HOA1', 1).ok) throw new Error('Không hoàn được vật phẩm.'); rf = 0; }
        if (stuMap[evD.sender] && rf > 0) Ledger.commitInternal_(gSS, { txId: 'DUELRF_' + evD.id, studentId: evD.sender, category: 'PVP_IN', description: 'Hoàn phí 1v1 (đối thủ từ chối)', deltaGold: rf });
        PvPS16.updateEvent(gSS, evD.rowNum, 'DECLINED', null, evD.payload);
        return { status: 'ok', message: 'Đã từ chối lời mời 1v1 (không mất Vàng).' };
      }

      // 2. MUA LI XI KIEN THUC & SOS
      if (act === 'launchRain') {
        if (!Number(rules.RAIN_ON) || me.gold < rules.RAIN_COST) return { status: 'error', message: 'Không đủ Vàng hoặc Mưa Lì Xì đang đóng!' };
        var nP = Math.max(3, parseInt(rules.RAIN_PACKS, 10) || 10), pool = parseInt(rules.RAIN_POOL, 10) || 7500, packs = [], rem = pool;
        for (var p = 0; p < nP; p++) {
          var v = (p === nP - 1) ? rem : Math.max(100, Math.min(Math.round(pool / nP * 1.6), Math.round((rem / (nP - p)) * (0.7 + Math.random() * 0.6) / 10) * 10));
          if (v > rem - (nP - p - 1) * 50) v = Math.max(50, Math.floor(rem / (nP - p)));
          packs.push(v); rem -= v;
        }
        var qList = pickVocabWords_(gSS, nP);
        var rRn = Ledger.commitInternal_(gSS, { txId: 'RAINL_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Tung Mưa Lì Xì Kiến Thức', deltaGold: -rules.RAIN_COST });
        PvPS16.appendEvent(gSS, 'RAIN_LIXI', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 24 * 3600000, { packs: packs, questions: qList, claimedBy: [] });
        PvPS16.appendEvent(gSS, 'SP_HOA3', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 12 * 3600000, { msg: '🧧 Mưa Lì Xì (' + nP + ' bao) từ ' + me.name + '! Trả lời 1 từ nhận ngay!' });
        return { status: 'ok', balance: rRn.balance, goldDelta: rRn.delta, message: 'Đã tung ' + nP + ' phong bao Lì Xì Kiến Thức!' };
      }
      if (act === 'getRainQuestion') {
        var evR = events.find(function (e) { return e.id === params.eventId && e.type === 'RAIN_LIXI' && e.state === 'ACTIVE' && e.expMs > nowMs; });
        if (!evR) return { status: 'error', message: 'Mưa Lì Xì đã kết thúc!' };
        var cl = evR.payload.claimedBy || [];
        if (cl.indexOf(sid) > -1 || evR.sender === sid || cl.length >= (evR.payload.packs || []).length) return { status: 'error', message: 'Bạn đã tham gia hoặc hết phong bao!' };
        var q = (evR.payload.questions || [])[cl.length] || (evR.payload.questions || [])[0];
        return { status: 'ok', eventId: evR.id, vn: q ? q.vn : 'Nghệ nhân', meaning: q ? q.meaning : '' };
      }
      if (act === 'claimRain') {
        var evRc = events.find(function (e) { return e.id === params.eventId && e.type === 'RAIN_LIXI' && e.state === 'ACTIVE' && e.expMs > nowMs; });
        if (!evRc) return { status: 'error', message: 'Mưa Lì Xì đã hết!' };
        var cBy = evRc.payload.claimedBy || [], idxP = cBy.length;
        if (cBy.indexOf(sid) > -1 || evRc.sender === sid || idxP >= (evRc.payload.packs || []).length) return { status: 'error', message: 'Không thể nhặt phong bao này!' };
        var qC = (evRc.payload.questions || [])[idxP] || (evRc.payload.questions || [])[0];
        cBy.push(sid); evRc.payload.claimedBy = cBy;
        if (qC && !StudyS16.matchSmartAnswer(params.answer, qC.en)) { PvPS16.updateEvent(gSS, evRc.rowNum, null, null, evRc.payload); return { status: 'ok', won: false, balance: me.gold, goldDelta: 0, message: 'Tiếc quá! Đáp án đúng: [' + qC.en + '].' }; }
        var amt = evRc.payload.packs[idxP] || 200;
        var rCl = Ledger.commitInternal_(gSS, { txId: 'RAINC_' + evRc.id + '_' + sid, studentId: sid, category: 'PVP_IN', description: 'Nhặt Lì Xì Kiến Thức', deltaGold: amt });
        PvPS16.updateEvent(gSS, evRc.rowNum, cBy.length >= evRc.payload.packs.length ? 'DONE' : 'ACTIVE', null, evRc.payload);
        return { status: 'ok', won: true, balance: rCl.balance, goldDelta: rCl.delta, message: 'Chuẩn xác! Mở bao nhận +' + amt + ' Vàng!' };
      }
      if (act === 'postSos') {
        if (!Number(rules.SOS_ON)) return { status: 'error', message: 'Bảng SOS đang đóng!' };
        if (me.bbCount < (rules.SOS_MIN_BB || 5) && me.gold >= 0) return { status: 'error', message: 'Chỉ phát SOS khi Sổ Đen >= ' + (rules.SOS_MIN_BB || 5) + ' từ hoặc ví âm!' };
        if (events.some(function (e) { return e.type === 'SOS_CALL' && e.sender === sid && e.timeMs >= nowMs - (rules.SOS_COOLDOWN_DAYS || 7) * 86400000; })) return { status: 'error', message: 'Mỗi ' + (rules.SOS_COOLDOWN_DAYS || 7) + ' ngày chỉ gọi SOS 1 lần!' };
        PvPS16.appendEvent(gSS, 'SOS_CALL', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 72 * 3600000, {});
        return { status: 'ok', message: 'Đã phát tín hiệu SOS (ẩn số dư ví) lên bảng lớp!' };
      }

      // 3. THIEN CO BANG 00-99 & AN XA HOAN LUONG
      if (act === 'buyLotto') {
        if (!Number(rules.LOTTO_ON)) return { status: 'error', message: 'Thiên Cơ Bảng đang đóng!' };
        var num = String(params.number || '').trim(); if (!/^\d{2}$/.test(num)) return { status: 'error', message: 'Chọn đúng 2 chữ số 00-99!' };
        if (events.filter(function (e) { return e.type === 'LOTTO_TICKET' && e.sender === sid && e.state === 'ACTIVE'; }).length >= (rules.LOTTO_MAX_WEEK || 3)) return { status: 'error', message: 'Đã đăng ký đủ tối đa ' + (rules.LOTTO_MAX_WEEK || 3) + ' Phiếu Thiên Cơ tuần này!' };
        if (me.gold < rules.LOTTO_COST) return { status: 'error', message: 'Không đủ ' + rules.LOTTO_COST + ' Vàng!' };
        var rLt = Ledger.commitInternal_(gSS, { txId: 'LOT_' + sid + '_' + nowMs, studentId: sid, category: 'SHOP', description: 'Ghi Phiếu Thiên Cơ số [' + num + ']', deltaGold: -rules.LOTTO_COST });
        PvPS16.appendEvent(gSS, 'LOTTO_TICKET', sid, 'POOL', 'CONG_KHAI', 'ACTIVE', nowMs + 8 * 86400000, { num: num, cost: rules.LOTTO_COST });
        if (typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.addTreasury(gSS, Math.round(rules.LOTTO_COST * (rules.LOTTO_POOL_PCT || 60) / 100), me.name, 'Phiếu Thiên Cơ [' + num + ']');
        return { status: 'ok', balance: rLt.balance, goldDelta: rLt.delta, message: 'Đã chốt Phiếu Thiên Cơ [' + num + ']!' };
      }
      if (act === 'startAmnesty') {
        if (!Number(rules.AMNESTY_ON) || me.gold > (rules.AMNESTY_TRIGGER_GOLD || -500)) return { status: 'error', message: 'Chưa đủ điều kiện nhận Ân Xá!' };
        if (events.some(function (e) { return e.type === 'AMNESTY_QUEST' && e.sender === sid && (e.state === 'ACTIVE' || e.state === 'CLAIMED') && e.expMs > nowMs; })) return { status: 'error', message: 'Đang làm nhiệm vụ hoặc chưa hết chu kỳ 30 ngày!' };
        var need = Math.min(me.bbCount, Math.max(me.bbCount > 0 ? 1 : 0, Math.max(5, Math.ceil(me.bbCount * 0.5))));
        PvPS16.appendEvent(gSS, 'AMNESTY_QUEST', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + 72 * 3600000, { fcDone: false, fixedNeed: need, fixedNow: 0 });
        return { status: 'ok', fixedNeed: need, message: 'Đã nhận Nhiệm vụ Ân Xá (72h): 1 Flashcard + diệt ' + need + ' từ Sổ Đen!' };
      }
      if (act === 'claimAmnesty') {
        var evA = events.find(function (e) { return e.type === 'AMNESTY_QUEST' && e.sender === sid && e.state === 'ACTIVE' && e.expMs > nowMs; });
        if (!evA || !evA.payload.fcDone || (evA.payload.fixedNow || 0) < (evA.payload.fixedNeed || 0)) return { status: 'error', message: 'Chưa hoàn thành đủ Flashcard & Sổ Đen!' };
        var wipe = (me.gold < 0 ? Math.abs(me.gold) : 0) + (rules.AMNESTY_BONUS_GOLD || 500);
        var rAm = Ledger.commitInternal_(gSS, { txId: 'AMN_' + evA.id, studentId: sid, category: 'AMNESTY', description: 'Ân Xá Hoàn Lương', deltaGold: wipe });
        PvPS16.updateEvent(gSS, evA.rowNum, 'CLAIMED', null, evA.payload);
        gSS.getSheetByName('Events').getRange(evA.rowNum, COL_MAP.EVENTS.EXPIRES + 1).setValue(new Date(nowMs + (rules.AMNESTY_COOLDOWN_DAYS || 30) * 86400000));
        return { status: 'ok', balance: rAm.balance, goldDelta: rAm.delta, message: 'Hoàn lương thành công! Xóa sạch nợ và cộng +' + wipe + ' Vàng!' };
      }
      return { status: 'error', message: 'Không hỗ trợ communityAction: ' + act };
    }, 12000);
  }

  function drawWeeklyLottery(grade) {
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), rules = SchemaManager.readGlobalRules(false), stuMap = PvPS16.getStudentMap(gSS), events = PvPS16.readEvents(gSS);
      var tickets = events.filter(function (e) { return e.type === 'LOTTO_TICKET' && e.state === 'ACTIVE'; });
      if (!tickets.length) return { status: 'error', message: 'Tuần này chưa có phiếu nào!' };
      var pool = 0;
      tickets.forEach(function (t) { pool += Math.round((t.payload.cost || rules.LOTTO_COST) * (rules.LOTTO_POOL_PCT || 60) / 100); });
      events.filter(function (e) { return e.type === 'LOTTO_ROLLOVER' && e.state === 'ACTIVE'; }).forEach(function (r) { pool += (parseFloat(r.payload.amount) || 0); PvPS16.updateEvent(gSS, r.rowNum, 'USED', null, r.payload); });
      var winNum = String(Math.floor(Math.random() * 100)).padStart(2, '0'), tail = winNum.charAt(1), exactW = [], tailW = [];
      tickets.forEach(function (t) { if (t.payload.num === winNum) exactW.push(t); else if (String(t.payload.num || '').charAt(1) === tail) tailW.push(t); PvPS16.updateEvent(gSS, t.rowNum, 'DRAWN', null, Object.assign(t.payload, { winNum: winNum })); });
      var mainP = Math.round(pool * 0.7), subP = pool - mainP, summary = [];
      if (exactW.length) {
        var e1 = Math.floor(mainP / exactW.length);
        exactW.forEach(function (t) { if (stuMap[t.sender]) { Ledger.commitInternal_(gSS, { txId: 'LOTM_' + t.id, studentId: t.sender, category: 'LOTTERY', description: 'Trạng Nguyên Thiên Cơ [' + winNum + ']', deltaGold: e1 }); summary.push(stuMap[t.sender].name + ' (+' + e1 + 'V)'); } });
      } else if (mainP > 0) { PvPS16.appendEvent(gSS, 'LOTTO_ROLLOVER', 'SYS', 'POOL', 'CONG_KHAI', 'ACTIVE', Date.now() + 14 * 86400000, { amount: mainP }); summary.push('Cộng dồn ' + mainP + 'V sang tuần sau'); }
      if (tailW.length && subP > 0) {
        var e2 = Math.floor(subP / tailW.length);
        tailW.forEach(function (t) { if (stuMap[t.sender]) Ledger.commitInternal_(gSS, { txId: 'LOTS_' + t.id, studentId: t.sender, category: 'LOTTERY', description: 'Khuyến khích Thiên Cơ (đuôi ' + tail + ')', deltaGold: e2 }); });
      }
      PvPS16.appendEvent(gSS, 'LOTTO_DRAW', 'SYS', 'ALL', 'CONG_KHAI', 'DONE', Date.now() + 14 * 86400000, { winNum: winNum, pool: pool, summary: summary.join('; ') });
      return { status: 'ok', winNum: winNum, pool: pool, message: 'Số trúng: [' + winNum + '] | Quỹ: ' + pool + 'V | ' + summary.join('; ') };
    }, 12000);
  }
  return { handleAction: handleAction, drawWeeklyLottery: drawWeeklyLottery };
})();

function runPhase2SmokeTest() {
  var r = RulesS16.getAdminPayload();
  return { status: 'ok', buildId: S16_META.buildId, total: 2, passed: r.ev && r.ev.safe ? 2 : 1, failed: r.ev && r.ev.safe ? 0 : 1, checks: [{ name: 'Rules V9.0', ok: true, detail: r.count + ' rules' }, { name: 'Chest EV Safe', ok: !!(r.ev && r.ev.safe), detail: 'EV=' + (r.ev ? r.ev.evPct : 0) + '%' }] };
}
function runPhase2SmokeTestUI() { var r = runPhase2SmokeTest(); try { SpreadsheetApp.getUi().alert('Smoke Test V9: ' + r.passed + '/' + r.total); } catch (e) {} }
