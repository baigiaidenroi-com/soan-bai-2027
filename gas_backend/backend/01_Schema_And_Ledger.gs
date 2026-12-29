// =========================================================================
// FILE: 01_Schema_And_Ledger.gs
// DU AN: TRA BAI CHUA LANH S16 (V9.0 — 10V = 1 VND)
// MO TA: Ledger pheu ghi Vang doc quyen 1 cua (WAL AUDIT_LEDGER) + Diem danh
//        (0V tien mat -> Ruong khi hoc that) + Thue Hinh Bo 2 bac (150/250V)
//        + Phi Bao Hiem Ngan Kho Hoang Gia + Luong tuan Linh Ve Si.
// =========================================================================

var Ledger = (function () {
  function findStudentRow_(stuSh, sid) {
    var target = String(sid || '').trim().toUpperCase();
    if (!target || stuSh.getLastRow() < 2) return null;
    var vals = stuSh.getDataRange().getValues(), S = COL_MAP.STUDENTS;
    for (var i = 1; i < vals.length; i++) {
      if (String(vals[i][S.ID] || '').trim().toUpperCase() === target) return { row: i + 1, data: vals[i] };
    }
    return null;
  }

  function findTx_(ledSh, txId) {
    if (!txId || ledSh.getLastRow() < 2) return null;
    var vals = ledSh.getRange(2, 1, ledSh.getLastRow() - 1, 8).getValues();
    for (var i = vals.length - 1; i >= 0; i--) if (String(vals[i][0] || '').trim() === txId) return { row: i + 2, data: vals[i] };
    return null;
  }
  function cellText_(raw) { var s = String(raw || ''); return /^[=+@\-\t\r]/.test(s) ? "'" + s : s; }
  function commitInternal_(gradeSS, entry) {
    return CoreHub.withGradeLock('SANDBOX', function () { return commitLocked_(gradeSS, entry); }, 15000);
  }
  function commitLocked_(gradeSS, entry) {
    var S = COL_MAP.STUDENTS, stuSh = gradeSS.getSheetByName('Students'), ledSh = gradeSS.getSheetByName('Ledger');
    if (!stuSh || !ledSh) throw new Error('Thi\u1ebfu b\u1ea3ng Students ho\u1eb7c Ledger.');
    var txId = String(entry.txId || '').trim(), sid = String(entry.studentId || '').trim().toUpperCase();
    var numeric = Number(entry.deltaGold), delta = Math.round(numeric), category = String(entry.category || 'STUDY').toUpperCase();
    if (!txId || txId.length > 500 || !/^[A-Z0-9_-]{1,64}$/.test(sid) || !isFinite(numeric) || Math.abs(numeric) > 1000000000) throw new Error('Giao d\u1ecbch S\u1ed5 C\u00e1i kh\u00f4ng h\u1ee3p l\u1ec7.');
    var found = findStudentRow_(stuSh, sid);
    if (!found) throw new Error('Kh\u00f4ng t\u00ecm th\u1ea5y h\u1ecdc sinh c\u1ee7a giao d\u1ecbch.');
    var curGold = Number(found.data[S.GOLD] || 0);
    if (!isFinite(curGold) || Math.floor(curGold) !== curGold || Math.abs(curGold) > 9000000000000) throw new Error('S\u1ed1 d\u01b0 v\u00ed kh\u00f4ng h\u1ee3p l\u1ec7; c\u1ea7n \u0111\u1ed1i so\u00e1t.');
    var id = 'LTX_' + CoreHub.sha256Hex(txId), all = S16Operations.records(gradeSS, 'AUDIT_LEDGER');
    var wal = all.find(function (x) { return x.id === id; }), existing = findTx_(ledSh, txId);
    var hash = CoreHub.sha256Hex(JSON.stringify([sid, delta, entry.floorGold === undefined ? null : entry.floorGold, category]));
    if (wal && (!wal.data || wal.data.hash !== hash)) throw new Error('M\u00e3 S\u1ed5 C\u00e1i tr\u00f9ng nh\u01b0ng n\u1ed9i dung kh\u00e1c.');
    if (wal && /^HOOK_/.test(wal.state)) throw new Error('Giao d\u1ecbch Kho B\u1ea1c ch\u01b0a r\u00f5 k\u1ebft qu\u1ea3; c\u1ea7n \u0111\u1ed1i so\u00e1t.');
    if (wal && wal.state === 'DONE') {
      if (!existing) throw new Error('Nh\u1eadt k\u00fd \u0111\u00e3 xong nh\u01b0ng thi\u1ebfu d\u00f2ng S\u1ed5 C\u00e1i.');
      return { status: 'ok', duplicate: true, txId: txId, oldGold: curGold, delta: 0, balance: curGold };
    }
    if (!wal && existing) {
      if (String(existing.data[COL_MAP.LEDGER.SID]).replace(/^'/, '').trim().toUpperCase() !== sid) throw new Error('M\u00e3 giao d\u1ecbch thu\u1ed9c t\u00e0i kho\u1ea3n kh\u00e1c.');
      return { status: 'ok', duplicate: true, txId: txId, oldGold: curGold, delta: 0, balance: curGold };
    }
    if (all.some(function (x) { return x.sid === sid && x.id !== id && x.state !== 'DONE'; })) throw new Error('V\u00ed c\u00f3 giao d\u1ecbch d\u1edf dang; c\u1ea7n \u0111\u1ed1i so\u00e1t tr\u01b0\u1edbc.');
    if (!wal) {
      var actual = delta;
      if (entry.floorGold !== undefined && actual < 0) {
        var floor = Number(entry.floorGold);
        if (!isFinite(floor) || Math.floor(floor) !== floor) throw new Error('Phanh s\u00e0n kh\u00f4ng h\u1ee3p l\u1ec7.');
        actual = curGold <= floor ? 0 : -Math.min(Math.abs(actual), curGold - floor);
      }
      if (Math.abs(curGold + actual) > 9000000000000) throw new Error('S\u1ed1 d\u01b0 v\u01b0\u1ee3t gi\u1edbi h\u1ea1n an to\u00e0n.');
      var data = { hash: hash, txId: txId, sid: sid, before: curGold, after: curGold + actual, delta: actual, category: category, description: String(entry.description || ''), name: String(found.data[S.NAME] || sid), time: Date.now() };
      wal = { row: S16Operations.add(gradeSS, 'AUDIT_LEDGER', id, sid, 'PREPARED', data), state: 'PREPARED', data: data };
    }
    var d = wal.data;
    if (curGold !== d.before && curGold !== d.after) throw new Error('V\u00ed thay \u0111\u1ed5i ngo\u00e0i giao d\u1ecbch; kh\u00f4ng t\u1ef1 ghi \u0111\u00e8.');
    if (!existing) {
      ledSh.getRange(ledSh.getLastRow() + 1, 1, 1, 8).setValues([[d.txId, new Date(d.time), "'" + sid, cellText_(d.name), category, cellText_(d.description), d.delta, d.after]]);
      SpreadsheetApp.flush();
    } else if (Number(existing.data[COL_MAP.LEDGER.DELTA]) !== d.delta || Number(existing.data[COL_MAP.LEDGER.BAL_AFTER]) !== d.after) throw new Error('D\u00f2ng S\u1ed5 C\u00e1i kh\u00f4ng kh\u1edbp nh\u1eadt k\u00fd.');
    stuSh.getRange(found.row, S.GOLD + 1).setValue(d.after); SpreadsheetApp.flush();
    if (d.delta < 0 && typeof BossTetPvpS16 !== 'undefined' && BossTetPvpS16.onLedgerExpense) {
      S16Operations.save(gradeSS, wal.row, 'HOOK_PENDING', d);
      try { BossTetPvpS16.onLedgerExpense(gradeSS, sid, d.name, category, Math.abs(d.delta), d.description); }
      catch (e) { try { S16Operations.save(gradeSS, wal.row, 'HOOK_UNCERTAIN', d); } catch (ignored) {} throw e; }
    }
    S16Operations.save(gradeSS, wal.row, 'DONE', d);
    return { status: 'ok', duplicate: false, txId: txId, oldGold: d.before, delta: d.delta, balance: d.after };
  }

  function commit(grade, entry) {
    return CoreHub.withGradeLock(grade, function () { return commitInternal_(CoreHub.getGradeSS(grade), entry); }, 12000);
  }

  // DIEM DANH V9.0: 0V TIEN MAT -> +1 RUONG NHIEM VU KHI CO HOC THAT >=1 BAI/NGAY
  function processServerAttendance(grade, studentId) {
    var sid = String(studentId || '').trim().toUpperCase(), g = CoreHub.normalizeGrade(grade), aKey = 'S16_ATTD_' + g + '_' + sid + '_' + CoreHub.todayKeyCompact();
    if (!sid || sid === 'T11') return { awarded: false, amount: 0 };
    if (CacheService.getScriptCache().get(aKey)) return { awarded: false, reason: 'ALREADY_TODAY', amount: 0 };
    return CoreHub.withGradeLock(g, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS;
      var found = findStudentRow_(stuSh, sid);
      if (!found) return { awarded: false, amount: 0 };
      var today = CoreHub.todayVN(), lastAtt = String(found.data[S.LAST_ATTEND] || '').trim();
      var curGold = Math.round(parseFloat(found.data[S.GOLD]) || 0);
      if (lastAtt === today) { try { CacheService.getScriptCache().put(aKey, '1', 21600); } catch (e) {} return { awarded: false, reason: 'ALREADY_TODAY', amount: 0, balance: curGold }; }
      var rules = SchemaManager.readGlobalRules(false);
      var rawRew = parseFloat(rules.DAILY_ATTENDANCE), reward = isNaN(rawRew) ? 0 : Math.max(0, Math.round(rawRew));
      if (reward <= 0) {
        stuSh.getRange(found.row, S.LAST_ATTEND + 1).setValue("'" + today); try { CacheService.getScriptCache().put(aKey, '1', 21600); } catch (e) {}
        return { awarded: false, amount: 0, chestOnStudy: true, balance: curGold, message: 'Điểm danh ngày mới ghi nhận! Hoàn thành >= 1 bài học thật hôm nay để nhận 🟡 +1 Rương Nhiệm Vụ.' };
      }
      var cfg = SchemaManager.readGradeConfig(gSS), season = String(cfg.SEASON_ID || 'HK2');
      var res = commitInternal_(gSS, {
        txId: 'ATT_' + season + '_' + sid + '_' + CoreHub.todayKeyCompact(), studentId: sid, category: 'ATTEND',
        description: 'Điểm danh ngày mới (' + today + ')', deltaGold: reward
      });
      stuSh.getRange(found.row, S.LAST_ATTEND + 1).setValue("'" + today); try { CacheService.getScriptCache().put(aKey, '1', 21600); } catch (e) {}
      return { awarded: (!res.duplicate && res.delta > 0), amount: res.delta || 0, balance: res.balance };
    }, 10000);
  }

  // THUE HINH BO LUY TIEN 2 BAC (150V / 250V) + PHI BAO HIEM KHO + LUONG LINH VE SI
  function processServerTax(grade, studentId) {
    var sid = String(studentId || '').trim().toUpperCase(), g = CoreHub.normalizeGrade(grade), tKey = 'S16_TAXD_' + g + '_' + sid + '_' + CoreHub.todayKeyCompact();
    if (!sid || sid === 'T11') return { taxed: false, amount: 0 };
    if (CacheService.getScriptCache().get(tKey)) return { taxed: false, reason: 'ALREADY_CHECKED', amount: 0 };
    return CoreHub.withGradeLock(g, function () {
      var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), S = COL_MAP.STUDENTS;
      var found = findStudentRow_(stuSh, sid);
      if (!found) return { taxed: false, amount: 0 };
      var today = CoreHub.todayVN(), lastTax = String(found.data[S.LAST_TAX] || '').trim();
      var curGold = Math.round(parseFloat(found.data[S.GOLD]) || 0);
      if (lastTax === today) { try { CacheService.getScriptCache().put(tKey, '1', 21600); } catch (e) {} return { taxed: false, reason: 'ALREADY_CHECKED', amount: 0, balance: curGold }; }

      var rules = SchemaManager.readGlobalRules(false), cfg = SchemaManager.readGradeConfig(gSS), season = String(cfg.SEASON_ID || 'HK2');
      var inv = CoreHub.safeJsonParse(CoreHub.safeReadVault(found.data[S.INV_JSON]), {});
      var bb = CoreHub.safeNormalizeBlackbook(found.data[S.BB_JSON]);
      var minW = parseInt(rules.TAX_MIN_WORDS, 10) || 5, t2W = parseInt(rules.TAX_TIER2_WORDS, 10) || 10;
      var rate1 = parseInt(rules.TAX_PER_WORD_DAY, 10) || 150, rate2 = parseInt(rules.TAX_TIER2_PER_WORD, 10) || 250;
      var maxDays = parseInt(rules.TAX_MAX_DAYS, 10) || 7, floorG = parseFloat(rules.TAX_FLOOR_GOLD);
      if (isNaN(floorG)) floorG = 0;

      var missedDays = 1;
      if (lastTax) {
        var dLast = CoreHub.parseDateSafe(lastTax), dNow = CoreHub.parseDateSafe(today);
        if (dLast && dNow) missedDays = Math.max(1, Math.min(maxDays, Math.floor(Math.abs(dNow.getTime() - dLast.getTime()) / 86400000)));
      }
      var evSh = gSS.getSheetByName('Events'), frozen = false, nowMs = Date.now();
      if (evSh && evSh.getLastRow() > 1) {
        var evs = evSh.getDataRange().getValues(), E = COL_MAP.EVENTS;
        for (var i = 1; i < evs.length; i++) {
          var tp = String(evs[i][E.TYPE] || '');
          if (String(evs[i][E.TARGET] || '').trim().toUpperCase() === sid && String(evs[i][E.STATE] || '') === 'ACTIVE' &&
              (tp === 'SP_THUY3' || tp === 'SP_MOC2') && CoreHub.parseDateMs(evs[i][E.EXPIRES]) > nowMs) { frozen = true; break; }
        }
      }
      var taxed = false, taxAmt = 0, floorProt = false, balNow = curGold;
      if (!frozen && bb.errors.length >= minW) {
        var perDay = bb.errors.length >= t2W ? rate2 : rate1;
        var rawTax = bb.errors.length * perDay * missedDays;
        if (rawTax > 0) {
          var resT = commitInternal_(gSS, {
            txId: 'TAX_' + season + '_' + sid + '_' + CoreHub.todayKeyCompact(), studentId: sid, category: 'TAX',
            description: 'Thuế Hình Bộ (' + bb.errors.length + ' từ x ' + perDay + 'V x ' + missedDays + 'N)',
            deltaGold: -rawTax, floorGold: floorG
          });
          balNow = resT.balance; taxed = resT.delta < 0; taxAmt = Math.abs(resT.delta || 0);
          floorProt = (resT.delta === 0 && rawTax > 0);
        }
      }
      var vfRes = { charged: false, amount: 0, notice: '' }, guRes = { charged: false, amount: 0, resting: false };
      if (typeof GuardVaultS16 !== 'undefined') {
        vfRes = GuardVaultS16.processVaultInsuranceFee(gSS, sid, balNow, inv, rules, missedDays, season);
        balNow = vfRes.balance !== undefined ? vfRes.balance : balNow;
        guRes = GuardVaultS16.ensureWeeklyUpkeep(gSS, stuSh, found.row, sid, inv, balNow);
        balNow = guRes.balance !== undefined ? guRes.balance : balNow;
      }
      stuSh.getRange(found.row, S.LAST_TAX + 1).setValue("'" + today); try { CacheService.getScriptCache().put(tKey, '1', 21600); } catch (e) {}
      return {
        taxed: taxed || vfRes.charged || guRes.charged, amount: taxAmt, frozen: frozen, balance: balNow,
        floorProtected: floorProt, floorGold: floorG,
        vaultFee: vfRes.amount || 0, vaultFeeNotice: vfRes.notice || '',
        guardUpkeep: guRes.amount || 0, guardResting: !!guRes.resting
      };
    }, 10000);
  }

  function auditStudentLedger(grade, studentId) {
    var sid = String(studentId || '').trim().toUpperCase();
    var gSS = CoreHub.getGradeSS(grade), stuSh = gSS.getSheetByName('Students'), ledSh = gSS.getSheetByName('Ledger');
    var found = findStudentRow_(stuSh, sid);
    if (!found) return { status: 'error', message: 'Không tìm thấy HS ' + sid };
    var wallet = Math.round(parseFloat(found.data[COL_MAP.STUDENTS.GOLD]) || 0), sum = 0, count = 0;
    if (ledSh && ledSh.getLastRow() > 1) {
      var vals = ledSh.getDataRange().getValues(), L = COL_MAP.LEDGER;
      for (var i = 1; i < vals.length; i++) {
        if (String(vals[i][L.SID] || '').trim().toUpperCase() === sid) { sum += Math.round(parseFloat(vals[i][L.DELTA]) || 0); count++; }
      }
    }
    return { status: 'ok', studentId: sid, walletGold: wallet, ledgerSum: sum, txCount: count, diff: wallet - sum, matched: (wallet === sum) };
  }

  return {
    findStudentRow_: findStudentRow_, commitInternal_: commitInternal_, commit: commit,
    processServerAttendance: processServerAttendance, processServerTax: processServerTax,
    auditStudentLedger: auditStudentLedger
  };
})();

