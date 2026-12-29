// =========================================================================
// FILE: 02_API_Router.gs | S16 V9.0 (Router + livePulse 0.2s + Grade 6 Peace)
// =========================================================================
function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  return s16FormatOut_(S16Gateway.dispatch('GET', params));
}
function doPost(e) {
  var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
  if (raw.length > 9000000) return s16FormatOut_({ status: 'error', message: 'Dữ liệu quá lớn.' });
  var payload = {};
  try { payload = JSON.parse(raw); } catch (err) { return s16FormatOut_({ status: 'error', message: 'Invalid JSON' }); }
  return s16FormatOut_(S16Gateway.dispatch('POST', payload));
}
function apiDispatchGetFromClient(mode, paramsObj) {
  return JSON.stringify(S16Gateway.dispatch('POST', Object.assign({}, paramsObj || {}, { mode: mode || 'ping', _request: 'GET' })));
}
function apiDispatchPostFromClient(payload) {
  return JSON.stringify(S16Gateway.dispatch('POST', payload || {}));
}
function s16FormatOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function s16DenyIfNotAdmin_(params) {
  var chk = CoreHub.verifyAdminToken(params && params.adminToken);
  if (!chk.ok) return { status: 'error', authRequired: true, message: 'Phiên Quản trị chưa xác thực! Vui lòng đăng nhập Admin.' };
  return null;
}

