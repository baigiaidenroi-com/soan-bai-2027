// =========================================================================
// FILE: 07_Admin_Cockpit.gs | S16 V9.0 (Cockpit + Quy Doi VND 10V=1d + Unit 72h)
// =========================================================================

var AdminS16 = (function () {
  function goldPerVnd_() {
    var r = SchemaManager.readGlobalRules(false);
    return Math.max(1, Math.round((parseFloat(r.EXCHANGE_GOLD_PER_1K_VND) || 10000) / 1000));
  }
  function fmtGoldVnd_(gold, rate) {
    var g = Math.round(parseFloat(gold) || 0), vnd = Math.round(g / (rate || 10));
    return g.toLocaleString('vi-VN') + 'V (≈ ' + vnd.toLocaleString('vi-VN') + 'đ)';
  }

  function getMultiGradeCockpit_(force) {
    var cache = CacheService.getScriptCache(), cKey = 'S16_COCKPIT_V1';
    if (!force) { var hit = cache.get(cKey); if (hit) { try { return JSON.parse(hit); } catch (e) {} } }
    var fleet = CoreHub.getFleetMap(!!force), rows = [], rate = goldPerVnd_(), grandGold = 0, grandStudents = 0;
    S16Security.allowedGrades().forEach(function (g) {
      var rec = fleet[g];
      if (!rec || !rec.sheetId) { rows.push({ grade: g, connected: false, status: 'UNLINKED' }); return; }
      try {
        var ss = CoreHub.getGradeSS(g), stuSh = ss.getSheetByName('Students'), logSh = ss.getSheetByName('Logs'), ledSh = ss.getSheetByName('Ledger'), evSh = ss.getSheetByName('Events'), bSh = ss.getSheetByName('VocabBank');
        var unreadMail = 0, activeShouts = 0, newPenalties = 0, nowMs = Date.now(), evLr = evSh ? evSh.getLastRow() : 0;
        if (evSh && evLr > 1) {
          var evs = evSh.getRange(2, 3, evLr - 1, 6).getValues();
          for (var i = 0; i < evs.length; i++) {
            var tp = String(evs[i][0] || ''), st = String(evs[i][4] || '');
            if (tp === 'MAIL_INBOX' && st === 'UNREAD' && String(evs[i][2] || '') === 'T11') unreadMail++;
            if (tp === 'SP_HOA3' && st === 'ACTIVE' && CoreHub.parseDateMs(evs[i][5]) > nowMs) activeShouts++;
            if (tp === 'PENALTY_SUBMIT' && st === 'UNREAD_ADMIN') newPenalties++;
          }
        }
        var activeCnt = 0, sumGold = 0, S = COL_MAP.STUDENTS;
        if (stuSh && stuSh.getLastRow() > 1) {
          var sVals = stuSh.getRange(2, 1, stuSh.getLastRow() - 1, 8).getValues();
          for (var s = 0; s < sVals.length; s++) {
            var idS = String(sVals[s][S.ID] || '').trim().toUpperCase(), stS = String(sVals[s][S.STATUS] || 'ACTIVE').trim().toUpperCase();
            if (!idS || idS === 'T11' || /^(PAUSED|INACTIVE|DELETED)$/.test(stS) || (g !== 'SANDBOX' && (stS !== 'ACTIVE' || CoreHub.isStealthTestId(idS)))) continue;
            activeCnt++; sumGold += Math.max(0, Math.round(parseFloat(sVals[s][S.GOLD]) || 0));
          }
        }
        if (g !== 'SANDBOX') { grandGold += sumGold; grandStudents += activeCnt; }
        var cfg = SchemaManager.readGradeConfig(ss);
        var pvpOn = (typeof V9PvpS16 !== 'undefined') ? V9PvpS16.isPvpAttackEnabled(ss, g) : (g !== '6');
        var totalVnd = Math.round(sumGold / rate), avgGold = activeCnt > 0 ? Math.round(sumGold / activeCnt) : 0;
        rows.push({
          grade: g, connected: true, sheetName: ss.getName(), sheetUrl: ss.getUrl(), status: rec.status, seasonId: String(cfg.SEASON_ID || rec.seasonId),
          pvpAttackOn: pvpOn, students: activeCnt, totalGold: sumGold, totalVnd: totalVnd, avgGold: avgGold, avgVnd: Math.round(avgGold / rate),
          totalGoldLabel: fmtGoldVnd_(sumGold, rate), vocab: Math.max(0, bSh.getLastRow() - 1),
          logs: Math.max(0, logSh.getLastRow() - 1), ledger: Math.max(0, ledSh.getLastRow() - 1),
          maxUnit: parseInt(cfg.MAX_UNIT, 10) || 1, targetUnit: parseInt(cfg.REPORT_TARGET_UNIT, 10) || 1,
          unreadMail: unreadMail, activeShouts: activeShouts, newPenalties: newPenalties
        });
      } catch (e) { rows.push({ grade: g, connected: false, status: 'ERROR', error: e.message }); }
    });
    var vAl = (typeof SecretVaultS16 !== 'undefined') ? SecretVaultS16.getExpiryAlerts() : [];
    var errDig = (typeof ErrorTelemetryS16 !== 'undefined') ? ErrorTelemetryS16.getLatestDigestMeta() : null;
    var out = {
      status: 'ok', buildId: S16_META.buildId, clientVersion: S16_META.clientVersion, goldPerVnd: rate,
      grandTotalStudents: grandStudents, grandTotalGold: grandGold, grandTotalVnd: Math.round(grandGold / rate),
      grandTotalLabel: fmtGoldVnd_(grandGold, rate), grades: rows, vaultAlerts: vAl, errorDigest: errDig
    };
    try { cache.put(cKey, JSON.stringify(out), 120); } catch (eC) {}
    return out;
  }

  function parseBaoBaiToDeadlines_(baoBaiText) {
    var rx = /(T[2-7]|CN)\s*\[([^\]]+)\].*?han chot\s*([^\s,;]+).*?UNIT\s*(\d+)\s*(PREP|GIOI TU|TU VUNG|WORD FORM|VOCAB|NGU PHAP)\s*(?:phan\s*([\d\+]+))?/i;
    var map = {}, now = new Date();
    String(baoBaiText || '').split('\n').forEach(function (line) {
      var m = CoreHub.stripAccents(line).match(rx); if (!m) return;
      var rawTp = m[5].toUpperCase(), tp = (rawTp === 'PREP' || rawTp === 'GIOI TU') ? 'prep' : (rawTp === 'WORD FORM' ? 'wordform' : (rawTp === 'NGU PHAP' ? 'grammar' : 'vocab'));
      var dm = m[2].match(/(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?/), tm = m[3].match(/(\d{1,2})\s*[h:]\s*(\d{1,2})?/i), iso = '';
      if (dm) {
        var yr = dm[3] ? parseInt(dm[3], 10) : now.getFullYear(); if (yr < 100) yr += 2000;
        var dt = new Date(yr, parseInt(dm[2], 10) - 1, parseInt(dm[1], 10), tm ? parseInt(tm[1], 10) : 23, (tm && tm[2]) ? parseInt(tm[2], 10) : 59, 0);
        if (!dm[3] && dt.getTime() < now.getTime() - 180 * 86400000) dt.setFullYear(dt.getFullYear() + 1);
        iso = Utilities.formatDate(dt, S16_META.tz, 'yyyy-MM-dd HH:mm');
      }
      var disp = m[3] + ' ' + m[1] + ' (' + m[2] + ')';
      String(m[6] || '0').split('+').forEach(function (p) { var pt = p.trim() || '0'; map[tp + '_' + m[4] + '_' + pt] = [tp, m[4], pt, disp, iso]; });
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  function scanStudentAcrossGrades_(queryRaw, exactIdOnly) {
    var qUp = String(queryRaw || '').trim().toUpperCase(), qNorm = CoreHub.stripAccents(qUp).toLowerCase();
    if (!qUp) return [];
    var fleet = CoreHub.getFleetMap(false), S = COL_MAP.STUDENTS, rate = goldPerVnd_(), out = [];
    S16Security.allowedGrades().forEach(function (gr) {
      var rec = fleet[gr]; if (!rec || !rec.sheetId) return;
      try {
        var stuSh = CoreHub.getGradeSS(gr).getSheetByName('Students'); if (!stuSh || stuSh.getLastRow() < 2) return;
        var vals = stuSh.getDataRange().getValues();
        for (var i = 1; i < vals.length; i++) {
          var sid = String(vals[i][S.ID] || '').trim().toUpperCase(); if (!sid || sid === 'T11') continue;
          var nm = String(vals[i][S.NAME] || '').trim(), exact = (sid === qUp);
          var hit = exact || (!exactIdOnly && (sid.indexOf(qUp) > -1 || CoreHub.stripAccents(nm).toLowerCase().indexOf(qNorm) > -1));
          if (hit) {
            var gd = Math.round(parseFloat(vals[i][S.GOLD]) || 0);
            out.push({ grade: gr, id: sid, name: nm, status: String(vals[i][S.STATUS] || 'ACTIVE').toUpperCase(), gold: gd, vnd: Math.round(gd / rate), goldVndLabel: fmtGoldVnd_(gd, rate), exact: exact });
          }
        }
      } catch (eG) {}
    });
    out.sort(function (a, b) { return (b.exact ? 1 : 0) - (a.exact ? 1 : 0); });
    return out;
  }

  function handleAction(grade, params) {
    var g = CoreHub.normalizeGrade(grade), cmd = String(params.cmd || '').trim();
    if (cmd === 'getCockpit') return getMultiGradeCockpit_(String(params.force || '') === '1');
    if (cmd === 'getSheetLinks') {
      var mSS = CoreHub.getMasterSS(), gSS = CoreHub.getGradeSS(g);
      var packSS = function (ss) {
        var tabs = {};
        ss.getSheets().forEach(function (sh) {
          var nm = sh.getName(), lr = Math.max(1, sh.getLastRow()), info = { gid: sh.getSheetId(), lastRow: lr };
          if (nm === 'Students' && lr >= 2) {
            var ids = sh.getRange(2, 1, Math.min(lr - 1, 200), 1).getValues(), rMap = {};
            for (var k = 0; k < ids.length; k++) { var idv = String(ids[k][0] || '').trim().toUpperCase(); if (idv) rMap[idv] = k + 2; }
            info.rows = rMap;
          }
          tabs[nm] = info;
        });
        return { name: ss.getName(), url: ss.getUrl(), tabs: tabs };
      };
      return { status: 'ok', grade: g, master: packSS(mSS), gradeSheet: packSS(gSS) };
    }
    if (cmd === 'getRadar') { var rc = CacheService.getScriptCache(), rk = 'S16_RAD_' + g + '_' + String(params.radarMode || 'DEADLINES'); if (String(params.force || '') !== '1') { var rh = rc.get(rk); if (rh) { try { return JSON.parse(rh); } catch (e) {} } } var rr = ReportsS16.buildLiveRadar(g, params.radarMode); try { var rs = JSON.stringify(rr); if (rs.length < 75000) rc.put(rk, rs, 45); } catch (eR) {} return rr; }
    if (cmd === 'getStudentDossier') return ReportsS16.getStudentFullDossier(g, params.studentId);
    if (cmd === 'updateCache') return ReportsS16.rebuildDashboardCache(g);
    if (cmd === 'rewardLeaderboard') return ReportsS16.rewardLeaderboard(g);
    if (cmd === 'exportWordOutline') return ReportsS16.exportReviewOutlinePlainText(g, params.limit);
    if (cmd === 'exportZalo') return ReportsS16.buildZaloReport(g, params.studentId);
    if (cmd === 'getDynamicRules') return RulesS16.getAdminPayload();
    if (cmd === 'saveDynamicRules' || cmd === 'resetDynamicRules') { try { CacheService.getScriptCache().removeAll(S16_META.validGrades.map(function (x) { return 'S16_INIT_' + x; })); } catch (e) {} return cmd === 'saveDynamicRules' ? RulesS16.saveRules(params.rules || {}) : RulesS16.resetRules(); }
    if (cmd === 'drawWeeklyLottery') return CommunityS16.drawWeeklyLottery(g);
    if (cmd === 'getAdminPerks' && typeof EconomyS16 !== 'undefined') return EconomyS16.adminListPerks(g);
    if (cmd === 'approvePerk' && typeof EconomyS16 !== 'undefined') return EconomyS16.adminApprovePerk(g, params.eventId);
    if (cmd === 'settleAuction' && typeof EconomyS16 !== 'undefined') return EconomyS16.adminSettleAuction(g);
    if (cmd === 'auditLedger') return { status: 'ok', results: String(params.studentIds || params.studentId || '').split(/[\s,;]+/).map(function (x) { return x.trim().toUpperCase(); }).filter(Boolean).slice(0, 2).map(function (id) { return Ledger.auditStudentLedger(g, id); }) };
    if (cmd === 'setFleetStatus') {
      var newSt = String(params.status || 'LIVE').toUpperCase();
      if (['LIVE', 'PREVIEW', 'MAINTENANCE', 'EXAM_LOCK'].indexOf(newSt) === -1) return { status: 'error', message: 'Trạng thái không hợp lệ!' };
      var flSh = CoreHub.getMasterSS().getSheetByName('Fleet_Registry'), F = COL_MAP.FLEET, vals = flSh.getDataRange().getValues();
      for (var i = 1; i < vals.length; i++) { var gRow = CoreHub.normalizeGrade(vals[i][F.GRADE]); if ((params.applyAll && gRow !== 'SANDBOX') || gRow === g) flSh.getRange(i + 1, F.STATUS + 1).setValue(newSt); }
      CoreHub.invalidateFleetCache(); try { CacheService.getScriptCache().removeAll(['S16_COCKPIT_V1'].concat(S16_META.validGrades.map(function (x) { return 'S16_INIT_' + x; }))); } catch (e) {}
      return { status: 'ok', message: 'Đã chuyển ' + (params.applyAll ? 'CẢ 4 KHỐI' : ('Khối ' + g)) + ' sang [' + newSt + ']!' };
    }
    if (cmd === 'beautifyVocabBank' && typeof SheetBeautifierS16 !== 'undefined') return SheetBeautifierS16.cleanAndBeautifyGrade(g, true);
    if (cmd === 'prepDualDemo') {
      if (g !== 'SANDBOX') return { status: 'error', message: 'Lệnh chuẩn bị Demo 2 chiều chỉ chạy trên SANDBOX!' };
      return CoreHub.withGradeLock('SANDBOX', function () {
        var gSS = CoreHub.getGradeSS('SANDBOX'), stuSh = gSS.getSheetByName('Students'), evSh = gSS.getSheetByName('Events'), S = COL_MAP.STUDENTS, E = COL_MAP.EVENTS;
        if (String(params.subMode || '') === 'CLEAR_HARD') {
          if (evSh && evSh.getLastRow() > 1) {
            var evH = evSh.getDataRange().getValues();
            for (var h = 1; h < evH.length; h++) {
              var th = String(evH[h][E.TYPE] || ''), tgh = String(evH[h][E.TARGET] || '').toUpperCase(), sth = String(evH[h][E.STATE] || '').toUpperCase();
              if ((th === 'HARD_PROTECT' || th === 'PEACE_SHIELD' || th === 'SHIELD_AUTO' || th === 'SP_THO1') && tgh === 'T2' && sth === 'ACTIVE') evSh.getRange(h + 1, E.STATE + 1).setValue('CLEARED_DEMO');
            }
          }
          return { status: 'ok', message: 'Đã gỡ Kim Thân & Khiên T2 trên SANDBOX!' };
        }
        if (evSh && evSh.getLastRow() > 1) {
          var evs = evSh.getDataRange().getValues(), clearTypes = { HARD_PROTECT: 1, PEACE_SHIELD: 1, REFLECT_7D: 1, SHIELD_AUTO: 1, SP_THO1: 1, SP_THO2: 1, SP_MOC1: 1, SP_MOC2: 1, PVP_ALERT: 1, SP_KIM1: 1, SP_BREAK: 1 }; if (params.clearGhost !== false) clearTypes.GHOST_QUEST = 1;
          for (var j = 1; j < evs.length; j++) {
            var tp = String(evs[j][E.TYPE] || ''), sd = String(evs[j][E.SENDER] || '').toUpperCase(), tg = String(evs[j][E.TARGET] || '').toUpperCase(), stE = String(evs[j][E.STATE] || '').toUpperCase();
            if (clearTypes[tp] && (sd === 'T1' || sd === 'T2' || tg === 'T1' || tg === 'T2') && /^(ACTIVE|UNREAD|PENDING|DONE|BLOCKED)$/.test(stE)) evSh.getRange(j + 1, E.STATE + 1).setValue('CLEARED_DEMO');
          }
        }
        var nowMs = Date.now(), expVip = nowMs + 30 * 86400000;
        var prepOne = function (sid, minGold, ensureInv) {
          var f = Ledger.findStudentRow_(stuSh, sid); if (!f) return;
          var curG = Math.round(parseFloat(f.data[S.GOLD]) || 0);
          if (curG !== minGold) Ledger.commitInternal_(gSS, { txId: 'PREPD_' + sid + '_' + nowMs, studentId: sid, category: 'ADMIN', description: 'Chốt ví Demo SANDBOX = 500.000V', deltaGold: minGold - curG });
          var inv = CoreHub.safeJsonParse(CoreHub.safeReadVault(f.data[S.INV_JSON]), {});
          if (params.clearGhost !== false) delete inv._hasGhost;
          Object.keys(ensureInv).forEach(function (k) { if (k === '_vipTier' || k === '_vipExp') inv[k] = ensureInv[k]; else if ((parseInt(inv[k], 10) || 0) < ensureInv[k]) inv[k] = ensureInv[k]; });
          CoreHub.safeWriteVault(stuSh, f.row, S.INV_JSON + 1, JSON.stringify(inv), sid + '_INV');
        };
        prepOne('T1', 500000, { _vipTier: 3, _vipExp: expVip, SP_KIM1: 6, SP_SPY_CHECK: 4, SP_REFLECT7D: 2, COMBO_PVP: 2, SP_MOC1: 2, SP_MOC2: 2, SP_THO1: 2, SP_THO2: 2, SP_HOA1: 2 });
        prepOne('T2', 500000, { PEACE_3D: 3, PEACE_1D: 3, SP_THUY1: 4, SP_KIM1: 3 });
        try { CacheService.getScriptCache().removeAll(['S16_INIT_SANDBOX', 'S16_COCKPIT_V1']); } catch (eC) {}
        return { status: 'ok', message: 'Đã chuẩn hóa Ví T1 & T2 = 500.000V (≈ 50.000đ) + đủ Bùa Demo 2 chiều V9.0!' };
      }, 15000);
    }
    if (cmd === 'seedTestPair') {
      return CoreHub.withGradeLock(g, function () {
        var gSS = CoreHub.getGradeSS(g), stuSh = gSS.getSheetByName('Students'), ledSh = gSS.getSheetByName('Ledger'), evSh = gSS.getSheetByName('Events'), logSh = gSS.getSheetByName('Logs'), T_IDS = ['T1', 'T2'];
        var cleanT = function (sh, colIdx) { if (!sh || sh.getLastRow() < 2) return; var vs = sh.getDataRange().getValues(), keep = [vs[0]]; for (var i = 1; i < vs.length; i++) if (T_IDS.indexOf(String(vs[i][colIdx] || '').trim().toUpperCase()) === -1) keep.push(vs[i]); if (keep.length < vs.length) { sh.clearContents(); sh.getRange(1, 1, keep.length, vs[0].length).setValues(keep); } };
        cleanT(stuSh, COL_MAP.STUDENTS.ID); cleanT(ledSh, COL_MAP.LEDGER.SID); cleanT(logSh, COL_MAP.LOGS.SID);
        if (evSh && evSh.getLastRow() > 1) { var evs = evSh.getDataRange().getValues(), E = COL_MAP.EVENTS, keepE = [evs[0]]; for (var j = 1; j < evs.length; j++) if (T_IDS.indexOf(String(evs[j][E.SENDER] || '').toUpperCase()) === -1 && T_IDS.indexOf(String(evs[j][E.TARGET] || '').toUpperCase()) === -1) keepE.push(evs[j]); if (keepE.length < evs.length) { evSh.clearContents(); evSh.getRange(1, 1, keepE.length, 9).setValues(keepE); } }
        var expVip = Date.now() + 30 * 86400000, tNow = CoreHub.nowVN(), stamp = Date.now();
        var inv1 = JSON.stringify({ _vipTier: 3, _vipExp: expVip, ITM1: 2, ITM2: 1, SP_KIM3: 2, SP_HOA2: 2, SP_THO3: 2, LOUPE: 2, _cDaily: 2, _cQuest: 2, _keys: 2 });
        var inv2 = JSON.stringify({ ITM1: 1, ITM3: 1, _cDaily: 2, _cQuest: 1, _keys: 1 });
        var bb1 = JSON.stringify({ errors: ['Đa dạng sinh học::biodiversity::Sự phong phú sinh vật::vocab', 'Hùng vĩ tráng lệ::majestic::Nguy nga tráng lệ::vocab', 'Rạn san hô::coral reef::Quần thể san hô::vocab', 'Lịch trình chuyến đi::itinerary::Kế hoạch chi tiết::vocab', 'Bền vững::sustainable::Phát triển lâu dài::vocab'], fixed: [] });
        var bb2 = JSON.stringify({ errors: ['Kỳ quan thiên nhiên::natural wonder::Kỳ quan thiên nhiên::vocab', 'Điểm đến du lịch::destination::Nơi đến::vocab', 'Crazy::about::Mê mẩn::prep'], fixed: [] });
        var mem1 = JSON.stringify({ vocab: [{ vn: 'Kỳ quan thiên nhiên*', en: 'natural wonder', type: 'vocab', meaning: 'Kỳ quan thiên nhiên' }], prep: [], wordform: [] });
        stuSh.getRange(stuSh.getLastRow() + 1, 1, 2, 16).setValues([
          ['T1', 'Phú Hào Test (T1)', "'123", 'TEST', '', 7, 'TEST', 200000, '', '', '', '{}', inv1, bb1, mem1, ''],
          ['T2', 'Tân Thủ Test (T2)', "'123", 'TEST', '', 7, 'TEST', 50000, '', '', '', '{}', inv2, bb2, '{"vocab":[],"prep":[],"wordform":[]}', '']
        ]);
        ledSh.getRange(ledSh.getLastRow() + 1, 1, 2, 8).setValues([
          ['TEST_OPEN_T1_' + stamp, tNow, "'T1", 'Phú Hào Test (T1)', 'OPENING', 'Vốn Test T1 (VIP 3)', 200000, 200000],
          ['TEST_OPEN_T2_' + stamp, tNow, "'T2", 'Tân Thủ Test (T2)', 'OPENING', 'Vốn Test T2 (Thường)', 50000, 50000]
        ]);
        try { CacheService.getScriptCache().removeAll(['S16_INIT_' + g, 'S16_COCKPIT_V1']); } catch (eC) {}
        return { status: 'ok', message: 'Đã tạo/reset cặp Test [T1] (200kV ≈ 20kđ) & [T2] (50kV ≈ 5kđ) trên Khối ' + g + '!' };
      }, 15000);
    }
    if (cmd === 'lookupStudentAllGrades') {
      var qL = String(params.query || '').trim(), ms = scanStudentAcrossGrades_(qL, false).slice(0, 15);
      return { status: 'ok', query: qL, matches: ms, message: ms.length ? ('Tìm thấy ' + ms.length + ' hồ sơ khớp [' + qL + '].') : ('Không tìm thấy [' + qL + '] ở cả 4 Khối & Sandbox!') };
    }
    if (cmd === 'adminGold') {
      var tid = String(params.targetId || '').trim().toUpperCase(), amt = Math.round(parseFloat(params.amount) || 0);
      if (!tid) return { status: 'error', message: 'Vui lòng nhập Mã HS hoặc ALL!' };
      var modeG = String(params.goldMode || 'ADD').toUpperCase(), reason = String(params.reason || '').trim() || 'Điều chỉnh Admin', reqG = String(params.targetGrade || '').trim().toUpperCase(), effG = g;
      if (reqG === 'AUTO') {
        if (tid === 'ALL') return { status: 'error', message: 'Khi phát Vàng [ALL], hãy chọn đích danh 1 Khối!' };
        var autoHits = scanStudentAcrossGrades_(tid, true);
        if (!autoHits.length) return { status: 'error', suggestSeedTest: (tid === 'T1' || tid === 'T2'), targetGrade: g, message: 'Không tìm thấy Mã HS [' + tid + ']!' };
        if (autoHits.length > 1) return { status: 'error', ambiguous: true, matches: autoHits, message: 'Mã [' + tid + '] trùng ở nhiều Khối! Hãy chọn đích danh 1 Khối.' };
        effG = autoHits[0].grade;
      } else if (reqG) effG = CoreHub.normalizeGrade(reqG);
      return CoreHub.withGradeLock(effG, function () {
        var gSS = CoreHub.getGradeSS(effG), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS, vals = stuSh.getDataRange().getValues(), cnt = 0, lastInfo = null, rate = goldPerVnd_();
        for (var i = 1; i < vals.length; i++) {
          var sid = String(vals[i][S.ID] || '').trim().toUpperCase(), st = String(vals[i][S.STATUS] || 'ACTIVE').toUpperCase();
          if (!sid || sid === 'T11' || st === 'PAUSED' || (tid === 'ALL' && st !== 'ACTIVE')) continue;
          if ((modeG === 'ADD' && tid === 'ALL') || sid === tid) {
            var cur = Math.round(parseFloat(vals[i][S.GOLD]) || 0), diff = (modeG === 'SET') ? (amt - cur) : amt, newBal = cur + diff;
            if (diff !== 0) { var cm = Ledger.commitInternal_(gSS, { txId: 'ADM_' + sid + '_' + Date.now() + '_' + i, studentId: sid, category: 'ADMIN', description: (modeG === 'SET' ? 'Set Vàng: ' : 'Thưởng/Trừ: ') + reason, deltaGold: diff }); if (cm && cm.balance !== undefined) newBal = cm.balance; }
            lastInfo = { id: sid, name: String(vals[i][S.NAME] || sid), oldGold: cur, newGold: newBal, newVnd: Math.round(newBal / rate), diff: diff };
            cnt++; if (modeG === 'SET' || tid !== 'ALL') break;
          }
        }
        if (!cnt) {
          var elsewhere = (tid !== 'ALL') ? scanStudentAcrossGrades_(tid, true) : [], gLbl = (effG === 'SANDBOX' ? 'SANDBOX' : ('Khối ' + effG));
          if (elsewhere.length) return { status: 'error', foundElsewhere: elsewhere, message: gLbl + ' không có [' + tid + '] — phát hiện ở Khối khác!' };
          return { status: 'error', suggestSeedTest: (tid === 'T1' || tid === 'T2'), targetGrade: effG, message: gLbl + ' không có Mã HS [' + tid + ']!' };
        }
        try { CacheService.getScriptCache().removeAll(['S16_INIT_' + effG, 'S16_COCKPIT_V1']); } catch (eC) {}
        var gTag = effG === 'SANDBOX' ? 'SANDBOX' : ('KHỐI ' + effG);
        var okMsg = (cnt === 1 && lastInfo) ? ('✅ ' + gTag + ' · [' + lastInfo.id + '] ' + lastInfo.name + ': ' + fmtGoldVnd_(lastInfo.newGold, rate) + ' (Khớp 100% Ledger)!') : ('✅ ' + gTag + ': Đã cập nhật Vàng cho ' + cnt + ' học sinh!');
        return { status: 'ok', grade: effG, count: cnt, student: lastInfo, message: okMsg };
      }, 15000);
    }
    if (cmd === 'unlockRevenge') {
      var uSid = String(params.studentId || '').trim().toUpperCase();
      return CoreHub.withGradeLock(g, function () { var r = StudyS16.modifyInvInLock(CoreHub.getGradeSS(g), uSid, '_unlockRevenge', 1); return { status: r.ok ? 'ok' : 'error', message: r.ok ? ('Đã mở thêm 1 lượt Phục Thù cho ' + uSid + '!') : ('Không tìm thấy ' + uSid) }; }, 10000);
    }
    if (cmd === 'removeShout') {
      return CoreHub.withGradeLock(g, function () { var gSS = CoreHub.getGradeSS(g), cnt = 0; PvPS16.readEvents(gSS).forEach(function (e) { if (e.type === 'SP_HOA3' && e.state === 'ACTIVE' && (!params.eventId || e.id === params.eventId)) { PvPS16.updateEvent(gSS, e.rowNum, 'REMOVED_ADMIN', null, null); cnt++; } }); return { status: 'ok', removed: cnt, message: 'Đã gỡ nóng ' + cnt + ' tin Loa Toàn Khối!' }; }, 10000);
    }
    if (cmd === 'sendNotice') {
      var msg = String(params.message || '').trim(), target = String(params.studentId || 'ALL').trim().toUpperCase();
      if (!msg) return { status: 'error', message: 'Nội dung thông báo đang trống!' };
      return CoreHub.withGradeLock(g, function () {
        var gSS = CoreHub.getGradeSS(g), exp = Date.now() + 30 * 86400000, sent = 0;
        if (target === 'ALL') { var sMap = PvPS16.getStudentMap(gSS); Object.keys(sMap).forEach(function (id) { if (sMap[id].status === 'ACTIVE') { PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', id, 'CONG_KHAI', 'UNREAD', exp, { msg: 'THÔNG BÁO TOÀN LỚP', reply: msg }); sent++; } }); }
        else { PvPS16.appendEvent(gSS, 'MAIL_INBOX', 'T11', target, 'CONG_KHAI', 'UNREAD', exp, { msg: 'THÔNG BÁO RIÊNG', reply: msg }); sent = 1; }
        return { status: 'ok', count: sent, message: 'Đã phát thông báo tới ' + sent + ' học sinh!' };
      }, 12000);
    }
    if (cmd === 'saveGradeConfig') {
      return CoreHub.withGradeLock(g, function () {
        var gSS = CoreHub.getGradeSS(g), sh = gSS.getSheetByName('Config_LichHoc'), vals = sh.getDataRange().getValues(), updates = {};
        if (params.semesterStartUnit) updates.SEMESTER_START_UNIT = parseInt(params.semesterStartUnit, 10) || 7;
        if (params.maxUnit) updates.MAX_UNIT = parseInt(params.maxUnit, 10) || 1;
        if (params.targetUnit) updates.REPORT_TARGET_UNIT = parseInt(params.targetUnit, 10) || 1;
        if (params.baoBai !== undefined) updates.BAO_BAI_TEXT = String(params.baoBai);
        if (params.noteManual !== undefined) updates.NOTE_MANUAL = String(params.noteManual);
        if (params.pvpAttackOn !== undefined) updates.PVP_ATTACK_ON = (params.pvpAttackOn === false || Number(params.pvpAttackOn) === 0) ? 0 : 1;
        if (params.openUnitNum) updates['UNIT_OPEN_' + (parseInt(params.openUnitNum, 10) || 1)] = CoreHub.formatDateVN(CoreHub.nowVN(), true);
        if (params.bumpVocab) updates.VOCAB_VERSION = 'V16_' + Date.now();
        Object.keys(updates).forEach(function (k) {
          var found = false;
          for (var i = 1; i < vals.length; i++) if (String(vals[i][0] || '').trim() === k) { sh.getRange(i + 1, 2).setValue(updates[k]); found = true; break; }
          if (!found) sh.getRange(Math.max(2, sh.getLastRow() + 1), 1, 1, 2).setValues([[k, updates[k]]]);
        });
        if (params.baoBai !== undefined) {
          var dRows = parseBaoBaiToDeadlines_(params.baoBai);
          if (sh.getLastRow() > 1) sh.getRange(2, 4, sh.getLastRow() - 1, 5).clearContent();
          if (dRows.length) sh.getRange(2, 4, dRows.length, 5).setValues(dRows);
        }
        try { CacheService.getScriptCache().removeAll(['S16_INIT_' + g, 'S16_COCKPIT_V1']); } catch (e) {}
        return { status: 'ok', message: 'Đã lưu cấu hình Khối ' + g + ' (gồm Deadlines, Chế độ Hòa Bình & mốc mở Unit 72h)!' };
      }, 12000);
    }
    if (cmd === 'getPinMessage') {
      var sid = String(params.studentId || '').trim().toUpperCase(), f = Ledger.findStudentRow_(CoreHub.getGradeSS(g).getSheetByName('Students'), sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS: ' + sid };
      return { status: 'ok', text: 'Mã đăng nhập và PIN không hiển thị lại. Thầy cấp mã mới tại menu TRẢ BÀI S16, mục 12 trong Google Sheet; gửi riêng cho đúng người nhận.' };
    }
    return { status: 'error', message: 'Lệnh Admin không hợp lệ: ' + cmd };
  }
  return { handleAction: handleAction };
})();
