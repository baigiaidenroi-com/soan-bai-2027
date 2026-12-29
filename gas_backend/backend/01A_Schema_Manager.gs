// Schema manager split from 01_Schema_And_Ledger.gs; column indexes unchanged (V9.0).
var SchemaManager = (function () {
  var MASTER_TABS = [
    { name: 'Fleet_Registry', bg: '#0f172a', headers: ['Grade_Code', 'Sheet_ID', 'Sheet_URL', 'Season_ID', 'Status', 'Archive_URL', 'Last_Housekeep', 'Dashboard_Cache_JSON', 'Meta_JSON'] },
    { name: 'Global_Rules', bg: '#1e3a8a', headers: ['Rule_ID', 'Group_ID', 'Ten_Thong_So', 'Loai', 'Gia_Tri', 'Don_Vi', 'Mac_Dinh'] },
    { name: 'Global_Content', bg: '#0284c7', headers: ['Content_ID', 'Type', 'Group_Or_Ep', 'Title_Or_Speaker', 'Body', 'Status'] },
    { name: 'Release_Log', bg: '#7c3aed', headers: ['Release_ID', 'Timestamp', 'Build_ID', 'Client_Version', 'Target', 'PreFlight_Score', 'Note'] }
  ];

  var GRADE_TABS = [
    { name: 'Students', bg: '#ea580c', headers: ['ID', 'Ho_Ten', 'PIN', 'Lop', 'Zalo_PH', 'Unit_Bat_Dau', 'Trang_Thai', 'Tong_Vang', 'Last_Attend_Date', 'Last_Tax_Date', 'Last_Revenge_Date', 'Farm_State_JSON', 'Inventory_JSON', 'Blackbook_JSON', 'MemoryBox_JSON', 'Penalty_Checked'] },
    { name: 'VocabBank', bg: '#0284c7', headers: ['Unit', 'Type', 'Part', 'VN_Prompt', 'EN_Answer', 'Meaning', 'CEFR_Level', 'IELTS_Examples'] },
    { name: 'Config_LichHoc', bg: '#0f172a', headers: ['Key', 'Value', '', 'Type', 'Unit', 'Part', 'Deadline_Display', 'Deadline_ISO'] },
    { name: 'Logs', bg: '#16a34a', headers: ['Timestamp', 'Tx_ID', 'Student_ID', 'Ho_Ten', 'Activity_Type', 'Subject', 'Unit_Part', 'Attempt', 'Score', 'Correct', 'Wrong', 'Total', 'Duration_Sec', 'Max_Combo', 'Security_Status', 'Errors_And_Fixed', 'An_Xa_Manual'] },
    { name: 'Ledger', bg: '#ca8a04', headers: ['Tx_ID', 'Timestamp', 'Student_ID', 'Ho_Ten', 'Category', 'Description', 'Delta_Gold', 'Balance_After'] },
    { name: 'Events', bg: '#7c3aed', headers: ['Event_ID', 'Timestamp', 'Event_Type', 'Sender_ID', 'Target_ID', 'Anon_Status', 'State', 'Expires_At', 'Payload_JSON'] }
  ];

  var CORE_DEFAULT_RULES = {
    EXCHANGE_GOLD_PER_1K_VND: 10000,
    BASE_GOLD_CORRECT: 700, DAILY_ATTENDANCE: 0, FLASHCARD_REWARD: 0,
    EARLY_BIRD_GOLD: 3000, EARLY_BIRD_HOURS: 24, EARLY_BIRD_MIN_SCORE: 8, PERFECT_L1_BONUS: 2000,
    MULTI_ATTEMPT_1: 1.0, MULTI_ATTEMPT_2: 0.3, MULTI_ATTEMPT_3: 0.1, MAX_DAILY_FARM: 600,
    COMBO_MOC_3: 50, COMBO_MOC_5: 100, COMBO_MOC_8: 100, COMBO_MOC_9: 200, COMBO_MOC_10: 600,
    PENALTY_SPAM_SPEED: 1.5, FC_MIN_SEC_PER_CARD: 2.5, FC_SPAM_PENALTY: -1000,
    PENALTY_LEAVE_TAB_1: 0.5, PENALTY_LEAVE_TAB_3: -300, NEWBIE_LOCK_ON: 1, NEWBIE_LOCK_DAYS: 3,
    CURFEW_HOUR: 22, LOCK_MARKET_ON_OVERDUE: 1,
    BLACKBOOK_REWARD_FIX: 300, BLACKBOOK_PENALTY_WRONG: -600,
    TAX_MIN_WORDS: 5, TAX_PER_WORD_DAY: 150, TAX_TIER2_WORDS: 10, TAX_TIER2_PER_WORD: 250, TAX_MAX_DAYS: 7, TAX_FLOOR_GOLD: 0,
    VAULT_FEE_ON: 1, VAULT_FEE_T1_MIN: 300000, VAULT_FEE_T1_PCT: 0.18, VAULT_FEE_T2_MIN: 800000, VAULT_FEE_T2_PCT: 0.45,
    HEAL_NO_LOSS_ON: 1, HEAL_NO_LOSS_BELOW: 0, AMNESTY_ON: 1, AMNESTY_TRIGGER_GOLD: -500,
    AMNESTY_BONUS_GOLD: 500, AMNESTY_COOLDOWN_DAYS: 30, PHAO_TRIGGER_GOLD: 300, REVENGE_DAILY_LIMIT: 1
  };

  function ensureTab_(ss, spec) {
    var sh = ss.getSheetByName(spec.name) || ss.insertSheet(spec.name);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, spec.headers.length).setValues([spec.headers])
        .setFontWeight('bold').setBackground(spec.bg).setFontColor('#ffffff').setHorizontalAlignment('center');
      sh.setFrozenRows(1);
    }
    return sh;
  }

  function removeDefaultBlankSheet_(ss) {
    if (ss.getSheets().length <= 1) return;
    ['Trang tính1', 'Sheet1'].forEach(function (n) {
      var sh = ss.getSheetByName(n);
      if (sh && sh.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(sh);
    });
  }

  function ensureMasterTabs(masterSS) {
    var ss = masterSS || CoreHub.getMasterSS();
    MASTER_TABS.forEach(function (spec) { ensureTab_(ss, spec); });
    removeDefaultBlankSheet_(ss);
    var flSh = ss.getSheetByName('Fleet_Registry');
    if (flSh.getLastRow() < 2) {
      var rows = S16_META.validGrades.map(function (g) {
        return [g, '', '', 'HK2_2026', 'LIVE', '', '', '{}', '{}'];
      });
      flSh.getRange(2, 1, rows.length, 9).setValues(rows);
      flSh.getRange(2, 1, rows.length, 1).setNumberFormat('@');
    }
    var rSh = ss.getSheetByName('Global_Rules');
    if (rSh.getLastRow() < 2) {
      if (typeof RulesS16 !== 'undefined' && RulesS16.seedDefaultRules) {
        RulesS16.seedDefaultRules(ss);
      } else {
        var rRows = Object.keys(CORE_DEFAULT_RULES).map(function (k) {
          return [k, 'CORE', k, 'num', CORE_DEFAULT_RULES[k], '', CORE_DEFAULT_RULES[k]];
        });
        rSh.getRange(2, 1, rRows.length, 7).setValues(rRows);
      }
    }
    var cSh = ss.getSheetByName('Global_Content');
    if (cSh.getLastRow() < 2) {
      cSh.getRange(2, 1, 2, 6).setValues([
        ['FAQ_01', 'FAQ', 'CẨM NANG CƠ BẢN', 'Vì sao Lần 1 cần Mã PIN Phụ Huynh?', 'Để Ba/Mẹ đồng hành giám sát 3-5 phút giúp kết quả học bạ trung thực 100%.', 'ON'],
        ['STORY_01', 'STORY', 'CHƯƠNG 1: LỆNH BÀI HK2', 'Thái Phó', 'Chào mừng các sĩ tử bước vào Học Kỳ 2 siêu mượt, không lỗi vặt!', 'ON']
      ]);
    }
    return ss;
  }

  function ensureGradeTabs(gradeSS, gradeCode, seasonId) {
    GRADE_TABS.forEach(function (spec) { ensureTab_(gradeSS, spec); });
    removeDefaultBlankSheet_(gradeSS);
    var cfgSh = gradeSS.getSheetByName('Config_LichHoc');
    if (cfgSh.getLastRow() < 2) {
      var todayStr = CoreHub.formatDateVN(CoreHub.nowVN(), false);
      var gStr = String(gradeCode || 'SANDBOX').trim().toUpperCase();
      var cfgRows = [
        ['GRADE_CODE', gStr],
        ['SEASON_ID', String(seasonId || 'HK2_2026')],
        ['SEMESTER_START_UNIT', 7],
        ['MAX_UNIT', 8],
        ['REPORT_TARGET_UNIT', 7],
        ['REPORT_START_DATE', todayStr],
        ['UNIT1_START', todayStr],
        ['PVP_ATTACK_ON', gStr === '6' ? 0 : 1],
        ['VOCAB_VERSION', 'V16_1'],
        ['BAO_BAI_TEXT', 'Lịch báo bài HK2 sẽ được Thái Phó cập nhật tại đây.'],
        ['NOTE_MANUAL', ''],
        ['REWARDED_UNITS', '']
      ];
      cfgSh.getRange(2, 1, cfgRows.length, 2).setValues(cfgRows);
      cfgSh.getRange(2, 1, cfgRows.length, 2).setNumberFormat('@');
    }
    try { if (typeof DemoSeedS16 !== 'undefined' && DemoSeedS16.installSheetGuides) DemoSeedS16.installSheetGuides(gradeSS); } catch (eG) {}
    return gradeSS;
  }

  function readGradeConfig(gradeSS) {
    var sh = gradeSS.getSheetByName('Config_LichHoc'), map = {};
    if (!sh || sh.getLastRow() < 2) return map;
    var vals = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
    for (var i = 0; i < vals.length; i++) {
      var k = String(vals[i][0] || '').trim();
      if (k) map[k] = (Object.prototype.toString.call(vals[i][1]) === '[object Date]') ? CoreHub.formatDateVN(vals[i][1], false) : vals[i][1];
    }
    return map;
  }

  function readDeadlines(gradeSS) {
    var sh = gradeSS.getSheetByName('Config_LichHoc'), list = [];
    if (!sh || sh.getLastRow() < 2) return list;
    var vals = sh.getRange(2, 4, sh.getLastRow() - 1, 5).getValues();
    for (var i = 0; i < vals.length; i++) {
      var tp = String(vals[i][0] || '').trim().toLowerCase();
      if (!tp) continue;
      list.push({
        type: tp, unit: String(vals[i][1] || '1').trim(), part: String(vals[i][2] === '' ? '0' : vals[i][2]).trim(),
        deadlineStr: String(vals[i][3] || '').trim(), deadlineIso: String(vals[i][4] || '').trim()
      });
    }
    return list;
  }

  function readGlobalRules(forceRefresh) {
    var cache = CacheService.getScriptCache();
    if (!forceRefresh) {
      var hit = cache.get('S16_GLOBAL_RULES_V1');
      if (hit) { try { return JSON.parse(hit); } catch (e) {} }
    }
    var out = Object.assign({}, CORE_DEFAULT_RULES);
    if (typeof RulesS16 !== 'undefined' && RulesS16.getDefaults) out = Object.assign(out, RulesS16.getDefaults());
    var sh = CoreHub.getMasterSS().getSheetByName('Global_Rules');
    if (sh && sh.getLastRow() > 1) {
      var vals = sh.getDataRange().getValues(), R = COL_MAP.RULES;
      for (var i = 1; i < vals.length; i++) {
        var k = String(vals[i][R.ID] || '').trim();
        var tp = String(vals[i][R.TYPE] || 'num').trim().toLowerCase();
        if (!k) continue;
        if (tp === 'str' || tp === 'text') {
          var sv = (Object.prototype.toString.call(vals[i][R.VALUE]) === '[object Date]')
            ? Utilities.formatDate(vals[i][R.VALUE], S16_META.tz, 'yyyy-MM-dd')
            : String(vals[i][R.VALUE] || '').trim();
          if (sv) out[k] = sv;
        } else {
          var v = parseFloat(vals[i][R.VALUE]);
          if (!isNaN(v)) out[k] = v;
        }
      }
    }
    try { cache.put('S16_GLOBAL_RULES_V1', JSON.stringify(out), 600); } catch (e) {}
    return out;
  }

  return {
    MASTER_TABS: MASTER_TABS, GRADE_TABS: GRADE_TABS, CORE_DEFAULT_RULES: CORE_DEFAULT_RULES,
    ensureMasterTabs: ensureMasterTabs, ensureGradeTabs: ensureGradeTabs,
    readGradeConfig: readGradeConfig, readDeadlines: readDeadlines, readGlobalRules: readGlobalRules
  };
})();