// VI NHIP RAM livePulse (120-250ms, 0 ScriptLock, 0 mo Sheet khi co CacheService!)
function s16ApiLivePulse_(grade, fRec, params) {
  var g = CoreHub.normalizeGrade(grade), sid = String(params.studentId || '').trim().toUpperCase();
  var cache = CacheService.getScriptCache();
  var live = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.readLivePulse(g) : null;
  var fromCache = !!live;
  if (!live) {
    try {
      var gSS = CoreHub.getGradeSS(g), rules = SchemaManager.readGlobalRules(false);
      var tr = (typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getTreasuryState(gSS, rules) : { pool: 0 };
      var evs = (typeof PvPS16 !== 'undefined') ? PvPS16.readEvents(gSS) : [];
      var wb = (typeof BossWorldChestS16 !== 'undefined') ? BossWorldChestS16.getWorldBossState(gSS, rules, evs, '') : { cycle: 1, hp: 20000, maxHp: 20000, hpPct: 100, topContributors: [], contributorCount: 0 };
      if (typeof BossWorldChestS16 !== 'undefined' && BossWorldChestS16.pushBossLivePulse_) BossWorldChestS16.pushBossLivePulse_(gSS, wb, tr.pool, null, evs);
      live = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.readLivePulse(g) : { pool: tr.pool, cycle: wb.cycle, hp: wb.hp, maxHp: wb.maxHp, hpPct: wb.hpPct, topContributors: wb.topContributors };
    } catch (eL) { live = { pool: 0, cycle: 1, hp: 20000, maxHp: 20000, hpPct: 100 }; }
  }
  var hasAlert = (fRec && fRec.sheetId && sid && sid !== 'T11') ? !!cache.get('S16_ALFLAG_' + fRec.sheetId + '_' + sid) : false;
  return {
    status: 'ok', grade: g, cached: fromCache, serverMs: Date.now(),
    fleetStatus: fRec.status, epochBoot: CoreHub.getEpochBoot(), hasAlert: hasAlert, live: live
  };
}

function s16RouteGet_(mode, params) {
  try {
    var grade = CoreHub.normalizeGrade(params.grade);
    var fleet = CoreHub.getFleetMap(false), fRec = fleet[grade] || { status: 'LIVE', seasonId: 'HK2_2026' };
    if (mode === 'ping') {
      return {
        status: 'ok', buildId: S16_META.buildId, clientVersion: S16_META.clientVersion, epochBoot: CoreHub.getEpochBoot(),
        grade: grade, seasonId: fRec.seasonId, fleetStatus: fRec.status,
        serverTime: CoreHub.formatDateVN(CoreHub.nowVN(), true)
      };
    }
    if (mode === 'livePulse') return s16ApiLivePulse_(grade, fRec, params);
    if (mode === 'init') return s16ApiInit_(grade, fRec);
    if (mode === 'loginSync') return s16ApiLoginSync_(grade, fRec, params);
    if (mode === 'loginFast') return s16ApiLoginFast_(grade, fRec, params);
    if (mode === 'getLogsPage') return s16ApiGetLogsPage_(grade, params);
    if (mode === 'getBank') return s16ApiGetBank_(grade);
    if (mode === 'getGlobalContent') return s16ApiGetGlobalContent_();
    if (mode === 'heartbeat') return s16ApiHeartbeat_(grade, fRec, params);
    if (mode === 'getRules') return { status: 'ok', rules: SchemaManager.readGlobalRules(false) };
    if (mode === 'runPhase1SmokeTest') { var deny1 = s16DenyIfNotAdmin_(params); if (deny1) return deny1; return runPhase1SmokeTest(); }
    if (mode === 'getPvpState' && typeof PvPS16 !== 'undefined') { if (CoreHub.isPreviewLocked(grade, params.studentId)) return { status: 'ok', previewMode: true, pvpAttackOn: grade !== '6', activeBuffs: {}, treasury: { pool: 0, hp: 5, maxHp: 5 }, tickerMsgs: [], hotNews: [], matBao: [], mysteryInbox: [], pendingDuels: [], activeRains: [], sosList: [], myTickets: [], inbox: [], targets: [], chestState: null }; return PvPS16.getStudentState(grade, params.studentId); }
    if (mode === 'bossTetAction' && typeof BossTetPvpS16 !== 'undefined') { if (CoreHub.isPreviewLocked(grade, params.studentId)) return { status: 'error', previewLocked: true, message: '📚 App đang ở Chế Độ Khởi Động (Chỉ học Flashcard & tham quan).' }; return BossTetPvpS16.handleAction(grade, params); }
    if (mode === 'ts10Action' && typeof Ts10S16 !== 'undefined') return Ts10S16.handleAction(grade, params);
    if (mode === 'studentPenaltyAction' && typeof StudentPenaltyS16 !== 'undefined') { if (CoreHub.isPreviewLocked(grade, params.studentId)) return { status: 'error', previewLocked: true, message: '📚 App đang ở Chế Độ Khởi Động (Chỉ học Flashcard & tham quan).' }; return StudentPenaltyS16.handleStudentAction(grade, params); }
    if (mode === 'telemetryAction' && typeof ErrorTelemetryS16 !== 'undefined') { if (String(params.cmd || params.action) !== 'ingestBatch') { var denyT = s16DenyIfNotAdmin_(params); if (denyT) return denyT; } return ErrorTelemetryS16.handleAction(grade, params); }
    if (mode === 'betaAction' && typeof BetaOpsS16 !== 'undefined') { if (String(params.cmd || params.action) !== 'submitBugReport') { var denyB = s16DenyIfNotAdmin_(params); if (denyB) return denyB; } return BetaOpsS16.handleAction(grade, params); }
    if (mode === 'adminAction') { var denyA = s16DenyIfNotAdmin_(params); if (denyA) return denyA; if (params.cmd === 'auditProperties' && CoreHub.auditProperties) return CoreHub.auditProperties(); if (typeof AdminS16 !== 'undefined') return AdminS16.handleAction(grade, params); return { status: 'error', message: 'Thiếu AdminS16.' }; }
    if (mode === 'vaultAction') { var denyV = s16DenyIfNotAdmin_(params); if (denyV) return denyV; if (typeof SecretVaultS16 !== 'undefined') return SecretVaultS16.handleAction(params); return { status: 'error', message: 'Thiếu SecretVaultS16!' }; }
    if (mode === 'penaltyAction') { var denyP = s16DenyIfNotAdmin_(params); if (denyP) return denyP; if (typeof PenaltyAiS16 !== 'undefined') return PenaltyAiS16.handleAction(grade, params); return { status: 'error', message: 'Thiếu PenaltyAiS16!' }; }
    return { status: 'error', message: 'Không hỗ trợ mode GET: ' + mode };
  } catch (err) {
    try { if (typeof ErrorTelemetryS16 !== 'undefined') ErrorTelemetryS16.recordServerError(params.grade, params.studentId, 'GET:' + mode, err); } catch (logErr) {}
    return { status: 'error', serverFailure: true, message: CoreHub.scrubSecrets(err && err.message ? err.message : String(err)) };
  }
}

function s16ApiInit_(grade, fRec) {
  if (fRec.status === 'MAINTENANCE') return { status: 'maintenance', clientVersion: S16_META.clientVersion, message: 'Hệ thống đang bảo trì 5 phút. Thầy sẽ mở lại ngay!' };
  var epNow = CoreHub.getEpochBoot(), cache = CacheService.getScriptCache(), cKey = 'S16_INIT_' + grade, hit = cache.get(cKey);
  if (hit) { try { var cObj = JSON.parse(hit); if (cObj && cObj.fleetStatus === fRec.status && cObj.epochBoot === epNow) return cObj; } catch (e) {} }
  var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS, students = [];
  if (stuSh && stuSh.getLastRow() > 1) {
    var vals = stuSh.getRange(2, 1, stuSh.getLastRow() - 1, 13).getValues(), isSb = (grade === 'SANDBOX'), nowS = Date.now();
    for (var i = 0; i < vals.length; i++) {
      var id = String(vals[i][S.ID] || '').trim().toUpperCase(), st = String(vals[i][S.STATUS] || 'ACTIVE').trim().toUpperCase();
      if (!id || st === 'PAUSED' || id === 'T11') continue;
      if (!isSb && (st === 'TEST' || CoreHub.isStealthTestId(id))) continue;
      var invS = CoreHub.safeJsonParse(vals[i][S.INV_JSON], {}), nk = (invS._nickname && (parseInt(invS._nickExp, 10) || 0) > nowS) ? (' [' + invS._nickname + ']') : '';
      students.push({ id: id, name: String(vals[i][S.NAME] || id) + nk, lop: String(vals[i][S.LOP] || ''), startUnit: parseInt(vals[i][S.START_UNIT], 10) || 1, status: st, gold: Math.round(parseFloat(vals[i][S.GOLD]) || 0) });
    }
  }
  var cfg = SchemaManager.readGradeConfig(gSS), rules = SchemaManager.readGlobalRules(false);
  var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(gSS, grade) : (grade !== '6');
  var out = {
    status: 'ok', grade: grade, buildId: S16_META.buildId, clientVersion: S16_META.clientVersion, epochBoot: epNow,
    seasonId: String(fRec.seasonId || cfg.SEASON_ID || 'HK2_2026'), fleetStatus: fRec.status, pvpAttackOn: pvpOn,
    goldPerVnd: Math.max(1, Math.round((parseFloat(rules.EXCHANGE_GOLD_PER_1K_VND) || 10000) / 1000)),
    semesterStartUnit: parseInt(cfg.SEMESTER_START_UNIT, 10) || 7,
    maxUnit: parseInt(cfg.MAX_UNIT, 10) || 8, targetUnit: parseInt(cfg.REPORT_TARGET_UNIT, 10) || 7,
    vocabVersion: String(cfg.VOCAB_VERSION || 'V16_1'), baoBai: String(cfg.BAO_BAI_TEXT || ''), noteManual: String(cfg.NOTE_MANUAL || ''),
    deadlines: SchemaManager.readDeadlines(gSS), students: students, rules: rules, adminAuthRequired: true
  };
  try { var js = JSON.stringify(out); if (js.length < 75000) cache.put(cKey, js, 45); } catch (e) {}
  return out;
}

function s16ApiLoginSync_(grade, fRec, params) {
  var sid = String(params.studentId || '').trim().toUpperCase(), token = String(params.deviceId || params.token || '').trim();
  if (!sid) return { status: 'error', message: 'Thiếu Mã HS!' };
  if (fRec.status === 'MAINTENANCE' && sid !== 'T11') return { status: 'maintenance', message: 'Hệ thống đang bảo trì 5 phút!' };
  if (sid === 'T11') {
    return { status: 'ok', grade: grade, clientVersion: S16_META.clientVersion, epochBoot: CoreHub.getEpochBoot(), seasonId: String(fRec.seasonId || 'HK2_2026'), fleetStatus: fRec.status, profile: { id: 'T11', name: 'Thầy Tiến (Admin)', gold: 0 }, attendance: { awarded: false, amount: 0 }, tax: { taxed: false, amount: 0 }, recentLogs: [], totalLogsCount: 0, dashboardCache: {}, pvpState: null };
  }
  var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS, found = Ledger.findStudentRow_(stuSh, sid);
  if (!found) return { status: 'error', message: 'Mã HS [' + sid + '] không tồn tại trong lớp!' };
  if (token) { try { CacheService.getScriptCache().put('S16_SES_' + grade + '_' + sid, token, 21600); } catch (e) {} }
  var isPrevLock = (fRec.status === 'PREVIEW' && !CoreHub.isTestBypassId(sid));
  var attRes = isPrevLock ? { awarded: false, amount: 0 } : Ledger.processServerAttendance(grade, sid);
  var taxRes = isPrevLock ? { taxed: false, amount: 0 } : Ledger.processServerTax(grade, sid);
  var demoTop = false;
  if (!isPrevLock && grade === 'SANDBOX' && (sid === 'T1' || sid === 'T2')) {
    CoreHub.withGradeLock('SANDBOX', function () {
      var fD = Ledger.findStudentRow_(stuSh, sid), cD = fD ? Math.round(parseFloat(fD.data[S.GOLD]) || 0) : 0;
      if (fD && cD !== 500000) {
        Ledger.commitInternal_(gSS, { txId: 'DEMO500K_' + sid + '_' + Date.now(), studentId: sid, category: 'ADMIN', description: 'Tự nạp ví Demo SANDBOX về chuẩn 500.000V khi đăng nhập', deltaGold: 500000 - cD });
        demoTop = true;
      }
    }, 10000);
  }
  var fresh = (attRes.awarded || taxRes.taxed || demoTop) ? Ledger.findStudentRow_(stuSh, sid) : found, row = fresh ? fresh.data : [];
  var invRow = isPrevLock ? {} : CoreHub.safeJsonParse(CoreHub.safeReadVault(row[S.INV_JSON]), {});
  if (!isPrevLock && invRow && invRow._hasGhost && typeof PvPS16 !== 'undefined' && PvPS16.tickGhostLogins) PvPS16.tickGhostLogins(gSS, sid);
  var skipPvp = isPrevLock || String(params.fast || '') === '1', page = s16ApiGetLogsPage_(grade, { studentId: sid, offset: 0, limit: skipPvp ? 20 : 30 });
  var prevFcCnt = isPrevLock ? page.logs.filter(function (x) { return x.act === 'PREVIEW_FLASHCARD' && x.secStatus === 'OK'; }).length : 0;
  return {
    status: 'ok', grade: grade, clientVersion: S16_META.clientVersion, epochBoot: CoreHub.getEpochBoot(),
    seasonId: String(fRec.seasonId || 'HK2_2026'), fleetStatus: fRec.status, previewMode: isPrevLock, previewDoneCount: prevFcCnt,
    profile: fresh ? {
      id: sid, name: String(row[S.NAME] || sid), lop: String(row[S.LOP] || ''), startUnit: parseInt(row[S.START_UNIT], 10) || 1,
      gold: isPrevLock ? 0 : Math.round(parseFloat(row[S.GOLD]) || 0), lastAttend: String(row[S.LAST_ATTEND] || ''), lastRevenge: String(row[S.LAST_REVENGE] || ''),
      farmState: isPrevLock ? {} : CoreHub.safeJsonParse(row[S.FARM_JSON], {}), inventory: invRow,
      blackbook: isPrevLock ? { errors: [], fixed: [] } : CoreHub.safeNormalizeBlackbook(row[S.BB_JSON]),
      memoryBox: CoreHub.safeNormalizeMemoryBox(row[S.MEM_JSON]), penaltyChecked: String(row[S.PENALTY_CHK] || '')
    } : null,
    attendance: attRes, tax: taxRes, recentLogs: isPrevLock ? [] : page.logs, totalLogsCount: isPrevLock ? 0 : page.total,
    dashboardCache: isPrevLock ? {} : s16ReadDashboardCache_(grade),
    pvpState: (!skipPvp && typeof PvPS16 !== 'undefined') ? PvPS16.getStudentState(grade, sid) : null
  };
}
function s16ApiLoginFast_(grade, fRec, params) {
  var sid = String(params.studentId || '').trim().toUpperCase();
  if (fRec.status === 'MAINTENANCE' && sid !== 'T11') return { status: 'maintenance', clientVersion: S16_META.clientVersion, message: 'Hệ thống đang bảo trì 5 phút!' };
  var init = s16ApiInit_(grade, fRec); if (init.status !== 'ok') return init;
  var sync = s16ApiLoginSync_(grade, fRec, Object.assign({}, params, { fast: '1' })); if (sync.status !== 'ok') return sync;
  return { status: 'ok', clientVersion: S16_META.clientVersion, epochBoot: init.epochBoot, init: init, sync: sync };
}
function s16ApiGetLogsPage_(grade, params) {
  var sid = String(params.studentId || '').trim().toUpperCase(), offset = Math.max(0, parseInt(params.offset, 10) || 0), limit = Math.max(1, Math.min(100, parseInt(params.limit, 10) || 30));
  var gSS = CoreHub.getGradeSS(grade), logSh = gSS.getSheetByName('Logs'), L = COL_MAP.LOGS, lr = logSh ? logSh.getLastRow() : 0;
  if (!logSh || lr < 2 || !sid) return { status: 'ok', total: 0, logs: [] };
  var colC = logSh.getRange(2, L.SID + 1, lr - 1, 1).getValues(), hits = [];
  for (var i = colC.length - 1; i >= 0; i--) if (String(colC[i][0] || '').trim().toUpperCase() === sid) hits.push(i + 2);
  var slice = hits.slice(offset, offset + limit);
  if (!slice.length) return { status: 'ok', total: hits.length, offset: offset, logs: [] };
  var minR = slice[slice.length - 1], maxR = slice[0], block = logSh.getRange(minR, 1, maxR - minR + 1, 17).getValues();
  var logs = slice.map(function (rn) {
    var r = block[rn - minR];
    return { time: CoreHub.formatDateVN(r[L.TIME], true), txId: String(r[L.TX_ID] || ''), act: String(r[L.ACT_TYPE] || ''), subj: String(r[L.SUBJECT] || ''), unit: String(r[L.UNIT_PART] || ''), att: parseInt(r[L.ATTEMPT], 10) || 1, score: parseFloat(r[L.SCORE]) || 0, c: parseInt(r[L.CORRECT], 10) || 0, w: parseInt(r[L.WRONG], 10) || 0, t: parseInt(r[L.TOTAL], 10) || 0, sec: parseInt(r[L.DUR_SEC], 10) || 0, combo: parseInt(r[L.MAX_COMBO], 10) || 0, secStatus: CoreHub.secCode(r[L.SEC_STATUS]), secLabel: CoreHub.secLabel(r[L.SEC_STATUS]), errors: String(r[L.ERRORS] || ''), anXa: (r[L.AN_XA] === true || String(r[L.AN_XA]).toUpperCase() === 'TRUE') };
  });
  return { status: 'ok', total: hits.length, offset: offset, logs: logs };
}
function s16ApiGetBank_(grade) {
  var gSS = CoreHub.getGradeSS(grade), cfg = SchemaManager.readGradeConfig(gSS), ver = String(cfg.VOCAB_VERSION || 'V16_1');
  var cKey = 'S16_BK_' + grade + '_' + ver, cache = CacheService.getScriptCache(), nStr = cache.get(cKey + '_N');
  if (nStr) {
    var nC = parseInt(nStr, 10) || 0, ks = [], okAll = nC > 0, joined = '';
    for (var ci = 0; ci < nC; ci++) ks.push(cKey + '_' + ci);
    var cmap = okAll ? cache.getAll(ks) : null;
    for (var cj = 0; cj < nC; cj++) { if (!cmap || !cmap[ks[cj]]) { okAll = false; break; } joined += cmap[ks[cj]]; }
    if (okAll) { try { return JSON.parse(joined); } catch (e) {} }
  }
  var sh = gSS.getSheetByName('VocabBank'), B = COL_MAP.BANK, dict = {};
  if (sh && sh.getLastRow() > 1) {
    var vals = sh.getDataRange().getValues();
    for (var i = 1; i < vals.length; i++) {
      var r = vals[i]; if (!r[B.VN]) continue;
      var u = String(r[B.UNIT] || '1').trim(), tp = String(r[B.TYPE] || 'vocab').trim().toLowerCase(), k = tp + '_U' + u;
      (dict[k] = dict[k] || []).push({ part: parseInt(r[B.PART], 10) || 0, vn: String(r[B.VN]), en: String(r[B.EN] || ''), type: tp, meaning: String(r[B.MEANING] || ''), cefr: String(r[B.CEFR] || 'B1'), examples: String(r[B.EXAMPLES] || ''), trap: String(r[8] || '').trim() });
    }
  }
  var out = { status: 'ok', version: ver, bank: dict };
  try {
    var str = JSON.stringify(out), CH = 30000, tot = Math.ceil(str.length / CH);
    if (tot <= 18) { var pObj = {}; pObj[cKey + '_N'] = String(tot); for (var ck = 0; ck < tot; ck++) pObj[cKey + '_' + ck] = str.substring(ck * CH, (ck + 1) * CH); cache.putAll(pObj, 21600); }
  } catch (e) {}
  return out;
}
function s16ApiGetGlobalContent_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('S16_CONTENT_V1');
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var sh = CoreHub.getMasterSS().getSheetByName('Global_Content'), C = COL_MAP.CONTENT, faq = [], stories = [];
  if (sh && sh.getLastRow() > 1) {
    var vals = sh.getDataRange().getValues();
    for (var i = 1; i < vals.length; i++) {
      if (String(vals[i][C.STATUS] || 'ON').trim().toUpperCase() !== 'ON') continue;
      var tp = String(vals[i][C.TYPE] || '').trim().toUpperCase(), item = { id: vals[i][C.ID], group: String(vals[i][C.GROUP] || ''), title: String(vals[i][C.TITLE] || ''), body: String(vals[i][C.BODY] || '') };
      if (tp === 'FAQ') faq.push(item); else if (tp === 'STORY') stories.push(item);
    }
  }
  var out = { status: 'ok', faq: faq, stories: stories };
  try { cache.put('S16_CONTENT_V1', JSON.stringify(out), 600); } catch (e) {}
  return out;
}
function s16ReadDashboardCache_(grade) {
  var cache = CacheService.getScriptCache(), cKey = 'S16_DASH_' + grade, hit = cache.get(cKey);
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var mSS = CoreHub.getMasterSS(), flSh = mSS.getSheetByName('Fleet_Registry'), F = COL_MAP.FLEET;
  if (flSh && flSh.getLastRow() > 1) {
    var vals = flSh.getDataRange().getValues();
    for (var i = 1; i < vals.length; i++) {
      if (CoreHub.normalizeGrade(vals[i][F.GRADE]) === grade) {
        var obj = CoreHub.safeJsonParse(CoreHub.safeReadVault(vals[i][F.DASH_CACHE]), {});
        try { cache.put(cKey, JSON.stringify(obj), 600); } catch (e) {}
        return obj;
      }
    }
  }
  return {};
}
function s16ApiHeartbeat_(grade, fRec, params) {
  var sid = String(params.studentId || '').trim().toUpperCase(), token = String(params.deviceId || params.token || ''), cache = CacheService.getScriptCache(), kicked = false;
  if (sid && sid !== 'T11' && token) { var saved = cache.get('S16_SES_' + grade + '_' + sid); if (saved && saved !== token) kicked = true; }
  var hasFlag = (fRec && fRec.sheetId && sid && sid !== 'T11') ? !!cache.get('S16_ALFLAG_' + fRec.sheetId + '_' + sid) : false;
  var al = (!kicked && hasFlag && typeof BossTetPvpS16 !== 'undefined') ? BossTetPvpS16.getUnreadAlerts(grade, sid) : [];
  return { status: kicked ? 'kicked' : 'ok', clientVersion: S16_META.clientVersion, epochBoot: CoreHub.getEpochBoot(), seasonId: fRec.seasonId, fleetStatus: fRec.status, alerts: al };
}

