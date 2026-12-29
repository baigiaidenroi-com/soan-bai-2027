// The sole externally callable authorization and validation boundary (V9.0 + livePulse fast-path).
var S16Gateway = (function () {
  var publicReads = ['ping', 'init', 'getRules', 'getGlobalContent'];
  var adminModes = ['adminAction', 'simAction', 'deployAction', 'penaltyAction', 'vaultAction', 'runPhase1SmokeTest'];
  var journalModes = ['studyAction', 'pvpAction', 'communityAction', 'chestAction', 'economyAction', 'bossTetAction', 'saveMemoryBox', 'studentPenaltyAction', 'ts10Action'];
  function validate(value, depth) {
    if (depth > 12) throw new Error('D\u1eef li\u1ec7u l\u1ed3ng qu\u00e1 s\u00e2u.');
    if (typeof value === 'number' && !isFinite(value)) throw new Error('S\u1ed1 kh\u00f4ng h\u1ee3p l\u1ec7.');
    if (typeof value === 'string' && value.length > 1500000) throw new Error('Chu\u1ed7i d\u1eef li\u1ec7u qu\u00e1 d\u00e0i.');
    if (Array.isArray(value) && value.length > 2000) throw new Error('Danh s\u00e1ch qu\u00e1 l\u1edbn.');
    if (value && typeof value === 'object') Object.keys(value).forEach(function (k) {
      if (/^(__proto__|constructor|prototype)$/.test(k)) throw new Error('Kh\u00f3a d\u1eef li\u1ec7u kh\u00f4ng h\u1ee3p l\u1ec7.');
      validate(value[k], depth + 1);
    });
  }
  function checkImages(p) {
    if (!p.images) return;
    if (!Array.isArray(p.images) || p.images.length < 1 || p.images.length > 6) throw new Error('Ch\u1ec9 nh\u1eadn t\u1eeb 1 \u0111\u1ebfn 6 \u1ea3nh.');
    p.images.forEach(function (im) {
      if (!im || !/^image\/(jpeg|png|webp)$/.test(im.mimeType || '')) throw new Error('Ch\u1ec9 nh\u1eadn \u1ea3nh JPEG, PNG ho\u1eb7c WebP.');
      var b64 = String(im.data || '').replace(/^data:[^;]+;base64,/, '');
      if (!b64 || b64.length > 1400000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b64)) throw new Error('\u1ea2nh kh\u00f4ng h\u1ee3p l\u1ec7 ho\u1eb7c qu\u00e1 l\u1edbn.');
    });
  }
  function dispatchCore(method, p) {
    try {
      if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('Y\u00eau c\u1ea7u ph\u1ea3i l\u00e0 m\u1ed9t \u0111\u1ed1i t\u01b0\u1ee3ng JSON.');
      validate(p, 0);
      if (JSON.stringify(p).length > 9000000) throw new Error('Y\u00eau c\u1ea7u qu\u00e1 l\u1edbn.');
      var mode = String(p.mode || (method === 'GET' ? 'ping' : p.action) || '');
      var grade = String(p.grade || 'SANDBOX').trim().toUpperCase();
      if (S16_META.validGrades.indexOf(grade) < 0) throw new Error('M\u00e3 kh\u1ed1i kh\u00f4ng h\u1ee3p l\u1ec7.');
      p.grade = grade; p.studentId = String(p.studentId || '').trim().toUpperCase();
      var isRead = method === 'GET' || p._request === 'GET';
      if (method === 'GET' && publicReads.indexOf(mode) < 0) return { status: 'error', authRequired: true, message: 'API ri\u00eang t\u01b0 ch\u1ec9 nh\u1eadn POST c\u00f3 x\u00e1c th\u1ef1c.' };
      if (method === 'GET' && (p.adminToken || p.studentToken || p.parentToken || p.password || p.pin || p.loginCode)) throw new Error('Credentials require POST.');
      if (mode === 'ping') return { status: 'ok', buildId: S16_META.buildId, clientVersion: S16_META.clientVersion, epochBoot: CoreHub.getEpochBoot(), serverTime: CoreHub.formatDateVN(new Date(), true) };
      if (mode === 'verifyAdminLogin') return s16RoutePost_(p);
      if (mode === 'logoutSession') { S16Security.revoke(p.studentToken); S16Security.revoke(p.adminToken); S16Security.revoke(p.parentToken); return { status: 'ok' }; }
      S16Security.assertGrade(grade);
      var admin = S16Security.isAdmin(p.adminToken);
      // FAST PATH livePulse (120-250ms, 0 ScriptLock, 0 mo Sheet khi hit CacheService!)
      if (mode === 'livePulse') {
        if (!admin) {
          var lpSes = S16Security.session(p.studentToken);
          if (!lpSes || lpSes.role !== 'student' || lpSes.grade !== grade || lpSes.sid !== p.studentId) {
            return { status: 'error', authRequired: true, message: 'Phiên đăng nhập hết hạn.' };
          }
        }
        var lpFleet = CoreHub.getFleetMap(false)[grade];
        if (!lpFleet) return { status: 'error', message: 'Chưa khai báo khối.' };
        if (lpFleet.status === 'MAINTENANCE' && !admin) return { status: 'maintenance', message: 'Hệ thống đang bảo trì.' };
        return s16ApiLivePulse_(grade, lpFleet, p);
      }
      if (adminModes.indexOf(mode) >= 0 || ((mode === 'betaAction' || mode === 'telemetryAction') && !/^(submitBugReport|ingestBatch)$/.test(String(p.cmd || p.action)))) {
        if (!admin) return { status: 'error', authRequired: true, message: 'C\u1ea7n \u0111\u0103ng nh\u1eadp qu\u1ea3n tr\u1ecb.' };
      } else if (publicReads.indexOf(mode) < 0 && mode !== 'loginSync' && mode !== 'loginFast') S16Security.requireStudent(grade, p);
      var fleet = CoreHub.getFleetMap(false)[grade];
      if (!fleet) throw new Error('Ch\u01b0a khai b\u00e1o kh\u1ed1i trong Fleet_Registry.');
      if (fleet.status === 'MAINTENANCE' && !admin) return { status: 'maintenance', message: 'H\u1ec7 th\u1ed1ng \u0111ang b\u1ea3o tr\u00ec.' };
      if (isRead && publicReads.indexOf(mode) >= 0) {
        var pub = s16RouteGet_(mode, p);
        if (mode === 'init' && !admin) { pub = Object.assign({}, pub, { students: [], adminAuthRequired: true }); }
        return pub;
      }
      if (mode === 'loginSync' || mode === 'loginFast') {
        var identity = S16Security.login(grade, p);
        var result = CoreHub.withGradeLock(grade, function () {
          var current = CoreHub.getFleetMap(true)[grade];
          if (!current || (current.status === 'MAINTENANCE' && !S16Security.isAdmin(p.adminToken))) throw new Error('Hệ thống đang bảo trì.');
          return s16RouteGet_(mode, p);
        });
        if (result && result.status === 'ok') { var target = result.sync || result; target.studentToken = identity.token; }
        else S16Security.revoke(identity.token);
        return result;
      }
      if (mode === 'verifyParentPin') return S16Security.parentPin(grade, p);
      if (mode === 'beginAssessment') return S16Assessment.begin(grade, p);
      if (['simAction'].indexOf(mode) >= 0 && grade !== 'SANDBOX') throw new Error('M\u00f4 ph\u1ecfng ch\u1ec9 \u0111\u01b0\u1ee3c ch\u1ea1y tr\u00ean SANDBOX.');
      var cmd = String(p.cmd || p.action || '');
      var readCommands = {
        adminAction: ['getCockpit','getRadar','getStudentDossier','exportZalo','exportWordOutline','getDynamicRules','getAdminPerks','lookupStudentAllGrades','getPinMessage','auditProperties','auditLedger','getSheetLinks'],
        deployAction: ['getOldLinks','dryRunAuditGrade','getSandboxPersonas'],
        penaltyAction: ['getMatrix','exportUnitSheet','getSubmissions','testGeminiKey'],
        vaultAction: ['getVault','testGitHubToken'],
        simAction: ['checkSimsExist','getSimSnapshot'],
        communityAction: ['getRainQuestion'],
        betaAction: ['listBugReports','listCheckpoints','getBetaCoverage'],
        telemetryAction: ['getLatestDigest','getDigestText'],
        studentPenaltyAction: ['getTasks'], bossTetAction: ['getTreasuryLogs','getTreasury'], ts10Action: ['getState','getAdminRadar']
      };
      var reading = ['getLogsPage','getBank','getPvpState','heartbeat','livePulse'].indexOf(mode) >= 0 || !!(readCommands[mode] && readCommands[mode].indexOf(cmd) >= 0);
      var exclusive = /^(restoreCheckpoint|hk2CleanSlate|migrateGradeAutoAZ|mirrorRealToSandbox|organizeWorkspace|organizeSingleGrade|seedTestPair|seedDemoPenalty|clearDemoPenalty|beautifyVocabBank|importOldL1Errors)$/.test(cmd);
      var effGrade = (exclusive && p.targetGrade && S16_META.validGrades.indexOf(String(p.targetGrade).trim().toUpperCase()) >= 0) ? String(p.targetGrade).trim().toUpperCase() : grade;
      if (exclusive && effGrade !== grade) S16Security.assertGrade(effGrade);
      var effFleet = CoreHub.getFleetMap(false)[effGrade];
      if (exclusive && (!effFleet || effFleet.status !== 'MAINTENANCE')) throw new Error('C\u1ea7n MAINTENANCE tr\u00ean kh\u1ed1i ' + effGrade + ' v\u00e0 b\u1ea3n sao l\u01b0u tr\u01b0\u1edbc khi thay d\u1eef li\u1ec7u h\u00e0ng lo\u1ea1t.');
      if (!reading && fleet.status === 'EXAM_LOCK' && /^(pvpAction|communityAction|chestAction|economyAction|bossTetAction)$/.test(mode)) throw new Error('Tu\u1ea7n thi \u0111ang kh\u00f3a giao d\u1ecbch tr\u00f2 ch\u01a1i.');
      if (mode === 'deployAction' && /^(promoteLive|rollbackLive|pushSandbox)$/.test(cmd)) throw new Error('Ch\u1eb7n ph\u00e1t h\u00e0nh t\u1eeb n\u00fat c\u0169. D\u00f9ng quy tr\u00ecnh GitHub/Vercel sau nghi\u1ec7m thu.');
      if ((mode === 'deployAction' || mode === 'adminAction') && /^(dedupeDrive|dedupeDriveFolders|purgeOldLiveDuplicates)$/.test(cmd)) throw new Error('Ch\u1eb7n x\u00f3a Drive t\u1ef1 \u0111\u1ed9ng. C\u1ea7n \u0111\u1ed1i chi\u1ebfu b\u1ea3n sao l\u01b0u tr\u01b0\u1edbc.');
      if (mode === 'vaultAction' && cmd === 'revealSecret') throw new Error('Kh\u00f3a xu\u1ea5t kh\u00f3a g\u1ed1c qua Web App khi T11 kh\u00f4ng m\u1eadt kh\u1ea9u. Xem tr\u1ef1c ti\u1ebfp trong GAS Script Properties.');
      if (mode === 'saveMemoryBox') {
        if (!p.memoryBox || typeof p.memoryBox !== 'object' || Array.isArray(p.memoryBox)) throw new Error('H\u1ed9p K\u00fd \u1ee8c ph\u1ea3i l\u00e0 d\u1eef li\u1ec7u, kh\u00f4ng nh\u1eadn tham chi\u1ebfu Drive.');
        ['vocab','prep','wordform'].forEach(function (kind) {
          var items = p.memoryBox[kind] || [];
          if (!Array.isArray(items) || items.length > 500) throw new Error('M\u1ed7i ng\u0103n K\u00fd \u1ee8c t\u1ed1i \u0111a 500 th\u1ebb.');
          items.forEach(function (q) { if (!q || typeof q !== 'object' || typeof q.vn !== 'string' || typeof q.en !== 'string' || q.vn.length > 1500 || q.en.length > 1500) throw new Error('Th\u1ebb K\u00fd \u1ee8c kh\u00f4ng h\u1ee3p l\u1ec7.'); });
        });
      }
      if (p.imageBase64 && (String(p.imageBase64).length > 1400000 || !/^image\/(jpeg|png|webp)$/.test(String(p.mimeType || '')))) throw new Error('\u1ea2nh b\u00e1o l\u1ed7i kh\u00f4ng h\u1ee3p l\u1ec7.');
      checkImages(p);
      ['qty', 'bidAmount', 'count', 'boostTier'].forEach(function (k) {
        if (p[k] !== undefined && (!/^[0-9]+$/.test(String(p[k])) || Number(p[k]) < 1 || Number(p[k]) > 1000000000)) throw new Error('Gi\u00e1 tr\u1ecb ' + k + ' kh\u00f4ng h\u1ee3p l\u1ec7.');
      });
      if (p.amount !== undefined) {
        var allowSignedAmt = (mode === 'adminAction' && cmd === 'adminGold');
        var rawAmt = String(p.amount).trim(), numAmt = Number(rawAmt);
        var okAmt = allowSignedAmt ? (/^-?[0-9]+$/.test(rawAmt) && Math.abs(numAmt) <= 1000000000) : (/^[0-9]+$/.test(rawAmt) && numAmt >= 1 && numAmt <= 1000000000);
        if (!okAmt) throw new Error('Gi\u00e1 tr\u1ecb amount kh\u00f4ng h\u1ee3p l\u1ec7.');
      }
      function checkCurrent() {
        var fMap = CoreHub.getFleetMap(true), current = fMap[grade], curEff = fMap[effGrade];
        if (!current || (!admin && current.status === 'MAINTENANCE')) throw new Error('H\u1ec7 th\u1ed1ng \u0111ang b\u1ea3o tr\u00ec.');
        if (exclusive && (!curEff || curEff.status !== 'MAINTENANCE')) throw new Error('C\u1ea7n MAINTENANCE tr\u00ean kh\u1ed1i ' + effGrade + ' cho thao t\u00e1c h\u00e0ng lo\u1ea1t.');
        if (!reading && current.status === 'EXAM_LOCK' && /^(pvpAction|communityAction|chestAction|economyAction|bossTetAction)$/.test(mode)) throw new Error('Tuần thi đang khóa giao dịch.');
        if (!admin && publicReads.indexOf(mode) < 0) S16Security.requireStudent(grade, p);
        if (adminModes.indexOf(mode) >= 0 && !S16Security.isAdmin(p.adminToken)) throw new Error('Phi\u00ean qu\u1ea3n tr\u1ecb h\u1ebft h\u1ea1n.');
      }
      function invoke() {
        checkCurrent();
        return (reading && !/^(deployAction|simAction|communityAction)$/.test(mode)) || mode === 'runPhase1SmokeTest' ? s16RouteGet_(mode, p) : s16RoutePost_(p);
      }
      if (!reading && (journalModes.indexOf(mode) >= 0 || (adminModes.indexOf(mode) >= 0 && !exclusive && mode !== 'vaultAction') || (mode === 'betaAction' && /^(submitBugReport|reviewBugReport|toggleBetaItem)$/.test(cmd)))) {
        if (mode === 'studyAction' && /^submit(Flashcard|Test|Revenge|GhostCheck)$/.test(cmd)) {
          var normalized;
          return S16Operations.run(grade, p, function () {
            return S16Assessment.execute(grade, normalized, function (n) { return s16RoutePost_(n); });
          }, function () { normalized = S16Assessment.validateSubmission(grade, p); }, checkCurrent);
        }
        return S16Operations.run(grade, p, invoke, null, checkCurrent);
      }
      return CoreHub.withGradeLock(grade, invoke);
    } catch (err) { return { status: 'error', message: CoreHub.scrubSecrets(String(err && err.message || err)) }; }
  }
  function dispatch(method, p) {
    var res = dispatchCore(method, p);
    return Object.assign({}, res || { status: 'error' }, { auditProtocol: 2, clientVersion: S16_META.clientVersion, buildId: S16_META.buildId });
  }
  return { dispatch: dispatch, validate: validate };
})();
