// =========================================================================
// FILE: 06_Reports_Zalo_Word.gs
// DU AN: TRA BAI CHUA LANH S16 (1 Nao Bo Trung Tam - 4 Kho Du Lieu + Sandbox)
// BUILD ID: BLD-20261214-S16-V8.3 | PHASE 3 / 5
// MO TA: 1. 4 Bang Phong Than + Kho Bac Tong + Top 5 Tu Huyet + Cache 10 phut.
//        2. Radar Giam Sat 2 che do (DEADLINES / ALL6) + Canh bao som sut giam
//           phong do + So sanh tien bo 2 Unit lien tiep (cho Cong Phu Huynh).
//        3. Bao cao Zalo ca nhan / Ma tran Group + Xuat De Cuong On Thi 1-Click
//           dang Van Ban Thuan (Plain Text) dan thang vao MS Word.
// =========================================================================

var ReportsS16 = (function () {
  function isHonestL1_(row) {
    var L = COL_MAP.LOGS;
    if (String(row[L.ACT_TYPE] || '') !== 'TEST_L1') return false;
    var ax = (row[L.AN_XA] === true || String(row[L.AN_XA]).toUpperCase() === 'TRUE');
    return ax || CoreHub.secCode(row[L.SEC_STATUS]) === 'OK';
  }

  function isValidDone_(row) {
    var L = COL_MAP.LOGS, act = String(row[L.ACT_TYPE] || '');
    if (act !== 'TEST_L1' && act !== 'TEST_FARM') return false;
    var ax = (row[L.AN_XA] === true || String(row[L.AN_XA]).toUpperCase() === 'TRUE');
    var sec = CoreHub.secCode(row[L.SEC_STATUS]);
    return ax || (sec !== 'SURRENDER' && sec !== 'ABORT' && sec !== 'KICKED_2DEV');
  }

  function splitErrs_(raw) {
    var s = String(raw || '').trim();
    return s ? s.split(';;').map(function (x) { return x.trim(); }).filter(Boolean) : [];
  }

  // 1. TINH SAN DASHBOARD CACHE (4 BXH + KHO BAC + TU HUYET + CLASS SUMMARY)
  function rebuildDashboardCache(grade) {
    var g = CoreHub.normalizeGrade(grade), gSS = CoreHub.getGradeSS(g);
    var cfg = SchemaManager.readGradeConfig(gSS), targetU = parseInt(cfg.REPORT_TARGET_UNIT, 10) || 1;
    var stuSh = gSS.getSheetByName('Students'), logSh = gSS.getSheetByName('Logs'), ledSh = gSS.getSheetByName('Ledger');
    var S = COL_MAP.STUDENTS, L = COL_MAP.LOGS, D = COL_MAP.LEDGER;

    var stus = (stuSh && stuSh.getLastRow() > 1) ? stuSh.getDataRange().getValues() : [];
    var logs = (logSh && logSh.getLastRow() > 1) ? logSh.getDataRange().getValues() : [];
    var dict = {};
    for (var i = 1; i < stus.length; i++) {
      var sid = String(stus[i][S.ID] || '').trim().toUpperCase(), st = String(stus[i][S.STATUS] || 'ACTIVE').toUpperCase();
      if (!sid || sid === 'T11' || st === 'TEST' || CoreHub.isStealthTestId(sid) || (g !== 'SANDBOX' && st !== 'ACTIVE') || /^(PAUSED|INACTIVE|DELETED)$/.test(st)) continue;
      dict[sid] = {
        id: sid, name: String(stus[i][S.NAME] || sid) + (function (iv) { return (iv._nickname && (parseInt(iv._nickExp, 10) || 0) > Date.now()) ? (' [' + iv._nickname + ']') : ''; })(CoreHub.safeJsonParse(stus[i][S.INV_JSON], {})), gold: Math.round(parseFloat(stus[i][S.GOLD]) || 0),
        l1Sum: 0, l1Sec: 0, perfCnt: 0, l1Wrong: 0, sessions: 0, totalQ: 0,
        trackedL1: {}, uErrs: {}, uFixed: {}
      };
    }

    var topScores = {}, attDone = {}, vocF = {}, wfF = {}, prepF = {}, byUnitErr = {};
    for (var r = 1; r < logs.length; r++) {
      var row = logs[r], sid = String(row[L.SID] || '').trim().toUpperCase();
      if (!dict[sid]) continue;
      var act = String(row[L.ACT_TYPE] || ''), subj = String(row[L.SUBJECT] || ''), uPart = String(row[L.UNIT_PART] || '').trim();
      var sc = parseFloat(row[L.SCORE]) || 0, cC = parseInt(row[L.CORRECT], 10) || 0, wC = parseInt(row[L.WRONG], 10) || 0;
      var sec = parseInt(row[L.DUR_SEC], 10) || 0, secSt = CoreHub.secCode(row[L.SEC_STATUS]);
      var uM = uPart.match(/Unit\s*(\d+)/i), uNum = uM ? parseInt(uM[1], 10) : 0;

      if (isValidDone_(row)) {
        attDone[sid + '|' + subj + '|' + uPart] = 1;
        if (secSt === 'OK') { dict[sid].sessions++; dict[sid].totalQ += (cC + wC); }
      }
      if (isHonestL1_(row)) {
        if (uNum > 0) {
          var uk = 'U' + uNum; topScores[uk] = topScores[uk] || { v: 0, w: 0, p: 0 };
          if (subj === 'vocab' && sc > topScores[uk].v) topScores[uk].v = sc;
          if (subj === 'wordform' && sc > topScores[uk].w) topScores[uk].w = sc;
          if (subj === 'prep' && sc > topScores[uk].p) topScores[uk].p = sc;
        }
        if (uNum === targetU) {
          var tk = subj + '_' + uPart;
          if (!dict[sid].trackedL1[tk]) {
            dict[sid].trackedL1[tk] = true;
            dict[sid].l1Sum += sc; dict[sid].l1Sec += sec; dict[sid].l1Wrong += wC;
            if (sc === 10) dict[sid].perfCnt++;
            splitErrs_(row[L.ERRORS]).forEach(function (it) {
              var p = it.split('::'), vn = (p[0] || '').replace(/[\*~]/g, '').trim().toLowerCase(), en = (p[1] || '').replace(/[\*~]/g, '').trim().toUpperCase();
              if (vn) dict[sid].uErrs[vn] = true;
              if (vn && en) {
                var uTag = uNum > 0 ? ('U' + uNum) : 'U7';
                var lblE = subj === 'wordform' ? (vn.toUpperCase() + ' => ' + en) : (subj === 'prep' ? (vn.toUpperCase() + ' ' + en) : en);
                if (subj === 'wordform') wfF[lblE] = (wfF[lblE] || 0) + 1;
                else if (subj === 'prep') prepF[lblE] = (prepF[lblE] || 0) + 1;
                else vocF[lblE] = (vocF[lblE] || 0) + 1;
                byUnitErr[uTag] = byUnitErr[uTag] || { vocab: {}, wordform: {}, prep: {} };
                if (byUnitErr[uTag][subj]) byUnitErr[uTag][subj][lblE] = (byUnitErr[uTag][subj][lblE] || 0) + 1;
              }
            });
          }
        }
      }
      if (act === 'REVENGE' && secSt === 'OK') {
        splitErrs_(row[L.ERRORS]).forEach(function (w) {
          var k = w.toLowerCase(); if (dict[sid].uErrs[k]) dict[sid].uFixed[k] = true;
        });
      }
    }

    var arr = Object.keys(dict).map(function (k) {
      var d = dict[k], eL = Object.keys(d.uErrs).length, fL = Object.keys(d.uFixed).length;
      return { id: d.id, name: d.name, gold: d.gold, l1Sum: +d.l1Sum.toFixed(1), l1Sec: d.l1Sec, perfCnt: d.perfCnt, l1Wrong: d.l1Wrong, sessions: d.sessions, totalQ: d.totalQ, healScore: fL - (eL - fL), fixedCnt: fL };
    });

    var bxh1 = arr.filter(function (x) { return x.l1Sum > 0; }).sort(function (a, b) { return b.l1Sum - a.l1Sum || a.l1Sec - b.l1Sec; }).slice(0, 5);
    var bxh2 = arr.filter(function (x) { return x.perfCnt > 0; }).sort(function (a, b) { return b.perfCnt - a.perfCnt || a.l1Wrong - b.l1Wrong; }).slice(0, 5);
    var bxh3 = arr.filter(function (x) { return x.sessions > 0; }).sort(function (a, b) { return b.sessions - a.sessions || b.totalQ - a.totalQ; }).slice(0, 5);
    var bxh4 = arr.filter(function (x) { return x.fixedCnt > 0; }).sort(function (a, b) { return b.healScore - a.healScore || b.fixedCnt - a.fixedCnt; }).slice(0, 5);
    var topGold = arr.slice().sort(function (a, b) { return b.gold - a.gold; }).slice(0, 5);

    var treasury = 0;
    if (ledSh && ledSh.getLastRow() > 1) {
      var lVals = ledSh.getDataRange().getValues();
      for (var e = 1; e < lVals.length; e++) {
        var cat = String(lVals[e][D.CATEGORY] || ''), dg = parseFloat(lVals[e][D.DELTA]) || 0;
        if (dg < 0 && (cat === 'TAX' || cat === 'PENALTY' || cat === 'SHOP' || cat === 'PVP_OUT')) treasury += Math.abs(dg);
      }
    }

    var fmtTop = function (m, title) {
      var t = Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 5);
      return t.length ? (title + ' ' + t.map(function (x) { return '[' + x[0] + '] (' + x[1] + ' HS)'; }).join(' | ')) : '';
    };
    var tuHuyet = [fmtTop(vocF, 'TOP 5 VOCAB:'), fmtTop(wfF, 'TOP 5 WORD FORM:'), fmtTop(prepF, 'TOP 5 PREP:')].filter(Boolean);

    var payload = {
      grade: g, targetUnit: targetU, lastUpdate: CoreHub.formatDateVN(CoreHub.nowVN(), true),
      bxh1: bxh1, bxh2: bxh2, bxh3: bxh3, bxh4: bxh4, topGold: topGold,
      totalTax: Math.round(treasury), tuHuyet: tuHuyet,
      tuHuyetByUnit: Object.keys(byUnitErr).sort().map(function (uk) {
        var b = byUnitErr[uk], partsU = [];
        [['vocab', 'VOCAB'], ['wordform', 'WF'], ['prep', 'PREP']].forEach(function (pr) {
          var arrP = Object.keys(b[pr[0]]).map(function (k) { return [k, b[pr[0]][k]]; }).sort(function (a, c) { return c[1] - a[1]; }).slice(0, 3);
          if (arrP.length) partsU.push(pr[1] + ': ' + arrP.map(function (x) { return '[' + x[0] + '](' + x[1] + ')'; }).join(' · '));
        });
        return partsU.length ? ('🚨 ' + uk + ' — ' + partsU.join('  |  ')) : '';
      }).filter(Boolean),
      classSummary: { topScoresByUnit: topScores, attendanceDoneMap: attDone }
    };

    // Ghi vao Fleet_Registry + Cache RAM 10 phut
    var mSS = CoreHub.getMasterSS(), flSh = mSS.getSheetByName('Fleet_Registry'), F = COL_MAP.FLEET;
    if (flSh && flSh.getLastRow() > 1) {
      var fv = flSh.getDataRange().getValues();
      for (var f = 1; f < fv.length; f++) {
        if (CoreHub.normalizeGrade(fv[f][F.GRADE]) === g) {
          CoreHub.safeWriteVault(flSh, f + 1, F.DASH_CACHE + 1, JSON.stringify(payload), 'DASH_' + g);
          break;
        }
      }
    }
    try { CacheService.getScriptCache().put('S16_DASH_' + g, JSON.stringify(payload), 600); if (!gSS.getSheetByName('CHU_THICH_TRA_CUU') && typeof DemoSeedS16 !== 'undefined') DemoSeedS16.installSheetGuides(gSS); } catch (e2) {}
    return { status: 'ok', data: payload, message: 'Đã cập nhật 4 Bảng Phong Thần, Kho Bạc & Tử Huyệt khối ' + g + '!' };
  }

  // 2. RADAR GIAM SAT 2 CHE DO + CANH BAO SOM SUT GIAM + TIEN BO 2 UNIT
  function buildLiveRadar(grade, radarMode) {
    var g = CoreHub.normalizeGrade(grade), gSS = CoreHub.getGradeSS(g);
    var cfg = SchemaManager.readGradeConfig(gSS), semStart = parseInt(cfg.SEMESTER_START_UNIT, 10) || 7, maxU = parseInt(cfg.MAX_UNIT, 10) || semStart, targetU = parseInt(cfg.REPORT_TARGET_UNIT, 10) || maxU;
    var dls = SchemaManager.readDeadlines(gSS), reqMode = String(radarMode || 'DEADLINES').toUpperCase() === 'ALL6' ? 'ALL6' : 'DEADLINES';
    var mode = (reqMode === 'DEADLINES' && dls.length > 0) ? 'DEADLINES' : 'ALL6';

    var stuSh = gSS.getSheetByName('Students'), logSh = gSS.getSheetByName('Logs');
    var S = COL_MAP.STUDENTS, L = COL_MAP.LOGS;
    if (!stuSh || stuSh.getLastRow() < 2) return { status: 'ok', radarMode: mode, targetUnit: targetU, maxUnit: maxU, summary: { total: 0, critical: 0, warning: 0, clean: 0, declining: 0 }, students: [] };

    var sData = stuSh.getDataRange().getValues(), lData = (logSh && logSh.getLastRow() > 1) ? logSh.getDataRange().getValues() : [];
    var bySid = {};
    for (var i = 1; i < lData.length; i++) { var k = String(lData[i][L.SID] || '').trim().toUpperCase(); if (k) (bySid[k] = bySid[k] || []).push(lData[i]); }

    var nowMs = Date.now(), cut7d = nowMs - 7 * 86400000, subjs = ['vocab', 'wordform', 'prep'], taxMinW = parseInt(SchemaManager.readGlobalRules(false).TAX_MIN_WORDS, 10) || 5;
    var rateVnd = Math.max(1, Math.round((parseFloat(SchemaManager.readGlobalRules(false).EXCHANGE_GOLD_PER_1K_VND) || 10000) / 1000));
    var out = [], sum = { total: 0, critical: 0, warning: 0, clean: 0, missingStudents: 0, bbStudents: 0, bbTotalWords: 0, declining: 0, totalGold: 0, totalVnd: 0, goldPerVnd: rateVnd };

    for (var r = 1; r < sData.length; r++) {
      var sr = sData[r], sid = String(sr[S.ID] || '').trim().toUpperCase(), st = String(sr[S.STATUS] || 'ACTIVE').toUpperCase();
      if (!sid || sid === 'T11' || st === 'TEST' || CoreHub.isStealthTestId(sid) || (g !== 'SANDBOX' && st !== 'ACTIVE') || /^(PAUSED|INACTIVE|DELETED)$/.test(st)) continue;
      var myLogs = bySid[sid] || [], startU = Math.max(parseInt(sr[S.START_UNIT], 10) || 1, semStart);
      var doneSet = {}, l1Timeline = [], unitScores = {}, cheat7d = 0, lastMs = 0;

      for (var m = 0; m < myLogs.length; m++) {
        var lr = myLogs[m], ms = CoreHub.parseDateMs(lr[L.TIME]); if (ms > lastMs) lastMs = ms;
        var secSt = CoreHub.secCode(lr[L.SEC_STATUS]), ax = (lr[L.AN_XA] === true || String(lr[L.AN_XA]).toUpperCase() === 'TRUE');
        var actL = String(lr[L.ACT_TYPE] || '');
        if (ms >= cut7d && !ax && (secSt === 'TAB_WARN' || secSt === 'SPAM' || secSt === 'KICKED_2DEV' || (secSt === 'ABORT' && actL !== 'FLASHCARD' && actL !== 'REVIEW_FLASHCARD'))) cheat7d++;
        if (isValidDone_(lr)) doneSet[String(lr[L.SUBJECT] || '') + '|' + String(lr[L.UNIT_PART] || '').trim()] = true;
        if (isHonestL1_(lr)) {
          var sc = parseFloat(lr[L.SCORE]) || 0;
          l1Timeline.push(sc);
          var um = String(lr[L.UNIT_PART] || '').match(/Unit\s*(\d+)/i);
          if (um) { var un = parseInt(um[1], 10); (unitScores[un] = unitScores[un] || []).push(sc); }
        }
      }

      // Canh bao som sut giam phong do: giam lien tiep 2 bai L1 (tong giam >= 1.5d)
      var declineDrop = 0;
      if (l1Timeline.length >= 3) {
        var n = l1Timeline.length, a = l1Timeline[n - 3], b = l1Timeline[n - 2], c = l1Timeline[n - 1];
        if (a > b && b > c && (a - c) >= 1.5) declineDrop = +(a - c).toFixed(1);
      }
      var avgU = function (u) { var a = unitScores[u]; return (a && a.length) ? +(a.reduce(function (x, y) { return x + y; }, 0) / a.length).toFixed(1) : null; };
      var curAvg = avgU(targetU), prevAvg = targetU > 1 ? avgU(targetU - 1) : null;
      var unitDelta = (curAvg !== null && prevAvg !== null) ? +(curAvg - prevAvg).toFixed(1) : null;

      var missList = [], totalReq = 0, missCnt = 0;
      if (mode === 'DEADLINES') {
        dls.forEach(function (dl) {
          var uN = parseInt(dl.unit, 10) || 1; if (uN < startU) return;
          totalReq++;
          var up = 'Unit ' + uN + (dl.part !== '0' ? (' - P' + dl.part) : '');
          if (!doneSet[dl.type + '|' + up]) { missCnt++; missList.push('U' + uN + '-' + dl.type.toUpperCase() + (dl.part !== '0' ? '(P' + dl.part + ')' : '')); }
        });
      } else {
        for (var u = startU; u <= targetU; u++) {
          subjs.forEach(function (sb) {
            [1, 2].forEach(function (pt) {
              totalReq++;
              if (!doneSet[sb + '|Unit ' + u + ' - P' + pt]) { missCnt++; missList.push('U' + u + '-' + sb.toUpperCase() + '(P' + pt + ')'); }
            });
          });
        }
      }

      var bb = CoreHub.safeNormalizeBlackbook(sr[S.BB_JSON]), bbCnt = bb.errors.length;
      var offDays = lastMs ? Math.max(0, Math.floor((nowMs - lastMs) / 86400000)) : 999;
      var alerts = [], lvl = 'CLEAN';
      if (missCnt >= 3) { alerts.push('Thiếu ' + missCnt + ' bài'); lvl = 'CRITICAL'; }
      else if (missCnt > 0) { alerts.push('Thiếu ' + missCnt + ' bài'); lvl = 'WARNING'; }
      if (bbCnt >= taxMinW) { alerts.push('Hình Bộ ' + bbCnt + ' từ (Thu thuế >= ' + taxMinW + ')'); lvl = 'CRITICAL'; }
      else if (bbCnt > 0) { alerts.push('Hình Bộ ' + bbCnt + ' từ'); if (lvl === 'CLEAN') lvl = 'WARNING'; }
      if (declineDrop > 0) { alerts.push('Sụt giảm L1 (-' + declineDrop + 'đ)'); lvl = 'CRITICAL'; sum.declining++; }
      if (offDays >= 4) { alerts.push(offDays === 999 ? 'Chưa làm bài' : ('Ngủ đông ' + offDays + ' ngày')); lvl = 'CRITICAL'; }
      if (cheat7d > 0) { alerts.push('An ninh: ' + cheat7d + ' lần (7 ngày)'); lvl = 'CRITICAL'; }

      sum.total++; var gRad = Math.max(0, Math.round(parseFloat(sr[S.GOLD]) || 0)); sum.totalGold += gRad; sum.totalVnd = Math.round(sum.totalGold / rateVnd);
      if (lvl === 'CRITICAL') sum.critical++; else if (lvl === 'WARNING') sum.warning++; else sum.clean++;
      if (missCnt > 0) sum.missingStudents++;
      if (bbCnt > 0) { sum.bbStudents++; sum.bbTotalWords += bbCnt; }

      out.push({
        id: sid, name: String(sr[S.NAME] || sid), lop: String(sr[S.LOP] || ''), zalo: String(sr[S.ZALO] || ''),
        gold: Math.round(parseFloat(sr[S.GOLD]) || 0), vnd: Math.round((parseFloat(sr[S.GOLD]) || 0) / rateVnd), offlineDays: offDays,
        lastActiveStr: lastMs ? CoreHub.formatDateVN(new Date(lastMs), true).substring(0, 16) : 'Chưa làm bài',
        totalTasks: totalReq, doneTasks: Math.max(0, totalReq - missCnt),
        progressPct: totalReq > 0 ? Math.round(((totalReq - missCnt) / totalReq) * 100) : 100,
        missCount: missCnt, missingList: missList, bbCount: bbCnt, bbWords: bb.errors.map(function (w) { var p = w.split('::'); return p[0].replace(/[\*~]/g, '') + ' => ' + (p[1] || '').replace(/[\*~]/g, ''); }),
        declineDrop: declineDrop, curUnitAvg: curAvg, prevUnitAvg: prevAvg, unitDelta: unitDelta,
        alertLevel: lvl, alerts: alerts
      });
    }

    var wMap = { CRITICAL: 0, WARNING: 1, CLEAN: 2 };
    out.sort(function (a, b) { return (wMap[a.alertLevel] - wMap[b.alertLevel]) || (b.declineDrop - a.declineDrop) || (b.missCount - a.missCount) || a.id.localeCompare(b.id); });
    return { status: 'ok', grade: g, radarMode: mode, targetUnit: targetU, maxUnit: maxU, summary: sum, students: out };
  }

  // 3. HO SO CHI TIET 1 HOC SINH (PHUC VU HOC BA + IMPERSONATE CHI DOC + ZALO)
  function getStudentFullDossier(grade, studentId) {
    var g = CoreHub.normalizeGrade(grade), sid = String(studentId || '').trim().toUpperCase();
    var gSS = CoreHub.getGradeSS(g), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS;
    var f = Ledger.findStudentRow_(stuSh, sid);
    if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS: ' + sid };
    var row = f.data, cfg = SchemaManager.readGradeConfig(gSS), targetU = parseInt(cfg.REPORT_TARGET_UNIT, 10) || 1;
    var page = s16ApiGetLogsPage_(g, { studentId: sid, offset: 0, limit: 100 });
    var audit = Ledger.auditStudentLedger(g, sid);
    var uScores = {};
    page.logs.forEach(function (lg) {
      if (lg.act === 'TEST_L1' && (lg.anXa || lg.secStatus === 'OK')) {
        var um = String(lg.unit || '').match(/Unit\s*(\d+)/i);
        if (um) { var u = parseInt(um[1], 10); (uScores[u] = uScores[u] || []).push(lg.score); }
      }
    });
    var avgOf = function (u) { var a = uScores[u]; return (a && a.length) ? +(a.reduce(function (x, y) { return x + y; }, 0) / a.length).toFixed(1) : null; };
    var curAvg = avgOf(targetU), prevAvg = targetU > 1 ? avgOf(targetU - 1) : null;
    var unitCompare = { targetUnit: targetU, curAvg: curAvg, prevAvg: prevAvg, delta: (curAvg !== null && prevAvg !== null) ? +(curAvg - prevAvg).toFixed(1) : null };

    return {
      status: 'ok', grade: g, targetUnit: targetU, unitCompare: unitCompare, audit: audit,
      profile: {
        id: sid, name: String(row[S.NAME] || sid), lop: String(row[S.LOP] || ''), zalo: String(row[S.ZALO] || ''),
        startUnit: parseInt(row[S.START_UNIT], 10) || 1, status: String(row[S.STATUS] || 'ACTIVE'),
        gold: Math.round(parseFloat(row[S.GOLD]) || 0), vnd: Math.round((parseFloat(row[S.GOLD]) || 0) / Math.max(1, Math.round((parseFloat(SchemaManager.readGlobalRules(false).EXCHANGE_GOLD_PER_1K_VND) || 10000) / 1000))),
        inventory: CoreHub.safeJsonParse(CoreHub.safeReadVault(row[S.INV_JSON]), {}),
        blackbook: CoreHub.safeNormalizeBlackbook(row[S.BB_JSON]),
        memoryBox: CoreHub.safeNormalizeMemoryBox(row[S.MEM_JSON]),
        penaltyChecked: String(row[S.PENALTY_CHK] || '')
      },
      logs: page.logs, totalLogs: page.total,
      dashboardCache: s16ReadDashboardCache_(g),
      pvpState: (typeof PvPS16 !== 'undefined') ? PvPS16.getStudentState(g, sid) : null
    };
  }

  function buildZaloReport(grade, studentId) {
    var d = getStudentFullDossier(grade, studentId);
    if (d.status !== 'ok') return d;
    var p = d.profile, uc = d.unitCompare, bbCnt = p.blackbook.errors.length;
    var trendTxt = uc.delta !== null ? ((uc.delta >= 0 ? 'Tang +' : 'Giam ') + uc.delta + ' diem so voi Unit ' + (uc.targetUnit - 1)) : 'Dang cap nhat chuoi so sanh';
    var lines = [
      'BAO CAO TIEN DO HOC TAP - KHOI ' + d.grade + ' (UNIT ' + uc.targetUnit + ')',
      'Hoc sinh: ' + p.name + ' (Ma HS: ' + p.id + ')',
      'Diem trung binh L1 Unit ' + uc.targetUnit + ': ' + (uc.curAvg !== null ? (uc.curAvg + '/10') : 'Chua co bai L1'),
      'Xu huong tien bo: ' + trendTxt,
      'So Den Hinh Bo dang ton: ' + bbCnt + ' tu' + (bbCnt > 0 ? ' (Nhac con vao Phuc Thu de xoa no)' : ' (Sach se)'),
      'Tong so bai da lam: ' + d.totalLogs + ' luot | Vi Vang hien co: ' + p.gold.toLocaleString('vi-VN') + ' Vang',
      'Phu huynh co the mo Cong Phu Huynh tren App de xem 4 Bieu do & Sao ke chi tiet.'
    ];
    return { status: 'ok', text: lines.join('\n') };
  }

  // 4. XUAT DE CUONG ON THI TOP 40 TU HAY SAI — 100% VAN BAN THUAN DAN THANG MS WORD
  function exportReviewOutlinePlainText(grade, limitTop) {
    var g = CoreHub.normalizeGrade(grade), gSS = CoreHub.getGradeSS(g), logSh = gSS.getSheetByName('Logs'), L = COL_MAP.LOGS;
    var maxN = Math.max(10, Math.min(100, parseInt(limitTop, 10) || 40));
    var buckets = { vocab: {}, wordform: {}, prep: {} };
    if (logSh && logSh.getLastRow() > 1) {
      var vals = logSh.getDataRange().getValues();
      for (var i = 1; i < vals.length; i++) {
        var r = vals[i], subj = String(r[L.SUBJECT] || '').toLowerCase();
        if (!buckets[subj] || !r[L.ERRORS]) continue;
        splitErrs_(r[L.ERRORS]).forEach(function (it) {
          var p = it.split('::'), vn = (p[0] || '').replace(/[\*~]/g, '').trim(), en = (p[1] || '').replace(/[\*~]/g, '').trim(), mean = (p[2] || '').trim();
          if (!vn || !en) return;
          var key = vn.toLowerCase() + '||' + en.toLowerCase();
          if (!buckets[subj][key]) buckets[subj][key] = { vn: vn, en: en, mean: mean, count: 0 };
          buckets[subj][key].count++;
        });
      }
    }
    var cfg = SchemaManager.readGradeConfig(gSS);
    var lines = [
      'DE CUONG ON THI TONG HOP TU HAY SAI NHAT - KHOI ' + g + ' (' + (cfg.SEASON_ID || 'HK2') + ')',
      'Ngay xuat: ' + CoreHub.formatDateVN(CoreHub.nowVN(), false) + ' | Nguon: Ths. Nguyen Tien',
      '========================================================================'
    ];
    var labels = [{ k: 'vocab', t: 'PHAN 1: TU VUNG HAY SAI NHAT (VOCABULARY)' }, { k: 'wordform', t: 'PHAN 2: TU LOAI HAY SAI NHAT (WORD FORM)' }, { k: 'prep', t: 'PHAN 3: GIOI TU / CUM DONG TU HAY SAI NHAT (PREPOSITIONS)' }];
    labels.forEach(function (lb) {
      lines.push(''); lines.push(lb.t);
      var arr = Object.keys(buckets[lb.k]).map(function (k) { return buckets[lb.k][k]; }).sort(function (a, b) { return b.count - a.count; }).slice(0, maxN);
      if (!arr.length) { lines.push('Chua ghi nhan du lieu loi sai trong phan nay.'); return; }
      arr.forEach(function (it, idx) {
        lines.push((idx + 1) + '. ' + it.vn + ' => ' + it.en + (it.mean ? (' (' + it.mean + ')') : '') + ' [Sai ' + it.count + ' luot]');
      });
    });
    return { status: 'ok', grade: g, plainText: lines.join('\n') };
  }

  // 5. PHAT THUONG PHONG THAN CO KHOA CHONG PHAT DUP
  function rewardLeaderboard(grade) {
    var g = CoreHub.normalizeGrade(grade);
    return CoreHub.withGradeLock(g, function () {
      var gSS = CoreHub.getGradeSS(g), cfg = SchemaManager.readGradeConfig(gSS), tgtU = String(cfg.REPORT_TARGET_UNIT || '1');
      var rewarded = String(cfg.REWARDED_UNITS || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      if (rewarded.indexOf('U' + tgtU) > -1) return { status: 'error', message: 'CHẶN LẠM PHÁT: Unit ' + tgtU + ' đã phát thưởng Phong Thần rồi!' };
      var cache = rebuildDashboardCache(g).data, rules = SchemaManager.readGlobalRules(false);
      var r1 = rules.BXH_TOP1 || 8000, r23 = rules.BXH_TOP23 || 4000, r45 = rules.BXH_TOP45 || 2000;
      var boards = [cache.bxh1, cache.bxh2, cache.bxh3, cache.bxh4], totals = {};
      boards.forEach(function (list) {
        (list || []).forEach(function (u, idx) {
          var amt = idx === 0 ? r1 : (idx <= 2 ? r23 : (idx <= 4 ? r45 : 0));
          if (amt > 0) totals[u.id] = Math.max(totals[u.id] || 0, amt);
        });
      });
      var paid = 0, sumGold = 0, season = String(cfg.SEASON_ID || 'HK2');
      Object.keys(totals).forEach(function (sid) {
        var r = Ledger.commitInternal_(gSS, { txId: 'BXH_' + season + '_U' + tgtU + '_' + sid, studentId: sid, category: 'STUDY', description: 'Thưởng Bảng Phong Thần Unit ' + tgtU, deltaGold: totals[sid] });
        if (r.delta > 0) { paid++; sumGold += r.delta; }
      });
      rewarded.push('U' + tgtU);
      var cfgSh = gSS.getSheetByName('Config_LichHoc'), cVals = cfgSh.getDataRange().getValues(), saved = false;
      for (var i = 1; i < cVals.length; i++) if (String(cVals[i][0]).trim() === 'REWARDED_UNITS') { cfgSh.getRange(i + 1, 2).setValue(rewarded.join(',')); saved = true; break; }
      if (!saved) cfgSh.appendRow(['REWARDED_UNITS', rewarded.join(',')]);
      return { status: 'ok', paidStudents: paid, totalGold: sumGold, message: 'Đã phát ' + sumGold.toLocaleString('vi-VN') + ' Vàng cho ' + paid + ' sĩ tử và khóa chống phát đúp Unit ' + tgtU + '!' };
    }, 15000);
  }

  return {
    rebuildDashboardCache: rebuildDashboardCache, buildLiveRadar: buildLiveRadar,
    getStudentFullDossier: getStudentFullDossier, buildZaloReport: buildZaloReport,
    exportReviewOutlinePlainText: exportReviewOutlinePlainText, rewardLeaderboard: rewardLeaderboard
  };
})();