function s16RoutePost_(params) {
  try {
    var action = String(params.mode || params.action || '').trim(), grade = CoreHub.normalizeGrade(params.grade);
    if (action === 'verifyAdminLogin') { var vr = CoreHub.verifyAdminPassword(params.password || ''); return { status: vr.ok ? 'ok' : 'error', authorized: vr.ok, adminToken: vr.token, configured: vr.configured, message: vr.message }; }
    if (action === 'verifyParentPin') return S16Security.parentPin(grade, params);
    if (action === 'saveMemoryBox') {
      var mSid = String(params.studentId || '').trim().toUpperCase();
      return CoreHub.withGradeLock(grade, function () {
        var stuSh = CoreHub.getGradeSS(grade).getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, mSid);
        if (!f) return { status: 'error', message: 'Không tìm thấy HS!' };
        CoreHub.safeWriteVault(stuSh, f.row, COL_MAP.STUDENTS.MEM_JSON + 1, JSON.stringify(CoreHub.safeNormalizeMemoryBox(params.memoryBox)), mSid + '_MEM');
        return { status: 'ok' };
      }, 8000);
    }
    if (CoreHub.isPreviewLocked(grade, params.studentId)) {
      var allowPrev = (action === 'studyAction' && String(params.action || '') === 'submitFlashcard') || (action === 'betaAction' && String(params.cmd || params.action || '') === 'submitBugReport');
      if (!allowPrev && ['studyAction', 'pvpAction', 'communityAction', 'chestAction', 'economyAction', 'bossTetAction', 'studentPenaltyAction'].indexOf(action) > -1) {
        return { status: 'error', previewLocked: true, message: '📚 App đang ở Chế Độ Khởi Động (Chỉ học Flashcard & tham quan).' };
      }
    }
    if (action === 'studyAction' && typeof StudyS16 !== 'undefined') return StudyS16.handleAction(grade, params);
    if (action === 'pvpAction' && typeof PvPS16 !== 'undefined') return PvPS16.handleAction(grade, params);
    if (action === 'communityAction' && typeof CommunityS16 !== 'undefined') return CommunityS16.handleAction(grade, params);
    if (action === 'chestAction' && typeof ChestS16 !== 'undefined') return ChestS16.handleAction(grade, params);
    if (action === 'economyAction' && typeof EconomyS16 !== 'undefined') return EconomyS16.handleAction(grade, params);
    if (action === 'bossTetAction' && typeof BossTetPvpS16 !== 'undefined') return BossTetPvpS16.handleAction(grade, params);
    if (action === 'ts10Action' && typeof Ts10S16 !== 'undefined') return Ts10S16.handleAction(grade, params);
    if (action === 'studentPenaltyAction' && typeof StudentPenaltyS16 !== 'undefined') return StudentPenaltyS16.handleStudentAction(grade, params);
    if (action === 'telemetryAction' && typeof ErrorTelemetryS16 !== 'undefined') { if (String(params.cmd || params.action) !== 'ingestBatch') { var denyT2 = s16DenyIfNotAdmin_(params); if (denyT2) return denyT2; } return ErrorTelemetryS16.handleAction(grade, params); }
    if (action === 'betaAction' && typeof BetaOpsS16 !== 'undefined') { if (String(params.cmd || params.action) !== 'submitBugReport') { var denyB2 = s16DenyIfNotAdmin_(params); if (denyB2) return denyB2; } return BetaOpsS16.handleAction(grade, params); }
    if (action === 'adminAction' || action === 'simAction' || action === 'deployAction' || action === 'penaltyAction' || action === 'vaultAction') {
      var deny = s16DenyIfNotAdmin_(params); if (deny) return deny;
      if (action === 'adminAction' && typeof AdminS16 !== 'undefined') return AdminS16.handleAction(grade, params);
      if (action === 'simAction' && typeof SimS16 !== 'undefined') return SimS16.handleAction(grade, params);
      if (action === 'deployAction' && typeof DeployS16 !== 'undefined') return DeployS16.handleAction(grade, params);
      if (action === 'penaltyAction' && typeof PenaltyAiS16 !== 'undefined') return PenaltyAiS16.handleAction(grade, params);
      if (action === 'vaultAction' && typeof SecretVaultS16 !== 'undefined') return SecretVaultS16.handleAction(params);
      return { status: 'error', message: 'Thiếu module ' + action };
    }
    return { status: 'error', message: 'Không hỗ trợ lệnh POST: ' + action };
  } catch (err) {
    try { if (typeof ErrorTelemetryS16 !== 'undefined') ErrorTelemetryS16.recordServerError(params.grade, params.studentId, 'POST:' + (params.mode || params.action), err); } catch (logErr) {}
    return { status: 'error', serverFailure: true, message: CoreHub.scrubSecrets(err && err.message ? err.message : String(err)) };
  }
}

