// FILE: 03_Study_And_Revenge.gs | S16 V9.0 (10V=1d, L1 +700V, Perfect 10/10, Guard 5 Tiers)
var StudyS16 = (function () {
  var UK_US_PAIRS = [
    ['colour', 'color'], ['favourite', 'favorite'], ['honour', 'honor'], ['neighbour', 'neighbor'],
    ['centre', 'center'], ['theatre', 'theater'], ['metre', 'meter'], ['programme', 'program'],
    ['organise', 'organize'], ['realise', 'realize'], ['recognise', 'recognize'], ['apologise', 'apologize'],
    ['travelled', 'traveled'], ['cancelled', 'canceled'], ['defence', 'defense'], ['licence', 'license'],
    ['practise', 'practice'], ['grey', 'gray'], ['catalogue', 'catalog'], ['dialogue', 'dialog']
  ];
  function normWord(raw) {
    var s = String(raw || '').toLowerCase().replace(/[\*~]/g, '').replace(/\([^)]*\)/g, '')
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`?'"\s]+/g, '').trim();
    for (var i = 0; i < UK_US_PAIRS.length; i++) if (s.indexOf(UK_US_PAIRS[i][0]) > -1) s = s.split(UK_US_PAIRS[i][0]).join(UK_US_PAIRS[i][1]);
    return s;
  }
  function matchSmartAnswer(userAns, expectedRaw) {
    var uNorm = normWord(userAns); if (!uNorm) return false;
    return String(expectedRaw || '').split('/').some(function (v) { return uNorm === normWord(v); });
  }
  function calcComboCycle(maxCombo, rules) {
    var c = parseInt(maxCombo, 10) || 0, b = 0;
    var map = { 3: rules.COMBO_MOC_3 || 50, 5: rules.COMBO_MOC_5 || 100, 8: rules.COMBO_MOC_8 || 100, 9: rules.COMBO_MOC_9 || 200, 10: rules.COMBO_MOC_10 || 600 };
    for (var i = 1; i <= c; i++) b += (map[i % 10 || 10] || 0);
    return b;
  }
  function isReviewOnlyUnit_(grade, unitPart, cfg) {
    var m = String(unitPart || '').match(/Unit\s*(\d+)/i);
    if (!m) return false;
    var uNum = parseInt(m[1], 10) || 0, semStart = parseInt(cfg && cfg.SEMESTER_START_UNIT, 10) || 7;
    return uNum > 0 && uNum < semStart;
  }
  function hasLogTx_(logSh, txId) {
    if (!txId) return false;
    var cache = CacheService.getScriptCache(), cacheKey = 'S16_LTX_' + CoreHub.sha256Hex(logSh.getParent().getId() + '|' + txId);
    if (cache.get(cacheKey)) return true;
    var lr = logSh.getLastRow(); if (lr < 2) return false;
    var colB = logSh.getRange(2, COL_MAP.LOGS.TX_ID + 1, lr - 1, 1).getValues();
    for (var i = colB.length - 1; i >= 0; i--) {
      if (String(colB[i][0] || '').trim() === txId) { try { cache.put(cacheKey, '1', 21600); } catch (e) {} return true; }
    }
    return false;
  }
  function appendLogRow_(logSh, rowArr) {
    if (rowArr && rowArr.length > 14) rowArr[14] = CoreHub.secLabel(rowArr[14]);
    var rIdx = logSh.getLastRow() + 1;
    logSh.getRange(rIdx, 1, 1, 17).setValues([rowArr]).setFontColor('#000000');
    logSh.getRange(rIdx, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    logSh.getRange(rIdx, 3).setNumberFormat('@');
    logSh.getRange(rIdx, 17).insertCheckboxes();
    try { CacheService.getScriptCache().put('S16_LTX_' + CoreHub.sha256Hex(logSh.getParent().getId() + '|' + rowArr[1]), '1', 21600); } catch (e) {}
  }
  function getInv_(row) { return CoreHub.safeJsonParse(CoreHub.safeReadVault(row[COL_MAP.STUDENTS.INV_JSON]), {}); }
  function writeInv_(stuSh, rowNum, sid, invObj) { CoreHub.safeWriteVault(stuSh, rowNum, COL_MAP.STUDENTS.INV_JSON + 1, JSON.stringify(invObj || {}), sid + '_INV'); }
  function modifyInvInLock(gSS, sid, key, delta) {
    var stuSh = gSS.getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, sid);
    if (!f) return { ok: false, inv: {} };
    var inv = getInv_(f.data), cur = parseInt(inv[key], 10) || 0, next = cur + (parseInt(delta, 10) || 0);
    if (next < 0) return { ok: false, inv: inv };
    if (next === 0) delete inv[key]; else inv[key] = next;
    writeInv_(stuSh, f.row, sid, inv);
    return { ok: true, inv: inv, qty: next };
  }
  function countPastAttempts_(logSh, sid, subj, unitPart) {
    var lr = logSh ? logSh.getLastRow() : 0; if (lr < 2) return { total: 0, hasL1: false };
    var vals = logSh.getRange(2, 3, lr - 1, 5).getValues(), total = 0, hasL1 = false;
    for (var i = 0; i < vals.length; i++) {
      var r = vals[i], act = String(r[2] || '');
      if (String(r[0] || '').trim().toUpperCase() === sid && (act === 'TEST_L1' || act === 'TEST_FARM') && String(r[3] || '') === subj && String(r[4] || '') === unitPart) {
        total++; if (act === 'TEST_L1') hasL1 = true;
      }
    }
    return { total: total, hasL1: hasL1 };
  }
  function hasActiveRescueBuff_(gSS, sid) {
    var evSh = gSS.getSheetByName('Events'); if (!evSh || evSh.getLastRow() < 2) return false;
    var vals = evSh.getDataRange().getValues(), E = COL_MAP.EVENTS, nowMs = Date.now();
    for (var i = 1; i < vals.length; i++) {
      if (String(vals[i][E.TARGET] || '').trim().toUpperCase() === sid && String(vals[i][E.TYPE] || '') === 'SP_MOC2' &&
          String(vals[i][E.STATE] || '') === 'ACTIVE' && CoreHub.parseDateMs(vals[i][E.EXPIRES]) > nowMs) {
        if (!CoreHub.safeJsonParse(vals[i][E.PAYLOAD], {}).usedNoLoss) return true;
      }
    }
    return false;
  }
  function triggerPvpHook_(gSS, sid, actType, score, secStatus, fixedCount) {
    try { if (typeof PvPS16 !== 'undefined' && PvPS16.onStudyCompleted) PvPS16.onStudyCompleted(gSS, sid, actType, score, secStatus, fixedCount); } catch (e) {}
  }

  function submitFlashcard_(grade, params) {
    var sid = String(params.studentId || '').trim().toUpperCase(), txId = String(params.txId || ('FC_' + sid + '_' + Date.now())).trim();
    var subj = String(params.subject || 'vocab').toLowerCase(), unitPart = String(params.unitPart || 'Unit 1 - P1').trim();
    var total = Math.max(1, parseInt(params.totalCount, 10) || 1), flipped = Math.max(0, Math.min(total, parseInt(params.flippedCount, 10) || 0));
    var durSec = Math.max(1, Math.round(parseFloat(params.durationSec) || 1)), exitType = String(params.exitType || '').trim();
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), logSh = gSS.getSheetByName('Logs'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var S = COL_MAP.STUDENTS, sName = String(f.data[S.NAME] || sid), bal = Math.round(parseFloat(f.data[S.GOLD]) || 0);
      if (hasLogTx_(logSh, txId)) return { status: 'ok', duplicate: true, balance: bal, goldDelta: 0 };
      var rules = SchemaManager.readGlobalRules(false), cfg = SchemaManager.readGradeConfig(gSS);
      var season = String(cfg.SEASON_ID || 'HK2'), minPerCard = parseFloat(rules.FC_MIN_SEC_PER_CARD) || 2.5;
      var farm = CoreHub.safeJsonParse(f.data[S.FARM_JSON], {}), secStatus = 'OK', score = 10, goldDelta = 0, msg = 'Hoàn thành ôn tập Flashcard!';
      if (CoreHub.isPreviewLocked(grade, sid)) {
        if (exitType) { secStatus = 'PARTIAL'; score = Math.round((flipped / total) * 100) / 10; msg = 'Đã lưu tiến độ ôn tập Khởi Động (' + flipped + '/' + total + ' thẻ).'; }
        else { msg = '🎉 Hoàn thành bài Flashcard Khởi Động! (Nhớ bấm ❤️ lưu từ khó vào Hộp Ký Ức nhé!)'; }
        appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, 'PREVIEW_FLASHCARD', subj, unitPart, 1, score, flipped, Math.max(0, total - flipped), total, durSec, 0, secStatus, '', false]);
        return { status: 'ok', previewMode: true, secStatus: secStatus, secLabel: CoreHub.secLabel(secStatus), goldDelta: 0, balance: bal, message: msg };
      }
      if (isReviewOnlyUnit_(grade, unitPart, cfg)) {
        if (exitType) { secStatus = 'PARTIAL'; score = Math.round((flipped / total) * 100) / 10; msg = 'Đã lưu tiến độ ôn tập HK1 (' + flipped + '/' + total + ' thẻ).'; }
        else { msg = 'Hoàn thành ôn tập kiến thức HK1 (0 Vàng — Chỉ tính từ Unit ' + (parseInt(cfg.SEMESTER_START_UNIT, 10) || 7) + ' trở đi)!'; }
        appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, 'REVIEW_FLASHCARD', subj, unitPart, 1, score, flipped, Math.max(0, total - flipped), total, durSec, 0, secStatus, '', false]);
        return { status: 'ok', reviewOnly: true, secStatus: secStatus, goldDelta: 0, balance: bal, message: msg };
      }
      if (exitType) {
        secStatus = 'PARTIAL'; score = Math.round((flipped / total) * 100) / 10; msg = 'Đã lưu tiến độ lật ' + flipped + '/' + total + ' thẻ (chưa hoàn thành).';
      } else if (durSec < total * minPerCard) {
        secStatus = 'SPAM'; score = 0; farm.fcSpam = (parseInt(farm.fcSpam, 10) || 0) + 1;
        if (farm.fcSpam >= 3) {
          var pen = Math.round(parseFloat(rules.FC_SPAM_PENALTY) || -1000);
          var rP = Ledger.commitInternal_(gSS, { txId: txId + '_SPAM', studentId: sid, category: 'PENALTY', description: 'Phạt Spam Flashcard (lần 3)', deltaGold: pen });
          bal = rP.balance; goldDelta = rP.delta; farm.fcSpam = 0; msg = 'Bắt quả tang Spam tốc độ lần 3! Phạt ' + pen + ' Vàng!';
        } else { msg = 'Tốc độ lật thẻ quá nhanh (' + durSec + 's/' + total + ' thẻ). Cảnh cáo ' + farm.fcSpam + '/3!'; }
        stuSh.getRange(f.row, S.FARM_JSON + 1).setValue(JSON.stringify(farm));
      } else if (flipped >= total) {
        var rawFc = parseFloat(rules.FLASHCARD_REWARD), rew = isNaN(rawFc) ? 0 : Math.max(0, Math.round(rawFc));
        if (rew > 0) {
          var rW = Ledger.commitInternal_(gSS, { txId: 'FCREW_' + season + '_' + sid + '_' + subj + '_' + unitPart.replace(/\s+/g, ''), studentId: sid, category: 'STUDY', description: 'Thưởng Lật Thẻ lần đầu: ' + unitPart + ' (' + subj + ')', deltaGold: rew });
          bal = rW.balance; goldDelta = rW.delta;
          if (goldDelta > 0) msg = 'Chúc mừng! Thưởng nóng +' + goldDelta + ' Vàng hoàn thành Flashcard lần đầu!';
        }
      }
      appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, 'FLASHCARD', subj, unitPart, 1, score, flipped, Math.max(0, total - flipped), total, durSec, 0, secStatus, '', false]);
      if (secStatus === 'OK' && flipped >= total) {
        triggerPvpHook_(gSS, sid, 'FLASHCARD', 10, 'OK', 0);
        if (typeof ChestS16 !== 'undefined') { var cMF = ChestS16.onStudyAwardChests(gSS, stuSh, f.row, sid, 'FLASHCARD', subj, unitPart, 10, 'OK', 0); if (cMF.length) msg += ' | ' + cMF.join(' '); }
        var qF = (typeof MigrationS16 !== 'undefined' ? MigrationS16.processHk2AmnestyQuest(gSS, stuSh, f.row, sid, getInv_(f.data), rules, 'FLASHCARD', 10) : { bonus: 0, msgs: [] });
        if (qF.bonus > 0) { bal += qF.bonus; goldDelta += qF.bonus; msg += ' | ' + qF.msgs.join(' '); }
      }
      return { status: 'ok', secStatus: secStatus, secLabel: CoreHub.secLabel(secStatus), goldDelta: goldDelta, balance: bal, message: msg };
    }, 12000);
  }

  function submitTest_(grade, params) {
    var sid = String(params.studentId || '').trim().toUpperCase(), txId = String(params.txId || ('TST_' + sid + '_' + Date.now())).trim();
    var subj = String(params.subject || 'vocab').toLowerCase(), unitPart = String(params.unitPart || 'Unit 1 - P1').trim();
    var isOfficial = !!params.isOfficial, durSec = Math.max(1, Math.round(parseFloat(params.durationSec) || 1));
    var total = Math.max(1, parseInt(params.totalCount, 10) || 1), correct = Math.max(0, Math.min(total, parseInt(params.correctCount, 10) || 0));
    var wrong = Math.max(0, total - correct), maxCombo = Math.max(0, parseInt(params.maxCombo, 10) || 0);
    var tabWarns = Math.max(0, parseInt(params.tabWarnings, 10) || 0), surrender = !!params.surrender, kicked2 = !!params.kicked2Dev;
    var errItems = Array.isArray(params.errorEntries) ? params.errorEntries : [], fixedKeys = Array.isArray(params.fixedKeys) ? params.fixedKeys : [];
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), logSh = gSS.getSheetByName('Logs'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var S = COL_MAP.STUDENTS, sName = String(f.data[S.NAME] || sid), bal = Math.round(parseFloat(f.data[S.GOLD]) || 0);
      if (hasLogTx_(logSh, txId)) return { status: 'ok', duplicate: true, balance: bal, goldDelta: 0 };
      var rules = SchemaManager.readGlobalRules(false), cfg = SchemaManager.readGradeConfig(gSS);
      var season = String(cfg.SEASON_ID || 'HK2'), past = countPastAttempts_(logSh, sid, subj, unitPart);
      var attempt = (isOfficial && !past.hasL1) ? 1 : (past.total + 1), reviewOnly = isReviewOnlyUnit_(grade, unitPart, cfg);
      var actType = reviewOnly ? 'REVIEW_TEST' : ((attempt === 1 && isOfficial) ? 'TEST_L1' : 'TEST_FARM');
      var secStatus = 'OK', score = Math.round((correct / total) * 100) / 10;
      if (reviewOnly) {
        if (surrender) { secStatus = 'SURRENDER'; score = 0; correct = 0; wrong = total; maxCombo = 0; }
        appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, 'REVIEW_TEST', subj, unitPart, attempt, score, correct, wrong, total, durSec, maxCombo, secStatus, errItems.join(';;'), false]);
        return { status: 'ok', reviewOnly: true, attempt: attempt, score: score, secStatus: secStatus, goldDelta: 0, earlyBird: 0, tnBonus: 0, balance: bal, blackbook: CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]), inventory: getInv_(f.data), farmState: CoreHub.safeJsonParse(f.data[S.FARM_JSON], {}) };
      }
      if (kicked2) { secStatus = 'KICKED_2DEV'; score = 0; correct = 0; wrong = total; maxCombo = 0; }
      else if (surrender) { secStatus = 'SURRENDER'; score = 0; correct = 0; wrong = total; maxCombo = 0; }
      else if (tabWarns >= 3) { secStatus = 'ABORT'; score = 0; correct = 0; wrong = total; maxCombo = 0; }
      else if (tabWarns > 0) { secStatus = 'TAB_WARN'; }
      else if ((durSec / total) < (parseFloat(rules.PENALTY_SPAM_SPEED) || 1.5)) { secStatus = 'SPAM'; }

      // 100% cong bang: dung cau nao cong Vang cau do (+700V/cau L1, khong cat duoi 5.0d)
      var baseG = correct * (parseFloat(rules.BASE_GOLD_CORRECT) || 700), comboG = calcComboCycle(maxCombo, rules), grossG = baseG + comboG;
      if (attempt === 1) grossG = Math.floor(grossG * (parseFloat(rules.MULTI_ATTEMPT_1) || 1));
      else if (attempt === 2) grossG = Math.floor(grossG * (parseFloat(rules.MULTI_ATTEMPT_2) || 0.3));
      else if (attempt === 3) grossG = Math.floor(grossG * (parseFloat(rules.MULTI_ATTEMPT_3) || 0.1));
      else grossG = 0;

      var tnBonus = 0, inv = getInv_(f.data), invChanged = false;
      if (params.useTrangNguyen && actType === 'TEST_L1' && (parseInt(inv.SP_KIM3, 10) || 0) > 0) {
        inv.SP_KIM3--; if (inv.SP_KIM3 <= 0) delete inv.SP_KIM3; invChanged = true;
        if (secStatus === 'OK' && score >= (parseFloat(rules.SP_KIM3_MIN_SCORE) || 9.0)) {
          tnBonus = Math.min(parseInt(rules.SP_KIM3_MAX_BONUS, 10) || 2800, Math.max(300, Math.round(grossG * 0.15)));
          grossG += tnBonus;
        }
      }
      if (params.usedComboSave && (parseInt(inv.SP_HOA2, 10) || 0) > 0) { inv.SP_HOA2--; if (inv.SP_HOA2 <= 0) delete inv.SP_HOA2; invChanged = true; }
      var tbUsed = Math.min(2, Math.max(0, parseInt(params.timeBoostUsed, 10) || 0));
      if (tbUsed > 0 && (parseInt(inv.SP_THO3, 10) || 0) >= tbUsed) { inv.SP_THO3 -= tbUsed; if (inv.SP_THO3 <= 0) delete inv.SP_THO3; invChanged = true; }
      if (params.usedEyeSpell && actType !== 'TEST_L1' && (parseInt(inv.SP_THUY2, 10) || 0) > 0) { inv.SP_THUY2--; if (inv.SP_THUY2 <= 0) delete inv.SP_THUY2; invChanged = true; }
      var lpU = Math.min(5, Math.max(0, parseInt(params.loupeUsed, 10) || 0));
      if (lpU > 0 && (parseInt(inv.LOUPE, 10) || 0) > 0) { inv.LOUPE = Math.max(0, (parseInt(inv.LOUPE, 10) || 0) - lpU); if (!inv.LOUPE) delete inv.LOUPE; invChanged = true; }

      var cbT = (actType === 'TEST_L1' && typeof ChestS16 !== 'undefined') ? ChestS16.evalTestL1Combo(gSS, sid, sName, inv, params, score, secStatus, grossG, tnBonus, rules) : { bonusGold: 0, comboMsg: '', invChanged: false };
      if (cbT.bonusGold > 0) grossG += cbT.bonusGold;
      if (invChanged || cbT.invChanged) writeInv_(stuSh, f.row, sid, inv);

      var finalGold = grossG, penaltyGold = 0, petDelta = 0, elixirBonus = 0, perfectBonus = 0;
      if (secStatus === 'SURRENDER' || secStatus === 'SPAM') finalGold = 0;
      else if (secStatus === 'ABORT' || secStatus === 'KICKED_2DEV') { finalGold = 0; penaltyGold = Math.round(parseFloat(rules.PENALTY_LEAVE_TAB_3) || -300); }
      else if (secStatus === 'TAB_WARN') { finalGold = Math.floor(finalGold * (1 - (parseFloat(rules.PENALTY_LEAVE_TAB_1) || 0.5))); }

      var today = CoreHub.todayVN(), farm = CoreHub.safeJsonParse(f.data[S.FARM_JSON], {});
      var elixirActive = (parseInt(farm.elixirUntil, 10) || 0) > Date.now();
      if (actType === 'TEST_L1' && secStatus === 'OK' && baseG > 0) {
        var gSt = (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.getGuardState(inv) : { l1Pct: 0 };
        if (gSt.l1Pct > 0) { petDelta = Math.round(baseG * (gSt.l1Pct / 100)); finalGold += petDelta; }
        if (elixirActive && score >= 9.0 && tabWarns === 0) {
          var capEx = parseInt(rules.ITM2_FARM_BONUS, 10) || 3500;
          elixirBonus = Math.min(capEx, Math.max(200, Math.round(baseG * 0.10) + comboG));
          finalGold += elixirBonus;
        }
      }
      if (farm.date !== today) { farm.date = today; farm.gold = 0; }
      if (actType === 'TEST_FARM' && finalGold > 0) {
        var cap = parseInt(rules.MAX_DAILY_FARM, 10) || 600;
        finalGold = Math.min(finalGold, Math.max(0, cap - (parseInt(farm.gold, 10) || 0)));
        farm.gold = (parseInt(farm.gold, 10) || 0) + finalGold;
        stuSh.getRange(f.row, S.FARM_JSON + 1).setValue(JSON.stringify(farm));
      }

      var bb = CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]);
      var bbKey = function (raw) { return String(raw || '').split('::')[0].replace(/[\*~]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); };
      if (secStatus !== 'SURRENDER' && secStatus !== 'ABORT' && secStatus !== 'SPAM' && secStatus !== 'KICKED_2DEV') {
        if (fixedKeys.length) {
          var fkSet = {}; fixedKeys.forEach(function (k) { var nk = bbKey(k); if (nk) fkSet[nk] = true; });
          bb.errors = bb.errors.filter(function (e) { return !fkSet[bbKey(e)]; });
          Object.keys(fkSet).forEach(function (k) { if (k && bb.fixed.indexOf(k) === -1) bb.fixed.push(k); });
        }
        if (actType === 'TEST_L1' && errItems.length) {
          errItems.forEach(function (entry) {
            var parts = String(entry).split('::'), vnKey = bbKey(parts[0]); if (!vnKey) return;
            bb.fixed = bb.fixed.filter(function (x) { return bbKey(x) !== vnKey; });
            if (!bb.errors.some(function (x) { return bbKey(x) === vnKey; })) bb.errors.push(parts.slice(0, 4).join('::'));
          });
        }
        CoreHub.safeWriteVault(stuSh, f.row, S.BB_JSON + 1, JSON.stringify(bb), sid + '_BB');
      }

      var goldDelta = 0;
      if (finalGold > 0) {
        var rG = Ledger.commitInternal_(gSS, { txId: txId + '_G', studentId: sid, category: actType === 'TEST_L1' ? 'STUDY' : 'FARM', description: actType + ' ' + unitPart + ' (' + subj + ' L' + attempt + ': ' + score + 'đ)', deltaGold: finalGold });
        bal = rG.balance; goldDelta += rG.delta;
      }
      if (penaltyGold < 0) {
        var rP = Ledger.commitInternal_(gSS, { txId: txId + '_P', studentId: sid, category: 'PENALTY', description: (secStatus === 'KICKED_2DEV' ? 'Phạt 2 thiết bị cùng lúc: ' : 'Phạt rời màn hình 3 lần: ') + unitPart, deltaGold: penaltyGold });
        bal = rP.balance; goldDelta += rP.delta;
      }
      if (actType === 'TEST_L1' && secStatus === 'OK' && score >= 10) {
        var p10 = parseInt(rules.PERFECT_L1_BONUS, 10); if (isNaN(p10)) p10 = 2000;
        if (p10 > 0) {
          var r10 = Ledger.commitInternal_(gSS, { txId: 'P10_' + season + '_' + sid + '_' + subj + '_' + unitPart.replace(/\s+/g, ''), studentId: sid, category: 'STUDY', description: 'Tuyệt đối 10/10 L1: ' + unitPart, deltaGold: p10 });
          bal = r10.balance; perfectBonus = r10.delta; goldDelta += r10.delta;
        }
      }
      var earlyBird = 0, ebGold = parseInt(rules.EARLY_BIRD_GOLD, 10); if (isNaN(ebGold)) ebGold = 3000;
      if (ebGold > 0 && actType === 'TEST_L1' && secStatus === 'OK' && score >= (parseFloat(rules.EARLY_BIRD_MIN_SCORE) || 8)) {
        var dls = SchemaManager.readDeadlines(gSS), uM = unitPart.match(/Unit\s*(\d+)/i), pM = unitPart.match(/P(\d+)/i);
        var uStr = uM ? uM[1] : '', pStr = pM ? pM[1] : '0';
        for (var d = 0; d < dls.length; d++) {
          if (dls[d].type === subj && dls[d].unit === uStr && (dls[d].part === pStr || dls[d].part === '0')) {
            var dlMs = CoreHub.parseDateMs(dls[d].deadlineIso);
            if (dlMs > 0 && (dlMs - Date.now()) / 3600000 >= (parseFloat(rules.EARLY_BIRD_HOURS) || 24)) {
              var rEb = Ledger.commitInternal_(gSS, { txId: 'EB_' + season + '_' + sid + '_' + subj + '_U' + uStr + '_P' + pStr, studentId: sid, category: 'STUDY', description: 'Early Bird: Nộp sớm ' + unitPart, deltaGold: ebGold });
              bal = rEb.balance; earlyBird = rEb.delta; goldDelta += rEb.delta;
            }
            break;
          }
        }
      }
      appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, actType, subj, unitPart, attempt, score, correct, wrong, total, durSec, maxCombo, secStatus, errItems.join(';;'), false]);
      triggerPvpHook_(gSS, sid, actType, score, secStatus, fixedKeys.length);
      if (actType === 'TEST_L1' && secStatus === 'OK' && typeof BossTetPvpS16 !== 'undefined') BossTetPvpS16.onStudyMilestone(gSS);
      var chestAwards = (secStatus === 'OK' && typeof ChestS16 !== 'undefined') ? ChestS16.onStudyAwardChests(gSS, stuSh, f.row, sid, actType, subj, unitPart, score, 'OK', fixedKeys.length) : [];
      if (secStatus === 'OK') {
        var qT = (typeof MigrationS16 !== 'undefined' ? MigrationS16.processHk2AmnestyQuest(gSS, stuSh, f.row, sid, inv, rules, actType, score) : { bonus: 0, msgs: [] });
        if (qT.bonus > 0) { bal += qT.bonus; goldDelta += qT.bonus; }
      }
      return { status: 'ok', attempt: attempt, score: score, chestAwards: chestAwards, comboMsg: cbT.comboMsg || '', secStatus: secStatus, secLabel: CoreHub.secLabel(secStatus), goldDelta: goldDelta, earlyBird: earlyBird, perfectBonus: perfectBonus, tnBonus: tnBonus, petDelta: petDelta, elixirBonus: elixirBonus, balance: bal, blackbook: bb, inventory: inv, farmState: farm };
    }, 15000);
  }

  function submitRevenge_(grade, params) {
    var sid = String(params.studentId || '').trim().toUpperCase(), txId = String(params.txId || ('REV_' + sid + '_' + Date.now())).trim();
    var fixedIn = Array.isArray(params.fixedKeys) ? params.fixedKeys : [], wrongIn = Array.isArray(params.wrongKeys) ? params.wrongKeys : [];
    var durSec = Math.max(1, Math.round(parseFloat(params.durationSec) || 1));
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), logSh = gSS.getSheetByName('Logs'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var S = COL_MAP.STUDENTS, sName = String(f.data[S.NAME] || sid), bal = Math.round(parseFloat(f.data[S.GOLD]) || 0);
      if (hasLogTx_(logSh, txId)) return { status: 'ok', duplicate: true, balance: bal, goldDelta: 0 };
      var today = CoreHub.todayVN(), lastRev = String(f.data[S.LAST_REVENGE] || '').trim(), inv = getInv_(f.data);
      if (lastRev === today) {
        if ((parseInt(inv._unlockRevenge, 10) || 0) > 0) { inv._unlockRevenge--; if (inv._unlockRevenge <= 0) delete inv._unlockRevenge; }
        else return { status: 'error', message: 'Hôm nay bạn đã Phục Thù Sổ Đen rồi! Hẹn quay lại vào ngày mai nhé.' };
      }
      var rules = SchemaManager.readGlobalRules(false), bb = CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]);
      var revTabs = Math.max(0, parseInt(params.tabWarnings, 10) || 0), revSur = !!params.surrender, revK2 = !!params.kicked2Dev;
      if (revSur || revTabs >= 3 || revK2) {
        var rSec = revK2 ? 'KICKED_2DEV' : (revSur ? 'SURRENDER' : 'ABORT'), rPen = (revTabs >= 3 || revK2) ? Math.round(parseFloat(rules.PENALTY_LEAVE_TAB_3) || -300) : 0;
        if (rPen < 0) bal = Ledger.commitInternal_(gSS, { txId: txId + '_P', studentId: sid, category: 'PENALTY', description: 'Phạt rời màn hình 3 lần (Hình Bộ)', deltaGold: rPen }).balance;
        appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, 'REVENGE', 'revenge', 'Sổ Đen', 1, 0, 0, Math.max(1, bb.errors.length), Math.max(1, bb.errors.length), durSec, 0, rSec, '', false]);
        return { status: 'ok', fixedCount: 0, wrongCount: bb.errors.length, secStatus: rSec, goldDelta: rPen, balance: bal, blackbook: bb, inventory: inv };
      }
      var bbKeyR = function (raw) { return String(raw || '').split('::')[0].replace(/[\*~]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); };
      var existingMap = {}; bb.errors.forEach(function (e) { existingMap[bbKeyR(e)] = true; });
      var validFixed = [], seenF = {};
      fixedIn.forEach(function (k) { var nk = bbKeyR(k); if (nk && existingMap[nk] && !seenF[nk]) { seenF[nk] = true; validFixed.push(nk); } });
      var healOn = Number(rules.HEAL_NO_LOSS_ON) !== 0;
      var healNoLoss = (healOn && bal <= (parseFloat(rules.HEAL_NO_LOSS_BELOW) || 0)) || hasActiveRescueBuff_(gSS, sid);
      var usePhao = !healNoLoss && !!params.usePhao && bal < (parseFloat(rules.PHAO_TRIGGER_GOLD) || 300);
      var rewPer = parseInt(rules.BLACKBOOK_REWARD_FIX, 10) || 300, penPer = Math.abs(parseInt(rules.BLACKBOOK_PENALTY_WRONG, 10) || 600);
      if (usePhao) { rewPer = Math.floor(rewPer / 2); penPer = Math.floor(penPer / 2); }
      var wrongCount = wrongIn.length, shieldedHits = 0;
      if (!healNoLoss && wrongCount > 0 && params.useSuperComboRev && (parseInt(inv.COMBO_REV, 10) || 0) > 0) { shieldedHits = Math.min(wrongCount, 5); }
      else if (!healNoLoss && wrongCount > 0 && params.useKimChung && (parseInt(inv.ITM3, 10) || 0) > 0) { inv.ITM3--; if (inv.ITM3 <= 0) delete inv.ITM3; shieldedHits = Math.min(wrongCount, parseInt(rules.ITM3_HITS, 10) || 3); }
      if (params.usedEyeSpell && (parseInt(inv.SP_THUY2, 10) || 0) > 0) { inv.SP_THUY2--; if (inv.SP_THUY2 <= 0) delete inv.SP_THUY2; }
      var lpR = Math.min(5, Math.max(0, parseInt(params.loupeUsed, 10) || 0));
      if (lpR > 0 && (parseInt(inv.LOUPE, 10) || 0) > 0) { inv.LOUPE = Math.max(0, (parseInt(inv.LOUPE, 10) || 0) - lpR); if (!inv.LOUPE) delete inv.LOUPE; }
      if (params.timeBoostUsed > 0 && (parseInt(inv.SP_THO3, 10) || 0) >= params.timeBoostUsed) { inv.SP_THO3 -= params.timeBoostUsed; if (inv.SP_THO3 <= 0) delete inv.SP_THO3; }
      var cbR = (typeof ChestS16 !== 'undefined') ? ChestS16.evalRevengeCombo(inv, params, rewPer, (!healNoLoss && wrongCount > 0 && params.useKimChung), params.usedEyeSpell, lpR) : { rewPer: rewPer, comboMsg: '' };
      rewPer = cbR.rewPer;
      var netGold = validFixed.length * rewPer - (healNoLoss ? 0 : Math.max(0, wrongCount - shieldedHits) * penPer);
      bb.errors = bb.errors.filter(function (e) { return !seenF[bbKeyR(e)]; });
      validFixed.forEach(function (k) { if (bb.fixed.indexOf(k) === -1) bb.fixed.push(k); });
      CoreHub.safeWriteVault(stuSh, f.row, S.BB_JSON + 1, JSON.stringify(bb), sid + '_BB');
      writeInv_(stuSh, f.row, sid, inv);
      if (netGold !== 0) bal = Ledger.commitInternal_(gSS, { txId: txId + '_R', studentId: sid, category: 'REVENGE', description: 'Phục Thù Hình Bộ (Sửa ' + validFixed.length + ', Sai ' + wrongCount + (healNoLoss ? ', 0 mất máu' : '') + ')', deltaGold: netGold }).balance;
      var totQ = Math.max(1, validFixed.length + wrongCount), sc = Math.round((validFixed.length / totQ) * 100) / 10;
      appendLogRow_(logSh, [CoreHub.nowVN(), txId, sid, sName, 'REVENGE', 'revenge', 'Sổ Đen', 1, sc, validFixed.length, wrongCount, totQ, durSec, 0, 'OK', validFixed.join(';;'), false]);
      stuSh.getRange(f.row, S.LAST_REVENGE + 1).setValue(today).setNumberFormat('@');
      triggerPvpHook_(gSS, sid, 'REVENGE', sc, 'OK', validFixed.length);
      var revChests = (typeof ChestS16 !== 'undefined') ? ChestS16.onStudyAwardChests(gSS, stuSh, f.row, sid, 'REVENGE', 'revenge', 'Sổ Đen', sc, 'OK', validFixed.length) : [];
      return { status: 'ok', fixedCount: validFixed.length, chestAwards: revChests, comboMsg: cbR.comboMsg || '', wrongCount: wrongCount, shieldedHits: shieldedHits, healNoLoss: healNoLoss, secStatus: 'OK', secLabel: CoreHub.secLabel('OK'), lastRevenge: today, goldDelta: netGold, balance: bal, blackbook: bb, inventory: inv };
    }, 12000);
  }

  function handleBasicShop_(grade, action, params) {
    var sid = String(params.studentId || '').trim().toUpperCase(), item = String(params.itemId || '').toUpperCase();
    return CoreHub.withGradeLock(grade, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), f = Ledger.findStudentRow_(stuSh, sid);
      if (!f) return { status: 'error', message: 'Không tìm thấy Mã HS!' };
      var S = COL_MAP.STUDENTS, bal = Math.round(parseFloat(f.data[S.GOLD]) || 0), rules = SchemaManager.readGlobalRules(false), inv = getInv_(f.data);
      if (action === 'buyBasicItem') {
        var catalog = { ITM1: { n: 'Gương Soi Đề', c: rules.ITM1_COST || 2400, on: rules.ITM1_ON }, ITM2: { n: 'Linh Đan Tập Trung 25p', c: rules.ITM2_COST || 5000, on: rules.ITM2_ON }, ITM3: { n: 'Chuông Đỡ Phạt', c: rules.ITM3_COST || 1600, on: rules.ITM3_ON }, ITM4: { n: 'Bùa Ngưng Đọng', c: rules.ITM4_COST || 4000, on: 1 }, ITM5: { n: 'Thánh Chỉ Ân Xá', c: rules.ITM5_COST || 5000, on: rules.ITM5_ON } };
        var meta = catalog[item]; if (!meta || Number(meta.on) === 0) return { status: 'error', message: 'Vật phẩm đang tạm đóng!' };
        if (item === 'ITM1' || item === 'ITM2') {
          var dK = CoreHub.todayKeyCompact(), bLim = item === 'ITM1' ? (parseInt(rules.ITM1_MAX_DAY, 10) || 3) : 3, bcKey = '_db_' + item + '_' + dK;
          if ((parseInt(inv[bcKey], 10) || 0) >= bLim) return { status: 'error', message: 'Món HOT [' + meta.n + '] chỉ mua tối đa ' + bLim + ' cái/ngày!' };
          inv[bcKey] = (parseInt(inv[bcKey], 10) || 0) + 1;
        }
        var prB = (typeof EconomyS16 !== 'undefined' && EconomyS16.calcShopPrice) ? EconomyS16.calcShopPrice(meta.c, rules, inv, { allowVip: true, allowFlash: true, itemId: item }) : { finalPrice: meta.c, discPct: 0, usedFlash: false };
        if (bal < prB.finalPrice) return { status: 'error', message: 'Không đủ ' + prB.finalPrice.toLocaleString('vi-VN') + ' Vàng!' };
        var rB = Ledger.commitInternal_(gSS, { txId: 'BUY_' + item + '_' + sid + '_' + Date.now(), studentId: sid, category: 'SHOP', description: 'Mua vật phẩm: ' + meta.n + (prB.discPct ? (' (-' + prB.discPct + '%)') : ''), deltaGold: -prB.finalPrice });
        inv[item] = (parseInt(inv[item], 10) || 0) + 1; if (prB.usedFlash && prB.flashKey) inv[prB.flashKey] = 1;
        var tyM = (typeof GuardVaultS16 !== 'undefined') ? GuardVaultS16.trackVipSpend(inv, Math.abs(rB.delta || 0), Date.now()) : '';
        writeInv_(stuSh, f.row, sid, inv);
        return { status: 'ok', balance: rB.balance, goldDelta: rB.delta, inventory: inv, message: 'Đã mua [' + meta.n + '] (-' + prB.finalPrice.toLocaleString('vi-VN') + 'V) cất vào Balo!' + (tyM ? (' ' + tyM) : '') };
      }
      if (action === 'useBasicItem') {
        if ((parseInt(inv[item], 10) || 0) < 1) return { status: 'error', message: 'Bạn không có vật phẩm này trong Balo!' };
        if (item === 'ITM1' || item === 'ITM4') {
          inv[item]--; if (inv[item] <= 0) delete inv[item]; if (item === 'ITM1') inv._spiedUntil = Date.now() + 90 * 60000; writeInv_(stuSh, f.row, sid, inv);
          return { status: 'ok', inventory: inv, message: 'Đã kích hoạt vật phẩm!' };
        }
        if (item === 'ITM2') {
          inv.ITM2--; if (inv.ITM2 <= 0) delete inv.ITM2; writeInv_(stuSh, f.row, sid, inv);
          var mins = parseInt(rules.ELIXIR_MINS, 10) || 25, farm = CoreHub.safeJsonParse(f.data[S.FARM_JSON], {});
          farm.elixirUntil = Date.now() + mins * 60000;
          stuSh.getRange(f.row, S.FARM_JSON + 1).setValue(JSON.stringify(farm));
          return { status: 'ok', inventory: inv, farmState: farm, message: 'Linh Đan Tập Trung kích hoạt ' + mins + ' phút! Cộng thêm +10% & x2 Combo cho mọi bài L1 >=9.0đ!' };
        }
        if (item === 'ITM5') {
          var bb = CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]);
          if (!bb.errors.length) return { status: 'error', message: 'Sổ Đen đang sạch sẽ, không cần dùng Thánh Chỉ!' };
          inv.ITM5--; if (inv.ITM5 <= 0) delete inv.ITM5; inv._hasGhost = 1; writeInv_(stuSh, f.row, sid, inv);
          var nDel = parseInt(rules.ITM5_WORDS, 10) || 3, removed = [];
          for (var i = 0; i < nDel && bb.errors.length > 0; i++) removed.push(bb.errors.splice(Math.floor(Math.random() * bb.errors.length), 1)[0]);
          CoreHub.safeWriteVault(stuSh, f.row, S.BB_JSON + 1, JSON.stringify(bb), sid + '_BB');
          gSS.getSheetByName('Events').appendRow(['GHOST_' + Date.now().toString(36), CoreHub.nowVN(), 'GHOST_QUEST', 'SYS', sid, 'CONG_KHAI', 'ACTIVE', new Date(Date.now() + 30 * 86400000), JSON.stringify({ words: removed, loginCount: 0, triggerAtLogin: 2 + Math.floor(Math.random() * 4) })]);
          return { status: 'ok', inventory: inv, blackbook: bb, removedWords: removed, message: 'Đã tạm xóa ' + removed.length + ' từ khỏi Sổ Đen và ghi vào Sổ Tay Thù Vặt!' };
        }
      }
      if (action === 'submitGhostCheck') {
        var evSh = gSS.getSheetByName('Events'), E = COL_MAP.EVENTS, gRew = parseInt(rules.GHOST_REWARD, 10) || 200;
        if (!evSh || evSh.getLastRow() < 2) return { status: 'ok', balance: bal, goldDelta: 0 };
        var evs = evSh.getDataRange().getValues(), okList = Array.isArray(params.passedKeys) ? params.passedKeys : [], failEntries = Array.isArray(params.failedEntries) ? params.failedEntries : [];
        for (var k = 1; k < evs.length; k++) {
          if (String(evs[k][E.TYPE]) === 'GHOST_QUEST' && String(evs[k][E.TARGET]).toUpperCase() === sid && String(evs[k][E.STATE]) === 'ACTIVE' && (params.ghostIds || []).indexOf(String(evs[k][E.ID])) >= 0) evSh.getRange(k + 1, E.STATE + 1).setValue('DONE');
        }
        var bbG = CoreHub.safeNormalizeBlackbook(f.data[S.BB_JSON]);
        okList.forEach(function (w) { var nk = String(w || '').split('::')[0].replace(/[\*~]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); if (nk && bbG.fixed.indexOf(nk) === -1) bbG.fixed.push(nk); });
        failEntries.forEach(function (entry) { var nk = String(entry).split('::')[0].replace(/[\*~]/g, '').trim().toLowerCase(); if (nk && !bbG.errors.some(function (x) { return x.split('::')[0].replace(/[\*~]/g, '').trim().toLowerCase() === nk; })) bbG.errors.push(entry); });
        CoreHub.safeWriteVault(stuSh, f.row, S.BB_JSON + 1, JSON.stringify(bbG), sid + '_BB');
        if (inv._hasGhost) { delete inv._hasGhost; writeInv_(stuSh, f.row, sid, inv); }
        var gDelta = okList.length * gRew;
        if (gDelta > 0) bal = Ledger.commitInternal_(gSS, { txId: 'GHOST_' + sid + '_' + Date.now(), studentId: sid, category: 'REVENGE', description: 'Trả bài Sổ Tay Thù Vặt (' + okList.length + ' từ)', deltaGold: gDelta }).balance;
        return { status: 'ok', balance: bal, goldDelta: gDelta, blackbook: bbG };
      }
      return { status: 'error', message: 'Lệnh cửa hàng không hợp lệ!' };
    }, 10000);
  }
  function handleAction(grade, params) {
    var act = String(params.action || '');
    if (act === 'submitFlashcard') return submitFlashcard_(grade, params);
    if (act === 'submitTest') return submitTest_(grade, params);
    if (act === 'submitRevenge') return submitRevenge_(grade, params);
    if (act === 'buyBasicItem' || act === 'useBasicItem' || act === 'submitGhostCheck') return handleBasicShop_(grade, act, params);
    return { status: 'error', message: 'Không hỗ trợ studyAction: ' + act };
  }
  return { normWord: normWord, matchSmartAnswer: matchSmartAnswer, calcComboCycle: calcComboCycle, modifyInvInLock: modifyInvInLock, handleAction: handleAction };
})();
