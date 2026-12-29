// =========================================================================
// FILE: 10_TS10_Exam_Engine.gs | S16 V9.0 — CHIEN DICH ON THI TS10 TP.HCM 2027 (KHOI 9)
// MO TA: 1. Luu tien do TS10 trong INV_JSON._ts10 (0 doi cot COL_MAP!).
//        2. Thuong +80/+120/+180V chi cho CAU MOI khi cum dat >=60%, tran 1.200V/N + 1 Ruong.
//        3. 3 Nhiem vu thich ung theo chuyen de yeu nhat + So Den Chuyen De + Countdown 2027.
//        4. Ra-da Lop 9 cho Admin T11 (Tab 7: KHO TS10).
// =========================================================================

var Ts10S16 = (function () {
  var EXAM_DATE_ISO = '2027-06-06';
  var TOPICS = [
    { id: '01', name: 'Phát âm (Phonetics)' },
    { id: '02', name: 'Trọng âm (Word Stress)' },
    { id: '03', name: 'Từ vựng & Ngữ pháp (MCQ)' },
    { id: '04', name: 'Biển báo & Thông báo' },
    { id: '05', name: 'Đọc hiểu True/False & MCQ' },
    { id: '06', name: 'Đọc điền từ (Guided Cloze)' },
    { id: '07', name: 'Từ loại (Word Formation)' },
    { id: '08', name: 'Tra từ điển (Dictionary Entry)' },
    { id: '09', name: 'Viết lại câu (Transformation)' }
  ];

  function getInv_(row) { return CoreHub.safeJsonParse(CoreHub.safeReadVault(row[COL_MAP.STUDENTS.INV_JSON]), {}); }
  function writeInv_(stuSh, rowNum, sid, inv) { CoreHub.safeWriteVault(stuSh, rowNum, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(inv || {}), sid + '_INV'); }

  function ensureTs10_(inv) {
    var d = (inv && inv._ts10 && typeof inv._ts10 === 'object') ? inv._ts10 : {};
    if (!d.seen || typeof d.seen !== 'object') d.seen = {};
    if (!d.stats || typeof d.stats !== 'object') d.stats = {};
    if (!Array.isArray(d.bb)) d.bb = [];
    if (!d.daily || typeof d.daily !== 'object') d.daily = { d: '', gold: 0, chest: 0, batches: 0 };
    var todayC = CoreHub.todayKeyCompact();
    if (d.daily.d !== todayC) d.daily = { d: todayC, gold: 0, chest: 0, batches: 0 };
    inv._ts10 = d;
    return d;
  }

  function calcCountdownDays_() {
    var tgt = CoreHub.parseDateMs(EXAM_DATE_ISO + ' 07:30');
    return Math.max(0, Math.ceil((tgt - Date.now()) / 86400000));
  }

  function buildAdaptiveMissions_(ts, dailyCap) {
    var ranked = TOPICS.map(function (t) {
      var st = ts.stats[t.id] || { c: 0, t: 0 };
      var acc = st.t > 0 ? Math.round((st.c * 100) / st.t) : -1;
      return { id: t.id, name: t.name, correct: st.c || 0, total: st.t || 0, acc: acc };
    }).sort(function (a, b) {
      // Uu tien chuyen de co ti le dung thap nhat (neu chua lam -> uu tien sau chuyen de yeu <70%)
      var sa = a.acc < 0 ? 68 : a.acc, sb = b.acc < 0 ? 68 : b.acc;
      return sa - sb || a.total - b.total;
    });
    var missions = [];
    for (var i = 0; i < 3 && i < ranked.length; i++) {
      var tp = ranked[i];
      var recLv = tp.acc >= 80 ? 3 : (tp.acc >= 60 ? 2 : 1);
      missions.push({
        slot: i + 1, topic: tp.id, topicName: tp.name, level: recLv,
        reason: tp.acc < 0 ? 'Chuyên đề chưa luyện — khởi động ngay!' : ('Tỷ lệ đúng đang là ' + tp.acc + '% (' + tp.correct + '/' + tp.total + ') — cần cải thiện!'),
        doneToday: (ts.daily.batches || 0) > i
      });
    }
    return { missions: missions, topicSummary: ranked, dailyCap: dailyCap };
  }

  function assertAllowedGrade_(grade, params) {
    var g = CoreHub.normalizeGrade(grade);
    if (g === '9' || g === 'SANDBOX') return g;
    if (params && S16Security.isAdmin(params.adminToken)) return g;
    throw new Error('🎯 Chiến dịch Ôn Thi TS10 TP.HCM 2027 chỉ mở cho Khối 9 (và SANDBOX thử nghiệm)!');
  }

  function getState(grade, params) {
    var g = assertAllowedGrade_(grade, params);
    var sid = String(params.studentId || '').trim().toUpperCase();
    var gSS = CoreHub.getGradeSS(g), stuSh = gSS.getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, sid);
    if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
    var rules = SchemaManager.readGlobalRules(false), inv = getInv_(f.data), ts = ensureTs10_(inv);
    var cap = parseInt(rules.TS10_DAILY_CAP, 10) || 1200;
    var ad = buildAdaptiveMissions_(ts, cap);
    return {
      status: 'ok', grade: g, examDateIso: EXAM_DATE_ISO, daysLeft: calcCountdownDays_(),
      rewards: {
        lv1: parseInt(rules.TS10_LV1_GOLD, 10) || 80,
        lv2: parseInt(rules.TS10_LV2_GOLD, 10) || 120,
        lv3: parseInt(rules.TS10_LV3_GOLD, 10) || 180,
        dailyCap: cap
      },
      daily: ts.daily, seenCount: Object.keys(ts.seen).length, seenHashes: Object.keys(ts.seen).slice(-600),
      bbCount: ts.bb.length, bb: ts.bb.slice(0, 60),
      missions: ad.missions, topicSummary: ad.topicSummary
    };
  }

  function submitBatch(grade, params) {
    var g = assertAllowedGrade_(grade, params);
    var sid = String(params.studentId || '').trim().toUpperCase();
    var topic = String(params.topic || '01').trim();
    if (topic.length === 1) topic = '0' + topic;
    var lv = Math.max(1, Math.min(3, parseInt(params.level, 10) || 1));
    var total = Math.max(1, Math.min(40, parseInt(params.totalCount, 10) || 1));
    var correctHashes = Array.isArray(params.correctHashes) ? params.correctHashes : [];
    var wrongItems = Array.isArray(params.wrongItems) ? params.wrongItems : [];
    var correct = Math.max(0, Math.min(total, parseInt(params.correctCount, 10) || correctHashes.length));
    var durSec = Math.max(1, Math.round(parseFloat(params.durationSec) || 1));
    var txId = String(params.txId || ('TS10_' + sid + '_' + Date.now())).trim();

    return CoreHub.withGradeLock(g, function () {
      var gSS = CoreHub.getGradeSS(g), stuSh = gSS.getSheetByName('Students'), logSh = gSS.getSheetByName('Logs');
      var f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var S = COL_MAP.STUDENTS, sName = String(f.data[S.NAME] || sid), bal = Math.round(parseFloat(f.data[S.GOLD]) || 0);
      var rules = SchemaManager.readGlobalRules(false), inv = getInv_(f.data), ts = ensureTs10_(inv);

      // Tinh ty le dat chuan cum (>= 60%) va chi tra Vang cho CAU MOI!
      var pct = Math.round((correct * 100) / total), passed60 = pct >= 60;
      var rate = lv === 3 ? (parseInt(rules.TS10_LV3_GOLD, 10) || 180) : (lv === 2 ? (parseInt(rules.TS10_LV2_GOLD, 10) || 120) : (parseInt(rules.TS10_LV1_GOLD, 10) || 80));
      var cap = parseInt(rules.TS10_DAILY_CAP, 10) || 1200;
      var newCorrect = 0, uniqC = {};
      correctHashes.forEach(function (h) {
        var qh = String(h || '').trim().slice(0, 32);
        if (!qh || uniqC[qh]) return;
        uniqC[qh] = true;
        if (passed60 && !ts.seen[qh]) { ts.seen[qh] = 1; newCorrect++; }
        // Neu cau nay tung o So Den Chuyen De -> tu dong go!
        ts.bb = ts.bb.filter(function (b) { return b.q_hash !== qh; });
      });

      // Cap nhat thong ke theo 9 chuyen de
      var stT = ts.stats[topic] || { c: 0, t: 0 };
      stT.c = (parseInt(stT.c, 10) || 0) + correct;
      stT.t = (parseInt(stT.t, 10) || 0) + total;
      ts.stats[topic] = stT;

      // Dua cau sai vao So Den Chuyen De (toi da 120 cau de giu JSON nhe)
      wrongItems.slice(0, 20).forEach(function (w) {
        if (!w || typeof w !== 'object') return;
        var qh = String(w.q_hash || w.id || '').trim().slice(0, 32);
        if (!qh || ts.bb.some(function (b) { return b.q_hash === qh; })) return;
        ts.bb.unshift({
          q_hash: qh, id: String(w.id || qh).slice(0, 32), topic: topic, level: lv,
          prompt: String(w.prompt || '').slice(0, 220), answer: String(w.answer || '').slice(0, 120),
          trap: String(w.trap_note || w.trap || '').slice(0, 160)
        });
      });
      if (ts.bb.length > 120) ts.bb = ts.bb.slice(0, 120);

      // Chot Vang trong tran ngay 1.200V/N + 1 Ruong Nhiem Vu/ngay
      var remCap = Math.max(0, cap - (parseInt(ts.daily.gold, 10) || 0));
      var rawGold = passed60 ? (newCorrect * rate) : 0;
      var awardGold = Math.min(remCap, rawGold), goldDelta = 0, chestAwarded = false;
      if (awardGold > 0) {
        var rL = Ledger.commitInternal_(gSS, {
          txId: txId + '_TS10', studentId: sid, category: 'STUDY',
          description: 'Ôn thi TS10 Chuyên đề ' + topic + ' Lv' + lv + ' (' + newCorrect + ' câu mới · ' + pct + '%)',
          deltaGold: awardGold
        });
        bal = rL.balance; goldDelta = rL.delta;
        if (!rL.duplicate) ts.daily.gold = (parseInt(ts.daily.gold, 10) || 0) + goldDelta;
      }
      if (passed60) {
        ts.daily.batches = (parseInt(ts.daily.batches, 10) || 0) + 1;
        if ((parseInt(ts.daily.chest, 10) || 0) < 1) {
          var vipT = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(inv, rules).tier : 0;
          var bi = (typeof BossWorldChestS16 !== 'undefined') ? BossWorldChestS16.getChestBagInfo(inv, vipT, rules) : { used: parseInt(inv._cQuest, 10) || 0, cap: 5 };
          if (bi.used < bi.cap) {
            inv._cQuest = (parseInt(inv._cQuest, 10) || 0) + 1;
            ts.daily.chest = 1;
            chestAwarded = true;
          }
        }
      }
      writeInv_(stuSh, f.row, sid, inv);

      if (logSh) {
        var score10 = Math.round((correct / total) * 100) / 10;
        var rIdx = logSh.getLastRow() + 1;
        logSh.getRange(rIdx, 1, 1, 17).setValues([[CoreHub.nowVN(), txId, sid, sName, 'TS10_PRACTICE', 'ts10_' + topic, 'TS10 CĐ' + topic + ' Lv' + lv, 1, score10, correct, Math.max(0, total - correct), total, durSec, 0, CoreHub.secLabel('OK'), '', false]]).setFontColor('#000000');
        logSh.getRange(rIdx, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
        logSh.getRange(rIdx, 3).setNumberFormat('@');
        logSh.getRange(rIdx, 17).insertCheckboxes();
      }
      var ad = buildAdaptiveMissions_(ts, cap);
      var msg = !passed60
        ? ('Cụm đạt ' + pct + '% (< 60% — chưa cộng Vàng). Đã lưu câu sai vào Sổ Đen Chuyên Đề để bạn ôn lại!')
        : ('🎯 Đạt ' + pct + '% (' + correct + '/' + total + ' câu, ' + newCorrect + ' câu mới): +' + goldDelta.toLocaleString('vi-VN') + 'V' + (chestAwarded ? ' + 1 🟡 Rương Nhiệm Vụ!' : '!') + ' (Hôm nay: ' + ts.daily.gold + '/' + cap + 'V)');
      return {
        status: 'ok', passed60: passed60, pct: pct, newCorrect: newCorrect,
        goldDelta: goldDelta, balance: bal, chestAwarded: chestAwarded,
        inventory: inv, daily: ts.daily, bbCount: ts.bb.length, bb: ts.bb.slice(0, 60),
        missions: ad.missions, topicSummary: ad.topicSummary, message: msg
      };
    }, 12000);
  }

  function clearTopicError(grade, params) {
    var g = assertAllowedGrade_(grade, params);
    var sid = String(params.studentId || '').trim().toUpperCase(), qh = String(params.qHash || '').trim();
    if (!qh) return { status: 'error', message: 'Thiếu mã câu hỏi!' };
    return CoreHub.withGradeLock(g, function () {
      var gSS = CoreHub.getGradeSS(g), stuSh = gSS.getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var inv = getInv_(f.data), ts = ensureTs10_(inv), before = ts.bb.length;
      ts.bb = ts.bb.filter(function (b) { return b.q_hash !== qh; });
      writeInv_(stuSh, f.row, sid, inv);
      return { status: 'ok', removed: before - ts.bb.length, bbCount: ts.bb.length, bb: ts.bb.slice(0, 60), message: '✅ Đã gỡ câu sai khỏi Sổ Đen Chuyên Đề TS10!' };
    }, 10000);
  }

  // RA-DA LOP 9 CHO ADMIN T11 (TAB 7: KHO TS10)
  function getAdminRadar(grade) {
    var g = CoreHub.normalizeGrade(grade || '9');
    var gSS = CoreHub.getGradeSS(g), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS;
    var agg = {}; TOPICS.forEach(function (t) { agg[t.id] = { id: t.id, name: t.name, c: 0, t: 0 }; });
    var students = [], activeCount = 0;
    if (stuSh && stuSh.getLastRow() > 1) {
      var vals = stuSh.getDataRange().getValues();
      for (var i = 1; i < vals.length; i++) {
        var r = vals[i], sid = String(r[S.ID] || '').trim().toUpperCase(), st = String(r[S.STATUS] || 'ACTIVE').trim().toUpperCase();
        if (!sid || sid === 'T11' || /^(PAUSED|INACTIVE|DELETED)$/.test(st) || (g !== 'SANDBOX' && (st !== 'ACTIVE' || CoreHub.isStealthTestId(sid)))) continue;
        var inv = getInv_(r), ts = (inv && inv._ts10 && typeof inv._ts10 === 'object') ? inv._ts10 : null;
        var seenCnt = ts && ts.seen ? Object.keys(ts.seen).length : 0, bbCnt = ts && Array.isArray(ts.bb) ? ts.bb.length : 0;
        var totC = 0, totT = 0, weakId = '', weakAcc = 101;
        if (ts && ts.stats) {
          TOPICS.forEach(function (tp) {
            var s = ts.stats[tp.id]; if (!s || !s.t) return;
            agg[tp.id].c += (parseInt(s.c, 10) || 0); agg[tp.id].t += (parseInt(s.t, 10) || 0);
            totC += (parseInt(s.c, 10) || 0); totT += (parseInt(s.t, 10) || 0);
            var a = Math.round((s.c * 100) / s.t);
            if (a < weakAcc) { weakAcc = a; weakId = tp.id; }
          });
        }
        if (totT > 0) activeCount++;
        students.push({
          id: sid, name: String(r[S.NAME] || sid), lop: String(r[S.LOP] || ''),
          seenCount: seenCnt, totalAnswered: totT, accPct: totT > 0 ? Math.round((totC * 100) / totT) : 0,
          bbCount: bbCnt, weakestTopic: weakId ? ('CĐ' + weakId + ' (' + weakAcc + '%)') : 'Chưa luyện'
        });
      }
    }
    var topicStats = TOPICS.map(function (tp) {
      var a = agg[tp.id];
      return { id: tp.id, name: tp.name, correct: a.c, total: a.t, accPct: a.t > 0 ? Math.round((a.c * 100) / a.t) : null };
    });
    students.sort(function (a, b) { return a.accPct - b.accPct || b.bbCount - a.bbCount; });
    return {
      status: 'ok', grade: g, examDateIso: EXAM_DATE_ISO, daysLeft: calcCountdownDays_(),
      totalStudents: students.length, activeStudents: activeCount,
      topicStats: topicStats, students: students
    };
  }

  function handleAction(grade, params) {
    var act = String(params.action || params.cmd || '').trim();
    if (act === 'getState') return getState(grade, params);
    if (act === 'submitBatch') return submitBatch(grade, params);
    if (act === 'clearTopicError') return clearTopicError(grade, params);
    if (act === 'getAdminRadar') {
      if (!S16Security.isAdmin(params.adminToken)) return { status: 'error', authRequired: true, message: 'Cần quyền Quản trị!' };
      return getAdminRadar(params.targetGrade || grade);
    }
    return { status: 'error', message: 'Không hỗ trợ ts10Action: ' + act };
  }

  return { TOPICS: TOPICS, EXAM_DATE_ISO: EXAM_DATE_ISO, handleAction: handleAction, getAdminRadar: getAdminRadar };
})();