function openZaloReportsModal() {
  var ui = SpreadsheetApp.getUi();
  var r1 = ui.prompt('XUẤT BÁO CÁO ZALO / ĐỀ CƯƠNG WORD', 'Nhập Khối (SANDBOX, 6, 7, 8, 9):', ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK) return;
  var g = CoreHub.normalizeGrade(r1.getResponseText());
  var r2 = ui.prompt('CHỌN LOẠI XUẤT (KHỐI ' + g + ')', 'Nhập Mã HS để xuất Zalo cá nhân, hoặc gõ WORD để xuất Đề Cương Ôn Thi:', ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return;
  var cmd = String(r2.getResponseText() || '').trim().toUpperCase();
  var res = (cmd === 'WORD') ? ReportsS16.exportReviewOutlinePlainText(g, 40) : ReportsS16.buildZaloReport(g, cmd);
  if (res.status !== 'ok') { ui.alert(res.message || 'Không xuất được báo cáo!'); return; }
  var txt = (res.plainText || res.text || '').replace(/</g, '&lt;');
  var html = '<html><body style="font-family:Segoe UI,sans-serif;padding:12px;"><textarea id="t" style="width:100%;height:420px;font-family:Consolas,monospace;font-size:12px;">' + txt + '</textarea><button onclick="navigator.clipboard.writeText(document.getElementById(\'t\').value);this.innerText=\'DA COPY!\'" style="width:100%;margin-top:8px;padding:10px;font-weight:900;background:#16a34a;color:#fff;border:none;cursor:pointer;">COPY TOAN BO</button></body></html>';
  ui.showModalDialog(HtmlService.createHtmlOutput(html).setWidth(760).setHeight(520), cmd === 'WORD' ? 'Đề Cương Ôn Thi (Plain Text -> MS Word)' : ('Báo Cáo Zalo HS ' + cmd));
}
