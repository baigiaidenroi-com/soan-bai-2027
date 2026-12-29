// =========================================================================
// FILE: 04B_PvP_Engine.gs | S16 V9.0
// MO TA: 14 Bua Ngu Hanh, 1 Bua Cong (uy quyen 04F 3 Tang Bom), Khoa cap 24h
//        tach rieng PvP vs 1v1, Khoi 6 Hoa Binh, Mat Bao Giang Ho & Soi Mat.
// =========================================================================

var PvPS16 = (function () {
  var PRANK_PETS = [
    { icon: '🥔', title: 'Củ Khoai Tây Mếu Máu' }, { icon: '🦆', title: 'Vịt Nhựa Quên Bài' },
    { icon: '🐼', title: 'Gấu Trúc Ngái Ngủ' }, { icon: '🤡', title: 'Chú Hề Rơi Điểm' },
    { icon: '🐌', title: 'Ốc Sên Chạy Deadline' }
  ];
  var BAD_WORDS = ['dm', 'dcm', 'vcl', 'vl', 'cc', 'ngu', 'chet', 'fuck', 'shit', 'bitch', 'địt', 'đụ', 'lồn', 'cặc', 'chó'];

  function readEvents(gSS) {
    var sh = gSS.getSheetByName('Events'), E = COL_MAP.EVENTS, out = [];
    if (!sh || sh.getLastRow() < 2) return out;
    var vals = sh.getDataRange().getValues();
    for (var i = 1; i < vals.length; i++) {
      var r = vals[i]; if (!r[E.ID] || /^AUDIT_/.test(String(r[E.TYPE] || ''))) continue;
      out.push({
        rowNum: i + 1, id: String(r[E.ID]), timeMs: CoreHub.parseDateMs(r[E.TIME]),
        timeStr: CoreHub.formatDateVN(r[E.TIME], true), type: String(r[E.TYPE] || ''),
        sender: String(r[E.SENDER] || '').trim().toUpperCase(), target: String(r[E.TARGET] || '').trim().toUpperCase(),
        anon: String(r[E.ANON] || 'CONG_KHAI'), state: String(r[E.STATE] || 'ACTIVE'),
        expMs: CoreHub.parseDateMs(r[E.EXPIRES]), payload: CoreHub.safeJsonParse(CoreHub.safeReadVault(r[E.PAYLOAD]), {})
      });
    }
    return out;
  }

  function appendEvent(gSS, type, sender, target, anon, state, expMs, payloadObj) {
    var sh = gSS.getSheetByName('Events');
    var evId = 'EV_' + Date.now().toString(36).toUpperCase() + '_' + Math.random().toString(36).substring(2, 6).toUpperCase();
    var expVal = expMs ? new Date(expMs) : '', rIdx = sh.getLastRow() + 1;
    sh.getRange(rIdx, 1, 1, 9).setValues([[evId, CoreHub.nowVN(), type, String(sender || '').toUpperCase(), String(target || '').toUpperCase(), anon || 'CONG_KHAI', state || 'ACTIVE', expVal, '{}']]);
    CoreHub.safeWriteVault(sh, rIdx, COL_MAP.EVENTS.PAYLOAD + 1, JSON.stringify(payloadObj || {}), 'EVENT_' + evId);
    sh.getRange(rIdx, 2).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    if (expVal) sh.getRange(rIdx, 8).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    if (typeof BossWorldChestS16 !== 'undefined' && BossWorldChestS16.appendHumanEventLog) BossWorldChestS16.appendHumanEventLog(gSS, type, sender, target, anon, state, expVal, payloadObj);
    return evId;
  }

  function updateEvent(gSS, rowNum, newState, newAnon, newPayloadObj) {
    var sh = gSS.getSheetByName('Events'), E = COL_MAP.EVENTS;
    if (newState !== null && newState !== undefined) sh.getRange(rowNum, E.STATE + 1).setValue(newState);
    if (newAnon !== null && newAnon !== undefined) sh.getRange(rowNum, E.ANON + 1).setValue(newAnon);
    if (newPayloadObj !== null && newPayloadObj !== undefined) CoreHub.safeWriteVault(sh, rowNum, E.PAYLOAD + 1, JSON.stringify(newPayloadObj), 'EVENT_UPDATE');
  }

  function getStudentMap(gSS) {
    var sh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS, map = {};
    if (!sh || sh.getLastRow() < 2) return map;
    var vals = sh.getDataRange().getValues();
    for (var i = 1; i < vals.length; i++) {
      var r = vals[i], sid = String(r[S.ID] || '').trim().toUpperCase(), st = String(r[S.STATUS] || 'ACTIVE').trim().toUpperCase();
      if (!sid || sid === 'T11' || st === 'PAUSED') continue;
      var bb = CoreHub.safeNormalizeBlackbook(r[S.BB_JSON]), invM = CoreHub.safeJsonParse(CoreHub.safeReadVault(r[S.INV_JSON]), {});
      var nkM = (invM._nickname && (parseInt(invM._nickExp, 10) || 0) > Date.now()) ? (' [' + invM._nickname + ']') : '';
      map[sid] = { row: i + 1, id: sid, name: String(r[S.NAME] || sid) + nkM, status: st, gold: Math.round(parseFloat(r[S.GOLD]) || 0), bbCount: bb.errors.length, inv: invM };
    }
    return map;
  }

  function isExamLocked(grade) {
    var fl = CoreHub.getFleetMap(false)[CoreHub.normalizeGrade(grade)];
    return !!(fl && fl.status === 'EXAM_LOCK');
  }

  function hasOverdueDeadline(gSS, sid, rules) {
    if (!Number(rules.LOCK_MARKET_ON_OVERDUE) || sid === 'T11') return false;
    var dls = SchemaManager.readDeadlines(gSS), nowMs = Date.now(), overdue = [];
    for (var i = 0; i < dls.length; i++) {
      var dlMs = CoreHub.parseDateMs(dls[i].deadlineIso);
      if (dlMs > 0 && dlMs < nowMs) overdue.push({ subj: dls[i].type, unitPart: 'Unit ' + dls[i].unit + (dls[i].part !== '0' ? (' - P' + dls[i].part) : '') });
    }
    if (!overdue.length) return false;
    var logSh = gSS.getSheetByName('Logs'), lr = logSh ? logSh.getLastRow() : 0, doneSet = {};
    if (logSh && lr > 1) {
      var c37 = logSh.getRange(2, 3, lr - 1, 5).getValues(), c15 = logSh.getRange(2, 15, lr - 1, 1).getValues(), c17 = logSh.getRange(2, 17, lr - 1, 1).getValues();
      for (var k = 0; k < c37.length; k++) {
        if (String(c37[k][0] || '').trim().toUpperCase() !== sid) continue;
        var act = String(c37[k][2] || ''), sec = CoreHub.secCode(c15[k][0]), ax = (c17[k][0] === true || String(c17[k][0]).toUpperCase() === 'TRUE');
        if ((act === 'TEST_L1' || act === 'TEST_FARM') && (ax || (sec !== 'SURRENDER' && sec !== 'ABORT' && sec !== 'KICKED_2DEV'))) doneSet[String(c37[k][3] || '') + '|' + String(c37[k][4] || '').trim()] = true;
      }
    }
    for (var j = 0; j < overdue.length; j++) if (!doneSet[overdue[j].subj + '|' + overdue[j].unitPart]) return true;
    return false;
  }

  // Khoa cap 24h TACH RIENG cho PvP va 1v1 (Song Tu / Qua / Hoa Hinh 0 khoa cap!)
  function hasPairLock(events, sidA, sidB, hours, nowMs, channel) {
    var cut = nowMs - (hours || 24) * 3600000;
    var types = String(channel || 'PVP').toUpperCase() === 'DUEL' ? { DUEL_1V1: 1 } : { SP_KIM1: 1, SP_BREAK: 1 };
    return events.some(function (e) {
      return e.timeMs >= cut && types[e.type] && ((e.sender === sidA && e.target === sidB) || (e.sender === sidB && e.target === sidA));
    });
  }

  function getActiveShieldUntil(events, sid, nowMs) {
    var best = 0;
    events.forEach(function (e) { if (e.target === sid && (e.type === 'SHIELD_AUTO' || e.type === 'SP_THO1') && e.state === 'ACTIVE' && e.expMs > nowMs && e.expMs > best) best = e.expMs; });
    return best;
  }

  function isCleanText_(text) {
    var clean = CoreHub.stripAccents(String(text || '').toLowerCase());
    for (var i = 0; i < BAD_WORDS.length; i++) if (new RegExp('\\b' + BAD_WORDS[i] + '\\b', 'i').test(clean)) return false;
    return true;
  }

  function getStudentState(grade, rawSid) {
    var sid = String(rawSid || '').trim().toUpperCase(), gSS = CoreHub.getGradeSS(grade);
    var rules = SchemaManager.readGlobalRules(false), events = readEvents(gSS), stuMap = getStudentMap(gSS);
    var nowMs = Date.now(), todayVN = CoreHub.todayVN(), h72 = nowMs - (rules.SP_THUY1_HOURS || 72) * 3600000;
    var me = stuMap[sid] || { id: sid, name: sid, gold: 0, bbCount: 0, inv: {} };
    var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade) : (CoreHub.normalizeGrade(grade) !== '6');

    var activeBuffs = { shieldUntil: 0, taxFreezeUntil: 0, prankPet: null, rescueBuff: null, songTu: null };
    var mysteryInbox = [], pendingDuels = [], activeRains = [], sosList = [], tickerMsgs = [], myTickets = [], inbox = [], ghostWords = [], hotNews = [];
    var lottoPool = 0, castsToday = 0, lastLottoDraw = null, ghostDef = false, ghostMust = false, amnesty = { active: null, eligible: false, cooldownUntil: 0 };

    events.forEach(function (e) {
      var alive = (!e.expMs || e.expMs > nowMs), evDay = e.timeMs ? Utilities.formatDate(new Date(e.timeMs), S16_META.tz, 'yyyy-MM-dd') : '';
      if (e.sender === sid && evDay === todayVN && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK')) castsToday++;
      if (e.target === sid && e.state === 'ACTIVE' && alive) {
        if ((e.type === 'SHIELD_AUTO' || e.type === 'SP_THO1') && e.expMs > activeBuffs.shieldUntil) activeBuffs.shieldUntil = e.expMs;
        if ((e.type === 'SP_THUY3' || e.type === 'SP_MOC2') && e.expMs > activeBuffs.taxFreezeUntil) activeBuffs.taxFreezeUntil = e.expMs;
        if (e.type === 'SP_THO2') activeBuffs.prankPet = { icon: e.payload.icon, title: e.payload.title, expMs: e.expMs };
        if (e.type === 'SP_MOC2' && !e.payload.usedNoLoss) activeBuffs.rescueBuff = { eventId: e.id, fromName: e.anon === 'AN_DANH' ? '🕵️ Ân nhân giấu mặt' : ((stuMap[e.sender] && stuMap[e.sender].name) || 'Đồng môn'), expMs: e.expMs };
        if (e.type === 'GHOST_QUEST' && Array.isArray(e.payload.words)) { var gTrig = parseInt(e.payload.triggerAtLogin, 10) || 0, gCnt = parseInt(e.payload.loginCount, 10) || 0; if (!gTrig || gCnt >= gTrig) { ghostWords = ghostWords.concat(e.payload.words); if (e.payload.deferredOnce) ghostDef = true; if (e.payload.mustForceNow) ghostMust = true; } }
        if (e.type === 'DUEL_1V1' && e.payload.stage === 'WAIT_VICTIM') {
          var hideD = (e.anon === 'AN_DANH');
          pendingDuels.push({ eventId: e.id, time: e.timeStr, title: e.payload.title || (pvpOn ? '⚔️ Thách Đấu 1v1' : '🎓 Giao Lưu Đấu Trí 1v1'), joinCost: e.payload.joinCost || (pvpOn ? (rules.SP_HOA1_JOIN || 3000) : (rules.SP_HOA1_G6_COST || 1000)), prize: e.payload.prize || (pvpOn ? (rules.SP_HOA1_PRIZE || 5100) : 1700), wordCount: (e.payload.words || []).length, senderId: hideD ? '' : e.sender, senderName: hideD ? 'Kẻ Giấu Mặt' : ((stuMap[e.sender] && stuMap[e.sender].name) || e.sender) });
        }
      }
      if (e.type === 'SP_MOC1' && e.state === 'ACTIVE' && alive && (e.sender === sid || e.target === sid)) {
        var pid = (e.sender === sid) ? e.target : e.sender;
        activeBuffs.songTu = { eventId: e.id, partnerId: pid, partnerName: (stuMap[pid] && stuMap[pid].name) || pid, expMs: e.expMs, doneA: !!e.payload.doneA, doneB: !!e.payload.doneB };
      }
      if (e.target === sid && e.timeMs >= h72 && (e.type === 'SP_KIM1' || e.type === 'SP_BREAK' || e.type === 'SP_THO2' || e.type === 'DUEL_1V1')) {
        var hide = (e.anon === 'AN_DANH'), revNm = (stuMap[e.sender] && stuMap[e.sender].name) || e.sender;
        var sumTxt = String(e.payload.victimMsg || 'Đã thi triển bùa lên bạn!');
        if (!hide) sumTxt = sumTxt.replace(/Kẻ Giấu Mặt/g, revNm);
        mysteryInbox.push({ eventId: e.id, time: e.timeStr, type: e.type, revealed: !hide, senderId: hide ? '' : e.sender, senderName: hide ? 'Kẻ Giấu Mặt' : revNm, summary: sumTxt });
      }
      var hideT = (!CoreHub.isStealthTestId(sid) && CoreHub.isStealthTestId(e.sender));
      if (!hideT && e.type === 'SP_HOA3' && e.state === 'ACTIVE' && alive && e.payload.msg) tickerMsgs.push({ eventId: e.id, senderName: (stuMap[e.sender] && stuMap[e.sender].name) || e.sender, msg: e.payload.msg, expMs: e.expMs });
      if (!hideT && e.type === 'HOT_NEWS' && e.state === 'ACTIVE' && alive && e.payload.msg) hotNews.push({ time: e.timeStr, tag: e.payload.tag || 'TIN NÓNG', txt: e.payload.msg });
      if (e.type === 'RAIN_LIXI' && e.state === 'ACTIVE' && alive) {
        var cl = e.payload.claimedBy || [], rem = (e.payload.packs || []).length - cl.length;
        if (rem > 0) activeRains.push({ eventId: e.id, senderName: (stuMap[e.sender] && stuMap[e.sender].name) || e.sender, remaining: rem, total: (e.payload.packs || []).length, alreadyClaimed: cl.indexOf(sid) > -1 || e.sender === sid });
      }
      if (e.type === 'SOS_CALL' && e.state === 'ACTIVE' && alive && stuMap[e.sender]) sosList.push({ eventId: e.id, studentId: e.sender, name: stuMap[e.sender].name, bbCount: stuMap[e.sender].bbCount, time: e.timeStr });
      if (e.type === 'LOTTO_TICKET' && e.state === 'ACTIVE') { lottoPool += Math.round((e.payload.cost || rules.LOTTO_COST) * (rules.LOTTO_POOL_PCT || 60) / 100); if (e.sender === sid) myTickets.push({ number: e.payload.num, time: e.timeStr }); }
      if (e.type === 'LOTTO_ROLLOVER' && e.state === 'ACTIVE') lottoPool += (parseFloat(e.payload.amount) || 0);
      if (e.type === 'LOTTO_DRAW') lastLottoDraw = { winNum: e.payload.winNum || '?', pool: e.payload.pool || 0, summary: e.payload.summary || '', time: e.timeStr };
      if (e.type === 'AMNESTY_QUEST' && e.sender === sid) { if (e.state === 'ACTIVE' && alive) amnesty.active = { eventId: e.id, expMs: e.expMs, fcDone: !!e.payload.fcDone, fixedNeed: e.payload.fixedNeed || 5, fixedNow: e.payload.fixedNow || 0 }; if (e.state === 'CLAIMED' && e.expMs > amnesty.cooldownUntil) amnesty.cooldownUntil = e.expMs; }
      if (e.type === 'MAIL_INBOX' && (e.sender === sid || e.target === sid)) inbox.push({ eventId: e.id, time: e.timeStr, fromTeacher: e.sender === 'T11', state: e.state, msg: e.payload.msg || '', reply: e.payload.reply || '' });
    });
    amnesty.eligible = !!(Number(rules.AMNESTY_ON) && !amnesty.active && me.gold <= (rules.AMNESTY_TRIGGER_GOLD || -500) && nowMs >= amnesty.cooldownUntil);

    var minProt = parseInt(rules.PVP_PROTECT_MIN_GOLD, 10) || 30000, lockH = parseInt(rules.PVP_PAIR_LOCK_HOURS, 10) || 24;
    var targets = Object.keys(stuMap).filter(function (id) { return id !== sid && (CoreHub.isStealthTestId(sid) || !CoreHub.isStealthTestId(id)); }).map(function (id) {
      var s = stuMap[id], shUntil = getActiveShieldUntil(events, id, nowMs);
      var defId = (typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getDefenseInfo(events, id, nowMs) : { peace: null, hardUntil: 0 };
      var hasPeace = !!(defId && defId.peace), status = 'READY';
      var note = s.gold >= minProt ? (hasPeace ? ('🛡️ Có Khiên (' + defId.peace.payload.hp + ' Giáp)') : 'Phú Hào (0 Giáp)') : '🛡️ Ví Bảo Hộ (<30kV)';
      if (shUntil > nowMs) { status = 'STEALTH'; note = '🪨 Ẩn Thân (' + Math.ceil((shUntil - nowMs) / 3600000) + 'h)'; }
      else if (defId.hardUntil > nowMs) { status = 'SHIELDED'; note = '✨ Kim Thân Hộ Pháp'; }
      else if (!(CoreHub.normalizeGrade(grade) === 'SANDBOX' && (sid === 'T1' || sid === 'T2')) && hasPairLock(events, sid, id, lockH, nowMs, 'PVP')) { status = 'PAIR_LOCKED'; note = 'Khóa cặp ' + lockH + 'h'; }
      return { id: id, name: s.name, status: status, note: note, protectedGold: s.gold < minProt, hasShield: hasPeace, shieldHp: hasPeace ? (parseInt(defId.peace.payload.hp, 10) || 0) : 0, shieldBlockPct: hasPeace ? (parseInt(defId.peace.payload.blockPct, 10) || 70) : 0, bbCount: s.bbCount, needHelp: s.bbCount >= 3 || s.gold < 0 };
    }).sort(function (a, b) { return a.name.localeCompare(b.name, 'vi'); });

    var defMe = (typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getDefenseInfo(events, sid, nowMs) : { peace: null, reflect7d: null, hardUntil: 0, hitsToday: 0 };
    activeBuffs.hitsToday = defMe.hitsToday || 0; activeBuffs.maxHitsProtect = parseInt(rules.PVP_MAX_HITS_PROTECT, 10) || 2;
    if (defMe.peace) activeBuffs.peaceShield = { tier: defMe.peace.payload.tier || '', hp: parseInt(defMe.peace.payload.hp, 10) || 0, maxHp: parseInt(defMe.peace.payload.maxHp, 10) || 2, blockPct: parseInt(defMe.peace.payload.blockPct, 10) || 70, expMs: defMe.peace.expMs };
    if (defMe.hardUntil > nowMs) activeBuffs.hardProtectUntil = defMe.hardUntil;
    if (defMe.reflect7d) activeBuffs.reflect7dUntil = defMe.reflect7d.expMs;
    if (typeof V9PvpS16 !== 'undefined') { var hcU = V9PvpS16.getHocusProtectUntil(gSS, events, sid, rules, nowMs); if (hcU > nowMs) activeBuffs.hocusUntil = hcU; }
    var trSt = (typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getTreasuryState(gSS, rules) : { pool: 0, hp: 5, maxHp: 5, weakened: false };
    if (typeof BossWorldChestS16 !== 'undefined') trSt.worldBoss = BossWorldChestS16.getWorldBossState(gSS, rules, events, sid);
    trSt.recentWinners = events.filter(function (e) { return e.type === 'BOSS_RAID' && e.state === 'WON'; }).slice(-3).reverse().map(function (e) { return { name: (e.payload && e.payload.winnerName) || (stuMap[e.sender] && stuMap[e.sender].name) || e.sender, loot: parseInt(e.payload && e.payload.loot, 10) || 0, time: e.timeStr }; });
    var haiLocDoneToday = events.some(function (e) { return e.type === 'TET_HAILOC' && e.sender === sid && (e.state === 'DONE' || e.state === 'FAIL') && e.timeMs && Utilities.formatDate(new Date(e.timeMs), S16_META.tz, 'yyyy-MM-dd') === todayVN; });
    var vipT = (typeof EconomyS16 !== 'undefined') ? EconomyS16.getVipInfo(me.inv, rules).tier : 0;
    return {
      status: 'ok', pvpAttackOn: pvpOn, myGold: me.gold, myInv: me.inv, examLocked: isExamLocked(grade), activeBuffs: activeBuffs, treasury: trSt, haiLocDoneToday: haiLocDoneToday,
      unreadAlerts: (typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getUnreadAlerts(grade, sid) : [],
      matBao: (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.buildMatBaoList(gSS, stuMap, events, sid, rules, nowMs, pvpOn) : [],
      guardState: (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.getGuardState(me.inv) : null,
      tycoonState: (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.getTycoonState(me.inv, nowMs) : null,
      vaultFeeQuote: (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.calcVaultFeeQuote(me.gold, vipT, rules) : null,
      mysteryInbox: mysteryInbox.reverse().slice(0, 15), personalLog: (typeof BaloShopS16 !== 'undefined' && BaloShopS16.buildPersonalLog72h) ? BaloShopS16.buildPersonalLog72h(events, stuMap, sid, nowMs, h72) : [],
      pendingDuels: pendingDuels, activeRains: activeRains, sosList: sosList, tickerMsgs: tickerMsgs, hotNews: hotNews.reverse().slice(0, 8), lottoPool: lottoPool, myTickets: myTickets,
      castsToday: castsToday, freeSpins: parseInt(me.inv._freeChest, 10) || 0, lastLottoDraw: lastLottoDraw,
      chestState: (typeof ChestS16 !== 'undefined') ? ChestS16.getStudentChestState(me.inv, rules, events, sid) : null, amnesty: amnesty,
      ghostCount: ghostWords.length, ghostDeferred: ghostDef, ghostMustTake: ghostMust, ghostWords: ghostWords.slice(0, 12), inbox: inbox.slice(-15), targets: targets,
      hasOverdue: hasOverdueDeadline(gSS, sid, rules)
    };
  }

  function handleAction(grade, params) {
    var rules = SchemaManager.readGlobalRules(false);
    if (!Number(rules.PVP_MASTER_ON) || isExamLocked(grade)) return { status: 'error', message: 'Thầy đang tạm khóa Chợ Đen / Bùa Ngũ Hành!' };
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuMap = getStudentMap(gSS), sid = String(params.studentId || '').trim().toUpperCase(), me = stuMap[sid];
      if (!me) return { status: 'error', message: 'Tài khoản Học sinh không hợp lệ!' };
      var act = String(params.action || ''), spell = String(params.spellId || '').toUpperCase();
      var events = readEvents(gSS), nowMs = Date.now(), targetId = String(params.targetId || '').trim().toUpperCase(), tg = stuMap[targetId];
      var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade) : (CoreHub.normalizeGrade(grade) !== '6');

      if (act === 'useSpellFromBalo' && spell === 'SP_MOC3') {
        var cM = StudyS16.modifyInvInLock(gSS, sid, 'SP_MOC3', -1);
        if (!cM.ok) return { status: 'error', message: 'Không có Mộc Linh Khai Ngục trong Balo!' };
        return { status: 'ok', inventory: StudyS16.modifyInvInLock(gSS, sid, '_unlockRevenge', 1).inv, message: 'Đã mở khóa Phòng Phục Thù thêm 1 lần hôm nay!' };
      }
      if (act === 'buySpell') return BaloShopS16.buyIntoBalo(gSS, sid, me, rules, spell, grade);
      var fromBalo = !!params.fromBalo;

      if (spell === 'SP_THUY3') {
        if (!Number(rules.SP_THUY3_ON)) return { status: 'error', message: 'Bùa Hoãn Thuế đang tạm đóng!' };
        var hrs3 = parseInt(rules.SP_THUY3_HOURS, 10) || 72;
        var rS3 = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_THUY3', rules.SP_THUY3_COST || 2000, 'THUY3_' + sid + '_' + nowMs, 'Bùa Thủy - Hoãn Thuế 72h', fromBalo);
        if (!rS3.ok) return { status: 'error', message: rS3.message };
        appendEvent(gSS, 'SP_THUY3', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + hrs3 * 3600000, {});
        return { status: 'ok', balance: rS3.balance, goldDelta: rS3.delta, inventory: rS3.inventory, message: '❄️ Đã kích hoạt [Bùa Thủy - Hoãn Thuế ' + hrs3 + 'h]!' };
      }
      if (spell === 'SP_THO1') {
        if (!pvpOn) return { status: 'error', message: '🕊️ Khối 6 đang bật Chế Độ Hòa Bình (0 PvP), không cần Bùa Ẩn Thân!' };
        if (!Number(rules.SP_THO1_ON)) return { status: 'error', message: 'Bùa Ẩn Thân đang tạm đóng!' };
        if (events.some(function (e) { return e.type === 'SP_THO1' && e.sender === sid && e.state !== 'CLEARED_DEMO' && e.timeMs >= nowMs - 7 * 86400000; })) return { status: 'error', message: 'Bùa Thổ - Ẩn Thân 72h chỉ dùng tối đa 1 lần / tuần!' };
        var hrs1 = parseInt(rules.SP_THO1_HOURS, 10) || 72;
        var rS1 = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_THO1', rules.SP_THO1_COST || 9600, 'THO1_' + sid + '_' + nowMs, 'Bùa Thổ - Ẩn Thân 72h', fromBalo);
        if (!rS1.ok) return { status: 'error', message: rS1.message };
        appendEvent(gSS, 'SP_THO1', sid, sid, 'CONG_KHAI', 'ACTIVE', nowMs + hrs1 * 3600000, {});
        return { status: 'ok', balance: rS1.balance, goldDelta: rS1.delta, inventory: rS1.inventory, message: '🪨 Đã bật [Bùa Thổ - Ẩn Thân ' + hrs1 + 'h]! (Tự hủy nếu bạn chủ động đi đánh bạn khác.)' };
      }
      if (spell === 'SP_THUY1') {
        if (!pvpOn) return { status: 'error', message: '🕊️ Khối 6 Hòa Bình không có đòn đánh lén PvP!' };
        if (!Number(rules.SP_THUY1_ON)) return { status: 'error', message: 'Bùa Soi Mặt đang tạm đóng!' };
        var cut72 = nowMs - (parseInt(rules.SP_THUY1_HOURS, 10) || 72) * 3600000, hostile = { SP_KIM1: 1, SP_BREAK: 1, SP_THO2: 1, DUEL_1V1: 1 }, revealed = [];
        events.forEach(function (e) { if (e.target === sid && e.anon === 'AN_DANH' && hostile[e.type] && e.timeMs >= cut72) revealed.push(e); });
        if (!revealed.length) return { status: 'error', message: '🪞 72 giờ qua chưa có kẻ đánh lén ẩn danh nào — hoàn 100% Bùa/Vàng!' };
        var rT = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_THUY1', rules.SP_THUY1_COST || 2000, 'THUY1_' + sid + '_' + nowMs, 'Bùa Thủy - Soi Mặt', fromBalo);
        if (!rT.ok) return { status: 'error', message: rT.message };
        var revOut = revealed.map(function (e) { updateEvent(gSS, e.rowNum, null, 'DA_LO_MAT', null); var sn = (stuMap[e.sender] && stuMap[e.sender].name) || e.sender; if (typeof BossWorldChestS16 !== 'undefined' && BossWorldChestS16.appendHumanEventLog) BossWorldChestS16.appendHumanEventLog(gSS, 'SP_THUY1_REVEAL', sid, e.sender, 'DA_LO_MAT', 'DONE', '', { revealedName: sn, origType: e.type }); return { time: e.timeStr, type: e.type, senderId: e.sender, senderName: sn }; });
        return { status: 'ok', balance: rT.balance, goldDelta: rT.delta, inventory: rT.inventory, revealed: revOut, message: '🪞 Bùa Thủy - Soi Mặt đã vạch trần ' + revOut.length + ' kẻ đánh lén!' };
      }
      if (spell === 'SP_HOA3') {
        if (!Number(rules.SP_HOA3_ON)) return { status: 'error', message: 'Loa Toàn Khối đang tạm đóng!' };
        var msg = String(params.message || '').trim().substring(0, 80);
        if (!msg || !isCleanText_(msg)) return { status: 'error', message: 'Nội dung trống hoặc chưa chuẩn mực!' };
        var rH3 = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_HOA3', rules.SP_HOA3_COST || 7000, 'HOA3_' + sid + '_' + nowMs, 'Bùa Hỏa - Loa Toàn Khối 48h', fromBalo);
        if (!rH3.ok) return { status: 'error', message: rH3.message };
        appendEvent(gSS, 'SP_HOA3', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + (parseInt(rules.SP_HOA3_HOURS, 10) || 48) * 3600000, { msg: msg });
        return { status: 'ok', balance: rH3.balance, goldDelta: rH3.delta, inventory: rH3.inventory, message: '📢 Đã phát Loa Toàn Khối 48h!' };
      }

      if (!tg || targetId === sid) return { status: 'error', message: 'Hãy chọn 1 bạn hợp lệ trong lớp!' };
      if (spell === 'SP_MOC2') {
        if (!Number(rules.SP_MOC2_ON)) return { status: 'error', message: 'Bùa Cứu Bạn đang tạm đóng!' };
        if (tg.bbCount < 3 && tg.gold >= 0) return { status: 'error', message: 'Bạn này chưa âm Vàng và Sổ Đen < 3 từ!' };
        var rM2 = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_MOC2', rules.SP_MOC2_COST || 2400, 'MOC2_' + sid + '_' + nowMs, 'Bùa Mộc - Cứu Bạn Sổ Đen cho ' + tg.name, fromBalo);
        if (!rM2.ok) return { status: 'error', message: rM2.message };
        var isAnM2 = !!params.anonymous, gM2 = isAnM2 ? '🕵️ Một ân nhân giấu mặt' : me.name;
        appendEvent(gSS, 'SP_MOC2', sid, targetId, isAnM2 ? 'AN_DANH' : 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, { usedNoLoss: false, refunded: false, anonymous: isAnM2 });
        appendEvent(gSS, 'HOT_NEWS', sid, 'ALL', 'CONG_KHAI', 'ACTIVE', nowMs + 48 * 3600000, { tag: '💚 CỨU BẠN', msg: isAnM2 ? '🕵️ Một ân nhân giấu mặt vừa gửi Bùa Mộc Cứu Bạn (0 mất máu + 3 soi chữ) cho 1 bạn trong lớp!' : (me.name + ' vừa gửi Bùa Mộc Cứu Bạn giúp ' + tg.name + '!') });
        if (typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.pushAlert_(gSS, targetId, '💚 ĐƯỢC CỨU BẠN SỔ ĐEN!', gM2 + ' vừa tặng bạn buff 0 mất máu Sổ Đen + 3 lượt Kính Lúp soi chữ!', 'WIN');
        StudyS16.modifyInvInLock(gSS, targetId, 'LOUPE', 3);
        events.forEach(function (e) { if (e.type === 'SOS_CALL' && e.sender === targetId && e.state === 'ACTIVE') updateEvent(gSS, e.rowNum, 'RESCUED', null, null); });
        return { status: 'ok', balance: rM2.balance, goldDelta: rM2.delta, inventory: rM2.inventory, message: '💚 Đã tặng Gói Cứu Bạn Sổ Đen (0 mất máu + 3 Kính Lúp soi chữ) cho ' + tg.name + '!' };
      }
      if (spell === 'SP_MOC1') {
        if (!Number(rules.SP_MOC1_ON)) return { status: 'error', message: 'Bùa Học Chung đang tắt!' };
        if (events.some(function (e) { return e.type === 'SP_MOC1' && e.sender === sid && e.timeMs >= nowMs - 7 * 86400000; })) return { status: 'error', message: 'Bùa Mộc - Học Chung 48h chỉ mở tối đa 1 lần / tuần!' };
        var rM1 = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_MOC1', rules.SP_MOC1_COST || 2000, 'MOC1_' + sid + '_' + nowMs, 'Bùa Mộc - Học Chung 48h cùng ' + tg.name, fromBalo);
        if (!rM1.ok) return { status: 'error', message: rM1.message };
        appendEvent(gSS, 'SP_MOC1', sid, targetId, 'CONG_KHAI', 'ACTIVE', nowMs + (parseInt(rules.SP_MOC1_HOURS, 10) || 48) * 3600000, { doneA: false, doneB: false });
        return { status: 'ok', balance: rM1.balance, goldDelta: rM1.delta, inventory: rM1.inventory, message: '🌿 Đã lập kèo Học Chung 48h cùng ' + tg.name + ' (cả 2 >= 8.5đ nhận +1 🟡 Rương Nhiệm Vụ)!' };
      }
      if (spell === 'SP_THO2') {
        if (!Number(rules.SP_THO2_ON)) return { status: 'error', message: 'Bùa Hóa Hình đang tạm tắt!' };
        var rP2 = BaloShopS16.consumeOrCharge(gSS, sid, me, 'SP_THO2', rules.SP_THO2_COST || 2400, 'THO2_' + sid + '_' + nowMs, 'Bùa Thổ - Hóa Hình 24h', fromBalo);
        if (!rP2.ok) return { status: 'error', message: rP2.message };
        var pk = PRANK_PETS[Math.floor(Math.random() * PRANK_PETS.length)];
        appendEvent(gSS, 'SP_THO2', sid, targetId, 'AN_DANH', 'ACTIVE', nowMs + (parseInt(rules.SP_THO2_HOURS, 10) || 24) * 3600000, { icon: pk.icon, title: pk.title, victimMsg: 'Kẻ Giấu Mặt đã hóa hình Linh Vệ Sĩ của bạn thành [' + pk.icon + ' ' + pk.title + '] 24h (vui thuần túy, 0 mất Vàng/Giáp)!' });
        return { status: 'ok', balance: rP2.balance, goldDelta: rP2.delta, inventory: rP2.inventory, message: '🎭 Hóa Hình vui thành công! ' + tg.name + ' đã biến thành ' + pk.icon + ' ' + pk.title + ' trong 24h!' };
      }
      if (spell === 'SP_KIM1' || spell === 'SP_BREAK') {
        var onRef = function (peaceEv) { return (typeof ChestS16 !== 'undefined' && ChestS16.onPvpReflectCombo) ? ChestS16.onPvpReflectCombo(gSS, peaceEv) : ''; };
        return V9PvpS16.executeGoldDrainAttack(gSS, grade, sid, me, targetId, tg, spell, params, events, rules, nowMs, onRef);
      }
      return { status: 'error', message: 'Lệnh Bùa Ngũ Hành không hợp lệ: ' + spell };
    }, 12000);
  }

  function onStudyCompleted(gSS, sid, actType, score, secStatus, fixedCount) {
    if (!sid || sid === 'T11' || secStatus !== 'OK') return;
    var rules = SchemaManager.readGlobalRules(false), events = readEvents(gSS), stuMap = getStudentMap(gSS), nowMs = Date.now();
    var isGoodL1 = (actType === 'TEST_L1' && score >= 8.5), isFc = (actType === 'FLASHCARD'), isRev = (actType === 'REVENGE');
    events.forEach(function (e) {
      if (e.state !== 'ACTIVE' || (e.expMs && e.expMs < nowMs)) return;
      if (e.type === 'SP_MOC1' && (e.sender === sid || e.target === sid) && (isGoodL1 || (isRev && fixedCount >= 5))) {
        if (e.sender === sid) e.payload.doneA = true;
        if (e.target === sid) e.payload.doneB = true;
        if (e.payload.doneA && e.payload.doneB) {
          var bG = parseInt(rules.SP_MOC1_BONUS, 10) || 0;
          if (stuMap[e.sender] && stuMap[e.target]) {
            if (bG > 0) {
              Ledger.commitInternal_(gSS, { txId: 'STA_' + e.id, studentId: e.sender, category: 'PVP_IN', description: 'Hoàn thành Học Chung cùng ' + stuMap[e.target].name, deltaGold: bG });
              Ledger.commitInternal_(gSS, { txId: 'STB_' + e.id, studentId: e.target, category: 'PVP_IN', description: 'Hoàn thành Học Chung cùng ' + stuMap[e.sender].name, deltaGold: bG });
            }
            StudyS16.modifyInvInLock(gSS, e.sender, '_cQuest', 1);
            StudyS16.modifyInvInLock(gSS, e.target, '_cQuest', 1);
          }
          updateEvent(gSS, e.rowNum, 'COMPLETED', null, e.payload);
        } else updateEvent(gSS, e.rowNum, null, null, e.payload);
      }
      if (e.type === 'SP_MOC2' && e.target === sid && isRev && fixedCount >= 3 && !e.payload.refunded) {
        if (stuMap[e.sender] && (parseInt(rules.SP_MOC2_REFUND, 10) || 0) > 0) Ledger.commitInternal_(gSS, { txId: 'M2RF_' + e.id, studentId: e.sender, category: 'PVP_IN', description: 'Hoàn thưởng Nghĩa Hiệp Cứu Bạn', deltaGold: parseInt(rules.SP_MOC2_REFUND, 10) });
        e.payload.refunded = true; e.payload.usedNoLoss = true; updateEvent(gSS, e.rowNum, 'COMPLETED', null, e.payload);
      }
      if (e.type === 'AMNESTY_QUEST' && e.sender === sid) {
        if (isFc) e.payload.fcDone = true;
        if (isRev && fixedCount > 0) e.payload.fixedNow = (e.payload.fixedNow || 0) + fixedCount;
        updateEvent(gSS, e.rowNum, null, null, e.payload);
      }
    });
  }

  function tickGhostLogins(gSS, rawSid) {
    var sid = String(rawSid || '').trim().toUpperCase(); if (!sid || sid === 'T11') return;
    try { readEvents(gSS).forEach(function (e) { if (e.type === 'GHOST_QUEST' && e.target === sid && e.state === 'ACTIVE' && (!e.expMs || e.expMs > Date.now())) { var tr = parseInt(e.payload.triggerAtLogin, 10) || 0, cu = parseInt(e.payload.loginCount, 10) || 0; if (tr > 0 && cu < tr) { e.payload.loginCount = cu + 1; updateEvent(gSS, e.rowNum, null, null, e.payload); } else if (e.payload.deferredOnce && !e.payload.mustForceNow) { e.payload.mustForceNow = true; updateEvent(gSS, e.rowNum, null, null, e.payload); } } }); } catch (eG) {}
  }
  return {
    readEvents: readEvents, tickGhostLogins: tickGhostLogins, appendEvent: appendEvent, updateEvent: updateEvent,
    getStudentMap: getStudentMap, isExamLocked: isExamLocked, hasOverdueDeadline: hasOverdueDeadline,
    hasPairLock: hasPairLock, getActiveShieldUntil: getActiveShieldUntil,
    getStudentState: getStudentState, handleAction: handleAction, onStudyCompleted: onStudyCompleted
  };
})();