function setupMasterAndSandbox1Click() {
  var ui = SpreadsheetApp.getUi(), mSS = CoreHub.getMasterSS();
  SchemaManager.ensureMasterTabs(mSS);
  var flSh = mSS.getSheetByName('Fleet_Registry'), F = COL_MAP.FLEET, vals = flSh.getDataRange().getValues(), sbRow = -1, sbId = '';
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][F.GRADE] || '').trim().toUpperCase() === 'SANDBOX') { sbRow = i + 1; sbId = String(vals[i][F.SHEET_ID] || '').trim(); break; }
  }
  var sbSS = null;
  if (sbId) { try { sbSS = SpreadsheetApp.openById(sbId); } catch (e) { sbSS = null; } }
  if (!sbSS) {
    sbSS = SpreadsheetApp.create('DATA_SANDBOX_S16');
    DriveApp.getFileById(sbSS.getId()).moveTo(CoreHub.getRootFolder());
    if (sbRow > -1) { flSh.getRange(sbRow, F.SHEET_ID + 1).setValue(sbSS.getId()); flSh.getRange(sbRow, F.SHEET_URL + 1).setValue(sbSS.getUrl()); }
  }
  SchemaManager.ensureGradeTabs(sbSS, 'SANDBOX', 'HK2_2026_SANDBOX');
  var stuSh = sbSS.getSheetByName('Students');
  if (stuSh.getLastRow() < 2) {
    var emptyMem = '{"vocab":[],"prep":[],"wordform":[]}';
    var seedStus = [
      ['T11', 'Thầy Tiến (Admin)', '9999', 'ADMIN', '', 1, 'ACTIVE', 0, '', '', '', '{}', '{}', '{"errors":[],"fixed":[]}', emptyMem, ''],
      ['91', 'Nguyễn Minh Anh (Mẫu)', '1234', '9A', '0900000001', 1, 'ACTIVE', 2500, '', '', '', '{}', '{}', '{"errors":["Nghệ nhân*::artisan::Người làm nghề thủ công::vocab"],"fixed":[]}', emptyMem, ''],
      ['92', 'Trần Gia Bảo (Mẫu)', '1234', '9A', '0900000002', 1, 'ACTIVE', 1200, '', '', '', '{}', '{}', '{"errors":[],"fixed":[]}', emptyMem, '']
    ];
    stuSh.getRange(2, 1, seedStus.length, 16).setValues(seedStus);
    stuSh.getRange(2, 1, seedStus.length, 1).setNumberFormat('@'); stuSh.getRange(2, 3, seedStus.length, 1).setNumberFormat('@');
    stuSh.getRange(2, 5, seedStus.length, 1).setNumberFormat('@'); stuSh.getRange(2, 8, seedStus.length, 1).setNumberFormat('#,##0');
    var ledSh = sbSS.getSheetByName('Ledger'), tNow = CoreHub.nowVN();
    ledSh.getRange(2, 1, 2, 8).setValues([
      ['OPENING_HK2_91', tNow, '91', 'Nguyễn Minh Anh (Mẫu)', 'OPENING', 'Số dư kết chuyển đầu HK2', 2500, 2500],
      ['OPENING_HK2_92', tNow, '92', 'Trần Gia Bảo (Mẫu)', 'OPENING', 'Số dư kết chuyển đầu HK2', 1200, 1200]
    ]);
    ledSh.getRange(2, 2, 2, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss'); ledSh.getRange(2, 3, 2, 1).setNumberFormat('@');
  }
  var bSh = sbSS.getSheetByName('VocabBank');
  if (bSh.getLastRow() < 2) {
    bSh.getRange(2, 1, 4, 8).setValues([
      [1, 'vocab', 1, 'Nghệ nhân*', 'artisan', 'Người làm nghề thủ công', 'B2', ''],
      [1, 'wordform', 1, 'Lịch sử', 'adj: ~historic~* | adj: historical', 'Mang tính lịch sử | Thuộc lịch sử', 'C1', ''],
      [1, 'prep', 1, 'Famous*', 'for', 'Nổi tiếng về', 'B1', ''],
      [1, 'grammar', 1, 'She _____ to school every day.', 'goes', 'Hiện tại đơn', 'A2', '']
    ]);
  }
  CoreHub.invalidateFleetCache();
  ui.alert('KHỞI TẠO THÀNH CÔNG!\n- Master Brain (4 Tab): ' + mSS.getName() + '\n- Kho Sandbox (6 Tab): ' + sbSS.getName());
}