function runPhase1SmokeTest() {
  return CoreHub.withGradeLock('SANDBOX', function () {
    var started = Date.now(), checks = [], master = CoreHub.getMasterSS();
    function chk(name, fn) { var at = Date.now(); try { checks.push({ name: name, ok: true, ms: Date.now() - at, detail: String(fn()) }); } catch (e) { checks.push({ name: name, ok: false, ms: Date.now() - at, detail: CoreHub.scrubSecrets(String(e.message || e)) }); } }
    var fleet = CoreHub.getFleetMap(true), rec = fleet.SANDBOX, ss = null;
    chk('1. Bốn bảng Master', function () { ['Fleet_Registry','Global_Rules','Global_Content','Release_Log'].forEach(function (n) { if (!master.getSheetByName(n)) throw new Error('Thiếu ' + n); }); return 'Đủ 4 bảng Master.'; });
    chk('2. Con trỏ và sáu bảng SANDBOX', function () { if (!rec || !/^[A-Za-z0-9_-]{25,}$/.test(rec.sheetId)) throw new Error('Sheet ID SANDBOX không hợp lệ.'); ss = SpreadsheetApp.openById(rec.sheetId); ['Students','VocabBank','Config_LichHoc','Logs','Ledger','Events'].forEach(function (n) { if (!ss.getSheetByName(n)) throw new Error('Thiếu ' + n); }); return 'Đủ 6 bảng SANDBOX.'; });
    chk('3. Chế độ T11 không mật khẩu; token rỗng vẫn bị chặn', function () { if (CoreHub.verifyAdminToken('').ok) throw new Error('Token rỗng vượt xác thực!'); return 'OK.'; });
    chk('4. ScriptLock tái nhập', function () { return CoreHub.withGradeLock('SANDBOX', function () { return 'OK.'; }); });
    chk('5. Nhật ký cần đối soát', function () { if (!ss) throw new Error('Không đọc được SANDBOX.'); var pending = S16Operations.records(ss, 'AUDIT_REQUEST').filter(function (r) { return r.state !== 'DONE'; }).length + S16Operations.records(ss, 'AUDIT_LEDGER').filter(function (r) { return r.state !== 'DONE'; }).length; if (pending) throw new Error('Còn ' + pending + ' bản ghi treo.'); return '0 giao dịch treo.'; });
    chk('6. Độ rộng bảng', function () { if (!ss) throw new Error('Chưa mở được SANDBOX.'); [['Students',16],['Ledger',8],['Logs',17],['Events',9]].forEach(function (x) { if (ss.getSheetByName(x[0]).getLastColumn() < x[1]) throw new Error('Thiếu cột ' + x[0]); }); return 'Đủ cột.'; });
    chk('7. API không nhận thông tin đăng nhập qua GET', function () { if (S16Gateway.dispatch('GET', { mode: 'init', grade: 'SANDBOX', pin: '123' }).status !== 'error') throw new Error('GET credentials chưa bị chặn.'); return 'Đã chặn GET credentials.'; });
    chk('8. Khối được phép', function () { S16Security.assertGrade('SANDBOX'); return S16Security.allowedGrades().join(', '); });
    var passed = checks.filter(function (c) { return c.ok; }).length;
    return { status: 'ok', readyForLive: false, scope: 'READINESS_ONLY', buildId: S16_META.buildId, total: checks.length, passed: passed, failed: checks.length - passed, durationMs: Date.now() - started, checks: checks };
  });
}
function runPhase1SmokeTestUI() {
  var r = runPhase1SmokeTest(), lines = ['SMOKE TEST S16: ' + r.passed + '/' + r.total + ' ĐẠT (' + r.durationMs + 'ms)'];
  r.checks.forEach(function (c) { lines.push('[' + (c.ok ? 'ĐẠT' : 'LỖI') + '] ' + c.name + ' => ' + c.detail); });
  SpreadsheetApp.getUi().alert(lines.join('\n'));
}
