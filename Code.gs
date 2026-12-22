// =========================================================================================
// ELT MASTER STUDIO V3.0 FINAL — Code.gs (TRỌN BỘ 4 GIAI ĐOẠN HOÀN CHỈNH)
// - GĐ1: 3-Tier Storage (Cache / Properties<1KB / Drive+Sheets) + Auto-Discovery AI Router
// - GĐ2: Nạp 7 Nguồn + Hybrid OCR + Checkpoint từng chunk PDF + Auto-Load Cumulative Memory
// - GĐ3: Lease-Lock 3 phút đa nhiệm nhiều Acc NLM + Cách ly tuyệt đối 3 nguồn X + Lưu ngăn 1A
// - GĐ4: Tải 3 list 1A kèm MUST/DONE đúng Job + Khóa cứng ngăn 1B + Cộng dồn DONE_VOCAB Sheets
// =========================================================================================

var ELT_V2 = {
  VERSION: "7.6.1",
  DEFAULT_ROOT_FOLDER_ID: "1JHWYshXAjkqq0hgBKc8-N-WnfLd5v1C0",
  ROOT_FOLDER_NAME: "SOAN_BAI_2027_ROOT",
  WORKBOOK_NAME: "ELT_Master_Database_V2",
  INDEX_FILE_NAME: "jobs_index.json",
  LEASE_MS: 3 * 60 * 1000, // 3 phút tự nhả khóa nếu tab NLM tắt/cúp điện

  PROP_ROOT_ID: "ELT_V2_ROOT_ID",
  PROP_SHEET_ID: "ELT_V2_SHEET_ID",
  PROP_INDEX_FILE_ID: "ELT_V2_INDEX_FILE_ID",
  PROP_NLM_ACCS: "ELT_V2_NLM_ACCS_JSON",

  CACHE_HB_MAP: "ELT_V2_NLM_HB_MAP",
  CACHE_PING_TOKEN: "ELT_V2_NLM_PING_TOKEN",
  CACHE_WAKEUP_TS: "ELT_V2_WAKEUP_TS",
  CACHE_INDEX_JSON: "ELT_V2_JOBS_INDEX_CACHE",
  CACHE_MODELS_DISCOVERED: "ELT_V2_MODELS_DISCOVERED",

  GRADES: {
    "L6": { folderName: "KHOI_6", targetCeiling: "MAX ADVANCED LỚP 7", label: "Lớp 6 (Mục tiêu: Max Advanced Lớp 7)" },
    "L7": { folderName: "KHOI_7", targetCeiling: "MAX ADVANCED LỚP 8", label: "Lớp 7 (Mục tiêu: Max Advanced Lớp 8)" },
    "L8": { folderName: "KHOI_8", targetCeiling: "MAX ADVANCED LỚP 9", label: "Lớp 8 (Mục tiêu: Max Advanced Lớp 9)" },
    "L9": { folderName: "KHOI_9", targetCeiling: "MAX ADVANCED LỚP 10 & HSG", label: "Lớp 9 (Mục tiêu: Max Advanced Lớp 10/HSG)" }
  }
};

function setupEltMasterV2() {
  var sys = ensureSystemInfrastructure_("");
  // Ép Apps Script xin đủ quyền UrlFetchApp + DocumentApp ngay lần chạy đầu
  var pingNet = UrlFetchApp.fetch("https://generativelanguage.googleapis.com/", { muteHttpExceptions: true });
  var tmpDoc = DocumentApp.create("TMP_AUTH_CHECK_ELT");
  DriveApp.getFileById(tmpDoc.getId()).setTrashed(true);
  Logger.log("✅ KHỞI TẠO & CẤP ĐỦ 100% QUYỀN ELT MASTER STUDIO V" + ELT_V2.VERSION + "!");
  Logger.log("🌐 UrlFetchApp HTTP: " + pingNet.getResponseCode());
  Logger.log("🔍 Drive API OCR sẵn sàng: " + (typeof Drive !== "undefined" && Boolean(Drive.Files)));
  Logger.log("📁 Drive Root: " + sys.rootFolderUrl);
  Logger.log("📊 Monitor Sheet: " + sys.sheetUrl);
}

// =========================================================================================
// 1. CỔNG WEB APP & ROUTER
// =========================================================================================

function doGet(e) {
  if (e && e.parameter && e.parameter.action === "ping") {
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      version: ELT_V2.VERSION,
      serverNowMs: Date.now()
    })).setMimeType(ContentService.MimeType.JSON);
  }
  var html;
  try { html = HtmlService.createHtmlOutputFromFile("Index"); }
  catch (err) { html = HtmlService.createHtmlOutputFromFile("index"); }
  return html
    .setTitle("ELT Studio 2027 V4.0 — Soạn Bài Mới & Ôn Tập (Zero-NLM)")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var payload = JSON.parse(raw);
    return ContentService.createTextOutput(JSON.stringify(handleClientRequest(payload)))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "doPost error: " + err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function handleClientRequest(payload) {
  payload = payload || {};
  var action = String(payload.action || "").trim();

  try {
    switch (action) {
      // Giai đoạn 1: Health Check & AI Router & Cloud-Relay
      case "healthCheck":          return handleHealthCheck_(payload);
      case "testApiKeys":          return handleTestApiKeys_(payload);
      case "probeKeyModelMatrix":  return handleProbeKeyModelMatrix_(payload);
      case "diagnoseSingleKeyRaw": return handleDiagnoseSingleKeyRaw_(payload);
      case "saveNlmAccounts":      return handleSaveNlmAccounts_(payload);
      case "setNlmGradeBinding":   return handleSetNlmGradeBinding_(payload);
      case "issueNlmPing":         return handleIssueNlmPing_();
      case "workerHeartbeat":      return handleWorkerHeartbeat_(payload);
      case "getDashboardSnapshot": return handleGetDashboardSnapshot_(payload);

      // Giai đoạn 2: Ingestion & Hybrid OCR & Cumulative Memory
      case "getCumulativeMemory":  return handleGetCumulativeMemory_(payload);
      case "initJobAndAux":        return handleInitJobAndAux_(payload);
      case "uploadPdfChunk":        return handleUploadPdfChunk_(payload);
      case "ocrEmbeddedImageBatch": return handleOcrEmbeddedImageBatch_(payload);
      case "finalizeUnitOcrFile":     return handleFinalizeUnitOcrFile_(payload);
      case "getOcrManifest":          return handleGetOcrManifest_(payload);
      case "ocrVisionPageMicroBatch": return handleOcrVisionPageMicroBatch_(payload);
      case "saveOcrBatchCheckpoint":  return handleSaveOcrBatchCheckpoint_(payload);
      case "saveAuxBatchCheckpoint":  return handleSaveAuxBatchCheckpoint_(payload);
      case "getFullOcrCorpusForStage3": return handleGetFullOcrCorpusForStage3_(payload);
      case "saveStage3DirectCandidates": return handleSaveStage3DirectCandidates_(payload);
      case "loadOcrReviewJob":        return handleLoadOcrReviewJob_(payload);
      case "updateOcrPageCheckpoint": return handleUpdateOcrPageCheckpoint_(payload);
      case "controlJob":            return handleControlJob_(payload);

      // Giai đoạn 3: Multi-Acc NotebookLM Lease-Lock & Candidate 1A
      case "claimNextJob":         return handleClaimNextJob_(payload);
      case "saveCandidatePart":    return handleSaveCandidatePart_(payload);
      case "reportWorkerProgress":   return handleReportWorkerProgress_(payload);
      case "checkCandidateStepDone": return handleCheckCandidateStepDone_(payload);

      // Giai đoạn 4: Curation Station & Lock 1B + Cumulative Memory Sync
      case "loadJobCandidates":        return handleLoadJobCandidates_(payload);
      case "saveFixedCurationLists":   return handleSaveFixedCurationLists_(payload);
      case "lockApprovedLists":        return handleLockApprovedLists_(payload);
      case "autoFillMissingMust":      return handleAutoFillMissingMust_(payload);
      case "upgradeVocabCollocations": return handleUpgradeVocabCollocations_(payload);
      case "fixSingleCurationBox":     return handleFixSingleCurationBox_(payload);
      case "generateTraBaiTsv":        return handleGenerateTraBaiTsv_(payload);

      // Giai đoạn 5: Auto 8 Parts (AI Router + X-Gatekeeper) & Export Word .docx
      case "loadStage5JobState":        return handleLoadStage5JobState_(payload);
      case "runStage5SinglePart":       return handleRunStage5SinglePart_(payload);
      case "rerunStage5ImagePromptOnly":return handleRerunStage5ImagePromptOnly_(payload);
      case "saveStage5ManualPart":      return handleSaveStage5ManualPart_(payload);
      case "exportStage5WordDocx":      return handleExportStage5WordDocx_(payload);
      case "extractCandidatesDirectAi": return handleExtractCandidatesDirectAi_(payload);
      case "runReviewModuleAi":         return handleRunReviewModuleAi_(payload);
      case "exportReviewWordDocx":      return handleExportReviewWordDocx_(payload);
      case "loadReviewState":           return handleLoadReviewState_(payload);
      case "resetAllTestData":          return handleResetAllTestData_(payload);
      case "resumeAllWithDriveAudit":   return handleResumeAllWithDriveAudit_(payload);
      case "clearSysLogs":              return handleClearSysLogs_();

      default:
        return { status: "error", message: "Action không hợp lệ: " + action };
    }
  } catch (err) {
    return { status: "error", message: err.message || String(err) };
  }
}

// =========================================================================================
// 2. TẦNG HẠ TẦNG DRIVE / SHEETS / JOBS_INDEX.JSON
// =========================================================================================

function extractDriveId_(str) {
  if (!str) return "";
  var s = String(str).trim();
  var allFolders = s.match(/\/folders\/([a-zA-Z0-9_-]{15,})/g);
  if (allFolders && allFolders.length) {
    var lastF = allFolders[allFolders.length - 1];
    var mLast = lastF.match(/\/folders\/([a-zA-Z0-9_-]{15,})/);
    if (mLast) return mLast[1];
  }
  var allIds = s.match(/[?&]id=([a-zA-Z0-9_-]{15,})/g);
  if (allIds && allIds.length) {
    var lastI = allIds[allIds.length - 1];
    var mLastI = lastI.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
    if (mLastI) return mLastI[1];
  }
  if (/^[a-zA-Z0-9_-]{18,}$/.test(s)) return s;
  return "";
}

function ensureSubFolder_(parent, name) {
  var it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function upsertTextFile_(folder, fileName, content) {
  var it = folder.getFilesByName(fileName);
  if (it.hasNext()) {
    var f = it.next();
    f.setContent(content);
    return { id: f.getId(), url: f.getUrl(), name: f.getName() };
  }
  var nf = folder.createFile(fileName, content, MimeType.PLAIN_TEXT);
  return { id: nf.getId(), url: nf.getUrl(), name: nf.getName() };
}

function readDriveTextById_(fileId) {
  if (!fileId) return "";
  try {
    var f = DriveApp.getFileById(fileId);
    if (f.isTrashed()) return "";
    return f.getBlob().getDataAsString("UTF-8") || "";
  } catch (e) {
    return "";
  }
}

function readDriveTextByName_(folder, fileName) {
  try {
    var it = folder.getFilesByName(fileName);
    if (it.hasNext()) return it.next().getBlob().getDataAsString("UTF-8") || "";
  } catch (e) {}
  return "";
}

function getRootFolder_(customUrlOrId) {
  var props = PropertiesService.getScriptProperties();
  var prevRootId = props.getProperty(ELT_V2.PROP_ROOT_ID) || "";
  var explicitId = extractDriveId_(customUrlOrId);
  var targetId = explicitId || prevRootId || ELT_V2.DEFAULT_ROOT_FOLDER_ID;
  var root = null;
  if (targetId) {
    try {
      var f = DriveApp.getFolderById(targetId);
      if (!f.isTrashed()) root = f;
    } catch (e) { root = null; }
  }
  if (!root) {
    var it = DriveApp.getFoldersByName(ELT_V2.ROOT_FOLDER_NAME);
    root = it.hasNext() ? it.next() : DriveApp.createFolder(ELT_V2.ROOT_FOLDER_NAME);
  }
  var newRootId = root.getId();
  if (prevRootId && prevRootId !== newRootId) {
    // Đã đổi sang thư mục Drive mới -> Xóa sạch liên kết cache/index/sheet cũ để không bao giờ trộn data cũ!
    props.deleteProperty(ELT_V2.PROP_INDEX_FILE_ID);
    props.deleteProperty(ELT_V2.PROP_SHEET_ID);
    CacheService.getScriptCache().remove(ELT_V2.CACHE_INDEX_JSON);
  }
  props.setProperty(ELT_V2.PROP_ROOT_ID, newRootId);
  return root;
}

function ensureSystemInfrastructure_(customUrlOrId) {
  var props = PropertiesService.getScriptProperties();
  var root = getRootFolder_(customUrlOrId);
  var sysFolder = ensureSubFolder_(root, "00_SYSTEM");

  Object.keys(ELT_V2.GRADES).forEach(function(g) {
    ensureSubFolder_(root, ELT_V2.GRADES[g].folderName);
  });

  var idxFileId = props.getProperty(ELT_V2.PROP_INDEX_FILE_ID);
  var idxFile = null;
  if (idxFileId) {
    try {
      var tf = DriveApp.getFileById(idxFileId);
      if (!tf.isTrashed()) idxFile = tf;
    } catch (e) {}
  }
  if (!idxFile) {
    var itIdx = sysFolder.getFilesByName(ELT_V2.INDEX_FILE_NAME);
    idxFile = itIdx.hasNext()
      ? itIdx.next()
      : sysFolder.createFile(ELT_V2.INDEX_FILE_NAME, JSON.stringify({}), MimeType.PLAIN_TEXT);
    props.setProperty(ELT_V2.PROP_INDEX_FILE_ID, idxFile.getId());
  }

  var sheetId = props.getProperty(ELT_V2.PROP_SHEET_ID);
  var ss = null;
  if (sheetId) {
    try { ss = SpreadsheetApp.openById(sheetId); } catch (e) { ss = null; }
  }
  if (!ss) {
    var itSs = root.getFilesByName(ELT_V2.WORKBOOK_NAME);
    if (itSs.hasNext()) {
      ss = SpreadsheetApp.open(itSs.next());
    } else {
      ss = SpreadsheetApp.create(ELT_V2.WORKBOOK_NAME);
      try {
        var ssFile = DriveApp.getFileById(ss.getId());
        root.addFile(ssFile);
        DriveApp.getRootFolder().removeFile(ssFile);
      } catch (eMove) {}
    }
    props.setProperty(ELT_V2.PROP_SHEET_ID, ss.getId());
  }

  var tabs = [
    { name: "0_Jobs_Monitor", headers: ["Job Key", "Khối Lớp", "Unit", "Mức Trần", "Acc NLM", "Trạng Thái Pha", "Checkpoint Chi Tiết", "Link Folder", "Cập Nhật"] },
    { name: "1_Cumulative_DONE_VOCAB", headers: ["Khối Lớp", "Unit", "Từ Vựng Đã Học", "Thời Gian"] },
    { name: "2_Cumulative_OLD_STORY", headers: ["Khối Lớp", "Unit", "Tóm Tắt Cốt Truyện Part 8", "Thời Gian"] }
  ];
  tabs.forEach(function(t) {
    var sh = ss.getSheetByName(t.name) || ss.insertSheet(t.name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(t.headers);
      sh.getRange(1, 1, 1, t.headers.length).setBackground("#0f172a").setFontColor("#ffffff").setFontWeight("bold");
      sh.setFrozenRows(1);
    }
  });

  return { root: root, rootFolderUrl: root.getUrl(), sheetUrl: ss.getUrl(), indexFileId: idxFile.getId() };
}

function getJobsIndex_(forceDriveRead) {
  var cache = CacheService.getScriptCache();
  if (!forceDriveRead) {
    var cached = cache.get(ELT_V2.CACHE_INDEX_JSON);
    if (cached) {
      try { return JSON.parse(cached); } catch (e) {}
    }
  }
var props = PropertiesService.getScriptProperties();
  var idxFileId = props.getProperty(ELT_V2.PROP_INDEX_FILE_ID);
  if (!idxFileId) {
    if (!forceDriveRead) return {};
    idxFileId = ensureSystemInfrastructure_("").indexFileId;
  }
  try {
    var txt = DriveApp.getFileById(idxFileId).getBlob().getDataAsString("UTF-8") || "{}";
    var parsed = JSON.parse(txt);
    cache.put(ELT_V2.CACHE_INDEX_JSON, txt, 21600);
    return parsed;
  } catch (e) {
    return {};
  }
}

function saveJobsIndex_(indexObj) {
  var str = JSON.stringify(indexObj || {});
  CacheService.getScriptCache().put(ELT_V2.CACHE_INDEX_JSON, str, 21600);
  var props = PropertiesService.getScriptProperties();
  var idxFileId = props.getProperty(ELT_V2.PROP_INDEX_FILE_ID);
  if (!idxFileId) idxFileId = ensureSystemInfrastructure_("").indexFileId;
  DriveApp.getFileById(idxFileId).setContent(str);
}

function syncJobToMonitorSheet_(jobObj) {
  try {
    var sheetId = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_SHEET_ID);
    if (!sheetId) return;
    var ss = SpreadsheetApp.openById(sheetId);
    var sh = ss.getSheetByName("0_Jobs_Monitor");
    if (!sh) return;

    var lastRow = sh.getLastRow();
    var targetRow = -1;
    if (lastRow >= 2) {
      var keys = sh.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < keys.length; i++) {
        if (String(keys[i][0]) === String(jobObj.jobKey)) { targetRow = i + 2; break; }
      }
    }
    if (targetRow === -1) targetRow = lastRow + 1;
    var nowStr = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
    sh.getRange(targetRow, 1, 1, 9).setValues([[
      jobObj.jobKey,
      jobObj.gradeCode,
      jobObj.unitName,
      jobObj.targetCeiling,
      jobObj.assignedAccSlot || "Chờ Acc rảnh",
      jobObj.phaseStatus,
      jobObj.checkpointDetail,
      jobObj.unitFolderUrl || "",
      nowStr
    ]]);
  } catch (e) {}
}

function resolveStageFolder_(parent, newName, legacyNames, createIfMissing) {
  if (!parent) return null;
  var hit = getSubFolderIfExists_(parent, newName);
  if (hit) return hit;
  var legs = Array.isArray(legacyNames) ? legacyNames : [];
  for (var i = 0; i < legs.length; i++) {
    hit = getSubFolderIfExists_(parent, legs[i]);
    if (hit) return hit;
  }
  return createIfMissing ? parent.createFolder(newName) : null;
}

function getUnitFolders_(customDriveUrl, gradeCode, unitName, createAllStages) {
  var root = getRootFolder_(customDriveUrl);
  var gCode = ELT_V2.GRADES[gradeCode] ? gradeCode : "L6";
  var gFolder = ensureSubFolder_(root, ELT_V2.GRADES[gCode].folderName);
  var safeUnit = String(unitName || "UNIT_6").trim().replace(/[^a-zA-Z0-9À-ỹ_-]/g, "_").replace(/_+/g, "_").toUpperCase();
  var unitKey = gCode + "_" + safeUnit;
  var uFolder = ensureSubFolder_(gFolder, unitKey);

  var eager = (createAllStages !== false);
  var raw0A = resolveStageFolder_(uFolder, "B1_INPUTS", ["0A_RAW_INPUTS"], true);
  var ready0B = resolveStageFolder_(uFolder, "B2_OCR", ["0B_OCR_READY", "0B_OCR_READY_FOR_NLM"], true);
  var cand1A = resolveStageFolder_(uFolder, "B3_AI_LISTS", ["1A_RAW_CANDIDATES"], eager);
  var lock1B = resolveStageFolder_(uFolder, "B4_LOCKED_LISTS", ["1B_APPROVED_LOCKED"], eager);
  var out2A = resolveStageFolder_(uFolder, "B5_PARTS_1_10", ["2A_PARTS_OUTPUTS"], eager);
  var word2B = resolveStageFolder_(uFolder, "B6_FINAL_WORD", ["2B_FINAL_WORD_EXPORT"], eager);

  // Cache fast folder IDs in RAM for 6h so batch checkpoints save in ~2s instead of 12s!
  try {
    CacheService.getScriptCache().put("ELT_V6_FIDS_" + unitKey, JSON.stringify({
      unitId: uFolder.getId(), unitUrl: uFolder.getUrl(),
      raw0AId: raw0A.getId(), raw0AUrl: raw0A.getUrl(),
      ready0BId: ready0B.getId(), ready0BUrl: ready0B.getUrl()
    }), 21600);
  } catch (eC) {}

  return {
    root: root,
    gradeFolder: gFolder,
    unitFolder: uFolder,
    raw0A: raw0A,
    ready0B: ready0B,
    cand1A: cand1A,
    lock1B: lock1B,
    out2A: out2A,
    word2B: word2B,
    folderIds: {
      unit: uFolder.getId(),
      raw0A: raw0A.getId(),
      ready0B: ready0B.getId()
    },
    folderUrls: {
      unit: uFolder.getUrl(),
      raw0A: raw0A.getUrl(),
      ready0B: ready0B.getUrl(),
      cand1A: cand1A ? cand1A.getUrl() : "",
      lock1B: lock1B ? lock1B.getUrl() : "",
      out2A: out2A ? out2A.getUrl() : "",
      word2B: word2B ? word2B.getUrl() : ""
    },
    gradeCode: gCode,
    safeUnit: safeUnit,
    unitKey: unitKey
  };
}

// =========================================================================================
// 3. GIAI ĐOẠN 1 — AI ROUTER (TỰ DÒ MODEL MỚI NHẤT) & CLOUD-RELAY NLM
// =========================================================================================

function rankGeminiModels_(modelNames, includeGemma) {
  var excluded = /embedding|imagen|veo|tts|audio|vision|aqa|bison|learnlm|robotics|gecko|dialog|native-audio|computer-use|deep-research|live|transcribe|decision|lyria|genie|nano-banana|image|omni|antigravity/i;
  var clean = [];
  var seen = {};
  (modelNames || []).forEach(function(raw) {
    var n = String(raw || "").replace(/^models\//, "").trim();
    if (!n || seen[n] || excluded.test(n)) return;
    var isGem = /^(?:gemini|helium|hydrogen|carbon|neon|argon)/i.test(n);
    var isGemma = Boolean(includeGemma) && /^gemma-?(?:3|4)/i.test(n);
    if (!isGem && !isGemma) return;
    seen[n] = true;
    clean.push(n);
  });

  function scoreModel(name, preferPro) {
    var low = name.toLowerCase();
    var score = 0;
    if (/^gemma/i.test(low)) {
      var gm = low.match(/gemma-?(\d+)/);
      var bsz = low.match(/(\d+)b/);
      return 120 + (gm ? parseInt(gm[1], 10) * 15 : 0) + (bsz ? parseInt(bsz[1], 10) : 0);
    }
    var verM = low.match(/gemini-(\d+(?:\.\d+)?)/);
    if (verM) score += parseFloat(verM[1]) * 100;
    else if (/helium|hydrogen/i.test(low)) score += (preferPro ? 320 : 210);
    else score += 150;

    var isPro = /(?:^|-)pro(?:$|-)|carbon|neon/i.test(low);
    var isFlash = /(?:^|-)flash(?:$|-)|hydrogen|helium/i.test(low);
    var isLite = /(?:^|-)lite(?:$|-)/i.test(low);
    var isPreview = /exp|preview|thinking|001|002|\d{2}-\d{2}/i.test(low);

    if (preferPro) {
      if (isFlash && !isLite) score += 55;
      else if (isPro) score += 45;
      else if (isLite) score += 30;
    } else {
      if (isFlash && !isLite) score += 65;
      else if (isLite) score += 55;
      else if (isPro) score += 20;
    }
    if (!isPreview) score += 18;
    if (/latest/i.test(low)) score += 10;
    return score;
  }

  return {
    all: clean,
    fastCandidates: clean.slice().sort(function(a, b) { return scoreModel(b, false) - scoreModel(a, false); }),
    deepCandidates: clean.slice().sort(function(a, b) { return scoreModel(b, true) - scoreModel(a, true); })
  };
}

function discoverAiStudioLiveCatalog_(apiKey) {
  try {
    var url = "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=" + encodeURIComponent(apiKey);
    var resp = UrlFetchApp.fetch(url, { method: "get", muteHttpExceptions: true });
    if (resp.getResponseCode() !== 200) return [];
    var data = JSON.parse(resp.getContentText() || "{}");
    if (!Array.isArray(data.models)) return [];
    var names = [];
    data.models.forEach(function(m) {
      if ((m.supportedGenerationMethods || []).indexOf("generateContent") !== -1 && m.name) {
        names.push(m.name.replace(/^models\//, ""));
      }
    });
    if (names.length) CacheService.getScriptCache().put(ELT_V2.CACHE_MODELS_DISCOVERED, JSON.stringify(names), 21600);
    return names;
  } catch (e) { return []; }
}

function getFallbackDynamicCandidates_(isVertexKey) {
  var cache = CacheService.getScriptCache();
  var list = [];
  try {
    var c = cache.get(ELT_V2.CACHE_MODELS_DISCOVERED);
    if (c) {
      var arr = JSON.parse(c);
      if (Array.isArray(arr) && arr.length) list = arr.slice();
    }
  } catch (e) {}
  var defaults = isVertexKey
    ? ["gemini-3-flash-preview", "gemini-3.1-flash-lite", "gemini-2.5-flash", "gemini-3-pro-preview"]
    : ["gemini-3-flash-preview", "gemini-3.1-flash-lite", "gemini-flash-latest", "gemini-2.5-flash", "gemini-3-pro-preview"];
  defaults.forEach(function(m) { if (list.indexOf(m) === -1) list.push(m); });
  if (isVertexKey) {
    list = list.filter(function(m) { return !/latest/i.test(m); });
  }
  var aliveOnly = list.filter(function(m) { return !cache.get("ELT_V2_DEAD_MODEL_" + m); });
  return aliveOnly.length ? aliveOnly : list;
}

function buildGeminiEndpointUrl_(apiKey, modelName, endpointType) {
  if (endpointType === "vertex_v1beta1") {
    return "https://aiplatform.googleapis.com/v1beta1/publishers/google/models/" + encodeURIComponent(modelName) + ":generateContent?key=" + encodeURIComponent(apiKey);
  }
  if (endpointType === "vertex" || endpointType === "vertex_v1") {
    return "https://aiplatform.googleapis.com/v1/publishers/google/models/" + encodeURIComponent(modelName) + ":generateContent?key=" + encodeURIComponent(apiKey);
  }
  return "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(modelName) + ":generateContent?key=" + encodeURIComponent(apiKey);
}

function probeSingleApiKey_(apiKey) {
  // QUAN TRỌNG (2026): Cả key AIza lẫn key AQ. tạo trên Google AI Studio đều chạy qua aistudio (generativelanguage.googleapis.com)!
  // Luôn dò catalog sống trên AI Studio TRƯỚC -> nếu trả về 200 thì xác nhận 100% là aistudio; chỉ sang vertex nếu AI Studio từ chối!
  var isAqKey = apiKey.indexOf("AQ.") === 0;
  var discovered = discoverAiStudioLiveCatalog_(apiKey);
  var isConfirmedAiStudio = discovered.length > 0;
  var ranked = rankGeminiModels_(discovered.length ? discovered : getFallbackDynamicCandidates_(isAqKey && !isConfirmedAiStudio), true);

  var probeSet = [];
  ranked.fastCandidates.slice(0, 5).concat(ranked.deepCandidates.slice(0, 2)).forEach(function(m) {
    if (probeSet.indexOf(m) === -1) probeSet.push(m);
  });

  var pingPayload = JSON.stringify({
    contents: [{ role: "user", parts: [{ text: "OK" }] }],
    generationConfig: { maxOutputTokens: 5, temperature: 0 }
  });

  var batches = isConfirmedAiStudio
    ? [
        probeSet.map(function(m) { return { model: m, ep: "aistudio" }; })
      ]
    : (isAqKey
        ? [
            probeSet.map(function(m) { return { model: m, ep: "aistudio" }; }),
            probeSet.map(function(m) { return { model: m, ep: "vertex" }; }),
            probeSet.slice(0, 4).map(function(m) { return { model: m, ep: "vertex_v1beta1" }; })
          ]
        : [
            probeSet.map(function(m) { return { model: m, ep: "aistudio" }; }),
            probeSet.slice(0, 3).map(function(m) { return { model: m, ep: "vertex" }; })
          ]);

  var lastErr = "Không tìm thấy model khả dụng", enableUrl = "";
  for (var b = 0; b < batches.length; b++) {
    var items = batches[b];
    if (!items.length) continue;
    var reqs = items.map(function(it) {
      return {
        url: buildGeminiEndpointUrl_(apiKey, it.model, it.ep),
        method: "post",
        contentType: "application/json",
        payload: pingPayload,
        muteHttpExceptions: true
      };
    });

    var t0 = Date.now();
    var resps = [];
    try { resps = UrlFetchApp.fetchAll(reqs); }
    catch (errAll) { lastErr = errAll.message || String(errAll); continue; }
    var elapsed = Date.now() - t0;

    var liveHits = [];
    var fatalKey = false;
    for (var i = 0; i < resps.length; i++) {
      var code = resps[i].getResponseCode();
      var data = {};
      try { data = JSON.parse(resps[i].getContentText() || "{}"); } catch (e) {}
      if (code === 200 && data.candidates && data.candidates.length) {
        liveHits.push({ model: items[i].model, ep: items[i].ep });
      } else {
        var msg = (data.error && data.error.message) ? data.error.message : ("HTTP " + code);
        lastErr = msg;
        var mUrl = msg.match(/https:\/\/console\.developers\.google\.com[^\s"']+/);
        if (mUrl) enableUrl = mUrl[0];
        if (/API_KEY_INVALID|API key not valid/i.test(msg)) fatalKey = true;
      }
    }

    if (liveHits.length) {
      var liveNames = liveHits.map(function(h) { return h.model; });
      var liveRanked = rankGeminiModels_(liveNames);
      var bestFastName = liveRanked.fastCandidates[0] || liveHits[0].model;
      var bestDeepName = liveRanked.deepCandidates[0] || bestFastName;
      var fastHit = liveHits.filter(function(h) { return h.model === bestFastName; })[0] || liveHits[0];
      return {
        ok: true,
        keyMasked: apiKey.slice(0, 6) + "..." + apiKey.slice(-4),
        keyType: (isAqKey ? (isConfirmedAiStudio ? "AI Studio (AQ.)" : "Vertex/AQ.") : "AI Studio"),
        endpointType: fastHit.ep,
        fastModel: bestFastName,
        deepModel: bestDeepName,
        latencyMs: elapsed
      };
    }
    if (fatalKey && b === 0 && !isAqKey) break;
  }

  var shortErr = /API key not valid|API_KEY_INVALID/i.test(lastErr) ? "Key không hợp lệ"
    : (/has not been used|disabled|SERVICE_BLOCKED/i.test(lastErr) ? "Project chưa bật API"
    : (/PERMISSION_DENIED|UNAUTHENTICATED/i.test(lastErr) ? "Sai quyền Key/Vertex"
    : (/quota|429|RESOURCE_EXHAUSTED/i.test(lastErr) ? "Hết Quota (429)" : lastErr.slice(0, 42))));

  return {
    ok: false,
    keyMasked: apiKey.slice(0, 6) + "..." + apiKey.slice(-4),
    keyType: (isAqKey ? (isConfirmedAiStudio ? "AI Studio (AQ.)" : "Vertex/AQ.") : "AI Studio"),
    shortErr: shortErr,
    errDetail: lastErr,
    enableUrl: enableUrl
  };
}

function handleTestApiKeys_(payload) {
  var keys = Array.isArray(payload.keys) ? payload.keys : [];
  var results = keys.map(function(k) {
    return (k && typeof k === "string") ? probeSingleApiKey_(k.trim()) : { ok: false, shortErr: "Key rỗng" };
  });
  return { status: "success", results: results, serverNowMs: Date.now() };
}

function handleHealthCheck_(payload) {
  var sys = ensureSystemInfrastructure_(payload.driveFolderUrl || "");
  var liveUrl = "";
  try { liveUrl = ScriptApp.getService().getUrl() || ""; } catch (e) {}
  return {
    status: "success", version: ELT_V2.VERSION,
    webAppUrl: liveUrl,
    rootFolderUrl: sys.rootFolderUrl, sheetUrl: sys.sheetUrl,
    driveApiOcrReady: (typeof Drive !== "undefined" && Boolean(Drive.Files)),
    serverNowMs: Date.now()
  };
}

function handleSaveNlmAccounts_(payload) {
  PropertiesService.getScriptProperties().setProperty(ELT_V2.PROP_NLM_ACCS, String(payload.accountsJson || "[]"));
  return { status: "success", serverNowMs: Date.now() };
}

function handleIssueNlmPing_() {
  var token = "PING_" + Date.now();
  CacheService.getScriptCache().put(ELT_V2.CACHE_PING_TOKEN, token, 120);
  return { status: "success", pingToken: token, serverNowMs: Date.now() };
}

function getNlmGradeBindings_() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get("ELT_V2_GRADE_BINDINGS_CACHE");
  if (cached) {
    try { return JSON.parse(cached); } catch (e) {}
  }
  var raw = PropertiesService.getScriptProperties().getProperty("ELT_V2_NLM_GRADE_BINDINGS") || "{}";
  cache.put("ELT_V2_GRADE_BINDINGS_CACHE", raw, 21600);
  try { return JSON.parse(raw); } catch (e) { return {}; }
}

function saveNlmGradeBindings_(map) {
  var str = JSON.stringify(map || {});
  PropertiesService.getScriptProperties().setProperty("ELT_V2_NLM_GRADE_BINDINGS", str);
  CacheService.getScriptCache().put("ELT_V2_GRADE_BINDINGS_CACHE", str, 21600);
}

function handleSetNlmGradeBinding_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    var key = String(payload.workerKey || "").trim();
    var nbId = String(payload.notebookId || "").trim();
    var grade = String(payload.gradeCode || "").toUpperCase().trim();
    var map = getNlmGradeBindings_();
    var targetKey = nbId ? ("nb:" + nbId) : key;
    if (!targetKey) return { status: "error", message: "Thiếu mã định danh Acc NLM" };

    if (!grade || grade === "AUTO") {
      delete map[targetKey];
      if (key) delete map[key];
    } else if (ELT_V2.GRADES[grade]) {
      map[targetKey] = grade;
      if (key) map[key] = grade;
    }
    saveNlmGradeBindings_(map);
    return { status: "success", gradeBindings: map };
  } finally {
    lock.releaseLock();
  }
}

function getBoundGradeForWorker_(bindings, workerKey, nbId) {
  if (nbId && bindings["nb:" + nbId]) return bindings["nb:" + nbId];
  if (workerKey && bindings[workerKey]) return bindings[workerKey];
  return "";
}

function hasPendingNlmWorkForGrade_(idx, gradeCode) {
  return Object.keys(idx || {}).some(function(k) {
    var j = idx[k];
    return j && j.gradeCode === gradeCode && (j.phaseStatus === "PHASE_1_WAITING_NLM" || j.phaseStatus === "PHASE_1_NLM_EXTRACTING");
  });
}
function isWorkerAllowedForGrade_(bindings, workerKey, nbId, jobGrade, idx) {
  var bound = getBoundGradeForWorker_(bindings, workerKey, nbId);
  if (!bound) return true;
  if (bound === String(jobGrade || "").toUpperCase()) return true;
  // Nếu khối cũ của Acc này ĐÃ XONG HẾT Pha 1 NLM (rảnh tay) -> cho phép sang chạy phụ khối khác!
  if (idx && !hasPendingNlmWorkForGrade_(idx, bound)) return true;
  return false;
}
var ELT_STEP_ORDER_ = ["wordform", "prep", "vocab"];
var ELT_STEP_SHORT_ = { wordform: "WF", prep: "Prep", vocab: "Voc" };

function jobLockCacheKey_(jobKey) {
  return "ELT_V4_JOBLOCK_" + jobKey;
}
function clearAllStepLocksForJob_(cache, jobKey) {
  cache.remove("ELT_V2_LEASE_" + jobKey);
  cache.remove(jobLockCacheKey_(jobKey));
  ELT_STEP_ORDER_.forEach(function(st) {
    cache.remove("ELT_V3_STEPLOCK_" + jobKey + "_" + st);
  });
}
function isWorkerFailedOnJob_(job, workerSlot, nowMs) {
  var fw = job && job.failedWorkers;
  if (!fw || !workerSlot || !fw[workerSlot]) return false;
  // Acc đã fail đủ 3 lần trên bài này sẽ nghỉ 10 phút để nhường tuyệt đối cho Acc khác
  return (nowMs - Number(fw[workerSlot] || 0)) < 600000;
}
function cleanupStaleGradeBindings_(hbMap, nowMs, clearWaitingGradesMap) {
  var bindings = getNlmGradeBindings_();
  var changed = false;
  Object.keys(bindings || {}).forEach(function(bk) {
    // 1. Xóa vĩnh viễn mọi khóa cũ dạng authuser=* (thủ phạm gây tự chặn deadlock khi mở sổ mới!)
    if (bk.indexOf("authuser=") === 0) {
      delete bindings[bk];
      changed = true;
      return;
    }
    // 2. Xóa khóa của các sổ cũ đã đóng/ngừng gửi heartbeat > 90s (VD: 60f669, f5e344, ed408e)
    var h = hbMap ? hbMap[bk] : null;
    var alive = Boolean(h && h.workerKey === bk && (nowMs - (h.ts || 0) <= 90000));
    if (!alive) {
      delete bindings[bk];
      changed = true;
      return;
    }
    // 3. Khi bấm RESUME FOR ALL: giải phóng khóa cũ của những Khối đang cần Acc rảnh vào chạy bù ngay
    if (clearWaitingGradesMap && clearWaitingGradesMap[bindings[bk]] && !h.activeJobKey) {
      delete bindings[bk];
      changed = true;
    }
  });
  if (changed) saveNlmGradeBindings_(bindings);
  return bindings;
}

function isGradeHeldByAnotherAliveAcc_(bindings, gradeCode, curSlot, hbMap, nowMs, jobObj) {
  var g = String(gradeCode || "").toUpperCase();
  if (!g) return false;
  return Object.keys(bindings || {}).some(function(bk) {
    // Chỉ xét khóa thật theo mã sổ nb:... (tuyệt đối bỏ qua authuser=* để không tự khóa chính mình!)
    if (bk.indexOf("nb:") !== 0) return false;
    if (bindings[bk] !== g || bk === curSlot) return false;
    if (jobObj && isWorkerFailedOnJob_(jobObj, bk, nowMs)) return false;
    var h = hbMap ? hbMap[bk] : null;
    if (!h || h.workerKey !== bk || h.workerKey === curSlot) return false;
    if (nowMs - (h.ts || 0) > 60000) return false;
    return h.pageMode === "IN_NOTEBOOK" && h.hasChatBox && (h.canAcceptWork !== false || h.isWorkerBusy);
  });
}
var ELT_SYS_LOG_CACHE_KEY_ = "ELT_V2_SYS_LOG_RING";

function appendSysLogBatch_(entries) {
  try {
    if (!Array.isArray(entries) || !entries.length) return;
    var cache = CacheService.getScriptCache();
    var raw = cache.get(ELT_SYS_LOG_CACHE_KEY_);
    var arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) arr = [];
    var now = Date.now();
    var defTime = Utilities.formatDate(new Date(now), "GMT+7", "HH:mm:ss");
    entries.forEach(function(e) {
      if (!e || !e.msg) return;
      arr.push({
        ts: Number(e.ts || now),
        t: String(e.t || defTime),
        src: String(e.src || "SYS").slice(0, 16),
        job: String(e.job || "-").slice(0, 14),
        msg: String(e.msg || "").replace(/\s+/g, " ").trim().slice(0, 180)
      });
    });
    if (arr.length > 130) arr = arr.slice(arr.length - 130);
    cache.put(ELT_SYS_LOG_CACHE_KEY_, JSON.stringify(arr), 21600);
  } catch (err) {}
}

function appendSysLog_(src, jobKey, msg) {
  appendSysLogBatch_([{ ts: Date.now(), src: src, job: jobKey, msg: msg }]);
}

function getSysLogs_() {
  try {
    var raw = CacheService.getScriptCache().get(ELT_SYS_LOG_CACHE_KEY_);
    return raw ? (JSON.parse(raw) || []) : [];
  } catch (e) { return []; }
}

function handleClearSysLogs_() {
  try { CacheService.getScriptCache().remove(ELT_SYS_LOG_CACHE_KEY_); } catch (e) {}
  return { status: "success", serverNowMs: Date.now() };
}

function isJobExclusiveLeaseAlive_(job, hbMap, cache, nowMs) {
  if (!job || !job.assignedAccSlot) return false;
  var ownerSlot = String(job.assignedAccSlot);
  var leaseId = String(job.activeLeaseId || "");
  var cacheTs = 0;
  var cRaw = cache.get(jobLockCacheKey_(job.jobKey));
  if (cRaw) {
    try {
      var cp = JSON.parse(cRaw);
      if (!leaseId || cp.leaseId === leaseId) cacheTs = Number(cp.ts || 0);
    } catch (e) {}
  }
  var claimedAt = Number(job.claimTimestamp || 0);
  var lastAlive = Math.max(claimedAt, cacheTs);
  var hb = hbMap ? hbMap[ownerSlot] : null;
  // Nới hạn sống lên 150s/210s để tab nền Chrome bị bóp nhịp timer không bao giờ bị Watchdog cướp bài oan!
  if (hb && leaseId && hb.activeLeaseId === leaseId && (nowMs - (hb.ts || 0) <= 150000)) return true;
  if (hb && (hb.ts || 0) > (claimedAt + 25000) && hb.isWorkerBusy === false && !hb.activeLeaseId) return false;
  return (nowMs - lastAlive) <= 210000;
}
function canWorkerClaimExclusiveJob_(job, workerSlot, nbId, bindings, hbMap, cache, nowMs, idx, isManual) {
  if (!job) return false;
  if (job.phaseStatus !== "PHASE_1_WAITING_NLM" && job.phaseStatus !== "PHASE_1_NLM_EXTRACTING") return false;
  if (!isWorkerAllowedForGrade_(bindings, workerSlot, nbId, job.gradeCode, idx)) return false;
  if (!isManual && isWorkerFailedOnJob_(job, workerSlot, nowMs)) return false;
  if (job.phaseStatus === "PHASE_1_NLM_EXTRACTING" && job.assignedAccSlot && job.assignedAccSlot !== workerSlot) {
    if (isJobExclusiveLeaseAlive_(job, hbMap, cache, nowMs)) return false;
  }
  var cRaw = cache.get(jobLockCacheKey_(job.jobKey));
  if (cRaw) {
    try {
      var cp = JSON.parse(cRaw);
      if (cp.workerKey && cp.workerKey !== workerSlot && (nowMs - Number(cp.ts || 0) <= 210000)) return false;
    } catch (e) {}
  }
  if (!isManual && isGradeHeldByAnotherAliveAcc_(bindings, job.gradeCode, workerSlot, hbMap, nowMs, job)) return false;
  return true;
}
function handleWorkerHeartbeat_(payload) {
  var cache = CacheService.getScriptCache();
  var lock = LockService.getScriptLock();
  var locked = lock.tryLock(3000);
  var nbId = String(payload.notebookId || "").trim();
  var accSlot = String(payload.accSlot || "authuser=0").trim();
  var slot = String(payload.workerKey || (nbId ? ("nb:" + nbId) : accSlot)).trim();
  var activeJobKey = String(payload.activeJobKey || "").trim();
  var activeStep = String(payload.activeStep || "").trim();
  var activeLeaseId = String(payload.activeLeaseId || "").trim();
  var isWorkerBusyFlag = Boolean(payload.isWorkerBusy || activeJobKey);
  var canAcceptWork = (payload.canAcceptWork !== false);
  var nowMs = Date.now();
  var hbMap = {};
  var bindings = getNlmGradeBindings_();
  try {
    try { hbMap = JSON.parse(cache.get(ELT_V2.CACHE_HB_MAP) || "{}"); } catch (e) {}
    var hbObj = {
      workerKey: slot, accSlot: accSlot, workerId: String(payload.workerId || slot), notebookId: nbId,
      currentUrl: String(payload.currentUrl || ""), pageMode: String(payload.pageMode || "HOME_PAGE"),
      isLoggedIn: Boolean(payload.isLoggedIn), hasAddSourceBtn: Boolean(payload.hasAddSourceBtn), hasChatBox: Boolean(payload.hasChatBox),
      canAcceptWork: canAcceptWork, isWorkerBusy: isWorkerBusyFlag,
      activeJobKey: activeJobKey, activeStep: activeStep, activeLeaseId: activeLeaseId,
      statusText: String(payload.statusText || "Sẵn sàng"), pongToken: String(payload.pongToken || ""), ts: nowMs
    };
    hbMap[slot] = hbObj;
    if (nbId) hbMap["nb:" + nbId] = hbObj;
    hbMap[accSlot] = hbObj;
    cache.put(ELT_V2.CACHE_HB_MAP, JSON.stringify(hbMap), 21600);
    if (activeJobKey && activeLeaseId) {
      cache.put(jobLockCacheKey_(activeJobKey), JSON.stringify({
        workerKey: slot, leaseId: activeLeaseId, step: activeStep, ts: nowMs
      }), 240);
    }
  } finally {
    if (locked) lock.releaseLock();
  }
  if (Array.isArray(payload.clientLogs) && payload.clientLogs.length) {
    appendSysLogBatch_(payload.clientLogs);
  }
  var idx = getJobsIndex_(false);
  var hasWaiting = Object.keys(idx).some(function(k) {
    return canWorkerClaimExclusiveJob_(idx[k], slot, nbId, bindings, hbMap, cache, nowMs, idx, false);
  });
  return {
    status: "success", version: ELT_V2.VERSION, pingToken: cache.get(ELT_V2.CACHE_PING_TOKEN) || "",
    resumeToken: cache.get("ELT_V2_RESUME_TOKEN") || "",
    wakeupTs: Number(cache.get(ELT_V2.CACHE_WAKEUP_TS) || 0), hasWaitingJob: hasWaiting,
    boundGrade: getBoundGradeForWorker_(bindings, slot, nbId), serverNowMs: nowMs
  };
}

function handleGetDashboardSnapshot_(payload) {
  if (payload && payload.driveFolderUrl) { try { getRootFolder_(payload.driveFolderUrl); } catch (eR) {} }
  var cache = CacheService.getScriptCache();
  var nowMs = Date.now();
  var hbMap = {};
  try { hbMap = JSON.parse(cache.get(ELT_V2.CACHE_HB_MAP) || "{}"); } catch (e) {}
  var idx = getJobsIndex_(false);
  var dirty = false;
  Object.keys(idx || {}).forEach(function(k) {
    var j = idx[k];
    if (j && j.phaseStatus === "PHASE_1_NLM_EXTRACTING" && !isJobExclusiveLeaseAlive_(j, hbMap, cache, nowMs)) {
      appendSysLog_("WATCHDOG", k, "⚠️ Hết hạn Lease của [" + j.assignedAccSlot + "] (>210s) ➔ Tự mở khóa giao Acc rảnh!");
      j.phaseStatus = "PHASE_1_WAITING_NLM";
      j.assignedAccSlot = "";
      j.assignedWorkerId = "";
      j.activeLeaseId = "";
      j.stepLeases = {};
      j.claimTimestamp = 0;
      j.checkpointDetail = "⚡ Watchdog: Acc cũ mất kết nối ➔ Mở khóa để Acc rảnh kiểm tra Drive & chạy tiếp phần thiếu!";
      j.updatedAt = nowMs;
      clearAllStepLocksForJob_(cache, k);
      dirty = true;
    }
  });
  if (dirty) {
    var lk = LockService.getScriptLock();
    if (lk.tryLock(2500)) {
      try {
        saveJobsIndex_(idx);
        cache.put(ELT_V2.CACHE_WAKEUP_TS, String(nowMs), 21600);
      } finally { lk.releaseLock(); }
    }
  }
  return {
    status: "success",
    version: ELT_V2.VERSION,
    serverNowMs: nowMs,
    activePingToken: cache.get(ELT_V2.CACHE_PING_TOKEN) || "",
    heartbeatsMap: hbMap,
    gradeBindings: getNlmGradeBindings_(),
    jobsIndex: idx,
    sysLogs: getSysLogs_()
  };
}

// =========================================================================================
// 4. GIAI ĐOẠN 2 — CUMULATIVE MEMORY, NẠP 7 NGUỒN & HYBRID OCR
// =========================================================================================

function handleGetCumulativeMemory_(payload) {
  var gradeCode = String(payload.gradeCode || "L6").toUpperCase();
  var sheetId = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_SHEET_ID);
  if (!sheetId) sheetId = ensureSystemInfrastructure_("").sheetUrl;
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_SHEET_ID));

  var doneWords = [];
  var shVoc = ss.getSheetByName("1_Cumulative_DONE_VOCAB");
  if (shVoc && shVoc.getLastRow() >= 2) {
    var rows = shVoc.getRange(2, 1, shVoc.getLastRow() - 1, 3).getValues();
    rows.forEach(function(r) {
      if (String(r[0]).toUpperCase() === gradeCode && r[2]) {
        doneWords.push("# " + r[1] + "\n" + String(r[2]).trim());
      }
    });
  }

  var oldStories = [];
  var shSt = ss.getSheetByName("2_Cumulative_OLD_STORY");
  if (shSt && shSt.getLastRow() >= 2) {
    var sRows = shSt.getRange(2, 1, shSt.getLastRow() - 1, 3).getValues();
    sRows.forEach(function(r) {
      if (String(r[0]).toUpperCase() === gradeCode && r[2]) {
        oldStories.push("[" + r[1] + "] " + String(r[2]).trim());
      }
    });
  }

  return {
    status: "success",
    gradeCode: gradeCode,
    doneVocabText: doneWords.join("\n\n"),
    oldStoryText: oldStories.join("\n\n"),
    unitsVocabCount: doneWords.length,
    unitsStoryCount: oldStories.length
  };
}

function cleanOcrText_(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/([a-zA-Z])-\n([a-zA-Z])/g, "$1$2")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function convertPdfBlobViaDriveOcr_(blob, fileName) {
  var tempDocId = "";
  try {
    if (typeof Drive === "undefined" || !Drive.Files) {
      throw new Error("Chưa bật dịch vụ Drive API trong Apps Script (Dịch vụ -> + -> Drive API).");
    }
    if (typeof Drive.Files.create === "function") {
      tempDocId = Drive.Files.create({ name: "TMP_OCR_" + fileName, mimeType: MimeType.GOOGLE_DOCS }, blob, { ocrLanguage: "en" }).id;
    } else if (typeof Drive.Files.insert === "function") {
      tempDocId = Drive.Files.insert({ title: "TMP_OCR_" + fileName, mimeType: MimeType.GOOGLE_DOCS }, blob, { ocr: true, ocrLanguage: "en" }).id;
    }
    if (!tempDocId) throw new Error("Không tạo được tài liệu OCR tạm.");

    var doc = DocumentApp.openById(tempDocId);
    var body = doc.getBody();
    var lines = [];
    for (var i = 0; i < body.getNumChildren(); i++) {
      var ch = body.getChild(i), tp = ch.getType();
      if (tp === DocumentApp.ElementType.PARAGRAPH) {
        var t = ch.asParagraph().getText().trim();
        if (t) lines.push(t);
      } else if (tp === DocumentApp.ElementType.TABLE) {
        var tbl = ch.asTable();
        for (var r = 0; r < tbl.getNumRows(); r++) {
          var row = tbl.getRow(r), cells = [];
          for (var c = 0; c < row.getNumCells(); c++) cells.push(row.getCell(c).getText().replace(/\r?\n/g, " ").trim());
          lines.push("| " + cells.join(" | ") + " |");
        }
      } else if (tp === DocumentApp.ElementType.LIST_ITEM) {
        lines.push("- " + ch.asListItem().getText().trim());
      }
    }
    doc.saveAndClose();
    try {
      if (typeof Drive.Files.remove === "function") Drive.Files.remove(tempDocId);
      else DriveApp.getFileById(tempDocId).setTrashed(true);
    } catch (eDel) { DriveApp.getFileById(tempDocId).setTrashed(true); }
    return cleanOcrText_(lines.join("\n"));
  } catch (err) {
    if (tempDocId) { try { DriveApp.getFileById(tempDocId).setTrashed(true); } catch (ig) {} }
    throw err;
  }
}

function getAuxMetaList_(prefix) {
  return [
    { slot: 2, key: "mustText", name: prefix + "02_MUST_LIST.txt", head: "=== DANH SÁCH TỪ BẮT BUỘC PHẢI CÓ (MUST - GẮN DẤU *) ===\n" },
    { slot: 3, key: "doneVocabText", name: prefix + "03_DONE_VOCAB_EXCLUDE.txt", head: "=== TỪ VỰNG CŨ ĐÃ HỌC (DONE VOCAB - CẤM LẶP LẠI) ===\n" },
    { slot: 4, key: "wordformText", name: prefix + "04_WORDFORM_SOURCE.txt", head: "=== NGUỒN BẢNG & BÀI TẬP WORD FORM HIỆN TẠI (LẤY 100% TỪ KHÓA) ===\n" },
    { slot: 5, key: "grammarText", name: prefix + "05_X_GRAMMAR_ONLY_P6.txt", head: "=== [KHÓA BIÊN GIỚI X Ở P1-P3] NGỮ PHÁP HIỆN TẠI (CHỈ PART 6) ===\n" },
    { slot: 6, key: "oldStoryText", name: prefix + "06_X_OLD_STORY_ONLY_P8.txt", head: "=== [KHÓA BIÊN GIỚI X Ở P1-P3] KHO TRUYỆN CŨ (CHỈ PART 8) ===\n" },
    { slot: 7, key: "phoneticsText", name: prefix + "07_X_PHONETICS_ONLY_P7.txt", head: "=== [KHÓA BIÊN GIỚI X Ở P1-P3] PHÁT ÂM HIỆN TẠI (CHỈ PART 7) ===\n" }
  ];
}

function handleSaveAuxBatchCheckpoint_(payload) {
  var slotIdx = Number(payload.slotIdx || 0);
  if (slotIdx < 2 || slotIdx > 7) return { status: "error", message: "Slot phụ không hợp lệ: " + slotIdx };
  var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName, false);
  var prefix = "[" + f.unitKey + "]_";
  var meta = getAuxMetaList_(prefix).filter(function(m) { return m.slot === slotIdx; })[0];
  if (!meta) return { status: "error", message: "Không tìm thấy cấu hình slot " + slotIdx };
  var rawText = String(payload.text || "").trim();
  var content = meta.head + (rawText || "(Không có dữ liệu)");
  var saved0A = upsertTextFile_(f.raw0A, meta.name, content);
  var saved0B = upsertTextFile_(f.ready0B, meta.name, content);
  var nowVN = getVietnamTimeNowStr_();
  var lock = LockService.getScriptLock();
  if (lock.tryLock(8000)) {
    try {
      var idx = getJobsIndex_(false);
      if (idx[f.unitKey]) {
        if (!idx[f.unitKey].auxFileIds) idx[f.unitKey].auxFileIds = {};
        if (!idx[f.unitKey].auxFileUrls) idx[f.unitKey].auxFileUrls = {};
        idx[f.unitKey].auxFileIds[meta.key] = saved0B.id;
        idx[f.unitKey].auxFileUrls[slotIdx] = saved0B.url;
        idx[f.unitKey].updatedAt = Date.now();
        saveJobsIndex_(idx);
      }
    } finally { lock.releaseLock(); }
  }
  appendSysLog_("AUX-OCR", f.unitKey, "💾 Chốt Mẻ Phụ Ô " + slotIdx + " (" + rawText.length + "kt • " + (payload.imgCount || 0) + " ảnh OCR)");
  return { status: "success", jobKey: f.unitKey, slotIdx: slotIdx, fileId: saved0B.id, fileUrl: saved0B.url, raw0AUrl: saved0A.url, charsCount: rawText.length, savedAtVN: nowVN };
}

function handleInitJobAndAux_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    ensureSystemInfrastructure_(payload.driveFolderUrl || "");
    var gPre = ELT_V2.GRADES[payload.gradeCode] ? payload.gradeCode : "L6";
    var uPre = String(payload.unitName || "UNIT_6").trim().replace(/[^a-zA-Z0-9À-ỹ_-]/g, "_").replace(/_+/g, "_").toUpperCase();
    if (!payload.isResumeMode) {
      try { CacheService.getScriptCache().remove("ELT_V6_FIDS_" + gPre + "_" + uPre); } catch (eClr) {}
    }
    var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName, Boolean(payload.standaloneAuxOnly || payload.isResumeMode));
    var prefix = "[" + f.unitKey + "]_";
    var gCfg = ELT_V2.GRADES[f.gradeCode];

    var auxMeta = getAuxMetaList_(prefix);
    var savedFileIds = {};
    var savedFileUrls = {};
    auxMeta.forEach(function(item) {
      var val = String(payload[item.key] || "").trim();
      var content = item.head + (val || "(Không có dữ liệu)");
      upsertTextFile_(f.raw0A, item.name, content);
      var f0B = upsertTextFile_(f.ready0B, item.name, content);
      savedFileIds[item.key] = f0B.id;
      savedFileUrls[item.slot] = f0B.url;
    });

    var idx = getJobsIndex_(true);
    var oldJob = idx[f.unitKey] || {};
    var isResume = Boolean(payload.isResumeMode);

    var jobObj = {
      jobKey: f.unitKey,
      gradeCode: f.gradeCode,
      unitName: f.safeUnit,
      targetCeiling: gCfg.targetCeiling,
      priority: oldJob.priority || 0,
      unitFolderUrl: f.unitFolder.getUrl(),
      ready0BUrl: f.ready0B.getUrl(),
      folderUrls: f.folderUrls,
      phaseStatus: payload.standaloneAuxOnly ? "PHASE_2_READY_FOR_8_PARTS" : "PHASE_1_SPLITTING_OCR",
      checkpointDetail: payload.standaloneAuxOnly
        ? "🎯 Chế độ Chạy Lẻ Chuyên Đề: Đã lưu nguồn chuyên đề vào 0A & 0B ➔ Sẵn sàng chạy thẳng Bước 5–6!"
        : "✅ Đã lưu nguồn phụ vào 0A & 0B. Đang chạy OCR từng mẻ nhỏ...",
      totalPdfParts: Number(payload.totalPdfParts || oldJob.totalPdfParts || 1),
      completedPdfParts: isResume ? (oldJob.completedPdfParts || []) : [],
      auxFileIds: savedFileIds,
      auxFileUrls: savedFileUrls,
      fullOcrFileId: isResume ? (oldJob.fullOcrFileId || "") : "",
      candidateFileIds: isResume ? (oldJob.candidateFileIds || {}) : {},
      completedCandidates: isResume ? (oldJob.completedCandidates || {}) : {},
      lockedFileIds: isResume ? (oldJob.lockedFileIds || {}) : {},
      assignedAccSlot: "",
      assignedWorkerId: "",
      notebookUrl: "",
      claimTimestamp: 0,
      updatedAt: Date.now()
    };

    idx[f.unitKey] = jobObj;
    saveJobsIndex_(idx);
    syncJobToMonitorSheet_(jobObj);

    return { status: "success", jobKey: f.unitKey, completedPdfParts: jobObj.completedPdfParts, unitFolderUrl: jobObj.unitFolderUrl, folderUrls: f.folderUrls, folderIds: f.folderIds, auxFileUrls: savedFileUrls };
  } finally {
    lock.releaseLock();
  }
}

var VISION_OCR_PROMPT_FAST_ =
  "Transcribe ALL visible English and Vietnamese text in this worksheet/exam page with 100% fidelity.\n" +
  "STRICT LAYOUT & EXAM RULES (ELT MASTER V3):\n" +
  "1. UNDERLINED LETTERS (PHONETICS / STRESS / ERROR IDENTIFICATION): Whenever specific letter(s) or word(s) are underlined in the image, ALWAYS wrap the EXACT underlined characters in HTML <u>...</u> tags (example: `1. A. h<u>ea</u>d   B. br<u>ea</u>d   C. m<u>ea</u>t   D. d<u>ea</u>d`). NEVER drop underlines.\n" +
  "2. TWO-COLUMN OR 2-PAGE SPREAD: If the image shows a 2-page spread, transcribe the ENTIRE Left Page top-to-bottom FIRST, add a line `--- PAGE BREAK ---`, then transcribe the ENTIRE Right Page top-to-bottom. For 2-column worksheets, read ALL of Column 1 top-to-bottom BEFORE Column 2.\n" +
  "3. MULTIPLE CHOICE ROWS: For horizontal 4-option rows (A, B, C, D on one line), ALWAYS keep all 4 options of the SAME question together on ONE single line (example: `1. A. joyful   B. absent   C. ideal   D. common`). NEVER scramble options column-by-column.\n" +
  "4. BLANKS & WORD-FORM HINTS: Keep every fill-in blank as `______` and keep word-form root hints in parentheses like `(explore)` at their exact position.\n" +
  "5. TABLES & BOXES: Preserve tables strictly using Markdown `| col1 | col2 |` format. Keep word-bank boxes clearly separated.\n" +
  "6. SIGNS, NOTICES & NOISE: Ignore faint diagonal watermarks. If the image is a traffic/safety sign or notice box (even with no words, e.g. prohibited ladder/smoking icon), transcribe all text AND describe the icon concisely in brackets like `[Biển báo: cấm trèo thang]`. Output `[NO_TEXT]` ONLY for pure decorative clip-art/borders.\n" +
  "7. Output ONLY the clean transcribed text. No intro, no markdown fences, no commentary.";

function parseVisionOcrResponseText_(resp, requestedModel) {
  if (!resp || resp.getResponseCode() !== 200) {
    return {
      ok: false, text: "", code: resp ? resp.getResponseCode() : 0,
      modelVersion: requestedModel || "", finishReason: "", truncated: false,
      hasUnderline: false, hasTable: false
    };
  }
  try {
    var d = JSON.parse(resp.getContentText() || "{}");
    var cand = (d.candidates || [])[0] || {};
    var parts = (cand.content || {}).parts;
    var modelVer = String(d.modelVersion || requestedModel || "").trim();
    var finishReason = String(cand.finishReason || "").trim();
    var truncated = (finishReason === "MAX_TOKENS");
    if (!Array.isArray(parts)) {
      return { ok: false, text: "", code: 200, modelVersion: modelVer, finishReason: finishReason, truncated: truncated, hasUnderline: false, hasTable: false };
    }
    var cleanParts = parts.filter(function(p) { return !p.thought && p.text; });
    var vTxt = cleanOcrText_((cleanParts.length ? cleanParts : parts).map(function(p) { return p.text || ""; }).join(""));
    if (/^\[?\s*NO[_\s-]?TEXT\s*\]?$/i.test(vTxt)) {
      return { ok: true, noText: true, text: "", code: 200, modelVersion: modelVer, finishReason: finishReason, truncated: false, hasUnderline: false, hasTable: false };
    }
    if (vTxt.length > 3) {
      return {
        ok: true, noText: false, text: vTxt, code: 200,
        modelVersion: modelVer, finishReason: finishReason, truncated: truncated,
        hasUnderline: /<u>[^<]+<\/u>/i.test(vTxt),
        hasTable: /\|[^|\n]+\|/.test(vTxt)
      };
    }
  } catch (e) {}
  return { ok: false, text: "", code: 200, modelVersion: requestedModel || "", finishReason: "", truncated: false, hasUnderline: false, hasTable: false };
}

function pickBestOcrModelForKey_(kObj, preferredModel) {
  var pref = String(preferredModel || "").trim();
  if (pref && pref.indexOf("groq:") !== 0) return pref;
  if (kObj && kObj.ocrModel) return kObj.ocrModel;
  var fm = String((kObj && kObj.fastModel) || "").trim();
  if (fm && /lite|flash/i.test(fm) && !/helium|hydrogen|pro|carbon|neon/i.test(fm)) return fm;
  return "gemini-3.1-flash-lite";
}

function ocrSinglePageViaGroqVision_(pageObj, groqKeys, preferredGroqModel, startOffset) {
  if (!groqKeys || !groqKeys.length || !pageObj || !pageObj.base64) {
    return { ok: false, text: "", code: 0, error: "Không có Groq Vision Key", modelVersion: "", truncated: false, hasUnderline: false, hasTable: false };
  }
  var mime = pageObj.mimeType || "image/jpeg";
  var dataUrl = "data:" + mime + ";base64," + pageObj.base64;
  var defaultVis = ["meta-llama/llama-4-scout-17b-16e-instruct", "meta-llama/llama-4-maverick-17b-128e-instruct"];
  var maxTries = Math.min(groqKeys.length, 3);
  var lastErr = "Groq Vision lỗi";
  var lastCode = 0;

  for (var s = 0; s < maxTries; s++) {
    var g = groqKeys[(Number(startOffset || 0) + s) % groqKeys.length];
    var mList = [];
    if (preferredGroqModel) mList.push(preferredGroqModel);
    if (g.groqVisionModel && mList.indexOf(g.groqVisionModel) === -1) mList.push(g.groqVisionModel);
    defaultVis.forEach(function(m) { if (mList.indexOf(m) === -1) mList.push(m); });

    for (var mi = 0; mi < Math.min(2, mList.length); mi++) {
      var mId = mList[mi];
      var t0 = Date.now();
      try {
        var resp = UrlFetchApp.fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "post",
          contentType: "application/json",
          headers: { Authorization: "Bearer " + g.key },
          payload: JSON.stringify({
            model: mId,
            messages: [{
              role: "user",
              content: [
                { type: "text", text: VISION_OCR_PROMPT_FAST_ },
                { type: "image_url", image_url: { url: dataUrl } }
              ]
            }],
            temperature: 0,
            max_tokens: 4096
          }),
          muteHttpExceptions: true
        });
        lastCode = resp.getResponseCode();
        var body = resp.getContentText() || "";
        var data = {};
        try { data = JSON.parse(body); } catch (eJ) {}
        if (lastCode === 200 && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
          var vTxt = cleanOcrText_(String(data.choices[0].message.content || ""));
          var isNoTxt = /^\[?\s*NO[_\s-]?TEXT\s*\]?$/i.test(vTxt);
          var fr = String(data.choices[0].finish_reason || "stop").toUpperCase();
          return {
            ok: true,
            noText: isNoTxt,
            text: isNoTxt ? "" : vTxt,
            code: 200,
            modelVersion: "groq:" + mId,
            usedKeyIndex: (typeof g.uiIndex === "number") ? g.uiIndex : s,
            usedEndpoint: "groq",
            latencyMs: Date.now() - t0,
            finishReason: fr,
            truncated: fr === "LENGTH",
            hasUnderline: /<u>[^<]+<\/u>/i.test(vTxt),
            hasTable: /\|[^|\n]+\|/.test(vTxt)
          };
        }
        lastErr = (data.error && data.error.message) ? data.error.message : ("HTTP " + lastCode);
        if (lastCode === 401 || lastCode === 403 || lastCode === 429 || lastCode === 413) break;
      } catch (eNet) {
        lastErr = eNet.message || String(eNet);
        break;
      }
    }
  }
  return { ok: false, text: "", code: lastCode, error: lastErr.slice(0, 140), modelVersion: "", truncated: false, hasUnderline: false, hasTable: false };
}

function buildVisionOcrFetchReq_(kObj, mime, b64, useNoThink, preferredModel) {
  var model = pickBestOcrModelForKey_(kObj, preferredModel);
  var ep = kObj.endpointType || "aistudio";
  var genCfg = { temperature: 0, maxOutputTokens: 4096 };
  if (useNoThink && !/gemini-2\.0/i.test(model)) genCfg.thinkingConfig = { thinkingBudget: 0 };
  return {
    url: buildGeminiEndpointUrl_(kObj.key, model, ep),
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: VISION_OCR_PROMPT_FAST_ }, { inlineData: { mimeType: mime, data: b64 } }] }],
      generationConfig: genCfg
    }),
    muteHttpExceptions: true
  };
}

function ocrSingleImageBlob_(imgBlob, fileName, apiKeys, startOffset) {
  var keys = (Array.isArray(apiKeys) ? apiKeys : []).map(function(x) {
    return (typeof x === "string") ? { key: x } : x;
  }).filter(function(x) { return x && x.key && x.key.indexOf("gsk_") !== 0; });
  if (keys.length) {
    var b64 = Utilities.base64Encode(imgBlob.getBytes());
    var mime = imgBlob.getContentType() || "image/png";
    var offset = Number(startOffset || 0) % keys.length;
    var maxKeyTries = Math.min(keys.length, 3);
    for (var step = 0; step < maxKeyTries; step++) {
      var kObj = keys[(offset + step) % keys.length];
      var isV = kObj.key.indexOf("AQ.") === 0;
      var model = kObj.fastModel || "gemini-3-flash-preview";
      var eps = [];
      if (kObj.endpointType) eps.push(kObj.endpointType);
      (isV ? ["aistudio", "vertex", "vertex_v1beta1"] : ["aistudio", "vertex"]).forEach(function(ep) {
        if (eps.indexOf(ep) === -1) eps.push(ep);
      });
      var epLimit = kObj.endpointType ? 1 : eps.length;
      for (var e = 0; e < epLimit; e++) {
        try {
          var req = buildVisionOcrFetchReq_({ key: kObj.key, fastModel: model, endpointType: eps[e] }, mime, b64, true);
          var resp = UrlFetchApp.fetch(req.url, req);
          if (resp.getResponseCode() === 400) {
            var req2 = buildVisionOcrFetchReq_({ key: kObj.key, fastModel: model, endpointType: eps[e] }, mime, b64, false);
            resp = UrlFetchApp.fetch(req2.url, req2);
          }
          var parsed = parseVisionOcrResponseText_(resp);
          if (parsed.ok) return parsed.noText ? "" : parsed.text;
        } catch (err) {}
      }
    }
  }
  if (typeof Drive !== "undefined" && Drive.Files) {
    return convertPdfBlobViaDriveOcr_(imgBlob, fileName);
  }
  throw new Error("Không thể OCR ảnh " + fileName + " — cần ít nhất 1 API Key sống hoặc bật Drive API!");
}
function handleUploadPdfChunk_(payload) {
  var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName);
  var partIndex = Number(payload.partIndex || 1);
  var totalParts = Number(payload.totalParts || 1);
  var pageRangeLabel = String(payload.pageRangeLabel || ("P" + partIndex)).trim();
  var forceDriveOcr = Boolean(payload.forceDriveOcr);
  var deferFinalize = Boolean(payload.deferFinalize); // true nếu còn bước OCR ảnh nhúng trong .docx
  var prefix = "[" + f.unitKey + "]_";

  var pdfName = prefix + "01_SRC_UNIT_PART_" + Utilities.formatString("%02d", partIndex) + "_" + pageRangeLabel + ".pdf";
  var txtName = prefix + "01_SRC_UNIT_PART_" + Utilities.formatString("%02d", partIndex) + "_" + pageRangeLabel + "_OCR.txt";

  var ocrText = cleanOcrText_(payload.preExtractedText || "");
  var ocrMethod = "Text Layer";

  if (payload.base64Data) {
    var bytes = Utilities.base64Decode(payload.base64Data);
    var pdfBlob = Utilities.newBlob(bytes, MimeType.PDF, pdfName);
    var oldIter = f.raw0A.getFilesByName(pdfName);
    while (oldIter.hasNext()) oldIter.next().setTrashed(true);
    f.raw0A.createFile(pdfBlob);

    if (forceDriveOcr || ocrText.length < 150) {
      var driveTxt = convertPdfBlobViaDriveOcr_(pdfBlob, pdfName);
      if (driveTxt && driveTxt.length >= ocrText.length * 0.6) {
        ocrText = driveTxt;
        ocrMethod = "Google Drive OCR (Full Text + Images)";
      } else if (driveTxt) {
        ocrText = ocrText + "\n\n=== [BỔ SUNG OCR ẢNH] ===\n" + driveTxt;
        ocrMethod = "Hybrid Text + Drive OCR";
      }
    }
  }

  var banner = "====================================================================\n" +
    "NGUỒN CHÍNH: " + f.unitKey + " | PHẦN " + partIndex + "/" + totalParts + " (" + pageRangeLabel + ")\n" +
    "KHỐI: " + f.gradeCode + " | TRẦN TỪ VỰNG: " + ELT_V2.GRADES[f.gradeCode].targetCeiling + "\n" +
    "====================================================================\n\n";

  // Chỉ ghi file PART tạm khi có nhiều phần (>1) hoặc còn chờ ghép ảnh OCR; nếu 1 phần duy nhất thì ghi thẳng FULL_OCR để không bị trùng 2 file!
  if (totalParts === 1 && !deferFinalize) {
    var fullSingle = upsertTextFile_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt", banner + ocrText);
    var oldPartsIt = f.ready0B.getFiles();
    while (oldPartsIt.hasNext()) {
      var pfOld = oldPartsIt.next();
      if (pfOld.getName().indexOf(prefix + "01_SRC_UNIT_PART_") === 0) pfOld.setTrashed(true);
    }
    return finalizeUnitOcrRecord_(f, totalParts, partIndex, fullSingle.id, ocrMethod, ocrText.length);
  } else {
    upsertTextFile_(f.ready0B, txtName, banner + ocrText);
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var idx = getJobsIndex_(false);
    var jobObj = idx[f.unitKey] || {
      jobKey: f.unitKey, gradeCode: f.gradeCode, unitName: f.safeUnit,
      targetCeiling: ELT_V2.GRADES[f.gradeCode].targetCeiling,
      unitFolderUrl: f.unitFolder.getUrl(), completedPdfParts: [], candidateFileIds: {}, completedCandidates: {}
    };
    if (!Array.isArray(jobObj.completedPdfParts)) jobObj.completedPdfParts = [];
    if (jobObj.completedPdfParts.indexOf(partIndex) === -1) jobObj.completedPdfParts.push(partIndex);
    jobObj.completedPdfParts.sort(function(a, b) { return a - b; });
    jobObj.totalPdfParts = totalParts;
    jobObj.updatedAt = Date.now();

    if (!deferFinalize && jobObj.completedPdfParts.length >= totalParts) {
      var mergedId = mergeAllPartTxtIntoSingleFullOcr_(f, prefix);
      try { buildAndSaveSmartVocabRadar_(f, prefix, f.gradeCode); } catch (eRad) {}
      jobObj.fullOcrFileId = mergedId;
      jobObj.phaseStatus = "PHASE_1_WAITING_NLM";
      jobObj.checkpointDetail = "✅ Đủ " + totalParts + "/" + totalParts + " phần OCR + Smart Radar 0B! Sẵn sàng Bóc 3 Danh Sách AI.";
      CacheService.getScriptCache().put(ELT_V2.CACHE_WAKEUP_TS, String(Date.now()), 21600);
      syncJobToMonitorSheet_(jobObj);
    } else {
      jobObj.phaseStatus = "PHASE_1_SPLITTING_OCR";
      jobObj.checkpointDetail = deferFinalize
        ? "🖼️ Đã lưu text gốc — đang tiến hành OCR các hình ảnh nhúng trong tài liệu..."
        : ("⏳ Xong phần " + jobObj.completedPdfParts.length + "/" + totalParts + " (" + pageRangeLabel + " • " + ocrMethod + ")");
    }
    idx[f.unitKey] = jobObj;
    saveJobsIndex_(idx);
    return { status: "success", jobKey: f.unitKey, partIndex: partIndex, totalParts: totalParts, ocrMethod: ocrMethod, charsCount: ocrText.length, phaseStatus: jobObj.phaseStatus };
  } finally {
    lock.releaseLock();
  }
}

function stripRepeatedOcrNoiseLines_(rawText) {
  var text = String(rawText || "").replace(/\r\n/g, "\n");
  var lines = text.split("\n");
  var freq = {};
  var watermarkRe = /(?:^|\s)(?:zalo\s*[:.-]?\s*0?\d{8,}|(?:sdt|đt|hotline|liên hệ|lh)\s*[:.-]?\s*0\d{8,}|facebook\.com\/|fb\.com\/|dreamstime|shutterstock|vectorstock|istockphoto|alamy|gettyimages|bản quyền thuộc|sưu tầm và biên soạn|tài liệu lưu hành nội bộ|mua bản word|nhóm giáo viên)/i;
  var pageNumRe = /^\s*(?:[-—–•*]*\s*)?(?:page|trang|tr\.?)\s*\d{1,3}(?:\s*\/\s*\d{1,3})?\s*(?:[-—–•*]*)?$/i;

  lines.forEach(function(ln) {
    var t = ln.trim();
    if (!t || t.length < 8 || t.length > 95) return;
    if (/^(?:===|---|\||\d+[.)]|Q\d|[A-D][.)]|Exercise|Part|Unit|Test\s+\d)/i.test(t)) return;
    var norm = t.toLowerCase().replace(/\d+/g, "#").replace(/\s+/g, " ");
    freq[norm] = (freq[norm] || 0) + 1;
  });

  var removedCount = 0;
  var cleaned = [];
  lines.forEach(function(ln) {
    var t = ln.trim();
    if (!t) { cleaned.push(""); return; }
    if (pageNumRe.test(t) || watermarkRe.test(t)) { removedCount++; return; }
    if (t.length >= 8 && t.length <= 95 && !/^(?:===|---|\||\d+[.)]|Q\d|[A-D][.)]|Exercise|Part|Unit|Test\s+\d)/i.test(t)) {
      var norm = t.toLowerCase().replace(/\d+/g, "#").replace(/\s+/g, " ");
      if (freq[norm] >= 3) { removedCount++; return; }
    }
    cleaned.push(ln);
  });
  return { text: cleaned.join("\n").replace(/\n{3,}/g, "\n\n").trim(), removedCount: removedCount };
}

function mergeAllPartTxtIntoSingleFullOcr_(f, prefix) {
  var partFiles = [];
  var batchTxtFiles = [];
  var imgFiles = [];
  var it = f.ready0B.getFiles();
  while (it.hasNext()) {
    var file = it.next();
    var nm = file.getName();
    if (nm.indexOf(prefix + "01_OCR_BATCH_") === 0 && /\.txt$/i.test(nm)) batchTxtFiles.push(file);
    else if (nm.indexOf(prefix + "01_SRC_UNIT_PART_") === 0) partFiles.push(file);
    else if (nm.indexOf(prefix + "01_IMG_OCR_BATCH_") === 0) imgFiles.push(file);
  }
  if (batchTxtFiles.length) {
    batchTxtFiles.sort(function(a, b) { return a.getName().localeCompare(b.getName(), "vi", { numeric: true }); });
    var rawMergedBatch = batchTxtFiles.map(function(bf) { return bf.getBlob().getDataAsString("UTF-8"); }).join("\n\n");
    var cleanedBatch = stripRepeatedOcrNoiseLines_(rawMergedBatch);
    var fullBatchFile = upsertTextFile_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt", cleanedBatch.text);
    if (cleanedBatch.removedCount > 0) {
      appendSysLog_("CLEANER", f.unitKey, "🧹 Tự lọc bỏ " + cleanedBatch.removedCount + " dòng header/footer/watermark lặp trong OCR.");
    }
    return fullBatchFile.id;
  }
  partFiles.sort(function(a, b) { return a.getName().localeCompare(b.getName(), "vi", { numeric: true }); });
  imgFiles.sort(function(a, b) { return a.getName().localeCompare(b.getName(), "vi", { numeric: true }); });

  var mainText = partFiles.map(function(pf) { return pf.getBlob().getDataAsString("UTF-8"); }).join("\n\n");

  // Bóc từng khối ảnh đã OCR thành bản đồ { "image1.png": "nội dung OCR..." }
  var imgMap = {};
  var leftoverBlocks = [];
  imgFiles.forEach(function(imf) {
    var content = imf.getBlob().getDataAsString("UTF-8") || "";
    var parts = content.split(/(?==== \[OCR HÌNH ẢNH: )/);
    parts.forEach(function(blk) {
      var trimmed = blk.trim();
      if (!trimmed) return;
      var m = trimmed.match(/^=== \[OCR HÌNH ẢNH:\s*([^\]]+)\]\s*===/);
      if (m && m[1]) imgMap[m[1].trim()] = trimmed;
      else leftoverBlocks.push(trimmed);
    });
  });

  // Thay thế [[IMG_PLACEHOLDER:imageX.png]] ngay tại vị trí xuất hiện thật trong Word
  var usedKeys = {};
  mainText = mainText.replace(/\[\[IMG_PLACEHOLDER:([^\]]+)\]\]/g, function(full, imgName) {
    var key = String(imgName || "").trim();
    if (imgMap[key]) {
      usedKeys[key] = true;
      return "\n" + imgMap[key] + "\n";
    }
    return "";
  });

  // Những ảnh chưa có placeholder (nếu có) gắn thêm theo đúng thứ tự số tự nhiên
  Object.keys(imgMap).sort(function(a, b) { return a.localeCompare(b, "en", { numeric: true }); }).forEach(function(k) {
    if (!usedKeys[k]) leftoverBlocks.push(imgMap[k]);
  });

  var finalText = mainText;
  if (leftoverBlocks.length) {
    finalText += "\n\n====================================================================\nNỘI DUNG OCR CÁC HÌNH ẢNH BỔ SUNG\n====================================================================\n\n" + leftoverBlocks.join("\n\n");
  }

  var fullFile = upsertTextFile_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt", finalText);
  partFiles.concat(imgFiles).forEach(function(tmp) { try { tmp.setTrashed(true); } catch (e) {} });
  return fullFile.id;
}
// ================= SMART VOCAB RADAR ENGINE (GIAI ĐOẠN 1 — TIỀN LỌC TOÁN HỌC & TÍN HIỆU ĐỀ THI) =================
function radarLightStem_(w) {
  var s = String(w || "").toLowerCase();
  if (s.length <= 4) return s;
  if (/ies$/.test(s) && s.length > 5) return s.slice(0, -3) + "y";
  if (/ing$/.test(s) && s.length > 6 && !/(?:thing|bring|string|spring|during|morning|evening|building|meaning|feeling|wedding|ceiling)$/.test(s)) {
    var b = s.slice(0, -3);
    if (/([bcdfghjklmnpqrstvwxyz])\1$/.test(b)) b = b.slice(0, -1);
    return b;
  }
  if (/ed$/.test(s) && s.length > 5 && !/(?:bed|red|fed|led|wed|shed|speed|need|feed|seed|indeed|hundred|thousand|sacred|naked|wicked)$/.test(s)) {
    var b2 = s.slice(0, -2);
    if (/([bcdfghjklmnpqrstvwxyz])\1$/.test(b2)) b2 = b2.slice(0, -1);
    return b2;
  }
  if (/(?:shes|ches|xes|zes|sses)$/.test(s) && s.length > 5) return s.slice(0, -2);
  if (/s$/.test(s) && !/(?:ss|us|is|ous|ics)$/.test(s) && s.length > 4) return s.slice(0, -1);
  return s;
}

function radarTermKey_(raw) {
  var s = String(raw || "").toLowerCase()
    .replace(/\*/g, "")
    .replace(/\(.*?\)|\[.*?\]/g, " ")
    .replace(/[^a-z\s'-]/g, " ")
    .replace(/\s+/g, " ").trim();
  s = s.replace(/^(?:a|an|the|to|sb|sth|somebody|something)\s+/, "").trim();
  if (!s) return "";
  return s.split(" ").map(radarLightStem_).join(" ");
}

function getRadarStopSets_(gradeCode) {
  var coreList = (
    "a an the and or but so nor for yet if because although though while when where what which who whom whose why how that this these those " +
    "i you he she it we they me him her us them my your his its our their mine yours hers ours theirs myself yourself himself herself itself ourselves themselves " +
    "am is are was were be been being have has had having do does did doing will would shall should can could may might must ought " +
    "in on at to of from with by about into onto out up down off over under above below between among through across against after before during without within upon toward towards near behind beside around along past since until till " +
    "not no yes very really quite too also just only still even again always usually often sometimes never ever already soon yet almost enough much many more most few little less least some any every each all both either neither other another such same own " +
    "here there now then today tomorrow yesterday tonight ago later early late fast slow well better best worse worst away back together " +
    "one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand first second third fourth fifth last next " +
    "monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december " +
    "go went gone get got make made take took taken come came see saw seen know knew known think thought look want give gave given use find found tell told ask work seem feel felt try leave left call say said play live eat ate drink drank walk run ran sit sat stand stood sleep slept read write wrote written speak spoke spoken talk listen watch buy bought sell sold open close start stop begin began end show hear heard help keep kept let put bring brought hold held turn move pay paid meet met learn study teach taught visit travel stay love like hate need hope wish wait send sent spend spent grow grew win won lose lost " +
    "people person man men woman women boy girl child children kid baby family mother mom father dad parent brother sister friend student teacher school class classroom house home room door window table chair desk bed book pen pencil bag paper page " +
    "time day week month year hour minute moment morning afternoon evening night weekend water food name place thing stuff way world life hand eye head face body foot feet heart mind city town village country street road car bus bike train money job game music movie film picture photo story song " +
    "good bad big small large long short tall high low old new young nice fine great right wrong true false easy hard happy sad hot cold warm cool full empty " +
    "mark letter choose circle indicate underline underlined part differ differs differently following passage sentence sentences question questions answer answers blank blanks option options choice choices column table box line lines form forms meaning meanings pronunciation stress sound sounds vowel consonant verb verbs noun nouns adjective adjectives adverb adverbs preposition prepositions phrase phrases grammar vocabulary exercise exercises task activity unit lesson grade test exam practice review key example examples correct incorrect suitable closest opposite rewrite complete fill supply bracket brackets given word words text paragraph paragraphs section"
  ).split(/\s+/);

  var a2Floor = (
    "beautiful wonderful interesting exciting boring important famous popular favourite favorite delicious healthy friendly helpful careful useful colorful colourful quiet noisy clean dirty cheap expensive heavy light strong weak rich poor free busy ready sure sorry glad tired hungry thirsty sick ill afraid angry lucky funny clever smart brave kind polite modern local special common simple main real safe dangerous crowded comfortable convenient enjoyable " +
    "weather season summer winter spring autumn holiday vacation birthday party festival sport football soccer swimming shopping cooking reading travelling traveling hobby computer phone internet television cinema museum library hospital park beach mountain river lake forest garden market restaurant hotel airport station animal tree flower plant fruit vegetable meat fish bread rice milk coffee tea juice"
  ).split(/\s+/);

  var coreMap = {};
  coreList.forEach(function(w) { if (w) coreMap[w] = true; });
  var floorMap = {};
  coreList.forEach(function(w) { if (w) floorMap[w] = true; });
  if (gradeCode === "L8" || gradeCode === "L9") {
    a2Floor.forEach(function(w) { if (w) floorMap[w] = true; });
  }
  return { coreMap: coreMap, floorMap: floorMap };
}

function splitGluedMustText_(raw) {
  var text = String(raw || "").replace(/\r\n/g, "\n");
  return text.split("\n").map(function(line) {
    var ipas = line.match(/\/[^\/\n]{2,55}\//g) || [];
    if (ipas.length < 2) return line;
    var s = line;
    // 1. Tách cụm tiếng Việt (sắc/nặng có thể kèm p/t/c/ch/ng/nh/n/m/i/u/o/y) dính liền từ tiếng Anh trước /IPA/
    s = s.replace(/([áắấéếíóốớúứýạặậẹệịọộợụựỵ](?:ng|nh|ch|[nmpctiuoy])?)([A-Za-z][a-zA-Z'-]{1,28}(?:\s+[a-zA-Z'-]{1,20}){0,3}\s*(?:\((?:n|v|adj|adv|prep|conj|pron|phr\.?\s*v|n\/v|v\/n)\)\s*)?(?:[—–-]\s*)?\/[^\/\n]{2,55}\/)/gi, "$1\n$2");
    // 2. Tách cụm tiếng Việt (ngang/huyền/hỏi/ngã chỉ kèm âm vang ng/nh/n/m/i/u/o/y, tránh ăn nhầm ch/p/t/c)
    s = s.replace(/([àằầảẳẩãẵẫâăèềẻểẽễêìỉĩòồờỏổởõỗỡôơùừủửũữưỳỷỹđ](?:ng|nh|[nmiuoy])?)([A-Za-z][a-zA-Z'-]{1,28}(?:\s+[a-zA-Z'-]{1,20}){0,3}\s*(?:\((?:n|v|adj|adv|prep|conj|pron|phr\.?\s*v|n\/v|v\/n)\)\s*)?(?:[—–-]\s*)?\/[^\/\n]{2,55}\/)/gi, "$1\n$2");
    // 3. Tách cụm có dấu cách sau chữ tiếng Việt trước từ tiếng Anh + (pos)? + /IPA/
    s = s.replace(/([àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ][a-zA-Z]*)\s+([A-Za-z][a-zA-Z'-]{1,28}(?:\s+[a-zA-Z'-]{1,20}){0,3}\s*(?:\((?:n|v|adj|adv|prep|conj|pron|phr\.?\s*v|n\/v|v\/n)\)\s*)?(?:[—–-]\s*)?\/[^\/\n]{2,55}\/)/gi, "$1\n$2");
    return s;
  }).join("\n");
}

function parseRadarMustSet_(mustRaw) {
  var viRe = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  var hdrRe = /^(?:từ vựng|từ loại|phiên âm|nghĩa|stt|no\.?|word|pos|ipa|meaning|example|unit\s*\d*|n|v|adj|adv|prep|phr\.?\s*v|noun|verb|adjective|adverb)$/i;
  var map = {};
  splitGluedMustText_(mustRaw).split(/[\r\n]+/).forEach(function(line) {
    var t = line.trim();
    if (!t || /^(\/|\[|\(|===|#)/.test(t)) return;
    var first = (t.split(/[\t|]+/).filter(Boolean)[0] || t)
      .replace(/^\d+[.)]\s*/, "").replace(/^[-•*]\s*/, "")
      .split(/[(\/:—–]/)[0].replace(/\*/g, "").trim();
    var parts = (first.indexOf(",") !== -1 && !viRe.test(first)) ? first.split(",") : [first];
    parts.forEach(function(p) {
      var clean = p.trim();
      if (!clean || clean.length < 2 || clean.length > 42 || viRe.test(clean) || hdrRe.test(clean)) return;
      if (!/^[a-zA-Z][a-zA-Z0-9\s'-]*[a-zA-Z]$/.test(clean)) return;
      if (clean.split(/\s+/).length > 5) return;
      var k = radarTermKey_(clean);
      if (k) map[k] = clean;
    });
  });
  return map;
}

function parseRadarDoneSet_(doneRaw) {
  var set = {};
  String(doneRaw || "").split(/[\r\n,;|]+/).forEach(function(s) {
    var t = s.trim();
    if (!t || /^#|^===/.test(t)) return;
    var k = radarTermKey_(t);
    if (k.length >= 2) set[k] = true;
  });
  return set;
}

function generateSmartVocabRadarText_(ocrText, mustRaw, doneRaw, wfSrcRaw, gradeCode, unitKey) {
  var stops = getRadarStopSets_(gradeCode);
  var mustMap = parseRadarMustSet_(mustRaw);
  var doneSet = parseRadarDoneSet_(doneRaw);

  var prepSet = {};
  "at in on of for from to with by about into onto out up down off over away after through across against upon towards toward without".split(" ").forEach(function(p) { prepSet[p] = true; });
  var particleSet = {};
  "up down out off away back over on in through around along ahead apart".split(" ").forEach(function(p) { particleSet[p] = true; });
  var prepFirstBlock = {};
  "a an the and or but if as so that this these those it he she they we you i me him her us them my your his its our their is are was were be been being have has had do does did will would can could should may might must not no there here when where what which who why how all some any many much most more less few one two three four five lot lots part kind sort type end front middle top side number piece pair group half rest none both each every either neither other another such same own than then too very just only also still even right left next back well".split(" ").forEach(function(w) { prepFirstBlock[w] = true; });
  var prepPhraseBan = {};
  "want to|need to|have to|has to|had to|used to|going to|able to|like to|love to|try to|decide to|hope to|plan to|learn to|start to|begin to|continue to|seem to|appear to|ask to|tell to|allow to|expect to|wish to|forget to|remember to|agree to|refuse to|manage to|fail to|tend to|prefer to|ought to|go to|went to|come to|came to|get to|got to|return to|move to|walk to|run to|drive to|fly to|travel to|listen to|talk to|speak to|write to|send to|give to|show to|bring to|take to|belong to|according to|due to|thanks to|close to|near to|similar to|because of|instead of|ahead of|out of|in front|at all|for example|for instance|in addition|in general|in fact|in total|of course|at least|at first|at last|at once|by the|in the|on the|of the|to the|for the|with the|from the|at the|go on|come on|come in|go in|go out|come out|come back|go back|get back|sit down|stand up|wake up|get up".split("|").forEach(function(p) { prepPhraseBan[p] = true; });
  var collocBan = {};
  "correct answer|best answer|underlined part|following passage|following sentences|complete sentences|correct form|given words|word form|multiple choice|answer key|blank space|suitable word|closest meaning|opposite meaning|main idea|following questions|letter a|letter b|letter c|letter d|read passage|mark letter|choose word|choose best|circle letter|indicate word|unit five|unit six|unit seven|unit eight|unit nine|grade six|grade seven|grade eight|grade nine|ho chi|chi minh|ha noi|viet nam|da nang|new york|united states".split("|").forEach(function(p) { collocBan[p] = true; });
  var posNoise = { n:1, v:1, adj:1, adv:1, prep:1, conj:1, pron:1, phr:1, c:1, u:1, plural:1, singular:1, optional:1, example:1, not:1, verb:1, noun:1, yes:1, no:1 };

  var rawBody = String(ocrText || "").replace(/\r\n/g, "\n");
  var sections = rawBody.split(/\n(?====\s*\[(?:TRANG|OCR HÌNH ẢNH)[^\]]*\]\s*===|---\s*PAGE\s*BREAK\s*---)/i).filter(function(x) { return x.trim().length > 20; });
  if (sections.length < 3) {
    var allLines = rawBody.split("\n").filter(function(x) { return x.trim().length > 0; });
    sections = [];
    for (var li = 0; li < allLines.length; li += 35) sections.push(allLines.slice(li, li + 35).join("\n"));
  }
  var totalSections = Math.max(1, sections.length);

  var wfMap = {};     // stem -> { label, signalHits, wfSrcHits, variants:{}, secs:{} }
  var prepMap = {};   // key  -> { phrase, freq, blankHits, secs:{} }
  var collocMap = {}; // key  -> { phrase, freq, blankHits, hyphen, secs:{} }
  var uniMap = {};    // stem -> { forms:{}, freq, lowerSeen, capMidOnly, blankHits, secs:{} }

  var rubricRe = /\b(?:mark\s+the\s+letter|choose\s+the\s+(?:best|correct|word\s+whose|letter)|circle\s+the\s+(?:letter|best|correct)|indicate\s+the\s+(?:word|correct|most\s+suitable)|read\s+the\s+following\s+passage|complete\s+(?:each|the\s+following)\s+sentence|fill\s+in\s+(?:each|the)\s+blank|rewrite\s+the\s+sentence|give\s+the\s+correct\s+form|supply\s+the\s+correct\s+form|put\s+the\s+(?:verbs?|words?)\s+in\s+brackets)\b/i;
  var phonStartRe = /\b(?:phonetics|pronunciation|primary\s+stress|main\s+stress|differs?\s+from\s+the\s+other\s+three\s+in\s+(?:pronunciation|the\s+position\s+of))\b/i;
  var phonEndRe = /\b(?:vocabulary|grammar|word\s*form|reading|writing|speaking|listening|closest\s+in\s+meaning|opposite\s+in\s+meaning|communication|use\s+of\s+english|sentence\s+transformation|cloze|matching)\b/i;
  var mcq4SingleRe = /^\s*(?:Q?\d{1,2}[.)]\s*)?A\.\s*[a-zA-Z'-]{2,18}\s+B\.\s*[a-zA-Z'-]{2,18}\s+C\.\s*[a-zA-Z'-]{2,18}\s+D\.\s*[a-zA-Z'-]{2,18}\s*$/;

  var skippedPhonLines = 0, skippedRubricLines = 0;

  // 1. Quét tín hiệu từ nguồn 04_WORDFORM_SOURCE.txt (nếu giáo viên nạp riêng)
  String(wfSrcRaw || "").split("\n").forEach(function(ln) {
    var t = ln.trim();
    if (!t || /^===/.test(t)) return;
    var mParen = t.match(/\(([a-zA-Z]{3,18})\)/g) || [];
    mParen.forEach(function(mp) {
      var w = mp.slice(1, -1).toLowerCase();
      if (posNoise[w] || stops.coreMap[w]) return;
      var st = radarLightStem_(w);
      if (doneSet[st]) return;
      if (!wfMap[st]) wfMap[st] = { label: w, signalHits: 0, wfSrcHits: 0, variants: {}, secs: {} };
      wfMap[st].wfSrcHits += 2;
      wfMap[st].variants[w] = true;
    });
    var headM = t.match(/^(?:\d+[.)]\s*|\|\s*\d+\s*\|\s*)([a-zA-Z]{3,18})\b/);
    if (headM) {
      var hw = headM[1].toLowerCase();
      if (!posNoise[hw] && !stops.coreMap[hw]) {
        var hst = radarLightStem_(hw);
        if (!doneSet[hst]) {
          if (!wfMap[hst]) wfMap[hst] = { label: hw, signalHits: 0, wfSrcHits: 0, variants: {}, secs: {} };
          wfMap[hst].wfSrcHits += 3;
          wfMap[hst].variants[hw] = true;
        }
      }
    }
  });

  // 2. Quét từng đoạn/trang trong toàn văn OCR
  sections.forEach(function(secText, secIdx) {
    var inPhon = false;
    secText.split("\n").forEach(function(rawLine) {
      var line = rawLine.trim();
      if (!line || /^===|^---/.test(line)) return;
      if (phonStartRe.test(line)) { inPhon = true; skippedRubricLines++; return; }
      if (phonEndRe.test(line) && line.length < 110) { inPhon = false; }
      if (rubricRe.test(line)) { skippedRubricLines++; return; }
      if (inPhon || mcq4SingleRe.test(line)) { skippedPhonLines++; return; }

      var hasBlank = /_{2,}|\.{4,}/.test(line);

      // (a) Tín hiệu Word Form trong ngoặc đơn `(word)` cạnh chỗ trống hoặc cuối câu
      var pMatches = line.match(/\(([a-zA-Z]{3,18})\)/g) || [];
      pMatches.forEach(function(mp) {
        var w = mp.slice(1, -1).toLowerCase();
        if (posNoise[w] || stops.coreMap[w]) return;
        var st = radarLightStem_(w);
        if (doneSet[st]) return;
        if (!wfMap[st]) wfMap[st] = { label: w, signalHits: 0, wfSrcHits: 0, variants: {}, secs: {} };
        wfMap[st].signalHits += (hasBlank ? 3 : 1);
        wfMap[st].variants[w] = true;
        wfMap[st].secs[secIdx] = true;
      });

      // (b) Tách token giữ vị trí đầu câu để lọc Tên riêng (Proper Nouns)
      var cleanLine = line.replace(/\([a-zA-Z\s\/.,-]{1,22}\)/g, " ").replace(/https?:\/\/\S+/g, " ");
      var rawTokens = cleanLine.match(/[A-Za-z]+(?:-[A-Za-z]+)*/g) || [];
      var words = [];

      for (var ti = 0; ti < rawTokens.length; ti++) {
        var tok = rawTokens[ti];
        var low = tok.toLowerCase();
        var isHyphen = tok.indexOf("-") !== -1;
        var isTitle = /^[A-Z][a-z]{2,}$/.test(tok);
        var isLower = /^[a-z]+(?:-[a-z]+)*$/.test(tok);
        words.push({ raw: tok, low: low, isHyphen: isHyphen, isTitle: isTitle, isLower: isLower, idx: ti });

        if (isHyphen && low.length >= 5 && !doneSet[radarTermKey_(low)]) {
          var hk = radarTermKey_(low);
          if (hk && !collocBan[low]) {
            if (!collocMap[hk]) collocMap[hk] = { phrase: low, freq: 0, blankHits: 0, hyphen: true, secs: {} };
            collocMap[hk].freq++;
            if (hasBlank) collocMap[hk].blankHits++;
            collocMap[hk].secs[secIdx] = true;
          }
          continue;
        }
        if (low.length < 4 || stops.coreMap[low]) continue;
        var stU = radarLightStem_(low);
        if (doneSet[stU]) continue;
        if (!uniMap[stU]) uniMap[stU] = { forms: {}, freq: 0, lowerSeen: false, capMidCount: 0, blankHits: 0, secs: {} };
        var rec = uniMap[stU];
        rec.freq++;
        rec.forms[low] = (rec.forms[low] || 0) + 1;
        rec.secs[secIdx] = true;
        if (hasBlank) rec.blankHits++;
        if (isLower) rec.lowerSeen = true;
        else if (isTitle && ti > 0) rec.capMidCount++;
      }

      // (c) Quét cụm Prep / Phrasal Verbs (2 từ & 3 từ) và Collocations (2 từ)
      for (var wi = 0; wi < words.length - 1; wi++) {
        var w1 = words[wi], w2 = words[wi + 1], w3 = words[wi + 2];
        if (w1.low.length < 2 || w2.low.length < 2) continue;

        // 3-word Phrasal Verb / Fixed Prep (VD: come up with, keep away from, give priority to, learn by rote)
        if (w3 && !prepFirstBlock[w1.low] && w1.low.length >= 3) {
          var is3Phr = (particleSet[w2.low] && prepSet[w3.low]) ||
            (w1.low === "take" && (w2.low === "part" || w2.low === "care" || w2.low === "advantage" || w2.low === "pride") && prepSet[w3.low]) ||
            (w1.low === "pay" && w2.low === "attention" && w3.low === "to") ||
            (w1.low === "give" && w2.low === "priority" && w3.low === "to") ||
            (w1.low === "make" && (w2.low === "use" || w2.low === "fun" || w2.low === "sense") && prepSet[w3.low]) ||
            (w1.low === "keep" && w2.low === "in" && w3.low === "touch") ||
            (w1.low === "learn" && w2.low === "by" && (w3.low === "rote" || w3.low === "heart"));
          if (is3Phr) {
            var p3 = w1.low + " " + w2.low + " " + w3.low;
            var k3 = radarTermKey_(p3);
            if (k3 && !doneSet[k3]) {
              var fmt3 = [
                w1.low,
                (particleSet[w2.low] || prepSet[w2.low]) ? w2.low.toUpperCase() : w2.low,
                (particleSet[w3.low] || prepSet[w3.low]) ? w3.low.toUpperCase() : w3.low
              ].join(" ");
              if (!prepMap[k3]) prepMap[k3] = { phrase: fmt3, freq: 0, blankHits: 0, secs: {} };
              prepMap[k3].freq += 2;
              if (hasBlank) prepMap[k3].blankHits++;
              prepMap[k3].secs[secIdx] = true;
            }
          }
        }

        // 2-word Prep / Phrasal Verb (VD: aware OF, cope WITH, put UP, distract FROM, BY chance)
        var is2Prep = (!prepFirstBlock[w1.low] && w1.low.length >= 3 && prepSet[w2.low] && !w1.isTitle) ||
          (w1.low === "by" && /^(?:chance|heart|rote|mistake|accident)$/.test(w2.low));
        if (is2Prep) {
          var raw2 = w1.low + " " + w2.low;
          if (!prepPhraseBan[raw2]) {
            var k2 = radarTermKey_(raw2);
            if (k2 && !doneSet[k2]) {
              var fmt2 = (w1.low === "by") ? ("BY " + w2.low) : (w1.low + " " + w2.low.toUpperCase());
              if (!prepMap[k2]) prepMap[k2] = { phrase: fmt2, freq: 0, blankHits: 0, secs: {} };
              prepMap[k2].freq++;
              if (hasBlank) prepMap[k2].blankHits++;
              prepMap[k2].secs[secIdx] = true;
            }
          }
        }

        // 2-word Content Collocation (VD: coral reef, tribal dance, soft skill, local specialty)
        if (!stops.coreMap[w1.low] && !stops.coreMap[w2.low] && w1.low.length >= 3 && w2.low.length >= 3 && !(w1.isTitle && w2.isTitle)) {
          var bg = w1.low + " " + w2.low;
          if (!collocBan[bg]) {
            var bk = radarTermKey_(bg);
            if (bk && !doneSet[bk]) {
              if (!collocMap[bk]) collocMap[bk] = { phrase: bg, freq: 0, blankHits: 0, hyphen: false, secs: {} };
              collocMap[bk].freq++;
              if (hasBlank) collocMap[bk].blankHits++;
              collocMap[bk].secs[secIdx] = true;
            }
          }
        }
      }
    });
  });

  // 3. Bổ sung vào rổ Word Form những họ từ có >= 2 biến thể hình thái thực tế trong OCR
  Object.keys(uniMap).forEach(function(st) {
    var u = uniMap[st];
    var formNames = Object.keys(u.forms);
    var disp = Object.keys(u.secs).length;
    if (formNames.length >= 2 && disp >= 2 && !stops.floorMap[st] && (u.lowerSeen || u.capMidCount === 0)) {
      if (!wfMap[st]) wfMap[st] = { label: formNames[0], signalHits: 0, wfSrcHits: 0, variants: {}, secs: {} };
      formNames.forEach(function(fn) { wfMap[st].variants[fn] = true; });
      Object.keys(u.secs).forEach(function(si) { wfMap[st].secs[si] = true; });
    }
  });

  // 4. Chấm điểm Exam-ROI & Xếp hạng 4 nhóm Radar
  var wfList = Object.keys(wfMap).map(function(st) {
    var x = wfMap[st], vars = Object.keys(x.variants), disp = Object.keys(x.secs).length;
    var isMust = Boolean(mustMap[st]);
    var score = (isMust ? 60 : 0) + (x.wfSrcHits * 8) + (x.signalHits * 6) + (vars.length * 4) + (disp * 3);
    return { key: st, label: (mustMap[st] || x.label).toUpperCase() + (isMust ? "*" : ""), vars: vars.slice(0, 5), sig: x.signalHits + x.wfSrcHits, disp: disp, score: score };
  }).sort(function(a, b) { return b.score - a.score; }).slice(0, 30);

  var prepList = Object.keys(prepMap).map(function(k) {
    var x = prepMap[k], disp = Object.keys(x.secs).length, isMust = Boolean(mustMap[k]);
    var score = (isMust ? 60 : 0) + (disp * 5) + (x.freq * 2) + (x.blankHits * 3);
    return { key: k, label: x.phrase + (isMust ? "*" : ""), freq: x.freq, disp: disp, score: score, keep: isMust || x.freq >= 2 || x.blankHits > 0 };
  }).filter(function(x) { return x.keep; }).sort(function(a, b) { return b.score - a.score; }).slice(0, 30);

  var collocList = Object.keys(collocMap).map(function(k) {
    var x = collocMap[k], disp = Object.keys(x.secs).length, isMust = Boolean(mustMap[k]);
    var score = (isMust ? 60 : 0) + (disp * 5) + (x.freq * 2) + (x.blankHits * 3) + (x.hyphen ? 5 : 0);
    return { key: k, label: x.phrase.toUpperCase() + (isMust ? "*" : ""), freq: x.freq, disp: disp, score: score, keep: isMust || x.freq >= 2 || x.hyphen };
  }).filter(function(x) { return x.keep; }).sort(function(a, b) { return b.score - a.score; }).slice(0, 40);

  var uniList = Object.keys(uniMap).map(function(st) {
    var u = uniMap[st], disp = Object.keys(u.secs).length, isMust = Boolean(mustMap[st]);
    if (!isMust && !u.lowerSeen && u.capMidCount > 0) return null; // Chặn Tên riêng
    if (!isMust && stops.floorMap[st]) return null;                // Chặn Sàn Khối L6-L9
    var bestForm = Object.keys(u.forms).sort(function(a, b) { return u.forms[b] - u.forms[a]; })[0] || st;
    if (!isMust && stops.floorMap[bestForm]) return null;
    var score = (isMust ? 60 : 0) + (disp * 4) + (u.freq * 1.5) + (u.blankHits * 2.5);
    return { key: st, label: (mustMap[st] || bestForm).toUpperCase() + (isMust ? "*" : ""), freq: u.freq, disp: disp, score: score, keep: isMust || disp >= 2 || u.freq >= 3 };
  }).filter(function(x) { return x && x.keep; }).sort(function(a, b) { return b.score - a.score; }).slice(0, 55);

  var out = [];
  out.push("====================================================================");
  out.push("SMART VOCAB RADAR — " + unitKey + " (KHỐI " + gradeCode + " | BẢN ĐỒ TẦN SUẤT & ĐỘ PHỦ THẬT)");
  out.push("Đã quét " + totalSections + " phân đoạn OCR | Bỏ qua " + skippedPhonLines + " dòng Ngữ âm/4 từ lẻ & " + skippedRubricLines + " dòng Lệnh đề | Đã chặn Sàn " + gradeCode + ", Tên riêng & " + Object.keys(doneSet).length + " từ DONE_VOCAB.");
  out.push("CHỈ DẪN LỌC CHO NOTEBOOKLM: Ưu tiên tuyệt đối từ có * (MUST) và độ phủ đa đoạn (Phủ >=2 đoạn) bên dưới, đối chiếu ngữ cảnh trong OCR gốc để chọn từ khóa học thuật/thi cử đắt giá nhất, TUYỆT ĐỐI không chọn từ lệnh đề bài hay từ quá dễ.");
  out.push("====================================================================\n");

  out.push("[1. TÍN HIỆU WORD FORM MẠNH — TỪ TRONG NGOẶC ĐỀ THI & HỌ BIẾN ĐỔI] (" + wfList.length + " mục)");
  out.push(wfList.length ? wfList.map(function(x) { return "- " + x.label + " (Tín hiệu: " + x.sig + " | Phủ " + x.disp + " đoạn | Biến thể: " + x.vars.join(", ") + ")"; }).join("\n") : "- (Chưa phát hiện tín hiệu ngoặc đơn — quét trực tiếp OCR)");

  out.push("\n[2. TÍN HIỆU GIỚI TỪ & CỤM ĐỘNG TỪ — PREP & PHRASAL VERBS] (" + prepList.length + " mục)");
  out.push(prepList.length ? prepList.map(function(x) { return "- " + x.label + " (Phủ " + x.disp + " đoạn | " + x.freq + "x)"; }).join("\n") : "- (Quét trực tiếp OCR)");

  out.push("\n[3. CỤM TỪ / COLLOCATIONS & TỪ GHÉP NỔI BẬT (2–3 TỪ)] (" + collocList.length + " mục)");
  out.push(collocList.length ? collocList.map(function(x) { return "- " + x.label + " (Phủ " + x.disp + " đoạn | " + x.freq + "x)"; }).join("\n") : "- (Quét trực tiếp OCR)");

  out.push("\n[4. TOP TỪ KHÓA ĐƠN ĐỘ PHỦ ĐA BÀI CAO NHẤT (ĐÃ CHẶN SÀN " + gradeCode + " & DONE)] (" + uniList.length + " mục)");
  out.push(uniList.length ? uniList.map(function(x) { return "- " + x.label + " (Phủ " + x.disp + " đoạn | " + x.freq + "x)"; }).join("\n") : "- (Quét trực tiếp OCR)");

  return out.join("\n");
}

function buildAndSaveSmartVocabRadar_(f, prefix, gradeCode) {
  var ocrText = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt");
  if (!ocrText || ocrText.trim().length < 80) return "";
  var mustRaw = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt"));
  var doneRaw = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt"));
  var wfSrcRaw = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt"));
  var radarTxt = generateSmartVocabRadarText_(ocrText, mustRaw, doneRaw, wfSrcRaw, gradeCode, f.unitKey);
  upsertTextFile_(f.ready0B, prefix + "00_SMART_VOCAB_RADAR.txt", radarTxt);
  return radarTxt;
}

// Hàm test 1 chạm trong Apps Script Editor để nghiệm thu ngay Giai đoạn 1 trên bài đang có trên Drive
function testSmartVocabRadarOnLatestJob() {
  var idx = getJobsIndex_(true);
  var keys = Object.keys(idx).sort(function(a, b) { return (idx[b].updatedAt || 0) - (idx[a].updatedAt || 0); });
  if (!keys.length) { Logger.log("⚠️ Chưa có Job nào trên Drive!"); return; }
  var job = idx[keys[0]];
  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var prefix = "[" + f.unitKey + "]_";
  var t0 = Date.now();
  var radarTxt = buildAndSaveSmartVocabRadar_(f, prefix, job.gradeCode);
  Logger.log("✅ Đã tạo [" + f.unitKey + "]_00_SMART_VOCAB_RADAR.txt trong " + (Date.now() - t0) + "ms (" + radarTxt.length + " ký tự)!");
  Logger.log("📂 Mở xem trong thư mục 0B: " + f.ready0B.getUrl());
  Logger.log("\n" + radarTxt);
}

function finalizeUnitOcrRecord_(f, totalParts, partIndex, fullFileId, ocrMethod, charsCount) {
  var prefix = "[" + f.unitKey + "]_";
  try { buildAndSaveSmartVocabRadar_(f, prefix, f.gradeCode); } catch (eRad) {}
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var idx = getJobsIndex_(false);
    var jobObj = idx[f.unitKey] || {
      jobKey: f.unitKey, gradeCode: f.gradeCode, unitName: f.safeUnit,
      targetCeiling: ELT_V2.GRADES[f.gradeCode].targetCeiling,
      unitFolderUrl: f.unitFolder.getUrl(), completedPdfParts: [], candidateFileIds: {}, completedCandidates: {}
    };
    jobObj.completedPdfParts = [partIndex];
    jobObj.totalPdfParts = totalParts;
    jobObj.fullOcrFileId = fullFileId;
    jobObj.phaseStatus = "PHASE_1_WAITING_NLM";
    jobObj.checkpointDetail = "✅ Xong 100% OCR (" + ocrMethod + ") + Smart Radar 0B! Sẵn sàng Bóc 3 Danh Sách AI.";
    jobObj.updatedAt = Date.now();
    idx[f.unitKey] = jobObj;
    saveJobsIndex_(idx);
    CacheService.getScriptCache().put(ELT_V2.CACHE_WAKEUP_TS, String(Date.now()), 21600);
    syncJobToMonitorSheet_(jobObj);
    return { status: "success", jobKey: f.unitKey, partIndex: partIndex, totalParts: totalParts, ocrMethod: ocrMethod, charsCount: charsCount, phaseStatus: jobObj.phaseStatus };
  } finally {
    lock.releaseLock();
  }
}

function handleOcrEmbeddedImageBatch_(payload) {
  var t0 = Date.now();
  var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName);
  var prefix = "[" + f.unitKey + "]_";
  var batchIndex = Number(payload.batchIndex || 1);
  var totalBatches = Number(payload.totalBatches || 1);
  var batchFileName = prefix + "01_IMG_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + ".txt";

  if (payload.isResumeMode) {
    var oldMeta = findDriveFileMeta_(f.ready0B, batchFileName);
    if (oldMeta) {
      return { status: "success", batchIndex: batchIndex, totalBatches: totalBatches, ocrImagesCount: 0, charsCount: oldMeta.size || 0, skippedResume: true, latencyMs: Date.now() - t0 };
    }
  }

  var images = (Array.isArray(payload.images) ? payload.images : []).filter(function(img) { return img && img.base64; });
  var liveKeys = (Array.isArray(payload.apiKeys) ? payload.apiKeys : []).map(function(x) {
    return (typeof x === "string") ? { key: x } : x;
  }).filter(function(x) { return x && x.key && x.key.indexOf("gsk_") !== 0; });

  var blocks = [];
  var totalChars = 0;
  var parallelOk = 0, fallbackUsed = 0;

  if (images.length && liveKeys.length) {
    // Bắn SONG SONG tất cả ảnh trong lô bằng UrlFetchApp.fetchAll (mỗi ảnh 1 Key riêng + tắt thinking!)
    var reqs = images.map(function(img, i) {
      var kObj = liveKeys[(batchIndex - 1 + i) % liveKeys.length];
      return buildVisionOcrFetchReq_(kObj, img.mimeType || "image/png", img.base64, true);
    });
    var resps = [];
    try { resps = UrlFetchApp.fetchAll(reqs); } catch (eAll) { resps = []; }

    images.forEach(function(img, i) {
      var imgName = img.name || ("Ảnh #" + (i + 1));
      var parsed = parseVisionOcrResponseText_(resps[i]);
      var txt = "";
      if (parsed.ok) {
        parallelOk++;
        txt = parsed.noText ? "" : parsed.text;
      } else {
        fallbackUsed++;
        var blob = Utilities.newBlob(Utilities.base64Decode(img.base64), img.mimeType || "image/png", imgName);
        txt = ocrSingleImageBlob_(blob, imgName, liveKeys, batchIndex + i + 1);
      }
      if (txt && txt.length > 5) {
        totalChars += txt.length;
        blocks.push("=== [OCR HÌNH ẢNH: " + imgName + "] ===\n" + txt);
      }
    });
  } else {
    images.forEach(function(img, i) {
      var imgName = img.name || ("Ảnh #" + (i + 1));
      var blob = Utilities.newBlob(Utilities.base64Decode(img.base64), img.mimeType || "image/png", imgName);
      var txt = ocrSingleImageBlob_(blob, imgName, liveKeys, batchIndex + i);
      if (txt && txt.length > 5) {
        totalChars += txt.length;
        blocks.push("=== [OCR HÌNH ẢNH: " + imgName + "] ===\n" + txt);
      }
    });
  }

  upsertTextFile_(f.ready0B, batchFileName, blocks.join("\n\n"));
  var ms = Date.now() - t0;
  appendSysLog_("OCR", f.unitKey, "Lô " + batchIndex + "/" + totalBatches + ": " + blocks.length + "/" + images.length + " ảnh có chữ (" + totalChars + "kt, " + ms + "ms" + (fallbackUsed ? (", fb=" + fallbackUsed) : ", song song✓") + ")");
  return { status: "success", batchIndex: batchIndex, totalBatches: totalBatches, ocrImagesCount: blocks.length, charsCount: totalChars, latencyMs: ms };
}

function handleFinalizeUnitOcrFile_(payload) {
  var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName);
  var prefix = "[" + f.unitKey + "]_";
  var fullFileId = mergeAllPartTxtIntoSingleFullOcr_(f, prefix);
  var fullLen = readDriveTextById_(fullFileId).length;
  appendSysLog_("OCR", f.unitKey, "✅ Đã gộp xong 01_SRC_UNIT_FULL_OCR (" + fullLen + "kt) + Smart Radar ➔ Sẵn sàng Bóc 3 List AI!");
  return finalizeUnitOcrRecord_(f, 1, 1, fullFileId, "DOCX Text + Parallel Vision OCR", fullLen);
}

// =========================================================================================
// ELT MASTER STUDIO V3.0 — LÕI OCR 3 TẦNG, MICRO-BATCH 3 TRANG & CHECKPOINT MẺ (PHASE 1)
// =========================================================================================
function getVietnamTimeNowStr_() {
  return Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
}

function handleGetOcrManifest_(payload) {
  var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName, false);
  var prefix = "[" + f.unitKey + "]_";
  var manifestName = prefix + "01_OCR_MANIFEST.json";
  var raw = readDriveTextByName_(f.ready0B, manifestName);
  var manifest = null;
  if (raw) {
    try { manifest = JSON.parse(raw); } catch (e) { manifest = null; }
  }
  return {
    status: "success",
    jobKey: f.unitKey,
    exists: Boolean(manifest),
    manifest: manifest || {
      version: "3.0",
      jobKey: f.unitKey,
      gradeCode: f.gradeCode,
      unitName: f.safeUnit,
      updatedAtVN: getVietnamTimeNowStr_(),
      batches: {}
    }
  };
}

function extractShortErrMsg_(resp) {
  if (!resp) return "No response";
  try {
    var d = JSON.parse(resp.getContentText() || "{}");
    if (d && d.error && d.error.message) return String(d.error.message).replace(/\s+/g, " ").slice(0, 120);
  } catch (e) {}
  return "HTTP " + resp.getResponseCode();
}

function ocrSinglePageWithFallback_(pageObj, liveKeys, startOffset, groqKeys, preferredModel, allowDriveFallback) {
  var tFn0 = Date.now();
  var mime = pageObj.mimeType || "image/jpeg";
  var b64 = pageObj.base64 || "";
  var label = pageObj.label || ("Trang " + (pageObj.pageIndex || 1));
  var attempts = [];
  if (!b64) return { ok: false, text: "", error: "Thiếu dữ liệu ảnh base64", modelVersion: "", truncated: false, hasUnderline: false, hasTable: false, attempts: attempts };

  var maxTries = Math.min(liveKeys.length, 2);
  var lastCode = 0, lastErr = "";
  for (var step = 0; step < maxTries; step++) {
    if (Date.now() - tFn0 > 18000) break;
    var kObj = liveKeys[(startOffset + step) % liveKeys.length];
    var kUiIdx = (typeof kObj.uiIndex === "number") ? kObj.uiIndex : ((startOffset + step) % liveKeys.length);
    var isV = kObj.key.indexOf("AQ.") === 0;
    var model = pickBestOcrModelForKey_(kObj, preferredModel);
    var epMain = kObj.endpointType || "aistudio";
    var eps = [epMain];
    if (!kObj.endpointType && isV) eps.push("vertex");

    for (var e = 0; e < eps.length; e++) {
      if (Date.now() - tFn0 > 18000) break;
      var tS = Date.now();
      try {
        var req = buildVisionOcrFetchReq_({ key: kObj.key, ocrModel: model, fastModel: model, endpointType: eps[e] }, mime, b64, true, preferredModel);
        var resp = UrlFetchApp.fetch(req.url, req);
        lastCode = resp.getResponseCode();
        if (lastCode === 400) {
          var req2 = buildVisionOcrFetchReq_({ key: kObj.key, ocrModel: model, fastModel: model, endpointType: eps[e] }, mime, b64, false, preferredModel);
          resp = UrlFetchApp.fetch(req2.url, req2);
          lastCode = resp.getResponseCode();
        }
        var lat = Date.now() - tS;
        var parsed = parseVisionOcrResponseText_(resp, model);
        if (parsed.ok) {
          attempts.push({ keyIdx: kUiIdx, vendor: "gemini", model: parsed.modelVersion || model, endpoint: eps[e], httpCode: 200, latencyMs: lat, err: "" });
          parsed.usedKeyIndex = kUiIdx;
          parsed.usedEndpoint = eps[e];
          parsed.latencyMs = lat;
          parsed.attempts = attempts;
          return parsed;
        }
        lastErr = extractShortErrMsg_(resp);
        attempts.push({ keyIdx: kUiIdx, vendor: "gemini", model: model, endpoint: eps[e], httpCode: lastCode, latencyMs: lat, err: lastErr });
        if ((lastCode === 403 || lastCode === 404) && isV && eps.length === 1) eps.push(epMain === "aistudio" ? "vertex" : "aistudio");
        else if (lastCode === 429 || lastCode >= 500) break;
      } catch (err) {
        lastErr = String(err.message || err).slice(0, 100);
        attempts.push({ keyIdx: kUiIdx, vendor: "gemini", model: model, endpoint: eps[e], httpCode: 0, latencyMs: Date.now() - tS, err: lastErr });
        break;
      }
    }
  }
  if (groqKeys && groqKeys.length && (Date.now() - tFn0 < 20000)) {
    var gRes = ocrSinglePageViaGroqVision_(pageObj, groqKeys, "", startOffset);
    attempts.push({ keyIdx: (typeof gRes.usedKeyIndex === "number" ? gRes.usedKeyIndex : -1), vendor: "groq", model: gRes.modelVersion || "groq-vision", endpoint: "groq", httpCode: gRes.code || 0, latencyMs: gRes.latencyMs || 0, err: gRes.ok ? "" : (gRes.error || "Groq lỗi") });
    if (gRes.ok) { gRes.attempts = attempts; return gRes; }
  }
  if (allowDriveFallback !== false && typeof Drive !== "undefined" && Drive.Files && (Date.now() - tFn0 < 20000)) {
    var tD = Date.now();
    try {
      var blob = Utilities.newBlob(Utilities.base64Decode(b64), mime, label + ".jpg");
      var dTxt = convertPdfBlobViaDriveOcr_(blob, label);
      if (dTxt && dTxt.length > 3) {
        attempts.push({ keyIdx: -1, vendor: "drive", model: "google-drive-ocr-fallback", endpoint: "drive_ocr", httpCode: 200, latencyMs: Date.now() - tD, err: "Fallback (có thể mất <u>)" });
        return { ok: true, noText: false, text: dTxt, code: 200, usedKeyIndex: -1, usedEndpoint: "drive_ocr", latencyMs: Date.now() - tD, modelVersion: "google-drive-ocr-fallback", finishReason: "STOP", truncated: false, hasUnderline: false, hasTable: /\|[^|\n]+\|/.test(dTxt), attempts: attempts };
      }
    } catch (eDrv) {
      attempts.push({ keyIdx: -1, vendor: "drive", model: "google-drive-ocr-fallback", endpoint: "drive_ocr", httpCode: 500, latencyMs: Date.now() - tD, err: String(eDrv.message || eDrv).slice(0, 100) });
    }
  }
  return { ok: false, text: "", code: lastCode, error: lastErr || ("Lỗi Vision OCR (HTTP " + lastCode + ")"), modelVersion: "", truncated: false, hasUnderline: false, hasTable: false, attempts: attempts };
}

function handleOcrVisionPageMicroBatch_(payload) {
  var t0 = Date.now();
  var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName, false);
  var batchIndex = Number(payload.batchIndex || 1);
  var microIndex = Number(payload.microIndex || 1);
  var pages = (Array.isArray(payload.pages) ? payload.pages : []).filter(function(p) { return p && p.base64; });
  var rawKeyObjs = (Array.isArray(payload.apiKeys) ? payload.apiKeys : []).map(function(x, i) {
    return (typeof x === "string") ? { key: x, uiIndex: i } : x;
  }).filter(function(x) { return x && x.key; });
  var liveKeys = rawKeyObjs.filter(function(x) { return x.key.indexOf("gsk_") !== 0; });
  var groqKeys = rawKeyObjs.filter(function(x) { return x.key.indexOf("gsk_") === 0; });
  var prefRaw = String(payload.preferredModel || "").trim();
  var wantGroqOcr = (prefRaw.indexOf("groq:") === 0) && groqKeys.length > 0;
  var prefGroqVis = wantGroqOcr ? prefRaw.slice(5).trim() : "";

  var results = [];
  var parallelOk = 0, fallbackUsed = 0, truncatedCnt = 0;

  if (wantGroqOcr && pages.length) {
    pages.forEach(function(pg, i) {
      var parsed = ocrSinglePageViaGroqVision_(pg, groqKeys, prefGroqVis, batchIndex * 2 + microIndex + i);
      if (!parsed.ok && liveKeys.length) {
        fallbackUsed++;
        parsed = ocrSinglePageWithFallback_(pg, liveKeys, batchIndex * 2 + microIndex + i, [], "");
      }
      if (parsed.truncated) truncatedCnt++;
      results.push({
        pageIndex: pg.pageIndex, sourceFile: pg.sourceFile || "", label: pg.label || ("Trang " + pg.pageIndex),
        isSahiStrip: Boolean(pg.isSahiStrip), stripIndex: Number(pg.stripIndex || 0),
        ok: Boolean(parsed.ok), noText: Boolean(parsed.noText),
        text: parsed.ok ? (parsed.noText ? "" : parsed.text) : "",
        modelVersion: parsed.modelVersion || "", usedKeyIndex: parsed.usedKeyIndex,
        usedEndpoint: parsed.usedEndpoint || "groq", httpCode: parsed.code || (parsed.ok ? 200 : 0),
        latencyMs: parsed.latencyMs || (Date.now() - t0),
        finishReason: parsed.finishReason || "", truncated: Boolean(parsed.truncated),
        hasUnderline: Boolean(parsed.hasUnderline), hasTable: Boolean(parsed.hasTable),
        confidence: parsed.ok ? (parsed.truncated ? 62 : 92) : 0,
        error: parsed.ok ? "" : (parsed.error || "Lỗi Groq Vision")
      });
    });
  } else if (pages.length && liveKeys.length) {
    var reqMeta = pages.map(function(pg, i) {
      var kObj = liveKeys[i % liveKeys.length];
      var chosenModel = pickBestOcrModelForKey_(kObj, prefRaw);
      return {
        kObj: { key: kObj.key, uiIndex: kObj.uiIndex, ocrModel: chosenModel, fastModel: chosenModel, endpointType: kObj.endpointType },
        model: chosenModel,
        endpoint: kObj.endpointType || "aistudio",
        uiIndex: (typeof kObj.uiIndex === "number") ? kObj.uiIndex : (i % liveKeys.length)
      };
    });
    var reqs = pages.map(function(pg, i) {
      return buildVisionOcrFetchReq_(reqMeta[i].kObj, pg.mimeType || "image/jpeg", pg.base64, true, prefRaw);
    });
    var tFetch = Date.now();
    var resps = [];
    try { resps = UrlFetchApp.fetchAll(reqs); } catch (eAll) { resps = []; }
    var elapsedBatch = Date.now() - tFetch;

    pages.forEach(function(pg, i) {
      var parsed = parseVisionOcrResponseText_(resps[i], reqMeta[i].model);
      var usedKeyIdx = reqMeta[i].uiIndex;
      var usedEp = reqMeta[i].endpoint;
      var pLat = elapsedBatch;
      var attempts = [];
      if (parsed.ok) {
        parallelOk++;
        attempts.push({ keyIdx: reqMeta[i].uiIndex, vendor: "gemini", model: parsed.modelVersion || reqMeta[i].model, endpoint: reqMeta[i].endpoint, httpCode: 200, latencyMs: elapsedBatch, err: "" });
      } else {
        attempts.push({ keyIdx: reqMeta[i].uiIndex, vendor: "gemini", model: reqMeta[i].model, endpoint: reqMeta[i].endpoint, httpCode: parsed.code || (resps[i] ? resps[i].getResponseCode() : 0), latencyMs: elapsedBatch, err: extractShortErrMsg_(resps[i]) });
        fallbackUsed++;
        parsed = ocrSinglePageWithFallback_(pg, liveKeys, pages.length + i, groqKeys, prefRaw, payload.allowDriveFallback !== false);
        if (Array.isArray(parsed.attempts)) attempts = attempts.concat(parsed.attempts);
        usedKeyIdx = (typeof parsed.usedKeyIndex === "number") ? parsed.usedKeyIndex : -1;
        if (parsed.usedEndpoint) usedEp = parsed.usedEndpoint;
        if (parsed.latencyMs) pLat = parsed.latencyMs;
      }
      if (parsed.truncated) truncatedCnt++;
      var conf = parsed.ok ? (usedEp === "drive_ocr" ? 65 : (parsed.truncated ? 62 : (parsed.noText ? 96 : 95))) : 0;
      results.push({
        pageIndex: pg.pageIndex,
        sourceFile: pg.sourceFile || "",
        label: pg.label || ("Trang " + pg.pageIndex),
        isSahiStrip: Boolean(pg.isSahiStrip),
        stripIndex: Number(pg.stripIndex || 0),
        ok: Boolean(parsed.ok),
        noText: Boolean(parsed.noText),
        text: parsed.ok ? (parsed.noText ? "" : parsed.text) : "",
        modelVersion: parsed.modelVersion || "",
        usedKeyIndex: usedKeyIdx,
        usedEndpoint: usedEp,
        httpCode: parsed.code || (parsed.ok ? 200 : 0),
        latencyMs: pLat,
        finishReason: parsed.finishReason || "",
        truncated: Boolean(parsed.truncated),
        hasUnderline: Boolean(parsed.hasUnderline),
        hasTable: Boolean(parsed.hasTable),
        confidence: conf,
        error: parsed.ok ? "" : (parsed.error || "Không đọc được ảnh trang này"),
        attempts: attempts
      });
    });
  } else {
    pages.forEach(function(pg, i) {
      var parsed = ocrSinglePageWithFallback_(pg, liveKeys, i, groqKeys, prefRaw);
      results.push({
        pageIndex: pg.pageIndex,
        sourceFile: pg.sourceFile || "",
        label: pg.label || ("Trang " + pg.pageIndex),
        isSahiStrip: Boolean(pg.isSahiStrip),
        stripIndex: Number(pg.stripIndex || 0),
        ok: Boolean(parsed.ok),
        noText: Boolean(parsed.noText),
        text: parsed.ok ? (parsed.noText ? "" : parsed.text) : "",
        modelVersion: parsed.modelVersion || "",
        usedKeyIndex: parsed.usedKeyIndex,
        usedEndpoint: parsed.usedEndpoint || "fallback",
        httpCode: parsed.code || (parsed.ok ? 200 : 0),
        latencyMs: parsed.latencyMs || (Date.now() - t0),
        finishReason: parsed.finishReason || "",
        truncated: Boolean(parsed.truncated),
        hasUnderline: Boolean(parsed.hasUnderline),
        hasTable: Boolean(parsed.hasTable),
        confidence: parsed.ok ? 88 : 0,
        error: parsed.ok ? "" : (parsed.error || "Thiếu API Key sống")
      });
    });
  }

  var ms = Date.now() - t0;
  appendSysLog_("OCR", f.unitKey, "Mẻ " + batchIndex + " • Lượt nhỏ #" + microIndex + ": " + results.filter(function(r) { return r.ok; }).length + "/" + pages.length + " trang OK (" + ms + "ms" + (fallbackUsed ? (", dự phòng=" + fallbackUsed) : ", song song✓") + (truncatedCnt ? (", cắt dải SAHI=" + truncatedCnt) : "") + ")");
  return { status: "success", batchIndex: batchIndex, microIndex: microIndex, results: results, latencyMs: ms };
}

function handleSaveOcrBatchCheckpoint_(payload) {
  var tCk0 = Date.now();
  var gCode = ELT_V2.GRADES[payload.gradeCode] ? payload.gradeCode : "L6";
  var safeUnit = String(payload.unitName || "UNIT_6").trim().replace(/[^a-zA-Z0-9À-ỹ_-]/g, "_").replace(/_+/g, "_").toUpperCase();
  var unitKey = gCode + "_" + safeUnit;
  var ready0B = null, raw0A = null, folderUrls = null, unitFolderUrl = "";

  // FAST PATH V6.0: Lấy trực tiếp folder B2_OCR bằng ID đệm (bỏ 6–8 vòng duyệt cây Drive, tiết kiệm ~8s/mẻ!)
  var fastReadyId = String(payload.ready0BFolderId || "").trim();
  var fastRawId = String(payload.raw0AFolderId || "").trim();
  if (!fastReadyId) {
    try {
      var cF = JSON.parse(CacheService.getScriptCache().get("ELT_V6_FIDS_" + unitKey) || "null");
      if (cF && cF.ready0BId) {
        fastReadyId = cF.ready0BId;
        fastRawId = cF.raw0AId || "";
        unitFolderUrl = cF.unitUrl || "";
        folderUrls = { unit: cF.unitUrl || "", raw0A: cF.raw0AUrl || "", ready0B: cF.ready0BUrl || "", cand1A: "", lock1B: "", out2A: "", word2B: "" };
      }
    } catch (eC) {}
  }
  if (fastReadyId) {
    try {
      var rf = DriveApp.getFolderById(fastReadyId);
      if (!rf.isTrashed()) ready0B = rf;
    } catch (eR) { ready0B = null; }
  }
  if (ready0B && fastRawId && payload.pdfBase64) {
    try {
      var af = DriveApp.getFolderById(fastRawId);
      if (!af.isTrashed()) raw0A = af;
    } catch (eA) { raw0A = null; }
  }
  if (!ready0B || (payload.pdfBase64 && !raw0A)) {
    var fFull = getUnitFolders_(payload.driveFolderUrl || "", gCode, safeUnit, false);
    ready0B = fFull.ready0B;
    raw0A = fFull.raw0A;
    folderUrls = fFull.folderUrls;
    unitFolderUrl = fFull.unitFolder.getUrl();
  }
  if (!folderUrls) {
    folderUrls = { unit: unitFolderUrl, raw0A: raw0A ? raw0A.getUrl() : "", ready0B: ready0B.getUrl(), cand1A: "", lock1B: "", out2A: "", word2B: "" };
  }

  var prefix = "[" + unitKey + "]_";
  var batchIndex = Number(payload.batchIndex || 1);
  var totalBatches = Number(payload.totalBatches || 1);
  var sourceLabel = String(payload.sourceLabel || "Tài liệu chính").trim();
  var pageRangeLabel = String(payload.pageRangeLabel || ("Me" + batchIndex)).trim();
  var pages = Array.isArray(payload.pages) ? payload.pages : [];
  var nowVN = getVietnamTimeNowStr_();

  if (payload.pdfBase64 && raw0A) {
    try {
      var pdfName = prefix + "01_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + "_" + pageRangeLabel + ".pdf";
      var bytes = Utilities.base64Decode(payload.pdfBase64);
      var pdfBlob = Utilities.newBlob(bytes, MimeType.PDF, pdfName);
      var oldPdfIt = raw0A.getFilesByName(pdfName);
      while (oldPdfIt.hasNext()) oldPdfIt.next().setTrashed(true);
      raw0A.createFile(pdfBlob);
    } catch (ePdf) {}
  }

  var banner = "====================================================================\n" +
    "NGUỒN CHÍNH: " + unitKey + " | MẺ " + batchIndex + "/" + totalBatches + " (" + sourceLabel + " • " + pageRangeLabel + ")\n" +
    "KHỐI: " + gCode + " | TRẦN TỪ VỰNG: " + ELT_V2.GRADES[gCode].targetCeiling + " | GIỜ VN: " + nowVN + "\n" +
    "====================================================================\n\n";

  var pageBlocks = pages.map(function(pg) {
    var modeTag = pg.mode === "vision_sahi" ? "AI VISION + SAHI" : (pg.mode === "vision" ? "AI VISION" : "DIGITAL XY-CUT");
    var header = "=== [TRANG " + pg.pageIndex + " • " + (pg.sourceFile || sourceLabel) + " • " + modeTag + (pg.modelVersion ? (" (" + pg.modelVersion + ")") : "") + "] ===";
    return header + "\n" + String(pg.text || "").trim();
  });
  var batchTxt = banner + pageBlocks.join("\n\n");
  var batchTxtName = prefix + "01_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + ".txt";
  var batchJsonName = prefix + "01_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + ".json";

  var batchJsonObj = {
    version: "6.0",
    jobKey: unitKey,
    batchIndex: batchIndex,
    totalBatches: totalBatches,
    sourceLabel: sourceLabel,
    pageRangeLabel: pageRangeLabel,
    savedAtVN: nowVN,
    pagesCount: pages.length,
    charsCount: batchTxt.length,
    pages: pages
  };

  var savedTxt = upsertTextFile_(ready0B, batchTxtName, batchTxt);
  var savedJson = upsertTextFile_(ready0B, batchJsonName, JSON.stringify(batchJsonObj, null, 2));

  var finalSummary = null;
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var manifestName = prefix + "01_OCR_MANIFEST.json";
    var rawMan = readDriveTextByName_(ready0B, manifestName);
    var manifest = null;
    if (rawMan) { try { manifest = JSON.parse(rawMan); } catch (eM) {} }
    if (!manifest) {
      manifest = { version: "6.0", jobKey: unitKey, gradeCode: gCode, unitName: safeUnit, totalBatches: totalBatches, batches: {} };
    }
    manifest.totalBatches = totalBatches;
    manifest.updatedAtVN = nowVN;
    manifest.batches[String(batchIndex)] = {
      batchIndex: batchIndex,
      sourceLabel: sourceLabel,
      pageRangeLabel: pageRangeLabel,
      pagesCount: pages.length,
      charsCount: batchTxt.length,
      txtFileId: savedTxt.id,
      txtUrl: savedTxt.url,
      jsonFileId: savedJson.id,
      status: "DONE",
      savedAtVN: nowVN,
      // V6.0: KHÔNG gắn cờ nghi ngờ cho ảnh biển báo/minh họa không chữ (noText === true)!
      lowConfPages: pages.filter(function(p) { return !p.noText && (Number(p.confidence || 100) < 85 || p.truncated); }).map(function(p) { return p.pageIndex; })
    };
    upsertTextFile_(ready0B, manifestName, JSON.stringify(manifest, null, 2));

    var idx = getJobsIndex_(false);
    var jobObj = idx[unitKey] || {
      jobKey: unitKey, gradeCode: gCode, unitName: safeUnit,
      targetCeiling: ELT_V2.GRADES[gCode].targetCeiling,
      unitFolderUrl: unitFolderUrl, completedPdfParts: [], candidateFileIds: {}, completedCandidates: {}
    };
    if (!Array.isArray(jobObj.completedPdfParts)) jobObj.completedPdfParts = [];
    if (jobObj.completedPdfParts.indexOf(batchIndex) === -1) jobObj.completedPdfParts.push(batchIndex);
    jobObj.completedPdfParts.sort(function(a, b) { return a - b; });
    jobObj.totalPdfParts = totalBatches;
    var allLowPages = [];
    var totalPagesInMan = 0;
    Object.keys(manifest.batches || {}).forEach(function(bk) {
      var bm = manifest.batches[bk];
      if (!bm) return;
      totalPagesInMan += Number(bm.pagesCount || 0);
      if (Array.isArray(bm.lowConfPages)) allLowPages = allLowPages.concat(bm.lowConfPages);
    });
    var missArrNow = [];
    for (var mb = 1; mb <= totalBatches; mb++) {
      if (jobObj.completedPdfParts.indexOf(mb) === -1) missArrNow.push(mb);
    }
    finalSummary = {
      doneBatches: jobObj.completedPdfParts.length,
      totalBatches: totalBatches,
      doneBatchIndices: jobObj.completedPdfParts.slice(),
      missingBatchIndices: missArrNow,
      totalPages: totalPagesInMan,
      lowConfPages: allLowPages,
      updatedAtVN: nowVN
    };
    jobObj.ocrManifestSummary = finalSummary;
    if (jobObj.folderUrls) {
      jobObj.folderUrls.ready0B = ready0B.getUrl();
      if (folderUrls.raw0A) jobObj.folderUrls.raw0A = folderUrls.raw0A;
    } else {
      jobObj.folderUrls = folderUrls;
    }
    jobObj.ready0BUrl = ready0B.getUrl();
    jobObj.phaseStatus = "PHASE_1_SPLITTING_OCR";
    jobObj.checkpointDetail = "✅ Đã chốt Mẻ " + jobObj.completedPdfParts.length + "/" + totalBatches + " lên Drive B2_OCR (" + pageRangeLabel + " • " + nowVN + ")";
    jobObj.updatedAt = Date.now();
    idx[unitKey] = jobObj;
    saveJobsIndex_(idx);
    // Chỉ mở Google Sheets sync ở mẻ cuối cùng để tránh tốn +4s trên mỗi mẻ trung gian!
    if (jobObj.completedPdfParts.length >= totalBatches) syncJobToMonitorSheet_(jobObj);
  } finally {
    lock.releaseLock();
  }

  var elapsedCk = Date.now() - tCk0;
  appendSysLog_("OCR", unitKey, "💾 Chốt Mẻ " + batchIndex + "/" + totalBatches + " (" + pages.length + "tr, " + batchTxt.length + "kt, " + elapsedCk + "ms)");
  return {
    status: "success",
    jobKey: unitKey,
    batchIndex: batchIndex,
    totalBatches: totalBatches,
    charsCount: batchTxt.length,
    savedAtVN: nowVN,
    latencyMs: elapsedCk,
    batchTxtUrl: savedTxt.url,
    batchJsonUrl: savedJson.url,
    ready0BUrl: ready0B.getUrl(),
    folderUrls: folderUrls,
    ocrManifestSummary: finalSummary
  };
}

// =========================================================================================
// ELT MASTER STUDIO V3.0 — BÀN SO SÁNH TRỰC QUAN & LƯU ĐÈ CHECKPOINT TỪNG TRANG (PHASE 2)
// =========================================================================================
function buildBatchTxtFromPages_(f, batchIndex, totalBatches, sourceLabel, pageRangeLabel, pages, nowVN) {
  var banner = "====================================================================\n" +
    "NGUỒN CHÍNH: " + f.unitKey + " | MẺ " + batchIndex + "/" + totalBatches + " (" + sourceLabel + " • " + pageRangeLabel + ")\n" +
    "KHỐI: " + f.gradeCode + " | TRẦN TỪ VỰNG: " + ELT_V2.GRADES[f.gradeCode].targetCeiling + " | GIỜ VN: " + nowVN + "\n" +
    "====================================================================\n\n";
  var pageBlocks = (pages || []).map(function(pg) {
    var modeTag = pg.mode === "vision_sahi" ? "AI VISION + SAHI" : (pg.mode === "vision" ? "AI VISION" : "DIGITAL XY-CUT");
    var header = "=== [TRANG " + pg.pageIndex + " • " + (pg.sourceFile || sourceLabel) + " • " + modeTag + (pg.modelVersion ? (" (" + pg.modelVersion + ")") : "") + "] ===";
    return header + "\n" + String(pg.text || "").trim();
  });
  return banner + pageBlocks.join("\n\n");
}

function handleLoadOcrReviewJob_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var gradeCode = String(payload.gradeCode || "").trim();
  var unitName = String(payload.unitName || "").trim();
  if (jobKey && (!gradeCode || !unitName)) {
    var idx = getJobsIndex_(false);
    var j = idx[jobKey];
    if (j) {
      gradeCode = j.gradeCode;
      unitName = j.unitName;
    } else if (jobKey.indexOf("_") !== -1) {
      gradeCode = jobKey.split("_")[0];
      unitName = jobKey.slice(gradeCode.length + 1);
    }
  }
  if (!gradeCode || !unitName) {
    return { status: "error", message: "Thiếu mã Job (Khối lớp & Unit) để mở Bàn So Sánh OCR!" };
  }
  var f = getUnitFolders_(payload.driveFolderUrl || "", gradeCode, unitName);
  var prefix = "[" + f.unitKey + "]_";
  var manifestRaw = readDriveTextByName_(f.ready0B, prefix + "01_OCR_MANIFEST.json");
  var manifest = null;
  if (manifestRaw) { try { manifest = JSON.parse(manifestRaw); } catch (eM) { manifest = null; } }

  var jsonFiles = [];
  var it = f.ready0B.getFiles();
  while (it.hasNext()) {
    var fl = it.next();
    var nm = fl.getName();
    if (nm.indexOf(prefix + "01_OCR_BATCH_") === 0 && /\.json$/i.test(nm)) jsonFiles.push(fl);
  }
  jsonFiles.sort(function(a, b) { return a.getName().localeCompare(b.getName(), "vi", { numeric: true }); });

  var batches = [];
  jsonFiles.forEach(function(jf) {
    try {
      var obj = JSON.parse(jf.getBlob().getDataAsString("UTF-8") || "{}");
      if (obj && Array.isArray(obj.pages)) batches.push(obj);
    } catch (eJ) {}
  });

  // Dự phòng cho các Job cũ (chưa có file mẻ JSON V3): đọc từ 01_SRC_UNIT_FULL_OCR.txt
  if (!batches.length) {
    var fullTxt = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt");
    if (!fullTxt || !fullTxt.trim()) {
      return { status: "error", message: "Chưa tìm thấy dữ liệu OCR nào trong Ngăn 0B của [" + f.unitKey + "]!" };
    }
    var chunks = fullTxt.split(/(?==== \[(?:TRANG|OCR HÌNH ẢNH)[^\]]*\] ===)/i).filter(function(s) { return s.trim().length > 10; });
    if (!chunks.length) chunks = [fullTxt];
    var synthPages = chunks.map(function(ch, idxC) {
      var body = ch.replace(/^=== \[[^\]]+\] ===\s*/i, "").trim();
      return {
        pageIndex: idxC + 1,
        sourceFile: "01_SRC_UNIT_FULL_OCR.txt",
        localPage: idxC + 1,
        mode: "digital",
        triageReason: "Dữ liệu OCR cũ (tương thích ngược)",
        text: body,
        modelVersion: "legacy-ocr",
        confidence: body.length > 40 ? 90 : 60,
        truncated: false,
        hasUnderline: /<u>[^<]+<\/u>/i.test(body),
        hasTable: /\|[^|\n]+\|/.test(body)
      };
    });
    batches.push({
      version: "3.0-compat",
      jobKey: f.unitKey,
      batchIndex: 1,
      totalBatches: 1,
      sourceLabel: "01_SRC_UNIT_FULL_OCR.txt",
      pageRangeLabel: "Tr1-" + synthPages.length,
      savedAtVN: getVietnamTimeNowStr_(),
      pagesCount: synthPages.length,
      charsCount: fullTxt.length,
      pages: synthPages
    });
  }

  var totalPages = 0, lowConfCount = 0, underlineCount = 0, tableCount = 0;
  batches.forEach(function(b) {
    (b.pages || []).forEach(function(p) {
      totalPages++;
      if (Number(p.confidence || 0) < 85 || p.truncated || String(p.text || "").trim().length < 20) lowConfCount++;
      if (p.hasUnderline || /<u>[^<]+<\/u>/i.test(p.text || "")) underlineCount++;
      if (p.hasTable || /\|[^|\n]+\|/.test(p.text || "")) tableCount++;
    });
  });

  return {
    status: "success",
    jobKey: f.unitKey,
    gradeCode: f.gradeCode,
    unitName: f.safeUnit,
    ready0BUrl: f.ready0B.getUrl(),
    manifest: manifest,
    batches: batches,
    stats: {
      totalBatches: batches.length,
      totalPages: totalPages,
      lowConfCount: lowConfCount,
      underlineCount: underlineCount,
      tableCount: tableCount
    }
  };
}

function handleUpdateOcrPageCheckpoint_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var jobKey = String(payload.jobKey || "").trim();
    var gradeCode = String(payload.gradeCode || "").trim();
    var unitName = String(payload.unitName || "").trim();
    if (jobKey && (!gradeCode || !unitName)) {
      var idx0 = getJobsIndex_(false);
      var j0 = idx0[jobKey];
      if (j0) { gradeCode = j0.gradeCode; unitName = j0.unitName; }
      else if (jobKey.indexOf("_") !== -1) { gradeCode = jobKey.split("_")[0]; unitName = jobKey.slice(gradeCode.length + 1); }
    }
    var f = getUnitFolders_(payload.driveFolderUrl || "", gradeCode, unitName);
    var prefix = "[" + f.unitKey + "]_";
    var batchIndex = Number(payload.batchIndex || 1);
    var pageIndex = Number(payload.pageIndex || 1);
    var newText = cleanOcrText_(payload.newText || "");
    var nowVN = getVietnamTimeNowStr_();

    var batchJsonName = prefix + "01_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + ".json";
    var batchTxtName = prefix + "01_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + ".txt";
    var rawJson = readDriveTextByName_(f.ready0B, batchJsonName);
    var batchObj = null;
    if (rawJson) { try { batchObj = JSON.parse(rawJson); } catch (eP) {} }
    if (!batchObj || !Array.isArray(batchObj.pages)) {
      batchObj = {
        version: "3.0",
        jobKey: f.unitKey,
        batchIndex: batchIndex,
        totalBatches: Number(payload.totalBatches || 1),
        sourceLabel: String(payload.sourceLabel || "Tài liệu chính"),
        pageRangeLabel: String(payload.pageRangeLabel || ("Me" + batchIndex)),
        savedAtVN: nowVN,
        pages: []
      };
    }

    var found = false;
    for (var i = 0; i < batchObj.pages.length; i++) {
      if (Number(batchObj.pages[i].pageIndex) === pageIndex) {
        var pg = batchObj.pages[i];
        pg.text = newText;
        if (payload.mode) pg.mode = String(payload.mode);
        if (payload.modelVersion) pg.modelVersion = String(payload.modelVersion);
        pg.confidence = (typeof payload.confidence === "number") ? payload.confidence : 99;
        pg.truncated = false;
        pg.hasUnderline = /<u>[^<]+<\/u>/i.test(newText);
        pg.hasTable = /\|[^|\n]+\|/.test(newText);
        pg.editedManually = Boolean(payload.editedManually !== false);
        pg.updatedAtVN = nowVN;
        found = true;
        break;
      }
    }
    if (!found) {
      batchObj.pages.push({
        pageIndex: pageIndex,
        sourceFile: String(payload.sourceFile || batchObj.sourceLabel || "Tài liệu"),
        localPage: Number(payload.localPage || pageIndex),
        mode: String(payload.mode || "vision"),
        triageReason: "Cập nhật từ Bàn So Sánh OCR",
        text: newText,
        modelVersion: String(payload.modelVersion || "manual-review"),
        confidence: (typeof payload.confidence === "number") ? payload.confidence : 99,
        truncated: false,
        hasUnderline: /<u>[^<]+<\/u>/i.test(newText),
        hasTable: /\|[^|\n]+\|/.test(newText),
        editedManually: true,
        updatedAtVN: nowVN
      });
      batchObj.pages.sort(function(a, b) { return Number(a.pageIndex) - Number(b.pageIndex); });
    }

    var totalBatches = Number(batchObj.totalBatches || payload.totalBatches || 1);
    var batchTxt = buildBatchTxtFromPages_(f, batchIndex, totalBatches, batchObj.sourceLabel || "Tài liệu", batchObj.pageRangeLabel || ("Me" + batchIndex), batchObj.pages, nowVN);
    batchObj.savedAtVN = nowVN;
    batchObj.pagesCount = batchObj.pages.length;
    batchObj.charsCount = batchTxt.length;

    var savedTxt = upsertTextFile_(f.ready0B, batchTxtName, batchTxt);
    var savedJson = upsertTextFile_(f.ready0B, batchJsonName, JSON.stringify(batchObj, null, 2));

    // Cập nhật OCR_MANIFEST.json
    var manifestName = prefix + "01_OCR_MANIFEST.json";
    var rawMan = readDriveTextByName_(f.ready0B, manifestName);
    var manifest = null;
    if (rawMan) { try { manifest = JSON.parse(rawMan); } catch (eM) {} }
    if (!manifest) {
      manifest = { version: "3.0", jobKey: f.unitKey, gradeCode: f.gradeCode, unitName: f.safeUnit, totalBatches: totalBatches, batches: {} };
    }
    manifest.updatedAtVN = nowVN;
    manifest.batches[String(batchIndex)] = {
      batchIndex: batchIndex,
      sourceLabel: batchObj.sourceLabel || "Tài liệu",
      pageRangeLabel: batchObj.pageRangeLabel || ("Me" + batchIndex),
      pagesCount: batchObj.pages.length,
      charsCount: batchTxt.length,
      txtFileId: savedTxt.id,
      jsonFileId: savedJson.id,
      status: "DONE",
      savedAtVN: nowVN,
      lowConfPages: batchObj.pages.filter(function(p) { return Number(p.confidence || 100) < 85 || p.truncated; }).map(function(p) { return p.pageIndex; })
    };
    upsertTextFile_(f.ready0B, manifestName, JSON.stringify(manifest, null, 2));

    var fullFileId = "";
    var fullChars = 0;
    if (payload.rebuildFullOcr !== false) {
      fullFileId = mergeAllPartTxtIntoSingleFullOcr_(f, prefix);
      fullChars = readDriveTextById_(fullFileId).length;
      try { buildAndSaveSmartVocabRadar_(f, prefix, f.gradeCode); } catch (eRad) {}
      var idx = getJobsIndex_(false);
      if (idx[f.unitKey]) {
        var sumUp = auditOcrManifestOnDrive_(f.ready0B, prefix);
        idx[f.unitKey].fullOcrFileId = fullFileId;
        if (sumUp) idx[f.unitKey].ocrManifestSummary = sumUp;
        idx[f.unitKey].updatedAt = Date.now();
        idx[f.unitKey].checkpointDetail = "✏️ Đã cập nhật Trang " + pageIndex + " (Mẻ " + batchIndex + ") & đồng bộ 01_SRC_UNIT_FULL_OCR (" + fullChars + "kt • " + nowVN + ")";
        saveJobsIndex_(idx);
      }
    }

    appendSysLog_("OCR-REVIEW", f.unitKey, "💾 Lưu đè Trang " + pageIndex + " (Mẻ " + batchIndex + " • " + newText.length + "kt • " + nowVN + ")");
    return {
      status: "success",
      jobKey: f.unitKey,
      batchIndex: batchIndex,
      pageIndex: pageIndex,
      savedAtVN: nowVN,
      fullFileId: fullFileId,
      fullChars: fullChars,
      hasUnderline: /<u>[^<]+<\/u>/i.test(newText),
      hasTable: /\|[^|\n]+\|/.test(newText)
    };
  } finally {
    lock.releaseLock();
  }
}
function handleControlJob_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(12000);
  try {
    var sub = String(payload.subAction || "").trim();
    var jobKey = String(payload.jobKey || "").trim();
    var idx = getJobsIndex_(true);
    var cache = CacheService.getScriptCache();

    if (sub === "delete" && jobKey) {
      var targetJob = idx[jobKey] || null;
      var gDel = (targetJob && targetJob.gradeCode) || (jobKey.indexOf("_") !== -1 ? jobKey.split("_")[0] : "");
      var uDel = (targetJob && targetJob.unitName) || (gDel ? jobKey.slice(gDel.length + 1) : "");
      var trashedDrive = false;
      var trashedItems = 0;

      if (payload.deleteDriveFolders !== false && gDel && uDel && ELT_V2.GRADES[gDel]) {
        try {
          var rootDel = getRootFolder_(payload.driveFolderUrl || "");
          var gFolderDel = getSubFolderIfExists_(rootDel, ELT_V2.GRADES[gDel].folderName);
          if (gFolderDel) {
            var uItDel = gFolderDel.getFoldersByName(jobKey);
            while (uItDel.hasNext()) {
              uItDel.next().setTrashed(true);
              trashedDrive = true;
              trashedItems++;
            }
          }
        } catch (eDelDrv) {
          appendSysLog_("DELETE", jobKey, "⚠️ Lỗi xóa folder Drive: " + eDelDrv.message);
        }
        try {
          var shIdDel = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_SHEET_ID);
          if (shIdDel) {
            var ssDel = SpreadsheetApp.openById(shIdDel);
            var shMon = ssDel.getSheetByName("0_Jobs_Monitor");
            if (shMon && shMon.getLastRow() >= 2) {
              var colKeys = shMon.getRange(2, 1, shMon.getLastRow() - 1, 1).getValues();
              for (var ri = colKeys.length - 1; ri >= 0; ri--) {
                if (String(colKeys[ri][0]) === jobKey) shMon.deleteRow(ri + 2);
              }
            }
          }
        } catch (eDelSh) {}
      }

      if (idx[jobKey]) delete idx[jobKey];
      cache.remove("ELT_V6_FIDS_" + jobKey);
      clearAllStepLocksForJob_(cache, jobKey);
      saveJobsIndex_(idx);
      appendSysLog_("DELETE", jobKey, "🗑️ Đã xóa sạch Job" + (trashedDrive ? (" + đưa " + trashedItems + " thư mục Drive vào Thùng rác!") : " khỏi Index."));
      return { status: "success", jobsIndex: idx, trashedDrive: trashedDrive, trashedItems: trashedItems, deletedJobKey: jobKey };
    }
    if (sub === "prioritize" && jobKey && idx[jobKey]) {
      idx[jobKey].priority = Date.now();
      idx[jobKey].checkpointDetail = "⚡ Đã đẩy lên ưu tiên số 1 trong hàng đợi!";
      saveJobsIndex_(idx);
      return { status: "success", jobsIndex: idx };
    }
    if (sub === "releaseLease" && jobKey && idx[jobKey]) {
      var lj = idx[jobKey];
      var lf = getUnitFolders_("", lj.gradeCode, lj.unitName);
      var all3Done = auditLive1ACandidatesOnDrive_(lf, jobKey, lj, Date.now());
      clearAllStepLocksForJob_(cache, jobKey);
      lj.stepLeases = {};
      lj.failedWorkers = {};
      lj.handoffCount = 0;
      lj.assignedAccSlot = "";
      lj.assignedWorkerId = "";
      lj.claimTimestamp = 0;
      if (all3Done) {
        if (lj.wordExports && lj.wordExports.teacherDocxUrl) {
          lj.phaseStatus = "PHASE_2_DONE";
          lj.checkpointDetail = "✅ Đã đủ 3/3 List & Word! Muốn lọc lại từ đầu hãy bấm nút '🔄 Lọc Lại'.";
        } else if (lj.lockedFileIds && lj.lockedFileIds.master) {
          lj.phaseStatus = "PHASE_2_READY_FOR_8_PARTS";
          lj.checkpointDetail = "✅ Đã khóa 1B! Muốn lọc lại từ đầu hãy bấm nút '🔄 Lọc Lại'.";
        } else {
          lj.phaseStatus = "PHASE_1_DONE_CURATION";
          lj.checkpointDetail = "🎉 Đã đủ 3/3 List trong 1A — Không cần chạy NLM! Bấm '📥 Duyệt' hoặc '🔄 Lọc Lại'.";
        }
      } else {
        lj.phaseStatus = "PHASE_1_WAITING_NLM";
        lj.checkpointDetail = "♻️ Đã nhả khóa Lease — sẵn sàng giao Acc NLM chạy phần còn thiếu!";
        cache.put(ELT_V2.CACHE_WAKEUP_TS, String(Date.now()), 21600);
      }
      lj.updatedAt = Date.now();
      idx[jobKey] = lj;
      saveJobsIndex_(idx);
      syncJobToMonitorSheet_(lj);
      return { status: "success", jobsIndex: idx };
    }
    if (sub === "resumeAll") {
      Object.keys(idx).forEach(function(k) {
        if (idx[k].phaseStatus === "PHASE_1_NLM_EXTRACTING" || idx[k].phaseStatus === "PHASE_1_ERROR") {
          idx[k].phaseStatus = "PHASE_1_WAITING_NLM";
          idx[k].claimTimestamp = 0;
          idx[k].checkpointDetail = "♻️ Đã phát lệnh Resume — tiếp tục từ danh sách còn thiếu.";
          idx[k].activeLeaseId = "";
          idx[k].assignedAccSlot = "";
          idx[k].stepLeases = {};
          clearAllStepLocksForJob_(cache, k);
        }
      });
      saveJobsIndex_(idx);
      cache.put(ELT_V2.CACHE_WAKEUP_TS, String(Date.now()), 21600);
      return { status: "success", jobsIndex: idx };
    }
    if (sub === "rerunRadarNlm" && jobKey && idx[jobKey]) {
      var rj = idx[jobKey];
      var rf = getUnitFolders_("", rj.gradeCode, rj.unitName);
      var rPrefix = "[" + jobKey + "]_";
      var trashed1A = 0;
      [rf.cand1A, rf.lock1B].forEach(function(dir, dIdx) {
        if (!dir) return;
        var it = dir.getFiles();
        while (it.hasNext()) {
          var fl = it.next();
          if (fl.getName().indexOf(rPrefix) === 0) {
            try { fl.setTrashed(true); if (dIdx === 0) trashed1A++; } catch (eTr) {}
          }
        }
      });
      var radarChars = 0;
      try {
        if (typeof buildAndSaveSmartVocabRadar_ === "function") {
          radarChars = (buildAndSaveSmartVocabRadar_(rf, rPrefix, rj.gradeCode) || "").length;
        }
      } catch (eRadR) {}
      rj.radarVersion = Number(rj.radarVersion || 1) + 1;
      rj.forceRefreshOcrSource = true;
      rj.candidateFileIds = {};
      rj.completedCandidates = {};
      rj.fixedCurationFileIds = {};
      rj.curationFixedAt = 0;
      rj.lockedFileIds = {};
      rj.lockedFileUrl = "";
      clearAllStepLocksForJob_(cache, jobKey);
      rj.stepLeases = {};
      rj.failedWorkers = {};
      rj.handoffCount = 0;
      rj.assignedAccSlot = "";
      rj.assignedWorkerId = "";
      rj.claimTimestamp = 0;
      rj.phaseStatus = "PHASE_1_WAITING_NLM";
      rj.checkpointDetail = "🔄 Đã xóa " + trashed1A + " file 1A & tạo Radar v" + rj.radarVersion + " (" + radarChars + " kt) — Chờ NLM tự thay nguồn & lọc lại!";
      rj.updatedAt = Date.now();
      idx[jobKey] = rj;
      cache.remove("ELT_V2_LEASE_" + jobKey);
      saveJobsIndex_(idx);
      cache.put(ELT_V2.CACHE_WAKEUP_TS, String(Date.now()), 21600);
      syncJobToMonitorSheet_(rj);
      return { status: "success", jobsIndex: idx, radarVersion: rj.radarVersion, radarChars: radarChars, trashed1A: trashed1A };
    }
    return { status: "success", jobsIndex: idx };
  } finally {
    lock.releaseLock();
  }
}

// =========================================================================================
// 5. GIAI ĐOẠN 3 — ĐIỀU PHỐI ĐA NHIỆM LEASE-LOCK & LƯU KẾT QUẢ ỨNG VIÊN VÀO NGĂN 1A
// =========================================================================================

function isValid1ACandidateContent_(txt) {
  var s = String(txt || "").trim();
  if (s.length < 180) return false;
  if (/EXCLUDED FROM QUERY BY USER|trạng thái bị bỏ chọn|loại trừ khỏi truy vấn|vui lòng tích chọn|tích chọn \(bật\)|không có dữ liệu văn bản nào|không thể tự thao tác tích chọn|no sources selected/i.test(s)) {
    return false;
  }
  var ipaHits = (s.match(/\/[^\/\n]{2,40}\//g) || []).length;
  var numHits = (s.match(/(?:^|\n)\s*\d+[.)]\s*[A-Za-z]/g) || []).length;
  return ipaHits >= 3 || numHits >= 5;
}

function auditLive1ACandidatesOnDrive_(f, unitKey, jobObj, nowMs) {
  var prefix = "[" + unitKey + "]_";
  jobObj.candidateFileIds = {};
  jobObj.completedCandidates = {};
  [["wordform", "WORDFORM"], ["prep", "PREP"], ["vocab", "VOCAB"]].forEach(function(pair) {
    var m = findDriveFileMeta_(f.cand1A, prefix + "CANDIDATES_" + pair[1] + ".txt");
    if (!m) return;
    var content = readDriveTextById_(m.id);
    if (isValid1ACandidateContent_(content)) {
      jobObj.candidateFileIds[pair[0]] = m.id;
      jobObj.completedCandidates[pair[0]] = { done: true, chars: content.length, savedAt: nowMs };
    } else {
      // File 1A bị lỗi/rỗng/câu từ chối 0 nguồn -> Tự đưa vào thùng rác để NLM chạy lại sạch sẽ!
      try { DriveApp.getFileById(m.id).setTrashed(true); } catch (eTr) {}
    }
  });
  var c = jobObj.completedCandidates;
  return Boolean(c.wordform && c.wordform.done && c.prep && c.prep.done && c.vocab && c.vocab.done);
}

function extractPickedHeadwordsFrom1AOnDrive_(f, unitKey) {
  var prefix = "[" + unitKey + "]_";
  var seen = {}, out = [];
  ["WORDFORM", "PREP", "VOCAB"].forEach(function(tag) {
    var txt = readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_" + tag + ".txt");
    if (!txt) return;
    txt.split("\n").forEach(function(line) {
      var t = line.trim();
      if (!t || /^\s+[-•]/.test(line)) return;
      if (/^(?:chủ đề|theme|a\.|b\.|phần|===)/i.test(t) && !/^\d+[.)]/.test(t)) return;
      if (/^[-•]?\s*(?:phát sinh|đồng nghĩa|trái nghĩa|ví dụ|syn|ant|ex)\s*:/i.test(t)) return;
      var head = t.replace(/^\d+[.)]\s*/, "").replace(/^[-•*]\s*/, "").split(/[—–|/(]/)[0].replace(/\*/g, "").trim();
      var k = head.toLowerCase();
      if (/[a-zA-Z]{2,}/.test(head) && head.length <= 42 && !seen[k]) {
        seen[k] = true;
        out.push(head);
      }
    });
  });
  return out.slice(0, 65);
}

function handleClaimNextJob_(payload) {
  var cache = CacheService.getScriptCache();
  var nbId = String(payload.notebookId || "").trim();
  if (!nbId && payload.notebookUrl) {
    var mNb = String(payload.notebookUrl).match(/\/notebook\/([a-zA-Z0-9_-]{8,})/i);
    if (mNb) nbId = mNb[1];
  }
  var rawAuthSlot = String(payload.accSlot || "").trim();
  var accSlot = String(payload.workerKey || (nbId ? ("nb:" + nbId) : rawAuthSlot) || "authuser=0").trim();
  var workerId = String(payload.workerId || accSlot).trim();
  var notebookUrl = String(payload.notebookUrl || "").trim();
  var isManual = Boolean(payload.isManualTrigger);

  // BƯỚC 1: KHÓA NGUYÊN TỬ 1 JOB = 1 ACC ĐỘC QUYỀN + TỰ ĐỘNG KHÓA KHỐI + KIỂM TOÁN DRIVE 1A
  var assigned = null, missingSteps = [], leaseId = "";
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var nowMs = Date.now();
    var bindings = getNlmGradeBindings_();
    var idx = getJobsIndex_(false);
    var hbLive = {};
    try { hbLive = JSON.parse(cache.get(ELT_V2.CACHE_HB_MAP) || "{}"); } catch (eHb) {}

    var sortedKeys = Object.keys(idx).sort(function(a, b) {
      var pa = Number(idx[a].priority || 0), pb = Number(idx[b].priority || 0);
      if (pb !== pa) return pb - pa;
      return String(a).localeCompare(String(b));
    });

    for (var k = 0; k < sortedKeys.length; k++) {
      var cand = idx[sortedKeys[k]];
      if (!canWorkerClaimExclusiveJob_(cand, accSlot, nbId, bindings, hbLive, cache, nowMs, idx, isManual)) continue;

      // LUÔN QUÉT TRỰC TIẾP DRIVE 1A XEM THIẾU FILE NÀO MỚI GIAO CHẠY TIẾP!
      var fCheck = getUnitFolders_("", cand.gradeCode, cand.unitName);
      var all3Done = auditLive1ACandidatesOnDrive_(fCheck, cand.jobKey, cand, nowMs);
      if (all3Done) {
        cand.phaseStatus = "PHASE_1_DONE_CURATION";
        cand.assignedAccSlot = "";
        cand.activeLeaseId = "";
        cand.stepLeases = {};
        cand.checkpointDetail = "🎉 Drive ĐỦ 3/3 List hợp lệ trong 1A — Không cần chạy NLM!";
        cand.updatedAt = nowMs;
        idx[cand.jobKey] = cand;
        saveJobsIndex_(idx);
        clearAllStepLocksForJob_(cache, cand.jobKey);
        syncJobToMonitorSheet_(cand);
        continue;
      }

      missingSteps = ELT_STEP_ORDER_.filter(function(st) {
        return !(cand.completedCandidates && cand.completedCandidates[st] && cand.completedCandidates[st].done);
      });
      if (!missingSteps.length) continue;

      assigned = cand;
      break;
    }

    if (!assigned || !missingSteps.length) {
      return { status: "success", assignedJob: null, missingSteps: [], files: [] };
    }

    if (isManual && assigned.failedWorkers) delete assigned.failedWorkers[accSlot];

    // TỰ ĐỘNG KHÓA KHỐI (AUTO GRADE-LOCK) theo mã sổ nb:... (tránh trùng authuser gây hiển thị "authus")
    var bKey = nbId ? ("nb:" + nbId) : accSlot;
    if (bindings[bKey] !== assigned.gradeCode) {
      bindings[bKey] = assigned.gradeCode;
      if (!nbId && rawAuthSlot) bindings[rawAuthSlot] = assigned.gradeCode;
      saveNlmGradeBindings_(bindings);
    }
    appendSysLog_("SERVER", assigned.jobKey, "🔒 Giao độc quyền [" + accSlot.replace(/^nb:/, "").slice(0, 6) + "] (Khóa " + assigned.gradeCode + ") — Thiếu: " + missingSteps.join(","));

    leaseId = "L_" + nowMs + "_" + Math.floor(Math.random() * 9000 + 1000);
    assigned.assignedAccSlot = accSlot;
    assigned.assignedWorkerId = workerId;
    assigned.activeLeaseId = leaseId;
    if (notebookUrl) assigned.notebookUrl = notebookUrl;
    assigned.claimTimestamp = nowMs;
    assigned.phaseStatus = "PHASE_1_NLM_EXTRACTING";
    assigned.stepLeases = {};
    assigned.stepLeases[missingSteps[0]] = { workerKey: accSlot, leaseId: leaseId, claimedAt: nowMs, lastAliveAt: nowMs };
    var missLabels = missingSteps.map(function(s) { return ELT_STEP_SHORT_[s]; });
    assigned.checkpointDetail = "🔒 Độc quyền [" + accSlot.replace(/^nb:/, "").slice(0, 6) + " • Tự khóa " + assigned.gradeCode + "] — Drive thiếu [" + missLabels.join(", ") + "]";
    assigned.updatedAt = nowMs;
    idx[assigned.jobKey] = assigned;
    saveJobsIndex_(idx);

    cache.put(jobLockCacheKey_(assigned.jobKey), JSON.stringify({
      workerKey: accSlot, leaseId: leaseId, step: missingSteps[0], ts: nowMs
    }), 140);
    if (hbLive[accSlot]) {
      hbLive[accSlot].isWorkerBusy = true;
      hbLive[accSlot].activeJobKey = assigned.jobKey;
      hbLive[accSlot].activeStep = missingSteps[0];
      hbLive[accSlot].activeLeaseId = leaseId;
      hbLive[accSlot].ts = nowMs;
      cache.put(ELT_V2.CACHE_HB_MAP, JSON.stringify(hbLive), 21600);
    }
    syncJobToMonitorSheet_(assigned);
  } finally {
    lock.releaseLock();
  }

  // BƯỚC 2: ĐỌC 4 NGUỒN SẠCH + TỪ ĐÃ CÓ TRÊN DRIVE NGOÀI KHỐI LOCK
  var f = getUnitFolders_("", assigned.gradeCode, assigned.unitName);
  var prefix = "[" + f.unitKey + "]_";
  var radarHeader = readDriveTextByName_(f.ready0B, prefix + "00_SMART_VOCAB_RADAR.txt");
  if (!radarHeader || radarHeader.length < 80) {
    try { radarHeader = buildAndSaveSmartVocabRadar_(f, prefix, assigned.gradeCode); } catch (eRad2) {}
  }
  var cleanFileNames = [
    prefix + "02_MUST_LIST.txt",
    prefix + "03_DONE_VOCAB_EXCLUDE.txt",
    prefix + "04_WORDFORM_SOURCE.txt",
    prefix + "01_SRC_UNIT_FULL_OCR.txt"
  ];
  var filesPayload = [];
  cleanFileNames.forEach(function(fn) {
    var content = readDriveTextByName_(f.ready0B, fn);
    if (content && content.trim().length > 0) {
      var srcTitle = fn.replace(/\.txt$/i, "");
      if (fn === prefix + "01_SRC_UNIT_FULL_OCR.txt") {
        if (radarHeader) content = radarHeader + "\n\n" + content;
        if (Number(assigned.radarVersion || 1) > 1) {
          srcTitle = prefix + "R" + assigned.radarVersion + "_01_SRC_UNIT_FULL_OCR";
        }
      }
      filesPayload.push({ fileName: fn, sourceTitle: srcTitle, content: content, charsCount: content.length });
    }
  });
  var alreadyPicked = extractPickedHeadwordsFrom1AOnDrive_(f, assigned.jobKey);

  return {
    status: "success",
    assignedJob: assigned,
    assignedStep: missingSteps[0] || "",
    missingSteps: missingSteps,
    leaseId: leaseId,
    autoBoundGrade: assigned.gradeCode,
    alreadyPicked: alreadyPicked,
    files: filesPayload
  };
}

function handleCheckCandidateStepDone_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var listType = String(payload.listType || "").toLowerCase();
  var accSlot = String(payload.workerKey || payload.accSlot || "").trim();
  var leaseId = String(payload.leaseId || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "success", alreadyDone: true, lostOwnership: true };
  if (job.phaseStatus === "PHASE_1_DONE_CURATION" || job.phaseStatus.indexOf("PHASE_2_") === 0) {
    return { status: "success", alreadyDone: true, lostOwnership: false };
  }
  var lostOwner = Boolean(
    (job.activeLeaseId && leaseId && job.activeLeaseId !== leaseId) ||
    (job.assignedAccSlot && accSlot && job.assignedAccSlot !== accSlot)
  );
  var mapName = { wordform: "WORDFORM", prep: "PREP", vocab: "VOCAB" }[listType];
  if (!mapName) return { status: "success", alreadyDone: false, lostOwnership: lostOwner };
  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var m = findDriveFileMeta_(f.cand1A, "[" + jobKey + "]_CANDIDATES_" + mapName + ".txt");
  var exists = Boolean(m && isValid1ACandidateContent_(readDriveTextById_(m.id)));
  if (!lostOwner && !exists && leaseId) {
    CacheService.getScriptCache().put(jobLockCacheKey_(jobKey), JSON.stringify({
      workerKey: accSlot, leaseId: leaseId, step: listType, ts: Date.now()
    }), 140);
  }
  return { status: "success", alreadyDone: exists, lostOwnership: lostOwner };
}

function handleReportWorkerProgress_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  var cache = CacheService.getScriptCache();
  try {
    var jobKey = String(payload.jobKey || "").trim();
    var stepKey = String(payload.stepKey || "").toLowerCase().trim();
    var leaseId = String(payload.leaseId || "").trim();
    var senderKey = String(payload.workerKey || "").trim();
    var idx = getJobsIndex_(false);
    var job = idx[jobKey];
    if (!job) return { status: "error", message: "Không tìm thấy Job " + jobKey };

    if (job.activeLeaseId && leaseId && job.activeLeaseId !== leaseId) {
      return { status: "success", ignoredStale: true };
    }

    var nowMs = Date.now();
    job.updatedAt = nowMs;
    if (payload.notebookUrl) job.notebookUrl = String(payload.notebookUrl);

    if (payload.releaseOnError) {
      // Sau khi Acc cũ thất bại đủ 3 lần: kiểm toán lại Drive 1A giữ nguyên phần đã xong, gỡ khóa Khối Acc cũ & giao Acc rảnh chạy tiếp!
      var errSlot = senderKey || job.assignedAccSlot || "";
      if (!job.failedWorkers) job.failedWorkers = {};
      if (errSlot) job.failedWorkers[errSlot] = nowMs;

      var rawAuthErr = String(payload.accSlot || "").trim();
      var bindings = getNlmGradeBindings_();
      var bindChanged = false;
      if (errSlot && bindings[errSlot]) { delete bindings[errSlot]; bindChanged = true; }
      if (rawAuthErr && bindings[rawAuthErr]) { delete bindings[rawAuthErr]; bindChanged = true; }
      if (bindChanged) saveNlmGradeBindings_(bindings);

      var fAudit = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
      var allDoneNow = auditLive1ACandidatesOnDrive_(fAudit, jobKey, job, nowMs);
      var remMiss = ELT_STEP_ORDER_.filter(function(s) {
        return !(job.completedCandidates && job.completedCandidates[s] && job.completedCandidates[s].done);
      }).map(function(s) { return ELT_STEP_SHORT_[s]; });

      job.assignedAccSlot = "";
      job.assignedWorkerId = "";
      job.activeLeaseId = "";
      job.stepLeases = {};
      job.claimTimestamp = 0;
      clearAllStepLocksForJob_(cache, jobKey);

      if (allDoneNow) {
        job.phaseStatus = "PHASE_1_DONE_CURATION";
        job.checkpointDetail = "🎉 Drive đã đủ 3/3 List trong 1A! Bấm Duyệt trên App.";
      } else {
        job.phaseStatus = "PHASE_1_WAITING_NLM";
        job.checkpointDetail = "🔄 [" + errSlot.replace(/^nb:/, "").slice(0, 6) + "] lỗi 3/3 lần ➔ Mở khóa cho Acc khác kiểm tra Drive & làm tiếp [" + remMiss.join(", ") + "]!";
        cache.put(ELT_V2.CACHE_WAKEUP_TS, String(nowMs), 21600);
      }
      idx[jobKey] = job;
      saveJobsIndex_(idx);
      syncJobToMonitorSheet_(job);
      appendSysLog_("FAILOVER", jobKey, "🔄 [" + errSlot.replace(/^nb:/, "").slice(0, 6) + "] fail 3/3 ➔ Mở khóa cho Acc khác làm tiếp [" + remMiss.join(",") + "]");
      return { status: "success", releasedForFailover: true, remainingMissing: remMiss };
    }

    job.claimTimestamp = nowMs;
    if (stepKey && job.assignedAccSlot) {
      job.stepLeases = {};
      job.stepLeases[stepKey] = { workerKey: job.assignedAccSlot, leaseId: job.activeLeaseId || leaseId, claimedAt: nowMs, lastAliveAt: nowMs };
    }
    if (payload.checkpointDetail) job.checkpointDetail = String(payload.checkpointDetail);
    if (payload.phaseStatus) job.phaseStatus = String(payload.phaseStatus);
    idx[jobKey] = job;
    saveJobsIndex_(idx);
    if (job.phaseStatus === "PHASE_1_DONE_CURATION" || job.phaseStatus.indexOf("PHASE_2_") === 0) {
      job.assignedAccSlot = "";
      job.activeLeaseId = "";
      job.stepLeases = {};
      clearAllStepLocksForJob_(cache, jobKey);
      saveJobsIndex_(idx);
      syncJobToMonitorSheet_(job);
    } else if (job.assignedAccSlot && (job.activeLeaseId || leaseId)) {
      cache.put(jobLockCacheKey_(jobKey), JSON.stringify({
        workerKey: job.assignedAccSlot, leaseId: job.activeLeaseId || leaseId, step: stepKey, ts: nowMs
      }), 140);
    }
    return { status: "success" };
  } finally {
    lock.releaseLock();
  }
}

function sanitizeNlmCandidateTextServer_(raw) {
  var lines = String(raw || "").replace(/\r\n/g, "\n").split("\n");
  var cleaned = [];
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i].trim();
    if (!l) { cleaned.push(""); continue; }
    if (/^(more_horiz|expand_more|expand_less|content_copy|thumb_up|thumb_down|keep|save_alt|check|close)$/i.test(l)) continue;
    if (/^\d{1,3}$/.test(l)) continue;
    if (/^[.,;:]+$/.test(l)) continue;
    cleaned.push(lines[i].replace(/\s+more_horiz\b/gi, ""));
  }
  return cleaned.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function handleSaveCandidatePart_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  var cache = CacheService.getScriptCache();
  try {
    var jobKey = String(payload.jobKey || "").trim();
    var listType = String(payload.listType || "").toLowerCase();
    var content = sanitizeNlmCandidateTextServer_(payload.content || "");

    if (ELT_STEP_ORDER_.indexOf(listType) === -1) {
      return { status: "error", message: "listType không hợp lệ: " + listType };
    }
    if (!isValid1ACandidateContent_(content)) {
      return { status: "error", message: "Từ chối lưu 1A: NotebookLM chưa bật nguồn (0 nguồn) hoặc trả lời chưa đủ chuẩn!" };
    }

    var idx = getJobsIndex_(true);
    var job = idx[jobKey];
    if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

    var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
    var fileName = "[" + jobKey + "]_CANDIDATES_" + listType.toUpperCase() + ".txt";
    var saved = upsertTextFile_(f.cand1A, fileName, content);

    if (!job.candidateFileIds) job.candidateFileIds = {};
    if (!job.completedCandidates) job.completedCandidates = {};

    job.candidateFileIds[listType] = saved.id;
    job.completedCandidates[listType] = {
      done: true,
      chars: content.length,
      savedAt: Date.now()
    };

    var hasWf = Boolean(job.completedCandidates.wordform && job.completedCandidates.wordform.done);
    var hasVoc = Boolean(job.completedCandidates.vocab && job.completedCandidates.vocab.done);
    var hasPrep = Boolean(job.completedCandidates.prep && job.completedCandidates.prep.done);
    var all3Done = (hasWf && hasVoc && hasPrep);

    if (all3Done) {
      job.phaseStatus = "PHASE_1_DONE_CURATION";
      job.assignedAccSlot = "";
      job.activeLeaseId = "";
      job.stepLeases = {};
      job.checkpointDetail = "🎉 Đủ 3/3 danh sách (WF + Prep + Vocab) trong 1A! Đang tự đổ xuống Bước 4.";
      clearAllStepLocksForJob_(cache, jobKey);
    } else {
      var doneArr = [];
      if (hasWf) doneArr.push("WF✓");
      if (hasPrep) doneArr.push("Prep✓");
      if (hasVoc) doneArr.push("Vocab✓");
      var nextMissing = ELT_STEP_ORDER_.filter(function(s) { return !(job.completedCandidates[s] && job.completedCandidates[s].done); })[0] || "";
      job.claimTimestamp = Date.now();
      job.stepLeases = {};
      if (nextMissing && job.assignedAccSlot) {
        job.stepLeases[nextMissing] = { workerKey: job.assignedAccSlot, leaseId: job.activeLeaseId || "", claimedAt: job.claimTimestamp, lastAliveAt: job.claimTimestamp };
      }
      job.checkpointDetail = "✅ [" + (job.assignedAccSlot || "NLM").replace(/^nb:/, "").slice(0, 6) + "] đã lưu 1A: " + doneArr.join(" ") + (nextMissing ? (" ➔ Đang làm tiếp " + ELT_STEP_SHORT_[nextMissing] + "...") : "");
      if (job.assignedAccSlot && job.activeLeaseId) {
        cache.put(jobLockCacheKey_(jobKey), JSON.stringify({
          workerKey: job.assignedAccSlot, leaseId: job.activeLeaseId, step: nextMissing, ts: Date.now()
        }), 140);
      }
    }

    job.updatedAt = Date.now();
    idx[jobKey] = job;
    saveJobsIndex_(idx);
    syncJobToMonitorSheet_(job);
    appendSysLog_("DRIVE-1A", jobKey, "✅ Lưu xong " + listType.toUpperCase() + " (" + content.length + "kt)" + (all3Done ? " — ĐỦ 3/3 LIST!" : ""));

    return {
      status: "success",
      jobKey: jobKey,
      listType: listType,
      fileId: saved.id,
      all3Done: all3Done,
      phaseStatus: job.phaseStatus,
      completedCandidates: job.completedCandidates
    };
  } finally {
    lock.releaseLock();
  }
}

// =========================================================================================
// 6. GIAI ĐOẠN 4 — TẢI 3 LIST VỀ TRẠM DUYỆT & KHÓA CỨNG 1B + CỘNG DỒN CUMULATIVE SHEETS
// =========================================================================================

function stripAuxHeader_(txt) {
  var lines = String(txt || "").split("\n");
  if (lines.length && lines[0].indexOf("===") === 0) lines.shift();
  var body = lines.join("\n").trim();
  return body === "(Không có dữ liệu)" ? "" : body;
}

function handleLoadJobCandidates_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_";

  // Thứ tự ưu tiên: Bản đã khóa 1B -> Bản đã CHỐT FIX 3 KHUNG -> Bản thô 1A từ NLM
  var lockedIds = job.lockedFileIds || {};
  var fixedIds = job.fixedCurationFileIds || {};
  var candIds = job.candidateFileIds || {};

  var fixedWf = readDriveTextById_(fixedIds.wordform) || readDriveTextByName_(f.cand1A, prefix + "FIXED_WORDFORM.txt");
  var fixedVoc = readDriveTextById_(fixedIds.vocab) || readDriveTextByName_(f.cand1A, prefix + "FIXED_VOCAB.txt");
  var fixedPrep = readDriveTextById_(fixedIds.prep) || readDriveTextByName_(f.cand1A, prefix + "FIXED_PREP.txt");
  var hasFixed = Boolean(fixedWf || fixedVoc || fixedPrep);

  var wf = readDriveTextById_(lockedIds.wordform) || fixedWf || readDriveTextById_(candIds.wordform) || readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_WORDFORM.txt");
  var voc = readDriveTextById_(lockedIds.vocab) || fixedVoc || readDriveTextById_(candIds.vocab) || readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_VOCAB.txt");
  var prep = readDriveTextById_(lockedIds.prep) || fixedPrep || readDriveTextById_(candIds.prep) || readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_PREP.txt");

  var auxIds = job.auxFileIds || {};
  var mustRaw = readDriveTextById_(auxIds.mustText) || readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt");
  var doneRaw = readDriveTextById_(auxIds.doneVocabText) || readDriveTextByName_(f.ready0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt");
  var wfSrcRaw = readDriveTextById_(auxIds.wordformText) || readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt");

  return {
    status: "success",
    job: job,
    isLocked: Boolean(lockedIds.master),
    isCurationFixed: hasFixed,
    curationFixedAt: Number(job.curationFixedAt || 0),
    wordform: wf,
    vocab: voc,
    prep: prep,
    mustText: stripAuxHeader_(mustRaw),
    doneVocabText: stripAuxHeader_(doneRaw),
    wordformSourceText: stripAuxHeader_(wfSrcRaw),
    traBaiTsv: readDriveTextByName_(f.lock1B, prefix + "TRABAI_VOCAB_BANK.tsv"),
    traBaiTsvUrl: (findDriveFileMeta_(f.lock1B, prefix + "TRABAI_VOCAB_BANK.tsv") || {}).url || ""
  };
}

function handleSaveFixedCurationLists_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var jobKey = String(payload.jobKey || "").trim();
    var idx = getJobsIndex_(true);
    var job = idx[jobKey];
    if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

    var wf = String(payload.fixedWordform || "").trim();
    var voc = String(payload.fixedVocab || "").trim();
    var prep = String(payload.fixedPrep || "").trim();
    if (!wf && !voc && !prep) return { status: "error", message: "Cả 3 khung đang trống, chưa có dữ liệu để CHỐT FIX!" };

    var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
    var prefix = "[" + jobKey + "]_";
    var nowMs = Date.now();

    var fWf = upsertTextFile_(f.cand1A, prefix + "FIXED_WORDFORM.txt", wf);
    var fVoc = upsertTextFile_(f.cand1A, prefix + "FIXED_VOCAB.txt", voc);
    var fPrep = upsertTextFile_(f.cand1A, prefix + "FIXED_PREP.txt", prep);

    job.fixedCurationFileIds = { wordform: fWf.id, vocab: fVoc.id, prep: fPrep.id };
    job.curationFixedAt = nowMs;
    job.updatedAt = nowMs;
    idx[jobKey] = job;
    saveJobsIndex_(idx);
    appendSysLog_("CURATION", jobKey, "💾 Đã CHỐT FIX 3 khung (WF/Vocab/Prep) lên Drive — sẵn sàng nạp Trạm Trả Bài!");

    return { status: "success", jobKey: jobKey, curationFixedAt: nowMs };
  } finally {
    lock.releaseLock();
  }
}

function extractCleanHeadwordsForSheets_(wfText, vocText, prepText) {
  var set = {};
  var out = [];
  function collect(raw) {
    String(raw || "").split("\n").forEach(function(line) {
      var t = line.trim();
      if (!t) return;
      if (/^(chủ đề|theme|a\.|b\.|phần|===|-|•)/i.test(t) && !/^\d+[.)]/.test(t)) return;
      if (/^(phát sinh|đồng nghĩa|trái nghĩa|ví dụ|syn|ant|ex)\s*:/i.test(t)) return;
      var head = t
        .replace(/^\d+[.)]\s*/, "")
        .split(/[—–|/(]/)[0]
        .replace(/\*/g, "")
        .replace(/\[[^\]]+\]/g, "")
        .trim();
      var key = head.toLowerCase();
      if (head.length >= 2 && head.length <= 45 && !set[key]) {
        set[key] = true;
        out.push(head);
      }
    });
  }
  collect(wfText);
  collect(vocText);
  collect(prepText);
  return out;
}

function appendDoneVocabToCumulativeSheet_(gradeCode, unitName, wordsArr) {
  try {
    if (!wordsArr || !wordsArr.length) return;
    var sheetId = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_SHEET_ID);
    if (!sheetId) return;
    var ss = SpreadsheetApp.openById(sheetId);
    var sh = ss.getSheetByName("1_Cumulative_DONE_VOCAB");
    if (!sh) return;

    var nowStr = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
    var joined = wordsArr.join(", ");
    var lastRow = sh.getLastRow();
    var targetRow = -1;
    if (lastRow >= 2) {
      var vals = sh.getRange(2, 1, lastRow - 1, 2).getValues();
      for (var i = 0; i < vals.length; i++) {
        if (String(vals[i][0]).toUpperCase() === gradeCode && String(vals[i][1]).toUpperCase() === unitName.toUpperCase()) {
          targetRow = i + 2;
          break;
        }
      }
    }
    if (targetRow === -1) sh.appendRow([gradeCode, unitName, joined, nowStr]);
    else sh.getRange(targetRow, 1, 1, 4).setValues([[gradeCode, unitName, joined, nowStr]]);
  } catch (e) {}
}

function handleLockApprovedLists_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var jobKey = String(payload.jobKey || "").trim();
    var idx = getJobsIndex_(true);
    var job = idx[jobKey];
    if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

    var wf = String(payload.approvedWordform || "").trim();
    var voc = String(payload.approvedVocab || "").trim();
    var prep = String(payload.approvedPrep || "").trim();

    var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
    var prefix = "[" + jobKey + "]_";

    var masterSections = [];
    if (wf) masterSections.push("=== 1. PART 1 — WORD FORM ĐÃ LỌC ===\n" + wf);
    if (prep) masterSections.push("=== 2. PART 2 — PREPOSITIONS & PHRASAL VERBS ĐÃ LỌC ===\n" + prep);
    if (voc) masterSections.push("=== 3. PART 3 — VOCABULARY ĐÃ LỌC ===\n" + voc);
    var masterContent =
      "========================================================================\n" +
      "DANH SÁCH TỪ VỰNG ĐÃ DUYỆT & KHÓA CỨNG (00_APPROVED_LOCKED_LISTS)\n" +
      "KHỐI: " + job.gradeCode + " | UNIT: " + job.unitName + " | TRẦN: " + job.targetCeiling + "\n" +
      "========================================================================\n\n" +
      masterSections.join("\n\n") + "\n";

    var fMaster = upsertTextFile_(f.lock1B, prefix + "00_APPROVED_LOCKED_LISTS.txt", masterContent);
    var fWf = upsertTextFile_(f.lock1B, prefix + "LOCKED_WORDFORM.txt", wf);
    var fVoc = upsertTextFile_(f.lock1B, prefix + "LOCKED_VOCAB.txt", voc);
    var fPrep = upsertTextFile_(f.lock1B, prefix + "LOCKED_PREP.txt", prep);

    // Đồng bộ bản Master sang 0B để sẵn sàng cho Pha 2 (Giai đoạn 5)
    upsertTextFile_(f.ready0B, prefix + "00_APPROVED_LOCKED_LISTS.txt", masterContent);

    // Tích lũy từ vựng mới vào Google Sheets 1_Cumulative_DONE_VOCAB
    var extractedWords = extractCleanHeadwordsForSheets_(wf, voc, prep);
    appendDoneVocabToCumulativeSheet_(job.gradeCode, job.unitName, extractedWords);

    job.lockedFileIds = {
      master: fMaster.id,
      wordform: fWf.id,
      vocab: fVoc.id,
      prep: fPrep.id
    };
    job.lockedFileUrl = fMaster.url;
    job.phaseStatus = "PHASE_2_READY_FOR_8_PARTS";
    job.checkpointDetail = "🔒 Đã khóa 3 danh sách vào 1B (" + extractedWords.length + " từ đã lưu kho DONE_VOCAB)! Sẵn sàng Pha 2.";
    job.updatedAt = Date.now();

    idx[jobKey] = job;
    saveJobsIndex_(idx);
    syncJobToMonitorSheet_(job);

    return {
      status: "success",
      jobKey: jobKey,
      lockedFileUrl: fMaster.url,
      cumulativeAddedCount: extractedWords.length,
      phaseStatus: job.phaseStatus
    };
  } finally {
    lock.releaseLock();
  }
}
function handleAutoFillMissingMust_(payload) {
  var missingWords = Array.isArray(payload.missingWords) ? payload.missingWords : [];
  if (!missingWords.length) return { status: "success", filledText: "" };
  var gradeCode = String(payload.gradeCode || "L9").toUpperCase();
  var targetCeiling = (ELT_V2.GRADES[gradeCode] && ELT_V2.GRADES[gradeCode].targetCeiling) || "MAX ADVANCED";

  var prompt =
    "BẠN LÀ CHUYÊN GIA NGÔN NGỮ TIẾNG ANH THCS VIỆT NAM (KHỐI " + gradeCode + " — TRẦN: " + targetCeiling + ").\n" +
    "Hãy điền ĐẦY ĐỦ thông tin từ vựng chuẩn (có dấu * ngay sau từ khóa) cho các từ MUST tiếng Anh sau đây:\n" +
    missingWords.join(", ") + "\n\n" +
    "BẮT BUỘC phân loại mỗi từ vào đúng nhóm [VOCAB] hoặc [PREP] (chỉ đưa vào [PREP] nếu là cụm giới từ/phrasal verb thực sự) theo ĐÚNG mẫu sau (không lời chào, không giải thích thừa):\n" +
    "[VOCAB]\n" +
    "WORD* (n/v/adj/adv) /IPA/ — nghĩa tiếng Việt\n" +
    "   - Đồng nghĩa: syn1, syn2\n" +
    "   - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
    "   - Ví dụ: Short natural sentence with WORD*. [Dịch tiếng Việt]\n\n" +
    "[PREP] (QUY TẮC VIẾT HOA: CHỈ viết IN HOA duy nhất GIỚI TỪ/TIỂU TỪ, kể cả khi giới từ đứng đầu cụm — VD: AT an early age*, BY chance*, prepare FOR*; tất cả các từ khác trong cụm viết thường, CẤM viết kiểu at AN EARLY AGE hay by CHANCE)\n" +
    "phrase PREP* /IPA/ — nghĩa tiếng Việt\n" +
    "   - Đồng nghĩa: syn1, syn2\n" +
    "   - Trái nghĩa: ant1, ant2\n" +
    "   - Ví dụ: Short natural sentence with phrase PREP*. [Dịch tiếng Việt]";

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "fast", prompt, 8192, { preferGroq: payload.preferGroq !== false });
  return { status: "success", filledText: aiRes.text, usedModel: aiRes.usedModel, usedEndpoint: aiRes.usedEndpoint || "", usedKeyIndex: aiRes.usedKeyIndex, latencyMs: aiRes.latencyMs || 0 };
}

function handleUpgradeVocabCollocations_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var gradeCode = String(payload.gradeCode || (jobKey.split("_")[0]) || "L8").toUpperCase();
  var targetCeiling = (ELT_V2.GRADES[gradeCode] && ELT_V2.GRADES[gradeCode].targetCeiling) || "MAX ADVANCED";
  var curVocab = String(payload.currentVocab || "").trim();
  var mustText = String(payload.mustText || "").trim();
  var doneText = String(payload.doneVocabText || "").trim();
  var excludeOther = String(payload.excludeOtherText || "").trim();

  var ocrExcerpt = "";
  if (jobKey) {
    var idx = getJobsIndex_(false);
    var job = idx[jobKey];
    if (job && job.fullOcrFileId) ocrExcerpt = readDriveTextById_(job.fullOcrFileId).slice(0, 9000);
  }

  var prompt =
    "VAI TRÒ: Chuyên gia biên soạn từ vựng luyện thi THCS/HSG (" + gradeCode + " ➔ trần " + targetCeiling + ").\n" +
    "NHIỆM VỤ: NÂNG CẤP & HOÀN THIỆN DANH SÁCH VOCABULARY CHUẨN COLLOCATION (mục tiêu 46–50 mục chất lượng cao, chia ĐÚNG 3 CHỦ ĐỀ cân đối):\n" +
    "1. LUẬT COLLOCATION 2–4 TỪ (BẮT BUỘC): ≥75%–85% danh sách PHẢI ở dạng **Collocation / Cụm cố định 2–4 từ** đắt giá (Verb+Noun, Adj+Noun, Noun+Noun — VD: RELEASE LANTERNS, WORSHIP ANCESTORS, KEEP TRADITIONS ALIVE, FAMILY REUNION, COASTAL AREA). CHỈ giữ 1 từ đơn khi từ đó cực kỳ đặc trưng/học thuật đứng độc lập mà ghép thêm sẽ bị gượng (VD: ACROBATICS*, LONGEVITY*, MONK*).\n" +
    "2. BẢO TOÀN 100% TỪ MUST (*): Mọi từ có dấu `*` trong danh sách hiện tại (và trong MUST) PHẢI giữ nguyên mặt từ khóa + dấu `*` ở cuối (nếu nâng từ đơn MUST lên collocation thì giữ nguyên mặt từ MUST bên trong cụm và đặt `*` cuối cụm, VD: `RELEASE LANTERNS*`).\n" +
    "3. CẤM TRÙNG 100%: TUYỆT ĐỐI KHÔNG lặp bất kỳ từ nào trong DONE_VOCAB hoặc danh sách Word Form / Prep đã chọn.\n" +
    "4. Bù thêm các collocation sát ngữ cảnh Unit (từ trích đoạn OCR bên dưới) để đạt đủ 46–50 mục cân bằng (Danh/Cụm danh từ ~45%, Tính từ ~25%, Cụm động từ/hành động ~30%). Sắp xếp ABC trong từng Chủ đề.\n" +
    "5. Định dạng chuẩn (KHÔNG lời chào, KHÔNG câu hỏi kết):\n" +
    "CHỦ ĐỀ 1: [TÊN CHỦ ĐỀ]\n" +
    "1. FAMILY REUNION* (n) /ˈfæməli riːˈjuːniən/ — cuộc sum họp gia đình\n" +
    "   - Đồng nghĩa: family gathering, get-together\n" +
    "   - Trái nghĩa: \n" +
    "   - Ví dụ: Tet is a warm FAMILY REUNION*. [Tết là một cuộc sum họp gia đình ấm áp.]\n\n" +
    "=== DANH SÁCH VOCAB HIỆN TẠI CẦN NÂNG CẤP ===\n" + curVocab + "\n\n" +
    "=== TỪ BẮT BUỘC (MUST) ===\n" + (mustText || "(Không có)").slice(0, 2500) + "\n\n" +
    "=== CẤM LẶP (WORD FORM & PREP ĐÃ CHỌN) ===\n" + (excludeOther || "(Không có)").slice(0, 2500) + "\n\n" +
    "=== CẤM LẶP (DONE_VOCAB) ===\n" + (doneText || "(Không có)").slice(0, 3000) + "\n\n" +
    (ocrExcerpt ? ("=== NGỮ CẢNH OCR GỐC CỦA UNIT ===\n" + ocrExcerpt) : "");

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "deep", prompt, 16384, { fastFail: true, maxTotalMs: 55000 });
  return { status: "success", upgradedVocab: aiRes.text, usedModel: aiRes.usedModel, usedEndpoint: aiRes.usedEndpoint || "", usedKeyIndex: aiRes.usedKeyIndex, latencyMs: aiRes.latencyMs || 0 };
}

function handleFixSingleCurationBox_(payload) {
  var boxType = String(payload.boxType || "").toLowerCase().trim();
  if (["wf", "voc", "prep"].indexOf(boxType) === -1) {
    return { status: "error", message: "Loại khung không hợp lệ: " + boxType };
  }
  var rawContent = String(payload.boxContent || "").trim();
  if (!rawContent) {
    return { status: "error", message: "Khung này đang trống, chưa có dữ liệu để FIX!" };
  }

  var jobKey = String(payload.jobKey || "").trim();
  var gradeCode = String(payload.gradeCode || (jobKey.split("_")[0]) || "L8").toUpperCase();
  var targetCeiling = (ELT_V2.GRADES[gradeCode] && ELT_V2.GRADES[gradeCode].targetCeiling) || "MAX ADVANCED";
  var mustText = String(payload.mustText || "").trim();
  var doneText = String(payload.doneVocabText || "").trim();
  var otherHeads = String(payload.otherBoxesHeads || "").trim();

  var specificRules = "";
  if (boxType === "wf") {
    specificRules =
      "LOẠI KHUNG: **1️⃣ WORD FORM (HỌ TỪ LOẠI)**.\n" +
      "- MỌI mục BẮT BUỘC phải hoàn chỉnh đủ 5 dòng (CẤM để mục cụt chỉ có `— [C]` hay `— [U]`):\n" +
      "  1. ROOT_WORD* (pos) /IPA/ — [C/U nếu là danh từ] Nghĩa tiếng Việt\n" +
      "     - Phát sinh: deriv1 (pos), deriv2 (pos)...\n" +
      "     - Đồng nghĩa: syn1, syn2\n" +
      "     - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
      "     - Ví dụ: Short natural sentence ≤8 words with ROOT_WORD*. [Dịch tiếng Việt]\n" +
      "- BẮT BUỘC ghi `[C]`/`[U]`/`[C/U]` LIỀN TRÊN CÙNG 1 DÒNG với nghĩa tiếng Việt (VD: `POPULARITY* (n) /ˌpɒpjuˈlærəti/ — [U] sự phổ biến, sự được ưa chuộng`).\n" +
      "- Phát sinh: BẮT BUỘC điền ĐẦY ĐỦ tất cả dạng từ CÙNG GỐC HÌNH THÁI phổ biến (N, V, ADJ, ADV + trái nghĩa tiền tố un-/in-/im-/dis-... nếu thông dụng). TUYỆT ĐỐI KHÔNG đưa từ đồng nghĩa khác gốc vào dòng Phát sinh; KHÔNG gắn dấu `*` cho từ phát sinh.\n" +
      "- Sắp xếp toàn bộ theo thứ tự ABC và đánh số lại sạch `1., 2., 3...`.";
  } else if (boxType === "voc") {
    specificRules =
      "LOẠI KHUNG: **2️⃣ VOCABULARY (TỪ VỰNG CHỦ ĐỀ)**.\n" +
      "- Giữ nguyên cấu trúc 3 CHỦ ĐỀ (`CHỦ ĐỀ 1:`, `CHỦ ĐỀ 2:`, `CHỦ ĐỀ 3:`). Từ khóa viết IN HOA (giữ nguyên `*` nếu là MUST).\n" +
      "- MỌI mục BẮT BUỘC đủ 4 dòng hoàn chỉnh (CẤM để mục cụt/thiếu tiếng Anh/thiếu ví dụ):\n" +
      "  1. KEYWORD* (pos) /IPA/ — Nghĩa tiếng Việt\n" +
      "     - Đồng nghĩa: syn1, syn2\n" +
      "     - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
      "     - Ví dụ: Short natural sentence with KEYWORD*. [Dịch tiếng Việt]\n" +
      "- Sắp xếp ABC và đánh số lại `1., 2., 3...` trong từng Chủ đề.";
  } else {
    specificRules =
      "LOẠI KHUNG: **3️⃣ PREP & PHRASAL VERBS**.\n" +
      "- Giữ nguyên 2 nhóm `A. PREPOSITIONS` và `B. PHRASAL VERBS`.\n" +
      "- QUY TẮC VIẾT HOA TUYỆT ĐỐI: CHỈ viết IN HOA duy nhất GIỚI TỪ / TIỂU TỪ mục tiêu trong cụm & câu ví dụ (VD: `AT an early age`, `BY chance`, `dependent ON*`, `stick TO`, `come UP WITH`), tất cả các chữ khác trong cụm viết thường 100%.\n" +
      "- MỌI mục BẮT BUỘC đủ 4 dòng hoàn chỉnh:\n" +
      "  1. phrase PREP* /IPA/ — Nghĩa tiếng Việt\n" +
      "     - Đồng nghĩa: syn1, syn2\n" +
      "     - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
      "     - Ví dụ: Short natural sentence with phrase PREP*. [Dịch tiếng Việt]\n" +
      "- Sắp xếp ABC và đánh số lại `1., 2., 3...` trong từng nhóm A và B.";
  }

  var prompt =
    "VAI TRÒ: Chuyên gia kiểm định & sửa lỗi dữ liệu từ vựng tiếng Anh THCS (" + gradeCode + " — trần " + targetCeiling + ").\n" +
    "NHIỆM VỤ: RÀ SOÁT, SỬA MỌI LỖI HỎNG & HOÀN THIỆN 100% DANH SÁCH TRONG KHUNG BÊN DƯỚI.\n\n" +
    "CÁC LỖI PHẢI TỰ ĐỘNG PHÁT HIỆN VÀ SỬA SẠCH:\n" +
    "1. **Gộp mục bị cắt đôi**: Nếu 1 từ bị tách phần đầu tiếng Anh (VD: `18. POPULARITY* (n) /.../ — [U]`) khỏi phần nghĩa + Phát sinh/Ví dụ nằm ở dòng khác (VD: `24. sự phổ biến` + `- Phát sinh: popular...`), HÃY GỘP CHÚNG LẠI THÀNH 1 MỤC HOÀN CHỈNH DUY NHẤT.\n" +
    "2. **Khôi phục dòng chỉ có tiếng Việt**: Nếu có mục bị mất từ tiếng Anh (VD: `26. sự thông cảm` nhưng bên dưới có `- Phát sinh: sympathize...` và `Ví dụ: ... SYMPATHY`), hãy khôi phục đúng từ gốc tiếng Anh (`SYMPATHY`) kèm POS + `/IPA/`.\n" +
    "3. **Tách dòng bị dính & xóa số thừa**: Tách các mục bị dính liền trên 1 dòng (VD: `1. 8. EXPORT ... — [C/U]ACT ...`) thành từng mục độc lập, xóa số thứ tự kép.\n" +
    "4. **Bổ sung đầy đủ thông tin thiếu**: Bất kỳ mục nào bị cụt (thiếu nghĩa tiếng Việt, thiếu `/IPA/`, thiếu dòng `- Phát sinh:`, thiếu Đồng nghĩa hoặc thiếu câu Ví dụ + `[Dịch VN]`) phải tự động điền đầy đủ, chuẩn xác.\n" +
    "5. **Bảo toàn 100% từ hiện có & dấu `*` MUST**: KHÔNG xóa bớt từ hợp lệ đang có trong khung; GIỮ ĐÚNG dấu `*` sau mọi từ đang có `*` hoặc nằm trong danh sách MUST. Chỉ loại bỏ mục bị trùng lặp chính nó trong khung hoặc trùng với DONE_VOCAB.\n" +
    "6. CHỈ xuất danh sách sạch cuối cùng — TUYỆT ĐỐI KHÔNG lời chào, KHÔNG giải thích, KHÔNG Markdown code block.\n\n" +
    specificRules + "\n\n" +
    "=== TỪ MUST BẮT BUỘC GIỮ DẤU * ===\n" + (mustText || "(Không có)").slice(0, 2000) + "\n\n" +
    "=== TỪ DONE_VOCAB (LOẠI BỎ NẾU TRÙNG) ===\n" + (doneText || "(Không có)").slice(0, 2000) + "\n\n" +
    (otherHeads ? ("=== TỪ ĐÃ Ở 2 KHUNG KIA (TRÁNH THÊM TRÙNG) ===\n" + otherHeads.slice(0, 1800) + "\n\n") : "") +
    "=== DỮ LIỆU KHUNG HIỆN TẠI CẦN FIX ===\n" + rawContent;

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "fast", prompt, 16384, {
    fastFail: true,
    noThink: true,
    preferStableFast: true,
    temperature: 0.15,
    maxTotalMs: 55000,
    preferGroq: payload.preferGroq !== false
  });
  appendSysLog_("FIX-BOX", jobKey || gradeCode, "🔧 Đã FIX sạch khung [" + boxType.toUpperCase() + "] (" + aiRes.text.length + "kt • " + aiRes.usedModel + ")");
  return {
    status: "success",
    boxType: boxType,
    fixedContent: aiRes.text,
    usedModel: aiRes.usedModel,
    usedEndpoint: aiRes.usedEndpoint || "",
    usedKeyIndex: aiRes.usedKeyIndex,
    latencyMs: aiRes.latencyMs || 0
  };
}

function compactTraBaiSourceForAi_(raw, kind) {
  var lines = String(raw || "").replace(/\r\n/g, "\n").split("\n");
  var kept = [];
  var itemCount = 0;
  lines.forEach(function(line) {
    var t = line.trim();
    if (!t) return;
    if (/^(?:chủ đề|theme|a\.\s*preposition|b\.\s*phrasal|===)/i.test(t) && !/^\d+[.)]/.test(t)) return;
    if (/^[-•*]?\s*(?:đồng nghĩa|trái nghĩa|ví dụ|syn|ant|ex|s|a)\s*:/i.test(t)) return;
    if (/^[-•*]?\s*phát sinh\s*:/i.test(t)) {
      if (kind === "wordform") kept.push("   " + t.replace(/^[-•*]\s*/, "- "));
      return;
    }
    if (/^\s+[-•]/.test(line)) return;
    var compactLine = t.replace(/\s*\(\d+\s*(?:x|lần)[^)]*\)/gi, "").replace(/\s*\[Bù[^\]]*\]/gi, "").replace(/\s*\/[^\/\n]{2,55}\/\s*/g, " ").replace(/\s{2,}/g, " ").trim();
    if (/[a-zA-Z]{2,}/.test(compactLine)) {
      itemCount++;
      kept.push(compactLine);
    }
  });
  return { text: kept.join("\n"), count: itemCount };
}

function parseSingleCategoryTraBaiRows_(rawText, forcedType, defaultUnitNum) {
  var clean = String(rawText || "").replace(/\r\n/g, "\n").replace(/^```[^\n]*\n?/gm, "").replace(/```$/gm, "").trim();
  var defUnit = String(defaultUnitNum || "1").replace(/[^\d]/g, "") || "1";
  var fixStar = function(s) {
    return String(s || "")
      .replace(/~/g, "")
      .replace(/\*+([A-Za-z][A-Za-z0-9\s'\/-]*?)\*+/g, "$1*")
      .replace(/\*{2,}/g, "*")
      .trim();
  };

  var out = [];
  clean.split("\n").forEach(function(rawLine) {
    var line = rawLine.trim();
    if (!line || line.indexOf("\t") === -1) return;
    var cols = rawLine.split("\t").map(function(c) { return fixStar(c); });
    if (/^unit$/i.test(cols[0]) && /thể\s*loại/i.test(cols[1] || "")) return;
    while (cols.length < 6) cols.push("");
    if (cols.length > 6) cols = cols.slice(0, 5).concat([cols.slice(5).join(" ")]);

    var typ = forcedType || String(cols[1] || "").toLowerCase().replace(/[^a-z]/g, "");
    if (typ === "vocabulary" || typ === "voc") typ = "vocab";
    else if (typ === "wf" || typ === "wordforms") typ = "wordform";
    else if (typ === "preposition" || typ === "prepositions" || typ === "phrasalverb") typ = "prep";
    if (["vocab", "wordform", "prep"].indexOf(typ) === -1) return;

    var unitDigits = String(cols[0] || "").replace(/[^\d]/g, "") || defUnit;
    var c2 = cols[2], c3 = cols[3], c4 = "", c5 = cols[5];
    var wfMismatch = false;

    if (!c2 && !c3) return;
    if (typ === "vocab") {
      c4 = "";
      c5 = "";
    } else if (typ === "wordform") {
      c2 = c2.toUpperCase();
      c3 = c3.toLowerCase();
      c4 = "";
      var dCnt = c3 ? c3.split("|").map(function(x) { return x.trim(); }).filter(Boolean).length : 0;
      var fCnt = c5 ? c5.split("|").map(function(x) { return x.trim(); }).filter(Boolean).length : 0;
      if (dCnt > 0 && fCnt !== dCnt) wfMismatch = true;
    } else if (typ === "prep") {
      c3 = c3.toUpperCase();
      c4 = "";
      if (c2) {
        c2 = c2.replace(/^BE\s+/i, "be ").replace(/\(\d+\s*(?:x|lần)[^)]*\)/gi, "").replace(/\s{2,}/g, " ").trim();
        if (c2.indexOf("...") === -1) c2 = c2 + " ...";
      }
    }

    out.push({ cols: [unitDigits, typ, c2, c3, c4, c5], type: typ, wfMismatch: wfMismatch });
  });
  return out;
}

function buildSingleCategoryTraBaiPrompt_(kind, unitNum, compactText, expectedCount, part1Ref) {
  var commonHead =
    "Xuất BẢNG TSV THUẦN (ngăn cách bằng ký tự TAB `\\t`, KHÔNG tiêu đề cột, KHÔNG giải thích, KHÔNG Markdown table, KHÔNG code block, KHÔNG bỏ sót bất kỳ mục nào trong tổng số " + expectedCount + " mục bên dưới).\n" +
    "Mỗi dòng BẮT BUỘC đúng 6 ô ngăn bằng TAB: `Unit\\tThể loại\\tCột C\\tCột D\\tCột E\\tCột F`.\n" +
    "- Cột A (Unit): ghi đúng số `" + unitNum + "`.\n" +
    "- Cột B (Thể loại): ghi đúng chữ `" + kind + "`.\n" +
    "- Giữ dấu sao `*` của đúng từ được đánh dấu trong nguồn, CHỈ đặt 1 dấu `*` ở cuối từ/cụm (`ACTIVE*`, `appearance*`, `do DIY*`); cấm `*ACTIVE*`, cấm ký tự `~`.\n" +
    "- Xuất ĐỦ 100% TẤT CẢ " + expectedCount + " dòng theo đúng thứ tự nguồn, KHÔNG dừng giữa chừng!\n\n";

  if (kind === "vocab") {
    return commonHead +
      "QUY TẮC RIÊNG CHO VOCAB:\n" +
      "- Cột C: gợi ý/nghĩa tiếng Việt ngắn gọn, tự nhiên.\n" +
      "- Cột D: đáp án tiếng Anh tương ứng. Nếu là collocation/cụm nhiều từ thì **động từ/từ nối viết thường + TỪ KHÓA CHÍNH VIẾT HOA** (VD: `do DIY*`, `fold ORIGAMI*`, `wear BRACELETS*`, `play PUZZLES*`, `release LANTERNS*`, `family REUNION*`); nếu là 1 từ đơn đặc trưng thì viết IN HOA (VD: `LONGEVITY*`, `ACROBATICS*`).\n" +
      "- Cột E và Cột F: ĐỂ TRỐNG (vẫn giữ đủ 2 dấu TAB cuối dòng).\n\n" +
      "DANH SÁCH VOCAB NGUỒN (" + expectedCount + " mục):\n" + compactText;
  }

  if (kind === "wordform") {
    return commonHead +
      "QUY TẮC RIÊNG CHO WORDFORM:\n" +
      "- Cột C: từ gốc tiếng Anh, viết HOA 100% (VD: `ACTIVE*`, `RELAX`, `SATISFY`).\n" +
      "- Cột D: liệt kê toàn bộ các dạng từ phát sinh theo đúng thứ tự nguồn, theo mẫu `pos: form | pos: form`. TOÀN BỘ cột D viết thường 100%, tuyệt đối không có chữ in hoa; nhãn từ loại cũng viết thường (VD: `n: relaxation | adj: relaxing`).\n" +
      "- Cột E: ĐỂ TRỐNG.\n" +
      "- Cột F: ghi nghĩa tiếng Việt tương ứng với từng dạng từ trong cột D, cùng thứ tự và cách nhau bằng ` | ` (số lượng nghĩa ở F BẮT BUỘC bằng chính xác số lượng dạng từ ở D; nếu nguồn chưa ghi sẵn nghĩa cho từng dạng từ phát sinh đã liệt kê, hãy điền nghĩa tiếng Việt ngắn gọn, chuẩn xác tương ứng 1:1 cho đúng các dạng từ đó — không gộp, không bỏ sót, không tự bịa thêm dạng từ ngoài nguồn).\n\n" +
      (part1Ref ? ("BẢNG THAM CHIẾU NGHĨA PART 1 (NẾU CÓ):\n" + part1Ref.slice(0, 6000) + "\n\n") : "") +
      "DANH SÁCH WORDFORM NGUỒN (" + expectedCount + " mục):\n" + compactText;
  }

  return commonHead +
    "QUY TẮC RIÊNG CHO PREP:\n" +
    "- Cột C: cụm/câu gợi ý; LUÔN xóa giới từ/tiểu từ cần đoán và thay đúng vị trí bằng `...` (VD: `chat ...`, `famous ...`, `be interested ...`, `keep ... touch`, `... the phone`, `cut ... on`).\n" +
    "- Cột D: chỉ ghi giới từ/tiểu từ làm đáp án, VIẾT HOA 100% (VD: `UP`, `IN`, `OFF`, `AT`, `BY`).\n" +
    "- Cột E: ĐỂ TRỐNG.\n" +
    "- Cột F: nghĩa tiếng Việt của cụm/câu.\n\n" +
    "DANH SÁCH PREP NGUỒN (" + expectedCount + " mục):\n" + compactText;
}

function handleGenerateTraBaiTsv_(payload) {
  var HEADER = "Unit\tThể loại\tTừ gốc / Tiếng Việt\tĐáp án (Quy tắc điền)\tCâu hỏi Ngữ pháp - Nếu là vocab thì bỏ trống\tNghĩa VN";
  var jobKey = String(payload.jobKey || "").trim();
  var unitNum = String(payload.unitNumber || "").replace(/[^\d]/g, "");
  if (!unitNum && jobKey) {
    var mU = jobKey.match(/UNIT[_\s-]*(\d+)/i);
    if (mU) unitNum = mU[1];
  }
  unitNum = unitNum || "1";

  var vocCompact = compactTraBaiSourceForAi_(payload.selectedVocab || "", "vocab");
  var wfCompact = compactTraBaiSourceForAi_(payload.selectedWordform || "", "wordform");
  var prepCompact = compactTraBaiSourceForAi_(payload.selectedPrep || "", "prep");

  if (!vocCompact.count && !wfCompact.count && !prepCompact.count) {
    return { status: "error", message: "Cả 3 ô Từ Trả Bài đang trống! Hãy chọn từ trước khi chốt." };
  }

  var part1Ref = "";
  var unitFolders = null;
  if (jobKey) {
    var idx = getJobsIndex_(false);
    var job = idx[jobKey];
    if (job) {
      unitFolders = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
      var p1Id = job.parts2AFileIds && job.parts2AFileIds[1];
      part1Ref = readDriveTextById_(p1Id) || readDriveTextByName_(unitFolders.out2A, "[" + jobKey + "]_PART_1.txt") || "";
    }
  }

  var apiKeys = payload.apiKeys || [];
  var t0All = Date.now();
  var usedModels = [];
  var subOpts = { fastFail: true, noThink: true, preferStableFast: true, temperature: 0.1, maxTotalMs: 32000, preferGroq: payload.preferGroq !== false };

  // Chạy 3 lượt độc lập theo đúng thứ tự: vocab -> wordform -> prep (nhanh, gọn, 0% cụt chữ cuối!)
  var jobsPlan = [
    { kind: "vocab",    compact: vocCompact,  ref: "",       keyShift: 0 },
    { kind: "wordform", compact: wfCompact,   ref: part1Ref, keyShift: 1 },
    { kind: "prep",     compact: prepCompact, ref: "",       keyShift: 2 }
  ];

  var allRows = [];
  var stats = { total: 0, vocab: 0, wordform: 0, prep: 0, wfMismatchCount: 0 };
  var expected = { vocab: vocCompact.count, wordform: wfCompact.count, prep: prepCompact.count };

  jobsPlan.forEach(function(item) {
    if (!item.compact.count) return;
    var pText = buildSingleCategoryTraBaiPrompt_(item.kind, unitNum, item.compact.text, item.compact.count, item.ref);
    var resAi = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, item.keyShift), "fast", pText, 16384, subOpts);
    if (resAi.usedModel && usedModels.indexOf(resAi.usedModel) === -1) usedModels.push(resAi.usedModel);
    var rows = parseSingleCategoryTraBaiRows_(resAi.text, item.kind, unitNum);

    // Nếu lỡ thiếu nhiều hơn 15% số mục (trường hợp cực hiếm) -> thử chạy lại 1 lượt nữa với Key kế tiếp
    if (rows.length < Math.ceil(item.compact.count * 0.85)) {
      try {
        var retryAi = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, item.keyShift + 3), "fast", pText, 24576, subOpts);
        var retryRows = parseSingleCategoryTraBaiRows_(retryAi.text, item.kind, unitNum);
        if (retryRows.length > rows.length) rows = retryRows;
      } catch (eRt) {}
    }

    rows.forEach(function(r) {
      allRows.push(r);
      stats.total++;
      stats[r.type]++;
      if (r.wfMismatch) stats.wfMismatchCount++;
    });
  });

  var dataLines = allRows.map(function(r) { return r.cols.join("\t"); });
  var tsvText = HEADER + (dataLines.length ? ("\n" + dataLines.join("\n")) : "");
  var dataOnlyTsv = dataLines.join("\n");

  var savedUrl = "";
  if (unitFolders && dataLines.length) {
    var savedFile = upsertTextFile_(unitFolders.lock1B, "[" + jobKey + "]_TRABAI_VOCAB_BANK.tsv", tsvText);
    savedUrl = savedFile.url;
  }

  return {
    status: "success",
    jobKey: jobKey,
    unitNumber: unitNum,
    tsvText: tsvText,
    dataOnlyTsv: dataOnlyTsv,
    rows: allRows,
    stats: stats,
    expected: expected,
    savedUrl: savedUrl,
    usedModel: usedModels.join(", "),
    latencyMs: Date.now() - t0All
  };
}
// =========================================================================================
// 7. GIAI ĐOẠN 5 — STUDIO AUTO 10 PARTS (CHUẨN 100% SUPER PROMPT) & XUẤT WORD FULL (.DOCX)
// =========================================================================================

var STAGE5_BRAND = { site: "BaiGiaiDenRoi.com", teacher: "Mr. Tien", selfPronoun: "thầy", studentPronoun: "các bạn" };
var STAGE5_PART_META = {
  1:  { title: "PART 1 — WORD FORM (TỪ LOẠI)", tier: "fast", unlockX: "" },
  2:  { title: "PART 2 — PREPOSITIONS & PHRASAL VERBS", tier: "fast", unlockX: "" },
  3:  { title: "PART 3 — VOCABULARY (TỪ VỰNG CHỦ ĐỀ)", tier: "fast", unlockX: "" },
  4:  { title: "PART 4 — MINDMAP TREE: VERSION A (FULL)", tier: "fast", unlockX: "" },
  5:  { title: "PART 5 — MINDMAP TREE: VERSION B (HỌC SINH TỰ KIỂM TRA - HS)", tier: "fast", unlockX: "" },
  6:  { title: "PART 6 — 3 IMAGE PROMPTS VẼ MINDMAP (WF | PREP | VOCAB)", tier: "deep", unlockX: "" },
  7:  { title: "PART 7 — NGỮ PHÁP TRỌNG TÂM (GRAMMAR MASTER)", tier: "deep", unlockX: "GRAMMAR" },
  8:  { title: "PART 8 — PHÁT ÂM (PHONETICS MASTER — 50Q)", tier: "deep", unlockX: "PHONETICS" },
  9:  { title: "PART 9 — PHÁT ÂM SELF-CHECK (50 CÂU ANNOTATED)", tier: "fast", unlockX: "PART8_50Q" },
  10: { title: "PART 10 — STORY (8A + 8B) + GIẢI MÃ TỪ VỰNG + 12-PANEL COMIC", tier: "deep", unlockX: "OLD_STORY" }
};

function callGeminiWithRotation_(apiKeysInput, tier, promptText, maxTokens, opts) {
  opts = opts || {};
  var cache = CacheService.getScriptCache();
  var allKeyObjs = (apiKeysInput || []).map(function(item, idx) {
    if (typeof item === "string") return { key: item.trim(), uiIndex: idx, pinFirst: false };
    return {
      key: String(item.key || "").trim(), uiIndex: (typeof item.uiIndex === "number" ? item.uiIndex : idx),
      pinFirst: Boolean(item.pinFirst),
      fastModel: String(item.fastModel || "").trim(), deepModel: String(item.deepModel || "").trim(),
      endpointType: String(item.endpointType || "").trim()
    };
  }).filter(function(x) { return x.key.length > 20; });
  var groqKeyObjs = allKeyObjs.filter(function(x) { return x.key.indexOf("gsk_") === 0; });
  var keyObjs = allKeyObjs.filter(function(x) { return x.key.indexOf("gsk_") !== 0; });
  if (!keyObjs.length && !groqKeyObjs.length) throw new Error("Chưa có API Key (Gemini hoặc Groq)! Hãy mở 🔑 AI Key Hub để thêm.");
  var forcedPrefModel = String(opts.preferredModel || "").trim();
  var preferGroqFirst = Boolean(opts.preferGroq) && !forcedPrefModel && groqKeyObjs.length > 0 && !opts.geminiOnly && String(promptText || "").length < 32000;
  if ((preferGroqFirst || (forcedPrefModel && forcedPrefModel.indexOf("groq:") === 0)) && groqKeyObjs.length && !opts.geminiOnly) {
    var exactGroqM = (forcedPrefModel && forcedPrefModel.indexOf("groq:") === 0) ? forcedPrefModel.slice(5).trim() : "";
    try {
      var pinnedGroq = groqKeyObjs.map(function(g) { return { key: g.key, uiIndex: g.uiIndex, fastModel: exactGroqM || g.fastModel }; });
      return callGroqWithRotation_(pinnedGroq, promptText, maxTokens || 8192, (typeof opts.temperature === "number") ? opts.temperature : 0.3);
    } catch (eGroqPref) {
      if (!keyObjs.length) throw eGroqPref;
    }
  }
  var errorsSummary = [];
  var temp = (typeof opts.temperature === "number") ? opts.temperature : ((tier === "deep") ? 0.45 : 0.2);
  var outTokens = maxTokens || 8192;
  var reqStartMs = Date.now();
  var maxTotalMs = Number(opts.maxTotalMs || 48000);
  var fastFail = Boolean(opts.fastFail);
  var cachedDiscovered = [];
  try {
    var cdRaw = cache.get(ELT_V2.CACHE_MODELS_DISCOVERED);
    if (cdRaw) cachedDiscovered = JSON.parse(cdRaw) || [];
  } catch (eC) {}
  var rotOffset = (keyObjs[0] && keyObjs[0].pinFirst) ? 0 : (Number(cache.get("ELT_V2_KEY_ROT_OFFSET") || 0) % keyObjs.length);
  for (var step = 0; step < keyObjs.length; step++) {
    if (step > 0 && (Date.now() - reqStartMs) > maxTotalMs) {
      errorsSummary.push("TimeBudget(" + Math.round((Date.now() - reqStartMs) / 1000) + "s)");
      break;
    }
    var i = (rotOffset + step) % keyObjs.length;
    var kObj = keyObjs[i];
    var cdKey = "ELT_V2_KEY_CD_" + kObj.key.slice(-10);
    if (cache.get(cdKey)) { errorsSummary.push("K#" + (kObj.uiIndex + 1) + ":Cooldown"); continue; }
    var isV = kObj.key.indexOf("AQ.") === 0;
    var keyFast = kObj.fastModel || "";
    var keyDeep = kObj.deepModel || "";
    var epType = kObj.endpointType || "";
    var primaryModel = (tier === "deep" && !opts.preferStableFast) ? (keyDeep || keyFast) : (keyFast || keyDeep);
    var needReprobe = !primaryModel || !epType || Boolean(cache.get("ELT_V2_DEAD_MODEL_" + primaryModel));
    var hasReprobedKey = false;
    if (needReprobe) {
      hasReprobedKey = true;
      var probed = probeSingleApiKey_(kObj.key);
      if (!probed.ok) { cache.put(cdKey, "1", 120); errorsSummary.push("K#" + (kObj.uiIndex + 1) + ":" + probed.shortErr); continue; }
      keyFast = probed.fastModel;
      keyDeep = probed.deepModel || probed.fastModel;
      epType = probed.endpointType;
      primaryModel = (tier === "deep" && !opts.preferStableFast) ? keyDeep : keyFast;
    }
    var liveRanked = rankGeminiModels_(cachedDiscovered);
    var safeFastBackups = ["gemini-3.1-flash-lite", "gemini-3-flash-preview"];
    var rawCandidates = opts.preferStableFast
      ? [keyFast].concat(safeFastBackups, [keyDeep], liveRanked.fastCandidates.slice(0, 3))
      : [primaryModel, keyFast].concat(safeFastBackups, [keyDeep], liveRanked.deepCandidates.slice(0, 2), liveRanked.fastCandidates.slice(0, 2));
    var modelTries = [];
    if (forcedPrefModel && forcedPrefModel.indexOf("groq:") !== 0) {
      modelTries.push(forcedPrefModel);
    }
    var keyTail = kObj.key.slice(-10);
    rawCandidates.forEach(function(m) {
      if (!m || modelTries.indexOf(m) !== -1) return;
      if (cache.get("ELT_V2_DEAD_MODEL_" + m)) return;
      if (cache.get("ELT_V2_BUSY_MODEL_" + m)) return;
      if (cache.get("ELT_V2_KM_CD_" + keyTail + "_" + m)) return;
      if (isV && /latest/i.test(m)) return;
      modelTries.push(m);
    });
    // Nếu toàn bộ model ưu tiên đang bận -> vẫn giữ dự phòng an toàn 3.1-flash-lite / 3-flash-preview để không bỏ trống!
    if (!modelTries.length) {
      safeFastBackups.forEach(function(m) {
        if (!cache.get("ELT_V2_DEAD_MODEL_" + m) && !cache.get("ELT_V2_KM_CD_" + keyTail + "_" + m) && modelTries.indexOf(m) === -1) modelTries.push(m);
      });
    }
    if (!modelTries.length) { errorsSummary.push("K#" + (kObj.uiIndex + 1) + ":AllModelsCooldown"); continue; }
    if (fastFail && modelTries.length > 4) modelTries = modelTries.slice(0, 4);
    var epOrder = [];
    if (epType) epOrder.push(epType);
    if (!fastFail || !kObj.endpointType) {
      ["aistudio", "vertex", "vertex_v1beta1"].forEach(function(ep) {
        if (epOrder.indexOf(ep) === -1) epOrder.push(ep);
      });
    }
    var skipRestOfKey = false;
    for (var mIdx = 0; mIdx < modelTries.length && !skipRestOfKey; mIdx++) {
      var curModel = modelTries[mIdx];
      var useNoThink = Boolean(opts.noThink) && !/gemini-2\.0/i.test(curModel);
      for (var eIdx = 0; eIdx < epOrder.length && !skipRestOfKey; eIdx++) {
        var curEp = epOrder[eIdx];
        if (curEp !== "aistudio" && /latest/i.test(curModel)) continue;
        var url = buildGeminiEndpointUrl_(kObj.key, curModel, curEp);
        var genCfg = { temperature: temp, maxOutputTokens: outTokens };
        if (useNoThink) genCfg.thinkingConfig = { thinkingBudget: 0 };
        var t0 = Date.now();
        try {
          var resp = UrlFetchApp.fetch(url, {
            method: "post",
            contentType: "application/json",
            payload: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: promptText }] }],
              generationConfig: genCfg
            }),
            muteHttpExceptions: true
          });
          var elapsedSingle = Date.now() - t0;
          var code = resp.getResponseCode();
          var data = {};
          try { data = JSON.parse(resp.getContentText() || "{}"); } catch (e) {}
          if (code === 200 && data.candidates && data.candidates.length) {
            var partsArr = (data.candidates[0].content && data.candidates[0].content.parts) || [];
            var cleanParts = partsArr.filter(function(p) { return !p.thought && p.text; });
            var outText = (cleanParts.length ? cleanParts : partsArr).map(function(p) { return p.text || ""; }).join("").trim();
            if (outText.length > 40) {
              var finishReason = String(data.candidates[0].finishReason || "");
              var contTries = 0;
              while (finishReason === "MAX_TOKENS" && contTries < 1 && !opts.noContinue && (Date.now() - reqStartMs) < maxTotalMs) {
                contTries++;
                try {
                  var contResp = UrlFetchApp.fetch(url, {
                    method: "post",
                    contentType: "application/json",
                    payload: JSON.stringify({
                      contents: [
                        { role: "user", parts: [{ text: promptText }] },
                        { role: "model", parts: [{ text: outText }] },
                        { role: "user", parts: [{ text: "Continue seamlessly from the EXACT last character. Do NOT repeat previous text, do NOT add intro/outro." }] }
                      ],
                      generationConfig: genCfg
                    }),
                    muteHttpExceptions: true
                  });
                  if (contResp.getResponseCode() !== 200) break;
                  var cData = JSON.parse(contResp.getContentText() || "{}");
                  var cParts = (((cData.candidates || [])[0] || {}).content || {}).parts || [];
                  var cClean = cParts.filter(function(p) { return !p.thought && p.text; });
                  var cText = (cClean.length ? cClean : cParts).map(function(p) { return p.text || ""; }).join("");
                  if (!cText || cText.trim().length < 10) break;
                  var needNl = outText.slice(-1) !== "\n" && cText.charAt(0) !== "\n" && /^(?:\|\s*Q?\d|#|\d+\.|[-•*])/.test(cText.trim());
                  outText += (needNl ? "\n" : "") + (needNl ? cText.trim() : cText);
                  finishReason = String(((cData.candidates || [])[0] || {}).finishReason || "");
                } catch (eCont) { break; }
              }
              cache.put("ELT_V2_KEY_ROT_OFFSET", String((i + 1) % keyObjs.length), 3600);
              return {
                ok: true, text: outText, usedModel: curModel, usedEndpoint: curEp,
                usedKeyIndex: kObj.uiIndex, usedKeyMasked: kObj.key.slice(0, 6) + "..." + kObj.key.slice(-4),
                latencyMs: Date.now() - t0, finishReason: finishReason
              };
            }
            errorsSummary.push("K#" + (kObj.uiIndex + 1) + "(" + curModel + "):EmptyOutput");
            continue;
          }
          var errMsg = (data.error && data.error.message) ? data.error.message : ("HTTP " + code);
          errorsSummary.push("K#" + (kObj.uiIndex + 1) + "(" + curModel + "):" + errMsg.slice(0, 50));
          if (code === 404 || /no longer available|not found|deprecated|is not supported/i.test(errMsg)) {
            cache.put("ELT_V2_DEAD_MODEL_" + curModel, "1", 21600);
            if (!hasReprobedKey && mIdx === modelTries.length - 1) {
              hasReprobedKey = true;
              var reP = probeSingleApiKey_(kObj.key);
              if (reP.ok && reP.fastModel) {
                var freshM = (tier === "deep" && !opts.preferStableFast) ? (reP.deepModel || reP.fastModel) : reP.fastModel;
                if (modelTries.indexOf(freshM) === -1) modelTries.push(freshM);
                if (reP.endpointType && epOrder.indexOf(reP.endpointType) === -1) epOrder.unshift(reP.endpointType);
              }
            }
            break;
          }
          if (/free\s*tier\s*is\s*not\s*available/i.test(errMsg)) {
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 600);
            break; // Chỉ chặn model này trên Key này -> thử ngay model khác (3.1-flash-lite / 3-flash) trên CÙNG Key!
          }
          if (code === 503 || /high\s*demand|overloaded|unavailable|temporarily/i.test(errMsg)) {
            // Lỗi quá tải 503 là lỗi CỦA RIÊNG MODEL (VD: gemini-4-hydrogen) -> KHÔNG khóa dàn Key! Khóa riêng model đó 120s & nhảy sang model kế tiếp ngay lập tức!
            cache.put("ELT_V2_BUSY_MODEL_" + curModel, "1", 120);
            break;
          }
          if (code === 429 || /quota|RESOURCE_EXHAUSTED|rate\s*limit/i.test(errMsg)) {
            // Quota trên AI Studio tính theo từng cặp (Key × Model) -> Chỉ tạm nghỉ cặp này 65s, thử tiếp model khác trên cùng Key!
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 65);
            break;
          }
          if (code >= 500 || /deadline|timeout|INTERNAL/i.test(errMsg)) {
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 45);
            break;
          }
          if (code === 403 || /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED|SERVICE_BLOCKED/i.test(errMsg)) {
            cache.put(cdKey, "1", 180);
            skipRestOfKey = true;
            break;
          }
          if (elapsedSingle > 30000) {
            cache.put(cdKey, "1", 90);
            skipRestOfKey = true;
            break;
          }
          if (code === 400 && useNoThink && /thinking|budget|level|unknown|invalid/i.test(errMsg)) {
            useNoThink = false;
            eIdx--;
            continue;
          }
          if (code === 400 && /maxOutputTokens|token/i.test(errMsg) && outTokens > 8192) {
            outTokens = 8192;
            eIdx--;
            continue;
          }
        } catch (netErr) {
          cache.put(cdKey, "1", 75);
          errorsSummary.push("K#" + (kObj.uiIndex + 1) + ":" + (netErr.message || String(netErr)).slice(0, 45));
          skipRestOfKey = true;
          break;
        }
      }
    }
  }
  if (groqKeyObjs.length && !opts.geminiOnly) {
    try {
      return callGroqWithRotation_(groqKeyObjs, promptText, outTokens, temp);
    } catch (eGq) {
      errorsSummary.push("Groq:" + (eGq.message || String(eGq)).slice(0, 60));
    }
  }
  throw new Error("AI Router thất bại toàn bộ dàn Key — " + errorsSummary.slice(0, 5).join(" | "));
}

function shiftApiKeysForSubCall_(keysArr, offset) {
  var arr = Array.isArray(keysArr) ? keysArr : [];
  if (arr.length <= 1) return arr;
  var shift = offset % arr.length;
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var src = arr[(shift + i) % arr.length];
    if (typeof src === "string") out.push(src);
    else out.push({
      key: src.key, uiIndex: src.uiIndex, pinFirst: (i === 0),
      fastModel: src.fastModel || "", deepModel: src.deepModel || "", endpointType: src.endpointType || ""
    });
  }
  return out;
}
function sanitizeStage5TextG2_(partNum, rawText) {
  var t = String(rawText || "").replace(/\r\n/g, "\n").trim();
  t = t
    .replace(/\bCác\s+em\b/g, "Các bạn")
    .replace(/\bcác\s+em\b/g, "các bạn")
    .replace(/\bEm\s+(nhé|nha|hãy|cần|nhớ|nên|phải|lưu ý|đừng)\b/g, "Các bạn $1")
    .replace(/\bem\s+(nhé|nha|hãy|cần|nhớ|nên|phải|lưu ý|đừng)\b/g, "các bạn $1")
    .replace(/\b([Tt]hầy\s+(?:lưu ý|nhắc|khuyên|dặn|muốn|gợi ý|chỉ|giúp|chia sẻ)(?:\s+với)?)\s+(?:em|bạn)\b/g, "$1 các bạn")
    .replace(/\b(với|cho|giúp|của)\s+bạn\b(?=\s|[.,!?;:])/g, "$1 các bạn")
    .replace(/\bBạn\s+(nhé|nha|hãy|cần|nhớ|nên|phải|lưu ý|đừng|chỉ cần|rất dễ|hay|sẽ)\b/g, "Các bạn $1")
    .replace(/\b(?<!các\s)bạn\s+(nhé|nha|hãy|cần|nhớ|nên|phải|lưu ý|đừng|chỉ cần|rất dễ|hay|sẽ)\b/g, "các bạn $1")
    .replace(/\bcác\s+các\s+bạn\b/gi, "các bạn");
  if (partNum === 1 || partNum === 2 || partNum === 3) {
    t = t.split("\n").map(function(line) {
      if (!isMarkdownTableRow_(line)) return line;
      var cells = line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
      if (cells.every(function(c) { return /^:?-{2,}:?$/.test(c) || c === ""; })) return line;
      var isThemeRow = (partNum === 3 && /chủ đề\s*\d*/i.test(cells[0] || "") && cells.slice(1).every(function(x) { return !x; }));
      if (isThemeRow) return line;
      var cleanedCells = cells.map(function(c, ci) {
        var s = c.replace(/\*\*([^*]+)\*\*/g, "$1");
        if (partNum === 2 && ((cells.length >= 8 && ci === 2) || (cells.length === 7 && ci === 1))) {
          s = s.replace(/^be\s+/i, "BE ");
        }
        return s;
      });
      return "| " + cleanedCells.join(" | ") + " |";
    }).join("\n");
  }
  if (partNum === 4 || partNum === 5) {
    t = t.replace(/\s*\|\s*A\s*:\s*(?:—|–|-|none|n\/a|không có)?\s*(?=\n|$)/gi, "");
    t = t.replace(/=>\s*-{4,}/g, "=> _________");
  }
  if (partNum === 7) {
    t = t.replace(/\(\s*USE\s*:\s*([^)]+)\)/gi, "($1)");
  }
  if (partNum === 8) {
    t = t.split("\n").map(function(line) {
      if (/(?:\|--|^\s*--)/.test(line)) {
        return line
          .replace(/\|\s*Pattern\s*:[^|\n]+/gi, "")
          .replace(/\bPattern\s*:[^|\n]+\|\s*/gi, "")
          .replace(/\bFormula\s*:\s*/gi, "")
          .replace(/\s*\|\s*\|\s*/g, " | ")
          .replace(/\s{2,}/g, " ");
      }
      return line;
    }).join("\n");
  }
  if (partNum === 10) {
    t = t.split("\n").filter(function(line) {
      return !/^\s*(?:[-•*#━=\s]*)?GÓC GIẢI MÃ(?:\s+CẤU TRÚC DỄ NHẦM LẪN)?(?:\s*[:—–-]*\s*)?$/i.test(line);
    }).join("\n");
    t = t.replace(/([A-Z0-9])\*(?=\s*\()/g, "$1");
    t = t.replace(/([^\s(\[])([A-Z]{2,})/g, function(m, prev, word) {
      return /[\u2600-\u27BF\uD83C-\uDBFF\uDC00-\uDFFF]/.test(prev) ? (prev + " " + word) : m;
    });
  }
  return t.replace(/\n{3,}/g, "\n\n").trim();
}
function generateLiteralPart8BFrom8A_(part8AText) {
  var lines = String(part8AText || "").split("\n");
  var expectVnTitle = false;
  return lines.map(function(line) {
    var t = line.trim();
    if (!t) return line;
    if (/^(?:[#*\s]*)(?:AN\s+)?INTERESTING\s+STORY\s*[-—–:]/i.test(t)) { expectVnTitle = true; return line; }
    if (expectVnTitle) { expectVnTitle = false; if (t.length < 110 && !/^[-•*]/.test(t)) return line; }
    if (/^[-•*]\s+/.test(t) && (t.indexOf("=>") !== -1 || /\bvs\.?\b/i.test(t.slice(0, 95)))) return line;
    return line.replace(/(\[?[A-Z][A-Z0-9\s'*-]{1,38}\]?)\s*\(([^()]{2,80})\)/g, function(full, kw, meaning) {
      if (/^(n|v|adj|adv|prep|c|u|c\/u|u\/c|phr\.?\s*v)$/i.test(meaning.trim())) return full;
      return kw + " (.............)";
    });
  }).join("\n");
}
function extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, lockedWf, lockedPrep, lockedVoc) {
  var wfFamilies = [], curFam = null;
  String(p1Txt || "").split("\n").forEach(function(line) {
    var t = line.trim();
    if (!isMarkdownTableRow_(t)) return;
    var cells = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.replace(/\*\*/g, "").trim(); });
    if (cells.length < 3 || /^no\.?$/i.test(cells[0]) || /^:?-{2,}:?$/.test(cells[0])) return;
    var word = cells[1].replace(/\s*[\[(][^\]\)]+[\])]\s*/g, "").trim();
    var meaning = (cells[4] || "").replace(/\s+/g, " ").trim().slice(0, 60);
    if (!word) return;
    if (/^\d+$/.test(cells[0])) {
      curFam = { root: word, meaning: meaning, derivs: [] };
      wfFamilies.push(curFam);
    } else if (curFam) {
      curFam.derivs.push(word);
    }
  });
  var wfInv = wfFamilies.length
    ? wfFamilies.map(function(f) {
        return "- ROOT: " + f.root + (f.meaning ? (" {internal concept only, DO NOT print Vietnamese: " + f.meaning + "}") : "") + (f.derivs.length ? (" | DERIVATIVES: " + f.derivs.join(", ")) : "");
      }).join("\n")
    : String(lockedWf || "");

  var prepA = [], prepB = [], modeP2 = "A";
  String(p2Txt || "").split("\n").forEach(function(line) {
    var t = line.trim();
    if (/PHRASAL\s+VERBS/i.test(t) && !isMarkdownTableRow_(t)) { modeP2 = "B"; return; }
    if (/PREPOSITIONS/i.test(t) && !isMarkdownTableRow_(t)) { modeP2 = "A"; return; }
    if (!isMarkdownTableRow_(t)) return;
    var cells = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.replace(/\*\*/g, "").trim(); });
    if (cells.length < 3 || /^no\.?$/i.test(cells[0]) || /^:?-{2,}:?$/.test(cells[0])) return;
    var phrase = (modeP2 === "A" && cells.length >= 8) ? cells[2] : cells[1];
    var meaningP = (modeP2 === "A" && cells.length >= 8) ? (cells[4] || "") : (cells[3] || "");
    if (phrase) {
      var entryP = phrase + (meaningP ? (" {internal concept only, DO NOT print Vietnamese: " + meaningP.slice(0, 55) + "}") : "");
      if (modeP2 === "A") prepA.push(entryP);
      else prepB.push(entryP);
    }
  });
  var prepInv = (prepA.length || prepB.length)
    ? ("A. PREPOSITIONS (" + prepA.length + " items):\n" + prepA.map(function(x) { return "- " + x; }).join("\n") +
       "\n\nB. PHRASAL VERBS (" + prepB.length + " items):\n" + prepB.map(function(x) { return "- " + x; }).join("\n"))
    : String(lockedPrep || "");

  var vocLines = [], vocCount = 0;
  String(p3Txt || "").split("\n").forEach(function(line) {
    var t = line.trim();
    if (!isMarkdownTableRow_(t)) return;
    var cells = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.replace(/\*\*/g, "").trim(); });
    if (cells.length < 3 || /^no\.?$/i.test(cells[0]) || /^:?-{2,}:?$/.test(cells[0])) return;
    if (/^(?:chủ đề|theme)\s*\d*/i.test(cells[0]) && !cells[1]) {
      vocLines.push("\n[" + cells[0].toUpperCase() + "]");
      return;
    }
    if (cells[1]) {
      vocCount++;
      var meaningV = (cells[3] || "").replace(/\s+/g, " ").trim().slice(0, 55);
      vocLines.push("- " + cells[1] + (meaningV ? (" {internal concept only, DO NOT print Vietnamese: " + meaningV + "}") : ""));
    }
  });
  var vocInv = vocCount ? ("TOTAL VOCAB ITEMS = " + vocCount + "\n" + vocLines.join("\n").trim()) : String(lockedVoc || "");
  return { wfInv: wfInv, wfCount: wfFamilies.length, prepInv: prepInv, prepCount: prepA.length + prepB.length, vocInv: vocInv, vocCount: vocCount };
}
function formatCleanUnitTitle_(unitName) {
  return String(unitName || "UNIT 5").replace(/_/g, " ").replace(/\s+/g, " ").trim().toUpperCase();
}
var STAGE5_A4_IMAGE_MASTER_LOCK_ =
  "MASTER FULL-A4 LANDSCAPE & STARK B&W PRINT LOCK (NON-NEGOTIABLE):\n" +
  "- EXACT CANVAS & ORIENTATION: Full ISO A4 Landscape page (297mm x 210mm, exact 1.414:1 / sqrt(2):1 horizontal aspect ratio — NEVER square, NEVER 4:3, NEVER portrait). Flat 2D straight-on upright frontal graphic (0-degree tilt, standing completely upright and square to the viewer; ZERO 3D desk/paper mockup, ZERO angled perspective, ZERO drop shadows).\n" +
  "- READING FLOW: Strictly LEFT-TO-RIGHT, TOP-TO-BOTTOM across the entire A4 sheet (Western educational reading order — NEVER right-to-left).\n" +
  "- 100% EDGE-TO-EDGE FULL-A4 UTILIZATION: Pack every frame, zone, panel, text block, and illustration edge-to-edge all the way to all 4 edges of the A4 canvas with razor-thin 0-1mm outer margins (ZERO thick blank outer border, ZERO wasted dead whitespace anywhere on the A4 sheet — ready to paste 1:1 full-page into MS Word).\n" +
  "- STARK 2-TONE PURE BLACK & PURE WHITE INK ONLY (WORD-FORM GOLD STANDARD): Strictly ONLY two tones exist across the entire image: PURE SOLID WHITE (#FFFFFF) paper and PURE JET-BLACK (#000000) ink. ABSOLUTE ZERO GRAY BAN — strictly NO gray washes, NO gray fills on hair/clothes/buildings/skies/water/frames, NO soft grayscale gradients, NO screentone/halftone dots, NO pencil shading, NO color. Render all depth ONLY with bold variable-width black G-pen outlines, solid jet-black hair/accent fills with razor-sharp white anime highlight streaks, and crisp sparse pure-black line hatching.\n" +
  "- MAXIMUM GIANT TEXT & OVERSIZED ART: Scale EVERY heading, keyword, label, formula, and manga illustration to the ABSOLUTE LARGEST LEGIBLE SIZE that cleanly fits its zone/panel (ultra-heavy, extra-bold condensed Impact/comic sans-serif lettering; huge edge-to-edge manga art with a crisp pure-white outline halo around text so ink lines never collide with letters).\n";

function buildPart6SubPrompt_(subType, ctx, inv) {
  var unitLabel = formatCleanUnitTitle_(ctx.unitName);
  var outputDiscipline =
    "OUTPUT DISCIPLINE (ULTRA-DEEP PUBLICATION-GRADE PROMPT ARCHITECT — MANDATORY): Emit ONE complete, hyper-detailed, copy-paste-ready English image-generation prompt using the EXACT 8 numbered bracket headers (`[1. FORMAT & MEDIUM]` through `[8. FINAL RENDERING & TYPOGRAPHY QA CHECKLIST]`).\n" +
    "- Preserve EVERY specification below, especially FULL ISO A4 LANDSCAPE (297x210mm, 1.414:1), 0-degree straight-on upright flat 2D left-to-right orientation, 100% edge-to-edge 0-1mm full-page utilization, STARK 2-TONE PURE #000000/#FFFFFF ZERO-GRAY contrast, MAXIMUM GIANT FONT SIZE & OVERSIZED ART, compact tight-fit title hub, ENGLISH-ONLY rule, and negative constraints.\n" +
    "- **HYPER-DETAILED PER-ITEM VISUAL CHOREOGRAPHY (CRITICAL — NO LAZY 1-LINE CUES!):** In `[7. INPUT DATA]`, for **100% OF ALL APPROVED ENGLISH ITEMS** (ZERO omitting, ZERO merging, ZERO duplicating, ZERO inventing, ZERO item numbers like 1./2./3., ZERO IPA, ZERO Vietnamese, ZERO POS tags, ZERO grade codes L6–L9), write a **RICH, CONCRETE, UNAMBIGUOUS VISUAL DIRECTION** covering ALL 4 layers for EVERY SINGLE ITEM:\n" +
    "  1) **Exact Typography & Line-Break Lock:** Exact spelling/casing (+ `*` if MUST) + 2-line giant stack plan for multi-word phrases so text fills 90–95% width.\n" +
    "  2) **Camera Angle & Framing:** Specific shot (dramatic low-angle close-up, dynamic 3/4 action pose, expressive bust shot, split contrast inside panel).\n" +
    "  3) **Concrete Character Action, Facial Expression & Recognizable Props:** Exact hand gesture, eye/mouth manga emotion, and unmistakable objects matching the EXACT internal meaning hint (e.g., for `DYE TRADITIONAL FABRIC` draw hands dipping woven silk cloth into a steaming indigo dye vat — NEVER anything unrelated; for `NUCLEAR FAMILY` draw smiling parents + 2 kids — NEVER a power plant!). Use `{internal concept only}` ONLY to draw the right meaning — STRICTLY NEVER print Vietnamese words!\n" +
    "  4) **Pure B&W Manga Inking & Effect Cues:** Solid `#000000` hair/focal ink accents with white highlight streaks, crisp speed lines / shockwaves / lightbulb / sweat drop — ZERO gray wash.\n" +
    "- End with `[8. FINAL RENDERING & TYPOGRAPHY QA CHECKLIST]` locking exact item count, exact letter-by-letter spelling check, crisp pure-white halo around all letters so ink never touches text, and strict 2-tone pure B&W verification.\n" +
    "- Output ONLY the heading + the 8-section prompt. NO intro, NO commentary, NO markdown code fence.\n\n";

  if (subType === "WF") {
    var wfN = inv.wfCount || 12;
    var use4Rows = wfN >= 15;
    var tierSummary = "", tierRules = "", tierLabels = "";
    if (use4Rows) {
      var r1 = Math.ceil(wfN / 4);
      var r4 = Math.ceil(wfN / 4);
      var rem = Math.max(4, wfN - r1 - r4);
      var r2 = Math.ceil(rem / 2), r3 = Math.max(2, rem - r2);
      var r2L = Math.floor(r2 / 2), r2R = r2 - r2L;
      var r3L = Math.ceil(r3 / 2), r3R = r3 - r3L;
      tierSummary = "4 TIGHT INTERLOCKING ROWS — ROW 1 TOP (" + r1 + "), ROW 2 UPPER-MID (" + r2L + " Left + HUB + " + r2R + " Right), ROW 3 LOWER-MID (" + r3L + " Left + HUB + " + r3R + " Right), ROW 4 BOTTOM (" + r4 + ")";
      tierRules =
        "  * **ROW 1 (TOP — " + r1 + " wide zones side-by-side, reading left-to-right):** Full top edge-to-edge width; bottom curved divider directly touches Row 2 and the top of the compact central hub.\n" +
        "  * **ROW 2 (UPPER-MIDDLE — " + r2L + " Left + COMPACT CENTRAL HUB + " + r2R + " Right):** Zones expand inward until they directly hug the left/right edges of the central hub.\n" +
        "  * **ROW 3 (LOWER-MIDDLE — " + r3L + " Left + COMPACT CENTRAL HUB + " + r3R + " Right):** Directly beneath Row 2, hugging the lower half of the central hub with ZERO empty gap.\n" +
        "  * **ROW 4 (BOTTOM — " + r4 + " wide zones side-by-side, reading left-to-right):** Full bottom edge-to-edge width; top curved divider directly touches Row 3 and the bottom of the central hub.";
      tierLabels = "**ROW 1 TOP**, **ROW 2 UPPER-MID (LEFT/RIGHT)**, **ROW 3 LOWER-MID (LEFT/RIGHT)**, and **ROW 4 BOTTOM**";
    } else {
      var rowTop = Math.ceil(wfN * 0.35);
      var rowBot = Math.ceil(wfN * 0.35);
      var rowMid = Math.max(2, wfN - rowTop - rowBot);
      var midL = Math.ceil(rowMid / 2);
      var midR = Math.max(1, rowMid - midL);
      tierSummary = "3 TIGHT INTERLOCKING ROWS — TOP ROW (" + rowTop + "), MIDDLE LEFT (" + midL + ") & MIDDLE RIGHT (" + midR + ") flanking the compact center hub, BOTTOM ROW (" + rowBot + ")";
      tierRules =
        "  * **TOP ROW (" + rowTop + " large zones side-by-side, reading left-to-right):** Spans the entire top width edge-to-edge; its lower curved divider directly touches the top edge of the central hub.\n" +
        "  * **MIDDLE ROW (" + midL + " large zone(s) on the Left + COMPACT CENTRAL HUB + " + midR + " large zone(s) on the Right):** Left and right zones expand inward until they directly hug the left and right edges of the central hub.\n" +
        "  * **BOTTOM ROW (" + rowBot + " large zones side-by-side, reading left-to-right):** Spans the entire bottom width edge-to-edge; its upper curved divider directly touches the bottom edge of the central hub.";
      tierLabels = "**TOP ROW**, **MIDDLE LEFT**, **MIDDLE RIGHT**, and **BOTTOM ROW**";
    }
    return "ROLE: Expert Monochrome Manga Word-Family Infographic Prompt Compiler.\n" +
      STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
      outputDiscipline +
      "Start output with exact heading:\n### IMAGE PROMPT 1 — WORD FORM MINDMAP (100% ALL P1 ROOTS & DERIVATIVES)\n\n" +
      "EXACT 7-SECTION TEMPLATE TO EMIT (assign 100% of ALL " + wfN + " root families cleanly into " + tierSummary + " in `[7. INPUT DATA]` — ZERO numbering before words, ENGLISH ONLY):\n\n" +
      "[1. FORMAT & MEDIUM]\n" +
      "Create a high-resolution **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1 horizontal aspect ratio)** monochrome Japanese manga-style Word Family Infographic, rendered as a **flat 2D straight-on upright frontal sheet (0-degree tilt, strictly reading left-to-right, top-to-bottom)**. Strictly **2-TONE PURE JET-BLACK INK (#000000) ON PURE SOLID WHITE PAPER (#FFFFFF) ONLY** — ABSOLUTE ZERO gray fills, ZERO gray shading, ZERO grayscale gradients, ZERO screentone/halftone, ZERO color, razor-sharp A4 photocopy-ready contrast. **100% EDGE-TO-EDGE CANVAS UTILIZATION — ALMOST ZERO DEAD WHITESPACE ANYWHERE** (razor-thin 0-1mm outer margins, every zone tightly interlocked edge-to-edge touching all 4 sides of the A4 sheet).\n\n" +
      "[2. ART STYLE & INKING SPECIFICATION]\n" +
      "Expressive, dynamic modern Japanese Shonen & Shojo school-life manga art inked with bold G-pen and Maru-pen pure-black lines, glossy solid jet-black hair/accent fills with sharp pure-white anime highlights, and crisp sparse pure-black parallel line hatching for clothing folds and depth (ZERO gray wash). Illustrations are HUGE BORDERLESS VIGNETTES that expand to fill 100% of the visual side of each zone right up to the curved dividing ink lines.\n\n" +
      "[3. MACRO LAYOUT — TIGHT INTERLOCKING MULTI-ROW MOSAIC (ZERO EMPTY CENTER RING / ZERO LONG SPOKES)]\n" +
      "- **ULTRA-COMPACT TIGHT-FIT CENTRAL HUB BOX:** Placed dead-center, kept AS SMALL AS POSSIBLE with a thick rounded pure-black border tightly hugging its 2 stacked bold lines (minimal 2mm inner padding): \"" + unitLabel + ": WORD FORM\" above a thin divider line and \"" + STAGE5_BRAND.site + "\" below (NO grade labels L6–L9).\n" +
      "- **EXACT INTERLOCKING ARCHITECTURE (NO BICYCLE-WHEEL SPOKES!):** Pack all " + wfN + " word-family zones left-to-right into **FULL-WIDTH HORIZONTAL TIERS THAT DIRECTLY ABUT THE CENTRAL HUB AND ALL 4 OUTER EDGES OF THE A4 PAGE**:\n" +
      tierRules + "\n" +
      "- Single crisp curved organic pure-black ink lines cleanly separate neighboring zones like tightly interlocking puzzle territories — **STRICTLY FORBIDDEN to draw long radial wheel spokes or leave empty white corridors around the center box or outer page edges**.\n\n" +
      "[4. MAXIMUM GIANT ENGLISH-ONLY TYPOGRAPHY & CLUSTER ANATOMY]\n" +
      "Every single zone uses **ENGLISH WORDS ONLY** (ZERO item numbers like `1.`, `2.`, ZERO IPA, ZERO Vietnamese, ZERO POS tags `[n]/[v]/[adj]/[adv]`) so font size is **MAXIMIZED TO THE ABSOLUTE LARGEST LEGIBLE SCALE ON A4 PAPER**:\n" +
      "1. **COLOSSAL ROOT WORD (TOP-LEFT OF ZONE):** MASSIVE, ultra-heavy extra-bold condensed ALL-CAPS Impact/comic display lettering in pure jet-black `#000000` (keep exact \"*\" asterisk if MUST) — make every ROOT word huge, dominant, and readable from across a room.\n" +
      "2. **LARGE BOLD DERIVATIVE TREE (DIRECTLY BELOW ROOT):** Drop a crisp vertical pure-black ink stem on the left branching rightward with short bold arrows (↳) listing EVERY derivative in **LARGE, HEAVY, EXTRA-BOLD ALL-CAPS ENGLISH** (at least 60% the height of the root headline — NEVER tiny thin captions).\n" +
      "3. **HUGE ROOT ILLUSTRATION (RIGHT / LOWER-RIGHT OF ZONE):** Directly beside and wrapping snugly around the text tree, draw ONE HUGE, expressive borderless pure black-and-white manga illustration of the ROOT's core meaning filling 100% of the zone's remaining space right up to the curved divider lines (ZERO separate drawings for derivatives).\n\n" +
      "[5. AUTOMATIC VISUAL STORYTELLING ENGINE]\n" +
      "For each root word, draw a bold, oversized, instantly recognizable manga vignette (dynamic action, dramatic close-up emotion, clear props, classic manga cues like sweat drops/sparkles/lightbulbs). Never let ink lines cross over letters; keep only a razor-thin clean white outline halo around text.\n\n" +
      "[6. NEGATIVE CONSTRAINTS]\n" +
      "STRICTLY ZERO gray fills, ZERO gray washes, ZERO screentone/halftone, ZERO color, ZERO thick blank outer margins, ZERO 3D desk/paper mockup, ZERO tilted perspective, ZERO right-to-left layout, ZERO long radial spokes, ZERO empty white ring/dead space around the central box, ZERO small/tiny text, ZERO numbers before words (NO `1.`, `2.`), ZERO Vietnamese, ZERO IPA symbols, ZERO POS tags ([n]/[v]/[adj]/[adv]), ZERO example sentences, ZERO grade codes (L6/L7/L8/L9).\n\n" +
      "[7. INPUT DATA]\n" +
      "- Compact Tight-Fit Central Hub: \"" + unitLabel + ": WORD FORM\" / \"" + STAGE5_BRAND.site + "\"\n" +
      "- Organize 100% of ALL " + wfN + " root families below left-to-right into " + tierLabels + " (STRICTLY NO NUMBERS before words — format each as `• ROOT | ↳ DERIV_1, ↳ DERIV_2... | Huge pure B&W manga vignette cue`):\n\n" +
      "=== 100% APPROVED P1 ENGLISH-ONLY INVENTORY ===\n" + inv.wfInv;
  }

  if (subType === "PREP") {
    return "ROLE: Expert Monochrome Manga 2-Column Comic-Panel Prompt Compiler.\n" +
      STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
      outputDiscipline +
      "Start output with exact heading:\n### IMAGE PROMPT 2 — PREPOSITIONS & PHRASAL VERBS MINDMAP (100% ALL P2A & P2B)\n\n" +
      "EXACT 7-SECTION TEMPLATE TO EMIT (fill `[7. INPUT DATA]` with 100% of ALL Prepositions on the Left Half and 100% of ALL Phrasal Verbs on the Right Half — pick the single widest/most dynamic scene in each half for the Bottom Wide Panel, and pack all remaining items tightly left-to-right in the 3-column comic-panel grid; ZERO item numbers before phrases):\n\n" +
      "[1. FORMAT & MEDIUM]\n" +
      "Create a high-resolution **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1 horizontal aspect ratio)** monochrome Japanese manga-style 2-group comic-panel poster, rendered as a **flat 2D straight-on upright frontal sheet (0-degree tilt, strictly reading left-to-right, top-to-bottom)**. Strictly **2-TONE PURE JET-BLACK INK (#000000) ON PURE SOLID WHITE PAPER (#FFFFFF) ONLY** — ABSOLUTE ZERO gray fills, ZERO gray shading, ZERO grayscale gradients, ZERO screentone/halftone, ZERO color, razor-sharp A4 print contrast matching a crisp pure B&W ink woodcut/manga sheet. **100% EDGE-TO-EDGE FULL-A4 CANVAS UTILIZATION** (razor-thin 0-1mm outer margins & tight 2mm panel gutters, ALMOST ZERO WASTED WHITESPACE).\n\n" +
      "[2. ART STYLE & INKING SPECIFICATION]\n" +
      "Authentic modern Japanese Shonen & Shojo school-life manga comic panels drawn ONLY with crisp pure-black G-pen and Maru-pen ink lines: thick rounded outer group frames hugging the 4 A4 edges, thin crisp rounded comic-panel borders, bold jet-black character contours, glossy solid jet-black ink fills for dark hair (with sharp pure-white anime highlight streaks), and crisp sparse pure-black parallel line hatching for depth — STRICTLY ZERO gray tones on clothes, water, skies, or backgrounds.\n\n" +
      "[3. MACRO LAYOUT — 2 SEPARATE FULL-BLEED GROUPS, TIGHT COMIC PANELS & ULTRA-COMPACT HUB]\n" +
      "- Divided down the vertical centerline into TWO huge edge-to-edge rounded-corner pure-black outer frames separated by a razor-thin vertical gutter: LEFT HALF = `PREPOSITIONS`, RIGHT HALF = `PHRASAL VERBS`.\n" +
      "- Inside EACH group frame (strictly reading left-to-right, top-to-bottom):\n" +
      "  - Bold Compact Group Header: Huge chunky ALL-CAPS pure-black comic banner (`PREPOSITIONS` on left, `PHRASAL VERBS` on right) flanked by 3 short comic burst lines, tightly hugging the top border with zero wasted vertical margin.\n" +
      "  - Tight Comic-Panel Grid: 3-column grid of rounded-corner comic panels packed tightly edge-to-edge with ultra-narrow white gutters.\n" +
      "  - Wide Bottom Panorama Panel: One full-width panoramic comic panel spanning all 3 columns tightly at the bottom of each half.\n" +
      "- **ULTRA-COMPACT TIGHT-FIT CENTRAL HUB BOX:** Placed neatly at the center seam overlapping the thin vertical gutter; kept AS SMALL AS POSSIBLE with thick rounded pure-black border TIGHTLY HUGGING its 2 bold lines (\"" + unitLabel + ": PREP & PHRASAL VERBS\" above and \"" + STAGE5_BRAND.site + "\" below — minimal 2mm padding, NO grade codes L6–L9).\n\n" +
      "[4. MAXIMUM GIANT ENGLISH-ONLY TYPOGRAPHY & FULL-BLEED PANEL ART (CRITICAL)]\n" +
      "- **GIANT OVERSIZED PANEL LABELS:** Inside the top strip of EVERY comic panel, print ONLY the English phrase in pure jet-black `#000000` at the **ABSOLUTE LARGEST POSSIBLE FONT SIZE** — the lettering MUST stretch across **90–95% OF THE PANEL'S FULL WIDTH** and occupy **24–30% OF THE PANEL'S HEIGHT** in ultra-heavy, extra-bold condensed Impact/comic sans-serif lettering! For longer 3-word phrases, stack tightly onto 2 giant lines rather than shrinking the font size.\n" +
      "- **CRITICAL EMPHASIS RULE:** Preserve exact mixed-case capitalization (lowercase base words + GIGANTIC BOLD ALL-CAPS target preposition/particle, including leading prepositions, keep \"*\" if present — e.g., `AT an early age`, `BY chance`, `aim AT`, `distract FROM`, `clean OUT`, `look FORWARD TO`).\n" +
      "- **HUGE FULL-BLEED PANEL ARTWORK:** Characters, gestures, and props MUST be drawn MASSIVE, filling 100% of the panel area right beneath the giant text up to all rounded borders — ZERO tiny drawings, ZERO dead empty margins.\n" +
      "- STRICTLY ZERO item numbers (`1.`, `2.`), ZERO Vietnamese, ZERO IPA, ZERO POS tags, ZERO example sentences.\n\n" +
      "[5. AUTOMATIC VISUAL STORYTELLING ENGINE]\n" +
      "For every item, draw a huge, bold, stark pure black-and-white single-panel manga action scene showing the exact preposition/particle force using expressive body language, oversized clear props, and classic manga cues (sweat drops, wavy stress lines, lightbulb, speed lines, exclamation marks). Reserve the two wide bottom panels for energetic multi-character panoramic scenes.\n\n" +
      "[6. NEGATIVE CONSTRAINTS]\n" +
      "STRICTLY ZERO gray fills, ZERO gray washes, ZERO screentone/halftone, ZERO color, ZERO thick blank outer margins, ZERO 3D desk/paper mockup, ZERO tilted perspective, ZERO right-to-left reading order, ZERO small/weak/thin text, ZERO wasted empty whitespace, ZERO oversized title hub, ZERO numbers before phrases, ZERO Vietnamese text, ZERO IPA symbols, ZERO POS tags, NO blurry ink, NO cropped borders, NO grade codes (L6/L7/L8/L9).\n\n" +
      "[7. INPUT DATA]\n" +
      "- Compact Central Hub: \"" + unitLabel + ": PREP & PHRASAL VERBS\" / \"" + STAGE5_BRAND.site + "\"\n" +
      "- Left Group Header: \"PREPOSITIONS\"\n" +
      "  - Left Comic-Panel Grid (reading left-to-right, NO numbers before phrases): [List ALL Preposition grid items with exact mixed-case + huge vivid pure B&W action cue each]\n" +
      "  - Left Bottom Wide Panel (1 item): [Best wide/group Preposition item + huge panoramic pure B&W scene]\n" +
      "- Right Group Header: \"PHRASAL VERBS\"\n" +
      "  - Right Comic-Panel Grid (reading left-to-right, NO numbers before phrases): [List ALL Phrasal Verb grid items with exact mixed-case + huge vivid pure B&W action cue each]\n" +
      "  - Right Bottom Wide Panel (1 item): [Best wide/action Phrasal Verb item + huge panoramic pure B&W scene]\n\n" +
      "=== 100% APPROVED P2 INVENTORY ===\n" + inv.prepInv;
  }

  return "ROLE: Expert Monochrome Manga Bento Vocabulary Comic-Panel Prompt Compiler.\n" +
    STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
    outputDiscipline +
    "Start output with exact heading:\n### IMAGE PROMPT 3 — VOCABULARY MINDMAP (100% ALL P3 ITEMS BY THEMES)\n\n" +
    "EXACT 7-SECTION TEMPLATE TO EMIT (distribute 100% of ALL " + (inv.vocCount || "listed") + " Vocabulary items across the 3 separate Theme Groups below — largest Theme in Zone 1 Top-Left, second Theme in Zone 2 Top-Right, third Theme in Zone 3 Bottom Strip; translate Vietnamese Theme names into crisp ALL-CAPS English with matching paired solid pure-black icons; ZERO item numbers before words):\n\n" +
    "[1. FORMAT & MEDIUM]\n" +
    "Create a high-resolution **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1 horizontal aspect ratio)** monochrome Japanese manga-style thematic vocabulary comic-panel poster, rendered as a **flat 2D straight-on upright frontal sheet (0-degree tilt, strictly reading left-to-right, top-to-bottom)**. Strictly **2-TONE PURE JET-BLACK INK (#000000) ON PURE SOLID WHITE PAPER (#FFFFFF) ONLY** — ABSOLUTE ZERO gray fills, ZERO gray smudge, ZERO gray shading on walls/clothes/skies, ZERO soft grayscale gradients, ZERO screentone/halftone, ZERO color, razor-sharp A4 print contrast matching a pure B&W ink Word Form master sheet. **100% EDGE-TO-EDGE FULL-A4 CANVAS UTILIZATION** (razor-thin 0-1mm outer margins & ultra-narrow panel gutters, ALMOST ZERO WASTED WHITESPACE).\n\n" +
    "[2. ART STYLE & INKING SPECIFICATION]\n" +
    "Crisp modern Japanese Shonen & Shojo manga anthology comic-panel aesthetic drawn ONLY with pure-black G-pen and Maru-pen linework: thick rounded theme frames hugging all 4 A4 edges, thin crisp rounded panel borders, bold jet-black character contours, glossy solid jet-black ink fills for dark hair (with sharp pure-white anime highlight streaks) and dark accents, and crisp sparse pure-black parallel line hatching ONLY where needed — STRICTLY ZERO gray tones or halftone fills anywhere.\n\n" +
    "[3. MACRO LAYOUT — 3 SEPARATE FULL-BLEED THEME GROUPS, TIGHT BENTO PANELS & ULTRA-COMPACT HUB]\n" +
    "Organize the ENTIRE A4 page edge-to-edge into 3 tight, clearly separated rounded-corner pure-black Theme frames wrapping tightly around a compact lower-center hub (strictly reading left-to-right, top-to-bottom inside every zone):\n" +
    "- Zone 1 (Top-Left, ~50% width, ~68% height): Thick rounded pure-black frame touching the top & left A4 edges, containing a tightly packed grid of rounded comic panels sized exactly to Zone 1's item count.\n" +
    "- Zone 2 (Top-Right, ~50% width, ~68% height): Thick rounded pure-black frame touching the top & right A4 edges, containing a tightly packed grid of tall rounded comic panels sized exactly to Zone 2's item count.\n" +
    "- Zone 3 (Bottom Strip, 100% full width, ~30% height): Thick rounded pure-black frame spanning the ENTIRE bottom edge-to-edge width with a tight horizontal row of rounded comic panels sized exactly to Zone 3's item count.\n" +
    "- **ULTRA-COMPACT TIGHT-FIT CENTRAL-LOWER HUB BOX:** Nestled at the T-junction between all 3 Theme frames; kept AS SMALL AS POSSIBLE with thick rounded pure-black border TIGHTLY HUGGING its 2 bold lines (\"" + unitLabel + ": VOCABULARY\" above and \"" + STAGE5_BRAND.site + "\" below — minimal 2mm padding, NO grade codes L6–L9). All 3 zone borders contour tightly around this hub with ZERO wasted dead space.\n\n" +
    "[4. MAXIMUM GIANT ENGLISH-ONLY LABELS & FULL-BLEED 1:1 PANEL ART (CRITICAL)]\n" +
    "- Each Theme frame has a COLOSSAL bold condensed ALL-CAPS pure-black English header tightly hugging its top edge, flanked symmetrically by matching solid pure-black B&W thematic vector icons.\n" +
    "- **GIANT OVERSIZED KEYWORD LABELS:** Inside the top strip of EVERY vocabulary comic panel, print ONLY the exact ALL-CAPS English keyword (+ \"*\" if MUST) in pure jet-black `#000000` at the **ABSOLUTE LARGEST POSSIBLE FONT SIZE** — the ultra-heavy condensed Impact lettering MUST span **90–95% OF THE PANEL'S FULL WIDTH** and occupy **24–30% OF THE PANEL'S HEIGHT**! For multi-word collocations, stack tightly onto 2 giant bold lines rather than shrinking the font.\n" +
    "- **HUGE FULL-BLEED 1:1 ARTWORK:** Every pure black-and-white manga scene MUST be drawn MASSIVE, filling 100% of the rounded panel edge-to-edge right beneath the giant keyword with ZERO empty unused corners or tiny subjects.\n" +
    "- STRICTLY ZERO item numbers (`1.`, `2.`), ZERO Vietnamese, ZERO IPA, ZERO POS tags, ZERO example sentences.\n\n" +
    "[5. AUTOMATIC VISUAL STORYTELLING ENGINE]\n" +
    "Generate a bold, oversized, stark pure B&W 1:1 manga panel for EVERY keyword: huge foreground objects or clean high-contrast mini-scenes for nouns/places; dramatic close-up teen manga expressions for adjectives/feelings; energetic oversized action poses with clear props for activities/verbs.\n\n" +
    "[6. NEGATIVE CONSTRAINTS]\n" +
    "STRICTLY ZERO gray fills, ZERO gray washes, ZERO screentone/halftone, ZERO color, ZERO thick blank outer margins, ZERO 3D desk/paper mockup, ZERO tilted perspective, ZERO right-to-left reading order, ZERO small/tiny/thin text, ZERO wasted empty whitespace, ZERO oversized hub box, ZERO numbers before keywords, ZERO Vietnamese text, ZERO IPA symbols, ZERO POS tags, NO blank panels, NO overlapping text and faces, NO misspelled labels, NO grade codes (L6/L7/L8/L9).\n\n" +
    "[7. INPUT DATA]\n" +
    "- Compact Central Hub: \"" + unitLabel + ": VOCABULARY\" / \"" + STAGE5_BRAND.site + "\"\n" +
    "- Zone 1 (Top-Left Comic Grid, left-to-right) | Header: [ALL-CAPS ENGLISH THEME 1] | Flanking Icons: [paired pure-black B&W icon description] | Word List (100% ALL items, NO numbers before words + huge vivid pure B&W panel cue each)\n" +
    "- Zone 2 (Top-Right Tall Comic Grid, left-to-right) | Header: [ALL-CAPS ENGLISH THEME 2] | Flanking Icons: [paired pure-black B&W icon description] | Word List (100% ALL items, NO numbers before words + huge vivid pure B&W panel cue each)\n" +
    "- Zone 3 (Bottom Horizontal Comic Strip, left-to-right) | Header: [ALL-CAPS ENGLISH THEME 3] | Flanking Icons: [paired pure-black B&W icon description] | Word List (100% ALL items, NO numbers before words + huge vivid pure B&W panel cue each)\n\n" +
    "=== 100% APPROVED P3 INVENTORY ===\n" + inv.vocInv;
}

function buildPart7ImagePromptSub_(ctx, part7Body) {
  return "ROLE: Expert Educational Manga Infographic & Study-Sheet Prompt Architect. GRADE=" + ctx.gradeCode + " — " + formatCleanUnitTitle_(ctx.unitName) + " (" + ctx.targetCeiling + ").\n" +
    STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
    "TASK: From the locked Grammar Master content below, write **ONE COMPLETE, DEEPLY DETAILED ENGLISH IMAGE-GENERATION PROMPT** for a **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1)** Manga Grammar Study Poster strictly obeying EVERY layout, content, and stark B&W style lock:\n" +
    "1. **100% PURE ENGLISH ONLY & ZERO-BRACKET LOCK (CRITICAL):**\n" +
    "   - EVERY SINGLE WORD rendered on the poster MUST be **100% PURE ENGLISH** — STRICTLY ZERO Vietnamese words anywhere on the poster (NO Vietnamese translations under Natural Expressions, NO Vietnamese verbs inside Practice sentences!).\n" +
    "   - In the Centerbox title, write the REAL clean ALL-CAPS English grammar topic name WITHOUT any literal square brackets `[ ]` (e.g., write `PRESENT PERFECT`, NEVER `[PRESENT PERFECT]`).\n" +
    "2. FIXED FULL-BLEED A4 TOPOLOGY (EXACTLY 3 UPPER/MIDDLE SECTIONS + 1 COMPACT CENTERBOX + 1 BOTTOM PRACTICE BAND — 0-1mm OUTER MARGINS, 100% PAGE FILL):\n" +
    "   - **STRICTLY DELETE / DO NOT INCLUDE ANY `SENTENCE TRANSFORMATION` BRANCH OR PANEL IN THE UPPER/MIDDLE AREA!**\n" +
    "   - **COMPACT TIGHT-FIT CENTERBOX:** Thick rounded pure-black rectangle tightly hugging **EXACTLY TWO GIANT CENTERED BOLD LINES**: the clean ALL-CAPS English grammar topic name (NO brackets) and `" + STAGE5_BRAND.site + "`.\n" +
    "   - **EXACTLY 3 SHORT PURE-BLACK CONNECTORS** radiating from the Centerbox to ONLY these **3 tightly packed full-width sections** (reading left-to-right):\n" +
    "     (A) **TOP-LEFT — `FORMULAS & BASIC USES`:** Huge bold rounded header pill `FORMULAS & BASIC USES`; stacked crisp pure-black rounded boxes showing compact `+` formulas `(+)`, `(-)`, `(?)`, plus a clean `Signals:` box packed tightly with ZERO empty dead space; accompanied on the right edge by a large, crisp pure black-and-white Japanese manga male student giving a thumbs-up while holding a notebook (pure black ink contours & hatching ONLY, ZERO gray jacket/hair wash).\n" +
    "     (B) **TOP-RIGHT — `NATURAL EXPRESSIONS`:** Huge bold rounded header pill `NATURAL EXPRESSIONS`; large extra-bold bullet list of 100% English fixed natural grammar expressions/frames + short English cues (ZERO Vietnamese); accompanied on the right by a large, crisp pure black-and-white Japanese manga female student raising her fist enthusiastically (ZERO gray wash).\n" +
    "     (C) **EXPANDED MIDDLE / LARGEST MAIN KNOWLEDGE AREA — `CONFUSIONS`:** Spans 100% full A4 width edge-to-edge with huge bold header pill `CONFUSIONS` (plus a small crisp pure B&W thoughtful manga student tucked neatly on the far-left edge without blocking text). **FULL COVERAGE & ZERO-DUPLICATE LOCK:** List **100% ALL DISTINCT A↔B CONFUSIONS** from the locked grammar content (all valid non-duplicate pairs, neatly organized left-to-right into **3 crisp wide columns** with GIANT bold deep-black lettering and crisp divider rules). STRICTLY ZERO duplicate pairs, ZERO omissions, ZERO Vietnamese.\n" +
    "3. **FULL-WIDTH HORIZONTAL BOTTOM BAND — `PRACTICE` (SPIRAL-NOTEBOOK PANEL, NOT CONNECTED TO CENTERBOX):**\n" +
    "   - Full-width edge-to-edge bottom box touching the left, right, and bottom A4 margins with pure-black crisp notebook spiral rings along the top edge and centered giant bold header `PRACTICE`.\n" +
    "   - Divided neatly left-to-right into **3 full-width columns (`1–5` | `6–10` | `11–15`)** containing **EXACTLY 15 PURE-ENGLISH SENTENCE TRANSFORMATION ITEMS**.\n" +
    "   - **MANDATORY ITEM FORMAT (GENUINE PROMPT → TRANSFORMED ANSWER PAIR):** Every item #1 to #15 MUST print a clean 100% English original sentence AND a genuinely DIFFERENT transformed English answer sentence separated by `→` (NEVER repeat the exact same sentence on both sides of `→`, NEVER mix Vietnamese words!). Example: `1. I started learning English 5 years ago. → I have learned English for 5 years.`\n" +
    "   - **15/15 ABSOLUTE STRUCTURAL UNIQUENESS LOCK:** EVERY SINGLE ONE of the 15 items MUST test a **100% UNIQUE, DISTINCT transformation structure/formula** — ZERO repeated patterns.\n" +
    "4. **WORD-FORM STARK B&W CONTRAST & GIANT TEXT LOCK:** Full ISO A4 Landscape (`297mm x 210mm`, exact `1.414:1`), flat 2D straight-on upright (`0°`), reading strictly left-to-right, `0-1mm` edge-to-edge bleed. STRICTLY PURE SOLID WHITE `#FFFFFF` + PURE JET-BLACK `#000000` INK ONLY — ZERO gray fills, ZERO gray jackets/shading, ZERO gray spiral shadows, ZERO screentone, ZERO color. Make EVERY text line (headings, formulas, confusions, and all 15 practice items) **AS LARGE, BOLD, THICK, AND DEEP-BLACK AS POSSIBLE** for effortless A4 print legibility.\n" +
    "NO intro/outro chatter. Start directly with exact heading:\n### IV. ONE FINAL GRAMMAR MINDMAP IMAGE PROMPT\n\n" +
    "=== LOCKED PART 7 GRAMMAR CONTENT ===\n" + String(part7Body || "").slice(0, 18000);
}

function buildPart8StepBImagePromptSub_(ctx, asciiTree) {
  return "ROLE: Expert Phonetics Comic-Infographic Prompt Architect. GRADE=" + ctx.gradeCode + " — " + ctx.unitName + ".\n" +
    STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
    "TASK: Convert the EXACT Step A ASCII Tree below 1:1 into **ONE COMPLETE, DEEPLY DETAILED ENGLISH IMAGE-GENERATION PROMPT** for a **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1)** study poster.\n" +
    "ABSOLUTE FORMAT, CONTRAST & GIANT-SCALE LOCKS:\n" +
    "1. **FULL-BLEED 2-GROUP COMIC-PANEL EDUCATIONAL INFOGRAPHIC** on ONE **ISO A4 Landscape (`297mm x 210mm`, exact `1.414:1`)** flat 2D straight-on upright (`0°`) page reading strictly **LEFT-TO-RIGHT, TOP-TO-BOTTOM**, with razor-thin `0-1mm` outer margins (100% canvas utilization, ZERO wasted border). STRICTLY FORBIDDEN: traditional radial mindmap, central-node web, circle-web, large empty center, long center-to-edge connectors, 3D paper mockup.\n" +
    "2. **ULTRA-COMPACT TOP IDENTITY BAR ONLY:** `PHONETICS/PRONUNCIATION — " + STAGE5_BRAND.site + "` hugging the top edge tightly (minimal padding so >93% of the A4 page serves rules, giant text, and comic panels).\n" +
    "3. **CLEAR FULL-BLEED 2-GROUP SPLIT (LEFT HALF = GROUP 1 | RIGHT HALF = GROUP 2, or TOP/BOTTOM if cleaner):** Group 1 and Group 2 each have a COLOSSAL bold ALL-CAPS Group Header (`SOUND GROUP 1: /.../` & `SOUND GROUP 2: /.../`) inside thick rounded pure-black outer frames touching the A4 edges, strictly housing ONLY their own rules (NEVER mix Group 1 and Group 2).\n" +
    "4. **INSIDE EACH GROUP (TIGHT GIANT-TEXT CLUSTERS):** Each rule = one tight pure-black comic-panel cluster reading left-to-right with short bold local connectors; each rule's 3 examples = 3 large, bold mini comic-panel visual units pairing oversized expressive manga action/objects directly with the **GIANT EXACT CASING-LOCK WORD + IPA** (e.g., `Yam /jæm/`, `mUseum /mjuˈziːəm/`). Preserve 100% of every rule, letter pattern, condition, exception, and all 3 examples per rule from Step A (ZERO omissions, ZERO Vietnamese).\n" +
    "5. **MAXIMUM GIANT TEXT & CASING LOCK:** TEXT = ABSOLUTE HIGHEST PRIORITY — ultra-heavy, extra-bold, maximum-size deep jet-black `#000000` sans-serif/Impact lettering sized as large as each panel allows; strict CASING LOCK (ONLY tested letters UPPERCASE, other letters lowercase, NO bolding partial letters). Clean pure-white outline halo around text so ink lines never collide with letters.\n" +
    "6. **WORD-FORM STARK 2-TONE PURE B&W MANGA STYLE:** Strictly ONLY PURE SOLID WHITE `#FFFFFF` + PURE JET-BLACK `#000000` INK — **ABSOLUTE ZERO GRAY** (ZERO gray washes, ZERO gray clothing/hair/wall shading, ZERO screentone/halftone, ZERO color). Crisp bold G-pen outer contours, glossy solid jet-black hair accents with sharp pure-white anime highlight streaks, clean sparse pure-black parallel line hatching ONLY, oversized expressive manga drawings filling 100% of each visual panel.\n" +
    "NO intro/outro chatter. Start directly with exact heading:\n#### Step B: Image Prompt\n\n" +
    "=== EXACT STEP A ASCII TREE (MAP 1:1) ===\n" + asciiTree;
}

function extractPart8Table50Q_(part8Text) {
  var src = String(part8Text || "").replace(/\r\n/g, "\n");
  var sumM = src.match(/(?:^|\n)(?:#{1,4}\s*|\*{0,2})II\.\s*SUMMARY[\s\S]*?(?=(?:\n)(?:#{1,4}\s*|\*{0,2})III\.|$)/i);
  var q50M = src.match(/(?:^|\n)(?:#{1,4}\s*|\*{0,2})V\.\s*[^\n]*50[^\n]*[\s\S]*$/i) || src.match(/(?:^|\n)(?:#{1,4}\s*|\*{0,2})V\.\s*[\s\S]*$/i);
  var scanChunk = function(chunk) {
    var out = [];
    String(chunk || "").split("\n").forEach(function(l) {
      var t = l.trim();
      if (!t || t.charAt(0) !== "|") return;
      var norm = t.replace(/\|+\s*$/, "|");
      var cells = norm.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) {
        return c.replace(/\*\*/g, "").replace(/`/g, "").trim();
      });
      if (cells.length !== 5) return;
      var mNo = cells[0].match(/^Q?(\d{1,2})\.?$/i);
      if (!mNo) return;
      if ([1, 2, 3, 4].every(function(ci) { return cells[ci] && /[a-zA-Z]{2,}/.test(cells[ci]); })) {
        var cleanOpts = [1, 2, 3, 4].map(function(ci) { return cells[ci].replace(/^[A-D][.)]\s*/i, "").trim(); });
        out.push("| Q" + parseInt(mNo[1], 10) + " | " + cleanOpts.join(" | ") + " |");
      }
    });
    return out;
  };
  var rows = q50M ? scanChunk(q50M[0]) : [];
  if (rows.length < 10) rows = scanChunk(src);
  return {
    summaryText: sumM ? sumM[0].trim() : "",
    rows: rows,
    tableText: "| No. | A | B | C | D |\n| --- | --- | --- | --- | --- |\n" + rows.join("\n")
  };
}

function findBadPart8Rows_(rows) {
  var bad = [];
  (rows || []).forEach(function(r) {
    var cells = r.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
    if (cells.length !== 5) { bad.push(r); return; }
    var seen = {};
    var hasDup = false;
    for (var i = 1; i <= 4; i++) {
      var w = cells[i].toLowerCase().replace(/[^a-z'-]/g, "");
      if (!w || w.length < 2 || seen[w]) { hasDup = true; break; }
      seen[w] = true;
    }
    if (hasDup) bad.push(r);
  });
  return bad;
}

function buildPart10ComicSubPrompt_(ctx, part8AText, p23Inv) {
  return "ROLE: Master Japanese Tankobon Shonen/Xianxia Manga 12-Panel Comic Director & Prompt Architect.\n" +
    STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
    "TASK: Convert the EXACT written story below into **ONE COMPLETE, PUBLICATION-GRADE, PANEL-BY-PANEL (PANELS 1 TO 12) ENGLISH MANGA IMAGE-GENERATION PROMPT** on a **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1)** sheet with **GIANT OVERSIZED CHARACTERS, MASSIVE BOLD SPEECH BUBBLES, AND STARK 2-TONE PURE BLACK & WHITE INK CONTRAST**:\n" +
    "1. **FULL-A4 EDGE-TO-EDGE 3x4 GRID & LEFT-TO-RIGHT STORY FIDELITY LOCK:**\n" +
    "   - **EXACT FORMAT:** Full **ISO A4 Landscape (`297mm x 210mm`, exact `1.414:1` horizontal ratio)**, **flat 2D straight-on upright frontal sheet (`0°` tilt)**, **100% edge-to-edge canvas utilization** (`0-1mm` outer margin, thin crisp pure-black panel borders, ultra-narrow 2mm white gutters). ZERO page title, ZERO header banner, ZERO printed panel numbers, ZERO outside captions, ZERO outside vocabulary lists.\n" +
    "   - **STRICT WESTERN LEFT-TO-RIGHT, TOP-TO-BOTTOM PANEL SEQUENCE (3 ROWS x 4 COLUMNS):**\n" +
    "     * Row 1 (Left ➔ Right): Panel 1 ➔ Panel 2 ➔ Panel 3 ➔ Panel 4\n" +
    "     * Row 2 (Left ➔ Right): Panel 5 ➔ Panel 6 ➔ Panel 7 ➔ Panel 8\n" +
    "     * Row 3 (Left ➔ Right): Panel 9 ➔ Panel 10 ➔ Panel 11 ➔ Panel 12\n" +
    "   - 100% faithful to the written story (NO invented events/characters, NO changed twists/chronology/ending):\n" +
    "     * Panels 1–3: Chinese mythology/xianxia opening & hook\n" +
    "     * Panel 4: " + STAGE5_BRAND.teacher + " meta-interruption\n" +
    "     * Panels 5–9: Escalating story complications & sharp plot twists\n" +
    "     * Panels 10–11: Reality-manipulation climax with " + STAGE5_BRAND.teacher + "\n" +
    "     * Panel 12: Unresolved suspenseful cliffhanger ending\n" +
    "2. **OVERSIZED SHONEN/XIANXIA MANGA CHARACTER ARTISTRY (HUGE, BOLD, FULL-PANEL PRESENCE — ZERO CHIBI):**\n" +
    "   - **Fill Every Panel Strongly:** Draw characters, expressive close-up faces, heroic/dramatic poses, hands, flowing xianxia robes, and key story props **HUGE AND PROMINENT** filling the full visual height/width of each panel cleanly beneath/beside the speech balloons (NEVER tiny distant figures lost in blank space).\n" +
    "   - **Master G-Pen & Maru-Pen Inking:** Bold variable outer contours paired with crisp delicate inner linework (intense anime eyes with sharp white catchlights, sculpted features, flowing silk folds, sashes, talismans, key props). **STRICTLY FORBIDDEN:** chibi proportions, simple stick doodles, flat uniform wire-lines.\n" +
    "   - **MAIN CHARACTER:** Dominant foreground focus with glossy unified solid jet-black `#000000` hair with sharp pure-white geometric sheen streaks.\n" +
    "   - **SECONDARY CHARACTERS:** Refined matching proportions rendered with slightly lighter pure-black linework so the main character immediately pops.\n" +
    "3. **STARK 2-TONE PURE BLACK & PURE WHITE INK CONTRAST (WORD-FORM GOLD STANDARD — ZERO GRAY):**\n" +
    "   - **ONLY PURE SOLID WHITE PAPER (#FFFFFF) + PURE JET-BLACK INK (#000000).** STRICTLY ZERO color (dragon, fire, magic aura, water, food = pure black & white ink ONLY), ZERO gray fills, ZERO gray washes, ZERO halftone/screentone, ZERO muddy dark background walls.\n" +
    "   - **CLEAN PURE-WHITE BACKGROUND FOR EXTREME CONTRAST:** Keep panel backgrounds clean pure solid white `#FFFFFF` (at most 0–1 crisp minimal pure-black outline cue when strictly needed for story clarity) so the **HUGE pure-black-ink characters, props, and GIANT speech bubbles** pop with maximum photocopy-ready A4 contrast.\n" +
    "4. **CONTINUITY & BRAND LOCK:**\n" +
    "   - Identical character faces, hairstyles, costumes, proportions, and key props across all 12 panels.\n" +
    "   - **\"" + STAGE5_BRAND.teacher.toUpperCase() + "\"** (slightly chubby, ALWAYS wearing glasses, refined expressive manga art — NOT cartoonish chibi) & **`" + STAGE5_BRAND.site + "`** appear **ONLY in Panels 4, 10, 11** — strictly NEVER in any other panel.\n" +
    "5. **GIANT MAXIMUM-SIZE KEYWORD SPEECH BUBBLES & VISUAL DEMONSTRATION LOCK (CRITICAL):**\n" +
    "   - Every panel MUST feature 2–3 exact UPPERCASE target keywords strictly from APPROVED PART 2 + PART 3 (exact source spelling/form — ZERO outside vocabulary, ZERO synonyms, ZERO paraphrases, ZERO conjugations/derivatives).\n" +
    "   - ALL 3 conditions mandatory for EVERY keyword: (a) printed in **COLOSSAL, EXTRA-BOLD, MAXIMUM-LEGIBILITY ALL-CAPS PURE-BLACK LETTERING** strictly inside a crisp pure-white speech/thought balloon with bold black outline (MAX **3–4 WORDS PER BALLOON** so letters stay HUGE on printed A4; split into 2–3 large natural bubbles per panel), (b) naturally spoken/thought by a character, AND (c) **THE SAME PANEL VISUALLY DEMONSTRATES THAT EXACT KEYWORD** through oversized character action, object, reaction, or situation.\n" +
    "   - STRICTLY ZERO floating keyword labels, ZERO detached captions, ZERO vocabulary lists under/around panels.\n" +
    "6. **ULTRA-DEEP OUTPUT STRUCTURE (MANGAKA PRODUCTION BIBLE — MAXIMUM VISUAL PRECISION, ZERO LAZY SUMMARIES):**\n" +
    "   - **[SECTION A — MASTER CANVAS, 3x4 GRID & STARK 2-TONE INKING SPEC]:** Full ISO A4 Landscape (`297mm x 210mm`, `1.414:1`, `0°` upright flat 2D, `0-1mm` outer bleed, crisp pure-black `1.5pt` borders, tight `2mm` gutters, Row 1: P1–P4 | Row 2: P5–P8 | Row 3: P9–P12 reading strictly Left-to-Right), pure `#000000` G-pen/Maru-pen ink on `#FFFFFF` white paper ONLY (ZERO gray wash/screentone/color).\n" +
    "   - **[SECTION B — LOCKED CHARACTER & SIGNATURE PROP CONTINUITY BIBLE]:** Lock EXACT visual identity for EVERY recurring character across all 12 panels: (1) Protagonist (exact age, hairstyle silhouette, jet-black `#000000` hair with sharp white geometric sheen, eyes, layered xianxia robe pattern, collar/sash emblem, signature artifact); (2) Companion / Antagonist (distinct silhouette & lighter pure-black linework so protagonist pops); (3) **MR. TIEN** (slightly chubby, ALWAYS wearing crisp glasses catching a sharp white anime glint, smart polo/jacket, warm witty expression, holding pointer/pen — strictly appearing ONLY in Panels 4, 10, 11 with `BaiGiaiDenRoi.com`).\n" +
    "   - **[SECTION C — ULTRA-DETAILED PANEL-BY-PANEL DIRECTOR SCRIPT (PANELS 1 TO 12)]:** For **EVERY SINGLE PANEL from Panel 1 to Panel 12** (NEVER merge or abbreviate any panel!), explicitly write ALL 6 concrete production layers:\n" +
    "     * `1. Camera & Framing:` Exact shot type & angle (extreme close-up / dynamic low-angle / Dutch tilt / over-the-shoulder / dramatic two-shot) filling 100% of the panel.\n" +
    "     * `2. Character Pose, Expression & Props:` Specific hand gestures, eye/mouth manga expression, flowing silk sleeves/sash motion, and oversized story props matching Section B.\n" +
    "     * `3. Visual Proof of Keywords:` Explicitly describe HOW the drawn physical action, object, or reaction inside THIS panel visually demonstrates EVERY target UPPERCASE keyword.\n" +
    "     * `4. Giant Speech / Thought Balloons (Reading Order Left➔Right, Top➔Bottom):` Exact balloon position, tail direction pointing to speaker, and COLOSSAL extra-bold text (<=3–4 words per balloon, 2–3 balloons/panel, EXACT UPPERCASE P2+P3 keywords from the inventory — ZERO outside/conjugated forms).\n" +
    "     * `5. Pure B&W Inking & Manga SFX:` Thick G-pen contours, solid `#000000` hair/shadow accents, crisp radial speed lines / impact bursts / qi swirl lines (strictly pure black & white ONLY).\n" +
    "     * `6. Background:` Clean pure `#FFFFFF` white background (at most 1 crisp minimal pure-black spatial line cue).\n" +
    "   - **[SECTION D — FINAL 12-PANEL QA LOCK]:** Confirm exact 3x4 grid, zero panel numbers/headers, zero gray/color, Mr. Tien + `BaiGiaiDenRoi.com` ONLY in Panels 4/10/11, and 100% exact spelling of every UPPERCASE keyword.\n" +
    "NO intro/outro chatter. Start directly with exact heading:\n### PART 10C — 12-PANEL COMIC IMAGE PROMPT\n\n" +
    "=== WRITTEN STORY (PART 8A) ===\n" + String(part8AText || "").slice(0, 14000) +
    "\n\n=== APPROVED P2 + P3 EXACT KEYWORDS ===\n" + p23Inv;
}
function buildStage5SuperPrompt_(partNum, ctx) {
  var globalRule =
    "GLOBAL ROLE=Linguistics+ELT+Grammar+HSG+Data Expert. GRADE=" + ctx.gradeCode + " — " + ctx.unitName + " (" + ctx.targetCeiling + ").\n" +
    "BRAND=" + STAGE5_BRAND.site + " | TEACHER=" + STAGE5_BRAND.teacher + " | XƯNG HÔ BẮT BUỘC: luôn xưng \"" + STAGE5_BRAND.selfPronoun + "\", LUÔN gọi \"" + STAGE5_BRAND.studentPronoun + "\" (TUYỆT ĐỐI CẤM dùng \"em / các em / bạn lẻ / mình / tôi\").\n" +
    "NO INTRO/OUTRO CHATTER. NO INVENTION. PRESERVE EXACT MUST (*). NEVER USE HTML/LATEX/$.\n" +
    (ctx.strictOriginal && [7, 8, 10].indexOf(partNum) !== -1
      ? "ORIGINALITY & ANTI-COPYRIGHT LOCK (MANDATORY): Use reference documents ONLY to extract target vocabulary, grammar points, and phonetic sounds. Author 100% BRAND-NEW original sentences, contexts, questions, and passages — NEVER copy verbatim questions/passages from reference exams or mention third-party source names/watermarks.\n\n"
      : "\n");
  if (partNum === 1) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 1 — WORD FORM (TỪ LOẠI)** — CHỈ XUẤT 1 DÒNG QUY TẮC + 1 BẢNG MARKDOWN ĐÚNG 8 CỘT (KHÔNG BÀI TẬP).\n" +
      "QUY TẮC CỨNG:\n" +
      "- Dòng mở đầu: `• Quy tắc biên soạn: Bao gồm ĐỦ 100% tất cả họ từ gốc (ROOTS) đã phê duyệt ở 1B (KHÔNG cắt bớt bất kỳ gốc nào). Các từ phái sinh để trống ô No. và không gắn dấu *. Mọi ví dụ ngắn gọn (≤8 từ), chuẩn ngữ pháp, kèm IPA và [VN].`\n" +
      "- Bảng đúng 8 cột: `| No. | Từ vựng | Từ loại | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |`\n" +
      "- Từ gốc: đánh `No.` (1, 2, 3...), viết **IN HOA**, giữ nguyên `*` nếu là MUST. Loại họ từ tầm thường chỉ đổi từ loại giống hệt chính tả (VD: BEEF n → BEEF v).\n" +
      "- Từ phái sinh ngay bên dưới từ gốc: CHỈ GỒM các từ CÙNG GỐC HÌNH THÁI trực tiếp (CẤM đưa từ đồng nghĩa khác gốc như ASTOUND vào cột Từ vựng), **để trống ô `No.`**, viết **IN HOA**, **KHÔNG gắn `*`**.\n" +
      "- BẮT BUỘC hiển thị ĐẦY ĐỦ các từ loại (N, V, ADJ, ADV) VÀ các từ trái nghĩa/phủ định gắn tiền tố (PREFIX: un-, in-, im-, ir-, il-, dis-, mis-, non-...) nếu là từ THÔNG DỤNG, PHỔ BIẾN trong chương trình thi/HSG. TUYỆT ĐỐI KHÔNG liệt kê dạng từ loại hoặc từ trái nghĩa tiền tố hiếm gặp, ít dùng hoặc không tự nhiên.\n" +
      "- Cột Nghĩa tiếng Việt ghi `[C/U]` khi là danh từ. Cột ĐỒNG NGHĨA / TỪ TRÁI NGHĨA viết `sentence case`, ≥2 từ tự nhiên đúng ngữ cảnh (nếu không có thì để TRỐNG — cấm ghi `—` hay `none`).\n" +
      "- Cột Ví dụ: ≤8 từ, đủ S+V, tự nhiên, từ khóa IN HOA, kèm `[Dịch tiếng Việt]`.\n\n" +
      "=== NGUỒN WORD FORM ĐÃ KHÓA (1B) ===\n" + ctx.lockedWf;
  }
  if (partNum === 2) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 2 — PREPOSITIONS & PHRASAL VERBS** gồm ĐÚNG 2 BẢNG MARKDOWN:\n" +
      "### A. PREPOSITIONS (GIỚI TỪ — 10 CỤM CHUẨN)\n" +
      "| No. | Giới từ | Cụm từ | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |\n" +
      "### B. PHRASAL VERBS (CỤM ĐỘNG TỪ — 10 CỤM CHUẨN THỰC SỰ)\n" +
      "| No. | Cụm từ | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |\n" +
      "QUY TẮC CỨNG:\n" +
      "- Bắt buộc dùng 100% nguồn 1B đã phê duyệt. B chỉ gồm **TRUE PHRASAL VERBS** (loại bỏ `go blank`, `go snorkeling`).\n" +
      "- Cột `Giới từ` ở 2A viết chữ thường (`for`, `with`, `in`, `of`...).\n" +
      "- Trong `Cụm từ` và `Ví dụ`: CHỈ viết **IN HOA DUY NHẤT giới từ / tiểu từ mục tiêu** (kể cả khi giới từ đứng đầu cụm: `AT an early age`, `AT the opening ceremony`, `BY chance`, `IN general`, `ON purpose`, `prepare FOR`, `rich IN`, `heat UP`, `clean UP`), viết thường 100% các từ còn lại trong cụm (CẤM viết `at AN EARLY AGE`, `by CHANCE`); giữ `*` nếu là MUST.\n" +
      "- `ĐỒNG NGHĨA / TỪ TRÁI NGHĨA`: `sentence case`, ≥2 từ chuẩn khớp **TOÀN BỘ CỤM**, không có thì để TRỐNG (không ghi `—`).\n" +
      "- Ví dụ ngắn, tự nhiên, chuẩn ngữ pháp, kèm `[Dịch tiếng Việt]`.\n\n" +
      "=== NGUỒN PREP & PHRASAL VERBS ĐÃ KHÓA (1B) ===\n" + ctx.lockedPrep;
  }
  if (partNum === 3) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 3 — VOCABULARY (TỪ VỰNG CHỦ ĐỀ)** — 1 dòng quy tắc + 1 BẢNG MARKDOWN 7 CỘT (chia tối đa 3 Chủ đề):\n" +
      "| No. | Cụm từ (KW) | IPA | Tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |\n" +
      "QUY TẮC CỨNG:\n" +
      "- Mở đầu mỗi nhóm chủ đề bằng 1 dòng riêng trong bảng: `| **Chủ đề 1: [Tên chủ đề]** | | | | | | |` (tối đa 3 chủ đề, dùng 100% từ đã khóa ở 1B, mục tiêu 30 từ nếu đủ).\n" +
      "- `Cụm từ (KW)`: **IN HOA**, giữ nguyên `*` cho MUST.\n" +
      "- `ĐỒNG NGHĨA / TỪ TRÁI NGHĨA`: `sentence case`, ≥2 từ chuẩn khớp nghĩa **toàn bộ collocation/ngữ cảnh**, không có để TRỐNG.\n" +
      "- `Ví dụ`: chữ cái đầu viết hoa + từ khóa **IN HOA** (giữ `*` nếu MUST), ngắn tự nhiên, kèm `[Dịch tiếng Việt]`.\n\n" +
      "=== NGUỒN VOCABULARY ĐÃ KHÓA (1B) ===\n" + ctx.lockedVoc;
  }
  if (partNum === 4) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 4 — MINDMAP TREE: VERSION A (BẢN GIÁO VIÊN — FULL)** ánh xạ CHÍNH XÁC 100% dữ liệu từ các phần thực sự có bên dưới (KHÔNG thiếu, KHÔNG trùng, KHÔNG bịa, KHÔNG gộp họ).\n" +
      "**LUẬT ĐƠN CHUYÊN ĐỀ:** CHỈ vẽ cây cho ĐÚNG (các) phần có mặt trong dữ liệu bên dưới (VD: nếu dữ liệu chỉ có PART 1 WORD FORM thì CHỈ vẽ `I. WORD FORM`, TUYỆT ĐỐI KHÔNG tự bịa `II. PREPOSITIONS` hay `III. VOCABULARY`!).\n" +
      "**KHUÔN HÌNH NHÁNH CÂY TRỤC DỌC CHUẨN (GIỮ NGUYÊN 100% NỘI DUNG — ĐỒNG BỘ 1 TRỤC DỌC CHÍNH BÊN TRÁI `├──` / `└──` + NHÁNH CON `│   ├──` / `│   └──`):**\n" +
      "- KHÔNG dùng tab, KHÔNG dùng `+--`. Giữ nguyên đầy đủ nội dung (POS, /IPA/, Nghĩa tiếng Việt, `→` Ví dụ và dòng phụ `└─S: ... | A: ...`; nếu không có Trái nghĩa thì CHỈ ghi `└─S: ...`, CẤM ghi `| A:` hay `A: —`).\n" +
      "1. `I. WORD FORM` — Mọi từ gốc treo trên trục dọc chính bằng `├── **ROOT**` (từ gốc cuối cùng dùng `└── **ROOT**`), các từ phái sinh thụt vào `│   ├── ` (và `│   └── ` cho phái sinh cuối của gốc đó; với gốc cuối dùng `    ├── ` và `    └── `):\n" +
      "```text\n" +
      "I. WORD FORM\n" +
      "├── **BASE**\n" +
      "│   ├── base (v) /beɪs/ - dựa vào, đặt căn cứ → They BASE decisions on facts.\n" +
      "│   │   └─S: found, establish | A: demolish\n" +
      "│   └── basic (adj) /ˈbeɪsɪk/ - cơ bản → They learn BASIC skills.\n" +
      "│       └─S: fundamental, essential | A: advanced\n" +
      "└── **BEHAVE**\n" +
      "    ├── behave (v) /bɪˈheɪv/ - cư xử → Children should BEHAVE very well.\n" +
      "    │   └─S: act, conduct\n" +
      "    └── behaviour (n) /bɪˈheɪvjə(r)/ - hành vi, cách ứng xử → Her BEHAVIOUR was quite strange.\n" +
      "        └─S: conduct, manner\n" +
      "```\n" +
      "2. `II. PREPOSITIONS` — Gom các cụm giới từ theo từng nhóm giới từ `├── **[IN]**`, `├── **[TO]**`, `├── **[FOR]**`, `├── **[FROM]**`, `├── **[OF]**`, `├── **[ON]**`, `├── **[WITH]**`... và nhóm `└── **[PHRASAL VERBS]**` treo trên cùng trục dọc chính, các cụm con nằm ở `│   ├── ` / `│   └── ` (giữ nguyên đầy đủ IPA + Nghĩa VN + `→` Ví dụ + dòng `└─S: ... | A: ...`):\n" +
      "```text\n" +
      "II. PREPOSITIONS\n" +
      "├── **[IN]**\n" +
      "│   ├── take part IN /teɪk pɑːt ɪn/ - tham gia vào → They TAKE PART IN the festival.\n" +
      "│   │   └─S: participate in, join\n" +
      "│   └── take pride IN /teɪk praɪd ɪn/ - tự hào về → We TAKE PRIDE IN our heritage.\n" +
      "│       └─S: be proud of | A: be ashamed of\n" +
      "└── **[PHRASAL VERBS]**\n" +
      "    └── pass DOWN /pɑːs daʊn/ - truyền lại → Artisans PASS DOWN traditional skills.\n" +
      "        └─S: hand down\n" +
      "```\n" +
      "3. `III. VOCABULARY` — Từng chủ đề treo trên trục dọc chính bằng `├── **[CHỦ ĐỀ 1: TÊN CHỦ ĐỀ]**` (chủ đề cuối dùng `└── **[CHỦ ĐỀ 3: ...]**`), các từ vựng con nằm ở `│   ├── ` / `│   └── ` kèm dòng `└─S: ... | A: ...` đầy đủ.\n\n" +
      "=== DỮ LIỆU ĐÃ PHÊ DUYỆT P1–P3 ===\n" + ctx.p123Combined;
  }
  if (partNum === 5) {
    var wfHsRule = ctx.isWfOnlyTree
      ? "- `I. WORD FORM` (CHẾ ĐỘ CHUYÊN ĐỀ WORD FORM RIÊNG — BẢN HỌC SINH TỰ KIỂM TRA): **ZERO TIẾNG VIỆT**. Giữ nguyên trục nhánh `├── **ROOT**` + `│   ├── ` + POS + /IPA/ + Ví dụ tiếng Anh + dòng `└─S:/A:`, thay toàn bộ nghĩa tiếng Việt bằng `=> _________` ở cuối dòng L1!\n"
      : "- `I. WORD FORM`: **GIỮ NGUYÊN FULL 100% GIỐNG HỆT VERSION A** (giữ nguyên trục nhánh `├── **ROOT**` / `│   ├── `, KHÔNG che nghĩa tiếng Việt, giữ đầy đủ POS/IPA/Nghĩa/Ví dụ/S-A).\n";
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 5 — MINDMAP TREE: VERSION B (HỌC SINH TỰ KIỂM TRA - HS)** ánh xạ 100% từ VERSION A bên dưới — **GIỮ Y HỆT HÌNH NHÁNH CÂY TRỤC DỌC CỦA VERSION A (`├── **GROUP**` / `│   ├── ` / `│   └── ` / `│   │   └─S:...`)** (CHỈ vẽ đúng phần có dữ liệu, KHÔNG tự bịa phần trống) theo ĐÚNG SPECIAL HS RULES:\n" +
      wfHsRule +
      "- `II. PREPOSITIONS`: **ZERO TIẾNG VIỆT**. Giữ nguyên các nhóm `├── **[IN]**`, `├── **[TO]**`..., `└── **[PHRASAL VERBS]**` + cụm từ + /IPA/ + `→` Ví dụ tiếng Anh + dòng `└─S:/A:`. Thay hoàn toàn nghĩa tiếng Việt bằng `=> _________` ở CUỐI DÒNG L1 (VD: `│   ├── take part IN /teɪk pɑːt ɪn/ → They TAKE PART IN the festival. => _________`).\n" +
      "- `III. VOCABULARY`: **ZERO TIẾNG VIỆT**. Giữ nguyên nhóm `├── **[CHỦ ĐỀ 1: ...]**` + từ khóa + /IPA/ + `→` Ví dụ tiếng Anh + dòng `└─S:/A:`. Thay hoàn toàn nghĩa tiếng Việt bằng `=> _________` ở CUỐI DÒNG L1.\n" +
      "- Tuyệt đối KHÔNG dùng dấu gạch dài `--------`, chỉ dùng đúng `=> _________`. KHÔNG hiện `A: —`. Đặt trong khối ```text.\n\n" +
      "=== NGUỒN VERSION A / PARTS 1–3 ===\n" + (ctx.part4Text || ctx.p123Combined);
  }
  if (partNum === 7) {
    return globalRule +
      "NHIỆM VỤ: Thực hiện **PART 7 — UNIVERSAL CURRENT-TOPIC GRAMMAR MASTER (PHẦN I + II + III)** [MỞ KHÓA 05_X_GRAMMAR].\n" +
      "(Lưu ý: Mục IV Mindmap Image Prompt sẽ được hệ thống sinh ở nhịp 2 riêng biệt — ở nhịp này bạn DỪNG NGAY SAU `=== HẾT ĐÁP ÁN ===` để dồn 100% chiều sâu vào Lý thuyết & 50 câu biến đổi câu).\n" +
      "KHAI THÁC TỐI ĐA CHIỀU SÂU NGỮ PHÁP THEO TRẦN " + ctx.targetCeiling + " (từ nền tảng SGK đến ngoại lệ & bẫy thi HSG/Chuyên). XUẤT ĐÚNG 3 MỤC SAU:\n\n" +
      "### I. MASTER GRAMMAR ASCII MINDMAP TREE (GOM 100% LÝ THUYẾT VÀO ĐÚNG 1 CÂY TỔNG DUY NHẤT)\n" +
      "- Đặt trọn 1 cây tổng duy nhất trong khối ```text, dùng ký tự Unicode `│`, `├──`, `└──` (KHÔNG dùng bảng, KHÔNG tách mục văn xuôi rời rạc).\n" +
      "- Gốc cây ở cột 1: `[TÊN CHỦ ĐIỂM NGỮ PHÁP IN HOA] — " + STAGE5_BRAND.site + " (" + ctx.targetCeiling + ")` gồm ĐÚNG 5 NHÁNH CỐT LÕI:\n" +
      "  1. `NHÁNH 1: CORE FORMULAS (Bản chất & Công thức nền tảng)`: (+), (-), (?), Short answers, Quy tắc chia/chính tả.\n" +
      "  2. `NHÁNH 2: USES & SIGNALS (Cách dùng & Dấu hiệu)`: chia rõ `2A. [Cơ bản]` và `2B. [Nâng cao/HSG]`.\n" +
      "  3. `NHÁNH 3: TRANSFORMATION MATRIX (Công thức Biến đổi câu tương đương ⇔)`: toàn bộ các cặp chuyển đổi kinh điển bằng dấu `+` và `⇔`.\n" +
      "  4. `NHÁNH 4: EXAM TRAPS & CONFUSIONS (Bẫy đề thi & Cặp dễ nhầm A ↔ B)`: liệt kê đủ các cặp A↔B thực thụ (mục tiêu 12–20 cặp nếu chủ điểm hỗ trợ) + kèm đối chiếu `✗ [Câu sai] ➔ ✓ [Câu đúng]`.\n" +
      "  5. `NHÁNH 5: NATURAL & ACADEMIC EXPRESSIONS (Cụm cố định & Khung câu tự nhiên)`.\n" +
      "- BẮT BUỘC: MỌI công thức tách rõ bằng dấu `+`. MỌI ý đều có ví dụ minh họa chuẩn kèm `[Dịch tiếng Việt]`.\n\n" +
      "### II. QUESTION BANK — 50 CÂU SENTENCE TRANSFORMATION CHUẨN HÓA (BẢN HỌC SINH)\n" +
      "- Đúng 50 câu (Q1–Q15 Basic | Q16–Q35 Transformation | Q36–Q50 Advanced/HSG & Traps). KHÔNG viết đáp án ở mục II.\n" +
      "- LUẬT CẤM VÔ LÝ: Câu gốc và câu đáp án PHẢI đồng nghĩa 100% và giải được tự nhiên. TUYỆT ĐỐI KHÔNG viết chữ `USE:`. Đặt thẳng 1–2 từ khóa trong ngoặc đơn `(KEY)` cuối câu gốc, phần mở đầu dòng `->` chỉ gợi ý 1–3 từ và KHÔNG lặp từ trong ngoặc.\n\n" +
      "### III. TEACHER SECTION — ĐÁP ÁN & GIẢI THÍCH LOGIC (Q1–Q50)\n" +
      "- Bọc trọn trong `=== ĐÁP ÁN & GIẢI THÍCH ===` ... `=== HẾT ĐÁP ÁN ===`.\n" +
      "- Từng câu Q1–Q50: Đáp án hoàn chỉnh + Công thức dấu `+` + `Chốt:` bẫy cần tránh (xưng `thầy`, gọi `các bạn`).\n\n" +
      "=== NGUỒN NGỮ PHÁP HIỆN TẠI (05_X_GRAMMAR) ===\n" + (ctx.grammarText || "(Theo chuẩn chương trình " + ctx.gradeCode + " - " + ctx.unitName + ")") +
      "\n\n=== TRÍCH ĐOẠN NGUỒN CHÍNH ===\n" + ctx.unitExcerpt;
  }
  if (partNum === 8) {
    return globalRule +
      "NHIỆM VỤ: Thực hiện **PART 8 — PHONETICS MASTER** [MỞ KHÓA 07_X_PHONETICS].\n" +
      "(Lưu ý: Step B Image Prompt sẽ được hệ thống sinh ở nhịp 2 riêng biệt — ở mục III, sau Step A bạn CHỈ đặt đúng 1 dòng giữ chỗ `[[STEP_B_IMAGE_PROMPT]]` rồi đi tiếp ngay mục IV và V).\n" +
      "CASING LOCK TUYỆT ĐỐI: Chỉ viết **IN HOA chữ cái/cụm chữ đang kiểm tra** trong từ (VD: `Nice`, `suN`, `KNow`, `uNcle`, `cUre`, `mUseum`), tất cả chữ khác viết thường, KHÔNG in đậm chữ trong ô bảng.\n" +
      "THỨ TỰ TUYỆT ĐỐI:\n" +
      "### I. SOUND / RULES\n" +
      "- Mỗi quy tắc ghi Tên âm, Cách phát âm (tiếng Việt sinh động ngắn gọn), Dấu hiệu, Quick Formula + 1 bảng 5 cột (`| Từ | Chữ cái nhận diện | IPA | Nghĩa | Phân tích |`) gồm ĐÚNG 3 ví dụ chuẩn.\n" +
      "### II. SUMMARY\n" +
      "- 1 bảng 4 cột (`| Rule | IPA | Letter pattern | Quick rule |`), KHÔNG giải thích tiếng Việt.\n" +
      "### III. MINDMAP\n" +
      "- **Step A: ASCII Tree** — BẮT BUỘC bọc trong khối ```text, dùng PURE ASCII (`|--`, `|   `, `--`), KHÔNG dòng trống giữa cây. TUYỆT ĐỐI KHÔNG ghi nhãn `Pattern: ...` và KHÔNG ghi chữ `Formula:`. Dùng ĐÚNG khuôn gọn sạch sau:\n" +
      "```text\n" +
      "PHONETICS/PRONUNCIATION\n" +
      "|-- " + STAGE5_BRAND.site + "\n" +
      "|-- SOUND GROUP 1: /[âm 1]/ ([Tên âm])\n" +
      "|   |-- RULE 1: [Tên quy tắc] | [công thức ngắn] | Ex: word1 (/IPA/), word2 (/IPA/), word3 (/IPA/)\n" +
      "-- SOUND GROUP 2: /[âm 2]/ ([Tên âm])\n" +
      "    |-- RULE X: [Tên quy tắc] | [công thức ngắn] | Ex: word1 (/IPA/), word2 (/IPA/), word3 (/IPA/)\n" +
      "```\n" +
      "  (Âm câm/ngoại lệ xếp trực thuộc đúng Sound Group tương ứng; liệt kê đủ 100% quy tắc + 3 ví dụ chuẩn Casing Lock).\n" +
      "[[STEP_B_IMAGE_PROMPT]]\n" +
      "### IV. COMPARISON\n" +
      "- 1 bảng Markdown 3 cột chuẩn (`| Từ vựng | Chữ cái giống nhau | Nguyên nhân phát âm khác |`), dòng phân cách chuẩn `| --- | --- | --- |` dính liền với dòng tiêu đề và các dòng dữ liệu (KHÔNG chèn dòng trống giữa header và separator).\n" +
      "### V. 50Q\n" +
      "- 1 bảng Markdown 5 cột DUY NHẤT (`| No. | A | B | C | D |`) chứa ĐÚNG 50 câu MCQ từ Q1 đến Q50 (cột No. ghi `Q1`..`Q50`).\n  * **LUẬT TỪ THẬT 100% & 4 ĐÁP ÁN KHÁC NHAU TUYỆT ĐỐI:** MỌI từ trong A, B, C, D BẮT BUỘC là **từ tiếng Anh CÓ THẬT trong từ điển Oxford/Cambridge** (TUYỆT ĐỐI CẤM bịa từ giả như `FRung`, `FLidge`, `FRake`!). Cả 4 phương án A, B, C, D trên CÙNG 1 DÒNG BẮT BUỘC là **4 TỪ HOÀN TOÀN KHÁC NHAU** (CẤM lặp 2 lần cùng 1 từ như `FRed | FRed | FRed | FLed`!). Mỗi câu ĐÚNG 3 từ cùng âm + DUY NHẤT 1 từ khác âm; không in đậm chữ trong ô. DỪNG NGAY SAU Q50.\n\n" +
      "=== NGUỒN PHÁT ÂM HIỆN TẠI (07_X_PHONETICS) ===\n" + (ctx.phoneticsText || "(Theo trọng tâm phát âm " + ctx.gradeCode + " - " + ctx.unitName + ")");
  }
  if (partNum === 9) {
    return "ROLE: STRICT PHONETICS TABLE ANNOTATOR.\n" +
      "TASK: Annotate EVERY SINGLE ROW below (100% all rows — DO NOT skip or stop early).\n" +
      "ABSOLUTE RULES:\n" +
      "1. Keep exact question number (Q1..Q50), exact English word, and exact UPPERCASE/lowercase (CASING LOCK). ZERO bolding.\n" +
      "2. EVERY SINGLE ONE of the 4 options A, B, C, D in EVERY row MUST end with its IPA sound in parentheses `(/.../)` or `(silent)` — ZERO unannotated words allowed! Even the odd-one-out distractor MUST be annotated with its real IPA sound of the UPPERCASE letter(s) — e.g. `bUs (/ʌ/)`, `flY (/aɪ/)`, `conQUer (/k/)`, `Only (/əʊ/)`, `Nice (/n/)`, `uNcle (/ŋ/)`, `WHite (/w/)`, `WRite (silent)`.\n" +
      "3. Output ONLY valid 5-column Markdown rows (`| Q1 | wordA (/.../) | wordB (/.../) | wordC (/.../) | wordD (/.../) |`). NO intro, NO summary, NO answers.\n\n" +
      "=== SOURCE TABLE ===\n" + ctx.part8Text;
  }
  return globalRule +
    "NHIỆM VỤ: Thực hiện **PART 10 — STORY (8A) + GIẢI MÃ TỪ VỰNG + TÓM TẮT OLD_STORY** [MỞ KHÓA 06_X_OLD_STORY].\n" +
    "(Hệ thống sẽ tự nhân bản PART 8B nguyên văn 100% từ 8A và tự sinh PART 10C 12-Panel Comic ở nhịp 2 riêng — ở nhịp này bạn CHỈ viết trọn vẹn **PART 8A** + **3 DÒNG TÓM TẮT OLD_STORY**, không viết 8B hay Comic Prompt).\n" +
    "QUY TẮC THÉP:\n" +
    "1. **HEADER ĐÔI BẮT BUỘC Ở 2 DÒNG ĐẦU TIÊN:**\n" +
    "   - Dòng 1: `AN INTERESTING STORY - [TÊN TRUYỆN TIẾNG ANH NGẮN GỌN SÚC TÍCH 4–6 TỪ, IN HOA]`\n" +
    "   - Dòng 2: `[TÊN TRUYỆN TIẾNG VIỆT TƯƠNG ỨNG SÚC TÍCH]`\n" +
    "2. **CỐT TRUYỆN CHỐNG LẶP 100% OLD STORY**: Nhân vật, bối cảnh, mô-típ, nút thắt mới hoàn toàn. Thể loại: **Thần thoại Trung Hoa / Tiên hiệp (Chinese mythology / xianxia)** (KHÔNG dùng cổ tích Việt Nam), lôi cuốn, kịch tính, hài hước thông minh, có 3–4 cú twist hợp lý (CẤM: space rift, dimensional crack, sky portal, VR simulation, dream ending), kết mở.\n" +
    "3. **PART 8A — 16 ĐOẠN VĂN KỂ CHUYỆN**: Viết ĐÚNG **16 đoạn văn kể chuyện** (TUYỆT ĐỐI KHÔNG ghi nhãn `P1:`, `P2:`...). Chỉ dùng từ mục tiêu từ P2 + P3 theo cú pháp: `[emoji] [EXACT UPPERCASE TARGET] (nghĩa tiếng Việt)` — toàn bộ cụm mục tiêu viết **IN HOA 100%** (VD: `🏮 BY TRADITION (theo truyền thống)`), CẤM gắn dấu `*` trong truyện, luôn có đúng 1 dấu cách giữa emoji và từ khóa.\n" +
    "4. **LUẬT EMOJI ĐA DẠNG & CHUẨN WORD**: Chọn emoji hiển thị đẹp trên MS Word và khớp sát nghĩa từng từ khóa (`🏮, 🐉, ⚔️, 🧘, 🍵, 🌊, 🌿, 📜, 🎯, ⚡, 🛡️, 🍲, 🏔️, 🔔, 🧭, 🎭, 🔥, 💎, 🛶, 🌙, ☀️, 🦅, 🐟, 🥁, 👑, ✨, ⛩️, 👘, 🎐...`). CẤM lặp 1 emoji quá 1 lần trong 1 đoạn hoặc quá 2 lần trong cả truyện; TUYỆT ĐỐI CẤM lạm dụng `🛑`.\n" +
    "5. **4 KHỐI GIẢI MÃ CẤU TRÚC DỄ NHẦM LẪN (SAU ĐOẠN 4, 8, 12, 16) — ĐỊNH DẠNG BẢN MẪU CHUẨN:**\n" +
    "   - **TUYỆT ĐỐI KHÔNG VIẾT DÒNG TIÊU ĐỀ `GÓC GIẢI MÃ` HAY `GÓC GIẢI MÃ CẤU TRÚC DỄ NHẦM LẪN`** — sau đoạn 4, 8, 12, 16 đi thẳng ngay vào 5–6 dòng bullet (tổng 20–24 cặp **ĐỘC NHẤT KHÔNG TRÙNG LẶP** xuyên suốt cả 4 khối; CẤM đưa 2 từ cùng họ Word Form).\n" +
    "   - Mỗi mục BẮT BUỘC viết đúng 1 dòng bullet chuẩn:\n" +
    "     `• **KEYWORD A vs KEYWORD B** => [Phân tích sâu, sắc bén bản chất cốt lõi khác nhau giữa A và B, ngữ cảnh/từ đi kèm nào gọi tên A vs B, lỗi hay mắc phải]. Quy tắc nhận biết: [1 câu chốt cực bén, đọc là hiểu liền]. Ví dụ KEYWORD A: [Câu ví dụ tự nhiên] [Dịch VN]. Ví dụ KEYWORD B: [Câu ví dụ tự nhiên] [Dịch VN].`\n" +
    "   - CẤM đánh số `1. 2. 3.`, CẤM nhãn kỹ thuật (`Difference:`, `Usage:`, `Why confused:`, `Example:`). Xưng hô TUYỆT ĐỐI chỉ dùng **`thầy`** và **`các bạn`** (CẤM dùng `bạn` lẻ, `em`, `các em`).\n" +
    "6. Cuối cùng ghi đúng 3 dòng:\n" +
    "=== TÓM TẮT CỐT TRUYỆN (OLD_STORY) ===\n- Nhân vật: ...\n- Bối cảnh: ...\n- Cốt truyện: ...\n\n" +
    "=== KHO TRUYỆN CŨ CẤM LẶP (06_X_OLD_STORY) ===\n" + (ctx.oldStoryText || "(Chưa có truyện cũ)") +
    "\n\n=== TỪ VỰNG MỤC TIÊU P2 + P3 ===\n" + ctx.p23Combined;
}

function appendOldStoryToCumulativeSheet_(gradeCode, unitName, summaryText) {
  try {
    if (!summaryText || summaryText.length < 10) return;
    var sheetId = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_SHEET_ID);
    if (!sheetId) return;
    var ss = SpreadsheetApp.openById(sheetId);
    var sh = ss.getSheetByName("2_Cumulative_OLD_STORY");
    if (!sh) return;
    var nowStr = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
    var lastRow = sh.getLastRow(), targetRow = -1;
    if (lastRow >= 2) {
      var vals = sh.getRange(2, 1, lastRow - 1, 2).getValues();
      for (var i = 0; i < vals.length; i++) {
        if (String(vals[i][0]).toUpperCase() === gradeCode && String(vals[i][1]).toUpperCase() === unitName.toUpperCase()) { targetRow = i + 2; break; }
      }
    }
    if (targetRow === -1) sh.appendRow([gradeCode, unitName, summaryText, nowStr]);
    else sh.getRange(targetRow, 1, 1, 4).setValues([[gradeCode, unitName, summaryText, nowStr]]);
  } catch (e) {}
}

function handleLoadStage5JobState_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_";
  var partsText = {};
  var pIds = job.parts2AFileIds || {};
  for (var p = 1; p <= 10; p++) {
    partsText[p] = readDriveTextById_(pIds[p]) || readDriveTextByName_(f.out2A, prefix + "PART_" + p + ".txt") || "";
  }
  var aux = job.auxFileIds || {};
  var xStatus = {
    grammar: stripAuxHeader_(readDriveTextById_(aux.grammarText) || readDriveTextByName_(f.ready0B, prefix + "05_X_GRAMMAR_ONLY_P6.txt")).length > 5,
    phonetics: stripAuxHeader_(readDriveTextById_(aux.phoneticsText) || readDriveTextByName_(f.ready0B, prefix + "07_X_PHONETICS_ONLY_P7.txt")).length > 5,
    oldStory: stripAuxHeader_(readDriveTextById_(aux.oldStoryText) || readDriveTextByName_(f.ready0B, prefix + "06_X_OLD_STORY_ONLY_P8.txt")).length > 5
  };
  var countLockedItems_ = function(raw) {
    var n = 0;
    String(raw || "").split("\n").forEach(function(ln) {
      var t = ln.trim();
      if (!t || /^===|^---|^(?:chủ đề|theme|a\.|b\.|nhóm)/i.test(t) || /^[-•]?\s*(?:phát sinh|đồng nghĩa|trái nghĩa|ví dụ)/i.test(t)) return;
      if (/^\d+[.)]\s*[A-Za-z]/.test(t)) n++;
    });
    return n;
  };
  var lIds = job.lockedFileIds || {};
  var lWfN = countLockedItems_(readDriveTextById_(lIds.wordform) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_WORDFORM.txt"));
  var lVocN = countLockedItems_(readDriveTextById_(lIds.vocab) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_VOCAB.txt"));
  var lPrepN = countLockedItems_(readDriveTextById_(lIds.prep) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_PREP.txt"));
  return {
    status: "success", job: job,
    hasLocked1B: Boolean((job.lockedFileIds && job.lockedFileIds.master) || readDriveTextByName_(f.lock1B, prefix + "00_APPROVED_LOCKED_LISTS.txt")),
    lockedCounts: { wf: lWfN, voc: lVocN, prep: lPrepN, total: lWfN + lVocN + lPrepN },
    xStatus: xStatus, partsText: partsText, wordExports: job.wordExports || null
  };
}

function handleRunStage5SinglePart_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var partNum = Number(payload.partNum || 1);
  if (partNum < 1 || partNum > 10) return { status: "error", message: "Part không hợp lệ: " + partNum };

  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_";
  var lockedIds = job.lockedFileIds || {};
  var aux = job.auxFileIds || {};
  var pIds = job.parts2AFileIds || {};

  var lockedMaster = readDriveTextById_(lockedIds.master) || readDriveTextByName_(f.lock1B, prefix + "00_APPROVED_LOCKED_LISTS.txt") || "";
  if (!lockedMaster && [7, 8, 9].indexOf(partNum) === -1) {
    var fallback1A = readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_WORDFORM.txt") + "\n" +
      readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_PREP.txt") + "\n" +
      readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_VOCAB.txt");
    var fallbackAux = stripAuxHeader_(readDriveTextById_(aux.wordformText) || readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt")) + "\n" +
      stripAuxHeader_(readDriveTextById_(aux.mustText) || readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt"));
    if (fallback1A.trim().length > 80) lockedMaster = fallback1A.trim();
    else if (fallbackAux.trim().length > 20) lockedMaster = fallbackAux.trim();
    else return { status: "error", message: "Chưa có danh sách từ vựng (1A/1B hoặc nguồn Ô 2/Ô 4)! Hãy nạp nguồn hoặc bấm AI Bóc 3 Danh Sách trước." };
  }

  var p1Txt = readDriveTextById_(pIds[1]) || readDriveTextByName_(f.out2A, prefix + "PART_1.txt");
  var p2Txt = readDriveTextById_(pIds[2]) || readDriveTextByName_(f.out2A, prefix + "PART_2.txt");
  var p3Txt = readDriveTextById_(pIds[3]) || readDriveTextByName_(f.out2A, prefix + "PART_3.txt");
  var p4Txt = readDriveTextById_(pIds[4]) || readDriveTextByName_(f.out2A, prefix + "PART_4.txt");
  var p8Txt = readDriveTextById_(pIds[8]) || readDriveTextByName_(f.out2A, prefix + "PART_8.txt") || String(payload.clientPart8Text || "");
  if (partNum === 9 && payload.clientPart8Text && extractPart8Table50Q_(p8Txt).rows.length < 10) p8Txt = String(payload.clientPart8Text);

  if (partNum === 9 && (!p8Txt || p8Txt.length < 100)) {
    return { status: "error", message: "Cần chạy xong PART 8 (50 câu Phát âm) trước khi chạy PART 9 (Self-Check)!" };
  }

  var p123PartsList = [];
  if (p1Txt && p1Txt.trim().length > 40) p123PartsList.push("=== PART 1 — WORD FORM ===\n" + p1Txt);
  if (p2Txt && p2Txt.trim().length > 40) p123PartsList.push("=== PART 2 — PREPOSITIONS & PHRASAL VERBS ===\n" + p2Txt);
  if (p3Txt && p3Txt.trim().length > 40) p123PartsList.push("=== PART 3 — VOCABULARY ===\n" + p3Txt);
  var p123Combined = p123PartsList.length ? p123PartsList.join("\n\n") : lockedMaster;
  var isWfOnlyTree = Boolean(p1Txt && p1Txt.trim().length > 40 && !(p2Txt && p2Txt.trim().length > 40) && !(p3Txt && p3Txt.trim().length > 40));
  var p23Combined = (p2Txt && p3Txt) ? ("=== PART 2 ===\n" + p2Txt + "\n\n=== PART 3 ===\n" + p3Txt) : lockedMaster;

  var meta = STAGE5_PART_META[partNum];
  var ctx = {
    gradeCode: job.gradeCode, unitName: job.unitName, targetCeiling: job.targetCeiling,
    lockedMaster: lockedMaster,
    lockedWf: prepareLockedListForStage5_(readDriveTextById_(lockedIds.wordform) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_WORDFORM.txt") || lockedMaster, payload.vocabScope),
    lockedVoc: prepareLockedListForStage5_(readDriveTextById_(lockedIds.vocab) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_VOCAB.txt") || lockedMaster, payload.vocabScope),
    lockedPrep: prepareLockedListForStage5_(readDriveTextById_(lockedIds.prep) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_PREP.txt") || lockedMaster, payload.vocabScope),
    p123Combined: p123Combined, p23Combined: p23Combined,
    part4Text: p4Txt, part8Text: p8Txt,
    isWfOnlyTree: isWfOnlyTree,
    unitExcerpt: (partNum === 7) ? (readDriveTextById_(job.fullOcrFileId) || "").slice(0, 7000) : "",
    grammarText: (partNum === 7) ? stripAuxHeader_(readDriveTextById_(aux.grammarText) || readDriveTextByName_(f.ready0B, prefix + "05_X_GRAMMAR_ONLY_P6.txt")) : "",
    phoneticsText: (partNum === 8) ? stripAuxHeader_(readDriveTextById_(aux.phoneticsText) || readDriveTextByName_(f.ready0B, prefix + "07_X_PHONETICS_ONLY_P7.txt")) : "",
    oldStoryText: (partNum === 10) ? stripAuxHeader_(readDriveTextById_(aux.oldStoryText) || readDriveTextByName_(f.ready0B, prefix + "06_X_OLD_STORY_ONLY_P8.txt")) : "",
    strictOriginal: payload.strictOriginal !== false
  };

  var apiKeys = payload.apiKeys || [];
  var fastFb = Boolean(payload.forceFastFallback);
  var s5Pref = String(payload.preferredModel || "").trim();
  var stdOpts = { fastFail: true, preferStableFast: (fastFb || partNum <= 5 || partNum === 9), noThink: (partNum <= 5 || partNum === 9), maxTotalMs: 58000, preferredModel: s5Pref, preferGroq: false };
  var imgSubOpts = { fastFail: true, preferStableFast: fastFb, noThink: true, noContinue: true, maxTotalMs: 48000, preferredModel: s5Pref, preferGroq: false };
  var aiRes = null, finalText = "", storySaved = false, tStartAll = Date.now();
  if (partNum === 6) {
    var inv6 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    var r6Wf = callGeminiWithRotation_(apiKeys, "deep", buildPart6SubPrompt_("WF", ctx, inv6), 20480, imgSubOpts);
    var r6Pr = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "deep", buildPart6SubPrompt_("PREP", ctx, inv6), 20480, imgSubOpts);
    var r6Vo = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 2), "deep", buildPart6SubPrompt_("VOCAB", ctx, inv6), 20480, imgSubOpts);
    aiRes = { usedModel: r6Wf.usedModel, usedEndpoint: r6Wf.usedEndpoint, usedKeyIndex: r6Wf.usedKeyIndex, usedKeyMasked: r6Wf.usedKeyMasked, latencyMs: Date.now() - tStartAll };
    finalText = [r6Wf.text.trim(), r6Pr.text.trim(), r6Vo.text.trim()].join("\n\n====================================================================\n\n");
  } else if (partNum === 7) {
    var r7Main = callGeminiWithRotation_(apiKeys, "deep", buildStage5SuperPrompt_(7, ctx), 24576, stdOpts);
    var p7Core = sanitizeStage5TextG2_(7, r7Main.text);
    var r7Img = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "deep", buildPart7ImagePromptSub_(ctx, p7Core), 12288, imgSubOpts);
    aiRes = { usedModel: r7Main.usedModel, usedEndpoint: r7Main.usedEndpoint, usedKeyIndex: r7Main.usedKeyIndex, usedKeyMasked: r7Main.usedKeyMasked, latencyMs: Date.now() - tStartAll };
    finalText = p7Core + "\n\n" + r7Img.text.trim();
  } else if (partNum === 8) {
    var r8Main = callGeminiWithRotation_(apiKeys, "deep", buildStage5SuperPrompt_(8, ctx), 24576, stdOpts);
    var p8Core = sanitizeStage5TextG2_(8, r8Main.text);
    var ex8Check = extractPart8Table50Q_(p8Core);
    if (ex8Check.rows.length > 0 && ex8Check.rows.length < 50) {
      var missStart8 = ex8Check.rows.length + 1;
      var topup8Prompt = "Continue the exact 5-column Phonetics 50Q Markdown table from Q" + missStart8 + " to Q50 (ONLY output `| Q" + missStart8 + " | ... |` up to `| Q50 | ... |`, NO header, NO answers, 100% REAL dictionary English words ONLY, ALL 4 options A/B/C/D MUST be 4 DISTINCT words with exact 3 same + 1 different sound, preserve Casing Lock).\nExisting last rows:\n" + ex8Check.rows.slice(-5).join("\n");
      try {
        var r8Top = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "fast", topup8Prompt, 8192, { fastFail: true, preferStableFast: true, noThink: true, noContinue: true, preferGroq: false });
        var addRows8 = extractPart8Table50Q_(r8Top.text).rows;
        if (addRows8.length) p8Core = p8Core.trim() + "\n" + addRows8.join("\n");
      } catch (eT8) {}
    }
    var ex8Post = extractPart8Table50Q_(p8Core);
    var badRows8 = findBadPart8Rows_(ex8Post.rows);
    if (badRows8.length > 0) {
      var fix8Prompt = "Fix ONLY these defective Phonetics MCQ rows where options were repeated or invalid. Output ONLY the repaired 5-column Markdown rows (`| Qx | optA | optB | optC | optD |`) using 100% REAL English dictionary words (4 DISTINCT words per row, 3 same sound + 1 different sound, exact Casing Lock, ZERO fake words):\n" + badRows8.join("\n");
      try {
        var r8Fix = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 2), "fast", fix8Prompt, 4096, { fastFail: true, preferStableFast: true, noThink: true, noContinue: true, preferGroq: false });
        var fixedMap8 = {};
        extractPart8Table50Q_(r8Fix.text).rows.forEach(function(fr) {
          var mq = fr.match(/^\|\s*Q?(\d{1,2})\s*\|/i);
          if (mq) fixedMap8[parseInt(mq[1], 10)] = fr;
        });
        if (Object.keys(fixedMap8).length) {
          p8Core = p8Core.split("\n").map(function(ln) {
            var mL = ln.trim().match(/^\|\s*\*{0,2}Q?(\d{1,2})\.?\*{0,2}\s*\|/i);
            if (mL && fixedMap8[parseInt(mL[1], 10)]) return fixedMap8[parseInt(mL[1], 10)];
            return ln;
          }).join("\n");
        }
      } catch (eF8) {}
    }
    var mTree8 = p8Core.match(/PHONETICS\/PRONUNCIATION[\s\S]*?(?=\[\[STEP_B_IMAGE_PROMPT\]\]|```|(?:\n)(?:#{1,3}\s*)?IV\.)/i);
    var treeForImg = mTree8 ? mTree8[0].trim() : p8Core.slice(0, 6000);
    var r8Img = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "deep", buildPart8StepBImagePromptSub_(ctx, treeForImg), 12288, imgSubOpts);
    var stepBText = r8Img.text.trim();
    if (p8Core.indexOf("[[STEP_B_IMAGE_PROMPT]]") !== -1) p8Core = p8Core.replace("[[STEP_B_IMAGE_PROMPT]]", "\n" + stepBText + "\n");
    else if (/(?:^|\n)(?:#{1,3}\s*)?IV\.\s*COMPARISON/i.test(p8Core)) p8Core = p8Core.replace(/(?=(?:\n)(?:#{1,3}\s*)?IV\.\s*COMPARISON)/i, "\n\n" + stepBText + "\n");
    else p8Core += "\n\n" + stepBText;
    aiRes = { usedModel: r8Main.usedModel, usedEndpoint: r8Main.usedEndpoint, usedKeyIndex: r8Main.usedKeyIndex, usedKeyMasked: r8Main.usedKeyMasked, latencyMs: Date.now() - tStartAll };
    finalText = p8Core;
  } else if (partNum === 9) {
    var ex8 = extractPart8Table50Q_(p8Txt);
    var srcRows9 = ex8.rows || [];
    if (!srcRows9.length) return { status: "error", message: "Không tìm thấy bảng 50 câu Q1–Q50 trong PART 8!" };
    var p9Map = {};
    var collectValidP9Rows = function(rawTxt) {
      String(rawTxt || "").split("\n").forEach(function(ln) {
        var t = ln.trim();
        if (!t || t.charAt(0) !== "|" || t.charAt(t.length - 1) !== "|") return;
        var cells = t.slice(1, -1).split("|").map(function(c) {
          var s = c.replace(/\*\*/g, "").trim();
          if (/^(.+?)\s+(\/[^\/]{1,12}\/)$/.test(s)) s = s.replace(/^(.+?)\s+(\/[^\/]{1,12}\/)$/, "$1 ($2)");
          return s;
        });
        if (cells.length !== 5) return;
        var mQ = cells[0].match(/^Q?(\d{1,2})$/i);
        if (!mQ) return;
        var qn = parseInt(mQ[1], 10);
        if ([1, 2, 3, 4].every(function(ci) { return /\([^()]{1,18}\)\s*$/.test(cells[ci]); })) {
          p9Map[qn] = "| Q" + qn + " | " + cells[1] + " | " + cells[2] + " | " + cells[3] + " | " + cells[4] + " |";
        }
      });
    };
    var p9Opts = { fastFail: true, noThink: true, preferStableFast: true, noContinue: true, temperature: 0.1, maxTotalMs: 42000, preferGroq: payload.preferGroq !== false };
    ctx.part8Text = ex8.tableText;
    var r9 = callGeminiWithRotation_(apiKeys, "fast", buildStage5SuperPrompt_(9, ctx), 8192, p9Opts);
    collectValidP9Rows(r9.text);
    var missing9 = [];
    srcRows9.forEach(function(sr, idxR) {
      var mR = sr.match(/^\|\s*Q?(\d{1,2})\s*\|/i);
      var qn = mR ? parseInt(mR[1], 10) : (idxR + 1);
      if (!p9Map[qn]) missing9.push(sr);
    });
    if (missing9.length > 0) {
      ctx.part8Text = "| No. | A | B | C | D |\n| --- | --- | --- | --- | --- |\n" + missing9.join("\n");
      try {
        var r9Patch = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "fast", buildStage5SuperPrompt_(9, ctx), 4096, p9Opts);
        collectValidP9Rows(r9Patch.text);
      } catch (eP9) {}
    }
    var finalRows9 = srcRows9.map(function(sr, idxR) {
      var mR = sr.match(/^\|\s*Q?(\d{1,2})\s*\|/i);
      var qn = mR ? parseInt(mR[1], 10) : (idxR + 1);
      return p9Map[qn] || sr;
    });
    finalText = "SELF-CHECK — PHONETICS (" + finalRows9.length + " CÂU)\n| No. | A | B | C | D |\n| --- | --- | --- | --- | --- |\n" + finalRows9.join("\n");
    aiRes = { usedModel: r9.usedModel, usedEndpoint: r9.usedEndpoint, usedKeyIndex: r9.usedKeyIndex, usedKeyMasked: r9.usedKeyMasked, latencyMs: Date.now() - tStartAll };
  } else if (partNum === 10) {
    var r10Main = callGeminiWithRotation_(apiKeys, "deep", buildStage5SuperPrompt_(10, ctx), 24576, stdOpts);
    var p10Raw = sanitizeStage5TextG2_(10, r10Main.text);
    var sumBlock = "";
    var mSum = p10Raw.match(/===\s*TÓM TẮT CỐT TRUYỆN[^\n]*===\s*([\s\S]+)$/i);
    if (mSum && mSum[1]) {
      appendOldStoryToCumulativeSheet_(job.gradeCode, job.unitName, mSum[1].trim().slice(0, 600));
      storySaved = true;
      sumBlock = "\n\n" + mSum[0].trim();
    }
    var part8ABlock = p10Raw.replace(/\n*(?:━+\s*|#{1,3}\s*)?(?:PART\s*(?:8B|10C|8\s*[—–-]\s*COMIC)|12-PANEL\s+COMIC|===\s*TÓM TẮT CỐT TRUYỆN)[\s\S]*$/i, "").trim();
    var part8BBlock = generateLiteralPart8BFrom8A_(part8ABlock);
    var inv10 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    var r10Comic = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "deep", buildPart10ComicSubPrompt_(ctx, part8ABlock, inv10.prepInv + "\n\n" + inv10.vocInv), 20480, imgSubOpts);
    finalText = part8ABlock +
      "\n\n━━━━━━━━ PART 8B — BẢN HỌC SINH TỰ ĐIỀN NGHĨA (LITERAL COPY) ━━━━━━━━\n\n" + part8BBlock +
      "\n\n" + r10Comic.text.trim() + sumBlock;
    aiRes = { usedModel: r10Main.usedModel, usedEndpoint: r10Main.usedEndpoint, usedKeyIndex: r10Main.usedKeyIndex, usedKeyMasked: r10Main.usedKeyMasked, latencyMs: Date.now() - tStartAll };
  } else {
    var rGen = callGeminiWithRotation_(apiKeys, meta.tier, buildStage5SuperPrompt_(partNum, ctx), 24576, stdOpts);
    aiRes = rGen;
    finalText = sanitizeStage5TextG2_(partNum, rGen.text);
    if (partNum === 1) {
      var expectedRoots = (String(ctx.lockedWf || "").match(/(?:^|\n)\s*\d+[.)]\s*[A-Za-z]/g) || []).length;
      var gotRoots = (finalText.match(/(?:^|\n)\|\s*\d+\s*\|/g) || []).length;
      if (expectedRoots >= 8 && gotRoots > 0 && gotRoots < Math.floor(expectedRoots * 0.8)) {
        try {
          var contP1 = "BẢNG PART 1 bên dưới mới dừng ở gốc số " + gotRoots + "/" + expectedRoots + ". Hãy viết TIẾP nối liền từ số " + (gotRoots + 1) + " đến hết số " + expectedRoots + " (CHỈ xuất các dòng Markdown 8 cột `| No. | Từ vựng | Từ loại | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |`, KHÔNG lặp lại tiêu đề bảng, KHÔNG lặp các gốc 1.." + gotRoots + ", KHÔNG in đậm `**` trong ô).\n\n=== NGUỒN WORD FORM ĐẦY ĐỦ ===\n" + ctx.lockedWf;
          var rP1More = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "fast", contP1, 16384, { fastFail: true, preferStableFast: true, noThink: true, preferGroq: false });
          var moreRows = sanitizeStage5TextG2_(1, rP1More.text).split("\n").filter(function(l) {
            return isMarkdownTableRow_(l) && !/^\|\s*(?:No\.?|:?-{2,}:?)\s*\|/i.test(l.trim());
          });
          if (moreRows.length) finalText = finalText.trim() + "\n" + moreRows.join("\n");
        } catch (eC1) {}
      }
    }
  }

  var clientReqTs = Number(payload.clientReqTs || Date.now());
  var lock = LockService.getScriptLock();
  lock.waitLock(28000);
  try {
    var freshIdx = getJobsIndex_(true);
    var freshJob = freshIdx[jobKey] || job;
    if (!freshJob.parts2AFileIds) freshJob.parts2AFileIds = {};
    if (!freshJob.completedParts2A) freshJob.completedParts2A = {};
    var prevPartMeta = freshJob.completedParts2A[partNum] || {};
    if (prevPartMeta.reqTs && clientReqTs < prevPartMeta.reqTs) {
      return { status: "success", jobKey: jobKey, partNum: partNum, ignoredStaleOverwrite: true, content: readDriveTextById_(freshJob.parts2AFileIds[partNum]) || finalText, usedModel: prevPartMeta.model || aiRes.usedModel };
    }
    var saved = upsertTextFile_(f.out2A, prefix + "PART_" + partNum + ".txt", finalText);
    freshJob.parts2AFileIds[partNum] = saved.id;
    freshJob.completedParts2A[partNum] = { done: true, model: aiRes.usedModel, chars: finalText.length, ts: Date.now(), reqTs: clientReqTs };
    var doneCount = 0;
    for (var k = 1; k <= 10; k++) { if (freshJob.completedParts2A[k] && freshJob.completedParts2A[k].done) doneCount++; }
    freshJob.phaseStatus = (doneCount >= 10) ? "PHASE_2_READY_EXPORT" : "PHASE_2_RUNNING_8_PARTS";
    freshJob.checkpointDetail = "⚡ Pha 2: Đã xong " + doneCount + "/10 Parts (mới nhất: P" + partNum + " • " + aiRes.usedModel + ")";
    freshJob.updatedAt = Date.now();
    freshIdx[jobKey] = freshJob;
    saveJobsIndex_(freshIdx);
    syncJobToMonitorSheet_(freshJob);
  } finally {
    lock.releaseLock();
  }

  return { status: "success", jobKey: jobKey, partNum: partNum, content: finalText, usedModel: aiRes.usedModel, usedEndpoint: aiRes.usedEndpoint, usedKeyIndex: aiRes.usedKeyIndex, usedKeyMasked: aiRes.usedKeyMasked, latencyMs: aiRes.latencyMs, storySavedToSheets: storySaved };
}

function handleSaveStage5ManualPart_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var partNum = Number(payload.partNum || 1);
  var content = String(payload.content || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };
  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var saved = upsertTextFile_(f.out2A, "[" + jobKey + "]_PART_" + partNum + ".txt", content);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var freshIdx = getJobsIndex_(true);
    var fj = freshIdx[jobKey] || job;
    if (!fj.parts2AFileIds) fj.parts2AFileIds = {};
    if (!fj.completedParts2A) fj.completedParts2A = {};
    fj.parts2AFileIds[partNum] = saved.id;
    fj.completedParts2A[partNum] = { done: content.length > 20, model: "Manual Edit", chars: content.length, ts: Date.now() };
    fj.updatedAt = Date.now();
    freshIdx[jobKey] = fj;
    saveJobsIndex_(freshIdx);
  } finally { lock.releaseLock(); }
  return { status: "success", jobKey: jobKey, partNum: partNum };
}

function handleRerunStage5ImagePromptOnly_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var partNum = Number(payload.partNum || 0);
  var subTarget = String(payload.subTarget || "").toUpperCase().trim();
  if ([6, 7, 8, 10].indexOf(partNum) === -1) return { status: "error", message: "Chỉ hỗ trợ chạy lại riêng Image Prompt cho Part 6, 7, 8, 10!" };
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };
  var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_";
  var lockedIds = job.lockedFileIds || {};
  var pIds = job.parts2AFileIds || {};
  var curText = readDriveTextById_(pIds[partNum]) || readDriveTextByName_(f.out2A, prefix + "PART_" + partNum + ".txt") || "";
  if (partNum !== 6 && curText.trim().length < 100) return { status: "error", message: "Cần chạy xong Part " + partNum + " ít nhất 1 lần trước khi chạy lại riêng Image Prompt!" };
  var p1Txt = readDriveTextById_(pIds[1]) || readDriveTextByName_(f.out2A, prefix + "PART_1.txt");
  var p2Txt = readDriveTextById_(pIds[2]) || readDriveTextByName_(f.out2A, prefix + "PART_2.txt");
  var p3Txt = readDriveTextById_(pIds[3]) || readDriveTextByName_(f.out2A, prefix + "PART_3.txt");
  var ctx = {
    gradeCode: job.gradeCode, unitName: job.unitName, targetCeiling: job.targetCeiling,
    lockedWf: readDriveTextById_(lockedIds.wordform) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_WORDFORM.txt"),
    lockedPrep: readDriveTextById_(lockedIds.prep) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_PREP.txt"),
    lockedVoc: readDriveTextById_(lockedIds.vocab) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_VOCAB.txt")
  };
  var apiKeys = payload.apiKeys || [];
  var fastFb = Boolean(payload.forceFastFallback);
  var imgCallOpts = { fastFail: true, preferStableFast: fastFb, noThink: fastFb, noContinue: true, maxTotalMs: 42000, preferredModel: String(payload.preferredModel || "").trim() };
  var t0 = Date.now(), aiRes = null, promptOnly = "", targetSub = "";
  if (partNum === 6) {
    var inv6 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    targetSub = (subTarget === "WF" || subTarget === "PREP" || subTarget === "VOCAB") ? subTarget : "WF";
    aiRes = callGeminiWithRotation_(apiKeys, "deep", buildPart6SubPrompt_(targetSub, ctx, inv6), 16384, imgCallOpts);
    promptOnly = aiRes.text.trim();
  } else if (partNum === 7) {
    var core7Pre = curText.replace(/\n*(?:#{1,4}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE[\s\S]*$/i, "").trim();
    aiRes = callGeminiWithRotation_(apiKeys, "deep", buildPart7ImagePromptSub_(ctx, core7Pre), 12288, imgCallOpts);
    promptOnly = aiRes.text.trim();
  } else if (partNum === 8) {
    var mTree8 = curText.match(/PHONETICS\/PRONUNCIATION[\s\S]*?(?=(?:\n)(?:#{1,4}\s*)?Step\s*B|(?:\n)```|(?:\n)(?:#{1,3}\s*)?IV\.)/i);
    var treeForImg = mTree8 ? mTree8[0].trim() : curText.slice(0, 6000);
    aiRes = callGeminiWithRotation_(apiKeys, "deep", buildPart8StepBImagePromptSub_(ctx, treeForImg), 12288, imgCallOpts);
    promptOnly = aiRes.text.trim();
  } else if (partNum === 10) {
    var head8ABPre = curText.replace(/\n*(?:#{1,4}\s*|━+\s*)?(?:PART\s*(?:10C|8\s*[—–-]\s*COMIC)|12-PANEL\s+COMIC|===\s*TÓM TẮT CỐT TRUYỆN)[\s\S]*$/i, "").trim();
    var story8AOnly = head8ABPre.replace(/\n*(?:━+\s*|#{1,3}\s*)?PART\s*8B[\s\S]*$/i, "").trim();
    var inv10 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    aiRes = callGeminiWithRotation_(apiKeys, "deep", buildPart10ComicSubPrompt_(ctx, story8AOnly, inv10.prepInv + "\n\n" + inv10.vocInv), 16384, imgCallOpts);
    promptOnly = aiRes.text.trim();
  }
  var updatedText = "";
  var lock = LockService.getScriptLock();
  lock.waitLock(28000);
  try {
    var latestTxt = readDriveTextByName_(f.out2A, prefix + "PART_" + partNum + ".txt") || curText;
    if (partNum === 6) {
      var segs = latestTxt ? latestTxt.split(/\n*={10,}\n*/) : ["", "", ""];
      while (segs.length < 3) segs.push("");
      var slotIdx = (targetSub === "WF") ? 0 : (targetSub === "PREP" ? 1 : 2);
      segs[slotIdx] = promptOnly;
      updatedText = segs.map(function(s) { return s.trim(); }).filter(Boolean).join("\n\n====================================================================\n\n");
    } else if (partNum === 7) {
      var core7 = latestTxt.replace(/\n*(?:#{1,4}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE[\s\S]*$/i, "").trim();
      updatedText = core7 + "\n\n" + promptOnly;
    } else if (partNum === 8) {
      if (/(?:^|\n)(?:#{1,4}\s*)?Step\s*B[^\n]*(?:Image|Prompt)/i.test(latestTxt)) {
        updatedText = latestTxt.replace(/(?:^|\n)(?:#{1,4}\s*)?Step\s*B[^\n]*(?:Image|Prompt)[^\n]*[\s\S]*?(?=(?:\n)(?:#{1,4}\s*)?(?:IV\.\s*COMPARISON|V\.\s*50Q)|$)/i, "\n\n" + promptOnly + "\n");
      } else if (/(?:^|\n)(?:#{1,4}\s*)?IV\.\s*COMPARISON/i.test(latestTxt)) {
        updatedText = latestTxt.replace(/(?=(?:\n)(?:#{1,4}\s*)?IV\.\s*COMPARISON)/i, "\n\n" + promptOnly + "\n");
      } else {
        updatedText = latestTxt + "\n\n" + promptOnly;
      }
    } else if (partNum === 10) {
      var mSum10 = latestTxt.match(/===\s*TÓM TẮT CỐT TRUYỆN[^\n]*===\s*[\s\S]+$/i);
      var sumTail = mSum10 ? ("\n\n" + mSum10[0].trim()) : "";
      var head8AB = latestTxt.replace(/\n*(?:#{1,4}\s*|━+\s*)?(?:PART\s*(?:10C|8\s*[—–-]\s*COMIC)|12-PANEL\s+COMIC|===\s*TÓM TẮT CỐT TRUYỆN)[\s\S]*$/i, "").trim();
      updatedText = head8AB + "\n\n" + promptOnly + sumTail;
    }
    var saved = upsertTextFile_(f.out2A, prefix + "PART_" + partNum + ".txt", updatedText);
    var freshIdx = getJobsIndex_(true);
    var fj = freshIdx[jobKey] || job;
    if (!fj.parts2AFileIds) fj.parts2AFileIds = {};
    if (!fj.completedParts2A) fj.completedParts2A = {};
    fj.parts2AFileIds[partNum] = saved.id;
    fj.completedParts2A[partNum] = { done: true, model: aiRes.usedModel, chars: updatedText.length, ts: Date.now() };
    fj.updatedAt = Date.now();
    freshIdx[jobKey] = fj;
    saveJobsIndex_(freshIdx);
  } finally { lock.releaseLock(); }
  return { status: "success", jobKey: jobKey, partNum: partNum, subTarget: targetSub || subTarget, content: updatedText, promptOnly: promptOnly, usedModel: aiRes.usedModel, usedEndpoint: aiRes.usedEndpoint || "", usedKeyIndex: aiRes.usedKeyIndex, latencyMs: Date.now() - t0 };
}

// ================= XUẤT WORD FULL 10 PARTS (V2.8 — SMART TABLE + PURE TREE + STORY JUSTIFY + 6 IMAGE PROMPTS) =================
function isAsciiTreeLine_(rawL) {
  var s = String(rawL || "");
  var t = s.trim();
  if (!t) return false;
  if (/[├└│]/.test(s)) return true;
  if (t.charAt(t.length - 1) === "|") return false;
  if (/^(?:\|\s*)*\|--/.test(t)) return true;
  if (/^(?:\|\s+)+--/.test(t)) return true;
  if (/^--\s+\S/.test(t)) return true;
  if (/^\+--|\s\+--|\\--/.test(s)) return true;
  return false;
}
function isMarkdownTableRow_(rawL) {
  if (isAsciiTreeLine_(rawL)) return false;
  var t = String(rawL || "").trim();
  return t.length >= 3 && t.charAt(0) === "|" && t.charAt(t.length - 1) === "|" && (t.match(/\|/g) || []).length >= 3;
}
function normalizeDecodingBulletLine_(rawLine) {
  var t = String(rawLine || "").trim();
  if (!/^(?:[-•*])\s+/.test(t)) return "";
  var body = t.replace(/^(?:[-•*])\s+/, "").trim();
  var arrowIdx = body.indexOf("=>");
  if (arrowIdx > 1 && arrowIdx < 120) {
    var left = body.slice(0, arrowIdx).replace(/\*\*/g, "").trim().toUpperCase();
    var right = body.slice(arrowIdx + 2).trim();
    return "• **" + left + "** => " + right;
  }
  var colonIdx = body.indexOf(":");
  if (colonIdx > 3 && colonIdx < 110 && /\bvs\.?\b|\b&\b|\b\/\b/i.test(body.slice(0, colonIdx))) {
    var leftC = body.slice(0, colonIdx).replace(/\*\*/g, "").trim().toUpperCase();
    var rightC = body.slice(colonIdx + 1).trim();
    return "• **" + leftC + "** => " + rightC;
  }
  return "";
}
function appendStyledParaDoc_(body, rawLine, fontSize, boldAll, colorHex, spaceBefore, fontFamily, opts) {
  opts = opts || {};
  var clean = String(rawLine || "").replace(/<br\s*\/?>/gi, "\n");
  var boldRanges = [], underRanges = [], plain = "", re = /\*\*(.+?)\*\*|<u>([\s\S]+?)<\/u>/gi, lastIdx = 0, m;
  while ((m = re.exec(clean)) !== null) {
    plain += clean.slice(lastIdx, m.index);
    var s = plain.length;
    if (m[1] !== undefined) {
      plain += m[1];
      if (plain.length - 1 >= s) boldRanges.push([s, plain.length - 1]);
    } else if (m[2] !== undefined) {
      plain += m[2];
      if (plain.length - 1 >= s) underRanges.push([s, plain.length - 1]);
    }
    lastIdx = re.lastIndex;
  }
  plain += clean.slice(lastIdx);
  var p = body.appendParagraph(plain);
  p.setSpacingBefore(spaceBefore || 0).setSpacingAfter(opts.spaceAfter || 0).setLineSpacing(opts.lineSpacing || 1.0);
  if (opts.align) p.setAlignment(opts.align);
  if (typeof opts.indentStart === "number") p.setIndentStart(opts.indentStart);
  if (typeof opts.indentFirstLine === "number") p.setIndentFirstLine(opts.indentFirstLine);
  if (plain.length > 0) {
    var t = p.editAsText();
    t.setFontFamily(fontFamily || "Arial").setFontSize(fontSize || 11);
    if (colorHex) t.setForegroundColor(colorHex);
    t.setItalic(Boolean(opts.italic));
    if (boldAll) t.setBold(true);
    else {
      t.setBold(false);
      boldRanges.forEach(function(r) { try { if (r[1] < plain.length) t.setBold(r[0], r[1], true); } catch (ig) {} });
    }
    underRanges.forEach(function(r) { try { if (r[1] < plain.length) t.setUnderline(r[0], r[1], true); } catch (ig) {} });
  }
  return p;
}
function appendMarkdownTableToDoc_(body, tableLines, partNum) {
  var rows = [];
  tableLines.forEach(function(line) {
    var cells = line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
    if (!cells.every(function(c) { return /^:?-{2,}:?$/.test(c) || c === ""; }) && cells.length > 0) rows.push(cells);
  });
  if (!rows.length) return;
  var colCount = rows[0].length;
  var normalized = rows.map(function(r) {
    if (r.length === colCount) return r;
    if (r.length < colCount) { while (r.length < colCount) r.push(""); return r; }
    var head = r.slice(0, colCount - 1); head.push(r.slice(colCount - 1).join(" | ")); return head;
  });
  var hdrSig = normalized[0].map(function(x) { return x.replace(/\*\*/g, "").toLowerCase().trim(); }).join("|");
  var isMcq50Table = (colCount === 5 && /^no\.?\|a\|b\|c\|d$/.test(hdrSig)) || (partNum === 9);
  var isTheoryTable = (partNum === 7 || partNum === 8) && !isMcq50Table;
  var tbl = body.appendTable(normalized);
  tbl.setBorderColor("#cbd5e1").setBorderWidth(0.5);
  if (isMcq50Table) {
    try {
      tbl.setColumnWidth(0, 42);
      tbl.setColumnWidth(1, 119);
      tbl.setColumnWidth(2, 119);
      tbl.setColumnWidth(3, 119);
      tbl.setColumnWidth(4, 119);
    } catch (eW) {}
  }
  for (var rIdx = 0; rIdx < tbl.getNumRows(); rIdx++) {
    var row = tbl.getRow(rIdx), isHeader = (rIdx === 0);
    var isThemeRow = !isHeader && /chủ đề\s*\d*/i.test(normalized[rIdx][0] || "") && normalized[rIdx].slice(1).every(function(c) { return !c; });
    for (var cIdx = 0; cIdx < row.getNumCells(); cIdx++) {
      var cell = row.getCell(cIdx), raw = normalized[rIdx][cIdx] || "";
      var plain = raw.replace(/\*\*(.+?)\*\*/g, "$1").replace(/<br\s*\/?>/gi, "\n");
      cell.setText(plain).setPaddingTop(3).setPaddingBottom(3).setPaddingLeft(4).setPaddingRight(4);
      if (isHeader) cell.setBackgroundColor("#f1f5f9");
      else if (isThemeRow) cell.setBackgroundColor("#eff6ff");
      for (var chIdx = 0; chIdx < cell.getNumChildren(); chIdx++) {
        var ch = cell.getChild(chIdx);
        if (ch.getType() === DocumentApp.ElementType.PARAGRAPH) {
          var p = ch.asParagraph();
          p.setSpacingBefore(0).setSpacingAfter(0).setLineSpacing(1.0);
          if (p.getText().length > 0) {
            var tx = p.editAsText();
            var isIpa = /^\/[^\/]+\/$/.test(plain.trim());
            tx.setFontFamily(isIpa ? "Consolas" : "Arial").setFontSize(isIpa ? 9.5 : 10);
            if (isMcq50Table) tx.setBold(isHeader);
            else if (isTheoryTable) tx.setBold(isHeader);
            else tx.setBold(isHeader || isThemeRow || (cIdx === 0) || (cIdx === 1 && !isHeader));
          }
        }
      }
    }
  }
}
function filterPartContentForStudentDoc_(pNum, content) {
  var txt = String(content || "").trim();
  if (pNum === 7) {
    txt = txt.replace(/===\s*ĐÁP ÁN[^=]*===[\s\S]*?(?:===\s*HẾT ĐÁP ÁN\s*===|(?=(?:\n|^)(?:#{1,3}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE)|$)/gi, "");
    txt = txt.replace(/(?:\n|^)(?:#{1,3}\s*)?(?:TEACHER\s+SECTION|ĐÁP ÁN\s*&\s*GIẢI THÍCH)[\s\S]*?(?=(?:\n|^)(?:#{1,3}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE|$)/gi, "");
    txt = txt.replace(/(?:\n|^)(?:#{1,3}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE[\s\S]*$/gi, "");
  } else if (pNum === 8) {
    txt = txt.replace(/(?:\n|^)(?:#{1,4}\s*)?Step\s*B[^\n]*(?:Image|Prompt)[^\n]*[\s\S]*?(?=(?:\n|^)(?:#{1,4}\s*)?(?:IV\.\s*COMPARISON|V\.\s*50Q)|$)/gi, "");
  } else if (pNum === 10) {
    txt = txt.replace(/===\s*TÓM TẮT CỐT TRUYỆN[\s\S]*$/gi, "");
    txt = txt.replace(/(?:\n|^)(?:#{1,3}\s*|━+\s*)?(?:PART\s*(?:10C|8\s*[—–-]\s*COMIC)|12-PANEL\s+COMIC)[\s\S]*$/gi, "");
    var m8B = txt.match(/(?:━+\s*)?PART\s*8B[^\n]*\n([\s\S]+)$/i);
    if (m8B && m8B[1] && m8B[1].trim().length > 100) txt = m8B[1].trim();
    else txt = generateLiteralPart8BFrom8A_(txt);
  }
  return txt.trim();
}
function renderMarkdownIntoGoogleDoc_(doc, job, partsMap, isStudentVersion, studentHeaderTitle) {
  var body = doc.getBody();
  body.clear();
  body.setMarginTop(36).setMarginBottom(36).setMarginLeft(38).setMarginRight(38);
  var tsLabel = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm");
  var customHeader = String(studentHeaderTitle || "").trim();
  try {
    var hdr = doc.getHeader() || doc.addHeader(); hdr.clear();
    var hdrText = isStudentVersion
      ? (customHeader ? (customHeader + " • " + job.unitName) : (job.gradeCode + " — " + job.unitName))
      : ("GIÁO ÁN MASTER • " + job.gradeCode + " — " + job.unitName + " (FULL 10 PARTS • " + tsLabel + ")");
    var hp = hdr.appendParagraph(hdrText);
    hp.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);
    hp.editAsText().setFontFamily("Arial").setFontSize(9).setForegroundColor("#475569");
  } catch (eHdr) {}
  try {
    var ftr = doc.getFooter() || doc.addFooter(); ftr.clear();
    var ftrText = isStudentVersion
      ? "[[ELT_PAGE_NUM_CENTER]]"
      : ("Bản Giáo Viên • " + job.gradeCode + " — " + job.unitName + " (" + job.targetCeiling + ")");
    var fp = ftr.appendParagraph(ftrText);
    fp.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    fp.editAsText().setFontFamily("Arial").setFontSize(9).setForegroundColor("#475569");
  } catch (eFtr) {}
  appendStyledParaDoc_(body,
    job.gradeCode + " — " + job.unitName + " | " + (isStudentVersion ? "BẢN HỌC SINH (STUDENT WORKSHEET)" : "GIÁO ÁN FULL 10 PARTS (TEACHER MASTER)"),
    14, true, "#0f172a", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 2 });
  appendStyledParaDoc_(body, "Mức độ: " + job.targetCeiling, 10, false, "#475569", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 6 });
  var renderedPartsCount = 0;
  for (var pNum = 1; pNum <= 10; pNum++) {
    var content = String(partsMap[pNum] || "").trim();
    if (!content) continue;
    if (isStudentVersion && (pNum === 4 || pNum === 6 || pNum === 9)) continue;
    if (isStudentVersion) content = filterPartContentForStudentDoc_(pNum, content);
    if (!content) continue;
    if (renderedPartsCount > 0 && [4, 5, 6, 7, 8, 9, 10].indexOf(pNum) !== -1) body.appendPageBreak();
    renderedPartsCount++;
    appendStyledParaDoc_(body, STAGE5_PART_META[pNum].title, 12, true, "#1e3a8a", 6, "Arial", { spaceAfter: 4 });
    var lines = content.split("\n"), i = 0, inCodeBlock = false, expectStoryVnTitle = false;
    while (i < lines.length) {
      var rawL = lines[i], trimmed = rawL.trim();
      if (/^```/.test(trimmed)) { inCodeBlock = !inCodeBlock; i++; continue; }
      if (!trimmed || /^---+$/.test(trimmed)) { i++; continue; }
      if (!inCodeBlock && isMarkdownTableRow_(rawL)) {
        var tblLines = [];
        while (i < lines.length && isMarkdownTableRow_(lines[i])) { tblLines.push(lines[i].trim()); i++; }
        appendMarkdownTableToDoc_(body, tblLines, pNum);
        continue;
      }
      if (inCodeBlock || isAsciiTreeLine_(rawL)) {
        if (pNum === 4 || pNum === 5) {
          if (/^(?:I|II|III)\.\s*(?:WORD FORM|PREPOSITIONS|PREP|VOCABULARY)/i.test(trimmed)) {
            appendStyledParaDoc_(body, trimmed.replace(/\*\*/g, "").toUpperCase(), 14, true, "#0f172a", 8, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 5 });
          } else {
            var isTopBranch = /^[├└]──\s+/.test(rawL);
            var formattedTreeLine = isTopBranch && rawL.indexOf("**") === -1
              ? rawL.replace(/^([├└]──\s+)(.+)$/, "$1**$2**")
              : rawL;
            appendStyledParaDoc_(body, formattedTreeLine, 10.5, false, "#0f172a", isTopBranch ? 2 : 0, "Arial", { spaceAfter: 0.5, lineSpacing: 1.05 });
          }
        } else {
          appendStyledParaDoc_(body, rawL, 8.5, false, "#0f172a", 0, "Consolas", { spaceAfter: 0, lineSpacing: 1.0 });
        }
        i++; continue;
      }
      if (pNum === 10) {
        if (/^(?:[-•*#━=\s]*)?GÓC GIẢI MÃ(?:\s+CẤU TRÚC DỄ NHẦM LẪN)?(?:\s*[:—–-]*\s*)?$/i.test(trimmed)) { i++; continue; }
        if (/^(?:[#━=\s]*)?(?:PART\s*(?:8B|10C)|12-PANEL\s+COMIC)/i.test(trimmed)) {
          body.appendPageBreak();
          if (/10C|12-PANEL/i.test(trimmed)) inCodeBlock = false;
          appendStyledParaDoc_(body, trimmed.replace(/^[#━=\s]+|[#━=\s]+$/g, ""), 12, true, "#1e3a8a", 4, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 6, italic: false });
          i++; continue;
        }
        if (/^(?:[#*\s]*)(?:AN\s+)?INTERESTING\s+STORY\s*[-—–:]/i.test(trimmed)) {
          var cleanEnTitle = trimmed.replace(/^[#*\s]+|[#*\s]+$/g, "");
          if (!/^AN\s+/i.test(cleanEnTitle)) cleanEnTitle = "AN " + cleanEnTitle;
          appendStyledParaDoc_(body, cleanEnTitle.toUpperCase(), 13.5, true, "#0f172a", 6, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 2, italic: false });
          expectStoryVnTitle = true;
          i++; continue;
        }
        if (expectStoryVnTitle) {
          expectStoryVnTitle = false;
          if (trimmed.length < 110 && !/^(?:[-•*])/.test(trimmed)) {
            appendStyledParaDoc_(body, trimmed.replace(/^[#*\s]+|[#*\s]+$/g, ""), 11.5, true, "#1e3a8a", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, italic: true, spaceAfter: 8 });
            i++; continue;
          }
        }
        var decLine = normalizeDecodingBulletLine_(trimmed);
        if (decLine) {
          appendStyledParaDoc_(body, decLine, 10.5, false, "#0f172a", 3, "Arial", {
            align: DocumentApp.HorizontalAlignment.JUSTIFY, indentStart: 24, indentFirstLine: 14, spaceAfter: 4, lineSpacing: 1.08, italic: true
          });
          i++; continue;
        }
        appendStyledParaDoc_(body, trimmed.replace(/^#{1,3}\s+/, ""), 11, false, "#0f172a", 0, "Arial", {
          align: DocumentApp.HorizontalAlignment.JUSTIFY, spaceAfter: 5, lineSpacing: 1.08, italic: false
        });
        i++; continue;
      }
      if (/^#{1,3}\s+/.test(trimmed)) {
        appendStyledParaDoc_(body, trimmed.replace(/^#{1,3}\s+/, ""), 11.5, true, "#0f172a", 5, "Arial", { spaceAfter: 2 });
      } else {
        appendStyledParaDoc_(body, trimmed, 11, false, "#0f172a", 0, "Arial", { spaceAfter: 2, lineSpacing: 1.04 });
      }
      i++;
    }
  }
  doc.saveAndClose();
}
function extractAllSixImagePrompts_(partsMap, job) {
  var blocks = [];
  var count = 0;
  var p6 = String(partsMap[6] || "").trim();
  if (p6.length > 60) {
    blocks.push("====================================================================\n[1–3] PART 6 — 3 IMAGE PROMPTS MINDMAP (WF | PREP | VOCAB)\n====================================================================\n" + p6);
    count += Math.min(3, (p6.match(/IMAGE\s+PROMPT\s*[123]/gi) || []).length || 3);
  }
  var p7 = String(partsMap[7] || "");
  var m7 = p7.match(/(?:^|\n)(?:#{1,4}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE[\s\S]*$/i);
  if (m7 && m7[0].trim().length > 60) {
    blocks.push("====================================================================\n[4] PART 7 — GRAMMAR MASTER MINDMAP IMAGE PROMPT\n====================================================================\n" + m7[0].trim());
    count++;
  }
  var p8 = String(partsMap[8] || "");
  var m8 = p8.match(/(?:^|\n)(?:#{1,4}\s*)?Step\s*B[^\n]*(?:Image|Prompt)[^\n]*[\s\S]*?(?=(?:\n)(?:#{1,4}\s*)?(?:IV\.\s*COMPARISON|V\.\s*50Q)|$)/i);
  if (m8 && m8[0].trim().length > 60) {
    blocks.push("====================================================================\n[5] PART 8 — PHONETICS 2-GROUP COMIC-PANEL IMAGE PROMPT\n====================================================================\n" + m8[0].trim());
    count++;
  }
  var p10 = String(partsMap[10] || "");
  var m10 = p10.match(/(?:^|\n)(?:#{1,4}\s*|━+\s*)?(?:PART\s*(?:10C|8\s*[—–-]\s*COMIC)|12-PANEL\s+COMIC)[\s\S]*?(?=(?:\n)===\s*TÓM TẮT|$)/i);
  if (m10 && m10[0].trim().length > 60) {
    blocks.push("====================================================================\n[6] PART 10C — 12-PANEL COMIC IMAGE PROMPT\n====================================================================\n" + m10[0].trim());
    count++;
  }
  var header = "TRỌN BỘ IMAGE PROMPTS — " + job.jobKey + " (" + job.targetCeiling + ")\nTổng hợp tự động sẵn sàng copy vẽ ảnh A4 Landscape Manga đen-trắng.\n\n";
  return { text: blocks.length ? (header + blocks.join("\n\n\n")) : "", count: Math.min(6, count) };
}
function buildExportQaSummary_(partsMap, imgPromptCount) {
  var p7Q = (String(partsMap[7] || "").match(/(?:^|\n)\s*(?:Q?\d{1,2}[.)])\s+[^\n]{8,}/g) || []).length;
  var p8Rows = extractPart8Table50Q_(partsMap[8] || "").rows.length;
  var p9Rows = (String(partsMap[9] || "").match(/(?:^|\n)\|\s*Q?\d{1,2}\s*\|[^|\n]+\|[^|\n]+\|[^|\n]+\|[^|\n]+\|/g) || []).length;
  var p10Dec = (String(partsMap[10] || "").match(/(?:^|\n)\s*[-•*]\s+[^\n]{3,85}(?:=>|\bvs\.?\b)/gi) || []).length;
  return {
    p7Q: Math.min(50, p7Q),
    p8Q: p8Rows,
    p9Q: p9Rows,
    p10Decode: Math.round(p10Dec / (/\bPART\s*8B\b/i.test(String(partsMap[10] || "")) ? 2 : 1)),
    imgPrompts: imgPromptCount
  };
}
function injectCenteredPageNumberIntoDocxBlob_(docxBlob, docxFileName) {
  try {
    var zipEntries = Utilities.unzip(docxBlob);
    var changed = false;
    var pageFieldXml =
      '</w:t></w:r>' +
      '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r>' +
      '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>' +
      '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r>' +
      '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr><w:t>1</w:t></w:r>' +
      '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r>' +
      '<w:r><w:t>';
    var rebuilt = zipEntries.map(function(entry) {
      var nm = entry.getName();
      if (/^word\/footer\d*\.xml$/i.test(nm)) {
        var xml = entry.getDataAsString("UTF-8");
        if (xml.indexOf("[[ELT_PAGE_NUM_CENTER]]") !== -1) {
          xml = xml.replace(/\[\[ELT_PAGE_NUM_CENTER\]\]/g, pageFieldXml);
          changed = true;
          return Utilities.newBlob(xml, "application/xml", nm);
        }
      }
      return entry;
    });
    if (changed) {
      var outZip = Utilities.zip(rebuilt, docxFileName);
      outZip.setContentType("application/vnd.openxmlformats-officedocument.wordprocessingml.document");
      return outZip;
    }
  } catch (eOoxml) {}
  return docxBlob.setName(docxFileName);
}

function exportDocToDocxFile_(docId, folder2B, docxFileName, injectCenteredPageNum) {
  var fallbackUrl = "https://docs.google.com/document/d/" + docId + "/export?format=docx";
  try {
    var resp = UrlFetchApp.fetch("https://docs.google.com/feeds/download/documents/export/Export?id=" + docId + "&exportFormat=docx", {
      headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() },
      muteHttpExceptions: true
    });
    if (resp.getResponseCode() === 200) {
      var oldIt = folder2B.getFilesByName(docxFileName);
      while (oldIt.hasNext()) { try { oldIt.next().setTrashed(true); } catch (eD) {} }
      var rawBlob = resp.getBlob();
      var finalBlob = injectCenteredPageNum ? injectCenteredPageNumberIntoDocxBlob_(rawBlob, docxFileName) : rawBlob.setName(docxFileName);
      var saved = folder2B.createFile(finalBlob);
      return { fileId: saved.getId(), viewUrl: saved.getUrl(), downloadUrl: "https://drive.google.com/uc?export=download&id=" + saved.getId() };
    }
  } catch (e) {}
  return { fileId: "", viewUrl: fallbackUrl, downloadUrl: fallbackUrl };
}
function handleExportStage5WordDocx_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var cache = CacheService.getScriptCache();
  var busyKey = "ELT_V2_EXPORT_BUSY_" + jobKey;
  var gateLock = LockService.getScriptLock();
  gateLock.waitLock(8000);
  try {
    if (cache.get(busyKey)) return { status: "busy", message: "⏳ [" + jobKey + "] đang xuất Word trên máy chủ, hệ thống sẽ tự tải link ngay khi xong..." };
    cache.put(busyKey, "1", 55);
  } finally { gateLock.releaseLock(); }
  try {
    var idx = getJobsIndex_(false);
    var job = idx[jobKey];
    if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };
    var f = getUnitFolders_((typeof payload !== "undefined" && payload && payload.driveFolderUrl) ? payload.driveFolderUrl : "", job.gradeCode, job.unitName);
    var prefix = "[" + jobKey + "]_", partsMap = {}, readyCount = 0, pIds = job.parts2AFileIds || {};
    for (var p = 1; p <= 10; p++) {
      var txt = readDriveTextById_(pIds[p]) || readDriveTextByName_(f.out2A, prefix + "PART_" + p + ".txt") || "";
      partsMap[p] = txt;
      if (txt.trim().length > 20) readyCount++;
    }
    if (!readyCount) return { status: "error", message: "Chưa có Part nào trong Ngăn 2A để xuất Word!" };
    var teacherDocName = prefix + "FINAL_FULL_10_PARTS";
    var oldDocIt = f.word2B.getFilesByName(teacherDocName);
    var teacherDoc = null;
    if (oldDocIt.hasNext()) {
      teacherDoc = DocumentApp.openById(oldDocIt.next().getId());
      while (oldDocIt.hasNext()) { try { oldDocIt.next().setTrashed(true); } catch (eDup) {} }
    } else {
      teacherDoc = DocumentApp.create(teacherDocName);
    }
    var teacherDocId = teacherDoc.getId();
    try { DriveApp.getFileById(teacherDocId).moveTo(f.word2B); } catch (eMv) {}
    var studentHeaderTitle = String(payload.studentHeaderTitle || "").trim();
    renderMarkdownIntoGoogleDoc_(teacherDoc, job, partsMap, false, studentHeaderTitle);
    var teacherDocx = exportDocToDocxFile_(teacherDocId, f.word2B, prefix + "FINAL_FULL_10_PARTS.docx", false);
    var stuDoc = DocumentApp.create("TMP_STU_" + jobKey);
    var stuDocId = stuDoc.getId();
    renderMarkdownIntoGoogleDoc_(stuDoc, job, partsMap, true, studentHeaderTitle);
    var studentDocx = exportDocToDocxFile_(stuDocId, f.word2B, prefix + "FINAL_STUDENT.docx", true);
    try { DriveApp.getFileById(stuDocId).setTrashed(true); } catch (eTr) {}
    var allImgP = extractAllSixImagePrompts_(partsMap, job);
    var promptsTxtUrl = "";
    if (allImgP.text) {
      var pfSaved = upsertTextFile_(f.word2B, prefix + "ALL_6_IMAGE_PROMPTS.txt", allImgP.text);
      promptsTxtUrl = "https://drive.google.com/uc?export=download&id=" + pfSaved.id;
    }
    var exportResult = {
      teacherDocUrl: "https://docs.google.com/document/d/" + teacherDocId + "/edit",
      teacherDocxUrl: teacherDocx.downloadUrl,
      studentDocxUrl: studentDocx.downloadUrl,
      promptsTxtUrl: promptsTxtUrl,
      folder2BUrl: f.word2B.getUrl(),
      partsIncluded: readyCount,
      qaSummary: buildExportQaSummary_(partsMap, allImgP.count),
      exportedAt: Date.now(),
      exportedAtVN: getVietnamTimeNowStr_()
    };
    var lock = LockService.getScriptLock();
    lock.waitLock(28000);
    try {
      var freshIdx = getJobsIndex_(true);
      var fj = freshIdx[jobKey] || job;
      fj.wordExports = exportResult;
      fj.phaseStatus = "PHASE_2_DONE";
      fj.checkpointDetail = "📄 ĐÃ XUẤT WORD FULL (" + readyCount + "/10 Parts) + BẢN HỌC SINH + 6 IMG PROMPTS vào 2B!";
      fj.updatedAt = Date.now();
      freshIdx[jobKey] = fj;
      saveJobsIndex_(freshIdx);
      syncJobToMonitorSheet_(fj);
    } finally { lock.releaseLock(); }
    return { status: "success", jobKey: jobKey, wordExports: exportResult };
  } finally {
    cache.remove(busyKey);
  }
}

// =========================================================================================
// 8. RESET ALL — DỌN SẠCH DATA APP + TOÀN BỘ THƯ MỤC CON TRONG DRIVE ROOT (GIỮ FILE GỐC)
// =========================================================================================
function handleResetAllTestData_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var props = PropertiesService.getScriptProperties();
    var cache = CacheService.getScriptCache();

    // 1. Xóa khóa Lease của mọi Job cũ trong RAM Cache
    try {
      var oldIdx = getJobsIndex_(false);
      Object.keys(oldIdx || {}).forEach(function(jk) {
        clearAllStepLocksForJob_(cache, jk);
      });
    } catch (eLease) {}

    // 2. Đưa toàn bộ thư mục con (00_SYSTEM, KHOI_6..9...) trong folder gốc vào Thùng rác (KHÔNG đụng file lẻ như app SOAN BAI)
    var root = getRootFolder_(payload.driveFolderUrl || "");
    var trashedFolders = [];
    var fIt = root.getFolders();
    while (fIt.hasNext()) {
      var sub = fIt.next();
      trashedFolders.push(sub.getName());
      sub.setTrashed(true);
    }

    // 3. Xóa trắng dữ liệu cũ trong bảng ELT_Master_Database_V2 (giữ lại dòng tiêu đề hàng 1)
    var sheetId = props.getProperty(ELT_V2.PROP_SHEET_ID);
    if (sheetId) {
      try {
        var ss = SpreadsheetApp.openById(sheetId);
        ["0_Jobs_Monitor", "1_Cumulative_DONE_VOCAB", "2_Cumulative_OLD_STORY"].forEach(function(tabName) {
          var sh = ss.getSheetByName(tabName);
          if (sh && sh.getLastRow() >= 2) {
            sh.deleteRows(2, sh.getLastRow() - 1);
          }
        });
      } catch (eSh) {}
    }

    // 4. Reset bộ chỉ mục & RAM Cache về trạng thái trắng sạch 100%
    props.deleteProperty(ELT_V2.PROP_INDEX_FILE_ID);
    props.deleteProperty("ELT_V2_NLM_GRADE_BINDINGS");
    if (payload.wipeRootBinding) {
      props.deleteProperty(ELT_V2.PROP_SHEET_ID);
      props.deleteProperty(ELT_V2.PROP_ROOT_ID);
    }
    cache.remove("ELT_V2_GRADE_BINDINGS_CACHE");
    cache.remove(ELT_SYS_LOG_CACHE_KEY_);
    cache.put(ELT_V2.CACHE_INDEX_JSON, "{}", 21600);
    cache.remove(ELT_V2.CACHE_WAKEUP_TS);

    return {
      status: "success",
      trashedFoldersCount: trashedFolders.length,
      trashedFolders: trashedFolders,
      serverNowMs: Date.now()
    };
  } finally {
    lock.releaseLock();
  }
}
function getSubFolderIfExists_(parent, name) {
  if (!parent) return null;
  var it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : null;
}
function findDriveFileMeta_(folder, exactName) {
  if (!folder) return null;
  var it = folder.getFilesByName(exactName);
  if (!it.hasNext()) return null;
  var f = it.next();
  if (f.isTrashed()) return null;
  return { id: f.getId(), url: f.getUrl(), size: f.getSize() };
}
function auditOcrManifestOnDrive_(f0B, prefix) {
  if (!f0B) return null;
  var manifest = null;
  var rawMan = readDriveTextByName_(f0B, prefix + "01_OCR_MANIFEST.json");
  if (rawMan) { try { manifest = JSON.parse(rawMan); } catch (eM) { manifest = null; } }

  var doneSet = {};
  var batchDetails = {};
  var maxBatchIdx = Number((manifest && manifest.totalBatches) || 0);
  var totalPages = 0;
  var lowConfSet = {};
  var updatedAtVN = (manifest && manifest.updatedAtVN) ? String(manifest.updatedAtVN) : "";

  if (manifest && manifest.batches) {
    Object.keys(manifest.batches).forEach(function(bk) {
      var bm = manifest.batches[bk];
      if (!bm) return;
      var bi = Number(bm.batchIndex || bk);
      if (bi > maxBatchIdx) maxBatchIdx = bi;
      if (bm.status === "DONE") {
        doneSet[bi] = true;
        batchDetails[bi] = bm;
      }
    });
  }

  // Kiểm chứng chéo file thật trên Drive 0B (phòng trường hợp mất điện trước khi ghi MANIFEST)
  var it = f0B.getFiles();
  while (it.hasNext()) {
    var fl = it.next();
    if (fl.isTrashed()) continue;
    var nm = fl.getName();
    var mJson = nm.match(/01_OCR_BATCH_(\d+)\.json$/i);
    if (nm.indexOf(prefix) === 0 && mJson) {
      var bNum = parseInt(mJson[1], 10);
      if (bNum > maxBatchIdx) maxBatchIdx = bNum;
      try {
        var obj = JSON.parse(fl.getBlob().getDataAsString("UTF-8") || "{}");
        if (obj && Array.isArray(obj.pages)) {
          doneSet[bNum] = true;
          if (Number(obj.totalBatches || 0) > maxBatchIdx) maxBatchIdx = Number(obj.totalBatches);
          if (!updatedAtVN && obj.savedAtVN) updatedAtVN = String(obj.savedAtVN);
          var lowP = obj.pages.filter(function(p) { return !p.noText && (Number(p.confidence || 100) < 85 || p.truncated || String(p.text || "").trim().length < 15); }).map(function(p) { return Number(p.pageIndex); });
          batchDetails[bNum] = { pagesCount: obj.pages.length, lowConfPages: lowP };
        }
      } catch (eJ) {}
    }
  }

  var doneIndices = Object.keys(doneSet).map(function(x) { return parseInt(x, 10); }).sort(function(a, b) { return a - b; });
  if (!doneIndices.length && !manifest) return null;

  var totalBatches = Math.max(maxBatchIdx, doneIndices.length || 1);
  var missingIndices = [];
  for (var i = 1; i <= totalBatches; i++) {
    if (!doneSet[i]) missingIndices.push(i);
    if (batchDetails[i]) {
      totalPages += Number(batchDetails[i].pagesCount || 0);
      (batchDetails[i].lowConfPages || []).forEach(function(pIdx) { lowConfSet[pIdx] = true; });
    }
  }
  var lowConfPages = Object.keys(lowConfSet).map(function(x) { return parseInt(x, 10); }).sort(function(a, b) { return a - b; });

  return {
    doneBatches: doneIndices.length,
    totalBatches: totalBatches,
    doneBatchIndices: doneIndices,
    missingBatchIndices: missingIndices,
    totalPages: totalPages,
    lowConfPages: lowConfPages,
    updatedAtVN: updatedAtVN || getVietnamTimeNowStr_()
  };
}

function handleResumeAllWithDriveAudit_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    ensureSystemInfrastructure_(payload.driveFolderUrl || "");
    var root = getRootFolder_(payload.driveFolderUrl || "");
    var cache = CacheService.getScriptCache();
    var idx = getJobsIndex_(true);
    var hbMap = {};
    try { hbMap = JSON.parse(cache.get(ELT_V2.CACHE_HB_MAP) || "{}"); } catch (eHb) {}
    var nowMs = Date.now();
    var reportLines = [];
    var readyOnlineTabs = 0;
    var seenTabs = {};
    Object.keys(hbMap || {}).forEach(function(k) {
      var h = hbMap[k];
      if (!h || !h.workerKey || seenTabs[h.workerKey]) return;
      seenTabs[h.workerKey] = true;
      if ((nowMs - (h.ts || 0) <= 60000) && h.pageMode === "IN_NOTEBOOK" && h.hasChatBox) readyOnlineTabs++;
    });

    Object.keys(ELT_V2.GRADES).forEach(function(gCode) {
      var gCfg = ELT_V2.GRADES[gCode];
      var gFolder = getSubFolderIfExists_(root, gCfg.folderName);
      if (!gFolder) return;
      var uIter = gFolder.getFolders();
      while (uIter.hasNext()) {
        var uFolder = uIter.next();
        var unitKey = uFolder.getName();
        if (unitKey.indexOf(gCode + "_") !== 0) continue;
        var safeUnit = unitKey.slice(gCode.length + 1);
        var prefix = "[" + unitKey + "]_";
        var f0A = resolveStageFolder_(uFolder, "B1_INPUTS", ["0A_RAW_INPUTS"], false);
        var f0B = resolveStageFolder_(uFolder, "B2_OCR", ["0B_OCR_READY", "0B_OCR_READY_FOR_NLM"], false);
        var f1A = resolveStageFolder_(uFolder, "B3_AI_LISTS", ["1A_RAW_CANDIDATES"], false);
        var f1B = resolveStageFolder_(uFolder, "B4_LOCKED_LISTS", ["1B_APPROVED_LOCKED"], false);
        var f2A = resolveStageFolder_(uFolder, "B5_PARTS_1_10", ["2A_PARTS_OUTPUTS"], false);
        var f2B = resolveStageFolder_(uFolder, "B6_FINAL_WORD", ["2B_FINAL_WORD_EXPORT"], false);
        var fullOcr = findDriveFileMeta_(f0B, prefix + "01_SRC_UNIT_FULL_OCR.txt");
        var ocrManSum = auditOcrManifestOnDrive_(f0B, prefix);
        // Nếu tất cả các mẻ OCR trong MANIFEST đã DONE nhưng chưa kịp gộp thành 01_SRC_UNIT_FULL_OCR.txt -> Tự động gộp ngay!
        if (!fullOcr && f0B && ocrManSum && ocrManSum.totalBatches > 0 && ocrManSum.doneBatches >= ocrManSum.totalBatches) {
          try {
            var fMerge = getUnitFolders_("", gCode, safeUnit);
            var mergedNewId = mergeAllPartTxtIntoSingleFullOcr_(fMerge, prefix);
            if (mergedNewId) fullOcr = findDriveFileMeta_(f0B, prefix + "01_SRC_UNIT_FULL_OCR.txt");
          } catch (eAutoM) {}
        }
        var radarMeta = findDriveFileMeta_(f0B, prefix + "00_SMART_VOCAB_RADAR.txt");
        if (fullOcr && f0B && !radarMeta) {
          try {
            var fTemp = getUnitFolders_("", gCode, safeUnit);
            buildAndSaveSmartVocabRadar_(fTemp, prefix, gCode);
            radarMeta = findDriveFileMeta_(f0B, prefix + "00_SMART_VOCAB_RADAR.txt");
          } catch (eRd) {}
        }
        var auxIds = {
          mustText: (findDriveFileMeta_(f0B, prefix + "02_MUST_LIST.txt") || {}).id || "",
          doneVocabText: (findDriveFileMeta_(f0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt") || {}).id || "",
          wordformText: (findDriveFileMeta_(f0B, prefix + "04_WORDFORM_SOURCE.txt") || {}).id || "",
          grammarText: (findDriveFileMeta_(f0B, prefix + "05_X_GRAMMAR_ONLY_P6.txt") || {}).id || "",
          oldStoryText: (findDriveFileMeta_(f0B, prefix + "06_X_OLD_STORY_ONLY_P8.txt") || {}).id || "",
          phoneticsText: (findDriveFileMeta_(f0B, prefix + "07_X_PHONETICS_ONLY_P7.txt") || {}).id || ""
        };
        // Đọc kiểm chứng NỘI DUNG THẬT trong 1A (tự xóa file rác/báo lỗi 0 nguồn nếu có)
        var candIds = {}, completedCands = {}, trashedBad1A = 0;
        [["wordform", "WORDFORM"], ["prep", "PREP"], ["vocab", "VOCAB"]].forEach(function(pair) {
          var m = findDriveFileMeta_(f1A, prefix + "CANDIDATES_" + pair[1] + ".txt");
          if (!m) return;
          var txt1A = readDriveTextById_(m.id);
          if (isValid1ACandidateContent_(txt1A)) {
            candIds[pair[0]] = m.id;
            completedCands[pair[0]] = { done: true, chars: txt1A.length, savedAt: nowMs };
          } else {
            trashedBad1A++;
            try { DriveApp.getFileById(m.id).setTrashed(true); } catch (eD1) {}
          }
        });
        var fixedIds1A = {
          wordform: (findDriveFileMeta_(f1A, prefix + "FIXED_WORDFORM.txt") || {}).id || "",
          vocab: (findDriveFileMeta_(f1A, prefix + "FIXED_VOCAB.txt") || {}).id || "",
          prep: (findDriveFileMeta_(f1A, prefix + "FIXED_PREP.txt") || {}).id || ""
        };
        var hasFixed1A = Boolean(fixedIds1A.wordform || fixedIds1A.vocab || fixedIds1A.prep);
        var fMaster1B = findDriveFileMeta_(f1B, prefix + "00_APPROVED_LOCKED_LISTS.txt");
        var lockedIds = fMaster1B ? {
          master: fMaster1B.id,
          wordform: (findDriveFileMeta_(f1B, prefix + "LOCKED_WORDFORM.txt") || {}).id || "",
          vocab: (findDriveFileMeta_(f1B, prefix + "LOCKED_VOCAB.txt") || {}).id || "",
          prep: (findDriveFileMeta_(f1B, prefix + "LOCKED_PREP.txt") || {}).id || ""
        } : {};
        var parts2AIds = {}, completedParts2A = {}, p2DoneCount = 0;
        for (var p = 1; p <= 10; p++) {
          var mp = findDriveFileMeta_(f2A, prefix + "PART_" + p + ".txt");
          if (mp && mp.size > 60) {
            parts2AIds[p] = mp.id;
            completedParts2A[p] = { done: true, model: "Drive Inherited", chars: mp.size, ts: nowMs };
            p2DoneCount++;
          }
        }
        var docTeacher = findDriveFileMeta_(f2B, prefix + "FINAL_FULL_10_PARTS");
        var docxTeacher = findDriveFileMeta_(f2B, prefix + "FINAL_FULL_10_PARTS.docx");
        var docxStudent = findDriveFileMeta_(f2B, prefix + "FINAL_STUDENT.docx");
        var wordExports = (fMaster1B && docxTeacher) ? {
          teacherDocUrl: docTeacher ? ("https://docs.google.com/document/d/" + docTeacher.id + "/edit") : docxTeacher.url,
          teacherDocxUrl: "https://drive.google.com/uc?export=download&id=" + docxTeacher.id,
          studentDocxUrl: docxStudent ? ("https://drive.google.com/uc?export=download&id=" + docxStudent.id) : docxTeacher.url,
          folder2BUrl: f2B ? f2B.getUrl() : uFolder.getUrl(),
          partsIncluded: p2DoneCount || 10,
          exportedAt: nowMs
        } : null;
        var oldJob = idx[unitKey] || {};
        var hasWf = Boolean(completedCands.wordform), hasPr = Boolean(completedCands.prep), hasVo = Boolean(completedCands.vocab);
        var ocrPartialTag = (ocrManSum && ocrManSum.doneBatches > 0 && ocrManSum.doneBatches < ocrManSum.totalBatches)
          ? ("♻️ Drive 0B đã chốt Mẻ " + ocrManSum.doneBatches + "/" + ocrManSum.totalBatches + " (thiếu Mẻ " + ocrManSum.missingBatchIndices.join(", ") + ")" +
             (ocrManSum.lowConfPages.length ? (" • " + ocrManSum.lowConfPages.length + " trang nghi ngờ") : "") + " — Bấm Resume Phần Thiếu để chạy tiếp!")
          : "⚠️ Drive 0B chưa có Full OCR — Cần chạy lại Bước 2.";
        var phaseStatus = "PHASE_1_SPLITTING_OCR", detail = ocrPartialTag;
        if (fMaster1B && docxTeacher && p2DoneCount >= 10) {
          phaseStatus = "PHASE_2_DONE";
          detail = "✅ Drive ĐỦ 100%: 0B✓ 1B✓ 2A(10/10)✓ Word✓";
        } else if (fMaster1B && p2DoneCount >= 10) {
          phaseStatus = "PHASE_2_READY_EXPORT";
          detail = "♻️ Drive có 1B✓ & 2A(10/10)✓ ➔ Đang xuất bù Word .docx.";
        } else if (fMaster1B) {
          phaseStatus = "PHASE_2_RUNNING_8_PARTS";
          detail = "♻️ Drive có 1B✓ & 2A(" + p2DoneCount + "/10) ➔ Tự chạy bù các Part thiếu.";
        } else if (hasWf && hasPr && hasVo) {
          phaseStatus = "PHASE_1_DONE_CURATION";
          detail = "♻️ Drive đủ 3/3 List sạch (WF✓ Prep✓ Voc✓) ➔ Tự đổ xuống Bước 4!";
          clearAllStepLocksForJob_(cache, unitKey);
        } else if (fullOcr) {
          var miss = [];
          if (!hasWf) miss.push("WF");
          if (!hasPr) miss.push("Prep");
          if (!hasVo) miss.push("Vocab");
          phaseStatus = "PHASE_1_WAITING_NLM";
          detail = "♻️ Drive 0B✓" + (radarMeta ? "+Radar✓" : "") + " | 1A thiếu [" + miss.join(", ") + "]" + (trashedBad1A ? (" (đã xóa " + trashedBad1A + " file lỗi)") : "") + " ➔ Giao " + readyOnlineTabs + " Acc NLM rảnh chạy ngay!";
          clearAllStepLocksForJob_(cache, unitKey);
        }
        idx[unitKey] = {
          jobKey: unitKey, gradeCode: gCode, unitName: safeUnit, targetCeiling: gCfg.targetCeiling,
          priority: oldJob.priority || 0, unitFolderUrl: uFolder.getUrl(), ready0BUrl: f0B ? f0B.getUrl() : "", folderUrls: { unit: uFolder.getUrl(), raw0A: f0A ? f0A.getUrl() : "", ready0B: f0B ? f0B.getUrl() : "", cand1A: f1A ? f1A.getUrl() : "", lock1B: f1B ? f1B.getUrl() : "", out2A: f2A ? f2A.getUrl() : "", word2B: f2B ? f2B.getUrl() : "" },
          phaseStatus: phaseStatus, checkpointDetail: detail,
          totalPdfParts: (ocrManSum && ocrManSum.totalBatches) ? ocrManSum.totalBatches : (oldJob.totalPdfParts || 1),
          completedPdfParts: (ocrManSum && ocrManSum.doneBatchIndices && ocrManSum.doneBatchIndices.length) ? ocrManSum.doneBatchIndices : (fullOcr ? [1] : (oldJob.completedPdfParts || [])),
          ocrManifestSummary: ocrManSum || oldJob.ocrManifestSummary || null,
          auxFileIds: auxIds,
          fullOcrFileId: fullOcr ? fullOcr.id : "", candidateFileIds: candIds, completedCandidates: completedCands,
          fixedCurationFileIds: hasFixed1A ? fixedIds1A : {}, curationFixedAt: hasFixed1A ? Number(oldJob.curationFixedAt || nowMs) : 0,
          lockedFileIds: lockedIds, lockedFileUrl: fMaster1B ? fMaster1B.url : "",
          parts2AFileIds: parts2AIds, completedParts2A: completedParts2A, wordExports: wordExports,
          radarVersion: Number(oldJob.radarVersion || (radarMeta ? 2 : 1)),
          forceRefreshOcrSource: Boolean(oldJob.forceRefreshOcrSource),
          stepLeases: {},
          failedWorkers: {},
          handoffCount: 0,
          activeLeaseId: "",
          preferredWorkerKey: "",
          assignedAccSlot: "", assignedWorkerId: "",
          notebookUrl: oldJob.notebookUrl || "", claimTimestamp: 0, updatedAt: nowMs
        };
        syncJobToMonitorSheet_(idx[unitKey]);
        reportLines.push(unitKey + ": " + detail);
      }
    });
    var waitingGrades = {};
    Object.keys(idx || {}).forEach(function(k) {
      if (idx[k] && idx[k].phaseStatus === "PHASE_1_WAITING_NLM") waitingGrades[idx[k].gradeCode] = true;
    });
    var freshBindings = cleanupStaleGradeBindings_(hbMap, nowMs, waitingGrades);
    saveJobsIndex_(idx);
    cache.put(ELT_V2.CACHE_WAKEUP_TS, String(nowMs), 21600);
    cache.put("ELT_V2_RESUME_TOKEN", "RES_" + nowMs, 180);
    appendSysLog_("RESUME", "ALL", "♻️ Quét Drive xong (" + reportLines.length + " bài) • Đã dọn khóa sổ cũ • Đánh thức " + readyOnlineTabs + " Acc NLM chạy ngay!");
    return { status: "success", auditedCount: reportLines.length, readyOnlineTabs: readyOnlineTabs, reportLines: reportLines, jobsIndex: idx, gradeBindings: freshBindings, serverNowMs: nowMs };
  } finally {
    lock.releaseLock();
  }
}

// =========================================================================================
// 9. ELT STUDIO 2027 V4.0 — BÓC 3 DANH SÁCH TRỰC TIẾP BẰNG 18 GEMINI API KEYS (ZERO-NLM)
// =========================================================================================
function buildDirectExtractPromptV4_(listType, gradeCode, unitName, targetCeiling, radarTxt, ocrTxt, mustTxt, doneTxt, wfSrcTxt) {
  var headerRule =
    "VAI TRÒ: Chuyên gia biên soạn giáo án tiếng Anh THCS Việt Nam (Khối " + gradeCode + " — " + unitName + " — Trần năng lực: " + targetCeiling + ").\n" +
    "TUYỆT ĐỐI KHÔNG lời chào, KHÔNG giải thích, KHÔNG markdown code block. Xuất thẳng danh sách sạch.\n" +
    "QUY TẮC BẮT BUỘC:\n" +
    "- Bảo toàn 100% từ trong MUST LIST phù hợp nhóm này và gắn dấu `*` ngay sau từ khóa (VD: `CULTURE*`).\n" +
    "- LOẠI BỎ 100% mọi từ nằm trong DONE_VOCAB (đã học ở Unit trước).\n\n";

  var ctxBlock =
    "=== SMART VOCAB RADAR (ƯU TIÊN CAO) ===\n" + (radarTxt || "(Không có)").slice(0, 7500) + "\n\n" +
    "=== TỪ BẮT BUỘC (MUST — GẮN *) ===\n" + (mustTxt || "(Không có)").slice(0, 3000) + "\n\n" +
    "=== TỪ CŨ CẤM LẶP (DONE_VOCAB) ===\n" + (doneTxt || "(Không có)").slice(0, 3500) + "\n\n" +
    (listType === "wordform" && wfSrcTxt ? ("=== NGUỒN WORD FORM RIÊNG ===\n" + wfSrcTxt.slice(0, 4500) + "\n\n") : "") +
    "=== VĂN BẢN OCR GỐC CỦA UNIT ===\n" + (ocrTxt || "(Không có)").slice(0, 26000);

  if (listType === "wordform") {
    return headerRule +
      "NHIỆM VỤ: Bóc trọn bộ **20–28 họ từ gốc WORD FORM** giá trị nhất (lấy 100% từ trong Nguồn Word Form & MUST phù hợp, bổ sung thêm từ giàu phái sinh trong OCR, sắp xếp A–Z).\n" +
      "ĐỊNH DẠNG MỖI MỤC (đủ 5 dòng, KHÔNG bỏ dòng nào):\n" +
      "1. ROOT_WORD* (pos) /IPA/ — [C/U nếu là danh từ] nghĩa tiếng Việt\n" +
      "   - Phát sinh: deriv1 (pos), deriv2 (pos), deriv3 (pos)... (CHỈ gồm từ cùng gốc hình thái thông dụng, không gắn *)\n" +
      "   - Đồng nghĩa: syn1, syn2\n" +
      "   - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
      "   - Ví dụ: Short natural sentence <=8 words with ROOT_WORD*. [Dịch tiếng Việt]\n\n" + ctxBlock;
  }
  if (listType === "prep") {
    return headerRule +
      "NHIỆM VỤ: Bóc **20–26 cụm PREPOSITIONS & PHRASAL VERBS** trọng tâm nhất của Unit, chia ĐÚNG 2 mục `A. PREPOSITIONS` và `B. PHRASAL VERBS` (chỉ đưa True Phrasal Verbs vào B), sắp xếp A–Z từng mục.\n" +
      "QUY TẮC VIẾT HOA: CHỈ viết IN HOA duy nhất GIỚI TỪ / TIỂU TỪ mục tiêu (VD: `AT an early age*`, `BY chance`, `prepare FOR*`, `look UP TO`), các từ khác viết thường 100%.\n" +
      "ĐỊNH DẠNG MỖI MỤC:\n" +
      "A. PREPOSITIONS\n" +
      "1. phrase PREP* /IPA/ — nghĩa tiếng Việt\n" +
      "   - Đồng nghĩa: syn1, syn2\n" +
      "   - Trái nghĩa: ant1, ant2\n" +
      "   - Ví dụ: Short sentence with phrase PREP*. [Dịch tiếng Việt]\n\n" +
      "B. PHRASAL VERBS\n" +
      "1. verb PARTICLE* /IPA/ — nghĩa tiếng Việt\n" +
      "   - Đồng nghĩa: syn1, syn2\n" +
      "   - Trái nghĩa: ant1, ant2\n" +
      "   - Ví dụ: Short sentence with verb PARTICLE*. [Dịch tiếng Việt]\n\n" + ctxBlock;
  }
  return headerRule +
    "NHIỆM VỤ: Bóc **46–52 từ/cụm VOCABULARY** đắt giá nhất của Unit, chia ĐÚNG 3 CHỦ ĐỀ (`CHỦ ĐỀ 1:`, `CHỦ ĐỀ 2:`, `CHỦ ĐỀ 3:`), ưu tiên ≥75% ở dạng Collocation 2–4 từ tự nhiên, KHÔNG lặp các từ đã là Word Form/Prep thuần túy, sắp xếp A–Z trong từng Chủ đề.\n" +
    "ĐỊNH DẠNG MỖI MỤC:\n" +
    "CHỦ ĐỀ 1: [TÊN CHỦ ĐỀ TIẾNG VIỆT]\n" +
    "1. KEYWORD COLLOCATION* (pos) /IPA/ — nghĩa tiếng Việt\n" +
    "   - Đồng nghĩa: syn1, syn2\n" +
    "   - Trái nghĩa: ant1, ant2\n" +
    "   - Ví dụ: Short natural sentence with KEYWORD COLLOCATION*. [Dịch tiếng Việt]\n\n" + ctxBlock;
}

function handleExtractCandidatesDirectAi_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var gradeCode = String(payload.gradeCode || (jobKey ? jobKey.split("_")[0] : "L6")).toUpperCase();
  var unitName = String(payload.unitName || (jobKey ? jobKey.slice(gradeCode.length + 1) : "UNIT_5")).trim();
  var f = getUnitFolders_(payload.driveFolderUrl || "", gradeCode, unitName);
  jobKey = f.unitKey;
  var prefix = "[" + jobKey + "]_";
  var gCfg = ELT_V2.GRADES[f.gradeCode];

  var ocrTxt = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt");
  if (!ocrTxt || ocrTxt.trim().length < 40) {
    return { status: "error", message: "Chưa có dữ liệu OCR trong Ngăn 0B cho [" + jobKey + "]! Hãy chạy Bước 1–2 (OCR) trước." };
  }
  var radarTxt = readDriveTextByName_(f.ready0B, prefix + "00_SMART_VOCAB_RADAR.txt");
  if (!radarTxt) {
    try { radarTxt = buildAndSaveSmartVocabRadar_(f, prefix, f.gradeCode); } catch (eR) {}
  }
  var mustTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt"));
  var doneTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt"));
  var wfSrcTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt"));

  var selectedTypes = Array.isArray(payload.selectedTypes) && payload.selectedTypes.length
    ? payload.selectedTypes.filter(function(t) { return ["wordform", "prep", "vocab"].indexOf(t) !== -1; })
    : ["wordform", "prep", "vocab"];
  var apiKeys = payload.apiKeys || [];
  if (!apiKeys.length) return { status: "error", message: "Chưa nạp Gemini API Key (AQ. hoặc AIza) trong ⚙️ Cài Đặt!" };

  var outContents = {};
  var usedModels = [];
  var savedIds = {};
  var completedMap = {};
  var t0 = Date.now();

  selectedTypes.forEach(function(typ, idxT) {
    var prompt = buildDirectExtractPromptV4_(typ, f.gradeCode, f.safeUnit, gCfg.targetCeiling, radarTxt, ocrTxt, mustTxt, doneTxt, wfSrcTxt);
    var resAi = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, idxT), "fast", prompt, 16384, {
      fastFail: true, noThink: true, preferStableFast: true, temperature: 0.2, maxTotalMs: 55000, preferredModel: String(payload.preferredModel || "").trim(), preferGroq: payload.preferGroq !== false
    });
    var cleanText = sanitizeNlmCandidateTextServer_(resAi.text || "");
    var saved = upsertTextFile_(f.cand1A, prefix + "CANDIDATES_" + typ.toUpperCase() + ".txt", cleanText);
    outContents[typ] = cleanText;
    savedIds[typ] = saved.id;
    completedMap[typ] = { done: true, chars: cleanText.length, savedAt: Date.now(), model: resAi.usedModel };
    if (resAi.usedModel && usedModels.indexOf(resAi.usedModel) === -1) usedModels.push(resAi.usedModel);
    appendSysLog_("AI-1A", jobKey, "✅ Gemini AI (" + resAi.usedModel + ") bóc xong " + typ.toUpperCase() + " (" + cleanText.length + "kt)");
  });

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var idx = getJobsIndex_(true);
    var job = idx[jobKey] || {
      jobKey: jobKey, gradeCode: f.gradeCode, unitName: f.safeUnit, targetCeiling: gCfg.targetCeiling,
      unitFolderUrl: f.unitFolder.getUrl(), ready0BUrl: f.ready0B.getUrl(),
      candidateFileIds: {}, completedCandidates: {}, lockedFileIds: {}
    };
    if (!job.candidateFileIds) job.candidateFileIds = {};
    if (!job.completedCandidates) job.completedCandidates = {};
    selectedTypes.forEach(function(typ) {
      job.candidateFileIds[typ] = savedIds[typ];
      job.completedCandidates[typ] = completedMap[typ];
    });
    job.phaseStatus = "PHASE_1_DONE_CURATION";
    job.assignedAccSlot = "Gemini AI Direct";
    job.checkpointDetail = "✅ Gemini AI đã bóc xong (" + selectedTypes.join(", ").toUpperCase() + ") — Đã đổ xuống Bước 4 Duyệt!";
    job.updatedAt = Date.now();
    idx[jobKey] = job;
    saveJobsIndex_(idx);
    syncJobToMonitorSheet_(job);
  } finally {
    lock.releaseLock();
  }

  return {
    status: "success",
    jobKey: jobKey,
    selectedTypes: selectedTypes,
    contents: outContents,
    usedModel: usedModels.join(", "),
    latencyMs: Date.now() - t0
  };
}

// =========================================================================================
// 10. CHẾ ĐỘ 2 — SOẠN BÀI ÔN TẬP (REVIEW EXAM & STUDY GUIDE STUDIO + XUẤT WORD 2 BẢN)
// =========================================================================================
var REVIEW_MODULE_SPECS_ = {
  phonetics:  { title: "PHẦN 1 — PHÁT ÂM & TRỌNG ÂM (PHONETICS & STRESS)", desc: "Tổng hợp quy tắc trọng tâm + 20 câu MCQ (10 Phát âm có gạch chân <u>...</u> + 10 Trọng âm)" },
  wordform:   { title: "PHẦN 2 — TỪ LOẠI (WORD FORM MASTER)", desc: "Bảng tổng hợp họ từ trọng tâm + 20 câu chia dạng từ có gợi ý trong ngoặc đơn" },
  vocab:      { title: "PHẦN 3 — TỪ VỰNG & COLLOCATIONS", desc: "25 câu trắc nghiệm từ vựng, cụm cố định, đồng nghĩa (CLOSEST) & trái nghĩa (OPPOSITE)" },
  prep:       { title: "PHẦN 4 — GIỚI TỪ & CỤM ĐỘNG TỪ (PREP & PHRASAL VERBS)", desc: "Bảng tóm tắt cụm trọng tâm + 20 câu điền giới từ / phrasal verb" },
  grammar:    { title: "PHẦN 5 — NGỮ PHÁP & BIẾN ĐỔI CÂU (GRAMMAR & TRANSFORMATION)", desc: "Tóm tắt công thức + 15 câu chia động từ/tìm lỗi sai + 15 câu viết lại câu đồng nghĩa" },
  reading:    { title: "PHẦN 6 — ĐỌC ĐIỀN TỪ & ĐỌC HIỂU (CLOZE & READING)", desc: "1 bài Cloze Test (6–8 chỗ trống) + 1 bài Đọc hiểu (6 câu MCQ) sát chủ đề tài liệu ôn tập" },
  writing:    { title: "PHẦN 7 — SẮP XẾP & VIẾT CÂU HOÀN CHỈNH (WRITING)", desc: "10 câu sắp xếp từ thành câu hoàn chỉnh + 10 câu viết câu theo từ gợi ý" },
  mock_test:  { title: "PHẦN 8 — ĐỀ THI THỬ TỔNG HỢP (FULL MOCK TEST 40 CÂU)", desc: "Đề kiểm tra hoàn chỉnh 40 câu chuẩn cấu trúc thi học kỳ / tuyển sinh 10 TP.HCM" }
};

function getReviewFolders_(customDriveUrl, gradeCode, reviewName) {
  var root = getRootFolder_(customDriveUrl);
  var gCode = ELT_V2.GRADES[gradeCode] ? gradeCode : "L8";
  var gFolder = ensureSubFolder_(root, ELT_V2.GRADES[gCode].folderName);
  var safeRev = String(reviewName || "ON_TAP_TONG_HOP").trim().replace(/[^a-zA-Z0-9À-ỹ_-]/g, "_").replace(/_+/g, "_").toUpperCase();
  if (safeRev.indexOf("REV_") !== 0) safeRev = "REV_" + safeRev;
  var revKey = gCode + "_" + safeRev;
  var rFolder = ensureSubFolder_(gFolder, revKey);
  return {
    root: root,
    revFolder: rFolder,
    ready0B: resolveStageFolder_(rFolder, "B2_OCR", ["0B_OCR_READY", "0B_OCR_READY_FOR_NLM"], true),
    outRev: ensureSubFolder_(rFolder, "2A_REVIEW_OUTPUTS"),
    word2B: ensureSubFolder_(rFolder, "2B_FINAL_WORD_EXPORT"),
    gradeCode: gCode,
    safeRev: safeRev,
    revKey: revKey
  };
}

function handleLoadReviewState_(payload) {
  var f = getReviewFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.reviewName);
  var prefix = "[" + f.revKey + "]_";
  var modules = {};
  Object.keys(REVIEW_MODULE_SPECS_).forEach(function(mk) {
    modules[mk] = readDriveTextByName_(f.outRev, prefix + "REVIEW_" + mk.toUpperCase() + ".txt") || "";
  });
  var ocrTxt = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt") || "";
  return {
    status: "success",
    revKey: f.revKey,
    revFolderUrl: f.revFolder.getUrl(),
    hasOcrSource: ocrTxt.length > 40,
    ocrChars: ocrTxt.length,
    modules: modules
  };
}

function handleRunReviewModuleAi_(payload) {
  var gradeCode = String(payload.gradeCode || "L8").toUpperCase();
  var reviewName = String(payload.reviewName || "ON_TAP_GIUA_KY").trim();
  var modKey = String(payload.moduleKey || "grammar").toLowerCase().trim();
  var spec = REVIEW_MODULE_SPECS_[modKey];
  if (!spec) return { status: "error", message: "Chuyên đề ôn tập không hợp lệ: " + modKey };

  var f = getReviewFolders_(payload.driveFolderUrl || "", gradeCode, reviewName);
  var prefix = "[" + f.revKey + "]_";
  var gCfg = ELT_V2.GRADES[f.gradeCode];

  // Lấy nguồn OCR: từ chính thư mục ôn tập, hoặc từ 1 job đã OCR sẵn trong Drive, hoặc text dán trực tiếp
  var sourceTxt = String(payload.inlineSourceText || "").trim();
  if (!sourceTxt && payload.linkedJobKey) {
    var idx = getJobsIndex_(false);
    var lj = idx[String(payload.linkedJobKey)];
    if (lj && lj.fullOcrFileId) sourceTxt = readDriveTextById_(lj.fullOcrFileId);
  }
  if (!sourceTxt) {
    sourceTxt = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt") || "";
  }
  var extraNote = String(payload.extraInstruction || "").trim();

  var prompt =
    "VAI TRÒ: Chuyên gia ra đề & soạn đề cương ôn tập Tiếng Anh THCS Việt Nam (Khối " + f.gradeCode + " — Mức trần: " + gCfg.targetCeiling + ").\n" +
    "XƯNG HÔ: Luôn xưng \"thầy\", gọi \"các bạn\". Không lời chào mở đầu, không kết thúc xã giao.\n\n" +
    "CHUYÊN ĐỀ CẦN SOẠN: **" + spec.title + "**\n" +
    "YÊU CẦU NỘI DUNG: " + spec.desc + "\n" +
    (extraNote ? ("YÊU CẦU RIÊNG CỦA THẦY: " + extraNote + "\n") : "") +
    (payload.strictOriginal !== false ? ("CHỐNG BẢN QUYỀN — VIẾT MỚI NGỮ LIỆU 100%: Chỉ bám khung chủ điểm, từ vựng, cấu trúc ngữ pháp và âm mục tiêu từ tài liệu nguồn; TUYỆT ĐỐI TỰ SÁNG TÁC 100% câu hỏi mới, ngữ cảnh mới và đoạn văn đọc hiểu mới, KHÔNG chép nguyên văn đề cũ hay tên nguồn sưu tầm.\n") : "") +
    "\nQUY TẮC ĐỊNH DẠNG BẮT BUỘC (ĐỂ XUẤT WORD 2 BẢN HỌC SINH / GIÁO VIÊN SẠCH ĐẸP):\n" +
    "1. Chia ĐÚNG 2 khối rõ ràng bằng 2 dòng phân cách chính xác sau:\n" +
    "   `=== PHẦN HỌC SINH ===`\n" +
    "   (Gồm: Tóm tắt kiến thức cực gọn nếu cần + Toàn bộ câu hỏi bài tập, TUYỆT ĐỐI KHÔNG lộ đáp án ở khối này!)\n" +
    "   `=== ĐÁP ÁN & GIẢI THÍCH ===`\n" +
    "   (Gồm: Đáp án chuẩn 100% từng câu + Giải thích ngắn gọn sắc bén bằng tiếng Việt, chỉ rõ mẹo/bẫy thi)\n" +
    "2. RIÊNG CÂU PHÁT ÂM (gạch chân chữ cái): BẮT BUỘC bọc chữ cái gạch chân bằng thẻ `<u>...</u>` (ví dụ: `1. A. h<u>ea</u>d   B. br<u>ea</u>d   C. m<u>ea</u>t   D. d<u>ea</u>d`) để hệ thống in gạch chân thật trong MS Word!\n" +
    "3. Không dùng ký tự LaTeX `$`, không dùng code block bao ngoài toàn bài. Dùng bảng Markdown chuẩn nếu trình bày bảng lý thuyết.\n\n" +
    (sourceTxt
      ? ("=== TÀI LIỆU NGUỒN ÔN TẬP (ĐÃ OCR — BÁM SÁT 100%) ===\n" + sourceTxt.slice(0, 26000))
      : ("=== TÀI LIỆU NGUỒN ===\n(Soạn chuẩn bám sát chương trình SGK tiếng Anh " + f.gradeCode + " hiện hành tại TP.HCM — chủ đề: " + reviewName + ")"));

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "deep", prompt, 16384, {
    fastFail: true, maxTotalMs: 58000, preferredModel: String(payload.preferredModel || "").trim()
  });
  var finalTxt = sanitizeStage5TextG2_(7, aiRes.text || "");
  var saved = upsertTextFile_(f.outRev, prefix + "REVIEW_" + modKey.toUpperCase() + ".txt", finalTxt);
  appendSysLog_("REVIEW", f.revKey, "✅ Soạn xong " + modKey.toUpperCase() + " (" + finalTxt.length + "kt • " + aiRes.usedModel + ")");

  return {
    status: "success",
    revKey: f.revKey,
    moduleKey: modKey,
    content: finalTxt,
    fileUrl: saved.url,
    usedModel: aiRes.usedModel,
    usedEndpoint: aiRes.usedEndpoint || "",
    usedKeyIndex: aiRes.usedKeyIndex,
    latencyMs: aiRes.latencyMs
  };
}

function renderReviewDoc_(doc, revTitle, gradeCode, targetCeiling, modulesOrder, modulesMap, isStudentVersion, studentHeaderTitle) {
  var body = doc.getBody();
  body.clear();
  body.setMarginTop(36).setMarginBottom(36).setMarginLeft(38).setMarginRight(38);
  var tsLabel = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm");
  var customHeader = String(studentHeaderTitle || "").trim();

  try {
    var hdr = doc.getHeader() || doc.addHeader(); hdr.clear();
    var hdrText = isStudentVersion
      ? (customHeader ? (customHeader + " • " + revTitle) : (gradeCode + " — " + revTitle))
      : ("BỘ ÔN TẬP GIÁO VIÊN • " + gradeCode + " — " + revTitle + " (" + tsLabel + ")");
    var hp = hdr.appendParagraph(hdrText);
    hp.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);
    hp.editAsText().setFontFamily("Arial").setFontSize(9).setForegroundColor("#475569");
  } catch (eH) {}

  try {
    var ftr = doc.getFooter() || doc.addFooter(); ftr.clear();
    var ftrText = isStudentVersion ? "[[ELT_PAGE_NUM_CENTER]]" : ("Bản Giáo Viên • " + gradeCode + " — " + revTitle);
    var fp = ftr.appendParagraph(ftrText);
    fp.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    fp.editAsText().setFontFamily("Arial").setFontSize(9).setForegroundColor("#475569");
  } catch (eF) {}

  appendStyledParaDoc_(body,
    gradeCode + " — " + revTitle + " | " + (isStudentVersion ? "BỘ ĐỀ ÔN TẬP HỌC SINH" : "BỘ ÔN TẬP GIÁO VIÊN (FULL ĐÁP ÁN & GIẢI THÍCH)"),
    14, true, "#0f172a", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 2 });
  appendStyledParaDoc_(body, "Mức độ mục tiêu: " + targetCeiling, 10, false, "#475569", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 8 });

  var rendered = 0;
  modulesOrder.forEach(function(mk) {
    var raw = String(modulesMap[mk] || "").trim();
    if (!raw) return;
    var textToRender = raw;
    if (isStudentVersion) {
      textToRender = raw.replace(/===\s*ĐÁP ÁN[\s\S]*$/gi, "").replace(/===\s*PHẦN HỌC SINH\s*===/gi, "").trim();
    } else {
      textToRender = raw.replace(/===\s*PHẦN HỌC SINH\s*===/gi, "").trim();
    }
    if (!textToRender) return;
    if (rendered > 0) body.appendPageBreak();
    rendered++;
    var spec = REVIEW_MODULE_SPECS_[mk] || { title: mk.toUpperCase() };
    appendStyledParaDoc_(body, spec.title, 12, true, "#1e3a8a", 4, "Arial", { spaceAfter: 5 });

    var lines = textToRender.split("\n"), i = 0;
    while (i < lines.length) {
      var rawL = lines[i], trimmed = rawL.trim();
      if (!trimmed || /^```/.test(trimmed) || /^---+$/.test(trimmed)) { i++; continue; }
      if (isMarkdownTableRow_(rawL)) {
        var tblLines = [];
        while (i < lines.length && isMarkdownTableRow_(lines[i])) { tblLines.push(lines[i].trim()); i++; }
        appendMarkdownTableToDoc_(body, tblLines, 7);
        continue;
      }
      if (/^===\s*ĐÁP ÁN/i.test(trimmed)) {
        appendStyledParaDoc_(body, "ĐÁP ÁN & GIẢI THÍCH CHI TIẾT", 11.5, true, "#059669", 8, "Arial", { spaceAfter: 3 });
      } else if (/^#{1,3}\s+/.test(trimmed)) {
        appendStyledParaDoc_(body, trimmed.replace(/^#{1,3}\s+/, ""), 11.5, true, "#0f172a", 5, "Arial", { spaceAfter: 2 });
      } else {
        appendStyledParaDoc_(body, trimmed, 11, false, "#0f172a", 0, "Arial", { spaceAfter: 2, lineSpacing: 1.06 });
      }
      i++;
    }
  });
  doc.saveAndClose();
}

function handleExportReviewWordDocx_(payload) {
  var gradeCode = String(payload.gradeCode || "L8").toUpperCase();
  var reviewName = String(payload.reviewName || "ON_TAP_GIUA_KY").trim();
  var f = getReviewFolders_(payload.driveFolderUrl || "", gradeCode, reviewName);
  var prefix = "[" + f.revKey + "]_";
  var gCfg = ELT_V2.GRADES[f.gradeCode];

  var modulesOrder = ["phonetics", "wordform", "vocab", "prep", "grammar", "reading", "writing", "mock_test"];
  var clientMods = payload.modulesMap || {};
  var modulesMap = {};
  var readyCount = 0;
  modulesOrder.forEach(function(mk) {
    var txt = String(clientMods[mk] || "").trim() || readDriveTextByName_(f.outRev, prefix + "REVIEW_" + mk.toUpperCase() + ".txt") || "";
    if (txt.length > 20) {
      modulesMap[mk] = txt;
      upsertTextFile_(f.outRev, prefix + "REVIEW_" + mk.toUpperCase() + ".txt", txt);
      readyCount++;
    }
  });
  if (!readyCount) return { status: "error", message: "Chưa có chuyên đề ôn tập nào để xuất Word!" };

  var stuHeader = String(payload.studentHeaderTitle || "").trim();
  var cleanTitle = reviewName.replace(/_/g, " ").toUpperCase();

  var tDoc = DocumentApp.create(prefix + "ON_TAP_GIAO_VIEN");
  var tDocId = tDoc.getId();
  try { DriveApp.getFileById(tDocId).moveTo(f.word2B); } catch (eM) {}
  renderReviewDoc_(tDoc, cleanTitle, f.gradeCode, gCfg.targetCeiling, modulesOrder, modulesMap, false, stuHeader);
  var teacherDocx = exportDocToDocxFile_(tDocId, f.word2B, prefix + "ON_TAP_GIAO_VIEN.docx", false);

  var sDoc = DocumentApp.create("TMP_REV_STU_" + f.revKey);
  var sDocId = sDoc.getId();
  renderReviewDoc_(sDoc, cleanTitle, f.gradeCode, gCfg.targetCeiling, modulesOrder, modulesMap, true, stuHeader);
  var studentDocx = exportDocToDocxFile_(sDocId, f.word2B, prefix + "ON_TAP_HOC_SINH.docx", true);
  try { DriveApp.getFileById(sDocId).setTrashed(true); } catch (eTr) {}

  appendSysLog_("REVIEW", f.revKey, "📄 Đã xuất 2 file Word Ôn tập (" + readyCount + " chuyên đề) vào Ngăn 2B!");
  return {
    status: "success",
    revKey: f.revKey,
    wordExports: {
      teacherDocUrl: "https://docs.google.com/document/d/" + tDocId + "/edit",
      teacherDocxUrl: teacherDocx.downloadUrl,
      studentDocxUrl: studentDocx.downloadUrl,
      folder2BUrl: f.word2B.getUrl(),
      modulesIncluded: readyCount,
      exportedAt: Date.now()
    }
  };
}

// =========================================================================================
// 11. AI KEY HUB V4.2 — TỰ DÒ TOÀN BỘ MODEL THẬT (GEMINI + GEMMA + GROQ) & SOI LIVE CHÍNH XÁC 100%
// =========================================================================================
var ELT_MATRIX_FALLBACK_MODELS_ = [
  "gemini-3-flash-preview",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.5-pro",
  "gemma-3-27b-it"
];

function formatShortModelLabel_(modelId) {
  var m = String(modelId || "").replace(/^models\//, "").trim();
  var low = m.toLowerCase();
  if (/hydrogen/.test(low)) return "4-Hydro";
  if (/helium/.test(low)) return "Helium";
  if (/carbon/.test(low)) return "4-Carbon";
  if (/neon/.test(low)) return "4-Neon";
  var mGem = low.match(/^gemini-(\d+(?:\.\d+)?)-(flash-lite|flash|pro)/);
  if (mGem) {
    var suf = mGem[2] === "flash-lite" ? "Lite" : (mGem[2] === "flash" ? "Fl" : "Pro");
    return mGem[1] + "-" + suf;
  }
  var mGma = low.match(/^gemma-(\d+)-(\d+b)/);
  if (mGma) return "gemma-" + mGma[1] + "-" + mGma[2];
  return m.replace(/^gemini-/, "").replace(/-preview$/, "").replace(/-it$/, "").slice(0, 14);
}

function classifyProbeCellResponse_(resp, endpointUsed, elapsedMs) {
  if (!resp) {
    return { status: "err", code: 0, label: "Mất mạng", endpoint: endpointUsed, latencyMs: elapsedMs, err: "Không nhận được phản hồi mạng" };
  }
  var code = resp.getResponseCode();
  var bodyTxt = "";
  try { bodyTxt = resp.getContentText() || ""; } catch (e) {}
  var data = {};
  try { data = JSON.parse(bodyTxt); } catch (eJ) {}

  if (code === 200 && ((data.candidates && data.candidates.length) || (data.choices && data.choices.length))) {
    return { status: "ok", code: 200, label: "Sống", endpoint: endpointUsed, latencyMs: elapsedMs, err: "" };
  }
  var errMsg = (data.error && data.error.message) ? String(data.error.message) : (bodyTxt ? bodyTxt.slice(0, 180) : ("HTTP " + code));
  if (/free\s*tier\s*is\s*not\s*available|set\s*up\s*billing\s*to\s*upgrade/i.test(errMsg)) {
    return { status: "no_free", code: code || 503, label: "Chặn Free", endpoint: endpointUsed, latencyMs: elapsedMs, err: errMsg.slice(0, 180) };
  }
  if (code === 503 || /overloaded|unavailable|temporarily|high demand/i.test(errMsg)) {
    return { status: "503", code: 503, label: "503", endpoint: endpointUsed, latencyMs: elapsedMs, err: errMsg.slice(0, 180) };
  }
  if (code === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(errMsg)) {
    var isZeroFree = /(?:quota\s+)?limit\s*[:=]\s*0\b|limit\s+is\s+0\b|free_tier_requests\s*,\s*limit\s*[:=]\s*0\b/i.test(errMsg);
    if (isZeroFree) {
      return { status: "tier0", code: 429, label: "Free=0", endpoint: endpointUsed, latencyMs: elapsedMs, err: errMsg.slice(0, 180) };
    }
    var isDaily = /per\s*day|daily|\bRPD\b|RequestsPerDay|PerDay/i.test(errMsg);
    return { status: isDaily ? "rpd" : "rpm", code: 429, label: isDaily ? "RPD" : "RPM", endpoint: endpointUsed, latencyMs: elapsedMs, err: errMsg.slice(0, 180) };
  }
  if (code === 404 || /not found|is not supported|deprecated/i.test(errMsg)) {
    return { status: "404", code: 404, label: "404", endpoint: endpointUsed, latencyMs: elapsedMs, err: errMsg.slice(0, 180) };
  }
  return { status: "err", code: code, label: String(code || "Lỗi"), endpoint: endpointUsed, latencyMs: elapsedMs, err: errMsg.slice(0, 180) };
}

function callGroqWithRotation_(groqKeys, promptText, maxTokens, temp) {
  var groqModels = ["llama-3.3-70b-versatile", "qwen/qwen3-32b", "llama-3.1-8b-instant"];
  var errs = [];
  for (var i = 0; i < groqKeys.length; i++) {
    var kObj = groqKeys[i];
    var mList = [];
    if (kObj.fastModel && !/gpt-oss/i.test(kObj.fastModel)) mList.push(kObj.fastModel);
    groqModels.forEach(function(m) { if (mList.indexOf(m) === -1) mList.push(m); });
    for (var mIdx = 0; mIdx < Math.min(2, mList.length); mIdx++) {
      var model = mList[mIdx];
      var t0 = Date.now();
      try {
        var resp = UrlFetchApp.fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "post",
          contentType: "application/json",
          headers: { Authorization: "Bearer " + kObj.key },
          payload: JSON.stringify({
            model: model,
            messages: [{ role: "user", content: promptText }],
            temperature: (typeof temp === "number") ? temp : 0.3,
            max_tokens: Math.min(8192, maxTokens || 4096)
          }),
          muteHttpExceptions: true
        });
        var code = resp.getResponseCode();
        var data = {};
        try { data = JSON.parse(resp.getContentText() || "{}"); } catch (eJ) {}
        if (code === 200 && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
          return {
            ok: true,
            text: String(data.choices[0].message.content).trim(),
            usedModel: "groq:" + model,
            usedEndpoint: "groq",
            usedKeyIndex: kObj.uiIndex,
            usedKeyMasked: kObj.key.slice(0, 6) + "..." + kObj.key.slice(-4),
            latencyMs: Date.now() - t0
          };
        }
        var em = (data.error && data.error.message) ? data.error.message : ("HTTP " + code);
        errs.push("G#" + (kObj.uiIndex + 1) + "(" + model + "):" + em.slice(0, 40));
        if (code === 401 || code === 403 || code === 429) break;
      } catch (eNet) {
        errs.push("G#" + (kObj.uiIndex + 1) + ":" + eNet.message);
        break;
      }
    }
  }
  throw new Error(errs.slice(0, 3).join(" | ") || "Groq thất bại");
}

function probeGroqKeysBatch_(groqItems) {
  if (!groqItems.length) return [];
  var prefOrder = ["llama-3.3-70b-versatile", "qwen/qwen3-32b", "llama-3.1-8b-instant"];
  var listReqs = groqItems.map(function(g) {
    return {
      url: "https://api.groq.com/openai/v1/models",
      method: "get",
      headers: { Authorization: "Bearer " + g.key },
      muteHttpExceptions: true
    };
  });
  var tList = Date.now();
  var listResps = [];
  try { listResps = UrlFetchApp.fetchAll(listReqs); } catch (e) { listResps = []; }

  var pingReqs = [];
  var pingMeta = [];
  var preRows = {};

  groqItems.forEach(function(g, idx) {
    var r = listResps[idx];
    var code = r ? r.getResponseCode() : 0;
    var avail = [];
    var errTxt = "";
    if (code === 200) {
      try {
        var d = JSON.parse(r.getContentText() || "{}");
        (d.data || []).forEach(function(m) {
          if (m && m.id && !/whisper|guard|tts|audio|prompt-guard|safeguard/i.test(m.id)) avail.push(m.id);
        });
      } catch (eJ) {}
      var chosen = prefOrder.filter(function(p) { return avail.indexOf(p) !== -1; })[0] || avail[0] || "llama-3.3-70b-versatile";
      pingReqs.push({
        url: "https://api.groq.com/openai/v1/chat/completions",
        method: "post",
        contentType: "application/json",
        headers: { Authorization: "Bearer " + g.key },
        payload: JSON.stringify({ model: chosen, messages: [{ role: "user", content: "OK" }], max_tokens: 4, temperature: 0 }),
        muteHttpExceptions: true
      });
      pingMeta.push({ g: g, chosen: chosen, availCount: avail.length });
    } else {
      try {
        var ed = JSON.parse((r && r.getContentText()) || "{}");
        errTxt = (ed.error && ed.error.message) ? ed.error.message : ("HTTP " + code);
      } catch (eE) { errTxt = "HTTP " + code; }
      preRows[g.uiIndex] = {
        uiIndex: g.uiIndex,
        vendor: "groq",
        keyMasked: g.key.slice(0, 6) + "..." + g.key.slice(-4),
        keyType: "GROQ",
        liveCount: 0,
        totalModels: 1,
        bestFastModel: "",
        bestDeepModel: "",
        bestEndpoint: "groq",
        latencyMs: Date.now() - tList,
        groqModel: "groq",
        groqCell: { status: code === 429 ? "rpm" : "err", code: code, label: String(code || "Lỗi"), endpoint: "groq", latencyMs: Date.now() - tList, err: errTxt.slice(0, 180) },
        cells: {}
      };
    }
  });

  if (pingReqs.length) {
    var tPing = Date.now();
    var pResps = [];
    try { pResps = UrlFetchApp.fetchAll(pingReqs); } catch (eP) { pResps = []; }
    var elapsedP = Date.now() - tPing;
    pingMeta.forEach(function(pm, i) {
      var cell = classifyProbeCellResponse_(pResps[i], "groq", elapsedP);
      preRows[pm.g.uiIndex] = {
        uiIndex: pm.g.uiIndex,
        vendor: "groq",
        keyMasked: pm.g.key.slice(0, 6) + "..." + pm.g.key.slice(-4),
        keyType: "GROQ",
        liveCount: cell.status === "ok" ? 1 : 0,
        totalModels: 1,
        bestFastModel: cell.status === "ok" ? pm.chosen : "",
        bestDeepModel: cell.status === "ok" ? pm.chosen : "",
        bestEndpoint: "groq",
        latencyMs: elapsedP,
        groqModel: pm.chosen,
        groqCell: cell,
        cells: {}
      };
    });
  }

  return groqItems.map(function(g) { return preRows[g.uiIndex]; }).filter(Boolean);
}

function handleProbeKeyModelMatrix_(payload) {
  var t0 = Date.now();
  var allItems = (Array.isArray(payload.keys) ? payload.keys : []).map(function(it, idx) {
    if (typeof it === "string") return { key: it.trim(), uiIndex: idx };
    return { key: String(it.key || "").trim(), uiIndex: (typeof it.uiIndex === "number" ? it.uiIndex : idx) };
  }).filter(function(x) { return x.key.length > 18; });

  if (!allItems.length) {
    return { status: "success", models: [], modelMeta: [], discoveredAllCount: 0, rows: [], groqRows: [], checkedAtVN: getVietnamTimeNowStr_(), latencyMs: 0 };
  }

  var geminiItems = allItems.filter(function(x) { return x.key.indexOf("gsk_") !== 0; });
  var groqItems = allItems.filter(function(x) { return x.key.indexOf("gsk_") === 0; });

  // BƯỚC 1: TỰ ĐỘNG DÒ CATALOG MODEL THẬT TRÊN AI STUDIO CHO TẤT CẢ GEMINI KEY (BAO GỒM CẢ AQ. VÀ AIza!)
  var keyConfirmedEp = {};
  var discoveredUnion = [];
  var seenDisc = {};

  if (geminiItems.length) {
    var discReqs = geminiItems.map(function(kObj) {
      return {
        url: "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=" + encodeURIComponent(kObj.key),
        method: "get",
        muteHttpExceptions: true
      };
    });
    var discResps = [];
    try { discResps = UrlFetchApp.fetchAll(discReqs); } catch (eD) { discResps = []; }

    geminiItems.forEach(function(kObj, idx) {
      var r = discResps[idx];
      if (r && r.getResponseCode() === 200) {
        keyConfirmedEp[kObj.uiIndex] = "aistudio";
        try {
          var d = JSON.parse(r.getContentText() || "{}");
          (d.models || []).forEach(function(m) {
            if ((m.supportedGenerationMethods || []).indexOf("generateContent") !== -1 && m.name) {
              var cleanM = m.name.replace(/^models\//, "").trim();
              if (cleanM && !seenDisc[cleanM]) {
                seenDisc[cleanM] = true;
                discoveredUnion.push(cleanM);
              }
            }
          });
        } catch (eJ) {}
      } else {
        // Nếu AI Studio từ chối -> đánh dấu ưu tiên thử Vertex Express (đối với AQ.) rồi mới AI Studio
        keyConfirmedEp[kObj.uiIndex] = (kObj.key.indexOf("AQ.") === 0) ? "vertex" : "aistudio";
      }
    });
  }

  if (discoveredUnion.length) {
    try { CacheService.getScriptCache().put(ELT_V2.CACHE_MODELS_DISCOVERED, JSON.stringify(discoveredUnion), 21600); } catch (eC) {}
  }

  // BƯỚC 2: CHỌN DÀN MODEL THẬT ĐỂ SOI MA TRẬN (ƯU TIÊN ALL MODEL TEXT/MULTIMODAL MỚI NHẤT + GEMMA-4)
  var models = [];
  if (Array.isArray(payload.models) && payload.models.length && payload.useExplicitModels) {
    models = payload.models.slice(0, 10);
  } else {
    var basePool = discoveredUnion.length ? discoveredUnion : getFallbackDynamicCandidates_(false);
    var rankedAll = rankGeminiModels_(basePool, true);
    var geminiText = rankedAll.fastCandidates.filter(function(m) { return /^gemini/i.test(m) && !/latest/i.test(m); });
    var gemmaText = rankedAll.fastCandidates.filter(function(m) { return /^gemma/i.test(m); });

    // Gom tối đa 7 model Gemini text mới nhất (ưu tiên đủ đại diện từng thế hệ: 4/Helium/3.8/3.6/3.5-Lite/3.1-Lite/3-Flash/2.5) + 2 Gemma-4!
    var picked = [];
    var seenShort = {};
    geminiText.forEach(function(m) {
      if (picked.length >= 11) return;
      var sl = formatShortModelLabel_(m);
      if (seenShort[sl]) return;
      seenShort[sl] = true;
      picked.push(m);
    });
    gemmaText.forEach(function(m) {
      if (picked.length >= 14) return;
      var sl = formatShortModelLabel_(m);
      if (seenShort[sl]) return;
      seenShort[sl] = true;
      picked.push(m);
    });
    models = picked.length ? picked : ELT_MATRIX_FALLBACK_MODELS_.slice();
  }

  var modelMeta = models.map(function(m) { return { id: m, label: formatShortModelLabel_(m) }; });

  // BƯỚC 3: BẮN SOI THẬT SONG SONG (KEY × MODEL) TRÊN ĐÚNG ENDPOINT ĐÃ XÁC NHẬN
  var pingBody = JSON.stringify({
    contents: [{ role: "user", parts: [{ text: "OK" }] }],
    generationConfig: { maxOutputTokens: 4, temperature: 0 }
  });

  var rows = [];
  if (geminiItems.length && models.length) {
    var reqs1 = [];
    var meta1 = [];
    geminiItems.forEach(function(kObj, kPos) {
      var ep = keyConfirmedEp[kObj.uiIndex] || "aistudio";
      models.forEach(function(mName) {
        reqs1.push({
          url: buildGeminiEndpointUrl_(kObj.key, mName, ep),
          method: "post",
          contentType: "application/json",
          payload: pingBody,
          muteHttpExceptions: true
        });
        meta1.push({ kPos: kPos, key: kObj.key, isAq: kObj.key.indexOf("AQ.") === 0, model: mName, ep: ep });
      });
    });

    var tReq1 = Date.now();
    var resps1 = [];
    try { resps1 = UrlFetchApp.fetchAll(reqs1); } catch (e1) { resps1 = []; }
    var elapsed1 = Date.now() - tReq1;

    var cellGrid = geminiItems.map(function() { return {}; });
    var retryReqs = [];
    var retryMeta = [];

    meta1.forEach(function(mt, i) {
      var cell = classifyProbeCellResponse_(resps1[i], mt.ep, elapsed1);
      cellGrid[mt.kPos][mt.model] = cell;
      // NẾU KEY AQ. BỊ 403/404/400 -> TỰ ĐỘNG THỬ ENDPOINT CÒN LẠI (aistudio <-> vertex) NGAY LẬP TỨC!
      if (mt.isAq && (cell.code === 403 || cell.code === 404 || cell.code === 400)) {
        var altEp = (mt.ep === "aistudio") ? "vertex" : "aistudio";
        retryReqs.push({
          url: buildGeminiEndpointUrl_(mt.key, mt.model, altEp),
          method: "post",
          contentType: "application/json",
          payload: pingBody,
          muteHttpExceptions: true
        });
        retryMeta.push({ kPos: mt.kPos, model: mt.model, ep: altEp });
      }
    });

    if (retryReqs.length) {
      var tReq2 = Date.now();
      var resps2 = [];
      try { resps2 = UrlFetchApp.fetchAll(retryReqs); } catch (e2) { resps2 = []; }
      var elapsed2 = Date.now() - tReq2;
      retryMeta.forEach(function(rm, j) {
        var c2 = classifyProbeCellResponse_(resps2[j], rm.ep, elapsed2);
        var prev = cellGrid[rm.kPos][rm.model];
        if (c2.status === "ok" || ((c2.status === "rpm" || c2.status === "rpd" || c2.status === "503") && prev.status === "err")) {
          cellGrid[rm.kPos][rm.model] = c2;
        }
      });
    }

    rows = geminiItems.map(function(kObj, kPos) {
      var cells = cellGrid[kPos];
      var liveModels = [];
      var firstEp = "";
      models.forEach(function(mName) {
        if (cells[mName] && cells[mName].status === "ok") {
          liveModels.push(mName);
          if (!firstEp) firstEp = cells[mName].endpoint;
        }
      });
      var rankedLive = rankGeminiModels_(liveModels, true);
      var bestFast = rankedLive.fastCandidates[0] || liveModels[0] || "";
      var bestDeep = rankedLive.deepCandidates[0] || bestFast;
      var bestEp = (bestFast && cells[bestFast] && cells[bestFast].endpoint) || firstEp || keyConfirmedEp[kObj.uiIndex] || "aistudio";
      return {
        uiIndex: kObj.uiIndex,
        vendor: "gemini",
        keyMasked: kObj.key.slice(0, 6) + "..." + kObj.key.slice(-4),
        keyType: kObj.key.indexOf("AQ.") === 0 ? (bestEp === "aistudio" ? "AI Studio (AQ.)" : "Vertex AQ.") : "AI Studio",
        liveCount: liveModels.length,
        totalModels: models.length,
        bestFastModel: bestFast,
        bestDeepModel: bestDeep,
        bestEndpoint: bestEp,
        latencyMs: (bestFast && cells[bestFast]) ? cells[bestFast].latencyMs : elapsed1,
        cells: cells
      };
    });
  }

  // BƯỚC 4: SOI THẬT SONG SONG TOÀN BỘ KEY GROQ (gsk_...)
  var groqRows = probeGroqKeysBatch_(groqItems);

  return {
    status: "success",
    models: models,
    modelMeta: modelMeta,
    discoveredAllCount: discoveredUnion.length,
    rows: rows,
    groqRows: groqRows,
    checkedAtVN: getVietnamTimeNowStr_(),
    latencyMs: Date.now() - t0
  };
}

function handleDiagnoseSingleKeyRaw_(payload) {
  var k = String(payload.key || "").trim();
  if (!k) return { status: "error", message: "Thiếu API Key" };
  var checks = [];
  if (k.indexOf("gsk_") === 0) {
    var rG = UrlFetchApp.fetch("https://api.groq.com/openai/v1/models", {
      method: "get", headers: { Authorization: "Bearer " + k }, muteHttpExceptions: true
    });
    checks.push({ endpoint: "groq/models", httpCode: rG.getResponseCode(), bodySnippet: String(rG.getContentText() || "").slice(0, 320) });
    return { status: "success", vendor: "groq", checks: checks, checkedAtVN: getVietnamTimeNowStr_() };
  }

  var rList = UrlFetchApp.fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=50&key=" + encodeURIComponent(k), {
    method: "get", muteHttpExceptions: true
  });
  var listCode = rList.getResponseCode();
  var sampleModel = "gemini-2.5-flash";
  var modelCount = 0;
  if (listCode === 200) {
    try {
      var d = JSON.parse(rList.getContentText() || "{}");
      var genModels = (d.models || []).filter(function(m) { return (m.supportedGenerationMethods || []).indexOf("generateContent") !== -1; }).map(function(m) { return m.name.replace(/^models\//, ""); });
      modelCount = genModels.length;
      var rk = rankGeminiModels_(genModels, true);
      if (rk.fastCandidates[0]) sampleModel = rk.fastCandidates[0];
    } catch (e) {}
  }
  checks.push({
    endpoint: "aistudio GET /v1beta/models",
    httpCode: listCode,
    discoveredCount: modelCount,
    sampleModel: sampleModel,
    bodySnippet: listCode === 200 ? ("OK — Phát hiện " + modelCount + " model generateContent (mẫu: " + sampleModel + ")") : String(rList.getContentText() || "").slice(0, 260)
  });

  var pingBody = JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Reply OK" }] }], generationConfig: { maxOutputTokens: 5 } });
  ["aistudio", "vertex"].forEach(function(ep) {
    var rP = UrlFetchApp.fetch(buildGeminiEndpointUrl_(k, sampleModel, ep), {
      method: "post", contentType: "application/json", payload: pingBody, muteHttpExceptions: true
    });
    checks.push({
      endpoint: ep + " POST " + sampleModel,
      httpCode: rP.getResponseCode(),
      bodySnippet: String(rP.getContentText() || "").slice(0, 260)
    });
  });

  return { status: "success", vendor: "gemini", checks: checks, checkedAtVN: getVietnamTimeNowStr_() };
}


// =========================================================================================
// 12. V7.2 — FULL-CORPUS STAGE 3 (0% CẮT CỤT OCR) + CLEAN STAGE 5 SCOPE FILTER
// =========================================================================================
function prepareLockedListForStage5_(rawText, vocabScope) {
  var txt = String(rawText || "").replace(/\r\n/g, "\n");
  txt = txt.replace(/\s*\(\d+\s*(?:x|lần)(?:\s*[•·-][^)]*)?\)/gi, "").replace(/\s*\[Bù[^\]]*\]/gi, "");
  if (String(vocabScope || "full").toLowerCase() !== "must_only") return txt.trim();

  var lines = txt.split("\n");
  var out = [];
  var inBonus = false;
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i], t = l.trim();
    if (/^(?:CHỦ ĐỀ|THEME|===)/i.test(t)) { inBonus = false; out.push(l); continue; }
    if (/^(?:2\.\s*)?BỔ\s+SUNG\b|---\s*BỔ\s+SUNG/i.test(t)) { inBonus = true; continue; }
    if (/^(?:1\.\s*)?MUST\s+STUDY\b|---\s*MUST\s+STUDY/i.test(t)) { inBonus = false; out.push(l); continue; }
    if (!inBonus) out.push(l);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function handleGetFullOcrCorpusForStage3_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var gradeCode = String(payload.gradeCode || (jobKey ? jobKey.split("_")[0] : "L6")).toUpperCase();
  var unitName = String(payload.unitName || (jobKey ? jobKey.slice(gradeCode.length + 1) : "UNIT_6")).trim();
  var f = getUnitFolders_(payload.driveFolderUrl || "", gradeCode, unitName, false);
  jobKey = f.unitKey;
  var prefix = "[" + jobKey + "]_";
  var gCfg = ELT_V2.GRADES[f.gradeCode];

  var ocrTxt = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt");
  if (!ocrTxt || ocrTxt.trim().length < 40) {
    try {
      var mId = mergeAllPartTxtIntoSingleFullOcr_(f, prefix);
      if (mId) ocrTxt = readDriveTextById_(mId);
    } catch (eM) {}
  }
  if (!ocrTxt || ocrTxt.trim().length < 40) {
    return { status: "error", message: "Chưa có dữ liệu OCR trong thư mục B2_OCR cho [" + jobKey + "]! Hãy chạy Bước 2 (OCR) trước." };
  }
  var mustTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt"));
  var doneTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt"));
  var wfSrcTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt"));

  return {
    status: "success",
    jobKey: jobKey, gradeCode: f.gradeCode, unitName: f.safeUnit, targetCeiling: gCfg.targetCeiling,
    fullOcrText: ocrTxt, mustText: mustTxt, doneVocabText: doneTxt, wordformSourceText: wfSrcTxt,
    ocrChars: ocrTxt.length, wfSrcChars: wfSrcTxt.length
  };
}

function handleSaveStage3DirectCandidates_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var gradeCode = String(payload.gradeCode || (jobKey ? jobKey.split("_")[0] : "L6")).toUpperCase();
  var unitName = String(payload.unitName || (jobKey ? jobKey.slice(gradeCode.length + 1) : "UNIT_6")).trim();
  var f = getUnitFolders_(payload.driveFolderUrl || "", gradeCode, unitName, true);
  jobKey = f.unitKey;
  var prefix = "[" + jobKey + "]_";
  var gCfg = ELT_V2.GRADES[f.gradeCode];
  var contents = payload.contents || {};
  var modelsMap = payload.modelsMap || {};

  var savedIds = {}, savedUrls = {}, completedMap = {};
  ["wordform", "prep", "vocab"].forEach(function(typ) {
    var raw = String(contents[typ] || "").trim();
    if (!raw) return;
    var saved = upsertTextFile_(f.cand1A, prefix + "CANDIDATES_" + typ.toUpperCase() + ".txt", raw);
    savedIds[typ] = saved.id;
    savedUrls[typ] = saved.url;
    completedMap[typ] = { done: true, chars: raw.length, savedAt: Date.now(), model: String(modelsMap[typ] || "Browser-Direct") };
  });

  if (payload.radarSummaryText) {
    try { upsertTextFile_(f.ready0B, prefix + "00_SMART_VOCAB_RADAR.txt", String(payload.radarSummaryText)); } catch (eR) {}
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var idx = getJobsIndex_(true);
    var job = idx[jobKey] || {
      jobKey: jobKey, gradeCode: f.gradeCode, unitName: f.safeUnit, targetCeiling: gCfg.targetCeiling,
      unitFolderUrl: f.unitFolder.getUrl(), ready0BUrl: f.ready0B.getUrl(),
      candidateFileIds: {}, completedCandidates: {}, lockedFileIds: {}
    };
    if (!job.candidateFileIds) job.candidateFileIds = {};
    if (!job.completedCandidates) job.completedCandidates = {};
    Object.keys(savedIds).forEach(function(typ) {
      job.candidateFileIds[typ] = savedIds[typ];
      job.completedCandidates[typ] = completedMap[typ];
    });
    job.folderUrls = f.folderUrls;
    job.phaseStatus = "PHASE_1_DONE_CURATION";
    job.assignedAccSlot = "V7 Full-Corpus Radar + AI";
    job.checkpointDetail = "✅ Đã bóc xong chuẩn 25 WF / 50 Vocab / 20 Prep (100% Full OCR) ➔ Đã đổ xuống Bước 4!";
    job.updatedAt = Date.now();
    idx[jobKey] = job;
    saveJobsIndex_(idx);
    syncJobToMonitorSheet_(job);
  } finally {
    lock.releaseLock();
  }

  appendSysLog_("B3-AI", jobKey, "💾 Lưu xong 3 Danh Sách V7 vào B3_AI_LISTS (WF:" + (completedMap.wordform ? completedMap.wordform.chars : 0) + "kt, Voc:" + (completedMap.vocab ? completedMap.vocab.chars : 0) + "kt, Prep:" + (completedMap.prep ? completedMap.prep.chars : 0) + "kt)");
  return { status: "success", jobKey: jobKey, savedUrls: savedUrls, b3FolderUrl: f.cand1A.getUrl(), folderUrls: f.folderUrls };
}
