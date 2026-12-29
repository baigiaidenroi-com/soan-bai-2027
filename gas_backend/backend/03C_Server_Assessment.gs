// Snapshot immutable questions and grade answers on the server (V9.0: +72h Unit L1 lock).
var S16Assessment = (function () {
  var acts = { flashcard: 'submitFlashcard', test: 'submitTest', revenge: 'submitRevenge', ghost: 'submitGhostCheck' };
  function key(raw) { return String(raw || '').split('::')[0].replace(/[\*~]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function parseEntry(raw) {
    var a = String(raw || '').split('::');
    return { vn: a[0] || '', en: a[1] || '', meaning: a[2] || '', type: a[3] || 'vocab' };
  }
  function entry(q, answers) { return key(q.vn) + '::' + q.en + '::' + (q.meaning || '') + '::' + q.type + '::' + (answers || []).join(' | ').replace(/::|;;/g, ' '); }
  function chooseQuestions(grade, sid, p, gSS) {
    var mode = String(p.assessmentMode || 'test'), list = [], unitPart = '', subject = String(p.subject || 'vocab').toLowerCase(), ghostIds = [];
    if (!acts[mode]) throw new Error('Lo\u1ea1i b\u00e0i kh\u00f4ng h\u1ee3p l\u1ec7.');
    if (mode === 'test' || mode === 'flashcard') {
      if (!/^(vocab|prep|wordform|grammar)$/.test(subject)) throw new Error('M\u00f4n h\u1ecdc kh\u00f4ng h\u1ee3p l\u1ec7.');
      var m = String(p.unitPart || '').match(/^Unit\s+([1-9][0-9]{0,2})(?:\s*-\s*P([1-9][0-9]?))?$/i);
      if (!m) throw new Error('B\u00e0i h\u1ecdc ph\u1ea3i theo m\u1eabu Unit 7 - P1.');
      var unit = Number(m[1]), part = Number(m[2] || 0), cfg = SchemaManager.readGradeConfig(gSS);
      if (unit > (Number(cfg.MAX_UNIT) || 12)) throw new Error('Unit v\u01b0\u1ee3t ph\u1ea1m vi c\u1ea5u h\u00ecnh.');
      list = ((s16ApiGetBank_(grade).bank || {})[subject + '_U' + unit] || []).slice();
      if (part > 0) {
        var explicit = list.filter(function (q) { return Number(q.part) === part; });
        if (explicit.length) list = explicit;
        else if (part === 1 || part === 2) { var half = Math.ceil(list.length / 2); list = part === 1 ? list.slice(0, half) : list.slice(half); }
        else list = [];
      }
      if (p.keepOrder && Array.isArray(p.spyOrderKeys) && p.spyOrderKeys.length) {
        var ordMap = {}; p.spyOrderKeys.forEach(function (k, idx) { ordMap[key(k)] = idx; });
        list.sort(function (a, b) { var ia = ordMap[key(a.vn)], ib = ordMap[key(b.vn)]; return (ia === undefined ? 9999 : ia) - (ib === undefined ? 9999 : ib); });
      }
      unitPart = 'Unit ' + unit + (part ? ' - P' + part : '');
    } else if (mode === 'revenge') {
      list = CoreHub.safeNormalizeBlackbook(S16Security.getStudent(grade, sid).data[COL_MAP.STUDENTS.BB_JSON]).errors.map(parseEntry);
      subject = 'revenge'; unitPart = 'S\u1ed5 \u0110en';
    } else {
      var ev = PvPS16.readEvents(gSS), now = Date.now();
      ev.forEach(function (e) {
        if (e.type === 'GHOST_QUEST' && e.target === sid && e.state === 'ACTIVE' && (!e.expMs || e.expMs > now)) {
          ghostIds.push(e.id); (e.payload.words || []).forEach(function (w) { list.push(parseEntry(w)); });
        }
      });
      var seen = {}; list = list.filter(function (q) { var k = key(q.vn); if (seen[k]) return false; seen[k] = true; return true; });
      subject = 'ghost'; unitPart = 'S\u1ed5 Tay Th\u00f9 V\u1eb7t';
    }
    list = list.filter(function (q) { return q.vn && q.en; });
    if (!list.length || list.length > 400) throw new Error('\u0110\u1ec1 c\u1ea7n t\u1eeb 1 \u0111\u1ebfn 400 c\u00e2u h\u1ee3p l\u1ec7.');
    list = list.map(function (q, i) { return Object.assign({}, q, { auditId: 'Q' + i }); });
    return { mode: mode, subject: subject, unitPart: unitPart, questions: list, ghostIds: ghostIds };
  }
  function begin(grade, p) {
    return CoreHub.withGradeLock(grade, function () {
      S16Security.requireStudent(grade, p);
      var current = CoreHub.getFleetMap(true)[grade];
      if (!current || (current.status === 'MAINTENANCE' && !S16Security.isAdmin(p.adminToken))) throw new Error('Hệ thống đang bảo trì.');
      var sid = p.studentId, gSS = CoreHub.getGradeSS(grade), now = Date.now();
      if (CoreHub.isPreviewLocked(grade, sid) && p.assessmentMode !== 'flashcard') throw new Error('Ch\u1ebf \u0111\u1ed9 Kh\u1edfi \u0110\u1ed9ng ch\u1ec9 m\u1edf Flashcard.');
      if (!/^[A-Za-z0-9_.:-]{8,160}$/.test(String(p.requestId || ''))) throw new Error('Thi\u1ebfu m\u00e3 y\u00eau c\u1ea7u m\u1edf b\u00e0i.');
      var id = 'AST_' + CoreHub.sha256Hex(sid + '|' + p.requestId), all = S16Operations.records(gSS, 'AUDIT_ASSESSMENT');
      var existing = all.find(function (x) { return x.id === id && x.sid === sid; });
      if (existing) {
        if (existing.state !== 'OPEN' || !existing.data || existing.data.expires <= now) throw new Error('L\u01b0\u1ee3t m\u1edf b\u00e0i \u0111\u00e3 h\u1ebft h\u1ea1n.');
        if (existing.data.requestHash !== CoreHub.sha256Hex(S16Operations.canonical(p))) throw new Error('Mã mở bài đã dùng cho nội dung khác.');
        if (existing.data.epoch !== CoreHub.getEpochBoot() || existing.data.season !== String(SchemaManager.readGradeConfig(gSS).SEASON_ID || 'HK2')) throw new Error('Bài thuộc phiên cũ.');
        return response(id, existing.data);
      }
      if (all.filter(function (x) { return x.sid === sid && x.data && x.data.started > now - 3600000; }).length >= 40) throw new Error('\u0110\u00e3 m\u1edf 40 b\u00e0i trong m\u1ed9t gi\u1edd. H\u00e3y ngh\u1ec9 tr\u01b0\u1edbc khi ti\u1ebfp t\u1ee5c.');
      var data = chooseQuestions(grade, sid, p, gSS);
      var cfg = SchemaManager.readGradeConfig(gSS), rules = SchemaManager.readGlobalRules(false);
      var um = data.unitPart.match(/^Unit\s+(\d+)/), start = Number(cfg.SEMESTER_START_UNIT) || 7;
      var reviewOnly = um && Number(um[1]) < start;
      var logs = gSS.getSheetByName('Logs').getDataRange().getValues(), L = COL_MAP.LOGS;
      var hadL1 = logs.slice(1).some(function (r) { return String(r[L.SID]).trim().toUpperCase() === sid && r[L.ACT_TYPE] === 'TEST_L1' && r[L.SUBJECT] === data.subject && r[L.UNIT_PART] === data.unitPart; });
      data.isOfficial = data.mode === 'test' && !reviewOnly && !hadL1;
      if (data.isOfficial) {
        if (typeof GuardVaultS16 !== 'undefined') {
          var lck = GuardVaultS16.checkUnitL1Lock(gSS, grade, sid, data.unitPart, rules);
          if (lck && lck.locked) throw new Error('⏳ Unit ' + lck.unit + ' mới mở chưa đủ 72 giờ (còn ' + lck.remainHrs + 'h, mở thi lúc ' + lck.unlockAtStr + ')! Hãy ôn chắc từ vựng ở Tàng Kinh Các (Flashcard) trước nhé.');
        }
        S16Security.requireParent(grade, p);
      }
      data.requestHash = CoreHub.sha256Hex(S16Operations.canonical(p));
      data.sid = sid; data.grade = grade; data.started = now; data.expires = now + 7200000;
      data.season = String(cfg.SEASON_ID || 'HK2'); data.epoch = CoreHub.getEpochBoot();
      data.options = {};
      ['useTrangNguyen','useSuperComboTen','usePhao','useKimChung','useSuperComboRev','equipComboRev','hasComboSave'].forEach(function (k) { data.options[k] = p[k] === true; });
      all.filter(function (x) { return x.sid === sid && x.state === 'OPEN'; }).forEach(function (x) { S16Operations.save(gSS, x.row, 'ABANDONED', x.data || {}); });
      S16Operations.add(gSS, 'AUDIT_ASSESSMENT', id, sid, 'OPEN', data);
      return response(id, data);
    });
  }
  function response(id, data) {
    return { status: 'ok', assessmentId: id, questions: data.questions, subject: data.subject, unitPart: data.unitPart, isOfficial: data.isOfficial, expiresAt: data.expires };
  }
  function validateSubmission(grade, p) {
    var gSS = CoreHub.getGradeSS(grade), sid = p.studentId;
    var a = S16Operations.records(gSS, 'AUDIT_ASSESSMENT').find(function (x) { return x.id === p.assessmentId && x.sid === sid; });
    if (!a || a.state !== 'OPEN' || !a.data) throw new Error('B\u00e0i ch\u01b0a \u0111\u01b0\u1ee3c m\u00e1y ch\u1ee7 c\u1ea5p ho\u1eb7c \u0111\u00e3 n\u1ed9p.');
    var d = a.data, now = Date.now();
    if (now >= d.expires || d.grade !== grade || d.epoch !== CoreHub.getEpochBoot() || d.season !== String(SchemaManager.readGradeConfig(gSS).SEASON_ID || 'HK2')) throw new Error('B\u00e0i h\u1ebft h\u1ea1n ho\u1eb7c h\u1ecdc k\u1ef3 \u0111\u00e3 thay \u0111\u1ed5i.');
    if (acts[d.mode] !== p.action) throw new Error('Lo\u1ea1i n\u1ed9p b\u00e0i kh\u00f4ng kh\u1edbp \u0111\u1ec1.');
    var n = Object.assign({}, p, d.options, { subject: d.subject, unitPart: d.unitPart, isOfficial: d.isOfficial, totalCount: d.questions.length, durationSec: Math.max(1, Math.floor((now - d.started) / 1000)), ghostIds: d.ghostIds });
    n._auditRow = a.row; n._auditData = d;
    var inv = CoreHub.safeJsonParse(CoreHub.safeReadVault(S16Security.getStudent(grade, sid).data[COL_MAP.STUDENTS.INV_JSON]), {});
    if (d.mode === 'flashcard') {
      var ids = Array.isArray(p.flippedIds) ? p.flippedIds : [], seen = {};
      ids.forEach(function (id) { if (!d.questions.some(function (q) { return q.auditId === id; })) throw new Error('Th\u1ebb kh\u00f4ng thu\u1ed9c b\u00e0i.'); seen[id] = true; });
      n.flippedCount = Object.keys(seen).length;
      if (!p.exitType && n.flippedCount !== d.questions.length) throw new Error('Ch\u01b0a l\u1eadt \u0111\u1ee7 th\u1ebb c\u1ee7a b\u00e0i.');
      return n;
    }
    var answers = Array.isArray(p.answers) ? p.answers : [];
    if (answers.length > d.questions.length) throw new Error('S\u1ed1 c\u00e2u tr\u1ea3 l\u1eddi v\u01b0\u1ee3t s\u1ed1 c\u00e2u trong \u0111\u1ec1.');
    var byId = {}, fixed = [], wrong = [], errs = [], correct = 0, combo = 0, max = 0;
    answers.forEach(function (r, i) {
      if (!r || r.questionId !== d.questions[i].auditId || byId[r.questionId]) throw new Error('Th\u1ee9 t\u1ef1 c\u00e2u tr\u1ea3 l\u1eddi kh\u00f4ng kh\u1edbp \u0111\u1ec1.');
      if (!Array.isArray(r.answers) || r.answers.length > 30 || r.answers.some(function (s) { return typeof s !== 'string' || s.length > 500; })) throw new Error('C\u00e2u tr\u1ea3 l\u1eddi kh\u00f4ng h\u1ee3p l\u1ec7.');
      byId[r.questionId] = r;
    });
    var saves = (n.useSuperComboTen && Number(inv.COMBO_TEN) > 0 ? 2 : (d.options.hasComboSave && Number(inv.SP_HOA2) > 0 ? 1 : 0)) + Math.min(3, Math.max(0, Number(d.options.upsaleComboSaves) || 0)), usedSave = false;
    d.questions.forEach(function (q) {
      var r = byId[q.auditId], pieces = (q.type === 'wordform' || q.en.indexOf('|') >= 0) ? q.en.split('|') : [q.en];
      var ok = !!r && r.timeout !== true && r.answers.length === pieces.length && pieces.every(function (piece, i) {
        var expected = (q.type === 'wordform' || pieces.length > 1) && piece.indexOf(':') >= 0 ? piece.slice(piece.indexOf(':') + 1) : piece;
        return StudyS16.matchSmartAnswer(r.answers[i], expected);
      });
      if (ok) { correct++; combo++; max = Math.max(max, combo); fixed.push(key(q.vn)); }
      else { if (combo > 0 && saves > 0) { saves--; usedSave = true; } else combo = 0; wrong.push(key(q.vn)); errs.push(entry(q, r ? r.answers : [])); }
    });
    n.correctCount = correct; n.maxCombo = max; n.fixedKeys = fixed; n.passedKeys = fixed; n.wrongKeys = wrong; n.errorEntries = errs; n.failedEntries = errs;
    n.usedComboSave = usedSave && !n.useSuperComboTen; n.hasComboSave = n.usedComboSave;
    n.tabWarnings = Math.min(3, Math.max(0, Number(p.tabWarnings) || 0));
    n.surrender = p.surrender === true; n.kicked2Dev = p.kicked2Dev === true;
    n.timeBoostUsed = Math.min(2, Math.max(0, Math.floor(Number(p.timeBoostUsed) || 0)));
    n.loupeUsed = Math.min(5, Math.max(0, Math.floor(Number(p.loupeUsed) || 0)));
    if (d.mode === 'ghost' && (n.surrender || n.tabWarnings >= 3 || n.kicked2Dev)) { n.passedKeys = []; n.failedEntries = d.questions.map(function (q) { return entry(q, []); }); }
    return n;
  }
  function execute(grade, normalized, fn) {
    var gSS = CoreHub.getGradeSS(grade), row = normalized._auditRow, data = normalized._auditData;
    data.submissionTx = normalized.txId || normalized.requestId;
    S16Operations.save(gSS, row, 'SUBMITTING', data);
    var result = fn(normalized);
    if (result && result.status === 'ok') {
      result.assessment = { total: normalized.totalCount, correct: normalized.correctCount || 0, maxCombo: normalized.maxCombo || 0, durationSec: normalized.durationSec, subject: normalized.subject, unitPart: normalized.unitPart };
      data.finished = Date.now(); S16Operations.save(gSS, row, 'DONE', data);
    } else if (result && !result.serverFailure) S16Operations.save(gSS, row, 'REJECTED', data);
    return result;
  }
  function recordUpsale(grade, sid, assessmentId, upsaleId) {
    var gSS = CoreHub.getGradeSS(grade), all = S16Operations.records(gSS, 'AUDIT_ASSESSMENT');
    var a = all.find(function (x) { return x.sid === sid && x.state === 'OPEN' && (!assessmentId || x.id === assessmentId); });
    if (!a || !a.data) return false;
    a.data.options = a.data.options || {};
    if (upsaleId === 'UPSALE_COMBO') a.data.options.upsaleComboSaves = (Number(a.data.options.upsaleComboSaves) || 0) + 1;
    if (upsaleId === 'UPSALE_SHIELD') a.data.options.useKimChung = true;
    S16Operations.save(gSS, a.row, 'OPEN', a.data);
    return true;
  }
  return { begin: begin, validateSubmission: validateSubmission, execute: execute, chooseQuestions: chooseQuestions, recordUpsale: recordUpsale };
})();
