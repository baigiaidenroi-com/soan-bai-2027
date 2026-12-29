// =========================================================================================
// ELT STUDIO 2027 V10.10.7 MASTER V9.1 SUPER META-PROMPT + 1-BIT AUTO-TRIM (ZERO STALE PROMPT META • PLOT-AGNOSTIC 12-CAMERA STORY-FAITHFUL COMIC • STRICT VN-EN STORY GRAMMAR & 12-BEAT LOGIC • 1-BIT 2.2PT STYLE PRESERVED) — Code.gs
// - GĐ1: 3-Tier Storage (Cache / Properties<1KB / Drive+Sheets) + Auto-Discovery AI Key Hub
// - GĐ2: Nạp 7 Nguồn + Hybrid OCR 3 Tầng + Checkpoint từng mẻ + Auto-Load Cumulative Memory
// - GĐ3: Bóc 3 Danh Sách Trực Tiếp bằng Dàn API Keys (100% Zero-NLM, đã xóa sạch Lease-Lock)
// - GĐ4: Trạm Duyệt & Trả Bài TSV + Đẩy 1-Click thẳng lên Google Sheet TraBaiVOCAB_Bank từng Khối
// - GĐ5-6: Studio 10 Parts Browser-Direct + Đồng bộ Instant OOXML .DOCX (A4 Dọc + 6 Ảnh) lên Drive B6
// =========================================================================================

var ELT_V2 = {
  VERSION: "10.10.7",
  DEFAULT_ROOT_FOLDER_ID: "1JHWYshXAjkqq0hgBKc8-N-WnfLd5v1C0",
  ROOT_FOLDER_NAME: "SOAN_BAI_2027_ROOT",
  WORKBOOK_NAME: "ELT_Master_Database_V2",
  INDEX_FILE_NAME: "jobs_index.json",

  PROP_ROOT_ID: "ELT_V2_ROOT_ID",
  PROP_SHEET_ID: "ELT_V2_SHEET_ID",
  PROP_INDEX_FILE_ID: "ELT_V2_INDEX_FILE_ID",
  PROP_TRABAI_SHEETS: "ELT_V78_TRABAI_SHEETS_JSON",

  CACHE_INDEX_JSON: "ELT_V2_JOBS_INDEX_CACHE",
  CACHE_MODELS_DISCOVERED: "ELT_V2_MODELS_DISCOVERED",

  GRADES: {
    "L6": { folderName: "KHOI_6", targetCeiling: "MAX ADVANCED LỚP 7", label: "Lớp 6 (Mục tiêu: Max Advanced Lớp 7)" },
    "L7": { folderName: "KHOI_7", targetCeiling: "MAX ADVANCED LỚP 8", label: "Lớp 7 (Mục tiêu: Max Advanced Lớp 8)" },
    "L8": { folderName: "KHOI_8", targetCeiling: "MAX ADVANCED LỚP 9", label: "Lớp 8 (Mục tiêu: Max Advanced Lớp 9)" },
    "L9": { folderName: "KHOI_9", targetCeiling: "MAX ADVANCED LỚP 10 & HSG", label: "Lớp 9 (Mục tiêu: Max Advanced Lớp 10/HSG)" }
  }
};

// =========================================================================================
// V10.7.0 UNIFIED SERVER RULEBOOK (1:1 PARITY WITH FRONTEND ELT_RULE_ENGINE / ELT_MASTER_RULES_V99)
// =========================================================================================
var ELT_SERVER_RULEBOOK_ = {
  version: "10.10.7",
  visualStoryLock: "PERMANENT V9.8 ZERO-COMPROMISE RULE-LOCK (1:1 FE<->BE PARITY + 8-GATE AUDITOR): (1) Special terms MUST include concise plain-VN [explanation]; (2) Story 4 Acts (10A): 1 unified logical world/timeline with STRICT VN-EN grammar + 3 Confusing Words pairs/Act using `Nhớ vầy cho dễ nè:`; (3) Comic 12 Panels (10C): STRICT UNSHADED RAW 1-BIT BLACK-INK-ON-WHITE-PAPER ONLY (#000000/#FFFFFF — ZERO gray clothes/skin/rocks, ZERO gray water in P8!), MATURE 7.5-to-8-HEAD-TALL Shonen/Seinen close-ups across 12 varied cameras (ZERO chibi, ZERO full-body standing in P1-P9, ZERO bottom split strips!), STRICTLY MAX 3 WIDE BUBBLES/PANEL with 1.8X-2.0X ULTRA-BOLD KW, P12 EXCLUSIVE RESERVED KEYWORDS LOCK (ZERO duplicates, ZERO fake KWs!), 12 distinct side-tucked micro-SFX, Story-Era Adapter, chest-level 38% BAIGIAIDENROI.COM plates (ends R-O-I before .COM!) + P11 Wuxia bun & villain tumbling; (4) Vocab: 100% UNIFORM EQUAL-SIZE CELLS (ZERO oversized double-wide vocab cells — use 1 equal-size Mr. Tien STUDY SMART! mascot tile if a Theme is odd!) + FULL-MEANING MULTI-CUE ABSTRACT METAPHOR PROTOCOL using real Part 3/B4 meanings (CARBON/ECOLOGICAL FOOTPRINT, TAKE STEPS, HUMAN ACTIVITY, DAMAGED ECOSYSTEM... — NEVER lazy literal puns!); (5) Prep Dual-Badge (■ Solid-Black Box Main + ◯ Hollow Circle Trap ONLY on marked [DUAL-BADGE] cells, ZERO hallucinated circles on [SINGLE-BOX ONLY] cells!) + Word Form (slim 11-13% root pill + colossal derivs); (6) Mr. Tien Pure Ink-Geometry Shut Arches (^ ^ with pure white below inside round lenses) + Brand spelling B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (ZERO negative typo-token leaks!).",
  spec: {
    wfTotal: 25, wfMust: 15, wfBonus: 10,
    vocTotal: 50, vocThemeCaps: [17, 17, 16], vocThemeMust: [12, 12, 11], vocMinW: 2, vocMaxW: 3,
    prepTotal: 20, prepMust: 15, prepBonus: 5, prepMinW: 2, prepMaxW: 4,
    allowOutsideOcr: false, exampleWords: [8, 12], confuseWords: [8, 13]
  },
  wf: [
    "Đúng 25 gốc NGUYÊN MẪU (BASE LEMMA: 15 MUST STUDY + 10 BỔ SUNG), 100% OCR thật (0% [Bù SGK] chế ngoài) + FILE MUST, loại 100% DONE_VOCAB; đối chiếu MUST* CHỈ kiểm tra trên từ gốc + dòng Phát sinh (tuyệt đối không gắn nhầm * vì chữ xuất hiện trong Đồng nghĩa/Trái nghĩa/Ví dụ).",
    "Bỏ hoàn toàn -ED/-ING/-S/-ES & số nhiều (ERUPTED -> ERUPT, ACTIVITIES -> ACTIVITY); 0% trùng gốc/cùng họ (CẤM cả DIVERSE lẫn DIVERSITY); 0% giới từ/trạng từ đơn dạng (AHEAD, ABROAD, AWAY, NEARBY, ALONE...) & 0% danh từ cụ thể không phái sinh.",
    "Phát sinh: CẤM 100% chia thì động từ V-ed/V-ing/V-s (arrived/arriving), dạng so sánh -er/-est (stricter/strictest), phân từ giả (warned (adj)), từ cổ C2 (arrivist); CHỈ 1-2 ADV thông dụng nhất.",
    "Dễ nhầm WF: BẮT BUỘC CÙNG TỪ LOẠI (SAME-POS) & >= 2 từ dễ nhầm thật (VARIED/VARIOUS/VARIABLE, PROHIBITIVE/PROHIBITORY) kèm câu đối chiếu 8-13 từ A1-A2 đủ S+V + [Dịch VN]; CẤM lệch từ loại, CẤM chia thì, CẤM cặp tiền tố đơn giản (NATURAL/UNNATURAL)."
  ],
  voc: [
    "Đúng 50 cụm COLLOCATION 2-3 TỪ NGUYÊN MẪU A-Z chia 3 Theme TIẾNG ANH THUẦN (17/17/16), 100% OCR thật (0% chế ngoài) + FILE MUST, loại 100% DONE_VOCAB.",
    "CHỈ 3 khuôn: Adj+N (cho phép Adv-ly/well + P2 Adj như highly qualified, deeply rooted, newly appointed), N+N, V0+N (động từ đầu về V0, danh từ đếm được cuối về số ít trừ số nhiều cố định).",
    "CẤM 100%: mệnh đề S+V-ed/V2 (pilot REMINDED), trạng từ -ly/rời cuối cụm (project COMPLETELY, JOURNEY early), V+Adj/so sánh hơn trần & V+a/an/the+Adj cụt danh từ (avoid SOFT, have LOWER, understand LONG, make a MEANINGFUL), V+lượng từ cụt (keep BOTH, need SOME), phrasal verb cắt cụt tiểu từ (turn DEVICE), lỗi OCR (DURE the day), Adj+Động từ nguyên mẫu (sudden ACCELERATE), cụm ngữ pháp/giới từ/tên riêng, và cụm Frankenstein ghép 2 từ MUST rời.",
    "0% lặp từ khóa nội dung (Max-1 Content Root cho CẢ MUST lẫn Bổ sung — chỉ ngoại lệ 2 cụm MUST nhiều từ độc lập không bao hàm nhau), 0% trùng gốc Word Form (kể cả họ ngắn safe/safety, fly/flight); xếp ưu tiên toàn cục trên cả 3 Theme (MUST đa từ > MUST đơn > Bổ sung để từ thường không bao giờ cướp gốc của MUST); chuẩn hóa trần CEFR riêng cho L7 (chỉ chặn cụm tiểu học A1, giữ cụm giao thông/đời sống chuẩn Lớp 7 để đạt đủ 50/50); giữ nguyên danh từ luôn số nhiều (handlebars, glasses...), khớp chuẩn số ít/số nhiều; cấm từ phụ MUST đơn cướp gốc MUST đa từ; giữ nguyên cụm MUST >=2 từ và tự thay cụm con; chặn rác đề thi (quiz/definitions/explanation/instruction/worksheet); tự báo chính xác từ phụ bị đụng gốc & dự phòng sạch để 100% MUST vào mượt; CHỈ giải thích ngoặc (...) cho thuật ngữ chuyên biệt."
  ],
  prep: [
    "Đúng 20 cụm TRỌN NGHĨA ĐỘC LẬP A-Z (bỏ qua BE): 15 MUST STUDY + 5 BỔ SUNG, cân bằng Prepositions & Phrasal Verbs, 100% OCR thật + FILE MUST.",
    "Động từ đầu về V0; 0% trùng `far FROM` vs `BE far FROM`; 0% ngắt danh từ tự do + giới từ (`tour IN`, `road IN`) & 0% `drive AT / ride AT / walk AT`.",
    "ĐỒNG NHẤT 100% `BE + <adj/P2> + <PREP>` ở CẢ cụm chính lẫn tiêu đề cặp trong `- Dễ nhầm:` (trừ `USED TO + V0`), nhưng giữ nguyên động từ chia thì (is/are/was/were) trong câu ví dụ (KHÔNG `is BE`, KHÔNG biến `was delayed` thành `BE delayed`); CHỈ viết IN HOA BE và giới từ/tiểu từ mục tiêu; ví dụ 8-12 từ A1-A2 đủ S+V."
  ],
  stage5Docx: [
    "Xưng hô bắt buộc: luôn xưng \"thầy\", luôn gọi \"các bạn\" (0% em/các em/bạn lẻ/mình/tôi).",
    "Câu ví dụ vàng (P1-P5, P7, P10): 8-12 từ A1-A2 đơn giản, vui/thú vị, đủ Chủ ngữ + Động từ (S+V), từ khóa IN HOA kèm [Dịch VN].",
    "Part 2 & Part 3: giữ nguyên 100% [⚠️ DỄ NHẦM: ...] và giải thích thuật ngữ chuyên biệt; Theme Part 3 100% TIẾNG ANH THUẦN (`THEME 1`, `THEME 2`, `THEME 3`).",
    "Part 4 & Part 5 & Phonetics Word: toàn bộ chữ ASCII tree cỡ 9.5pt, CHỈ từ khóa/giới từ IN ĐẬM 11pt; II. PREPOSITIONS & PHRASAL VERBS đúng 2 nhánh lớn [PREPOSITIONS] & [PHRASAL VERBS] xếp A-Z (bỏ qua BE); gắn đầy đủ nhánh ⚡ BẪY trên mọi cây (WF/Prep/Vocab); luôn có tiêu đề PHẦN PHÁT ÂM — PHONETICS MINDMAP phía trên mindmap phát âm; Part 5 đặt `=> _______________` cuối dòng sau câu ví dụ; 6 Image Prompts phong cách Shonen/Seinen Manga khóa 100% phái sinh WF & cụm Prep đủ giới từ."
  ]
};

function normalizeServerOcrLine_(rawLine) {
  var line = String(rawLine || "").trim();
  if (!line || /^===|^---/.test(line)) return { skip: true, text: "" };
  var isGlossary = /\/[^\/\s]{2,30}\//.test(line) || /\((?:n|v|adj|adv|prep|n\/v|v\/n|phr\.?\s*v)\)/i.test(line) || (/^\|.*\|$/.test(line) && (line.match(/\|/g) || []).length >= 3);
  var shortUnderlines = line.match(/<u>[^<]{1,6}<\/u>/gi) || [];
  var isPhoneticsMcq = shortUnderlines.length >= 2 || (/\bA\.\s*\S+[\s\S]{0,80}\bB\.\s*\S+/.test(line) && shortUnderlines.length >= 1);
  if (isGlossary || isPhoneticsMcq) return { skip: true, text: "" };
  return { skip: false, text: line.replace(/<\/?u>/gi, "") };
}

function getServerRulePromptBlock_(scope, gradeCode, targetCeiling) {
  var g = String(gradeCode || "L9").toUpperCase();
  var out = ["=== BỘ LUẬT KHÓA CỨNG ELT V" + ELT_SERVER_RULEBOOK_.version + " — KHỐI " + g + " (" + (targetCeiling || "MAX ADVANCED") + ") ==="];
  if (scope === "all" || scope === "wf") out.push("[LUẬT WORD FORM]:\n- " + ELT_SERVER_RULEBOOK_.wf.join("\n- "));
  if (scope === "all" || scope === "voc") out.push("[LUẬT VOCABULARY]:\n- " + ELT_SERVER_RULEBOOK_.voc.join("\n- "));
  if (scope === "all" || scope === "prep") out.push("[LUẬT PREP & PHRASAL VERBS]:\n- " + ELT_SERVER_RULEBOOK_.prep.join("\n- "));
  if (scope === "stage5") {
    out.push("[LUẬT STUDIO 10 PARTS]:\n- " + ELT_SERVER_RULEBOOK_.stage5Docx.join("\n- "));
    if (ELT_SERVER_RULEBOOK_.visualStoryLock) out.push("[LUẬT MỸ THUẬT & ĐỒNG BỘ STORY–COMIC — KHÓA VĨNH VIỄN]:\n- " + ELT_SERVER_RULEBOOK_.visualStoryLock);
  }
  return out.join("\n") + "\n\n";
}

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
    .setTitle("ELT Studio 2027 V" + ELT_V2.VERSION + " — Unified Rule Engine Master")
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


var ELT_APP_OWNED_FOLDERS_ = ["00_SYSTEM", "KHOI_6", "KHOI_7", "KHOI_8", "KHOI_9", "SOLVER_CHAM_DE"];
var ELT_APP_RESETTABLE_FOLDERS_ = ["KHOI_6", "KHOI_7", "KHOI_8", "KHOI_9", "SOLVER_CHAM_DE"];
var ELT_PROP_ADMIN_PIN_HASH_ = "ELT_V104_ADMIN_PIN_HASH";

function sha256HexServer_(str) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(str || ""), Utilities.Charset.UTF_8);
  return bytes.map(function(b) {
    var v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? ("0" + v) : v;
  }).join("");
}

function isSameGoogleOwnerSession_() {
  try {
    if (typeof Session === "undefined" || !Session.getActiveUser || !Session.getEffectiveUser) return false;
    var act = String(Session.getActiveUser().getEmail() || "").trim().toLowerCase();
    var eff = String(Session.getEffectiveUser().getEmail() || "").trim().toLowerCase();
    return Boolean(act && eff && act === eff);
  } catch (e) { return false; }
}

function verifySensitiveActionAuth_(payload, action) {
  var isVaultLoad = (action === "loadConfigVault");
  var isVaultSave = (action === "saveConfigVault");
  var isReset = (action === "resetAllTestData");
  var isDeleteJob = (action === "controlJob" && String(payload.subAction || "").trim() === "delete") || (action === "solverDeleteJob");
  if (!isVaultLoad && !isVaultSave && !isReset && !isDeleteJob) return { ok: true };

  var props = PropertiesService.getScriptProperties();
  var storedHash = String(props.getProperty(ELT_PROP_ADMIN_PIN_HASH_) || "").trim();
  var rawPin = String(payload.vaultPin || payload.adminPin || "").trim();
  var ownerOk = isSameGoogleOwnerSession_();

  if (isReset) {
    if (!payload.dryRun && String(payload.confirmPhrase || "").trim() !== "RESET_ELT_APP_DATA") {
      return { ok: false, code: "CONFIRM_REQUIRED", message: "Thiếu mã xác nhận chủ động (RESET_ELT_APP_DATA) để chạy Reset." };
    }
    if (!ownerOk) {
      if (!storedHash) {
        return { ok: false, code: "PIN_SETUP_REQUIRED", message: "Chưa thiết lập Mã PIN Quản Trị trên Apps Script — hãy lưu Két Cấu Hình với PIN (≥4 ký tự) trước khi chạy Reset!" };
      }
      if (!rawPin || sha256HexServer_(rawPin) !== storedHash) {
        return { ok: false, code: "AUTH_REQUIRED", message: "Sai hoặc thiếu Mã PIN Quản Trị để thực hiện Reset!" };
      }
    }
    return { ok: true };
  }

  if (isDeleteJob) {
    if (!ownerOk) {
      if (!storedHash) {
        if (rawPin.length >= 4) {
          props.setProperty(ELT_PROP_ADMIN_PIN_HASH_, sha256HexServer_(rawPin));
          return { ok: true };
        }
        return { ok: false, code: "PIN_SETUP_REQUIRED", message: "Lần đầu xóa dữ liệu từ Web App ngoài: vui lòng đặt Mã PIN Quản Trị tối thiểu 4 ký tự để bảo vệ Google Drive!" };
      }
      if (!rawPin || sha256HexServer_(rawPin) !== storedHash) {
        return { ok: false, code: "AUTH_REQUIRED", message: "Sai hoặc thiếu Mã PIN Quản Trị để xóa bài!" };
      }
    }
    return { ok: true };
  }

  if (isVaultSave) {
    if (ownerOk) {
      if (rawPin.length >= 4 && !storedHash) props.setProperty(ELT_PROP_ADMIN_PIN_HASH_, sha256HexServer_(rawPin));
      return { ok: true };
    }
    if (!storedHash) {
      if (rawPin.length < 4) {
        return { ok: false, code: "PIN_SETUP_REQUIRED", message: "Lần đầu lưu Két từ Web App ngoài: vui lòng đặt Mã PIN Két tối thiểu 4 ký tự để bảo vệ API Key!" };
      }
      props.setProperty(ELT_PROP_ADMIN_PIN_HASH_, sha256HexServer_(rawPin));
      return { ok: true };
    }
    if (!rawPin || sha256HexServer_(rawPin) !== storedHash) {
      return { ok: false, code: "AUTH_REQUIRED", message: "Sai hoặc thiếu Mã PIN Két Cấu Hình!" };
    }
    return { ok: true };
  }

  if (isVaultLoad) {
    if (ownerOk) return { ok: true };
    if (!storedHash) {
      return { ok: false, code: "AUTH_REQUIRED", message: "Két Cấu Hình yêu cầu xác thực: hãy đặt Mã PIN khi lưu Két hoặc mở bằng tài khoản Google chủ sở hữu!" };
    }
    if (!rawPin || sha256HexServer_(rawPin) !== storedHash) {
      return { ok: false, code: "AUTH_REQUIRED", message: "Sai hoặc thiếu Mã PIN để mở Két Cấu Hình!" };
    }
    return { ok: true };
  }
  return { ok: true };
}

function handleClientRequest(payload) {
  payload = payload || {};
  var action = String(payload.action || "").trim();

  try {
    var authChk = verifySensitiveActionAuth_(payload, action);
    if (!authChk.ok) return { status: "error", code: authChk.code || "AUTH_REQUIRED", message: authChk.message };
    switch (action) {
      // Giai đoạn 1: Health Check & AI Router & Cloud-Relay
      case "healthCheck":          return handleHealthCheck_(payload);
      case "testApiKeys":          return handleTestApiKeys_(payload);
      case "probeKeyModelMatrix":  return handleProbeKeyModelMatrix_(payload);
      case "diagnoseSingleKeyRaw": return handleDiagnoseSingleKeyRaw_(payload);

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

      // Giai đoạn 3: 100% Zero-NLM Direct AI (xử lý qua getFullOcrCorpusForStage3 & saveStage3DirectCandidates)

      // Giai đoạn 4: Curation Station & Lock 1B + Cumulative Memory Sync
      case "loadJobCandidates":        return handleLoadJobCandidates_(payload);
      case "loadRawB3Backup":          return handleLoadRawB3Backup_(payload);
      case "saveFixedCurationLists":   return handleSaveFixedCurationLists_(payload);
      case "lockApprovedLists":        return handleLockApprovedLists_(payload);
      case "autoFillMissingMust":      return handleAutoFillMissingMust_(payload);
      case "upgradeVocabCollocations": return handleUpgradeVocabCollocations_(payload);
      case "fixSingleCurationBox":     return handleFixSingleCurationBox_(payload);
      case "generateTraBaiTsv":        return handleGenerateTraBaiTsv_(payload);
      case "saveGradeTraBaiSheetLinks":return handleSaveGradeTraBaiSheetLinks_(payload);
      case "pushTraBaiTsvToGradeSheet":return handlePushTraBaiTsvToGradeSheet_(payload);

      // Giai đoạn 5: Auto 8 Parts (AI Router + X-Gatekeeper) & Export Word .docx
      case "loadStage5JobState":        return handleLoadStage5JobState_(payload);
      case "getStage5ExecContext":      return handleGetStage5ExecContext_(payload);
      case "saveStage5DirectResult":    return handleSaveStage5DirectResult_(payload);
      case "runStage5SinglePart":       return handleRunStage5SinglePart_(payload);
      case "rerunStage5ImagePromptOnly":return handleRerunStage5ImagePromptOnly_(payload);
      case "saveStage5ManualPart":      return handleSaveStage5ManualPart_(payload);
      case "exportStage5WordDocx":      return handleExportStage5WordDocx_(payload);
      case "uploadClientDocxBundleToDrive": return handleUploadClientDocxBundleToDrive_(payload);
      case "extractCandidatesDirectAi": return handleExtractCandidatesDirectAi_(payload);
      case "runReviewModuleAi":         return handleRunReviewModuleAi_(payload);
      case "exportReviewWordDocx":      return handleExportReviewWordDocx_(payload);
      case "loadReviewState":           return handleLoadReviewState_(payload);
      case "resetAllTestData":          return handleResetAllTestData_(payload);
      case "resumeAllWithDriveAudit":   return handleResumeAllWithDriveAudit_(payload);
      case "clearSysLogs":              return handleClearSysLogs_();
      case "saveConfigVault":           return handleSaveConfigVault_(payload);
      case "loadConfigVault":           return handleLoadConfigVault_(payload);
      case "saveStage6ImageToDrive":    return handleSaveStage6ImageToDrive_(payload);
      case "loadStage6ImagesFromDrive": return handleLoadStage6ImagesFromDrive_(payload);
      case "saveWorkspacePrefs":        return handleSaveWorkspacePrefs_(payload);

      // CHẾ ĐỘ 3 — SECTION GIẢI BÀI TẬP (PHASE 1: B1 NẠP FILE + B2 OCR CẮT MẺ + CỔNG SOÁT GẠCH CHÂN)
      case "solverListJobs":                return handleSolverListJobs_(payload);
      case "solverSaveOcrBatch":            return handleSolverSaveOcrBatch_(payload);
      case "solverFinalizeOcrAndQuestions": return handleSolverFinalizeOcrAndQuestions_(payload);
      case "solverLoadJob":                 return handleSolverLoadJob_(payload);
      case "solverSaveSolvedData":          return handleSolverSaveSolvedData_(payload);
      case "solverUploadDocxBundle":        return handleSolverUploadDocxBundle_(payload);
      case "solverDeleteJob":               return handleSolverDeleteJob_(payload);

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
    { name: "0_Jobs_Monitor", headers: ["Job Key", "Khối Lớp", "Unit", "Mức Trần", "Nguồn Xử Lý", "Trạng Thái Pha", "Checkpoint Chi Tiết", "Link Folder", "Cập Nhật"] },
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

function cacheJobsIndexBestEffort_(raw) {
  try {
    var cache = CacheService.getScriptCache();
    if (Utilities.newBlob(raw).getBytes().length <= 95000) cache.put(ELT_V2.CACHE_INDEX_JSON, raw, 21600);
    else cache.remove(ELT_V2.CACHE_INDEX_JSON);
  } catch (err) {
    try { CacheService.getScriptCache().remove(ELT_V2.CACHE_INDEX_JSON); } catch (ignored) {}
  }
}

function getJobsIndex_(forceDriveRead) {
  var cache = CacheService.getScriptCache();
  if (!forceDriveRead) {
    try {
      var cached = cache.get(ELT_V2.CACHE_INDEX_JSON);
      if (cached) {
        var cachedObj = JSON.parse(cached);
        if (cachedObj && typeof cachedObj === "object" && !Array.isArray(cachedObj)) return cachedObj;
      }
    } catch (cacheError) {}
  }
  var props = PropertiesService.getScriptProperties();
  var idxFileId = props.getProperty(ELT_V2.PROP_INDEX_FILE_ID);
  if (!idxFileId) {
    if (!forceDriveRead) return {};
    idxFileId = ensureSystemInfrastructure_("").indexFileId;
  }
  var txt = DriveApp.getFileById(idxFileId).getBlob().getDataAsString("UTF-8");
  if (!txt || !txt.trim()) throw new Error("CHỈ MỤC TRỐNG: dừng ghi để bảo vệ dữ liệu.");
  var parsed = JSON.parse(txt);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Chỉ mục không hợp lệ; không tự ghi đè.");
  cacheJobsIndexBestEffort_(txt);
  return parsed;
}

function saveJobsIndex_(indexObj) {
  if (!indexObj || typeof indexObj !== "object" || Array.isArray(indexObj)) throw new Error("Chỉ mục không hợp lệ.");
  var str = JSON.stringify(indexObj);
  var props = PropertiesService.getScriptProperties();
  var idxFileId = props.getProperty(ELT_V2.PROP_INDEX_FILE_ID);
  if (!idxFileId) idxFileId = ensureSystemInfrastructure_("").indexFileId;
  try {
    DriveApp.getFileById(idxFileId).setContent(str);
  } catch (driveError) {
    try { CacheService.getScriptCache().remove(ELT_V2.CACHE_INDEX_JSON); } catch (ignored) {}
    throw driveError;
  }
  cacheJobsIndexBestEffort_(str);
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
      jobObj.assignedAccSlot || "Gemini Direct",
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
    CacheService.getScriptCache().put("ELT_V6_FIDS_" + root.getId() + "_" + unitKey, JSON.stringify({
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
// 3. GIAI ĐOẠN 1 — AI ROUTER (TỰ DÒ MODEL MỚI NHẤT) & DIRECT AI ROUTER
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
    ? ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-3.5-flash-lite"]
    : ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-3.5-flash-lite", "gemini-flash-latest"];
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

function getGradeTraBaiSheetLinksMap_() {
  try {
    var raw = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_TRABAI_SHEETS) || "{}";
    return JSON.parse(raw) || {};
  } catch (e) { return {}; }
}

function readWorkspacePrefsSafe_(driveFolderUrl) {
  try {
    var cache = CacheService.getScriptCache();
    var cKey = "ELT_V105_WS_PREFS_" + (extractDriveId_(driveFolderUrl || "") || PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_ROOT_ID) || "DEF");
    var cRaw = cache.get(cKey);
    if (cRaw) return JSON.parse(cRaw);
    var root = getRootFolder_(driveFolderUrl || "");
    var sysF = getSubFolderIfExists_(root, "00_SYSTEM");
    if (!sysF) return null;
    var raw = readDriveTextByName_(sysF, "ELT_WORKSPACE_PREFS.json");
    if (!raw || raw.trim().length < 2) return null;
    var parsed = JSON.parse(raw);
    try { cache.put(cKey, raw, 3600); } catch (eCp) {}
    return parsed;
  } catch (e) { return null; }
}

function handleSaveWorkspacePrefs_(payload) {
  var sys = ensureSystemInfrastructure_(payload.driveFolderUrl || "");
  var sysF = ensureSubFolder_(sys.root, "00_SYSTEM");
  var prefs = (payload.prefs && typeof payload.prefs === "object") ? payload.prefs : {};
  prefs.updatedAt = Date.now();
  prefs.updatedAtVN = getVietnamTimeNowStr_();
  var raw = JSON.stringify(prefs, null, 2);
  upsertTextFile_(sysF, "ELT_WORKSPACE_PREFS.json", raw);
  try {
    var cKey = "ELT_V105_WS_PREFS_" + sys.root.getId();
    CacheService.getScriptCache().put(cKey, raw, 3600);
  } catch (eC) {}
  return { status: "success", updatedAt: prefs.updatedAt, updatedAtVN: prefs.updatedAtVN };
}

function handleGetDashboardSnapshot_(payload) {
  if (payload && payload.driveFolderUrl) { try { getRootFolder_(payload.driveFolderUrl); } catch (eR) {} }
  var nowMs = Date.now();
  var idx = getJobsIndex_(false);
  return {
    status: "success",
    version: ELT_V2.VERSION,
    serverNowMs: nowMs,
    jobsIndex: idx,
    gradeTraBaiSheets: getGradeTraBaiSheetLinksMap_(),
    workspacePrefs: readWorkspacePrefsSafe_(payload && payload.driveFolderUrl ? payload.driveFolderUrl : ""),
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
      try { var curRId = PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_ROOT_ID) || ""; CacheService.getScriptCache().remove("ELT_V6_FIDS_" + curRId + "_" + gPre + "_" + uPre); } catch (eClr) {}
    }
    var f = getUnitFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.unitName, Boolean(payload.standaloneAuxOnly || payload.isResumeMode));
    var prefix = "[" + f.unitKey + "]_";
    var gCfg = ELT_V2.GRADES[f.gradeCode];

    var auxMeta = getAuxMetaList_(prefix);
    var savedFileIds = {};
    var savedFileUrls = {};
    var clearSlots = Array.isArray(payload.clearAuxSlots) ? payload.clearAuxSlots : [];
    auxMeta.forEach(function(item) {
      var val = String(payload[item.key] || "").trim();
      var preserve = Boolean(payload.isResumeMode) && !val && clearSlots.indexOf(item.slot) === -1;
      var previous = preserve ? readDriveTextByName_(f.ready0B, item.name) : "";
      if (preserve && !previous) previous = readDriveTextByName_(f.raw0A, item.name);
      var content = previous || (item.head + (val || "(Không có dữ liệu)"));
      upsertTextFile_(f.raw0A, item.name, content);
      var f0B = upsertTextFile_(f.ready0B, item.name, content);
      savedFileIds[item.key] = f0B.id;
      savedFileUrls[item.slot] = f0B.url;
    });

    var idx = getJobsIndex_(true);
    var oldJob = idx[f.unitKey] || {};
    var isResume = Boolean(payload.isResumeMode);
    var ocrRunId = (isResume && oldJob.ocrRunId) ? oldJob.ocrRunId : ("RUN_" + Date.now());
    if (!isResume && !payload.standaloneAuxOnly && f.ready0B && typeof f.ready0B.getFiles === "function") {
      try {
        var oldBIt = f.ready0B.getFiles();
        while (oldBIt.hasNext()) {
          var obf = oldBIt.next();
          var obn = obf.getName();
          if (obn.indexOf(prefix + "01_OCR_BATCH_") === 0 || obn === (prefix + "01_OCR_MANIFEST.json")) {
            try { obf.setTrashed(true); } catch (eTrOld) {}
          }
        }
      } catch (eCleanOld) {}
    }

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
      ocrRunId: ocrRunId,
      updatedAt: Date.now()
    };

    if (isResume) jobObj = Object.assign({}, oldJob, jobObj);
    idx[f.unitKey] = jobObj;
    saveJobsIndex_(idx);
    syncJobToMonitorSheet_(jobObj);

    return { status: "success", jobKey: f.unitKey, ocrRunId: ocrRunId, completedPdfParts: jobObj.completedPdfParts, unitFolderUrl: jobObj.unitFolderUrl, folderUrls: f.folderUrls, folderIds: f.folderIds, auxFileUrls: savedFileUrls };
  } finally {
    lock.releaseLock();
  }
}

var VISION_OCR_PROMPT_FAST_ =
  "ROLE: High-precision English/Vietnamese Exam & Textbook OCR Engine (temperature=0).\n" +
  "TASK: Transcribe 100% of visible text in this image with exact character-level fidelity.\n" +
  "NON-NEGOTIABLE LOCKS (SP-01):\n" +
  "1. UNDERLINED CHARACTERS (CRITICAL): Whenever any letter(s), vowel cluster, suffix, or word is underlined (Phonetics, Stress, Error Identification), wrap ONLY the EXACT underlined characters in HTML <u>...</u> tags (e.g., `1. A. h<u>ea</u>d   B. br<u>ea</u>d   C. m<u>ea</u>t   D. d<u>ea</u>d`). NEVER omit underlines, NEVER underline adjacent letters, NEVER auto-correct deliberate exam typos.\n" +
  "2. READING ORDER: Two-page spread: transcribe ALL Left Page top-to-bottom first, insert `--- PAGE BREAK ---`, then Right Page. Two-column worksheet: ALL Column 1 top-to-bottom BEFORE Column 2.\n" +
  "3. HORIZONTAL 4-OPTION MCQ LOCK: Keep all 4 options A, B, C, D of the same question on ONE single line (e.g., `1. A. joyful   B. absent   C. ideal   D. common`). NEVER scramble column-by-column.\n" +
  "4. BLANKS & WORD-FORM CUES: Keep every blank as `______` and keep parenthetical root hints `(explore)` at their exact position.\n" +
  "5. TABLES & BOXES: Render every table using strict Markdown `| col1 | col2 |` syntax. Keep word-bank boxes clearly separated.\n" +
  "6. WATERMARKS & SIGNS: Ignore faint diagonal watermarks/Zalo/page numbers. For traffic/safety/notice signs (even icon-only), transcribe text AND describe icon concisely `[Biển báo: cấm trèo thang]`. Output `[NO_TEXT]` ONLY for pure decorative clip-art/borders.\n" +
  "7. Output ONLY the clean transcribed text. ZERO intro, ZERO outro, ZERO markdown code fences.";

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
      // V10.4.0 AUDIT A06: Giữ nguyên nội dung bài tập lặp lại; chỉ lọc dòng số trang & watermark rõ ràng.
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
    var activeMan = null;
    try {
      var rawManM = readDriveTextByName_(f.ready0B, prefix + "01_OCR_MANIFEST.json");
      if (rawManM) activeMan = JSON.parse(rawManM);
    } catch (eManM) { activeMan = null; }
    var allowedBatchNums = null;
    if (activeMan && activeMan.batches && Object.keys(activeMan.batches).length > 0) {
      allowedBatchNums = {};
      var manTotal = Number(activeMan.totalBatches || 0);
      Object.keys(activeMan.batches).forEach(function(bk) {
        var bm = activeMan.batches[bk];
        var bi = Number((bm && bm.batchIndex) || bk);
        if (bi > 0 && (!manTotal || bi <= manTotal)) allowedBatchNums[bi] = true;
      });
    } else {
      var newestTotal = 0;
      var itMJson = f.ready0B.getFiles();
      while (itMJson.hasNext()) {
        var fj = itMJson.next();
        if (fj.isTrashed && fj.isTrashed()) continue;
        if (fj.getName().indexOf(prefix + "01_OCR_BATCH_") === 0 && /\.json$/i.test(fj.getName())) {
          try {
            var jo = JSON.parse(fj.getBlob().getDataAsString("UTF-8") || "{}");
            if (jo && Number(jo.totalBatches || 0) > 0) newestTotal = Number(jo.totalBatches);
          } catch (eJo) {}
        }
      }
      if (newestTotal > 0) {
        allowedBatchNums = {};
        for (var ai = 1; ai <= newestTotal; ai++) allowedBatchNums[ai] = true;
      }
    }
    var filteredBatchTxts = batchTxtFiles.filter(function(bf) {
      if (!allowedBatchNums) return true;
      var mIdx = bf.getName().match(/01_OCR_BATCH_(\d+)\.txt$/i);
      if (!mIdx) return false;
      return Boolean(allowedBatchNums[parseInt(mIdx[1], 10)]);
    });
    if (!filteredBatchTxts.length) filteredBatchTxts = batchTxtFiles;
    filteredBatchTxts.sort(function(a, b) { return a.getName().localeCompare(b.getName(), "vi", { numeric: true }); });
    var rawMergedBatch = filteredBatchTxts.map(function(bf) { return bf.getBlob().getDataAsString("UTF-8"); }).join("\n\n");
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
      var normSrv = normalizeServerOcrLine_(line);
      if (inPhon || mcq4SingleRe.test(line) || normSrv.skip) { skippedPhonLines++; return; }
      line = normSrv.text;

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
  out.push("CHỈ DẪN LỌC CHO AI: Ưu tiên tuyệt đối từ có * (MUST) và độ phủ đa đoạn (Phủ >=2 đoạn) bên dưới, đối chiếu ngữ cảnh trong OCR gốc để chọn từ khóa học thuật/thi cử đắt giá nhất, TUYỆT ĐỐI không chọn từ lệnh đề bài hay từ quá dễ.");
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
    var completed = (Array.isArray(jobObj.completedPdfParts) ? jobObj.completedPdfParts : []).map(Number).filter(function(n) { return Number.isInteger(n) && n > 0; });
    var pFin = Number(partIndex);
    if (Number.isInteger(pFin) && pFin > 0 && completed.indexOf(pFin) === -1) completed.push(pFin);
    completed.sort(function(a, b) { return a - b; });
    jobObj.completedPdfParts = completed;
    totalParts = Math.max(Number(totalParts) || 1, Number(jobObj.totalPdfParts) || 1, completed.length ? completed[completed.length - 1] : 1);
    jobObj.totalPdfParts = totalParts;
    jobObj.fullOcrFileId = fullFileId;
    jobObj.phaseStatus = "PHASE_1_WAITING_NLM";
    jobObj.checkpointDetail = "✅ Xong 100% OCR (" + ocrMethod + ") + Smart Radar 0B! Sẵn sàng Bóc 3 Danh Sách AI.";
    jobObj.updatedAt = Date.now();
    idx[f.unitKey] = jobObj;
    saveJobsIndex_(idx);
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
  var summary = auditOcrManifestOnDrive_(f.ready0B, prefix);
  if (summary && summary.missingBatchIndices && summary.missingBatchIndices.length) {
    throw new Error("Chưa đủ mẻ OCR: thiếu mẻ " + summary.missingBatchIndices.join(", ") + ". Không chốt hoàn tất.");
  }
  var fullFileId = mergeAllPartTxtIntoSingleFullOcr_(f, prefix);
  var fullLen = readDriveTextById_(fullFileId).length;
  appendSysLog_("OCR", f.unitKey, "✅ Đã gộp xong 01_SRC_UNIT_FULL_OCR (" + fullLen + "kt) + Smart Radar ➔ Sẵn sàng Bóc 3 List AI!");
  return finalizeUnitOcrRecord_(f, summary ? summary.totalBatches : 1, (summary && summary.doneBatchIndices.length) ? summary.doneBatchIndices[summary.doneBatchIndices.length - 1] : 1, fullFileId, "DOCX Text + Parallel Vision OCR", fullLen);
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
      var curRIdCk = extractDriveId_(payload.driveFolderUrl || "") || PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_ROOT_ID) || "";
      var cF = JSON.parse(CacheService.getScriptCache().get("ELT_V6_FIDS_" + curRIdCk + "_" + unitKey) || "null");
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

  var incomingRunId = String(payload.runId || payload.ocrRunId || "").trim();
  if (!incomingRunId) {
    try {
      var curIdxForRun = getJobsIndex_(false);
      if (curIdxForRun && curIdxForRun[unitKey] && curIdxForRun[unitKey].ocrRunId) {
        incomingRunId = String(curIdxForRun[unitKey].ocrRunId);
      }
    } catch (eRunLk) {}
  }
  if (!incomingRunId) incomingRunId = "RUN_" + Date.now();

  var batchJsonObj = {
    version: "10.10.7",
    jobKey: unitKey,
    runId: incomingRunId,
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
  if (payload.pageThumbs && typeof payload.pageThumbs === "object" && Object.keys(payload.pageThumbs).length > 0) {
    try {
      var thumbsName = prefix + "01_OCR_THUMBS_B" + Utilities.formatString("%03d", batchIndex) + ".json";
      upsertTextFile_(ready0B, thumbsName, JSON.stringify(payload.pageThumbs));
    } catch (eThm) {}
  }

  var finalSummary = null;
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var manifestName = prefix + "01_OCR_MANIFEST.json";
    var rawMan = readDriveTextByName_(ready0B, manifestName);
    var manifest = null;
    if (rawMan) { try { manifest = JSON.parse(rawMan); } catch (eM) {} }
    if (!manifest || (manifest.runId && incomingRunId && String(manifest.runId) !== incomingRunId)) {
      manifest = { version: "10.10.7", jobKey: unitKey, runId: incomingRunId, gradeCode: gCode, unitName: safeUnit, totalBatches: totalBatches, batches: {} };
    }
    manifest.runId = incomingRunId;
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
      lowConfPages: pages.filter(function(p) { return !p.noText && ((p.confidence == null ? 0 : Number(p.confidence)) < 85 || p.truncated); }).map(function(p) { return p.pageIndex; })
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

  var pageThumbsMap = {};
  try {
    var itTh = f.ready0B.getFiles();
    while (itTh.hasNext()) {
      var tf = itTh.next();
      if (tf.isTrashed && tf.isTrashed()) continue;
      if (tf.getName().indexOf(prefix + "01_OCR_THUMBS_B") === 0 && /\.json$/i.test(tf.getName())) {
        try {
          var tObj = JSON.parse(tf.getBlob().getDataAsString("UTF-8") || "{}");
          Object.keys(tObj).forEach(function(pk) { if (tObj[pk]) pageThumbsMap[pk] = tObj[pk]; });
        } catch (eTp) {}
      }
    }
  } catch (eThAll) {}
  return {
    status: "success",
    jobKey: f.unitKey,
    gradeCode: f.gradeCode,
    unitName: f.safeUnit,
    ready0BUrl: f.ready0B.getUrl(),
    manifest: manifest,
    batches: batches,
    pageThumbs: pageThumbsMap,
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
      lowConfPages: batchObj.pages.filter(function(p) { return !p.noText && ((p.confidence == null ? 0 : Number(p.confidence)) < 85 || p.truncated); }).map(function(p) { return p.pageIndex; })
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
      cache.remove("ELT_V6_FIDS_" + (PropertiesService.getScriptProperties().getProperty(ELT_V2.PROP_ROOT_ID) || "") + "_" + jobKey);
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
          lj.checkpointDetail = "🎉 Đã đủ 3/3 List trong 1A — Đã sẵn sàng Bước 4! Bấm '📥 Duyệt' hoặc '🔄 Lọc Lại'.";
        }
      } else {
        lj.phaseStatus = "PHASE_1_WAITING_NLM";
        lj.checkpointDetail = "♻️ Đã làm mới trạng thái — sẵn sàng bấm AI Bóc 3 Danh Sách!";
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
        }
      });
      saveJobsIndex_(idx);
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
      rj.stepLeases = {};
      rj.failedWorkers = {};
      rj.handoffCount = 0;
      rj.assignedAccSlot = "";
      rj.assignedWorkerId = "";
      rj.claimTimestamp = 0;
      rj.phaseStatus = "PHASE_1_WAITING_NLM";
      rj.checkpointDetail = "🔄 Đã xóa " + trashed1A + " file 1A & tạo Radar v" + rj.radarVersion + " (" + radarChars + " kt) — Đang tự khởi chạy AI Bóc 3 Danh Sách trực tiếp!";
      rj.updatedAt = Date.now();
      idx[jobKey] = rj;
      saveJobsIndex_(idx);
      syncJobToMonitorSheet_(rj);
      return { status: "success", jobsIndex: idx, radarVersion: rj.radarVersion, radarChars: radarChars, trashed1A: trashed1A };
    }
    return { status: "success", jobsIndex: idx };
  } finally {
    lock.releaseLock();
  }
}

// =========================================================================================
// 5. GIAI ĐOẠN 3 — KIỂM ĐỊNH CHẤT LƯỢNG DANH SÁCH ỨNG VIÊN B3 (100% ZERO-NLM)
// =========================================================================================

function isValid1ACandidateContent_(txt) {
  var s = String(txt || "").trim();
  if (s.length < 180) return false;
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
      try { DriveApp.getFileById(m.id).setTrashed(true); } catch (eTr) {}
    }
  });
  var c = jobObj.completedCandidates;
  return Boolean(c.wordform && c.wordform.done && c.prep && c.prep.done && c.vocab && c.vocab.done);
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
    boxModelsMap: job.boxModelsMap || {},
    wordform: wf,
    vocab: voc,
    prep: prep,
    mustText: stripAuxHeader_(mustRaw),
    doneVocabText: stripAuxHeader_(doneRaw),
    wordformSourceText: stripAuxHeader_(wfSrcRaw),
    driveUrls: {
      unit: f.unitFolder ? f.unitFolder.getUrl() : "",
      b1: f.raw0A ? f.raw0A.getUrl() : "",
      b2: f.ready0B ? f.ready0B.getUrl() : "",
      b3: f.cand1A ? f.cand1A.getUrl() : "",
      b4: f.lock1B ? f.lock1B.getUrl() : "",
      b5: f.out2A ? f.out2A.getUrl() : "",
      b6: f.word2B ? f.word2B.getUrl() : "",
      wfSrcFile: (findDriveFileMeta_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt") || {}).url || ""
    },
    traBaiTsv: readDriveTextByName_(f.lock1B, prefix + "TRABAI_VOCAB_BANK.tsv"),
    traBaiTsvUrl: (findDriveFileMeta_(f.lock1B, prefix + "TRABAI_VOCAB_BANK.tsv") || {}).url || ""
  };
}


function handleLoadRawB3Backup_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_(payload.driveFolderUrl || "", job.gradeCode, job.unitName, false);
  var prefix = "[" + jobKey + "]_";
  var candIds = job.candidateFileIds || {};

  // CHỈ ĐỌC 3 FILE GỐC BẤT BIẾN TỪ B3_AI_LISTS (TUYỆT ĐỐI KHÔNG GHI ĐÈ HAY XÓA!)
  var rawWf = readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_WORDFORM.txt") || readDriveTextById_(candIds.wordform) || "";
  var rawVoc = readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_VOCAB.txt") || readDriveTextById_(candIds.vocab) || "";
  var rawPrep = readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_PREP.txt") || readDriveTextById_(candIds.prep) || "";
  var fullOcr = readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt") || readDriveTextById_(job.fullOcrFileId) || "";

  if (!rawWf && !rawVoc && !rawPrep) {
    return { status: "error", message: "Không tìm thấy bản gốc B3 (CANDIDATES_*.txt) trong Drive B3_AI_LISTS cho [" + jobKey + "]!" };
  }

  var auxIds = job.auxFileIds || {};
  var mustRaw = readDriveTextById_(auxIds.mustText) || readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt");
  var doneRaw = readDriveTextById_(auxIds.doneVocabText) || readDriveTextByName_(f.ready0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt");

  appendSysLog_("B4-RESTORE", jobKey, "⏪ Khôi phục 100% bản gốc bất biến từ Drive B3_AI_LISTS.");
  return {
    status: "success",
    jobKey: jobKey,
    wordform: rawWf,
    vocab: rawVoc,
    prep: rawPrep,
    fullOcrText: fullOcr,
    mustText: stripAuxHeader_(mustRaw),
    doneVocabText: stripAuxHeader_(doneRaw),
    b3FolderUrl: f.cand1A ? f.cand1A.getUrl() : ""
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
    var expectedGrade = String(payload.expectedGradeCode || "").trim().toUpperCase();
    if (expectedGrade && job.gradeCode && expectedGrade !== String(job.gradeCode).toUpperCase()) {
      return { status: "error", message: "Từ chối ghi chéo Khối: dữ liệu thuộc " + expectedGrade + " nhưng Job đích thuộc " + job.gradeCode + "!" };
    }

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
    if (payload.boxModelsMap && typeof payload.boxModelsMap === "object") {
      job.boxModelsMap = Object.assign({}, job.boxModelsMap || {}, payload.boxModelsMap);
    }
    job.curationFixedAt = nowMs;
    job.updatedAt = nowMs;
    idx[jobKey] = job;
    saveJobsIndex_(idx);
    if (!payload.silentAutoSync) {
      appendSysLog_("CURATION", jobKey, "💾 Đã CHỐT FIX 3 khung (WF/Vocab/Prep) lên Drive — sẵn sàng nạp Trạm Trả Bài!");
    }

    return { status: "success", jobKey: jobKey, curationFixedAt: nowMs, savedAtVN: getVietnamTimeNowStr_(), boxModelsMap: job.boxModelsMap || {} };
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
  var ocrEx = String(payload.fullOcrExcerpt || "").slice(0, 6000);

  var prompt =
    getServerRulePromptBlock_("all", gradeCode, targetCeiling) +
    "VAI TRÒ: Chuyên gia ngôn ngữ Tiếng Anh THCS Việt Nam (Khối " + gradeCode + " — Trần: " + targetCeiling + ").\n" +
    "NHIỆM VỤ (SP-06): Bổ sung ĐẦY ĐỦ 100% các từ MUST bị thiếu sau đây (KHÔNG BỎ SÓT DÙ CHỈ 1 TỪ):\n" +
    missingWords.join(", ") + "\n\n" +
    "PHÂN LOẠI CHÍNH XÁC VÀO ĐÚNG 3 THẺ `[WF]`, `[VOCAB]`, `[PREP]` (chỉ xuất thẻ nào có từ, KHÔNG lời chào, KHÔNG code block):\n" +
    "[WF] (chỉ đưa vào nếu là từ gốc 1 từ giàu phái sinh >=3 dạng N/V/ADJ/ADV)\n" +
    "ROOT* [Nạp MUST*] (pos) /IPA/ — [C/U nếu là danh từ] nghĩa tiếng Việt\n" +
    "   - Phát sinh: deriv1 (pos), deriv2 (pos), deriv3 (pos)\n" +
    "   - Đồng nghĩa: syn1, syn2\n" +
    "   - Trái nghĩa: ant1, ant2\n" +
    "   - Ví dụ: Simple A1-A2 sentence (8-12 words, explicit S+V) with ROOT*. [Dịch VN]\n\n" +
    "[VOCAB] (LUẬT CỨNG 100% COLLOCATION 2–3 TỪ — CẤM TUYỆT ĐỐI TỪ ĐƠN 1 TỪ! Nếu từ MUST gốc là 1 từ đơn, BẮT BUỘC ghép thành collocation 2–3 từ tự nhiên giữ nguyên mặt từ MUST + đặt * cuối cụm, ghép nguyên mặt từ MUST thành cụm 2–3 từ tự nhiên + đặt 1 dấu * cuối cụm)\n" +
    "COLLOCATION 2-3 WORDS* [Nạp MUST*] (pos) /IPA/ — nghĩa tiếng Việt\n" +
    "   - Đồng nghĩa: syn1, syn2\n" +
    "   - Trái nghĩa: ant1, ant2\n" +
    "   - Ví dụ: Simple A1-A2 sentence (8-12 words, explicit S+V) with COLLOCATION*. [Dịch VN]\n\n" +
    "[PREP] (CHỈ đưa vào nếu là cụm giới từ/phrasal verb thật; bắt buộc BE trước tính từ/P2 và CHỈ viết IN HOA BE + giới từ/tiểu từ + * cuối cụm)\n" +
    "phrase PREP* [Nạp MUST*] /IPA/ — nghĩa tiếng Việt\n" +
    "   - Đồng nghĩa: syn1, syn2\n" +
    "   - Trái nghĩa: ant1, ant2\n" +
    "   - Ví dụ: Simple A1-A2 sentence (8-12 words, explicit S+V) with phrase PREP*. [Dịch VN]" +
    (ocrEx ? ("\n\n=== NGỮ CẢNH OCR CỦA UNIT ===\n" + ocrEx) : "");

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "deep", prompt, 8192, buildServerAiOpts_(payload, { preferGroq: false }));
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
    getServerRulePromptBlock_("voc", gradeCode, targetCeiling) +
    "VAI TRÒ: Chuyên gia biên soạn từ vựng luyện thi THCS/HSG (" + gradeCode + " ➔ trần " + targetCeiling + ").\n" +
    "NHIỆM VỤ: NÂNG CẤP & HOÀN THIỆN DANH SÁCH VOCABULARY CHUẨN 100% COLLOCATION 2–3 TỪ (đúng 50 cụm chia 3 Theme TIẾNG ANH THUẦN 17/17/16):\n" +
    "1. LUẬT COLLOCATION 2–3 TỪ (BẮT BUỘC 100%): MỌI mục PHẢI ở dạng **Collocation / Cụm cố định 2–3 từ nguyên mẫu** (Adj+N, N+N, V0+N — CẤM từ đơn, CẤM >3 từ, CẤM lặp từ gốc nội dung giữa các cụm).\n" +
    "2. BẢO TOÀN 100% TỪ MUST (*): Mọi từ có dấu `*` trong danh sách hiện tại (và trong MUST) PHẢI giữ nguyên mặt từ khóa + dấu `*` ở cuối (nếu nâng từ đơn MUST lên collocation thì giữ nguyên mặt từ MUST bên trong cụm và đặt `*` cuối cụm).\n" +
    "3. CẤM TRÙNG 100%: TUYỆT ĐỐI KHÔNG lặp bất kỳ từ nào trong DONE_VOCAB hoặc danh sách Word Form / Prep đã chọn.\n" +
    "4. Bù thêm các collocation sát ngữ cảnh Unit (từ trích đoạn OCR bên dưới) để đạt đủ đúng 50 cụm 2–3 từ cân bằng (Danh/Cụm danh từ ~45%, Tính từ ~25%, Cụm động từ/hành động ~30%). Sắp xếp ABC trong từng Chủ đề.\n" +
    "5. Định dạng chuẩn (KHÔNG lời chào, KHÔNG câu hỏi kết):\n" +
    "THEME 1: [ENGLISH THEME NAME IN ALL CAPS]\n" +
    "1. <2_TO_3_WORD_COLLOCATION>* (pos) /<IPA>/ — <Nghĩa tiếng Việt>\n" +
    "   - Đồng nghĩa: <2 từ đồng nghĩa tiếng Anh>\n" +
    "   - Trái nghĩa: <2 từ trái nghĩa hoặc để trống>\n" +
    "   - Ví dụ: <Câu 8–12 từ A1-A2 đủ S+V chứa cụm từ khóa>. [<Dịch tiếng Việt>]\n\n" +
    "=== DANH SÁCH VOCAB HIỆN TẠI CẦN NÂNG CẤP ===\n" + curVocab + "\n\n" +
    "=== TỪ BẮT BUỘC (MUST) ===\n" + (mustText || "(Không có)").slice(0, 2500) + "\n\n" +
    "=== CẤM LẶP (WORD FORM & PREP ĐÃ CHỌN) ===\n" + (excludeOther || "(Không có)").slice(0, 2500) + "\n\n" +
    "=== CẤM LẶP (DONE_VOCAB) ===\n" + (doneText || "(Không có)").slice(0, 3000) + "\n\n" +
    (ocrExcerpt ? ("=== NGỮ CẢNH OCR GỐC CỦA UNIT ===\n" + ocrExcerpt) : "");

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "deep", prompt, 16384, buildServerAiOpts_(payload, { fastFail: true, maxTotalMs: 55000 }));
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
      "     - Ví dụ: Complete simple A1-A2 sentence (8-12 simple A1-A2 words (fun/interesting/informative), explicit Subject + Verb) with ROOT_WORD*. [Dịch tiếng Việt]\n" +
      "- BẮT BUỘC ghi `[C]`/`[U]`/`[C/U]` LIỀN TRÊN CÙNG 1 DÒNG với nghĩa tiếng Việt (VD: `POPULARITY* (n) /ˌpɒpjuˈlærəti/ — [U] sự phổ biến, sự được ưa chuộng`).\n" +
      "- Phát sinh: BẮT BUỘC điền ĐẦY ĐỦ tất cả dạng từ CÙNG GỐC HÌNH THÁI phổ biến (N, V, ADJ, ADV + trái nghĩa tiền tố un-/in-/im-/dis-... nếu thông dụng). TUYỆT ĐỐI KHÔNG đưa từ đồng nghĩa khác gốc vào dòng Phát sinh; KHÔNG gắn dấu `*` cho từ phát sinh.\n" +
      "- Sắp xếp toàn bộ theo thứ tự ABC và đánh số lại sạch `1., 2., 3...`.";
  } else if (boxType === "voc") {
    specificRules =
      "LOẠI KHUNG: **2️⃣ VOCABULARY (TỪ VỰNG CHỦ ĐỀ)**.\n" +
      "- Giữ nguyên cấu trúc 3 CHỦ ĐỀ (`THEME 1: [ENGLISH]`, `THEME 2: [ENGLISH]`, `THEME 3: [ENGLISH]` — 100% PURE ENGLISH, ZERO VIETNAMESE!). Từ khóa viết IN HOA (giữ nguyên `*` nếu là MUST).\n" +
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
      "- QUY TẮC VIẾT HOA TUYỆT ĐỐI: CHỈ viết IN HOA duy nhất GIỚI TỪ / TIỂU TỪ mục tiêu trong cụm & câu ví dụ (khuôn: `BE <adj> <PREP>`, `<verb> <PARTICLE>`), tất cả các chữ khác trong cụm viết thường 100%.\n" +
      "- MỌI mục BẮT BUỘC đủ 4 dòng hoàn chỉnh:\n" +
      "  1. phrase PREP* /IPA/ — Nghĩa tiếng Việt\n" +
      "     - Đồng nghĩa: syn1, syn2\n" +
      "     - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
      "     - Ví dụ: Short natural sentence with phrase PREP*. [Dịch tiếng Việt]\n" +
      "- Sắp xếp ABC và đánh số lại `1., 2., 3...` trong từng nhóm A và B.";
  }

  var prompt =
    getServerRulePromptBlock_(boxType, gradeCode, targetCeiling) +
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

  var aiRes = callGeminiWithRotation_(payload.apiKeys || [], "deep", prompt, 20480, {
    fastFail: true,
    noThink: false,
    preferStableFast: false,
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
    if (/^[-•*]?\s*(?:đồng nghĩa|trái nghĩa|ví dụ|dễ\s*nhầm|confus(?:ing|ion|ed)?|syn|ant|ex|s|a)\s*:/i.test(t)) return;
    if (/^[-•*]?\s*phát sinh\s*:/i.test(t)) {
      if (kind === "wordform") kept.push("   " + t.replace(/^[-•*]\s*/, "- "));
      return;
    }
    if (/^\s+[-•]/.test(line)) return;
    var compactLine = t.replace(/\s*\(\d+\s*(?:x|lần)[^)]*\)/gi, "").replace(/\s*\[(?:Bù[^\]]*|Nạp\s*MUST\*?)\]/gi, "").replace(/\s*\/[^\/\n]{2,55}\/\s*/g, " ").replace(/\s{2,}/g, " ").trim();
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
      "- Cột D: đáp án tiếng Anh tương ứng. Nếu là collocation/cụm nhiều từ thì **động từ/từ nối viết thường + TỪ KHÓA CHÍNH VIẾT HOA** (khuôn: `<verb/modifier lowercase> <MAIN_KEYWORD_ALL_CAPS>*`); nếu là 1 từ đơn thì viết IN HOA (`<WORD_ALL_CAPS>*`).\n" +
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
  var HEADER = "Unit\tThể loại\tTừ gốc / Tiếng Việt\tĐáp án (Quy tắc điền)\tCâu hỏi Ngữ pháp - Nếu là vocab thì bỏ trống\tNghĩa VN\tBẫy Dễ Nhầm & Ví Dụ";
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

  var extractConfuseMapGs_ = function(rawBlock) {
    var map = {};
    var curKey = "";
    String(rawBlock || "").replace(/\r\n/g, "\n").split("\n").forEach(function(ln) {
      var t = ln.trim();
      if (!t || /^===|^---|^(?:chủ đề|theme|a\.|b\.|nhóm)/i.test(t)) return;
      if (/^[-•*]?\s*(?:dễ\s*nhầm|confus(?:ing|ion|ed)?)\s*:/i.test(t) && curKey) {
        var body = t.replace(/^[-•*]?\s*(?:dễ\s*nhầm|confus(?:ing|ion|ed)?)\s*:\s*/i, "")
          .replace(/^\[?\s*(?:⚠️|⚡)?\s*(?:DỄ\s*NHẦM|BẪY)\s*:\s*/i, "")
          .replace(/\]\s*$/, "").trim();
        if (body) {
          var serialized = body.split(/\s*\|\s*/).map(function(seg) {
            var sp = seg.trim().split(/\s*(?:→|->|=>)\s*/);
            var h = (sp[0] || "").trim();
            var ex = sp.slice(1).join(" → ").replace(/[\t\r\n]+/g, " ").trim();
            var mh = h.match(/^([^(\n]+?)\s*\(([^)]+)\)\s*$/);
            var term = mh ? mh[1].trim().toUpperCase() : h.toUpperCase();
            var mean = mh ? mh[2].trim() : "";
            return term + " :: " + mean + " :: " + ex;
          }).filter(Boolean).join(" || ");
          if (serialized) {
            map[curKey] = serialized;
            map[curKey.replace(/^be\s+/, "")] = serialized;
          }
        }
        return;
      }
      if (/^[-•*]?\s*(?:phát sinh|đồng nghĩa|trái nghĩa|ví dụ|syn|ant|ex|s|a)\s*:/i.test(t) || /^\s+[-•]/.test(ln)) return;
      var head = t.replace(/^\d+[.)]\s*/, "").split(/[—–|\/(]/)[0].replace(/\*/g, "").replace(/\[[^\]]+\]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
      if (head && /[a-z]{2,}/.test(head)) curKey = head;
    });
    return map;
  };
  var wfConfMapGs = extractConfuseMapGs_(payload.selectedWordform || "");
  var prepConfMapGs = extractConfuseMapGs_(payload.selectedPrep || "");
  allRows.forEach(function(r) {
    var colG = "";
    if (r.type === "wordform") {
      var rk = String(r.cols[2] || "").replace(/\*/g, "").trim().toLowerCase();
      colG = wfConfMapGs[rk] || "";
    } else if (r.type === "prep") {
      var ans = String(r.cols[3] || "").replace(/\*/g, "").trim();
      var fullP = String(r.cols[2] || "").replace(/\*/g, "").replace(/\.{2,}/g, ans).replace(/\s+/g, " ").trim().toLowerCase();
      colG = prepConfMapGs[fullP] || prepConfMapGs[fullP.replace(/^be\s+/, "")] || "";
    }
    r.cols.push(colG);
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

function buildServerAiOpts_(payload, extraOpts) {
  var base = {};
  if (extraOpts && typeof extraOpts === "object") {
    Object.keys(extraOpts).forEach(function(k) { base[k] = extraOpts[k]; });
  }
  var pref = String((payload && payload.preferredModel) || base.preferredModel || "").trim();
  if (pref) base.preferredModel = pref;
  return base;
}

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
  // V10.7.0 MODEL-FIRST, KEY-ROTATION-SECOND SERVER ROUTER (1:1 PARITY WITH FRONTEND!)
  var rotOffset = (keyObjs[0] && keyObjs[0].pinFirst) ? 0 : (Number(cache.get("ELT_V2_KEY_ROT_OFFSET") || 0) % Math.max(1, keyObjs.length));
  var liveRanked = rankGeminiModels_(cachedDiscovered);
  var safeBackups = (tier === "deep" && !opts.preferStableFast)
    ? ["gemini-3-flash-preview", "gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.1-pro-preview"]
    : ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-3.5-flash-lite"];
  var globalModelOrder = [];
  var addServerModel = function(m, isForced) {
    if (!m || m.indexOf("groq:") === 0 || globalModelOrder.indexOf(m) !== -1) return;
    if (!isForced && (cache.get("ELT_V2_DEAD_MODEL_" + m) || cache.get("ELT_V2_BUSY_MODEL_" + m))) return;
    globalModelOrder.push(m);
  };
  if (forcedPrefModel && forcedPrefModel.indexOf("groq:") !== 0) addServerModel(forcedPrefModel, true);
  keyObjs.forEach(function(ko) {
    if (tier === "deep" && !opts.preferStableFast && ko.deepModel) addServerModel(ko.deepModel);
    if (ko.fastModel) addServerModel(ko.fastModel);
  });
  safeBackups.forEach(addServerModel);
  (opts.preferStableFast ? liveRanked.fastCandidates : liveRanked.deepCandidates).slice(0, 4).forEach(addServerModel);
  if (!globalModelOrder.length) globalModelOrder = ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-3.5-flash-lite"];
  if (fastFail && globalModelOrder.length > 5) globalModelOrder = globalModelOrder.slice(0, 5);

  for (var mIdx = 0; mIdx < globalModelOrder.length; mIdx++) {
    if (mIdx > 0 && (Date.now() - reqStartMs) > maxTotalMs) {
      errorsSummary.push("TimeBudget(" + Math.round((Date.now() - reqStartMs) / 1000) + "s)");
      break;
    }
    var curModel = globalModelOrder[mIdx];
    var isCurrentForcedPref = Boolean(forcedPrefModel && curModel === forcedPrefModel);
    if (!isCurrentForcedPref && (cache.get("ELT_V2_DEAD_MODEL_" + curModel) || cache.get("ELT_V2_BUSY_MODEL_" + curModel))) continue;
    var modelAbortedGlobally = false;
    var model503Count = 0;
    var max503BeforeDowngrade = Math.min(3, Math.max(1, keyObjs.length));

    for (var step = 0; step < keyObjs.length && !modelAbortedGlobally; step++) {
      if ((step > 0 || mIdx > 0) && (Date.now() - reqStartMs) > maxTotalMs) {
        errorsSummary.push("TimeBudget(" + Math.round((Date.now() - reqStartMs) / 1000) + "s)");
        break;
      }
      var i = (rotOffset + step) % keyObjs.length;
      var kObj = keyObjs[i];
      var keyTail = kObj.key.slice(-10);
      var cdKey = "ELT_V2_KEY_CD_" + keyTail;
      if (cache.get(cdKey)) continue;
      if (cache.get("ELT_V2_KM_CD_" + keyTail + "_" + curModel)) continue;
      var isV = kObj.key.indexOf("AQ.") === 0;
      if (isV && /latest/i.test(curModel)) continue;

      var epOrder = [];
      if (kObj.endpointType) epOrder.push(kObj.endpointType);
      if (!fastFail || !kObj.endpointType) {
        ["aistudio", "vertex", "vertex_v1beta1"].forEach(function(ep) {
          if (epOrder.indexOf(ep) === -1) epOrder.push(ep);
        });
      }
      var useNoThink = Boolean(opts.noThink) && !/gemini-2\.0/i.test(curModel);

      var ep404Count = 0;
      for (var eIdx = 0; eIdx < epOrder.length; eIdx++) {
        var curEp = epOrder[eIdx];
        if (curEp !== "aistudio" && /latest/i.test(curModel)) continue;
        if (cache.get("ELT_V2_DEAD_EP_MODEL_" + curEp + "_" + curModel)) { ep404Count++; continue; }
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
            var minOutChars = (typeof opts.minChars === "number") ? opts.minChars : 2;
            if (outText.length >= minOutChars) {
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
            break;
          }
          var errMsg = (data.error && data.error.message) ? data.error.message : ("HTTP " + code);
          errorsSummary.push("K#" + (kObj.uiIndex + 1) + "(" + curModel + "):" + errMsg.slice(0, 50));
          if (code === 404 || /no longer available|not found|deprecated|is not supported/i.test(errMsg)) {
            cache.put("ELT_V2_DEAD_EP_MODEL_" + curEp + "_" + curModel, "1", 3600);
            ep404Count++;
            if (eIdx < epOrder.length - 1) continue;
            if (ep404Count >= epOrder.length) {
              cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 900);
            }
            break;
          }
          if (/free\s*tier\s*is\s*not\s*available/i.test(errMsg)) {
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 600);
            break;
          }
          if (code === 503 || /high\s*demand|overloaded|unavailable|temporarily/i.test(errMsg)) {
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 45);
            model503Count++;
            if (model503Count >= max503BeforeDowngrade) {
              modelAbortedGlobally = true;
            }
            break;
          }
          if (code === 429 || /quota|RESOURCE_EXHAUSTED|rate\s*limit/i.test(errMsg)) {
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 65);
            break;
          }
          if (code >= 500 || /deadline|timeout|INTERNAL/i.test(errMsg)) {
            cache.put("ELT_V2_KM_CD_" + keyTail + "_" + curModel, "1", 45);
            break;
          }
          if (code === 403 || /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED|SERVICE_BLOCKED/i.test(errMsg)) {
            cache.put(cdKey, "1", 180);
            break;
          }
          if (elapsedSingle > 30000) {
            cache.put(cdKey, "1", 90);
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
  var t = String(rawText || "").replace(/\r\n/g, "\n").replace(/^\s*(?:🤖|⚡|🔄)?\s*Chạy\s*\/\s*Chạy\s*Lại\s*Part\s*Này[^\n]*$/gim, "").replace(/Chào các bạn,\s*thầy(?:\s+Tiến)?\s+đã soạn xong bộ bài tập biến đổi câu\s*\(Sentence Transformation\)\s*bám sát\s*([^.\n]+)\.[^\n]*/gi, "Chào các bạn, thầy Tiến đã soạn xong bộ bài tập biến đổi câu (Sentence Transformation) bám sát $1. Các bạn nhớ học bài + làm bài luyện tập để đạt kết quả tốt nhất nha.").trim();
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
      var isThemeRow = (partNum === 3 && /(?:chủ đề|theme)\s*\d*/i.test(cells[0] || "") && cells.slice(1).every(function(x) { return !x; }));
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
    t = t.replace(/=>\s*(?:-{4,}|_{3,}|\.{4,})/g, "=> _________");
    t = t.split("\n").map(function(ln) {
      if (/=>\s*_{3,}\s*(?:→|->)\s*/.test(ln)) {
        return ln.replace(/\s*=>\s*_{3,}\s*(?:→|->)\s*/, " → ").replace(/\s*$/, " => _________");
      }
      return ln;
    }).join("\n");
    // V7.9: Chuẩn hóa nhánh đẹp cân đối ├── / └── (chuẩn 2 gạch đẹp mắt) + bỏ trục ngoài trước [CHỦ ĐỀ ...] & [IN]/[TO]... + IN HOA từ phát sinh!
    t = t.split("\n").map(function(ln) {
      var s = ln.replace(/├(?:─*)\s+/g, "├── ").replace(/└(?:─*)\s+/g, "└── ");
      if (/^[├└]─*\s*\*{0,2}\[(?:CHỦ ĐỀ|THEME|IN|TO|AT|ON|OF|FOR|FROM|WITH|BY|ABOUT|INTO|OUT|UP|DOWN|OFF|OVER|AFTER|THROUGH|PHRASAL VERBS)[^\]]*\]\*{0,2}\s*$/i.test(s.trim())) {
        s = s.trim().replace(/^[├└]─*\s*/, "");
      }
      s = s.replace(/^(\s*(?:│\s*)*[├└]──\s+)([a-zA-Z][a-zA-Z'-]{1,28})(\s*\((?:n|v|adj|adv|n\/v|v\/n|c|u)\))/i, function(full, pfx, w, pos) {
        return pfx + w.toUpperCase() + pos;
      });
      return s;
    }).join("\n");
  }
  if (partNum === 7) {
    t = t.replace(/\(\s*USE\s*:\s*([^)]+)\)/gi, "($1)").replace(/\(([A-Z0-9][A-Z0-9\s'-]{0,28}?)\s*\|\s*([^()\n]{2,140})\)/g, "($1) [$2]");
    // V7.18.0: Dọn sạch rác prompt + tự động VIẾT HOA IN ĐẬM 100% công thức, cặp dễ nhầm (↔) & cụm cố định (+) ở cả 5 nhánh!
    t = t.replace(/\s*\(MAX ADVANCED[^)]*\)/gi, "")
         .replace(/\s*\(GOM 100%[^)]*\)/gi, "")
         .replace(/I\.\s*MASTER GRAMMAR ASCII MINDMAP TREE/gi, "I. LÝ THUYẾT TRỌNG TÂM")
         .replace(/\/HSG\s*(?:&|và)?\s*Traps/gi, "")
         .replace(/([├└]──?\s*\*{0,2})NHÁNH\s*\d+\s*:\s*/gi, "$1");
    t = t.split("\n").map(function(ln) {
      var s = ln.replace(/├(?:─*)\s+/g, "├── ").replace(/└(?:─*)\s+/g, "└── ").replace(/\/HSG\b/gi, "");
      var mBr = s.match(/^(\s*(?:│\s*)*[├└]──\s+)(.+)$/);
      if (mBr) {
        var pfx = mBr[1];
        var body = mBr[2].replace(/\*{2,}/g, "").trim();
        if (/^CORE\s+FORMULAS/i.test(body)) return pfx + "**CORE FORMULAS**";
        if (/^USES(?:\s*&|,)/i.test(body)) return pfx + "**USES, FUNCTIONS & EXAM SIGNALS**";
        if (/^TRANSFORMATION\s+MATRIX/i.test(body)) return pfx + "**TRANSFORMATION MATRIX**";
        if (/^EXAM\s+TRAPS/i.test(body)) return pfx + "**EXAM TRAPS & CONFUSIONS**";
        if (/^NATURAL\s+EXPRESSIONS/i.test(body)) return pfx + "**NATURAL EXPRESSIONS**";
        if (!/^(?:Ví\s*dụ|Ex\s*:|✗|✓|Lưu\s*ý|Chú\s*ý|Chốt\s*:)/i.test(body)) {
          var mCol = body.match(/^([^:\n]{2,92}:)(\s*[\s\S]*)$/);
          if (mCol) {
            var headU = mCol[1].toUpperCase();
            var tailS = (mCol[2] || "").trim();
            var commaCnt = (tailS.match(/,/g) || []).length;
            if (tailS && commaCnt < 4 && tailS.length <= 95 && /(?:\+|⇔|↔|\bTO-?V\b|\bV-?ING\b|\bV0\b|\bV2\b|\bV3\b|\bWH-|\bTHE\s+FIRST\b|\bIF\b|\bS\s*\+)/i.test(tailS)) {
              return pfx + "**" + headU + " " + tailS.toUpperCase() + "**";
            }
            return pfx + "**" + headU + "**" + (tailS ? (" " + tailS) : "");
          }
          var idxAr = body.indexOf("→");
          if (idxAr > 3) return pfx + "**" + body.slice(0, idxAr).trim().toUpperCase() + "** " + body.slice(idxAr);
          return pfx + "**" + body.toUpperCase() + "**";
        }
      }
      return s;
    }).join("\n");
  }
  if (partNum === 8) {
    t = t.split("\n").filter(function(line) {
      return !/^\s*[│├└─|\-\s]*BaiGiaiDenRoi\.com\s*$/i.test(line);
    }).map(function(line) {
      if (/(?:\|--|^\s*\|?\s*--|^[│├└])/.test(line)) {
        return line
          .replace(/\|\s*Pattern\s*:[^|\n]+/gi, "")
          .replace(/\bPattern\s*:[^|\n]+\|\s*/gi, "")
          .replace(/\bFormula\s*:\s*/gi, "")
          .replace(/\s*\|\s*\|\s*/g, " | ");
      }
      return line;
    }).join("\n");
  }
  if (partNum === 10) {
    t = t.split("\n").filter(function(line) {
      return !/^\s*(?:[-•*#━=\s]*)?GÓC GIẢI MÃ(?:\s+CẤU TRÚC DỄ NHẦM LẪN)?(?:\s*[:—–-]*\s*)?$/i.test(line);
    }).join("\n");
    t = t.replace(/^(AN\s+INTERESTING\s+STORY\s*-\s*)\[([^\]]+)\]$/im, "$1$2");
    t = t.replace(/([A-Z0-9])\*(?=\s*\()/g, "$1");
    t = t.replace(/(?:Quy\s+tắc\s+nhận\s+biết|Nhớ\s+vậy\s+cho\s+dễ\s+nè)\s*:/gi, "Nhớ vầy cho dễ nè:");
    t = t.replace(/\[([A-Z][A-Z0-9\s'-]{1,42})\](?=\s*\()/g, "$1");
    t = t.replace(/(?:\n|^)===\s*(?:TỪ VỰNG MỤC TIÊU|KHO TRUYỆN CŨ|PART\s*[123]\b|NGUỒN\s)[^\n]*[\s\S]*$/i, "");
    t = t.replace(/([^\s(\[])([A-Z]{2,})/g, function(m, prev, word) {
      return /[\u2600-\u27BF\uD83C-\uDBFF\uDC00-\uDFFF]/.test(prev) ? (prev + " " + word) : m;
    });
  }
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

function enforceEightWordExamples_(partNum, tableText, apiKeys, preferredModel) {
  if ([1, 2, 3].indexOf(partNum) === -1) return tableText;
  var longRows = [];
  String(tableText || "").split("\n").forEach(function(ln) {
    if (!isMarkdownTableRow_(ln)) return;
    var cells = ln.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
    if (cells.length < 7 || /^no\.?$|^:?-{2,}:?$/i.test(cells[0])) return;
    var exCell = cells[cells.length - 1] || "";
    var enOnly = exCell.replace(/\[[^\]]*\]/g, "").trim();
    var wCount = enOnly ? enOnly.split(/\s+/).filter(Boolean).length : 0;
    if (wCount < 8 || wCount > 12 || !/^[A-Z][a-z]+\s+/.test(enOnly)) longRows.push(ln);
  });
  if (longRows.length < 4) return tableText;
  try {
    var fixP = "Rewrite ONLY the English example sentence in the LAST column of these Markdown table rows to 8-12 simple A1-A2 everyday words (fun, interesting, or informative — ZERO hard/long surrounding words so learners focus 100% on the target keyword) forming a COMPLETE, LOGICAL grammatical sentence with explicit Subject + Verb (S + V — ZERO noun fragments, ZERO subjectless imperatives like 'Give it...' or 'Make a...', ZERO participle fragments like 'Interpreted...'), keeping the EXACT UPPERCASE keyword and accurate `[Vietnamese translation]`, preserving ALL other columns identically, NO bold `**` inside cells:\n" + longRows.slice(0, 35).join("\n");
    var rSh = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 2), "fast", fixP, 8192, buildServerAiOpts_({ preferredModel: preferredModel }, { fastFail: true, preferStableFast: true, noThink: true, noContinue: true, preferGroq: false }));
    var repMap = {};
    sanitizeStage5TextG2_(partNum, rSh.text).split("\n").forEach(function(rl) {
      if (!isMarkdownTableRow_(rl)) return;
      var cs = rl.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
      if (cs.length >= 7) repMap[(cs[0] + "|" + cs[1]).toLowerCase()] = rl;
    });
    if (Object.keys(repMap).length) {
      return String(tableText || "").split("\n").map(function(ln) {
        if (!isMarkdownTableRow_(ln)) return ln;
        var cs = ln.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
        var k = (cs[0] + "|" + cs[1]).toLowerCase();
        return repMap[k] || ln;
      }).join("\n");
    }
  } catch (eSh) {}
  return tableText;
}

function enforceUniqueSemanticEmojisP10_(part8AText) {
  var fallbackPool = [
    "🔓","🎨","👨‍👩‍👧‍👦","⏳","🤝","🏛️","🧭","📜","⚔️","🛡️","🔥","🌊","🌿","🎯","⚡",
    "💎","🏔️","🔔","🎭","🛶","🌙","☀️","🦅","🥁","👑","✨","⛩️","👘","🎐","🏮",
    "🐉","📚","📝","💡","🔑","🚀","🌍","🏡","🍲","⚖️","🎓","💼","📱","🎧","🧩",
    "🪜","🌉","⚙️","🧲","🔭","🧪","🌱","🕊️","🛡️","🎪","🏆","⏰","📌","🗺️","🪙"
  ];
  var bannedGeneric = { "🛑": 1, "⛔": 1, "🚫": 1, "🐒": 1 };
  var kwHints = [
    [/BREAK\s+INTO|LOCK|PRIVACY|PROTECT|SECRET/i, "🔐"],
    [/DYE|FABRIC|PAINT|COLOR|ART/i, "🎨"],
    [/EXTENDED\s+FAMILY|NUCLEAR\s+FAMILY|HOUSEHOLD|PARENT|FAMILY/i, "👨‍👩‍👧‍👦"],
    [/GENERATION|TIME|DEADLINE|FAST-PACED|AGE|ANCIENT/i, "⏳"],
    [/BOND|COMMUNITY|CLOSE-KNIT|TEAM|PROMISE|TOGETHER/i, "🤝"],
    [/TEMPLE|MONK|PAGODA|SHRINE|HERITAGE|TRADITION|CUSTOM/i, "⛩️"],
    [/FOOD|DISH|DIET|EAT|FRIED|MEAL|FUEL/i, "🍲"],
    [/LEARN|EDUCATION|STUDY|NOTE|MEMORIS|WORD|SCHOOL/i, "📚"],
    [/DEVICE|ONLINE|VIRTUAL|COMMUNICATION|ACCESS|INFO/i, "💻"],
    [/RURAL|ECO|NATURE|BUFFALO|HORSE|CART/i, "🌿"],
    [/BUILDING|HIGH-RISE|CITY|URBAN/i, "🏙️"],
    [/OPPORTUNITY|SEIZE|TREND|POPULAR|PERFORMER|DANCE/i, "🎯"],
    [/DEMOCRAT|EQUAL|VOTE|RIGHT|FAIR/i, "⚖️"],
    [/WORK|EMPLOY|CAREER|PROFESSION|PAID/i, "💼"],
    [/TRAVEL|PASS\s+DOWN|FOLLOW|JOURNEY|WAY/i, "🧭"]
  ];
  var used = {};
  var poolIdx = 0;
  var pickFresh = function(kw) {
    for (var i = 0; i < kwHints.length; i++) {
      if (kwHints[i][0].test(kw) && !used[kwHints[i][1]]) {
        used[kwHints[i][1]] = true;
        return kwHints[i][1];
      }
    }
    while (poolIdx < fallbackPool.length) {
      var cand = fallbackPool[poolIdx++];
      if (!used[cand]) { used[cand] = true; return cand; }
    }
    return "🔹";
  };
  var emKwRe = /([\u2600-\u27BF\uD83C-\uDBFF][\uDC00-\uDFFF]?(?:\uFE0F|\u200D[\u2600-\u27BF\uD83C-\uDBFF][\uDC00-\uDFFF]?)*)\s+([A-Z][A-Z0-9\s'-]{1,36})(?=\s*\()/g;
  return String(part8AText || "").replace(emKwRe, function(full, em, kw) {
    if (!bannedGeneric[em] && !used[em]) {
      used[em] = true;
      return em + " " + kw;
    }
    return pickFresh(kw) + " " + kw;
  });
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

function auditAndRandomizePhonetics50Q_(p9Rows, p8Text) {
  // Kiểm tra chuẩn 3 âm giống + 1 âm khác & xáo trộn Fisher-Yates có ràng buộc (cân bằng A/B/C/D, cấm 3 câu liền kề giống đáp án, cấm chu kỳ!)
  var parsed = (p9Rows || []).map(function(row, idx) {
    var cells = String(row || "").replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
    if (cells.length !== 5) return { qn: idx + 1, valid31: false, opts: cells.slice(1), raw: row, oddIdx: -1 };
    var qn = parseInt((cells[0].match(/\d+/) || [idx + 1])[0], 10);
    var opts = cells.slice(1, 5);
    var sounds = opts.map(function(o) {
      var m = o.match(/\(([^()]{1,18})\)\s*$/);
      return m ? m[1].toLowerCase().replace(/\s+/g, "") : "";
    });
    var freq = {};
    sounds.forEach(function(s) { if (s) freq[s] = (freq[s] || 0) + 1; });
    var keys = Object.keys(freq);
    var oddIdx = -1;
    var valid31 = (keys.length === 2) && ((freq[keys[0]] === 3 && freq[keys[1]] === 1) || (freq[keys[1]] === 3 && freq[keys[0]] === 1));
    if (valid31) {
      var oddSound = (freq[keys[0]] === 1) ? keys[0] : keys[1];
      oddIdx = sounds.indexOf(oddSound);
    }
    return { qn: qn, valid31: valid31, opts: opts, oddIdx: oddIdx, raw: row };
  });

  // Tạo phân bổ vị trí đáp án mục tiêu cho 50 câu: mỗi chữ A/B/C/D xuất hiện 12-13 lần, cấm 3 câu liền giống nhau!
  var n = parsed.length;
  var targets = [];
  for (var t = 0; t < n; t++) targets.push(t % 4);
  for (var attempt = 0; attempt < 25; attempt++) {
    for (var s = targets.length - 1; s > 0; s--) {
      var r = Math.floor(Math.random() * (s + 1));
      var tmp = targets[s]; targets[s] = targets[r]; targets[r] = tmp;
    }
    var badRun = false;
    for (var c = 2; c < targets.length; c++) {
      if (targets[c] === targets[c - 1] && targets[c] === targets[c - 2]) { badRun = true; break; }
    }
    if (!badRun) break;
  }

  var p9Out = [];
  var p8RowsMap = {};
  var validCount = 0;
  var dist = [0, 0, 0, 0];

  parsed.forEach(function(item, idx) {
    if (!item.opts || item.opts.length !== 4) { p9Out.push(item.raw); return; }
    var order = [0, 1, 2, 3];
    for (var k = 3; k > 0; k--) {
      var rk = Math.floor(Math.random() * (k + 1));
      var tk = order[k]; order[k] = order[rk]; order[rk] = tk;
    }
    if (item.valid31 && item.oddIdx >= 0) {
      validCount++;
      var wantPos = targets[idx];
      var curPos = order.indexOf(item.oddIdx);
      if (curPos !== -1 && curPos !== wantPos) {
        var sw = order[wantPos]; order[wantPos] = order[curPos]; order[curPos] = sw;
      }
      dist[wantPos]++;
    }
    var newP9Opts = order.map(function(oi) { return item.opts[oi]; });
    var newP8Opts = newP9Opts.map(function(o) { return o.replace(/\s*\([^()]{1,18}\)\s*$/, "").trim(); });
    p9Out.push("| Q" + item.qn + " | " + newP9Opts.join(" | ") + " |");
    p8RowsMap[item.qn] = "| Q" + item.qn + " | " + newP8Opts.join(" | ") + " |";
  });

  // Đồng bộ chính xác thứ tự A/B/C/D đã xáo vào lại PART_8.txt để P8 và P9 khớp 100%!
  var syncedP8 = String(p8Text || "").split("\n").map(function(ln) {
    var mL = ln.trim().match(/^\|\s*\*{0,2}Q?(\d{1,2})\.?\*{0,2}\s*\|[^|\n]+\|[^|\n]+\|[^|\n]+\|[^|\n]+\|$/i);
    if (mL) {
      var qn = parseInt(mL[1], 10);
      if (p8RowsMap[qn]) return p8RowsMap[qn];
    }
    return ln;
  }).join("\n");

  return { p9Rows: p9Out, syncedP8Text: syncedP8, valid31Count: validCount, dist: dist };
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
// =========================================================================================
// V10.10.7 EMBEDDED FULL V9.8 ZERO-COMPROMISE ENGINE (100% 1:1 PARITY WITH FRONTEND!)
// Auto-synced verbatim from v91/v91_meta_prompt_engine.js — ZERO drift between FE and BE!
// =========================================================================================
var ELT_V95_ENGINE_GAS_ = (function () {
  var _host = {};
  (function (window) {
/**
 * ============================================================================
 * ELT STUDIO 2027 - V9.8 ZERO-COMPROMISE MASTER (UNIFORM VOCAB + FULL-MEANING ABSTRACT METAPHORS + RAW 1-BIT STORY + ZERO ROL-TYPO + ANTI-FAKE PREP TRAPS)
 * Zero-dependency, 100% deterministic assembly (0 AI calls, ~0.05s execution).
 * V9.6 Breakthrough Upgrades:
 *  1. PREP DUAL-BADGE TRAP SYSTEM: For phrases with an exam confusion trap:
 *     - MAIN target prep = SOLID JET-BLACK RECTANGULAR FRAME (■) with GIANT WHITE text
 *       (100% illustrated by the manga artwork!)
 *     - TRAP bonus prep  = HOLLOW WHITE OVAL/CIRCLE PILL (◯) with crisp 2.2pt black outline
 *       & bold black text beside it (~80% height, reminder ONLY — NOT drawn in artwork!)
 *     - Compact English legend "■ MAIN (SHOWN)  |  ◯ TRAP (CHECK)" in empty middle-bar right!
 *  2. ANTI-TYPO BRAND URL LOCK: Explicit 'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M' (ends in I, NEVER L!)
 *  3. PURE INK-GEOMETRY SHUT LAUGHING ARCHES ('^ ^') FOR MR. TIEN (eliminates 'eyes' token
 *     trigger inside round glasses -> fixes P10/P11, Prep & WF staring dot-pupil regressions!)
 *  4. STORY ERA-ADAPTER + 12 UNIQUE SFX LOCK (adapts modern keywords like SCUBA DIVING into
 *     story-era visuals; guarantees 12 distinct SFX with 0 duplicates!)
 *  5. VOCAB DOUBLE-WIDE 1-LINE COLOSSAL TEXT RULE + WORD FORM 26%-HEIGHT ROOT PILLS!
 * ============================================================================
 */
(function (global) {
  'use strict';

  var MULTI_PARTICLES = [
    'OUT OF', 'DOWN ON', 'AWAY FROM', 'FORWARD TO', 'UP WITH',
    'BACK ON', 'ON WITH', 'INTO', 'ONTO', 'OVER', 'THROUGH',
    'ABOUT', 'AFTER', 'AGAINST', 'ALONG', 'AROUND', 'FROM', 'WITH'
  ];
  var SINGLE_PARTICLES = [
    'OF', 'TO', 'IN', 'ON', 'AT', 'BY', 'FOR', 'UP', 'OFF', 'OUT', 'DOWN', 'AWAY', 'BACK'
  ];

  // Curated Grade 6-9 high-frequency same-base preposition swap traps (strictly 1 primary trap per phrase)
  var BUILTIN_PREP_TRAPS = {
    'BE AMAZED AT': 'BY',
    'BE AMAZED BY': 'AT',
    'BE RESPONSIBLE FOR': 'TO',
    'BE RESPONSIBLE TO': 'FOR',
    'BE KNOWN FOR': 'AS',
    'BE KNOWN AS': 'FOR',
    'BE FAMOUS FOR': 'AS',
    'BE RENOWNED FOR': 'AS',
    'BE AVAILABLE FOR': 'TO',
    'BE EXCITED TO': 'ABOUT',
    'BE EXCITED ABOUT': 'TO',
    'DIFFER FROM': 'IN',
    'BE DIFFERENT FROM': 'IN',
    'BE GOOD AT': 'FOR',
    'BE GOOD FOR': 'AT',
    'BE MADE OF': 'FROM',
    'BE MADE FROM': 'OF',
    'BE IMPORTANT TO': 'FOR',
    'BE IMPORTANT FOR': 'TO',
    'BE COVERED IN': 'WITH',
    'BE COVERED WITH': 'IN',
    'ASK FOR': 'ABOUT',
    'ASK ABOUT': 'FOR',
    'AGREE WITH': 'TO',
    'AGREE TO': 'WITH',
    'DIE OF': 'FROM',
    'DIE FROM': 'OF',
    'DIE OUT': 'OF',
    'DEAL WITH': 'IN',
    'CARE ABOUT': 'FOR',
    'CARE FOR': 'ABOUT',
    'COMPLAIN ABOUT': 'TO',
    'APOLOGIZE FOR': 'TO',
    'APOLOGIZE TO': 'FOR',
    'APPLY FOR': 'TO',
    'APPLY TO': 'FOR',
    'PROTECT FROM': 'AGAINST',
    'RESULT IN': 'FROM',
    'RESULT FROM': 'IN',
    'CONSIST OF': 'IN',
    'TURN OFF': 'ON',
    'TURN ON': 'OFF',
    'TURN UP': 'DOWN',
    'TURN DOWN': 'UP',
    'TURN OUT': 'UP',
    'LOOK AFTER': 'FOR',
    'LOOK AT': 'FOR',
    'LOOK FOR': 'AFTER',
    'FILL IN': 'OUT',
    'TAKE OVER': 'UP',
    'PUT UP WITH': 'OFF',
    'LEAVE FOR': 'FROM',
    'CUT DOWN ON': 'OFF',
    'COME ACROSS': 'UP WITH'
  };

  var POSITIVE_CAMEO_REGEX = /(EDUCAT|TEACH|LEARN|SCHOOL|CLASS|STUDY|PUBLIC|RESPONSIB|ADMIR|DISCOVER|CONTRIB|AWARENESS|FUTURE|PRESERV|PROTECT|SUSTAIN|EXPLOR|EXCITED|AMAZED|TAKE CARE|KNOW|GUIDE|TRAIN|ADVICE|POSSESS TALENT|RAISE AWARENESS)/i;
  var NEGATIVE_CAMEO_REGEX = /(HESITAT|DESTROY|DANGER|HARM|POLLUT|SUFFER|ERUPT|DAMAG|WASTE|RISK|DESERT|RESTRICT|CRISIS|KILL|DIE|LOSS|FEAR|WORR|CONCERNED)/i;

  // Shared Positive-Geometry Mr. Tien Portrait Spec (ZERO "eyes" word inside glasses!)
  var MR_TIEN_PURE_CLOSED_SPEC =
    'VERY CHUBBY, SUPER-PLUMP, IRRESISTIBLY CUTE (\'cung xiu\') ~30-year-old Vietnamese teacher with extra-wide squishy mochi cheeks, adorable soft round double chin, plump round torso, neat short swept-back glossy solid-black hair, thick round black-rimmed glasses where EACH round lens contains ONLY ONE thick joyful upward-curved solid-black ink crescent arch (\'^ ^\' / \'∩ ∩\', squeezed completely shut in pure laughing bliss, with 100% pure blank white space below each black arch inside the lens!), wide beaming smile, PURE-WHITE collared shirt, solid jet-black polka-dot bowtie';

  function cleanToken(str) {
    return String(str || '')
      .replace(/^\s*[\d]+[\.\)\-:]\s*/g, '')
      .replace(/\/[^\/]+\//g, '')
      .replace(/\((?:n|v|adj|adv|phr|prep|pv|n\/v|v\/n)\)/gi, '')
      .replace(/[*•▪►➤]/g, '')
      .replace(/\s*[:=–—-]\s*[\u00C0-\u1EF9].*$/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }

  function sanitizeVocabList(rawItems) {
    var arr = Array.isArray(rawItems) ? rawItems : String(rawItems || '').split(/[\n,|]+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var cleaned = cleanToken(arr[i]);
      if (cleaned && !seen[cleaned]) {
        seen[cleaned] = true;
        out.push(cleaned);
      }
    }
    return out;
  }

  function sanitizeWordFormList(rawFamilies, maxRoots, maxDerivs) {
    maxRoots = maxRoots || 20;
    maxDerivs = maxDerivs || 5;
    var families = [];
    if (Array.isArray(rawFamilies)) {
      for (var i = 0; i < rawFamilies.length; i++) {
        var f = rawFamilies[i] || {};
        var root = cleanToken(f.root || '');
        var rawD = Array.isArray(f.derivatives) ? f.derivatives : String(f.derivatives || '').split(/[,;|]+/);
        var derivs = [];
        for (var j = 0; j < rawD.length && derivs.length < maxDerivs; j++) {
          var d = cleanToken(rawD[j]);
          if (d && d !== root && derivs.indexOf(d) === -1) derivs.push(d);
        }
        if (root && derivs.length > 0) families.push({ root: root, derivatives: derivs });
      }
    } else {
      var lines = String(rawFamilies || '').split(/\n+/);
      for (var k = 0; k < lines.length; k++) {
        var parts = lines[k].split(/->|=>|:/);
        if (parts.length >= 2) {
          var r = cleanToken(parts[0]);
          var ds = parts[1].split(/[,;|]+/).map(cleanToken).filter(function (x) { return x && x !== r; }).slice(0, maxDerivs);
          if (r && ds.length > 0) families.push({ root: r, derivatives: ds });
        }
      }
    }
    return families.slice(0, maxRoots);
  }

  function splitPrepPhrase(rawPhrase) {
    var cleaned = cleanToken(rawPhrase);
    if (!cleaned) return null;

    if (cleaned.indexOf('+') !== -1) {
      var parts = cleaned.split('+');
      var b = parts[0].trim();
      var p = parts.slice(1).join('+').trim();
      if (b && p) return { base: b, prep: p };
    }

    for (var i = 0; i < MULTI_PARTICLES.length; i++) {
      var mp = MULTI_PARTICLES[i];
      if (cleaned.length > mp.length + 1 && cleaned.slice(-(mp.length + 1)) === ' ' + mp) {
        return { base: cleaned.slice(0, -(mp.length + 1)).trim(), prep: mp };
      }
    }
    for (var j = 0; j < SINGLE_PARTICLES.length; j++) {
      var sp = SINGLE_PARTICLES[j];
      if (cleaned.length > sp.length + 1 && cleaned.slice(-(sp.length + 1)) === ' ' + sp) {
        return { base: cleaned.slice(0, -(sp.length + 1)).trim(), prep: sp };
      }
    }
    var words = cleaned.split(' ');
    if (words.length >= 2) {
      return { base: words.slice(0, -1).join(' '), prep: words[words.length - 1] };
    }
    return { base: cleaned, prep: '' };
  }

  /**
   * Extract a clean same-base secondary trap preposition from raw confuse text (e.g., Bước 4 Dễ nhầm / P2)
   * OR fallback to BUILTIN_PREP_TRAPS. Always returns '' if no genuine distinct same-base prep exists.
   */
  function extractTrapPrepForPhrase(base, mainPrep, rawConfuseText) {
    var bUp = cleanToken(base);
    var pUp = cleanToken(mainPrep);
    var fullKey = (bUp + ' ' + pUp).replace(/\s+/g, ' ').trim();
    var coreBase = bUp.replace(/^BE\s+/i, '').trim();

    // 1) Parse explicit confuse text from App data first!
    if (rawConfuseText && coreBase.length >= 2) {
      var src = String(rawConfuseText || '').replace(/\[⚠️\s*DỄ\s*NHẦM\s*:/gi, '').toUpperCase();
      var segments = src.split(/[|;]+/);
      var allParticles = MULTI_PARTICLES.concat(SINGLE_PARTICLES);
      var escCore = coreBase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');

      for (var s = 0; s < segments.length; s++) {
        var seg = segments[s].split(/→|->|\(/)[0].trim();
        if (!seg) continue;
        // Match `(?:BE )?<coreBase> <PARTICLE>`
        var rx = new RegExp('(?:^|\\b)(?:BE\\s+)?' + escCore + '\\s+([A-Z]+(?:\\s+[A-Z]+)?)', 'i');
        var m = seg.match(rx);
        if (m && m[1]) {
          var cand = m[1].trim().toUpperCase();
          // Check longest valid particle match
          for (var pi = 0; pi < allParticles.length; pi++) {
            var pTok = allParticles[pi];
            if (cand === pTok || cand.indexOf(pTok + ' ') === 0) {
              if (pTok !== pUp) return pTok;
            }
          }
        }
      }
    }

    // 2) Fallback to curated high-frequency Grade 6-9 exam traps
    if (BUILTIN_PREP_TRAPS[fullKey] && BUILTIN_PREP_TRAPS[fullKey] !== pUp) {
      return BUILTIN_PREP_TRAPS[fullKey];
    }
    return '';
  }

  function sanitizePrepList(rawItems, enableTraps) {
    var useTraps = enableTraps !== false;
    var arr = Array.isArray(rawItems) ? rawItems : String(rawItems || '').split(/[\n,|]+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var item = arr[i];
      var parsed = null;
      var explicitTrap = '';
      var rawConfuse = '';

      if (item && typeof item === 'object') {
        if (item.base && item.prep) {
          parsed = { base: cleanToken(item.base), prep: cleanToken(item.prep) };
        } else if (item.phrase || item.word) {
          parsed = splitPrepPhrase(item.phrase || item.word);
        }
        explicitTrap = item.trapPrep ? cleanToken(item.trapPrep) : '';
        rawConfuse = item.confuse || '';
      } else {
        parsed = splitPrepPhrase(item);
      }

      if (parsed && parsed.base && parsed.prep) {
        var key = parsed.base + '+' + parsed.prep;
        if (!seen[key]) {
          seen[key] = true;
          var trapPrep = '';
          if (useTraps) {
            trapPrep = explicitTrap || extractTrapPrepForPhrase(parsed.base, parsed.prep, rawConfuse);
            if (trapPrep === parsed.prep) trapPrep = '';
          }
          out.push({ base: parsed.base, prep: parsed.prep, trapPrep: trapPrep });
        }
      }
    }
    return out;
  }

  function itemLabelOf(x) {
    return typeof x === 'string' ? x : (x.root || (x.base + ' + ' + x.prep));
  }

  function detectMrTienCell(items, fallbackIndex) {
    if (!items || !items.length) return '';
    fallbackIndex = fallbackIndex || 0;
    for (var i = 0; i < items.length; i++) {
      var lbl = itemLabelOf(items[i]);
      if (POSITIVE_CAMEO_REGEX.test(lbl) && !NEGATIVE_CAMEO_REGEX.test(lbl)) {
        return lbl;
      }
    }
    for (var j = 0; j < items.length; j++) {
      var lbl2 = itemLabelOf(items[j]);
      if (!NEGATIVE_CAMEO_REGEX.test(lbl2)) {
        return lbl2;
      }
    }
    return itemLabelOf(items[Math.min(fallbackIndex, items.length - 1)]);
  }

  function extractKeywordsInStoryOrder(storyText, rawKeywords) {
    var cleanKws = sanitizeVocabList(rawKeywords || []);
    var storyStr = String(storyText || '');
    if (!storyStr.trim() || !cleanKws.length) {
      return { ordered: cleanKws, matchedCount: 0, totalCount: cleanKws.length };
    }
    var storyUpper = storyStr.toUpperCase();
    var matched = [];
    var unmatched = [];

    for (var i = 0; i < cleanKws.length; i++) {
      var kw = cleanKws[i];
      var esc = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      var rx = new RegExp('\\b' + esc + '(?:S|ES|D|ED|ING)?\\b', 'i');
      var m = storyUpper.match(rx);
      if (m && typeof m.index === 'number') {
        matched.push({ kw: kw, pos: m.index });
      } else {
        var idx = storyUpper.indexOf(kw);
        if (idx !== -1) {
          matched.push({ kw: kw, pos: idx });
        } else {
          unmatched.push(kw);
        }
      }
    }

    matched.sort(function (a, b) { return a.pos - b.pos; });
    var ordered = matched.map(function (x) { return x.kw; }).concat(unmatched);
    return {
      ordered: ordered,
      matchedCount: matched.length,
      totalCount: cleanKws.length
    };
  }

  function describeAlignedZoneGrid(count, rows, preferredSpanLabel) {
    count = Math.max(1, count || 1);
    rows = Math.max(1, rows || 2);
    var cols = Math.max(1, Math.ceil(count / rows));
    var capacity = cols * rows;
    var diff = capacity - count;

    if (diff === 0) {
      return {
        cols: cols,
        rows: rows,
        hasSpan: false,
        spanCellLabel: '',
        spec: cols + ' columns x ' + rows + ' rows = ' + count + ' identical rectangular cells (100% aligned vertical borders)'
      };
    }
    if (diff === 1) {
      var targetSpan = preferredSpanLabel || 'the last cell on the bottom row';
      var spanNote = preferredSpanLabel
        ? ('make the featured cell \'' + preferredSpanLabel + '\' DOUBLE-WIDE spanning 2 columns')
        : ('make the last cell on the bottom row DOUBLE-WIDE spanning 2 columns');
      return {
        cols: cols,
        rows: rows,
        hasSpan: true,
        spanCellLabel: targetSpan,
        spec: cols + ' aligned columns x ' + rows + ' equal-height rows = ' + count + ' cells total (' + spanNote + ' so EVERY vertical grid line aligns 100% cleanly across all rows — ZERO jagged misaligned columns!)'
      };
    }
    var rowCounts = [];
    var rem = count;
    for (var r = 0; r < rows; r++) {
      var rc = Math.ceil(rem / (rows - r));
      rowCounts.push(rc);
      rem -= rc;
    }
    return {
      cols: cols,
      rows: rows,
      hasSpan: true,
      spanCellLabel: '',
      spec: rows + ' equal-height rows (' + rowCounts.map(function (c, idx) { return 'Row ' + (idx + 1) + ': ' + c + ' cells'; }).join('; ') + ' = ' + count + ' cells total, full-width flush alignment)'
    };
  }

  function describeUniformVocabZone(count, rows, zoneName, allowMascotTile) {
    count = Math.max(1, count || 1);
    rows = Math.max(1, rows || 2);
    var cols = Math.max(1, Math.ceil(count / rows));
    var capacity = cols * rows;
    var spare = capacity - count;

    if (spare === 0) {
      return {
        cols: cols,
        rows: rows,
        spare: 0,
        fillerType: '',
        spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' 100% IDENTICAL EQUAL-SIZE rectangular cells (ALL ' + count + ' vocab cells share the EXACT same width & height — ZERO oversized double-wide cells!)'
      };
    }
    if (spare === 1) {
      var fillerType = allowMascotTile ? 'MR_TIEN_MASCOT' : 'UNIT_GOAL_BADGE';
      var fillerDesc = allowMascotTile
        ? 'the 1 remaining equal-size bottom-right slot holds ONE adorable 1-column MR. TIEN MASCOT TILE ("STUDY SMART!" + smiling Mr. Tien + BAIGIAIDENROI.COM)'
        : 'the 1 remaining equal-size bottom-right slot holds ONE clean 1-column "UNIT MASTERED • 100%" Trophy/Star Brand Badge (BAIGIAIDENROI.COM)';
      return {
        cols: cols,
        rows: rows,
        spare: 1,
        fillerType: fillerType,
        spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' 100% IDENTICAL EQUAL-SIZE rectangular cells (' + count + ' uniform vocab cells + ' + fillerDesc + ' — EVERY SINGLE vocab cell has the EXACT SAME width & height, ZERO stretched double-wide vocab cells, 100% aligned vertical grid lines!)'
      };
    }
    // If spare >= 2, pick tighter row/col fit to keep spare <= 1 whenever possible
    var altRows = rows === 3 ? 2 : rows;
    var altCols = Math.max(1, Math.ceil(count / altRows));
    var altCap = altCols * altRows;
    var altSpare = altCap - count;
    if (altSpare <= 1) {
      return describeUniformVocabZone(count, altRows, zoneName, allowMascotTile);
    }
    return {
      cols: cols,
      rows: rows,
      spare: spare,
      fillerType: allowMascotTile ? 'MR_TIEN_MASCOT' : 'UNIT_GOAL_BADGE',
      spec: cols + ' columns x ' + rows + ' rows = ' + capacity + ' IDENTICAL EQUAL-SIZE cells (' + count + ' uniform vocab cells + ' + spare + ' equal-size brand/study badge tile(s) at bottom-right so ALL vocab cells share 100% IDENTICAL width & height!)'
    };
  }

  function computeVocabGrid(n, themedGroups) {
    if (Array.isArray(themedGroups) && themedGroups.length === 3) {
      var g1 = sanitizeVocabList(themedGroups[0]);
      var g2 = sanitizeVocabList(themedGroups[1]);
      var g3 = sanitizeVocabList(themedGroups[2]);
      var total = g1.length + g2.length + g3.length;
      if (total > 0) {
        var rTop = (Math.max(g1.length, g2.length) >= 9) ? 3 : 2;
        var mascotUsed = false;
        var z1Spec = describeUniformVocabZone(g1.length, rTop, 'Theme 1', !mascotUsed);
        if (z1Spec.fillerType === 'MR_TIEN_MASCOT') mascotUsed = true;
        var z2Spec = describeUniformVocabZone(g2.length, rTop, 'Theme 2', !mascotUsed);
        if (z2Spec.fillerType === 'MR_TIEN_MASCOT') mascotUsed = true;
        var z3Spec = describeUniformVocabZone(g3.length, 2, 'Theme 3', !mascotUsed);
        if (z3Spec.fillerType === 'MR_TIEN_MASCOT') mascotUsed = true;

        var spareTotal = z1Spec.spare + z2Spec.spare + z3Spec.spare;
        return {
          mode: 'themed',
          z1: g1, z2: g2, z3: g3,
          topLeftCount: g1.length, topRightCount: g2.length, bottomCount: g3.length,
          gridTopLeft: z1Spec.spec,
          gridTopRight: z2Spec.spec,
          gridBottom: z3Spec.spec,
          hasMascotFillerTile: mascotUsed,
          mascotZone: z1Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 1 bottom-right'
            : (z2Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 2 bottom-right'
            : (z3Spec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '')),
          totalColsDesc: (rTop + 2) + ' equal-height rows (' + total + ' UNIFORM equal-size vocab cells across 3 true Themes: ' + g1.length + ' + ' + g2.length + ' + ' + g3.length + (spareTotal ? (' + ' + spareTotal + ' equal-size Mascot/Brand tile)') : ')'),
          warning: spareTotal > 0
            ? ('Số từ 3 Theme là ' + g1.length + '/' + g2.length + '/' + g3.length + ' -> V9.8 giữ 100% ô từ vựng CÙNG KÍCH THƯỚC ĐỀU NHAU (0 ô nào bị phình to bất thường!) và đặt thẻ Mascot Thầy Tiến vào đúng 1 ô lẻ trống.')
            : null
        };
      }
    }

    if (n >= 32) {
      var tl = 12, tr = 12, bot = n - 24;
      var botSpec = describeUniformVocabZone(bot, 2, 'Bottom', true);
      return {
        mode: 'flat',
        topLeftCount: tl, topRightCount: tr, bottomCount: bot,
        gridTopLeft: '4 columns x 3 rows = 12 100% IDENTICAL rectangular cells',
        gridTopRight: '4 columns x 3 rows = 12 100% IDENTICAL rectangular cells',
        gridBottom: botSpec.spec,
        hasMascotFillerTile: botSpec.fillerType === 'MR_TIEN_MASCOT',
        mascotZone: botSpec.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '',
        totalColsDesc: '5 equal-height rows (' + n + ' UNIFORM equal-size vocab cells)',
        warning: botSpec.spare > 0 ? ('Hiện có ' + n + ' từ -> V9.8 đặt thẻ Mascot Thầy Tiến vào 1 ô lẻ trống để 100% từ vựng bằng kích thước nhau tuyệt đối.') : null
      };
    }
    var perZone = Math.max(1, Math.ceil(n / 3));
    var rem = Math.max(0, n - perZone * 2);
    var mUsed = false;
    var s1 = describeUniformVocabZone(perZone, 2, 'T1', !mUsed); if (s1.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    var s2 = describeUniformVocabZone(perZone, 2, 'T2', !mUsed); if (s2.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    var s3 = describeUniformVocabZone(Math.max(1, rem), 2, 'T3', !mUsed); if (s3.fillerType === 'MR_TIEN_MASCOT') mUsed = true;
    return {
      mode: 'flat',
      topLeftCount: perZone, topRightCount: perZone, bottomCount: rem,
      gridTopLeft: s1.spec,
      gridTopRight: s2.spec,
      gridBottom: s3.spec,
      hasMascotFillerTile: mUsed,
      mascotZone: s1.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 1 bottom-right' : (s2.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 2 bottom-right' : (s3.fillerType === 'MR_TIEN_MASCOT' ? 'Theme 3 bottom-right' : '')),
      totalColsDesc: '4 equal-height rows (' + n + ' UNIFORM equal-size vocab cells)',
      warning: null
    };
  }

  function computeWordFormGrid(n) {
    if (n >= 17) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 5, rows: 4, warning: n !== 20 ? ('Hiện có ' + n + ' gốc (V9.8 tự căn lưới 5x4 không lệch cột).') : null };
    if (n >= 13) return { formula: describeAlignedZoneGrid(n, 4, '').spec, cols: 4, rows: 4, warning: n !== 16 ? ('Hiện có ' + n + ' gốc (V9.8 tự căn lưới 4x4).') : null };
    return { formula: describeAlignedZoneGrid(n, 3, '').spec, cols: 4, rows: 3, warning: null };
  }

  function computePrepGrid(prepCount, pvCount, mrTienCell) {
    var mrInTop = mrTienCell && prepCount % 2 === 1;
    var mrInBot = mrTienCell && pvCount % 2 === 1;
    var topSpec = describeAlignedZoneGrid(prepCount, 2, mrInTop ? mrTienCell : '');
    var botSpec = describeAlignedZoneGrid(pvCount, 2, mrInBot ? mrTienCell : '');
    return {
      gridTop: topSpec.spec,
      gridBottom: botSpec.spec,
      topCols: topSpec.cols,
      botCols: botSpec.cols,
      warning: (topSpec.hasSpan || botSpec.hasSpan)
        ? ('Số cụm lẻ (' + prepCount + ' Prep / ' + pvCount + ' PV) -> V9.8 tự mở rộng 1 ô thành rộng 2 cột để đường kẻ dọc thẳng tắp 100%.')
        : null
    };
  }

  // ==========================================================================
  // BUILDER 1: VOCABULARY (V9.6 MAX-SCALE + ANTI-TYPO BRAND + 1-LINE DOUBLE-WIDE)
  // ==========================================================================
  function buildVocabMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: VOCABULARY';
    var sec1 = cfg.section1 || '// SECTION 1';
    var sec2 = cfg.section2 || '// SECTION 2';
    var sec3 = cfg.section3 || '// SECTION 3';
    var meaningMap = cfg.meaningMap || {};

    var grid, z1, z2, z3, items;
    if (Array.isArray(cfg.themedGroups) && cfg.themedGroups.length === 3) {
      grid = computeVocabGrid(0, cfg.themedGroups);
      z1 = grid.z1; z2 = grid.z2; z3 = grid.z3;
      items = z1.concat(z2, z3);
    } else {
      items = sanitizeVocabList(cfg.items || []);
      grid = computeVocabGrid(items.length, null);
      z1 = items.slice(0, grid.topLeftCount);
      z2 = items.slice(grid.topLeftCount, grid.topLeftCount + grid.topRightCount);
      z3 = items.slice(grid.topLeftCount + grid.topRightCount);
    }

    var useMascotTile = Boolean(grid.hasMascotFillerTile);
    var mrTienCell = useMascotTile
      ? ('DEDICATED 1-COLUMN MASCOT TILE (' + grid.mascotZone + ')')
      : (cfg.mrTienCell || detectMrTienCell(items, Math.min(20, Math.max(0, items.length - 1))));

    var formatVocListWithMeaning = function (arr) {
      return arr.map(function (w) {
        var m = meaningMap[w] || meaningMap[w.toUpperCase()] || '';
        return m ? (w + ' {meaning for visual accuracy ONLY, NEVER print Vietnamese: ' + m + '}') : w;
      }).join('\n  - ');
    };

    var mrTienRuleLine = useMascotTile
      ? ('- DEDICATED EQUAL-SIZE MR. TIEN MASCOT TILE (IN THE 1 SPARE SLOT AT ' + grid.mascotZone.toUpperCase() + ' — SO ALL ' + items.length + '/' + items.length + ' VOCAB WORDS KEEP THEIR OWN DEDICATED FULL-MEANING ILLUSTRATION AND 100% IDENTICAL CELL SIZE!): Fill that 1 equal-size rectangular cell with bold top text "STUDY SMART!" above a giant shoulders-up Japanese manga close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + ' giving an enthusiastic double thumbs-up!')
      : ('- Include EXACTLY ONE solo adorable Mr. Tien cameo on \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the entire lower 68% of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + items.length + ' từ vựng (đã chia chuẩn 3 Theme + đính kèm nghĩa chuẩn cho từng từ để vẽ đúng 100% khái niệm trừu tượng!) đã nạp đủ ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + items.length + ' từ vựng trên lưới ' + grid.totalColsDesc + ' chuẩn 3:2 ngang theo TIÊU CHUẨN V9.8 ZERO-COMPROMISE: (1) 100% MỌI Ô TỪ VỰNG PHẢI CÓ KÍCH THƯỚC BẰNG NHAU TUYỆT ĐỐI (CẤM TUYỆT ĐỐI kéo giãn 1 từ đơn lẻ như SAND DUNE to gấp đôi các ô khác! Nếu 1 Theme bị lẻ 1 ô trống thì dùng ĐÚNG 1 ô bằng kích thước đó làm Thẻ Mascot Thầy Tiến \'STUDY SMART!\' để lưới thẳng tắp 100%!), (2) BỘ LUẬT DIỄN TẢ FULL NGHĨA CHO MỌI TỪ TRỪU TƯỢNG / KHOA HỌC / THÀNH NGỮ (CẤM vẽ ẩn dụ lười 1 vật gây hiểu sai như dấu chân có 1 chiếc lá cho CARBON/ECOLOGICAL FOOTPRINT, hay đôi giày leo cầu thang cho TAKE STEPS, hay cái cờ-lê bánh răng cho HUMAN ACTIVITY! Mọi từ trừu tượng PHẢI kết hợp 2–3 tín hiệu nhân-quả chứng minh TRỌN VẸN nghĩa gốc trong [APP_DATA_BLOCK] nhìn 1 giây hiểu ngay!), (3) CHỮ TỪ KHÓA 2 DÒNG PHÓNG CỰC ĐẠI TRÀN 94-98% BỀ NGANG Ô & 32-36% CHIỀU CAO Ô + HÌNH MACRO CHẠM 3 MÉP TRÊN NỀN TRẮNG TINH 30/70, (4) KHÓA CHÍNH TẢ TUYỆT ĐỐI THƯƠNG HIỆU \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (kết thúc đúng R-O-I rồi tới .COM!). Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (680-860 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational vocabulary poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PIXELS!):',
      '- High-craft mature Japanese Shonen/Seinen manga G-pen linework (bold 3pt outer silhouettes, sharp tapered strokes, glossy solid-black hair with crisp triangular white shine cuts — NEVER childish western cartoons!).',
      '- PUNCHY 30/70 BINARY CONTRAST: Every cell MUST feature bold 30% SOLID JET-BLACK (#000000) ink masses/silhouettes/cast shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- ZERO GRAY SCENIC BACKGROUNDS: STRICTLY FORBIDDEN gray skies, gray oceans, gray mountains, gray walls, gray clouds, pencil shading, halftone dots, or midtone fills! Isolate bold foreground manga concept scenes cleanly against 100% pure blank #FFFFFF white paper!',
      '',
      '100% UNIFORM EQUAL-SIZE CELL ARCHITECTURE (' + grid.totalColsDesc + ' — ZERO OVERSIZED DOUBLE-WIDE VOCAB CELLS!) + ULTRA-THIN 2.2% BARS:',
      '- TOP ULTRA-THIN BAR (2.2% height ONLY, flush with grid edges, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '".',
      '- TOP-LEFT ZONE (' + z1.length + ' vocab items): ' + grid.gridTopLeft + '.',
      '- TOP-RIGHT ZONE (' + z2.length + ' vocab items): ' + grid.gridTopRight + '.',
      '- MIDDLE ULTRA-THIN BAR (2.2% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec3 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends strictly with capital R-O-I immediately before .COM!).',
      '- BOTTOM ZONE (' + z3.length + ' vocab items): ' + grid.gridBottom + '.',
      '- MANDATORY UNIFORMITY RULE: EVERY SINGLE ONE of the ' + items.length + ' vocabulary cells MUST share 100% IDENTICAL width and height! STRICTLY FORBIDDEN stretching any single vocabulary word (such as SAND DUNE) into an oversized double-wide cell! Keep EVERY word STRICTLY inside its assigned Theme zone from [APP_DATA_BLOCK].',
      '',
      'MAX-SCALE EDGE-TO-EDGE COLOSSAL 2-LINE KEYWORDS ACROSS ALL ' + items.length + '/' + items.length + ' UNIFORM CELLS (94-98% CELL WIDTH & 32-36% CELL HEIGHT!):',
      '- ZERO horizontal divider lines, ZERO pill boxes, ZERO cell numbers, ZERO Vietnamese words, ZERO extra sign text inside illustrations (ONLY tiny scientific chemical formulas like CO2/O3/365 when scientifically essential)!',
      '- ALL ' + items.length + '/' + items.length + ' uniform vocab cell tops MUST keep a PURE WHITE (#FFFFFF) top band with CENTER-ALIGNED, COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON BLOCK SOLID JET-BLACK (#000000) UPPERCASE LETTERING (NEVER invert any cell to white-on-black!).',
      '- Stack 2-word/3-word phrases tightly on 2 GIANT FAT LINES stretching 94-98% ACROSS CELL WIDTH (only 1mm left/right margin!) and filling 32-36% OF CELL HEIGHT — scale short phrases UP HUGE so there is ZERO wasted shoulder space! Wrap lettering with a crisp 3pt pure-white knockout halo.',
      '',
      'V9.8 FULL-MEANING ABSTRACT & SCIENTIFIC CONCEPT VISUALIZATION PROTOCOL (BAN LAZY LITERAL PUNS! — PROVE 100% FULL MEANING IN 1 SECOND!):',
      '- Immediately below the giant 2-line keyword, ZOOM 3X CLOSER to fill 100% of the lower 64-68% bleeding into left, right, and bottom borders!',
      '- CRITICAL ANTI-LITERAL RULE FOR ABSTRACT, SCIENTIFIC, AND IDIOMATIC PHRASES: NEVER draw lazy single-object literal puns that mislead students! For EVERY abstract, scientific, or idiomatic phrase in [APP_DATA_BLOCK], read its exact meaning and compose a 2-to-3-cue FULL-MEANING graphic metaphor proving CAUSE + EFFECT or FULL SYSTEM in 1 second:',
      '  * CARBON FOOTPRINT / ECOLOGICAL FOOTPRINT: Draw a GIANT JET-BLACK FOOTPRINT STAMPED HARD ONTO A CRACKED EARTH GLOBE PACKED INSIDE WITH SMOKING FACTORY CHIMNEYS, CAR EXHAUST, TRASH & TINY "CO2" PUFFS (proving human environmental/carbon impact — NEVER just a cute leaf inside a foot!).',
      '  * TAKE STEPS (meaning take concrete measures/actions): Draw a bold progressive 1 -> 2 -> 3 numbered action checklist / stepping-stone plan with hands checking off steps toward a bright goal (NEVER just plain boots climbing stone stairs!).',
      '  * HUMAN ACTIVITY: Draw smoking factories, bulldozers, cars, and urban construction directly impacting nature/trees (NEVER plain mechanic gears and a wrench!).',
      '  * DAMAGED ECOSYSTEM: Draw cracked dry earth + cut tree stump + upside-down dead fish + wilted plants together proving an entire broken ecosystem (NEVER just a single tree stump!).',
      '  * MAINTAIN BIODIVERSITY: Draw protective hands/shield enclosing MULTIPLE diverse species thriving together (butterfly + bird + fish + frog + leafy tree — NEVER just 1 sprout!).',
      '  * FUTURE GENERATION: Draw smiling young children/kids holding a globe and planting a young sapling looking toward a rising sun (NEVER a lone adult portrait!).',
      '  * CRAZY DISH: Draw a wild eccentric shocking dish (giant tentacles/bizarre smoking ingredients popping out of a platter) with a wide-eyed stunned manga reaction (NEVER plain everyday ramen!).',
      '  * POSSESS TALENT: Draw a gifted youth radiating bright star aura mastering music notes, paintbrush, and open book together (NEVER a plain lightbulb!).',
      '  * TAKE ACTION: Draw decisive hands actively pulling an ON action lever / planting / cleaning up in dynamic motion (NEVER just a generic static raised fist!).',
      '  * FEATURE WONDER: Draw a bold spotlight beam / camera viewfinder frame highlighting a breathtaking natural wonder (NEVER an unframed generic waterfall!).',
      mrTienRuleLine,
      '',
      'EXACT ' + items.length + ' UNIFORM CELLS CONTENT (3 TRUE THEMES — FULL-MEANING ABSTRACT METAPHORS + 100% EQUAL-SIZE CELLS):',
      '[Điền gọn ' + items.length + ' ô ĐÚNG 100% theo 3 Theme của [APP_DATA_BLOCK] bằng tiếng Anh (8-12 từ/ô): 100% ô từ vựng CÙNG KÍCH THƯỚC ĐỀU NHAU (KHÔNG ô nào rộng 2 cột!); với MỌI từ trừu tượng/khoa học/thành ngữ BẮT BUỘC mô tả ĐỦ 2-3 tín hiệu nhân-quả diễn tả TRỌN VẸN nghĩa gốc từ [APP_DATA_BLOCK] (tuyệt đối KHÔNG vẽ nghĩa đen ngây ngô như bàn chân có 1 cái lá hay giày leo cầu thang!); đối tượng cận cảnh macro chạm 3 mép trên giấy trắng tinh 30/70; KHÔNG in chữ tiếng Việt lên ảnh!' + (useMascotTile ? (' Thêm đúng 1 ô Mascot Thầy Tiến STUDY SMART! cùng kích thước ở ' + grid.mascotZone + ' với 2 nét cong đen đóng kín ^ ^ trong mắt kính tròn!') : (' MR. TIEN trên ' + mrTienCell + ' chỉ vẽ 2 nét cong đen đóng kín ^ ^ trong mắt kính tròn!')) + ']',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, ultra-thin 2.2% bars, EXACT brand spelling \'BAIGIAIDENROI.COM\' (ends strictly with R-O-I immediately before .COM!), 100% UNIFORM EQUAL-SIZE VOCAB CELLS (ZERO oversized double-wide vocab cells!), ALL ' + items.length + ' vocab cells edge-to-edge 94-98% width x 32-36% height colossal black 2-line keywords on pure white top (NEVER invert any cell!), FULL-MEANING multi-cue abstract metaphors proving complete textbook definitions (ZERO lazy literal puns!), full-bleed macro 30/70 art touching borders, 100% exact English spelling, ZERO Vietnamese text printed on image, ZERO gray pixels, ZERO distant scenic backgrounds.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả Thương Hiệu BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], kết thúc đúng R-O-I trước dấu chấm .COM?',
      '2. [Cổng 2 - 100% Ô TỪ VỰNG BẰNG KÍCH THƯỚC NHAU (CẤM Ô PHÌNH TO 2 CỘT!)]: Xác nhận KHÔNG có bất kỳ từ vựng nào (như SAND DUNE) bị giãn to gấp đôi các ô khác; nếu Theme lẻ đã dùng đúng 1 ô Mascot Thầy Tiến cùng kích thước để thẳng lưới 100%?',
      '3. [Cổng 3 - DIỄN TẢ FULL NGHĨA 100% TỪ TRỪU TƯỢNG / KHOA HỌC / THÀNH NGỮ]: Đã rà kỹ từng cụm trừu tượng (ECOLOGICAL/CARBON FOOTPRINT, TAKE STEPS, HUMAN ACTIVITY, DAMAGED ECOSYSTEM, MAINTAIN BIODIVERSITY, FUTURE GENERATION, CRAZY DISH, POSSESS TALENT, TAKE ACTION, FEATURE WONDER...) đảm bảo có ĐỦ 2-3 tín hiệu nhân-quả bật trọn nghĩa gốc (0 vẽ nghĩa đen ngây ngô)?',
      '4. [Cổng 4 - Đúng 100% 3 Theme & Đủ ' + items.length + '/' + items.length + ' Từ]: Đúng thứ tự 3 Theme, 0 sai chính tả, 0 dấu *, 0 lọt chữ tiếng Việt lên ảnh?',
      '5. [Cổng 5 - CHỮ TO HẾT CỠ (94-98% NGANG × 32-36% CAO)]: Mọi từ khóa phóng tràn sát mép trái/phải, 100% chữ đen trên nền trắng (cấm đảo nền đen)?',
      '6. [Cổng 6 - HÌNH MACRO FULL-BLEED CHẠM 3 MÉP]: Mọi ô zoom cận cảnh cực đại chạm mép trái-phải-đáy (0 phong cảnh xa nhỏ bé)?',
      '7. [Cổng 7 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: 70% giấy trắng tinh #FFFFFF + 30% mảng đen đặc #000000?',
      '8. [Cổng 8 - Cấm Biển Chữ Thừa Trong Tranh]: Không có chữ biển báo thừa trong tranh?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Trong 2 mắt kính tròn chỉ có duy nhất 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '10. [Cổng 10 - Độ Dài Ngọt 680-860 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Mr. Tien Placement: ' + mrTienCell,
      '- Theme 1 Top-Left (' + z1.length + ') — ' + sec1 + ':\n  - ' + formatVocListWithMeaning(z1),
      '- Theme 2 Top-Right (' + z2.length + ') — ' + sec2 + ':\n  - ' + formatVocListWithMeaning(z2),
      '- Theme 3 Bottom (' + z3.length + ') — ' + sec3 + ':\n  - ' + formatVocListWithMeaning(z3)
    ].join('\n');

    return {
      ready: items.length > 0,
      count: items.length,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      audit: auditCompiledPrompt('VOCAB', prompt),
      prompt: prompt
    };
  }

  function buildWordFormMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: WORD FORM';
    var secTitle = cfg.sectionTitle || '// WORD FORM FAMILIES';
    var rawAll = Array.isArray(cfg.families) ? cfg.families : sanitizeWordFormList(cfg.families || [], 99, 5);
    var totalAvailable = rawAll.length;
    var families = sanitizeWordFormList(cfg.families || [], 20, 5);
    var grid = computeWordFormGrid(families.length);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(families, 0);
    var totalDerivs = 0;
    var compactCount = 0;
    var lines = [];
    for (var i = 0; i < families.length; i++) {
      var dLen = families[i].derivatives.length;
      totalDerivs += dLen;
      var geoTag;
      if (dLen <= 2) {
        compactCount++;
        geoTag = ' [TYPE-A 1-2 DERIVS: SLIM 12% ROOT PILL + COLOSSAL 1.8X-2.0X TALLER SUPER-FAT DERIVATIVES + L-SHAPED ART FILLING RIGHT & LOWER-LEFT!]';
      } else if (dLen === 3) {
        geoTag = ' [TYPE-B3 3 DERIVS: SLIM 12% ROOT PILL + HUGE 1.4X-1.6X TALLER SUPER-FAT DERIVATIVES TIGHTLY FILLING 85% LEFT HEIGHT!]';
      } else {
        geoTag = ' [TYPE-B5 4-5 DERIVS: SLIM 12% ROOT PILL + BIG 1.15X-1.3X TALLER SUPER-FAT DERIVATIVES TIGHTLY STACKED WITH 1MM GAPS!]';
      }
      lines.push('  ' + (i + 1) + '. ' + families[i].root + ' -> ' + families[i].derivatives.join(', ') + geoTag + (families[i].root === mrTienCell ? ' (ONLY human cameo: Mr. Tien)' : ''));
    }

    var warnParts = [];
    if (grid.warning) warnParts.push(grid.warning);
    if (totalAvailable > 20) warnParts.push('Bước 4 có ' + totalAvailable + ' gốc -> đang chọn 20 gốc đầu tiên để chữ phát sinh to tối đa trên lưới 5x4.');

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + families.length + ' gốc Word Form (' + totalDerivs + ' từ phát sinh, gồm ' + compactCount + ' ô TYPE-A) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Xuất bản và Chuyên gia Thiết kế Tài liệu Luyện Thi Word Form (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster chuẩn 3:2 ngang (' + grid.formula + ') theo TIÊU CHUẨN V9.8 MAX-DERIVATIVE: (1) THU MỎNG VIÊN THUỐC ĐEN CHỨA TỪ GỐC XUỐNG CHỈ CÒN 11–13% CHIỀU CAO Ô & ÔM SÁT KHÍT CHỮ TRẮNG 1.5PX (CẤM TUYỆT ĐỐI vẽ khối hộp đen to béo tốn chỗ như bảng hiệu — giải phóng trọn 85% chiều cao bên dưới cho từ phát sinh!), (2) PHÓNG TỪ PHÁT SINH TO NHẤT HẾT CỠ BẰNG FONT IMPACT/ANTON CONDENSED SIÊU DÀY & XẾP KHÍT 1MM (KHÔNG chừa khoảng trắng thừa giữa các dòng!): ô 1-2 từ phóng TO GẤP 1.8X–2.0X cỡ từ gốc + hình chữ L lấp đáy trái & phải; ô 3 từ phóng TO GẤP 1.4X–1.6X cỡ từ gốc lấp kín 85% chiều cao; ô 4-5 từ phóng TO GẤP 1.15X–1.3X cỡ từ gốc xếp khít tận đáy 97% + khe đệm 2mm bảo vệ chữ dài, (3) NHỊ PHÂN 2 MÀU 1-BIT 30% ĐEN ĐẶC / 70% TRẮNG TINH, (4) KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), cấm chữ phụ trong biểu tượng, và duy nhất Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở ô \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (640-820 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D educational WORD FORM poster filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY PENCIL SHADING!):',
      '- PUNCHY 30/70 INK SPOTTING: Every single illustration MUST feature thick 3.2pt solid jet-black outer contours AND bold 30% SOLID JET-BLACK (#000000) ink fills/silhouettes/shadows contrasted against 70% PURE UNTOUCHED #FFFFFF WHITE PAPER!',
      '- STRICTLY FORBIDDEN washed-out light-gray pencil sketches, gray washes, halftone dots, or soft shading!',
      '- STRICTLY ZERO EXTRA TEXT LABELS INSIDE ANY ICON (NEVER write MONEY, DONATE, LEFT?, RIGHT?, APPROVED, HELP, or any stray words inside artwork!).',
      '',
      'CRISP 2.4% TOP HEADER STRIP ONLY (FLUSH WITH GRID EDGES - 1.5MM GAP TO ROW 1) + EXACT BRAND SPELLING LOCK:',
      '- Flush with Column 1 left edge: slanted solid-black ribbon with large bold ITALIC pure-white text "' + secTitle + '".',
      '- Flush with rightmost column edge: large legible PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends with capital R-O-I dot C-O-M — straight vertical letter I immediately before .COM!).',
      '- Directly below (1.5mm gap) sits ' + grid.formula + ' filling 96.6% of image height edge-to-edge.',
      '',
      'V9.8 RAZOR-SLIM ROOT PILL (ONLY 11-13% HEIGHT!) + COLOSSAL MAX-SIZE DERIVATIVE TYPOGRAPHY (ZERO WASTED BLACK BOX SPACE!):',
      '- RAZOR-SLIM AUTO-FIT BLACK ROOT PILL (ALL ' + families.length + '/' + families.length + ' CELLS — NEVER A FAT BLOATED BLACK BLOCK!):',
      '  * At top-left corner (1mm padding), place a RAZOR-SLIM, ULTRA-COMPACT SOLID JET-BLACK (#000000) PILL occupying ONLY 11-13% OF CELL HEIGHT MAX, with TINY 1.5px TIGHT PADDING hugging the crisp bold condensed pure-white (#FFFFFF) ROOT WORD snugly on all 4 sides (pill width MUST shrink to fit the exact root word width — STRICTLY FORBIDDEN giant tall 25% black bricks or wasted empty black margins around the root word!). This frees up 85% vertical space directly below for MASSIVE derivative letters!',
      '- COLOSSAL, EXTRA-TALL, SUPER-FAT DERIVATIVE WORDS PACKED TIGHTLY (ZERO DOUBLE-SPACED VERTICAL GAPS! — IMPACT/ANTON CONDENSED SOLID JET-BLACK #000000 UPPERCASE BLOCK LETTERS):',
      '  * TYPE-A CELLS (1-2 DERIVATIVES): Directly 1mm under the slim 12% root pill, render the 1-2 derivative words at COLOSSAL 1.8X TO 2.0X TALLER CAP HEIGHT THAN THE ROOT WORD (huge, super-fat, extra-tall jet-black letters stretching wide across 56-60% of cell width!) connected by a short stubby 2pt bracket stopping at the last derivative! Expand the bold 30/70 L-shaped manga icon DRAMATICALLY to fill BOTH the entire right half AND the entire lower-left space underneath the giant derivatives!',
      '  * TYPE-B3 CELLS (3 DERIVATIVES): Directly 1mm under the slim 12% root pill, stack all 3 derivatives TIGHTLY (only 1.5mm gap between lines — ZERO blank vertical voids!) at HUGE 1.4X TO 1.6X TALLER CAP HEIGHT THAN THE ROOT WORD, filling the entire 84% vertical height from 15% down to 97% of the left column (58% width, 2mm clean white buffer before right icon)!',
      '  * TYPE-B5 CELLS (4-5 DERIVATIVES): Directly 1mm under the slim 12% root pill, stack all 4-5 derivatives TIGHTLY (only 1mm gap between lines — ZERO wasted whitespace!) at BIG 1.15X TO 1.3X TALLER CAP HEIGHT THAN THE ROOT WORD (always visibly TALLER & BOLDER than the slim root word!), stretching tightly down to 97% of cell height across left 58% width with a crisp 2mm white buffer before the full-bleed right 42% 30/70 macro icon!',
      '- ZERO asterisks *, ZERO cell numbers, 100% PERFECT ENGLISH SPELLING on EVERY single derivative!',
      '- Include a human ONLY in \'' + mrTienCell + '\' for the single unmistakable adorable Mr. Tien cameo: giant shoulders-up Japanese manga close-up of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!',
      '',
      'EXACT ' + families.length + ' WORD FORM CELLS (' + grid.formula + ' — RAZOR-SLIM 12% ROOT PILL + COLOSSAL TIGHTLY-PACKED DERIVATIVES):',
      '[Điền đầy đủ ' + families.length + ' ô theo [APP_DATA_BLOCK] bằng tiếng Anh gọn sắc (5-9 từ mô tả biểu tượng manga 30/70 đen đặc / trắng tinh, ghi rõ hộp đen từ gốc SIÊU MỎNG 12% ôm sát chữ 1.5px, từ phát sinh PHÓNG CỰC ĐẠI xếp khít không khoảng trống dọc, ô TYPE-A mở rộng hình chữ L lấp kín đáy trái & phải, CẤM chữ phụ MONEY/DONATE/LEFT/RIGHT/APPROVED, duy nhất \'' + mrTienCell + '\' là Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn)]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, crisp 2.4% top bar with EXACT spelling \'BAIGIAIDENROI.COM\' (ends strictly with R-O-I.C-O-M — letter I right before .COM!). Hex codes are color values only, never print them. EVERY root pill MUST be RAZOR-SLIM (11-13% height MAX, 1.5px tight snug fit — NEVER a bloated black block!). EVERY derivative word MUST be COLOSSAL, EXTRA-FAT, TIGHTLY STACKED (1.8x-2.0x root height on 1-2 derivs; 1.4x-1.6x on 3 derivs; 1.15x-1.3x on 4-5 derivs; ZERO wasted vertical line gaps!) with 100% PERFECT SPELLING, 2mm right text buffer, punchy 30% solid jet-black contrast (ZERO gray pencil washes!), ZERO stray text inside icons, ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ I hoa trước .COM (kết thúc đúng R-O-I trước dấu chấm .COM!)?',
      '2. [Cổng 2 - HỘP ĐEN TỪ GỐC SIÊU MỎNG 11–13% ÔM SÁT 1.5PX]: Xác nhận đã THU NHỎ tối đa khung đen bao quanh từ gốc (KHÔNG còn khối đen to béo uổng diện tích!)?',
      '3. [Cổng 3 - TỪ PHÁT SINH TO HẾT CỠ & XẾP KHÍT 1MM KHÔNG KHOẢNG TRỐNG DỌC]: Ô 1-2 từ cao 1.8x–2.0x từ gốc; ô 3 từ cao 1.4x–1.6x; ô 4-5 từ cao 1.15x–1.3x, font Impact/Anton siêu dày?',
      '4. [Cổng 4 - Kiểm Đếm Tuyệt Đối & Chính Tả 100%]: Đủ ' + families.length + '/' + families.length + ' gốc và đủ ' + totalDerivs + '/' + totalDerivs + ' từ phát sinh, 0 lỗi chính tả, 0 dấu *?',
      '5. [Cổng 5 - Hình Chữ L Ở ' + compactCount + ' Ô TYPE-A & Khe Đệm 2mm Ở TYPE-B]: Ô 1-2 từ mở rộng hình chữ L lấp đáy trái & phải; ô 3-5 từ giữ khe đệm 2mm bảo vệ chữ dài?',
      '6. [Cổng 6 - Diệt 100% Chữ Phụ Trong Biểu Tượng]: Không có MONEY, DONATE, LEFT?, RIGHT?, APPROVED?',
      '7. [Cổng 7 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: Mọi biểu tượng 30% mảng đen đặc trên 70% giấy trắng tinh?',
      '8. [Cổng 8 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', trong 2 mắt kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '9. [Cổng 9 - Diệt Nhân Vật Vô Nghĩa]: 19 ô còn lại 100% là biểu tượng/vật thể/bàn tay sát nghĩa 1 giây?',
      '10. [Cổng 10 - Độ Dài Ngọt 640-820 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Section Title: ' + secTitle,
      '- Grid: ' + grid.formula,
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Word Form List (' + families.length + ' roots, ' + totalDerivs + ' derivatives — SLIM 12% ROOT PILLS + COLOSSAL TIGHTLY-PACKED DERIVATIVES):',
      lines.join('\n')
    ].join('\n');

    var audit = auditCompiledPrompt('WF', prompt);
    return {
      ready: families.length > 0,
      count: families.length,
      totalDerivs: totalDerivs,
      mrTienCell: mrTienCell,
      warning: warnParts.length ? warnParts.join(' | ') : null,
      audit: audit,
      prompt: prompt
    };
  }

  function buildPrepMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitTitle = cfg.unitTitle || 'BAIGIAIDENROI.COM / UNIT: PREP & PHRASAL VERBS';
    var sec1 = cfg.section1 || '// 1. PREPOSITIONS';
    var sec2 = cfg.section2 || '// 2. PHRASAL VERBS';
    var enableTraps = cfg.enableTraps !== false;
    var preps = sanitizePrepList(cfg.prepositions || [], enableTraps);
    var pvs = sanitizePrepList(cfg.phrasalVerbs || [], enableTraps);
    var allItems = preps.concat(pvs);
    var mrTienCell = cfg.mrTienCell || detectMrTienCell(allItems, Math.min(5, Math.max(0, preps.length - 1)));
    var grid = computePrepGrid(preps.length, pvs.length, mrTienCell);

    var trapCount = 0;
    var trapSummary = [];
    for (var ti = 0; ti < allItems.length; ti++) {
      if (allItems[ti].trapPrep) {
        trapCount++;
        trapSummary.push(allItems[ti].base + ' [' + allItems[ti].prep + ' | ◯ ' + allItems[ti].trapPrep + ']');
      }
    }

    var formatEntry = function (p) {
      var k = p.base + ' + ' + p.prep;
      var cameoTag = (k === mrTienCell) ? ' (Mr. Tien cameo)' : '';
      var trapTag = p.trapPrep ? (' [DUAL-BADGE: ■ MAIN BOX "' + p.prep + '" (ILLUSTRATE THIS!) + ◯ BONUS CIRCLE "' + p.trapPrep + '" (REMINDER ONLY)]') : (' [SINGLE-BOX ONLY: ■ "' + p.prep + '" — NO CIRCLE!]');
      return p.base + ' + ' + p.prep + trapTag + cameoTag;
    };

    var prepText = preps.map(formatEntry).join('\n  - ');
    var pvText = pvs.map(formatEntry).join('\n  - ');

    var dualBadgeSection = trapCount > 0
      ? [
          'V9.8 DUAL-BADGE EXAM-TRAP ARCHITECTURE (■ SOLID-BLACK RECTANGULAR FRAME FOR MAIN PREP + ◯ HOLLOW WHITE OVAL/CIRCLE PILL FOR BONUS TRAP PREP!):',
          '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
          '- TUCK ALL TEXT TIGHTLY INTO THE TOP-LEFT CORNER OF EVERY CELL (1mm padding, occupying a MASSIVE 40-46% OF CELL HEIGHT and 54-66% OF CELL WIDTH!):',
          '  * Line 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS (20-22% of cell height!).',
          '  * Line 2 (snugly 1mm directly underneath, SAME GIANT 20-22% HEIGHT AS LINE 1!):',
          '    - MAIN TARGET PREPOSITION (ALL ' + allItems.length + '/' + allItems.length + ' CELLS): Enclosed inside a CRISP SHARP-CORNERED SOLID JET-BLACK (#000000) RECTANGULAR FRAME (■ BOX, 2px tight black padding) with COLOSSAL PURE-WHITE (#FFFFFF) EXTRA-BOLD CONDENSED UPPERCASE LETTERS! (NOTE: ALWAYS a distinct RECTANGULAR BOX — NEVER an oval or circle for the main prep!)',
          '    - BONUS EXAM-TRAP PREPOSITION (STRICTLY ONLY on the ' + trapCount + ' cells explicitly marked [DUAL-BADGE] in [APP_DATA_BLOCK] — STRICTLY ZERO HOLLOW CIRCLES ON ANY CELL MARKED [SINGLE-BOX ONLY]! NEVER invent extra circles on non-trap cells!): Positioned snugly 3px to the RIGHT of the main black rectangular box (separated by a crisp tiny diagonal slash \'/\'), draw a DISTINCT HOLLOW PURE-WHITE (#FFFFFF) CIRCULAR / OVAL PILL (◯ CIRCLE/OVAL with a thick 2.4pt solid-black outline, pure-white interior!) holding BOLD SOLID JET-BLACK (#000000) CONDENSED UPPERCASE TRAP PREPOSITION letters (~82% height of the main black box)!',
          '  * CRITICAL ARTWORK-MEANING RULE (100% MANDATORY!): The manga illustration in EVERY dual-badge cell MUST depict EXCLUSIVELY THE ORIGINAL MAIN PREPOSITION MEANING (the ■ SOLID-BLACK RECTANGULAR BOX!). The ◯ HOLLOW WHITE CIRCLE/OVAL trap prep is strictly a secondary visual study reminder to help students remember the exam confusion pair — NEVER mix or illustrate the trap meaning in the artwork!',
          '  * Wrap both badges with a crisp 3pt pure-white knockout halo so giant artwork hugs tightly right up against them!'
        ].join('\n')
      : [
          'COLOSSAL 40-46%-HEIGHT TOP-LEFT CORNER TEXT + EXTREME MACRO L-SHAPED ART FILLING 92-95% OF EVERY CELL:',
          '- ZERO speech-bubble borders, ZERO horizontal divider lines, ZERO cell numbers, ZERO asterisks *!',
          '- MAXIMIZE CORNER TEXT SIZE (1mm padding, occupying a MASSIVE 40-46% OF CELL HEIGHT and 54-64% OF CELL WIDTH!):',
          '  * Line 1: Base word(s) in COLOSSAL, EXTRA-TALL, SUPER-FAT IMPACT/ANTON CONDENSED SOLID JET-BLACK (#000000) UPPERCASE LETTERS (20-22% of cell height!).',
          '  * Line 2 (snugly 1mm directly underneath, SAME GIANT 20-22% HEIGHT AS LINE 1!): A CRISP SOLID JET-BLACK (#000000) RECTANGULAR FRAME (■ BOX, 2px tight black wrap) hugging COLOSSAL PURE-WHITE (#FFFFFF) CONDENSED UPPERCASE PREPOSITION/PARTICLE letters! Wrap with a crisp 3pt pure-white knockout halo!'
        ].join('\n');

    var midBarRightLegend = trapCount > 0
      ? '; right flush sleek compact plain-black uppercase legend directly on white paper: "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)" (using a tiny filled black square icon before MAIN and a tiny hollow black-outlined circle icon before TRAP!)'
      : '';

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Dữ liệu ' + allItems.length + ' cụm (' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs, trong đó có ' + trapCount + ' cụm có BẪY KÉP ■/◯!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Giám đốc Mỹ thuật Manga Nhật Bản và Chuyên gia Thiết kế Học liệu Tiếng Anh (ELT Visual Director).',
      'NHIỆM VỤ: Từ [APP_DATA_BLOCK], thiết kế poster ' + allItems.length + ' cụm chuẩn 3:2 ngang theo TIÊU CHUẨN V9.8 DUAL-BADGE MAX-SCALE: (1) HỆ THỐNG BẪY KÉP SƯ PHẠM (DUAL-BADGE): Giới từ CHÍNH của mọi ô đặt trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■ BOX, chữ trắng khổng lồ cao bằng dòng 1!); riêng ' + trapCount + ' ô có ghi [DUAL-BADGE] đặt thêm ngay bên phải 1 VIÊN THUỐC HÌNH TRÒN/BẦU DỤC KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯ CIRCLE/OVAL, chữ đen đậm cao ~82%) chứa giới từ BẪY ôn thêm (HÌNH VẼ BẮT BUỘC 100% THEO NGHĨA GỐC CỦA KHUNG ĐEN CHÍNH — KHÔNG VẼ THEO NGHĨA BẪY!), kèm chú thích siêu gọn "[■] MAIN (SHOWN)   (◯) TRAP (CHECK)" nằm ngay phần trống bên phải thanh giữa; (2) KHỐI CHỮ GÓC TRÊN-TRÁI PHÓNG TO 40-46% CHIỀU CAO Ô + HÌNH CẬN CẢNH MACRO CHỮ L TRÀN 92-95% Ô (CẤM người toàn thân nhỏ, CẤM chữ phụ HELP/SNIP/COUGH!); (3) ĐƯỜNG KẺ DỌC THẲNG TẮP 100% (ô rộng 2 cột nếu tầng lẻ); (4) NHỊ PHÂN 2 MÀU 1-BIT 30/70, KHÓA CHÍNH TẢ \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (chữ I hoa trước .COM!), và Mr. Tiến chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn ở \'' + mrTienCell + '\'. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (650-840 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D Japanese manga educational poster for PREPOSITIONS & PHRASAL VERBS filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black grid borders — ultra-tight against all four edges YET preserving 100% of all four crisp solid-black outer borders cleanly intact and unclipped! ZERO 3D mockups, ZERO watermarks.',
      '',
      'STRICT BINARY 2-COLOR BLACK-AND-WHITE JAPANESE MANGA G-PEN ART ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ZERO GRAY WASHES!):',
      '- Mature expressive Japanese Shonen/Shojo manga G-pen linework (sharp eyes with white catchlights, glossy solid-black hair with sharp triangular white shine cuts, bold 3.2pt outer contours, sparse 1pt inner lines — NEVER childish cartoons!).',
      '- PUNCHY 30/70 ISOLATED FOREGROUND RULE: Isolate EVERY giant foreground manga subject + bold solid jet-black directional arrow directly on 100% PURE EMPTY BLINDING WHITE (#FFFFFF) PAPER! STRICTLY FORBIDDEN gray waterfalls, gray skies, gray mountains, gray clothes, gray paper, halftone dots, or pencil shading!',
      '',
      'CRISP 2.2% HORIZONTAL BARS + 100% ALIGNED VERTICAL GRID BORDERS + EXACT BRAND SPELLING LOCK:',
      '- TOP BAR (2.2% height ONLY, flush with Column 1 left edge and rightmost column edge, 1mm gap to Row 1): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec1 + '"; right flush PLAIN UPRIGHT (NON-ITALIC) extra-bold solid-black text "' + unitTitle + '" directly on white paper — SPELL BRAND LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (ends with capital R-O-I dot C-O-M — straight vertical letter I immediately before .COM!).',
      '- TOP ZONE (47.5% height): ' + grid.gridTop + '.',
      '- MIDDLE BAR (2.2% height ONLY, 1mm gap above & below): Left flush slanted solid-black ribbon with bold ITALIC pure-white text "' + sec2 + '"' + midBarRightLegend + '.',
      '- BOTTOM ZONE (47.5% height): ' + grid.gridBottom + '.',
      '',
      dualBadgeSection,
      '- EXTREME MACRO CLOSE-UP L-SHAPED ART (BAN ALL TINY FULL-BODY FIGURES!): Zoom 3X closer on EVERY cell! Fill 92-95% of the right zone (bleeding into top-right & right borders!) AND bottom zone (bleeding into bottom-left & bottom borders!) with giant hands/props OR tight shoulders-up/waist-up manga close-ups proving the MAIN rectangular-boxed preposition meaning in 1 second! STRICTLY ZERO stray text boxes or invented SFX inside cells (NO HELP, NO STOP, NO SNIP, NO COUGH, NO CLICK!).',
      '- Include Mr. Tien ONLY in \'' + mrTienCell + '\': giant shoulders-up Japanese manga close-up filling the right & bottom L-zone of a ' + MR_TIEN_PURE_CLOSED_SPEC + '!',
      '',
      'EXACT ' + allItems.length + ' CELLS CONTENT (ALIGNED GRID + ■ SOLID-BLACK BOX MAIN + ◯ HOLLOW CIRCLE TRAP + EXTREME MACRO 30/70 ART):',
      '[Điền đủ ' + preps.length + ' Prep + ' + pvs.length + ' Phrasal Verbs theo [APP_DATA_BLOCK] bằng tiếng Anh sắc gọn: ghi rõ ô nào chỉ có ■ KHUNG CHỮ NHẬT ĐEN ĐẶC và ô nào có CẢ HAI (■ KHUNG CHỮ NHẬT ĐEN ĐẶC cho giới từ chính + ◯ VIÊN KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG ngay bên phải cho giới từ bẫy); hình vẽ 100% bám theo NGHĨA GỐC CỦA KHUNG ĐEN CHÍNH; phóng cận cảnh macro 30/70 chạm 3 mép; MR. TIEN trên \'' + mrTienCell + '\' chỉ vẽ 2 nét cong đen đóng kín \'^ ^\' trong mắt kính tròn]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped, 2.2% bars with EXACT spelling \'BAIGIAIDENROI.COM\' (ends strictly with R-O-I.C-O-M — letter I right before .COM!), 100% aligned vertical grid lines, COLOSSAL 40-46%-height top-left text where EVERY main prep sits inside a sharp SOLID-BLACK RECTANGULAR BOX (■) with giant white text and EVERY listed trap prep sits snugly beside it inside a HOLLOW WHITE CIRCULAR/OVAL PILL (◯) with crisp black border and bold black text, artwork strictly illustrating the MAIN boxed meaning, extreme macro close-up art touching borders (ZERO tiny full-body figures!), minimal prop labels ONLY (OFF, E, F, CO2). Hex codes are color values only, never print them. ZERO gray washes, ZERO stray words (NO HELP/SNIP/COUGH), ZERO asterisks *.',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - Nguyên Văn Shell & Chính Tả BAIGIAIDENROI.COM]: Giữ nguyên 100% [VERBATIM LOCKED SHELL], chốt rõ chữ cuối trước .COM là I hoa (kết thúc đúng R-O-I trước dấu chấm .COM!), đường kẻ dọc thẳng tắp 100%?',
      '2. [Cổng 2 - Hệ Thống Bẫy Kép ■ Đóng Khung / ◯ Khoanh Tròn]: Đủ cả ' + trapCount + ' ô [DUAL-BADGE] đều thể hiện đúng 2 hình dạng tương phản (■ Khung chữ nhật đen đặc chữ trắng cho nghĩa chính + ◯ Khoanh tròn viền đen nền trắng chữ đen cho bẫy phụ) kèm chú thích thanh giữa?',
      '3. [Cổng 3 - Hình Vẽ 100% Bám Nghĩa Gốc Của Khung Đen Chính]: Xác nhận không có bất kỳ ô bẫy kép nào vẽ nhầm sang nghĩa của giới từ khoanh tròn phụ?',
      '4. [Cổng 4 - Khớp Đủ ' + allItems.length + '/' + allItems.length + ' Cụm]: Đủ ' + preps.length + ' Prep + ' + pvs.length + ' PV khớp [APP_DATA_BLOCK], 0 dấu *, 0 ngoặc vuông thừa?',
      '5. [Cổng 5 - CHỮ + KHUNG ĐEN TO HẾT CỠ (40-46% CAO)]: Dòng 1 và Khung đen Dòng 2 cao to bằng nhau, không bị co bé?',
      '6. [Cổng 6 - HÌNH MACRO CHỮ L TRÀN 92-95% Ô]: 100% cận cảnh macro chạm mép trên-phải & đáy (0 người toàn thân nhỏ)?',
      '7. [Cổng 7 - Diệt 100% Chữ Phụ & SFX Tự Bịa]: Không có HELP, SNIP, COUGH, STOP, CLICK?',
      '8. [Cổng 8 - Nhị Phân 2 Màu 30/70 Sạch 100% Xám]: Nền giấy trắng tinh 70% + mảng đen đặc 30%?',
      '9. [Cổng 9 - Mr. Tiến Nét Cong Cười Đóng Kín ^ ^ & Áo Trắng Tinh]: Duy nhất ô ' + mrTienCell + ', trong 2 mắt kính tròn chỉ có 2 nét cong đen hướng lên ^ ^ (dưới nét cong trắng tinh), má mochi siêu phính, áo sơ mi trắng + nơ chấm bi đen?',
      '10. [Cổng 10 - Độ Dài Ngọt 650-840 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Brand & Unit: ' + unitTitle + ' (SPELL EXACTLY: B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M)',
      '- Cameo Mr. Tien: ' + mrTienCell,
      '- Dual-Badge Traps Active: ' + trapCount + ' items (' + (trapSummary.length ? trapSummary.join(', ') : 'None') + ')',
      '- Top (' + preps.length + ' — ' + grid.gridTop + ') — ' + sec1 + ':\n  - ' + prepText,
      '- Bottom (' + pvs.length + ' — ' + grid.gridBottom + ') — ' + sec2 + ':\n  - ' + pvText
    ].join('\n');

    return {
      ready: allItems.length > 0,
      count: allItems.length,
      trapCount: trapCount,
      trapSummary: trapSummary,
      mrTienCell: mrTienCell,
      warning: grid.warning,
      audit: auditCompiledPrompt('PREP', prompt),
      prompt: prompt
    };
  }

  // ==========================================================================
  // BUILDER 4: STORY COMIC 12 PANELS (V9.6 — ERA-ADAPTER + 12 UNIQUE SFX + PURE '^ ^' LOCK!)
  // ==========================================================================
  function buildStoryMetaPrompt(cfg) {
    cfg = cfg || {};
    var unitName = cfg.unitName || 'UNIT: STORY COMIC';
    var setting = cfg.storySetting || 'Bám sát 100% bối cảnh, thời đại và nhân vật trong Truyện 4 Hồi (10A) bên dưới.';
    var castBible = cfg.castBible || 'Giữ nguyên 100% nhân vật chính & phản diện của Truyện 10A với tỷ lệ giải phẫu MANGA SHONEN/SEINEN TRƯỞNG THÀNH 7.5–8 ĐẦU (xương hàm góc cạnh sắc sảo, mắt anime sắc bén dữ dội có điểm sáng trắng, vai ngực rộng, tóc đen tuyền bóng tỉa gai sắc — TUYỆT ĐỐI CẤM vẽ thân hình lùn chibi trẻ con 4 đầu!).';
    var storyText = String(cfg.storyText || '').trim();

    var synced = extractKeywordsInStoryOrder(storyText, cfg.keywords || []);
    var keywords = synced.ordered;

    // Exact deterministic balanced allocation ensuring P12 ALWAYS has 3 reserved exclusive keywords!
    var panelBuckets = [];
    for (var p = 0; p < 12; p++) panelBuckets.push([]);
    for (var i = 0; i < keywords.length; i++) {
      var pIdx = Math.min(11, Math.floor((i * 12) / Math.max(1, keywords.length)));
      panelBuckets[pIdx].push(keywords[i]);
    }
    var p12ReservedList = panelBuckets[11].slice();
    var p1To11Total = keywords.length - p12ReservedList.length;

    var uniqueSfxList = ['WHOOSH!', 'CRACK!', 'BOOM!', 'POOF!', 'THUD!', 'ZAP!', 'GASP!', 'SPLASH!', 'SWISH!', 'HONK!', 'BLAST!', 'SHING!'];
    var cameraMatrix = [
      'P1 [CAMERA: Tight CHEST-UP 3/4 Hero Action Shot, torso cut at bottom edge, sharp pure-black speedlines on pure white paper]',
      'P2 [CAMERA: EXTREME FACE & SHOULDERS CLOSE-UP (head = 45% panel height!), fierce intense mature Shonen brow & jawline, forearm raised]',
      'P3 [CAMERA: Dynamic LOW-ANGLE WAIST-UP Hero Bow/Action Foreshortening, arm thrusting toward viewer, pure-black impact speedlines on pure white paper]',
      'P4 [CAMERA: Tight CHEST-UP Two-Shot — MR. TIEN #1 (spiky hair + headband, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate) beside shocked handsome Shonen lead]',
      'P5 [CAMERA: Dynamic OVER-THE-SHOULDER / WAIST-UP 3/4 Action Shot, character rushing forward, torso cut cleanly at bottom border]',
      'P6 [CAMERA: EXTREME DIAGONAL DUTCH-ANGLE CHEST-UP Face-Off Close-Up between fierce hero & pure solid-black villain silhouette, pure-black action lines]',
      'P7 [CAMERA: Tight EMOTIONAL CHEST-UP Two-Shot (handsome sharp hero + graceful mature heroine, intense expressive faces filling center, ZERO gray robe shading)]',
      'P8 [CAMERA: Dramatic FORESHORTENED CHEST-UP Dive/Rescue Close-Up (bare-faced era-faithful hero on 100% PURE BLANK #FFFFFF WHITE PAPER surrounded ONLY by crisp black-outlined pure-white bubbles & unshaded wave lines — STRICTLY ZERO GRAY WATER FILL!)]',
      'P9 [CAMERA: Heroic LOW-ANGLE SHOULDERS-UP Determination Close-Up (sharp jawline & fierce gaze, dynamic flowing solid-black hair on pure white paper)]',
      'P10 [CAMERA: Dynamic DIAGONAL CHASE WAIST-UP — MR. TIEN #2 (huge fluffy curly hair, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM front plate on giant comedy ride) beside focused Shonen leads]',
      'P11 [CAMERA: Explosive CLIMAX WAIST-UP — MR. TIEN #3 (TALL dramatic Wuxia topknot bun + flowing black ribbon, lenses show ONLY shut curved ^ ^ black arches, CHEST-LEVEL 38% BAIGIAIDENROI.COM plate on giant megaphone) beside hero while dark villain TUMBLES HEAD-OVER-HEELS at bottom-right]',
      'P12 [CAMERA: Heroic WAIST-UP / BACK-VIEW Victory Finale looking out into 100% pure blinding white paper with crisp pure-black victory sparkles — MUST USE EXCLUSIVELY ITS OWN ' + p12ReservedList.length + ' RESERVED KEYWORDS!]'
    ];

    var bucketLines = panelBuckets.map(function (b, idx) {
      var actNum = Math.floor(idx / 3) + 1;
      var bubblePlan = b.length >= 4
        ? ('EXACTLY 3 bubbles ONLY (' + b.length + ' KWs): B1 Top-Left [' + b[0] + '], B2 Top-Right [' + b[1] + '], B3 Wide Bottom [' + b[2] + ' + ' + b[3] + ']')
        : (b.length === 3
          ? ('EXACTLY 3 bubbles ONLY (3 KWs): B1 Top-Left [' + b[0] + '], B2 Top-Right [' + b[1] + '], B3 Bottom [' + b[2] + ']')
          : ('EXACTLY ' + Math.max(1, b.length) + ' bubbles (' + b.length + ' KWs): ' + b.join(' | ')));
      return '  * ' + cameraMatrix[idx] + ' | Act ' + actNum + ' | Micro-SFX (side): ' + uniqueSfxList[idx] + ' | ' + bubblePlan;
    }).join('\n');

    var syncWarn = !storyText
      ? 'Chưa có dữ liệu Truyện 4 Hồi (Part 10A) - hãy chạy P10 trước để đồng bộ 1:1.'
      : (synced.matchedCount < Math.floor(synced.totalCount * 0.6)
        ? ('Đã tự xếp theo mạch Truyện 10A (' + synced.matchedCount + '/' + synced.totalCount + ' từ khớp trực tiếp).')
        : null);

    var prompt = [
      'LỆNH THỰC THI BẮT BUỘC: Ở lượt này CHỈ XUẤT VĂN BẢN (TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH!). Truyện 4 Hồi và đủ ' + keywords.length + ' từ khóa (đã chia chặt P1..P11=' + p1To11Total + ' từ, khóa riêng P12=' + p12ReservedList.length + ' từ ĐỘC QUYỀN không bao giờ lặp lại!) đã nạp đủ 100% ở [APP_DATA_BLOCK] - thực thi ngay, KHÔNG hỏi thêm dữ liệu!',
      '',
      'VAI TRÒ: Đạo diễn Truyện Tranh Manga Hàng Đầu (Raw Pre-Screentone Black-Ink Shonen Master) và Chuyên gia Ngôn Ngữ Học Tiếng Anh.',
      'NHIỆM VỤ: Chuyển thể 1:1 TRUYỆN 4 HỒI và đủ ' + keywords.length + ' TỪ KHÓA trong [APP_DATA_BLOCK] thành 12 khung manga 3:2 ngang theo TIÊU CHUẨN V9.8 ZERO-GRAY PURE 1-BIT SHONEN: (1) DIỆT SẠCH 100% VÙNG XÁM TRÊN QUẦN ÁO, DA, ĐÁ, NỀN & NƯỚC P8: BẮT BUỘC vẽ kiểu MỰC ĐEN THÔ NGUYÊN BẢN TRÊN GIẤY TRẮNG TINH CHƯA HỀ ĐỔ TONE XÁM (RAW UNSHADED 1-BIT BLACK-AND-WHITE INK ONLY: 100% chỉ có đúng 2 màu #000000 đen đặc & #FFFFFF trắng tinh — áo trắng, da trắng, núi/đá trắng, đặc biệt toàn bộ nền khung P8 dưới nước PHẢI LÀ GIẤY TRẮNG TINH 100% chỉ điểm bằng bọt khí viền đen rỗng trắng & nét sóng mảnh trắng!), (2) GIỮ NGUYÊN 100% NÉT SHONEN TRƯỞNG THÀNH 7.5–8 ĐẦU & 12 GÓC MÁY CẬN CẢNH NGỰC/VAI/MẶT P1–P9 (CẤM chibi, CẤM đứng toàn thân lộ chân, CẤM cắt đôi đáy khung!), (3) KHÓA CHẾT TỐI ĐA 3 BÓNG THOẠI / KHUNG + TỪ KHÓA (KW) TO GẤP 1.8X–2.0X & DÀY GẤP 4 LẦN + KHÓA RIÊNG ' + p12ReservedList.length + ' TỪ KHÓA ĐỘC QUYỀN CHO P12 ([' + p12ReservedList.join(', ') + '] — CẤM lấy trước vào P1..P11 và CẤM lặp lại bất kỳ từ khóa nào ở P12!), (4) STORY-ERA ADAPTER + MR. TIẾN P4/P10/P11 tròng kính CHỈ có 1 nét cong đen đóng kín \'^ ^\' + 3 biển ngang ngực 38% \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' (kết thúc đúng R-O-I trước dấu chấm .COM!) + P11 búi tóc cao & phản diện ngã. Tự soi lỗi 11 Cổng tới khi 11/11 PASS rồi xuất DUY NHẤT 1 code block FINAL IMAGE PROMPT tiếng Anh (740-920 từ) COPY NGUYÊN VĂN 100% [VERBATIM LOCKED SHELL].',
      '',
      '=== [VERBATIM LOCKED SHELL - COPY NGUYÊN VĂN 100% KỂ CẢ DÒNG ĐẦU TIÊN] ===',
      'Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim (strict 3:2 widescreen ratio, width 1.5x height - NEVER square 1:1).',
      '',
      'Flat front-facing 2D 12-panel Japanese Shonen/Seinen action-comedy manga page filling 99% of a pure blinding white (#FFFFFF) 3:2 canvas in an exact 4-columns-wide x 3-rows-tall grid (Row 1: P1-P4; Row 2: P5-P8; Row 3: P9-P12), with ONLY a razor-thin 0.5% (~4px) outer white perimeter outside the outermost 3pt solid-black panel borders — ultra-tight to all four edges YET keeping 100% of all four solid-black outer borders cleanly intact and unclipped! Clean 2mm white gutters. ZERO page title, ZERO panel numbers, ZERO asterisks *, ZERO watermarks.',
      '',
      'STRICT 100% UNSHADED RAW 1-BIT BINARY INK ONLY (#000000 SOLID JET-BLACK INK + #FFFFFF PURE BLINDING WHITE PAPER — ABSOLUTELY ZERO GRAY PIXELS ANYWHERE!):',
      '- PURE 2-COLOR INK THRESHOLD RULE (CRITICAL!): Render EVERY SINGLE PIXEL across all 12/12 panels as STRICTLY unshaded raw black-ink-on-white-paper lineart — EXCLUSIVELY solid jet-black (#000000) ink lines and flat 30% solid-black fills (glossy hair, villain jet-black armor, dark belts/accents) against 70% PURE UNTOUCHED BLINDING WHITE (#FFFFFF) PAPER!',
      '- ZERO GRAY SHADING ON ANY SURFACE: Leave ALL character skin, white robes, clothing folds, rocks, ground, clouds, temples, AND THE ENTIRE PANEL 8 UNDERWATER BACKGROUND 100% PURE UNSHADED BLANK WHITE (#FFFFFF) PAPER! Indicate folds, motion, and depth strictly using crisp tapered pure-black G-pen ink lines and razor-sharp pure-black speedlines — STRICTLY ZERO gray tones, ZERO gray washes, ZERO gray shadows on clothes or faces, ZERO gray water fill in P8, ZERO gray ground, ZERO pencil shading, ZERO halftone dots, ZERO tonal gradients!',
      '',
      'MATURE 7.5-TO-8-HEAD-TALL SHONEN/SEINEN ANATOMY & 12-CAMERA CLOSE-UP FRAMING (ZERO CHIBI, ZERO TINY FULL-BODY STANDING FIGURES IN P1-P9!):',
      '- Art Benchmark: High-craft mature Japanese Shonen/Seinen G-pen inking — sharp angular chiseled jawlines, fierce intense mature anime eyes with crisp white catchlights, defined cheekbones, athletic shoulders, glossy solid jet-black hair with sharp triangular white shine cuts, dynamic foreshortened hands and weapons, bold tapered 3.8pt outer contours and crisp 1.2pt inner lines!',
      '- STRICT 7.5-TO-8-HEAD-TALL TEEN/ADULT PROPORTIONS FOR HERO, HEROINE & VILLAIN: STRICTLY FORBIDDEN chibi proportions, toddler heads, or childish western cartoons! (ONLY Mr. Tien is adorably chubby/round.)',
      '- MANDATORY CLOSE-UP / CHEST-UP / WAIST-UP FRAMING ACROSS P1-P9 (BAN FULL-BODY HEAD-TO-TOE STANDING SHOTS!): Across Panels P1 through P9, zoom 2.5X CLOSER so characters are framed strictly CHEST-UP, SHOULDERS-UP, FACE CLOSE-UP, or WAIST-UP with torsos cutting cleanly off the true bottom panel border! Follow the EXACT 12 varied cinematic camera angles specified in [APP_DATA_BLOCK]!',
      '- SINGLE UNDIVIDED SEAMLESS SCENE PER PANEL (ZERO SPLIT PANELS, ZERO BOTTOM INSET STRIPS, ZERO INTERNAL HORIZONTAL DIVIDER LINES!): Every panel is ONE unified continuous manga frame from top border to bottom border!',
      '- 100% STORY-ERA ADAPTER: Keep ALL hero/villain costumes strictly faithful to Story 10A\'s era (in P8 underwater action, frame the bare-faced ancient hero CHEST-UP on 100% PURE BLANK WHITE #FFFFFF PAPER with crisp black-outlined pure-white bubbles & unshaded ink wave lines — NEVER a modern rubber wetsuit and NEVER gray water!). ONLY Mr. Tien\'s 3 comedy props may clash anachronistically!',
      '',
      'STRICTLY MAX 3 WIDE SPEECH BUBBLES PER PANEL (3-CORNER TRIANGLE ONLY!) + MASSIVE 2X ULTRA-BOLD KEYWORDS + RESERVED P12 KEYWORDS LOCK:',
      '- HARD 3-BUBBLE CEILING: Draw STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL arranged in an asymmetric 3-corner triangle: 2 WIDE staggered bubbles at TOP-LEFT & TOP-RIGHT + 1 WIDE bubble at BOTTOM-LEFT OR BOTTOM-RIGHT (leaving the opposite bottom corner OPEN for huge foreground character action!). STRICTLY FORBIDDEN placing 4 bubbles in all 4 corners!',
      '- SIDE-TUCKED 12 UNIQUE MICRO-SFX: Tuck the 12 assigned DISTINCT compact SFX (WHOOSH!, CRACK!, BOOM!, POOF!, THUD!, ZAP!, GASP!, SPLASH!, SWISH!, HONK!, BLAST!, SHING!) at compact 7-9% width neatly beside the character\'s action (NEVER squeezing between the 2 top bubbles!).',
      '- EXTREME 2-TIER KEYWORD POP (VISIBLY 1.8X-2.0X TALLER & 4X THICKER ULTRA-HEAVY BLACK DISPLAY BLOCK!): Inside EVERY speech bubble:',
      '  * NON-KEYWORD CONNECTING WORDS (1-2 short words max, e.g., "Our", "burns!", "Stop", "Save"): Tiny, delicate, hairline-thin regular sentence-case text (~7pt height) on a subtle top/bottom line!',
      '  * TARGET KEYWORDS (EVERY ALL-CAPS KEYWORD from [APP_DATA_BLOCK]): Centered on prominent line(s) in MASSIVE, ULTRA-HEAVY, EXTRA-FAT IMPACT/ANTON SOLID JET-BLACK (#000000) BLOCK DISPLAY LETTERING — UNMISTAKABLY 1.8X TO 2.0X TALLER AND 4X THICKER STROKE WEIGHT than the tiny thin connecting words!',
      '- STRICT EXACT PANEL-BY-PANEL KEYWORD LOCK (ZERO DUPLICATES, ZERO INVENTED KEYWORDS!): Follow the EXACT per-panel keyword assignment in [APP_DATA_BLOCK] verbatim (P1..P11 use EXACTLY ' + p1To11Total + ' keywords; P12 uses EXCLUSIVELY its own ' + p12ReservedList.length + ' reserved keywords: ' + p12ReservedList.join(', ') + '!). NEVER repeat an earlier keyword in P12 and NEVER invent new keywords!',
      '',
      'CAST & ADORABLE (\'CUNG XIU\') MR. TIEN BIBLE + PURE INK-GEOMETRY CLOSED \'^ ^\' ARCHES & CHEST-LEVEL 38% \'BAIGIAIDENROI.COM\' PLATES (P4, P10, P11 ONLY!):',
      '- ' + castBible,
      '- MR. TIEN (ONLY P4, P10, P11 — ZOOMED CHEST-UP / WAIST-UP LARGE BESIDE MATURE SHONEN LEADS!): ' + MR_TIEN_PURE_CLOSED_SPEC + ' — LOCK THIS EXACT LAUGHING-SHUT CRESCENT-ARCH LENS GEOMETRY (\'^ ^\' / \'∩ ∩\', 100% pure blank white below each black arch inside the glasses!) IN ALL THREE PANELS P4, P10, AND P11!',
      '- MANDATORY CHEST-LEVEL HORIZONTAL 0-DEGREE \'BAIGIAIDENROI.COM\' SIGNBOARD (WIDTH >= 38% OF PANEL, SPELL LETTER-BY-LETTER EXACTLY \'B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M\' — ENDS STRICTLY WITH CAPITAL R-O-I IMMEDIATELY BEFORE .COM!) IN ALL 3/3 MR. TIEN PANELS:',
      '  * P4: Tight chest-up two-shot — Mr. Tien with spiky anime hair + crisp striped headband + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + polka-dot outfit + giant illogical prop 1 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' plate squarely at CHEST LEVEL beside shocked handsome Shonen lead!',
      '  * P10: Dynamic waist-up diagonal chase — Mr. Tien with huge fluffy wavy curly anime hair + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + checkerboard outfit + giant illogical ride/prop 2 with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front plate squarely at CHEST/HANDLEBAR LEVEL beside mature Shonen leads!',
      '  * P11 (EXPLOSIVE CLIMAX VS. VILLAIN!): Dynamic waist-up action — Mr. Tien with TALL dramatic Wuxia topknot bun + long fluttering solid-black ribbon tails + laughing-shut glasses lenses displaying ONLY two thick curved black upward arches \'^ ^\' with pure blank white beneath each arch + bold black-and-white striped jacket + blasting giant megaphone with LARGE 38%-width flat horizontal \'BAIGIAIDENROI.COM\' front bracket plate cleanly at CHEST LEVEL alongside fierce Shonen hero while dark-armored villain TUMBLES HEAD-OVER-HEELS IN SHOCK AT BOTTOM-RIGHT!',
      '',
      'EXACT 12-PANEL PURE 1-BIT SHONEN MANGA SCRIPT (ZERO GRAY PIXELS — TIGHT CLOSE-UPS P1-P9 — MAX 3 BUBBLES — P12 EXCLUSIVE KEYWORDS!):',
      '[Điền ngắn gọn P1 đến P12 bám sát 1:1 diễn biến 4 Hồi & ĐÚNG 12 GÓC MÁY CẬN CẢNH + ĐÚNG PHÂN BỔ TỪ KHÓA TỪNG KHUNG trong [APP_DATA_BLOCK]: 100% MỰC ĐEN THÔ KHÔNG ĐỔ BÓNG XÁM TRÊN GIẤY TRẮNG TINH #FFFFFF (áo trắng tinh, da trắng tinh, đặc biệt khung P8 dưới nước nền TRẮNG TINH 100% chỉ vẽ bọt khí viền đen rỗng trắng — CẤM nước xám!); NHÂN VẬT 7.5–8 ĐẦU SẮC SẢO CẬN CẢNH P1–P9 (0 đứng toàn thân lộ chân, 0 cắt đôi đáy khung); TỐI ĐA 3 BÓNG THOẠI/KHUNG với KW TO 1.8X–2.0X DÀY 4X; ĐẶC BIỆT KHÓA CHẾT P12 CHỈ DÙNG ĐÚNG ' + p12ReservedList.length + ' TỪ KHÓA RIÊNG (' + p12ReservedList.join(', ') + ') — 0 LẶP LẠI TỪ CỦA P1..P11!; và NHẮC LẠI ở P4, P10, P11 tròng kính Mr. Tiến chỉ có 2 nét cong đen đóng kín \'^ ^\' + biển ngang ngực BAIGIAIDENROI.COM (kết thúc đúng R-O-I trước .COM)!]',
      '',
      'FINAL GUARDRAIL: Strict 3:2 wide landscape ratio, 0.5% white outer bleed keeping all 4 outer black borders visible and unclipped. Hex codes are color values only, never print them. STRICT 100% UNSHADED RAW 1-BIT BLACK-INK-ON-WHITE-PAPER ONLY (EXCLUSIVELY #000000 solid ink & #FFFFFF pure blank paper — ABSOLUTELY ZERO gray pixels on clothes, skin, ground, rocks, or P8 underwater!). High-craft MATURE 7.5-to-8-head-tall Shonen/Seinen anatomy (ZERO chibi, ZERO tiny full-body standing figures in P1-P9!). Single undivided seamless scene per panel (ZERO horizontal split lines, ZERO bottom inset boxes!). STRICTLY MAX 3 WIDE SPEECH BUBBLES PER PANEL where EVERY ALL-CAPS KEYWORD is VISIBLY 1.8X-2.0X TALLER & 4X THICKER ULTRA-BOLD than tiny hairline connecting words, using EVERY ONE of the ' + keywords.length + ' listed keywords EXACTLY ONCE (P12 exclusively uses ' + p12ReservedList.join(', ') + ' — ZERO duplicates, ZERO fake keywords!), 12 distinct side-tucked micro-SFX, CHEST-LEVEL 38%-width \'BAIGIAIDENROI.COM\' plates (ends strictly with R-O-I before .COM!) in P4/P10/P11, TALL Wuxia bun + villain tumbling in P11, AND Mr. Tien\'s round glasses lenses showing ONLY two joyful curved upward black arches \'^ ^\' with pure blank white underneath in P4, P10, AND P11!',
      '=== [HẾT VERBATIM LOCKED SHELL] ===',
      '',
      '=== BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG (LẶP TỚI KHI 11/11 PASS) ===',
      '1. [Cổng 1 - DIỆT 100% VÙNG XÁM TRÊN ÁO, DA, ĐÁ & NƯỚC P8]: Xác nhận cả 12/12 khung là MỰC ĐEN THÔ KHÔNG TÔ XÁM (unshaded raw 1-bit ink #000000 trên giấy trắng tinh #FFFFFF, đặc biệt P8 nền trắng tinh 100% chỉ có bọt khí viền đen rỗng trắng — 0 nước xám, 0 bóng xám trên áo/mặt/đất!)?',
      '2. [Cổng 2 - DIỆT 100% CHIBI / ĐỨNG TOÀN THÂN & 0 CẮT ĐÔI ĐÁY]: Nhân vật chính & phản diện tỷ lệ Shonen/Seinen trưởng thành 7.5–8 đầu; P1–P9 100% cận cảnh ngực/vai/mặt cắt thân tự nhiên ở viền đáy thật (0 đường kẻ ngang cắt khung!)?',
      '3. [Cổng 3 - KHÓA CHẾT TỐI ĐA 3 BÓNG THOẠI / KHUNG & KW TO 1.8X–2.0X DÀY 4X]: Cả 12/12 khung tối đa đúng 3 bóng tam giác; từ nối siêu mảnh ~7pt còn KW dày to gấp 1.8x–2.0x?',
      '4. [Cổng 4 - KIỂM ĐẾM ĐỘC NHẤT ' + keywords.length + '/' + keywords.length + ' TỪ KHÓA & KHÓA RIÊNG P12 (' + p12ReservedList.join(', ') + ')]: Kiểm đếm P1..P11 đúng ' + p1To11Total + ' từ, P12 dùng ĐỘC QUYỀN ' + p12ReservedList.length + ' từ cuối chưa từng xuất hiện ở P1..P11 (0 trùng lặp, 0 bịa từ giả!)?',
      '5. [Cổng 5 - Chính Tả BAIGIAIDENROI.COM (R-O-I TRƯỚC .COM!) & 3 Biển Ngang Ngực 38%]: Cả 3 biển P4, P10, P11 đánh vần đúng từng chữ B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (chữ I thẳng đứng trước .COM!)?',
      '6. [Cổng 6 - HÌNH HỌC MỰC THUẦN TÚY TRÒNG KÍNH MR. TIẾN Ở CẢ P4, P10, P11]: Cả 3 khung P4, P10, P11 tròng kính tròn CHỈ CÓ 1 NÉT CONG ĐEN HƯỚNG LÊN ^ ^ với khoảng trắng tinh phía dưới?',
      '7. [Cổng 7 - 12 GÓC MÁY ĐIỆN ẢNH ĐA DẠNG + 12 MICRO-SFX BÊN HÔNG]: Đủ 12 góc máy khác biệt + 12 SFX không trùng nằm gọn bên hông?',
      '8. [Cổng 8 - BỘ CHUYỂN THỂ THỜI ĐẠI TRUYỆN (ERA-ADAPTER)]: Cấm đồ lặn cao su hiện đại trên nhân vật cổ trang ở P8/P9?',
      '9. [Cổng 9 - Cao Trào P11]: Búi tóc kiếm hiệp cao rõ + dải lụa đen + phản diện ngã lộn nhào góc dưới-phải?',
      '10. [Cổng 10 - Độ Dài Ngọt 740-920 Từ]: Code block tiếng Anh thuần, sạch [...], sạch tiếng Việt?',
      '11. [Cổng 11 - Khóa Không Tự Vẽ]: Chỉ xuất Báo cáo 11 Cổng + 1 code block FINAL IMAGE PROMPT (KHÔNG gọi tool vẽ ảnh)?',
      '',
      '=== [APP_DATA_BLOCK] ===',
      '- Unit: ' + unitName,
      '- Story Setting: ' + setting,
      '- Story 4 Acts (Part 10A — Nguồn cốt truyện & thời đại gốc):',
      storyText || '(Use chronological 4-act arc synced to the 12 panels below)',
      '- STRICT KEYWORD QUOTA: P1..P11 = ' + p1To11Total + ' KWs | P12 EXCLUSIVE RESERVED = ' + p12ReservedList.length + ' KWs (' + p12ReservedList.join(' | ') + ') | TOTAL = ' + keywords.length + ' UNIQUE KWs (ZERO DUPLICATES!):',
      bucketLines
    ].join('\n');

    var audit = auditCompiledPrompt('STORY', prompt);
    return {
      ready: keywords.length > 0,
      count: keywords.length,
      matchedInStory: synced.matchedCount,
      warning: syncWarn,
      audit: audit,
      prompt: prompt
    };
  }

  function getPostAuditCommand() {
    return [
      'Soi kỹ từng ô/khung trong bức ảnh vừa vẽ và sửa triệt để 1 lần duy nhất (giữ nguyên toàn bộ các ô đã đạt chuẩn):',
      '1. Kiểm tra chính tả từng ký tự của thương hiệu B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M (kết thúc đúng bằng R-O-I ngay trước dấu chấm .COM, mọi ký tự sắc nét rõ ràng) và rà soát chính tả 100% từ tiếng Anh.',
      '2. Kiểm tra kỹ bên trong 2 tròng kính tròn của Thầy Tiến ở TẤT CẢ các khung xuất hiện (đặc biệt P10, P11 của Story và ô cameo WF/Prep/Vocab): xóa mọi chấm tròn đen, vẽ bên trong mỗi tròng kính DUY NHẤT 1 nét cong đen đậm hướng lên ^ ^ (bên dưới nét cong trắng tinh 100%, đang cười tít tắp) + má mochi siêu phính + áo sơ mi trắng tinh nơ chấm bi đen.',
      '3. Với ảnh PREP có bẫy kép: kiểm tra giới từ CHÍNH nằm trong KHUNG CHỮ NHẬT ĐEN ĐẶC (■, chữ trắng khổng lồ, hình vẽ theo nghĩa khung này) và giới từ BẪY nằm ngay bên phải trong VIÊN KHOANH TRÒN VIỀN ĐEN NỀN TRẮNG (◯, chữ đen đậm); đảm bảo không có chữ phụ tự bịa (HELP/SNIP/MONEY/LEFT?).',
      '4. Tẩy sạch toàn bộ mảng tô xám mờ về nhị phân 2 màu 30% đen đặc / 70% giấy trắng tinh và phóng tối đa kích thước chữ + hình cận cảnh.',
      '5. Riêng ảnh STORY 12 khung: Vẽ lại nhân vật chính & phản diện theo tỷ lệ MANGA SHONEN TRƯỞNG THÀNH 7.5-8 đầu (zoom CẬN CẢNH NGỰC/VAI/MẶT ở P1-P9, XÓA SẠCH kiểu đứng toàn thân chibi con nít!), giữ TỐI ĐA 3 BÓNG THOẠI/KHUNG (0 vẽ 4 bóng 4 góc!), đẩy TỪ KHÓA IN HOA (KW) to gấp 1.8x-2.0x & siêu đậm dày, tẩy sạch xám trên nền trắng tinh + speedlines đen sắc, 0 đường cắt đáy khung và 0 bịa từ khóa giả ở P12.',
      '6. Riêng ảnh WORD FORM: Thu mỏng hộp đen chứa từ gốc xuống chỉ 11-13% chiều cao ôm sát chữ trắng 1.5px, và phóng TỪ PHÁT SINH bên dưới to hết cỡ xếp khít nhau không chừa khoảng trắng dọc.',
      '-> Xuất lại ngay 1 bản tỷ lệ ngang 3:2 sắc nét hoàn hảo.'
    ].join('\n');
  }


  // ==========================================================================
  // V9.6 IMMUTABLE RUNTIME RULE GATEKEEPER (AUTO-VERIFIES EVERY COMPILED PROMPT!)
  // Shared 1:1 between Frontend (v91_meta_prompt_engine.js) & Backend (gas/Mã.js).
  // ==========================================================================
  function auditCompiledPrompt(kind, promptText) {
    var txt = String(promptText || '');
    var low = txt.toLowerCase();
    var checks = [
      { id: 'R1_SHELL', ok: txt.indexOf('Generate ONE wide 3:2 horizontal landscape image following EVERY SINGLE specification below verbatim') !== -1 },
      { id: 'R2_BRAND_NO_LEAK', ok: txt.indexOf('B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M') !== -1 && txt.indexOf('ROL.COM') === -1 },
      { id: 'R3_BW3070', ok: txt.indexOf('30/70') !== -1 && txt.indexOf('#000000') !== -1 && txt.indexOf('#FFFFFF') !== -1 },
      { id: 'R4_MR_TIEN_ARCHES', ok: txt.indexOf('ONLY ONE thick joyful upward-curved solid-black ink crescent arch') !== -1 && low.indexOf('open eyeballs') === -1 && low.indexOf('dot pupils') === -1 },
      { id: 'R5_TEXT_ONLY_TURN1', ok: txt.indexOf('TUYỆT ĐỐI KHÔNG GỌI CÔNG CỤ VẼ ẢNH') !== -1 },
      { id: 'R6_11GATES', ok: txt.indexOf('BẢNG TỰ SOI LỖI TRUNG THỰC 11 CỔNG') !== -1 }
    ];

    if (kind === 'WF') {
      checks.push({ id: 'R7_WF_SLIM_PILL', ok: txt.indexOf('ONLY 11-13% OF CELL HEIGHT MAX') !== -1 });
      checks.push({ id: 'R8_WF_GIANT_DERIVS', ok: txt.indexOf('1.8X TO 2.0X TALLER CAP HEIGHT') !== -1 && txt.indexOf('1.4X TO 1.6X TALLER') !== -1 });
    } else if (kind === 'PREP') {
      checks.push({ id: 'R7_PREP_BOX_NO_FAKE_TRAP', ok: txt.indexOf('SOLID JET-BLACK (#000000) RECTANGULAR FRAME') !== -1 && txt.indexOf('STRICTLY ZERO HOLLOW CIRCLES ON ANY CELL MARKED [SINGLE-BOX ONLY]') !== -1 });
      checks.push({ id: 'R8_PREP_MACRO', ok: txt.indexOf('40-46% OF CELL HEIGHT') !== -1 });
    } else if (kind === 'VOCAB') {
      checks.push({ id: 'R7_VOCAB_UNIFORM_CELLS', ok: txt.indexOf('ZERO OVERSIZED DOUBLE-WIDE VOCAB CELLS') !== -1 && txt.indexOf('100% IDENTICAL width and height') !== -1 });
      checks.push({ id: 'R8_VOCAB_FULL_MEANING_ABSTRACT', ok: txt.indexOf('FULL-MEANING ABSTRACT & SCIENTIFIC CONCEPT VISUALIZATION PROTOCOL') !== -1 && txt.indexOf('CARBON FOOTPRINT / ECOLOGICAL FOOTPRINT') !== -1 });
    } else if (kind === 'STORY') {
      checks.push({ id: 'R7_STORY_RAW_1BIT_ZERO_GRAY', ok: txt.indexOf('UNSHADED RAW 1-BIT BINARY INK ONLY') !== -1 && txt.indexOf('STRICTLY ZERO GRAY WATER FILL') !== -1 && low.indexOf('demon slayer') === -1 && low.indexOf('bottom 15% strip') === -1 });
      checks.push({ id: 'R8_STORY_MATURE_MAX3_P12_LOCK', ok: txt.indexOf('7.5-TO-8-HEAD-TALL') !== -1 && txt.indexOf('STRICTLY AT MOST 3 SPEECH BUBBLES PER PANEL') !== -1 && txt.indexOf('P12 EXCLUSIVE RESERVED') !== -1 });
    }

    var passed = 0;
    var failedIds = [];
    for (var i = 0; i < checks.length; i++) {
      if (checks[i].ok) passed++;
      else failedIds.push(checks[i].id);
    }
    return {
      ok: failedIds.length === 0,
      passed: passed,
      total: checks.length,
      failedIds: failedIds,
      badge: 'V9.8 • ' + passed + '/' + checks.length + ' Luật Khóa Cứng'
    };
  }

  global.ELT_V91_ENGINE = {
    auditCompiledPrompt: auditCompiledPrompt,
    version: '9.8.0',
    BUILTIN_PREP_TRAPS: BUILTIN_PREP_TRAPS,
    sanitizeVocabList: sanitizeVocabList,
    sanitizeWordFormList: sanitizeWordFormList,
    sanitizePrepList: sanitizePrepList,
    splitPrepPhrase: splitPrepPhrase,
    extractTrapPrepForPhrase: extractTrapPrepForPhrase,
    detectMrTienCell: detectMrTienCell,
    extractKeywordsInStoryOrder: extractKeywordsInStoryOrder,
    describeAlignedZoneGrid: describeAlignedZoneGrid,
    computeVocabGrid: computeVocabGrid,
    computeWordFormGrid: computeWordFormGrid,
    computePrepGrid: computePrepGrid,
    buildVocabMetaPrompt: buildVocabMetaPrompt,
    buildWordFormMetaPrompt: buildWordFormMetaPrompt,
    buildPrepMetaPrompt: buildPrepMetaPrompt,
    buildStoryMetaPrompt: buildStoryMetaPrompt,
    getPostAuditCommand: getPostAuditCommand
  };
})(_host);

  })(_host);
  return _host.ELT_V91_ENGINE;
})();

function extractThemesFromP3Gas_(p3Txt, lockedVoc) {
  var found = [];
  var scan = function (txt) {
    String(txt || "").split("\n").forEach(function (ln) {
      var m = ln.match(/(?:THEME|CHỦ ĐỀ)\s*\d*\s*[:\-–—]\s*([^|\n\]]+)/i);
      if (m && m[1]) {
        var clean = m[1].replace(/\*+/g, "").replace(/\]/g, "").trim().toUpperCase();
        if (clean && clean.length >= 3 && found.indexOf(clean) === -1) found.push(clean);
      }
    });
  };
  scan(p3Txt);
  if (found.length < 3) scan(lockedVoc);
  return [
    "// " + (found[0] || "SECTION 1: KEY VOCABULARY"),
    "// " + (found[1] || "SECTION 2: TOPICS & CONCEPTS"),
    "// " + (found[2] || "SECTION 3: COLLOCATIONS & ACTIONS")
  ];
}

function extractThemedVocabGroupsGas_(p3Txt, lockedVoc, invVoc) {
  var groups = [[], [], []];
  var seen = {};
  var curIdx = 0;
  var pushWord = function (rawW, idx) {
    var cleaned = String(rawW || "")
      .replace(/\{internal concept[\s\S]*?\}/gi, "")
      .replace(/\*\*/g, "").replace(/\*/g, "")
      .replace(/\/[^\/]+\//g, "").replace(/\([^)]*\)/g, "")
      .replace(/^\s*-\s*/, "").replace(/\s+/g, " ").trim().toUpperCase();
    if (!cleaned || /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(cleaned)) return;
    if (seen[cleaned]) return;
    seen[cleaned] = true;
    groups[Math.max(0, Math.min(2, idx))].push(cleaned);
  };

  var themeHitCount = 0;
  String(p3Txt || "").split("\n").forEach(function (line) {
    var t = line.trim();
    var thM = t.match(/(?:THEME|CHỦ ĐỀ)\s*(\d)?\s*[:\-–—]/i);
    if (thM && (!isMarkdownTableRow_(t) || /^(?:\|\s*)?(?:THEME|CHỦ ĐỀ)/i.test(t) || /\|\s*(?:THEME|CHỦ ĐỀ)/i.test(t))) {
      curIdx = thM[1] ? Math.max(0, Math.min(2, parseInt(thM[1], 10) - 1)) : Math.min(2, themeHitCount);
      themeHitCount++;
      return;
    }
    if (!isMarkdownTableRow_(t)) return;
    var cells = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.replace(/\*\*/g, "").trim(); });
    if (cells.length < 3 || /^no\.?$/i.test(cells[0]) || /^:?-{2,}:?$/.test(cells[0])) return;
    if (/^(?:chủ đề|theme)/i.test(cells[0]) || /^(?:chủ đề|theme)/i.test(cells[1] || "")) return;
    if (cells[1]) pushWord(cells[1], curIdx);
  });

  if (lockedVoc) {
    var lIdx = 0, lHits = 0;
    String(lockedVoc).split("\n").forEach(function (line) {
      var t = line.trim();
      var thM = t.match(/(?:THEME|CHỦ ĐỀ)\s*(\d)?\s*[:\-–—]/i);
      if (thM) {
        lIdx = thM[1] ? Math.max(0, Math.min(2, parseInt(thM[1], 10) - 1)) : Math.min(2, lHits);
        lHits++;
        return;
      }
      var mItem = t.match(/^\d+[.)]\s*([^(\/—–\-:]+)/);
      if (mItem && mItem[1]) pushWord(mItem[1], lIdx);
    });
  }

  var nonEmpty = groups.filter(function (g) { return g.length > 0; }).length;
  return nonEmpty === 3 ? groups : null;
}

function extractCleanPrepSplitGas_(p2Txt, lockedPrep) {
  var preps = [], pvs = [], seenMap = {}, confuseMap = {};
  var curKey = "";
  String(lockedPrep || "").split("\n").forEach(function (line) {
    var t = line.trim();
    if (/^[-•]?\s*dễ\s*nhầm\s*:/i.test(t) && curKey) {
      confuseMap[curKey] = t.replace(/^[-•]?\s*dễ\s*nhầm\s*:/i, "").trim();
      return;
    }
    var mHead = t.match(/^\d+[.)]\s*([^(\/—–\-:]+)/);
    if (mHead && mHead[1]) {
      curKey = mHead[1].replace(/\*+/g, "").replace(/\s+/g, " ").trim().toLowerCase();
    }
  });

  var mode = "A";
  var addClean = function (rawPh, bucket, inlineMeaning) {
    var cleaned = String(rawPh || "")
      .replace(/\{internal concept[\s\S]*?\}/gi, "")
      .replace(/\([^)]*\)/g, "").replace(/\*+/g, "").replace(/\s+/g, " ").trim();
    if (!cleaned || cleaned.split(/\s+/).length < 2) return;
    var k = cleaned.toLowerCase();
    var mTrap = String(inlineMeaning || "").match(/\[(?:⚠️\s*)?DỄ\s*NHẦM\s*:([^\]]+)\]/i);
    var confTxt = confuseMap[k] || (mTrap && mTrap[1] ? mTrap[1].trim() : "");
    if (seenMap[k]) {
      if (!seenMap[k].confuse && confTxt) seenMap[k].confuse = confTxt;
      return;
    }
    var obj = { phrase: cleaned, confuse: confTxt };
    seenMap[k] = obj;
    bucket.push(obj);
  };

  String(p2Txt || "").split("\n").forEach(function (line) {
    var t = line.trim();
    if (/PHRASAL\s+VERBS/i.test(t) && !isMarkdownTableRow_(t)) { mode = "B"; return; }
    if (/PREPOSITIONS/i.test(t) && !isMarkdownTableRow_(t)) { mode = "A"; return; }
    if (!isMarkdownTableRow_(t)) return;
    var cells = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.replace(/\*\*/g, "").trim(); });
    if (cells.length < 3 || /^no\.?$/i.test(cells[0]) || /^:?-{2,}:?$/.test(cells[0])) return;
    var prepCol = (mode === "A" && cells.length >= 8) ? cells[1].trim() : "";
    var phrase = (mode === "A" && cells.length >= 8) ? cells[2] : cells[1];
    var meaningCell = (mode === "A" && cells.length >= 8) ? (cells[4] || "") : (cells[3] || "");
    if (prepCol && phrase && !new RegExp("\\b" + prepCol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(phrase)) {
      phrase = phrase + " " + prepCol.toUpperCase();
    }
    addClean(phrase, mode === "A" ? preps : pvs, meaningCell);
  });

  if (lockedPrep) {
    var lMode = "A";
    String(lockedPrep).split("\n").forEach(function (line) {
      var t = line.trim();
      if (/PHRASAL\s+VERBS/i.test(t)) { lMode = "B"; return; }
      if (/PREPOSITIONS/i.test(t)) { lMode = "A"; return; }
      var mHead = t.match(/^\d+[.)]\s*([^(\/—–\-:]+)/);
      if (mHead && mHead[1]) {
        var ph = mHead[1].trim();
        var k = ph.replace(/\*+/g, "").trim().toLowerCase();
        var isPrep = lMode === "A" || /^be\s+/i.test(k) || /^(?:in|on|at|by|for|with|without|under|from|to)\s+/i.test(k);
        addClean(ph, isPrep ? preps : pvs, confuseMap[k] || "");
      }
    });
  }
  return { preps: preps, pvs: pvs };
}

function compileV91SuperMetaPromptGas_(kind, ctx, inv, story8A) {
  var unitRaw = String((ctx && (ctx.unitTitle || ctx.unitName || ctx.jobKey)) || "UNIT").replace(/_/g, " ").toUpperCase();
  var shortUnit = unitRaw.split(":")[0].trim() || unitRaw;
  var p1Txt = (ctx && ctx.partsText && ctx.partsText[1]) || "";
  var p2Txt = (ctx && ctx.partsText && ctx.partsText[2]) || "";
  var p3Txt = (ctx && ctx.partsText && ctx.partsText[3]) || "";

  if (kind === "WF") {
    var wfSource = [];
    String((inv && inv.wfInv) || "").split("\n").forEach(function (ln) {
      var mR = ln.match(/ROOT:\s*([^|{]+)/i);
      var mD = ln.match(/DERIVATIVES(?:\s*\(\d+\))?:\s*(.+)$/i);
      if (mR && mD) {
        wfSource.push({
          root: mR[1].replace(/\*+/g, "").trim(),
          derivatives: mD[1].split(/[,;]+/).map(function (d) { return d.replace(/\*+/g, "").trim(); }).filter(Boolean)
        });
      }
    });
    var builtWf = ELT_V95_ENGINE_GAS_.buildWordFormMetaPrompt({
      unitTitle: "BAIGIAIDENROI.COM / " + shortUnit + ": WORD FORM",
      sectionTitle: "// WORD FORM FAMILIES",
      families: wfSource.length ? wfSource : ((ctx && ctx.lockedWf) || "")
    });
    return "### IMAGE PROMPT 1 — WORD FORM (V9.8 ZERO-COMPROMISE SUPER META-PROMPT)\n\n" + builtWf.prompt;
  }

  if (kind === "PREP") {
    var sp = extractCleanPrepSplitGas_(p2Txt, (ctx && ctx.lockedPrep) || "");
    var builtPrep = ELT_V95_ENGINE_GAS_.buildPrepMetaPrompt({
      unitTitle: "BAIGIAIDENROI.COM / " + shortUnit + ": PREP & PHRASAL VERBS",
      section1: "// 1. PREPOSITIONS",
      section2: "// 2. PHRASAL VERBS",
      prepositions: sp.preps,
      phrasalVerbs: sp.pvs,
      enableTraps: true
    });
    return "### IMAGE PROMPT 2 — PREP & PHRASAL VERBS (V9.8 ZERO-COMPROMISE SUPER META-PROMPT)\n\n" + builtPrep.prompt;
  }

  if (kind === "VOCAB") {
    var themes = extractThemesFromP3Gas_(p3Txt, (ctx && ctx.lockedVoc) || "");
    var themedGroups = extractThemedVocabGroupsGas_(p3Txt, (ctx && ctx.lockedVoc) || "", inv && inv.vocInv);
    var flatVoc = String((inv && inv.vocInv) || (ctx && ctx.lockedVoc) || "").split("\n")
      .map(function (s) { return s.replace(/\{internal concept[\s\S]*?\}/gi, "").replace(/^\s*-\s*/, "").replace(/\*+/g, "").trim(); })
      .filter(function (s) { return s && !/^TOTAL VOCAB/i.test(s) && !/^\[/.test(s); });
    var vocMeaningMapGas = {};
    String(p3Txt || "").split("\n").forEach(function (ln) {
      var t = ln.trim();
      if (!isMarkdownTableRow_(t)) return;
      var cs = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.replace(/\*\*/g, "").trim(); });
      if (cs.length >= 4 && cs[1] && cs[3] && !/^no\.?$/i.test(cs[0])) {
        var wk = cs[1].replace(/\*/g, "").replace(/\/[^\/]+\//g, "").replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim().toUpperCase();
        if (wk && !vocMeaningMapGas[wk]) vocMeaningMapGas[wk] = cs[3].slice(0, 110);
      }
    });
    var builtVoc = ELT_V95_ENGINE_GAS_.buildVocabMetaPrompt({
      unitTitle: "BAIGIAIDENROI.COM / " + shortUnit + ": VOCABULARY",
      section1: themes[0],
      section2: themes[1],
      section3: themes[2],
      themedGroups: themedGroups,
      meaningMap: vocMeaningMapGas,
      items: flatVoc
    });
    return "### IMAGE PROMPT 3 — VOCABULARY (V9.8 ZERO-COMPROMISE SUPER META-PROMPT)\n\n" + builtVoc.prompt;
  }

  var flatKw = String((inv && inv.vocInv) || (ctx && ctx.lockedVoc) || "").split("\n")
    .map(function (s) { return s.replace(/\{internal concept[\s\S]*?\}/gi, "").replace(/^\s*-\s*/, "").replace(/\*+/g, "").trim(); })
    .filter(function (s) { return s && !/^TOTAL VOCAB/i.test(s) && !/^\[/.test(s); });
  var builtStory = ELT_V95_ENGINE_GAS_.buildStoryMetaPrompt({
    unitName: unitRaw,
    storySetting: "Bám sát 100% bối cảnh, thời đại và nhân vật trong Truyện 4 Hồi (10A) bên dưới.",
    castBible: "Giữ nguyên 100% tên nhân vật chính và phản diện của Truyện 10A theo nét Manga Shonen/Seinen Nhật Bản trưởng thành (tóc đen bóng tỉa gai sắc, áo trắng tinh hoặc đen tuyền 1-bit).",
    storyText: String(story8A || ""),
    keywords: flatKw
  });
  return "━━━━━━━━ PART 10C — 12-PANEL COMIC SUPER META-PROMPT (V9.8 PURE 1-BIT SHONEN) ━━━━━━━━\n\n" + builtStory.prompt;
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
    if (/^\d+\.?$/.test(cells[0])) {
      curFam = { root: word.toUpperCase(), meaning: meaning, derivs: [] };
      wfFamilies.push(curFam);
    } else if (curFam) {
      var wUpG = word.replace(/\*/g, "").trim().toUpperCase();
      if (wUpG && wUpG !== curFam.root.replace(/\*/g, "") && curFam.derivs.indexOf(wUpG) === -1) curFam.derivs.push(wUpG);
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
    var prepColG = (modeP2 === "A" && cells.length >= 8) ? cells[1].trim() : "";
    var phrase = (modeP2 === "A" && cells.length >= 8) ? cells[2] : cells[1];
    if (prepColG && phrase && !new RegExp("\\b" + prepColG.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(phrase)) {
      phrase = phrase + " " + prepColG.toUpperCase();
    }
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
    var isThemeAny = /^(?:chủ đề|theme)\s*\d*/i.test(cells[0]) || /^(?:chủ đề|theme)\s*\d*/i.test(cells[1] || "");
    if (isThemeAny) {
      var thLabel = (/^(?:chủ đề|theme)/i.test(cells[0]) ? cells[0] : cells[1]).toUpperCase();
      vocLines.push("\n[" + thLabel + "]");
      return;
    }
    if (cells[1] && !/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(cells[1])) {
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
  "MASTER FULL-A4 LANDSCAPE & AIRY 1-BIT B&W PRINT LOCK (NON-NEGOTIABLE):\n" +
  "- EXACT CANVAS & ORIENTATION: Full ISO A4 Landscape page (297mm x 210mm, exact 1.414:1 horizontal aspect ratio — NEVER square, NEVER 4:3, NEVER portrait). Flat 2D straight-on upright frontal graphic (0-degree tilt; ZERO 3D desk/paper mockup, ZERO angled perspective, ZERO drop shadows).\n" +
  "- READING FLOW: Strictly LEFT-TO-RIGHT, TOP-TO-BOTTOM across the entire A4 sheet (Western educational reading order — NEVER right-to-left).\n" +
  "- 100% EDGE-TO-EDGE FULL-A4 UTILIZATION: Razor-thin 0-1mm outer margins, ZERO thick blank borders, ZERO wasted dead whitespace anywhere on the A4 sheet.\n" +
  "- POLISHED EDITORIAL JAPANESE MANGA INKWORK WITH DIVERSE MULTI-STYLE CAST (EXACT 30/70 B&W CONTRAST + LOW-HORIZON 0.5pt BACKGROUND — ZERO CLONE FACES & NEVER CHILDISH!):\n" +
  "  * 1. RICH CHARACTER & STYLE DIVERSITY (ZERO REPETITIVE CLONE FACES!): Draw refined, detailed, mature modern Japanese editorial manga characters (blending elegant Shojo, Slice-of-Life, Shonen & Seinen manga craft — NEVER stubby 4-head kids-book cartoons, NEVER baby clipart, AND NEVER repeating one identical angular male face across cells!). Actively vary EVERY adjacent cell with distinct genders, ages, facial structures, hairstyles, outfits, poses & emotions: stylish female characters (long flowing hair, ponytails, bob cuts, braids, hair clips, expressive graceful eyes — students, young women, female doctors/engineers/singers/mothers/grandmothers), varied male characters (neat schoolboys, gentle scholars with glasses, athletes, chefs, workmen, calm monks, kind grandfathers), plus crisp iconic objects/landmarks where fitting!\n" +
  "  * 2. EXACT 30% SOLID BLACK / 70% PURE WHITE FOREGROUND CONTRAST: Ink foreground figures with confident uniform-crisp 1.5-1.7pt outer black contours + 0.7pt clean interior detail. Place FLAT SOLID JET-BLACK (#000000) ONLY on (a) hair with 2-3 crisp white highlight streaks and (b) ONE dark garment accent (vest/jacket/sash/ribbon/skirt) contrasting starkly against PURE 100% UNSHADED WHITE SKIN and clean white shirts/outfits (only 3-5 clean fold lines — STRICTLY ZERO crosshatching, ZERO stippling, ZERO gray shading!).\n" +
  "  * 3. LOW-HORIZON 0.5pt UNSHADED BACKGROUND SEPARATION (TOP 65% PURE BLANK WHITE #FFFFFF): Keep the UPPER 65% of EVERY cell/panel 100% BLANK PURE WHITE (#FFFFFF) for instant readability. Draw any minimal architectural/scenic context cue ONLY LOW in the bottom 25-35% using THIN 0.5pt UNSHADED CONTOUR LINES with ZERO solid-black fills in the background! STRICTLY BANNED: rain streaks, black smoke clouds, hatched skies, dense trees/coral/waves, ink splatters, screentone, or gray washes!\n" +
  "  * 4. MR. TIEN CHARACTER LOCK (YOUTHFUL, ENERGETIC, KIND CHUBBY TEACHER ~28-32 YRS — ZERO WRINKLES / NEVER OLD!):\n" +
  "     - LOOK: Visibly CHUBBY/PLUMP **youthful young-adult Vietnamese teacher (~28-32 years old)** with a **smooth, wrinkle-free, youthful, warm, kind-hearted, beaming friendly round face ('tre trung, phuc hau, de thuong, than thien' — STRICTLY ZERO wrinkles, ZERO laugh lines, ZERO aging marks!)**, ROUND GLASSES, **neat respectable short swept-back / side-cropped solid-black hair (STRICTLY NEVER middle-parted curtain hair / 're toc 2 mai'!)**, dressed in a crisp collared button-up shirt (or clean casual T-shirt).\n" +
  "     - NON-STORY INFOGRAPHICS (WF / VOCAB / PREP / PHONETICS): Feature Mr. Tien **EXACTLY ONCE (1 single cell per image — NEVER repeated across cells & STRICTLY NEVER holding a megaphone/sign!)**. In that 1 cell, Mr. Tien MUST blend naturally into the setting, action, and meaning of that specific keyword!\n" +
  "  * 5. SPEECH BUBBLES ONLY IN STORY COMIC: Non-story infographics (Word Form, Vocab, Prep, Phonetics, Grammar) MUST NEVER use dialogue speech bubbles — use ONLY clean rounded label capsules/pills & tree branches matching their exact blueprint layouts!\n" +
  "- COLOSSAL GIANT TYPOGRAPHY & 100% VERBATIM COMPLETENESS LOCK (PRIORITY #1): Scale EVERY keyword, derivative, preposition, heading, formula, and bubble text to the ABSOLUTE LARGEST LEGIBLE SIZE (extra-bold condensed comic sans-serif with crisp pure-white halo so artwork never touches letters). NEVER omit a single derivative or preposition from [6. INPUT DATA]!\n";

function buildPart6SubPrompt_(subType, ctx, inv) {
  var unitLabel = formatCleanUnitTitle_(ctx.unitName);
  var outputDiscipline =
    "OUTPUT DISCIPLINE (MASTER EDITORIAL MANGA INFOGRAPHIC ARCHITECT — EXACT 1:1 BLUEPRINT LOCK): Emit ONE complete, hyper-detailed, copy-paste-ready English image-generation prompt using the EXACT 7 numbered bracket headers (`[1. FORMAT & MEDIUM]` through `[7. FINAL RENDERING & TYPOGRAPHY QA CHECKLIST]`).\n" +
    "- STRICT NON-STORY RULES: ZERO speech bubbles or dialogue tails! Use ONLY clean white rounded header capsules/pills & tree labels. Keep exact 30% solid jet-black / 70% pure white foreground contrast + low-horizon 0.5pt unshaded thin backgrounds (upper 65% pure blank white).\n" +
    "- **DIVERSE POLISHED MANGA CAST + EXACTLY 1 CONTEXTUAL MR. TIEN CAMEO (ZERO CLONES, ZERO MEGAPHONE IN VOCAB!):** In `[6. INPUT DATA]`, include **100% OF ALL APPROVED ENGLISH ITEMS** (ZERO omitting, ZERO numbers `1.`/`2.`, ZERO IPA, ZERO Vietnamese, ZERO POS tags, ZERO grade codes L6-L9). Pick **EXACTLY ONE (1) fitting item** in the entire sheet to feature **Youthful (~28-32 yrs, smooth wrinkle-free) kind chubby Mr. Tien** (round glasses, respectable neat short hair with NO center part, collared shirt or clean T-shirt) **blending naturally into that keyword's real-life setting & action — STRICTLY NEVER holding a megaphone or appearing in >1 cell!** For ALL other items, rotate DIFFERENT polished non-childish anime/manga characters (many stylish girls/women + varied boys/men/elders/professions, varied outfits/expressions) or crisp iconic objects so NO two neighboring cells look alike!\n" +
    "- Output ONLY the heading + the 7-section prompt. NO intro, NO commentary, NO markdown code fence.\n\n";

  if (subType === "WF") {
    var wfN = inv.wfCount || 15;
    var use4Rows = wfN >= 15;
    var tierSummary = "", tierRules = "", tierLabels = "";
    if (use4Rows) {
      var r1 = Math.ceil(wfN / 4), r4 = Math.ceil(wfN / 4);
      var rem = Math.max(4, wfN - r1 - r4);
      var r2 = Math.ceil(rem / 2), r3 = Math.max(2, rem - r2);
      var r2L = Math.floor(r2 / 2), r2R = r2 - r2L;
      var r3L = Math.ceil(r3 / 2), r3R = r3 - r3L;
      tierSummary = "4 TIGHT INTERLOCKING ROWS — ROW 1 TOP (" + r1 + "), ROW 2 UPPER-MID (" + r2L + " Left + HUB + " + r2R + " Right), ROW 3 LOWER-MID (" + r3L + " Left + HUB + " + r3R + " Right), ROW 4 BOTTOM (" + r4 + ")";
      tierRules =
        "  * **ROW 1 (TOP — " + r1 + " zones left-to-right):** Full top edge-to-edge width touching Row 2 and the top spikes of the starburst hub.\n" +
        "  * **ROW 2 (UPPER-MID — " + r2L + " Left + STARBURST HUB + " + r2R + " Right):** Directly hugs the upper left/right spikes of the central hub.\n" +
        "  * **ROW 3 (LOWER-MID — " + r3L + " Left + STARBURST HUB + " + r3R + " Right):** Directly beneath Row 2 hugging the lower half of the hub with zero dead space.\n" +
        "  * **ROW 4 (BOTTOM — " + r4 + " zones left-to-right):** Full bottom edge-to-edge width touching Row 3 and the bottom spikes of the hub.";
      tierLabels = "**ROW 1 TOP**, **ROW 2 UPPER-MID (LEFT/RIGHT)**, **ROW 3 LOWER-MID (LEFT/RIGHT)**, and **ROW 4 BOTTOM**";
    } else {
      var rowTop = Math.ceil(wfN * 0.35), rowBot = Math.ceil(wfN * 0.35);
      var rowMid = Math.max(2, wfN - rowTop - rowBot), midL = Math.ceil(rowMid / 2), midR = Math.max(1, rowMid - midL);
      tierSummary = "3 TIGHT INTERLOCKING ROWS — TOP (" + rowTop + "), MIDDLE (" + midL + " Left + HUB + " + midR + " Right), BOTTOM (" + rowBot + ")";
      tierRules =
        "  * **TOP ROW (" + rowTop + " zones left-to-right):** Spans full top edge-to-edge touching the top spikes of the hub.\n" +
        "  * **MIDDLE ROW (" + midL + " Left + STARBURST HUB + " + midR + " Right):** Hugs both sides of the central hub tightly.\n" +
        "  * **BOTTOM ROW (" + rowBot + " zones left-to-right):** Spans full bottom edge-to-edge touching the bottom spikes of the hub.";
      tierLabels = "**TOP ROW**, **MIDDLE LEFT**, **MIDDLE RIGHT**, and **BOTTOM ROW**";
    }
    return "ROLE: Expert Crisp Airy Manga Burst Word-Family Infographic Prompt Compiler.\n" +
      STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" + outputDiscipline +
      "Start output with exact heading:\n### IMAGE PROMPT 1 — WORD FORM MINDMAP (100% ALL P1 ROOTS & DERIVATIVES)\n\n" +
      "EXACT 7-SECTION TEMPLATE TO EMIT (pack 100% of ALL " + wfN + " root families cleanly into " + tierSummary + " in `[6. INPUT DATA]` — ALL CAPS ENGLISH ONLY, ZERO numbers):\n\n" +
      "[1. FORMAT & MEDIUM]\n" +
      "Full ISO A4 Landscape (297mm x 210mm, exact 1.414:1), flat 2D straight-on upright (0-degree), strictly left-to-right, 0-1mm outer margins (100% canvas fill). STRICT 1-BIT PURE BLACK (#000000) & PURE WHITE (#FFFFFF) ONLY — light airy 0.4-0.85pt G-pen & Maru-pen ink on bright clean white paper, ZERO gray fills/shading, ZERO screentone/halftone, ZERO color tint.\n\n" +
      "[2. ART STYLE — CRISP AIRY MANGA BURST INFOGRAPHIC]\n" +
      "Cheerful, expressive modern Japanese school-life manga vignettes with bright clean white backgrounds, crisp light contours, crystal-clear facial emotions and everyday props next to each word cluster (render dark hair with lively white highlight strands — NEVER heavy dark black blobs).\n\n" +
      "[3. MACRO LAYOUT — EXACT 5-ROW MOSAIC + CENTRAL JAGGED MANGA STARBURST HUB]\n" +
      "- Full-bleed A4 Landscape comic-grid mosaic with crisp 2pt black borders (NO separate top title strip!): place a bold **CENTRAL JAGGED MANGA STARBURST EMBLEM** right in the center middle row containing 2 stacked extra-bold black lines on pure white: `BAIGIAIDENROI.COM` / `" + unitLabel + ": WORD FORM` (NO grade codes, ZERO overlap over any cell text!).\n" +
      "- **INTERLOCKING HORIZONTAL TIERS AROUND THE CENTRAL STARBURST:**\n" + tierRules + "\n\n" +
      "[4. EXACT CELL ANATOMY — LEFT 42% TEXT TREE / RIGHT 58% DIVERSE MANGA SCENE (ZERO SPEECH BUBBLES!)]\n" +
      "- **LEFT 42% OF CELL:** Top-left crisp white **rounded pill capsule** (`1.6pt` black outline, NO bubble tail) with colossal extra-bold ALL-CAPS ROOT (`#000000`, keep `*` if MUST) ➔ directly underneath, a clean **vertical black L-branch tree stem (`├──`, `└──`)** listing 100% OF EVERY DERIVATIVE stacked vertically in bold ALL-CAPS (`>=65%` root height).\n" +
      "- **RIGHT 58% OF CELL:** Detailed, polished, non-childish B&W manga character(s) & concrete visual props illustrating the root's meaning (rotating diverse female/male characters, professions, ages, outfits & expressions — ZERO clone faces, 30/70 B&W contrast, 0.5pt minimal background!).\n\n" +
      "[5. NEGATIVE CONSTRAINTS]\n" +
      "ZERO gray fills/shading, ZERO screentone/halftone, ZERO color tint, ZERO dark muddy areas, ZERO blank outer borders, ZERO 3D mockup, ZERO numbers (`1.`, `2.`), ZERO Vietnamese, ZERO IPA, ZERO POS tags, ZERO grade codes.\n\n" +
      "[6. INPUT DATA]\n" +
      "- Dedicated Slim Top Title Bar (Zero Overlap): \"BAIGIAIDENROI.COM\" / \"" + unitLabel + ": WORD FORM\"\n" +
      "- Organize 100% of ALL " + wfN + " root families left-to-right into " + tierLabels + " (format: `• ROOT | ↳ DERIV_1, ↳ DERIV_2... | Visual Cue: ...`):\n\n" +
      "[7. FINAL RENDERING & TYPOGRAPHY QA CHECKLIST]\n" +
      "- Confirm exact " + wfN + "/" + wfN + " roots & 100% derivatives in ALL CAPS, bright airy 1-bit `#000000/#FFFFFF` ink only, zero ink touching text.\n\n" +
      "=== 100% APPROVED P1 INVENTORY ===\n" + inv.wfInv;
  }

  if (subType === "PREP") {
    return "ROLE: Expert Crisp Airy Manga Burst 2-Group Infographic Prompt Compiler.\n" +
      STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" + outputDiscipline +
      "Start output with exact heading:\n### IMAGE PROMPT 2 — PREPOSITIONS & PHRASAL VERBS MINDMAP (100% ALL P2A & P2B)\n\n" +
      "EXACT 7-SECTION TEMPLATE TO EMIT (fill `[6. INPUT DATA]` with 100% ALL Prepositions on Left Half and 100% ALL Phrasal Verbs on Right Half — pick the best panoramic scene for the wide bottom strip; ZERO item numbers):\n\n" +
      "[1. FORMAT & MEDIUM]\n" +
      "Full ISO A4 Landscape (297mm x 210mm, exact 1.414:1), flat 2D straight-on upright (0-degree), strictly left-to-right, 0-1mm outer margins (100% canvas fill). STRICT 1-BIT PURE BLACK (#000000) & PURE WHITE (#FFFFFF) ONLY — light airy 0.4-0.85pt G-pen & Maru-pen linework on bright clean white paper, ZERO gray fills/shading, ZERO screentone/halftone, ZERO color tint.\n\n" +
      "[2. ART STYLE — CRISP AIRY MANGA BURST INFOGRAPHIC]\n" +
      "Cheerful expressive school-life manga comic vignettes with bright pure-white backgrounds, crisp light black ink contours, unmistakable action poses/props, and crisp white rounded speech/label bubbles.\n\n" +
      "[3. MACRO LAYOUT — EXACT ASYMMETRIC 60% LEFT / 40% RIGHT SPLIT + CENTER-RIGHT JAGGED STARBURST]\n" +
      "- **LEFT 60% (`1. PREPOSITIONS`):** Slanted solid-black ribbon banner at top reading `1. PREPOSITIONS` in bold white ALL-CAPS, followed by 3–4 tight rows of 3–4 crisp black-bordered manga cells covering 100% ALL Prepositions.\n" +
      "- **RIGHT 40% (`2. PHRASAL VERBS & VERB PHRASES`):** Solid-black rectangular top banner reading `2. PHRASAL VERBS & VERB PHRASES` in bold white ALL-CAPS, followed by a 2-column grid + **1 wide panoramic bottom showcase panel** covering 100% ALL Phrasal Verbs.\n" +
      "- **CENTER-RIGHT JAGGED STARBURST HUB:** Crisp jagged manga starburst anchored cleanly in the center-right open junction reading `BAIGIAIDENROI.COM` / `" + unitLabel + ": PREP & PHRASAL VERBS` (ZERO overlap with ANY header ribbon or cell text!).\n\n" +
      "[4. EXACT CELL ANATOMY — TOP 28% ROUNDED LABEL CAPSULE + BOTTOM 72% DIVERSE ACTION SCENE (ZERO SPEECH BUBBLES!)]\n" +
      "- Top 28% of EVERY cell: crisp white **rounded rectangular pill box** (NO speech bubble tail!) printing ONLY the English phrase in `#000000` with exact 2-line hierarchy: bold lowercase base words on Line 1 + **GIGANTIC EXTRA-BOLD ALL-CAPS PREPOSITION/PARTICLE** on Line 2 (keep `*` if MUST — e.g., `be based` / **`ON`**, `be dependent` / **`ON*`**, `stay away` / **`FROM`**).\n" +
      "- Bottom 72%: expressive, diverse, polished manga character(s) acting out the phrase (varying women/girls/boys/chefs/elders/families — ZERO repetitive clone faces, 30/70 B&W contrast, 0.5pt minimal background!).\n\n" +
      "[5. NEGATIVE CONSTRAINTS]\n" +
      "ZERO gray fills/shading, ZERO screentone/halftone, ZERO color tint, ZERO dark heavy blobs, ZERO blank borders, ZERO 3D mockup, ZERO numbers (`1.`, `2.`), ZERO Vietnamese, ZERO IPA, ZERO POS tags, ZERO grade codes.\n\n" +
      "[6. INPUT DATA]\n" +
      "- Dedicated Slim Top Title Bar (Zero Overlap): \"BAIGIAIDENROI.COM\" / \"" + unitLabel + ": PREP & PHRASAL VERBS\"\n" +
      "- List 100% ALL Prepositions (Left Half) and 100% ALL Phrasal Verbs (Right Half) with concrete airy manga visual cues (NO numbers before phrases).\n\n" +
      "[7. FINAL RENDERING & TYPOGRAPHY QA CHECKLIST]\n" +
      "- Confirm 100% items included, exact ALL-CAPS preposition/particle emphasis, bright airy 1-bit pure B&W, zero ink crossing text.\n\n" +
      "=== 100% APPROVED P2 INVENTORY ===\n" + inv.prepInv;
  }

  return "ROLE: Expert Crisp Airy Manga Burst Thematic Vocabulary Infographic Prompt Compiler.\n" +
    STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" + outputDiscipline +
    "Start output with exact heading:\n### IMAGE PROMPT 3 — VOCABULARY MINDMAP (100% ALL P3 ITEMS BY THEMES)\n\n" +
    "EXACT 7-SECTION TEMPLATE TO EMIT (distribute 100% ALL " + (inv.vocCount || "listed") + " Vocabulary items across 3 crisp Theme Zones — translate Vietnamese Theme names to crisp ALL-CAPS English; ZERO item numbers):\n\n" +
    "[1. FORMAT & MEDIUM]\n" +
    "Full ISO A4 Landscape (297mm x 210mm, exact 1.414:1), flat 2D straight-on upright (0-degree), strictly left-to-right, 0-1mm outer margins (100% full-page fill). STRICT 1-BIT PURE BLACK (#000000) & PURE WHITE (#FFFFFF) ONLY — light airy 0.4-0.85pt G-pen & Maru-pen linework on bright clean white paper, ZERO gray fills/shading, ZERO screentone/halftone, ZERO color tint.\n\n" +
    "[2. ART STYLE — CRISP AIRY MANGA BURST INFOGRAPHIC]\n" +
    "Energetic, friendly modern Japanese school-life manga infographic: expressive teen characters, super-clear everyday objects/actions on clean pure-white backgrounds, crisp slanted black ribbon headers with bold white ALL-CAPS titles, and clean white rounded bubbles for every keyword.\n\n" +
    "[3. MACRO LAYOUT — EXACT 3-THEME GRID (TOP 4×4 + 4×4 / BOTTOM FULL-WIDTH 8×2) + COMPACT CENTER-LOWER STARBURST]\n" +
    "- **TOP HALF (58% HEIGHT) SPLIT VERTICALLY BY BOLD DOUBLE DIVIDER:**\n" +
    "  * **TOP-LEFT ZONE 1:** Slanted solid-black ribbon **`1. [ENGLISH THEME 1]`** directly above a crisp **4-column × 4-row grid** (16 cells).\n" +
    "  * **TOP-RIGHT ZONE 2:** Slanted solid-black ribbon **`2. [ENGLISH THEME 2]`** directly above a crisp **4-column × 4-row grid** (16 cells).\n" +
    "- **COMPACT CENTER-LOWER JAGGED STARBURST EMBLEM:** Crisp jagged starburst sitting neatly at the center junction right above Zone 3 reading `BAIGIAIDENROI.COM` / `" + unitLabel + ": VOCABULARY` (NEVER covering any cell label or theme banner!).\n" +
    "- **BOTTOM HALF (42% HEIGHT) FULL-WIDTH ZONE 3:** Wide slanted solid-black ribbon **`3. [ENGLISH THEME 3]`** spanning 100% page width directly above an **8-column × 2-row grid** (16–18 cells).\n\n" +
    "[4. EXACT CELL ANATOMY — TOP 25% LABEL CAPSULE + BOTTOM 75% DIVERSE SCENE (ZERO SPEECH BUBBLES!)]\n" +
    "- Top 25% of EVERY cell: crisp white rounded pill box (NO dialogue tail!) containing ONLY the exact **ALL-CAPS ENGLISH COLLOCATION (+ `*` if MUST)** stacked cleanly onto 1–2 bold lines.\n" +
    "- Bottom 75%: polished, diverse manga illustration (rotating varied women/girls/men/boys/families/monks/farmers OR crisp iconic objects/buildings — ZERO clone faces, 30/70 B&W contrast, 0.5pt minimal background!).\n" +
    "- ZERO item numbers (`1.`, `2.`), ZERO Vietnamese, ZERO IPA, ZERO POS tags, ZERO example sentences.\n\n" +
    "[5. NEGATIVE CONSTRAINTS]\n" +
    "ZERO gray fills/shading, ZERO screentone/halftone, ZERO color tint, ZERO heavy black blobs, ZERO blank borders, ZERO 3D mockup, ZERO numbers, ZERO Vietnamese/IPA/POS/grade codes.\n\n" +
    "[6. INPUT DATA]\n" +
    "- Dedicated Slim Top Title Bar (Zero Overlap): \"BAIGIAIDENROI.COM\" / \"" + unitLabel + ": VOCABULARY\"\n" +
    "- Distribute 100% ALL items cleanly across Zone 1, Zone 2, Zone 3 with vivid airy manga visual cues (NO numbers before words).\n\n" +
    "[7. FINAL RENDERING & TYPOGRAPHY QA CHECKLIST]\n" +
    "- Confirm 100% count, ALL CAPS + exact `*`, bright airy 1-bit pure B&W, zero ink colliding with text, 100% A4 Landscape edge-to-edge fill.\n\n" +
    "=== 100% APPROVED P3 INVENTORY ===\n" + inv.vocInv;
}

function buildPart7B50QSub_(ctx, part7AText) {
  return "GLOBAL ROLE=Linguistics+ELT+Grammar+HSG Expert. GRADE=" + ctx.gradeCode + " — " + ctx.unitName + " (" + ctx.targetCeiling + ").\n" +
    "XƯNG HÔ: luôn xưng \"" + STAGE5_BRAND.selfPronoun + "\", gọi \"" + STAGE5_BRAND.studentPronoun + "\". NO INTRO/OUTRO CHATTER. NEVER USE HTML/LATEX/$.\n" +
    (ctx.strictOriginal ? "ORIGINALITY LOCK: Author 100% BRAND-NEW original sentences/questions; NEVER copy verbatim from reference exams.\n" : "") +
    "NHIỆM VỤ (NHỊP 7B): Dựa 100% vào cây LÝ THUYẾT bên dưới, viết ĐẦY ĐỦ 2 MỤC:\n\n" +
    "### II. QUESTION BANK — 50 CÂU SENTENCE TRANSFORMATION\n" +
    "Mở đầu Mục II bằng ĐÚNG 1 câu lời chào nguyên văn sau: `Chào các bạn, thầy Tiến đã soạn xong bộ bài tập biến đổi câu (Sentence Transformation) bám sát " + String(ctx.unitName || "Unit 7").replace(/_/g, " ").replace(/\bUNIT\s+(\d+)/i, "Unit $1") + ". Các bạn nhớ học bài + làm bài luyện tập để đạt kết quả tốt nhất nha.`\n" +
    "- **CHỈ CHIA ĐÚNG 2 LEVEL (`EASY` VÀ `HARD`) VÀ GOM NHÓM LIÊN TIẾP THEO TỪNG CẤU TRÚC / CHỦ ĐIỂM BIẾN ĐỔI (BẮT BUỘC):**\n" +
    "  * `**PART A: EASY LEVEL (Q1–Q25)**` — chia thành 4 nhóm liên tiếp (`• Group 1: <Cấu trúc cơ bản 1 của Unit> (Q1–Q6)` ... `• Group 4: <Cấu trúc cơ bản 4 của Unit> (Q19–Q25)`), BÁM 100% các cấu trúc trong cây Lý thuyết 7A bên dưới!\n" +
    "  * `**PART B: HARD LEVEL (Q26–Q50)**` — chia thành 4 nhóm nâng cao/bẫy thi liên tiếp (`• Group 5: <Cấu trúc nâng cao/bẫy 1 của Unit> (Q26–Q31)` ... `• Group 8: <Ngoại lệ & bẫy tổng hợp của Unit> (Q45–Q50)`), TUYỆT ĐỐI không lạc sang chủ điểm ngữ pháp của Unit khác!\n" +
    "- **CÂU GỐC CHUẨN GỌN 8–12 TỪ:** Từ vựng A1–A2 đơn giản, thú vị, đủ S+V. KHÔNG lộ đáp án ở mục II.\n" +
    "- **LUẬT 1 — VIẾT HOA CỤM TỪ GỢI Ý BIẾN ĐỔI NGAY TRONG CÂU GỐC (100% CÂU) & CẤM TỪ KHÓA TRÙNG CHÍNH CỤM GỢI Ý!**\n" +
    "  * TUYỆT ĐỐI CẤM cho câu gốc `We are happy BECAUSE...` rồi bắt dùng `(BECAUSE)` (trùng y từ gốc = vô nghĩa!). `(KEYWORD)` PHẢI là từ khóa của cấu trúc ĐÍCH (VD: `We are happy BECAUSE... (AS)` hoặc `(BECAUSE OF)`!).\n" +
    "- **LUẬT 2 — CÔNG THỨC CHUYỂN ĐỔI FULL ĐẦY ĐỦ PHÂN CÁCH BẰNG DẤU `+` TRONG `[FORMULA_A ⇔ FORMULA_B]` (BẮT BUỘC 100% — HỆ THỐNG TỰ IN NGƯỢC 180° TRÊN WORD HS!):**\n" +
    "  * Khuôn chuẩn bắt buộc cho mọi câu (KHÔNG bọc `**` quanh STT hay `(KEYWORD)` hay `[...]`!):\n" +
    "    `<STT>. <Câu gốc 8–12 từ có CỤM GỢI Ý VIẾT HOA>. (<KEYWORD>) [<CÔNG THỨC ĐẦY ĐỦ CÓ DẤU + A ⇔ CÔNG THỨC ĐẦY ĐỦ CÓ DẤU + B>]`\n" +
    "    `→ `\n" +
    "  * MỌI `[...]` BẮT BUỘC ghi **FULL ĐẦY ĐỦ TỪNG THÀNH PHẦN CÁCH NHAU BẰNG DẤU `+`** (`S + V`, `V0`, `V-ING`, `TO + V0`, `V3/ED`, `N/NP`, `SB`, `DIST`): VD `[IT IS + DIST + FROM A TO B ⇔ THE DISTANCE + FROM A TO B + IS + DIST]`, `[S + SHOULD + V + O ⇔ O + SHOULD + BE + V3/ED]`, `[S + SPEND + TIME + V-ING ⇔ IT TAKES + SB + TIME + TO + V0]`, `[BECAUSE + S + V ⇔ BECAUSE OF + N/V-ING]`, `[S + HAD BETTER NOT + V0 ⇔ S + SHOULDN'T + V0]`. **CẤM TUYỆT ĐỐI** ghi cụt lủn thiếu dấu `+` kiểu `✗ [because ⇔ as]` hay `✗ [must not ⇔ shouldn't]`!\n" +
    "  * CẤM gộp công thức vào `(...)`; CẤM `USE:`; KHÔNG tiếng Việt & KHÔNG ngoặc vuông lồng bên trong `[...]`!\n" +
    "- **LUẬT 3 — KIỂM ĐỊNH LOGIC NGỮ NGHĨA 5 ĐIỂM TUYỆT ĐỐI (CẤM CÂU VÔ NGHĨA / TÀO LAO!):**\n" +
    "  * (1) 100% đồng nghĩa thực tế — giữ nguyên chủ thể, sự vật, thời gian, KHÔNG bịa thêm chi tiết mới; (2) CẤM đổi `WHO ⇔ WHICH` trên cùng 1 danh từ và CẤM ghi `sai logic - bẫy`; (3) CẤM câu cụt không có đáp án tự nhiên; (4) `(KEYWORD)` PHẢI khác cụm gợi ý trong câu gốc (không bắt viết lại bằng chính từ đã có); (5) Công thức `[A ⇔ B]` phải KHỚP CHÍNH XÁC 100% với phép biến đổi của chính câu đó!\n\n" +
    "### III. ĐÁP ÁN & GIẢI THÍCH CHI TIẾT (Q1–Q50)\n" +
    "- Bọc trọn trong `=== ĐÁP ÁN & GIẢI THÍCH ===` ... `=== HẾT ĐÁP ÁN ===`.\n" +
    "- Đủ 50/50 câu Q1–Q50: Đáp án hoàn chỉnh đồng nghĩa 100% + **Công thức in đậm** + `Chốt:` bẫy cần tránh.\n\n" +
    "=== CÂY LÝ THUYẾT VỪA SOẠN (7A) ===\n" + String(part7AText || "").slice(0, 18000);
}

function buildPart7ImagePromptSub_(ctx, part7Body) {
  return "ROLE: Expert Crisp Airy Manga Grammar Study-Poster Prompt Architect. GRADE=" + ctx.gradeCode + " — " + formatCleanUnitTitle_(ctx.unitName) + ".\n" +
    STAGE5_A4_IMAGE_MASTER_LOCK_ + "\n" +
    "TASK: From the locked Grammar content below, write **ONE COMPLETE, DEEPLY DETAILED ENGLISH IMAGE-GENERATION PROMPT** for a **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1)** study poster strictly obeying EVERY lock:\n" +
    "1. **100% PURE ENGLISH ONLY & MANDATORY ULTRA-SLIM TOP TITLE BAR (ZERO OVERLAP):** ZERO Vietnamese words anywhere; print clean ALL-CAPS English grammar topic name WITHOUT literal `[ ]` brackets or grade codes.\n" +
    "   - Place ONE **ULTRA-SLIM TOP-CENTER TITLE BAR (<=5.5% page height)** across the very top edge: bold solid-black pill **`[CLEAN ALL-CAPS GRAMMAR TOPIC] — BAIGIAIDENROI.COM`**.\n" +
    "2. **TEXT-MAXIMIZED LAYOUT — MINIATURE CORNER MANGA ACCENTS ONLY (<=8% AREA!):**\n" +
    "   - Draw ONLY tiny crisp pure-B&W manga head/bust corner icons (<=8% column width) so **>=90% of the entire A4 sheet is dedicated to COLOSSAL MAXIMUM-SIZE LEGIBLE TEXT**. Strictly 1-bit pure `#000000` ink on bright `#FFFFFF` paper (0.45-0.85pt G-pen lines, ZERO gray shading, ZERO color tint).\n" +
    "3. **FIXED FULL-BLEED A4 TOPOLOGY (3 COMPACT KNOWLEDGE SECTIONS + 2-BAND SPIRAL PRACTICE & UPSIDE-DOWN ANSWER KEY):**\n" +
    "   - **(A) TOP-LEFT (~24% height) — Black Ribbon `CORE FORMULAS`:** Giant extra-bold concise formulas & top verbs + tiny corner thumbs-up student icon.\n" +
    "   - **(B) TOP-RIGHT (~24% height) — Black Ribbon `NATURAL EXPRESSIONS`:** Giant bold pure-English fixed frames + tiny corner cheering student icon.\n" +
    "   - **(C) MIDDLE FULL-WIDTH (~24% height) — Black Ribbon `CONFUSIONS`:** 3 wide crisp columns of distinct A↔B confusion pairs + tiny corner thinking student icon.\n" +
    "   - **(D) BOTTOM FULL-WIDTH SPIRAL-NOTEBOOK PANEL (~42% height — SPLIT INTO 2 CLEARLY SEPARATED HORIZONTAL BANDS BY ONE PLAIN HORIZONTAL LINE ONLY!):**\n" +
    "     * **BAND D1 — UPRIGHT `PRACTICE (1–15)` (UPPER 62% OF SPIRAL PANEL):** Pure-black notebook spiral rings along top edge, giant centered header **`PRACTICE`**, divided left-to-right into **3 wide columns (`1–5 | 6–10 | 11–15`)** printing **ONLY the 15 UPRIGHT QUESTIONS** in bold legible text with the grammar pivot in ALL-CAPS + target `(KEYWORD)` at the end. ZERO answers mixed into Band D1!\n" +
    "       - **MANDATORY DIVERSITY & GRAMMAR PERFECTION LOCK FOR ALL 15 ITEMS:**\n" +
    "         1) **FULL TOPIC COVERAGE:** The 15 items MUST span **100% DIVERSE grammar patterns & sub-topics** from ALL 5 branches of the Grammar ASCII Tree (every major rule in `CORE FORMULAS`, `USES/FUNCTIONS`, `TRANSFORMATION MATRIX`, `EXAM TRAPS & CONFUSIONS`, and `NATURAL EXPRESSIONS` represented — NEVER repeat the same structure!).\n" +
    "         2) **COMPLETE S + V + PROPER TENSE & ARTICLES (ZERO FRAGMENTS!):** EVERY SINGLE ONE of the 15 questions and 15 answers MUST be a **100% grammatically complete, natural, meaningful English sentence** with explicit Subject + properly conjugated Verb + correct articles (`a/an/the/my`)! STRICTLY FORBIDDEN: subjectless fragments (`✗ LOOK FORWARD TO SEEING you.`), missing articles (`✗ Boy PROMISED TO FINISH work.`, `✗ TEACHER ALLOWED US TO LEAVE.`), or nonsensical sentences!\n" +
    "     * **PLAIN THIN HORIZONTAL DIVIDER LINE ONLY:** Draw **ONLY ONE clean thin plain horizontal black line** separating Band D1 from Band D2 (**STRICTLY ZERO TEXT, ZERO ARROWS, ZERO `FLIP PAGE` LABEL ON THIS LINE!**).\n" +
    "     * **BAND D2 — PHYSICALLY INVERTED 180° UPSIDE-DOWN ANSWER KEY (LOWER 38% OF SPIRAL PANEL — 2 SIZES SMALLER & REGULAR NON-BOLD!):**\n" +
    "       - The **ENTIRE Band D2 text block MUST BE PHYSICALLY ROTATED 180 DEGREES UPSIDE-DOWN** (every letter head-down, baseline at top, reading right-to-left when viewed normally) so students cannot read it right-side up.\n" +
    "       - **TYPOGRAPHY LOCK FOR BAND D2:** Print all 15 complete answers (`1. → ...` to `15. → ...`) across 3 aligned columns in **REGULAR THIN/LIGHT NON-BOLD FONT** (NEVER bold!), sized **EXACTLY 2 FONT SIZES SMALLER (~75% height)** than the Band D1 Practice questions, with crisp open letter-spacing and 100% accurate English spelling.\n" +
    "       - **NEGATIVE CONSTRAINTS:** ZERO `FLIP PAGE` text anywhere; ZERO bold text in Band D2; ZERO upright text in Band D2; ZERO missing subjects or articles in any item.\n" +
    "NO intro/outro chatter. Start directly with exact heading:\n### IV. ONE FINAL GRAMMAR MINDMAP IMAGE PROMPT\n\n" +
    "=== LOCKED PART 7 GRAMMAR CONTENT ===\n" + String(part7Body || "").slice(0, 18000);
}

function buildPart8StepBImagePromptSub_(ctx, asciiTree) {
  return "ROLE: Expert Half-Page Phonetics Manga Infographic Prompt Architect. GRADE=" + ctx.gradeCode + " — " + ctx.unitName + ".\n" +
    "TASK: Convert the EXACT Step A ASCII Tree below 1:1 into **ONE COMPLETE, COPY-PASTE-READY ENGLISH IMAGE-GENERATION PROMPT** engineered specifically for the **TOP HALF OF A STANDARD A4 PORTRAIT WORKSHEET (HORIZONTAL 3:2 / 1.5:1 ASPECT RATIO — 192mm wide x 128mm tall, UNROTATED)**.\n" +
    "ABSOLUTE LOCKS:\n" +
    "1. **EXACT 3:2 HORIZONTAL HALF-PAGE CANVAS (UNROTATED):** Flat 2D straight-on upright (`0°`), reading strictly **LEFT-TO-RIGHT, TOP-TO-BOTTOM**, razor-thin `0-1mm` margins (100% canvas fill). STRICTLY FORBIDDEN: vertical portrait, square, radial bicycle-wheel mindmap, 3D mockup.\n" +
    "2. **EXACT 30% BLACK / 70% WHITE FOREGROUND + PURE BLANK WHITE BACKGROUND (ZERO SPEECH BUBBLES!):** Confident 1.5pt clean contours, flat solid black ONLY on hair/1 dark accent, 100% pure blank white `#FFFFFF` background inside every card, diverse polished manga characters (girls, boys, objects) — NEVER childish, ZERO crosshatching/gray/color/Vietnamese.\n" +
    "3. **FULL-WIDTH SLIM TOP BLACK BAR (<7% HEIGHT):** Solid black strip reading `PHONETICS: /sound1/ & /sound2/ — BAIGIAIDENROI.COM` in bold white ALL-CAPS.\n" +
    "4. **EXACT 50/50 SYMMETRIC SPLIT (`SOUND GROUP 1` Left | `SOUND GROUP 2` Right):** Each half starts with a solid-black rounded pill (`SOUND GROUP 1: /.../`) followed by **2 stacked horizontal Rule rows** (`RULE 1: ...` / `RULE 2: ...` compact solid-black angled tab at top-left of each row), each row divided into **3 equal vertical white cards**. Inside each card (TOP-TO-BOTTOM): (1) Colossal **CASING-LOCK WORD** (`FLash`, `reFLect`), (2) crisp **IPA** (`/flæʃ/`), (3) ONE ultra-clean diverse manga figure or iconic object on 100% blank white paper!\n" +
    "5. **STRICT CASING LOCK:** Print ONLY the target tested letter(s) in UPPERCASE and all other letters in lowercase — preserve 100% of every rule and all 3 examples per rule from Step A.\n" +
    "NO intro/outro chatter. Start directly with exact heading:\n#### Step B: Image Prompt\n\n" +
    "=== EXACT STEP A ASCII TREE (MAP 1:1) ===\n" + asciiTree;
}

function allocateUnique12PanelKeywords_(vocOnlyInv, part8ATextOpt) {
  var storyOrdered = [], seenStory = {};
  if (part8ATextOpt) {
    var storyOnly = String(part8ATextOpt || "").split(/===\s*TÓM\s*TẮT\s*CỐT\s*TRUYỆN/i)[0];
    storyOnly.split("\n").forEach(function(ln) {
      var t = ln.trim();
      if (!t || /^[•\-*]|^(?:AN\s+)?INTERESTING\s+STORY/i.test(t)) return;
      var reEm = /[\u2600-\u27BF\uD83C-\uDBFF][\uDC00-\uDFFF]?(?:\uFE0F|\u200D[\u2600-\u27BF\uD83C-\uDBFF][\uDC00-\uDFFF]?)*\s+([A-Z][A-Z0-9\s'-]{2,42})(?=\s*\()/g;
      var m;
      while ((m = reEm.exec(t)) !== null) {
        var kw = m[1].replace(/\*/g, "").replace(/\s+/g, " ").trim();
        if (!kw || /^BE\s+/i.test(kw) || kw.split(/\s+/).length < 2) continue;
        var k = kw.toLowerCase();
        if (!seenStory[k]) { seenStory[k] = true; storyOrdered.push(kw.toUpperCase()); }
      }
    });
  }
  var pool = [], seen = {};
  storyOrdered.forEach(function(kw) { seen[kw.toLowerCase()] = true; pool.push(kw); });
  String(vocOnlyInv || "").split("\n").forEach(function(ln) {
    var t = ln.trim();
    if (!/^-\s+/.test(t)) return;
    var clean = t.replace(/^-\s+/, "").replace(/\{[^}]*\}/g, "").replace(/\*/g, "").trim();
    if (!clean || clean.length < 3 || clean.length > 44) return;
    if (/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]|CHỦ ĐỀ|THEME\s*\d|PHẦN\s*\d|TOTAL\s+VOCAB/i.test(clean)) return;
    if (/^be\s+/i.test(clean) || clean.split(/\s+/).length < 2) return;
    var key = clean.toLowerCase();
    if (seen[key]) return;
    seen[key] = true;
    pool.push(clean.toUpperCase());
  });
  var picked = pool.slice(0, Math.min(36, pool.length));
  var perPanel = [];
  for (var i = 0; i < 12; i++) perPanel.push([]);
  for (var p = 0; p < 12; p++) {
    for (var s = 0; s < 3; s++) {
      var idx = p * 3 + s;
      if (idx < picked.length) perPanel[p].push(picked[idx]);
    }
  }
  return perPanel.map(function(arr, idx) {
    var actNum = Math.floor(idx / 3) + 1;
    return "- Panel " + (idx + 1) + " [Act " + actNum + " — EXACTLY 3 STORY-SYNCED VOCAB KWS]: " + (arr.length ? arr.join(" | ") : "(use 3 unique VOCAB collocations from Act " + actNum + ")");
  }).join("\n");
}

function buildPart10ComicSubPrompt_(ctx, part8AText, p23Inv) {
  var panelAllocation = allocateUnique12PanelKeywords_(p23Inv, part8AText);
  return "ROLE: Master Published Shonen/Xianxia Action-Comedy 12-Panel Manga Director (EXACT 1:1 VISUAL BENCHMARK: L9_UNIT_6_STORY_7 ULTRA-CRISP 1-BIT B&W TANKOBON!).\n" +
    "TASK: Convert the written 4-Act story below into **ONE HYPER-DETAILED, PANEL-BY-PANEL (PANELS 1 TO 12) ENGLISH MANGA PRODUCTION PROMPT** (4,800+ characters) on a **FULL ISO A4 LANDSCAPE (297mm x 210mm, exact 1.414:1)** sheet so Panels 1–12 tell the EXACT SAME STORY & USE THE EXACT SAME 36 UPPERCASE FILL-IN-THE-BLANK VOCABULARY KEYWORDS IN CHRONOLOGICAL ORDER (Act 1 = P1–P3, Act 2 = P4–P6, Act 3 = P7–P9, Act 4 = P10–P12)!\n" +
    "1. **STRICT 1-BIT THRESHOLD PURE B&W, BOLD 2.2pt OUTLINES & ULTRA-SPARSE 0.5pt BACKGROUND LOCK (ZERO CLUTTER / ZERO GRAY!):**\n" +
    "   - **EXACT GRID:** Full ISO A4 Landscape (`1.414:1`), flat 2D upright (`0°`), `0-1mm` outer margins, **4-COLUMNS-WIDE × 3-ROWS-TALL** (Row 1: P1|P2|P3|P4 • Row 2: P5|P6|P7|P8 • Row 3: P9|P10|P11|P12), crisp `1.8pt` black panel frames, `2mm` pure-white gutters, ZERO page title, ZERO panel numbers.\n" +
    "   - **TRUE 1-BIT HIGH-CONTRAST INKWORK (NOT SOFT PENCIL!):** Pure binary `#000000` ink on `#FFFFFF` paper ONLY — **ZERO gray tones, ZERO midtones, ZERO halftone/screentone, ZERO hatching/crosshatching, ZERO extra surface texture!** Draw foreground characters with **BOLD THICK `2.0–2.4pt` JET-BLACK OUTER CONTOURS** + clean `0.8pt` inner lines so figures jump off the page! Lock **30% FLAT SOLID JET-BLACK** (hair with 2–3 razor-sharp white triangles + ONE solid-black vest/coat/sash) vs **70% PURE UNSHADED BLANK WHITE** (faces, hands, white robes/shirts with at most 3–4 crisp fold lines — ZERO clutter!).\n" +
    "   - **ULTRA-SPARSE `0.5pt` LOW-HORIZON BACKGROUND:** Keep the **UPPER 65–70% of EVERY panel 100% BLANK EMPTY WHITE PAPER (`#FFFFFF`)**! Place at most **1–2 minimalist thin `0.5pt` contour silhouettes** (e.g., 1 temple eave corner, 3 simple thin-line buildings, or 1 distant hill line) ONLY in the bottom 25–30% with **ZERO solid-black fills, ZERO busy rooms, ZERO dense foliage/crowds/smoke/rain!**\n" +
    "   - **ANTI-NEAT-ROW ORGANIC BUBBLE SCATTER (EXACT L9_UNIT_6_STORY_7 CHOREOGRAPHY!):** **STRICTLY FORBIDDEN to line up 3 speech bubbles in a flat neat horizontal row across the top!** Place the 3 crisp rounded oval speech bubbles (`1.6pt` black outline, organic slightly varied oval sizes) in an **ASYMMETRIC TRIANGLE SCATTER** weaving naturally around character heads & bodies: **2 staggered upper bubbles (top-left & top-right at slightly different heights) + 1 lower bubble anchored BOTTOM-RIGHT or BOTTOM-LEFT** (plus bold hand-lettered white-outlined black comic SFX `RUSTLE!`, `WHOOSH!`, `BOOM!`, `SWOOSH!`, `ZAP!`, `CLANG!`, `CRASH!` dynamically balancing the opposite corner!).\n" +
    "2. **100% STORY-FAITHFUL 12-PANEL ADAPTATION + PLOT-AGNOSTIC CINEMATIC CAMERA MATRIX (ZERO UNRELATED PLOT / ZERO REPETITIVE ANGLES!):**\n" +
    "   - **ABSOLUTE STORY-FIDELITY LOCK:** Extract the **EXACT protagonist, companion, antagonist, setting, props, and 4-Act plot** DIRECTLY from `=== WRITTEN STORY (PART 8A) ===` below! **STRICTLY FORBIDDEN** to invent unrelated characters/props not in the story (NEVER draw a random monk, random scroll, or random black-coated rival unless they ACTUALLY exist in the Written Story!).\n" +
    "   - **CHRONOLOGICAL 1:1 ACT-TO-PANEL MAPPING & 12 DISTINCT CAMERA SHOTS (NEVER 2 consecutive panels with the same angle or facing direction!):**\n" +
    "     * **P1 (Act 1 • Beat 1 — Opening):** Wide establishing 3/4 shot showing the story's ACTUAL hero & setting (figures arranged LEFT→RIGHT, hero introducing the quest) + `RUSTLE!`\n" +
    "     * **P2 (Act 1 • Beat 2 — Inciting Incident):** **Diagonal lightning-bolt split-screen close-up** (LEFT figure/threat facing RIGHT | sharp jagged diagonal divider | Protagonist RIGHT facing 3/4 FRONT-LEFT reacting)\n" +
    "     * **P3 (Act 1 • Beat 3 — Departure/Discovery):** Medium two-shot interaction (Character A LEFT facing RIGHT interacting with Character B RIGHT facing LEFT over the story's key object/clue) + `WHOOSH!`\n" +
    "     * **P4 (Act 2 • Beat 1 — MR. TIEN Cameo 1):** Comedic reaction shot (Story hero LEFT in sharp profile facing RIGHT surprised + **YOUTHFUL CHUBBY MR. TIEN** RIGHT leaning forward FRONT-LEFT with `BAIGIAIDENROI.COM` board explaining Act 2's first challenge!) + `BOOM!`\n" +
    "     * **P5 (Act 2 • Beat 2 — Kinetic Action):** Full-body dynamic action shot directly illustrating Act 2's travel/movement/obstacle from the Written Story (strong left-to-right motion!) + `SWOOSH!`\n" +
    "     * **P6 (Act 2 • Beat 3 — Midpoint Twist):** **Over-the-shoulder 3/4 rear confrontation** (Opposition/obstacle LEFT facing RIGHT, Hero foreground-RIGHT seen in 3/4 BACK-PROFILE looking LEFT) + `ZAP!`\n" +
    "     * **P7 (Act 3 • Beat 1 — Clash/Test):** Dynamic action clash/dodge shot directly from Act 3 (opposing motion LEFT vs RIGHT, flying props/effects from the story!) + `CLANG!`\n" +
    "     * **P8 (Act 3 • Beat 2 — Escalating Crisis):** Tense multi-character standoff directly from Act 3 (characters facing each other across the frame, urgent expressions!) + `WHOOSH!`\n" +
    "     * **P9 (Act 3 • Beat 3 — Turning Point):** **Dead-center 0° STRAIGHT FRONT-FACING CLOSE-UP** (Protagonist staring STRAIGHT into camera having the Act 3 realization/breakthrough with the story's key prop!)\n" +
    "     * **P10 (Act 4 • Beat 1 — MR. TIEN Cameo 2):** **Low-angle rear over-the-shoulder mentoring shot** (Story heroes seen from BEHIND at bottom foreground looking UP at **YOUTHFUL CHUBBY MR. TIEN** centered above with `BAIGIAIDENROI.COM` banner delivering the Act 4 key tip!) + `ZAP!`\n" +
    "     * **P11 (Act 4 • Beat 2 — MR. TIEN Cameo 3 & Climax):** Diagonal comedic victory climax (**YOUTHFUL CHUBBY MR. TIEN** LEFT cheering/calling into `BAIGIAIDENROI.COM` megaphone facing RIGHT while story heroes execute the Act 4 winning move!) + `CRASH!`\n" +
    "     * **P12 (Act 4 • Beat 3 — Resolution & Cliffhanger):** **Heroic FULL BACK-VIEW wide panoramic finale** (Story hero seen from BEHIND celebrating Act 4's exact ending & cliffhanger with the story's companions/setting!)\n" +
    "3. **STORY-ACCURATE POLISHED CAST & YOUTHFUL CHUBBY KIND MR. TIEN LOCK (NEVER OLD / ZERO WRINKLES!):**\n" +
    "   - **MR. TIEN (ONLY PANELS 4, 10, 11):** Visibly CHUBBY/PLUMP **youthful young-adult Vietnamese teacher (~28-32 years old)** with a **smooth, wrinkle-free, youthful, warm, kind-hearted, beaming friendly round face ('tre trung, phuc hau, de thuong' — ZERO wrinkles, ZERO aging lines!)**, **round glasses**, **neat short swept-back / side-cropped solid-black hair (STRICTLY NEVER middle-parted curtain hair / 're toc 2 mai'!)**, crisp white collared button-up shirt (or clean casual T-shirt), holding `BAIGIAIDENROI.COM` board/banner/megaphone!\n" +
    "   - **STORY CAST BIBLE:** Define EVERY character in `[SECTION B]` strictly from the Written Story (use their EXACT names, roles, costumes, and props from Part 8A; ensure distinct silhouettes, genders & expressive manga faces)!\n" +
    "   - **STRICTLY ZERO FLOATING KEYWORD TAGS/PILL BOXES IN PANEL CORNERS:** ALL keywords live ONLY inside crisp oval speech bubbles! **100% PURE ENGLISH ONLY.**\n" +
    "4. **EXACTLY 3 CHRONOLOGICALLY STORY-SYNCED INTERACTIVE VOCAB SPEECH BUBBLES PER PANEL (12 × 3 = 36 VOCAB — ZERO REORDERING / ZERO RANDOM DUMPING!):**\n" +
    "   - **STEP 1 — STRICT 1:1 CHRONOLOGICAL SYNC WITH WRITTEN STORY:** Each panel MUST use the **EXACT 3 PRE-ALLOCATED VOCABULARY KEYWORDS** listed for that panel below (which already match Act 1=P1–3, Act 2=P4–6, Act 3=P7–9, Act 4=P10–12 of the Written Story in exact chronological order — DO NOT shuffle keywords to wrong Acts!). ZERO Word Form single words, ZERO Prep/Phrasal Verbs, ZERO `*`.\n" +
    "   - **STEP 2 — REAL CHARACTER INTERACTION & ALTERNATING VERB PHRASES:** Every panel's 3 bubbles MUST read as a **genuine, clear back-and-forth exchange between characters** (Character A warns/tempts/asks ➔ Character B reacts/refutes/acts ➔ Punchline/lesson!), prioritizing **alternating strong VERB PHRASES / action imperatives** (`KEEP LONG-STANDING CUSTOMS!`, `MEET DEADLINES, HERO!`, `EAT DEEP-FRIED DISHES!`, `STAY AWAY FROM JUNK!`, `TAKE NOTES FAST!`, `SEIZE OPPORTUNITY!`) alongside natural reactions (`OUR EXTENDED FAMILY!`, `A VIRTUAL REALITY TRAP!`, `CLOSE-KNIT COMMUNITY!`). Reading ONLY Panels 1–12 in order MUST tell a crystal-clear, entertaining, 100% logical story!\n" +
    "   - **PREFER CRISP, SHORT, GIANT KW PHRASES / IMPERATIVES (2–4 words/bubble — NEVER forced long sentences!):** Direct punchy bubbles like `OUR EXTENDED FAMILY!`, `STAY FAMILY-ORIENTED!`, `SUCH A GENERATION GAP!`, `A BUDDHIST MONK!`, `WELL-PRESERVED TRADITIONS!`, `PASS DOWN THROUGH US!`, `MEET DEADLINES, HERO!`, `EAT DEEP-FRIED DISHES!`, `STAY AWAY FROM JUNK!`, `ACCESS INFORMATION WISELY!`, `CLOSE-KNIT COMMUNITY!` keep text huge and clean.\n" +
    "   - **GRAMMAR RULE WHEN SUBJECT IS PRESENT:** Whenever a bubble includes a subject (`I`, `YOU`, `WE`, `HE`, `SHE`, `IT`, `THEY`), MUST conjugate `BE` / verb & articles naturally (`✗ YOU BE DEPENDENT ON IT!` ➔ `✓ YOU ARE DEPENDENT ON IT!`, `✗ SAVE THIS DYE FABRIC!` ➔ `✓ WE DYE THIS FABRIC!`, `✗ I KEEP PROMISE!` ➔ `✓ I KEEP MY PROMISE!`, `✗ TURN OUT TO FAIL?!` ➔ `✓ IT TURNED OUT TO FAIL?!`).\n" +
    "5. **OUTPUT STRUCTURE:** `[SECTION A — 4-COL × 3-ROW LANDSCAPE CANVAS & CLEAN HIGH-KEY SPEC]` | `[SECTION B — CHARACTER BIBLE (CHUBBY MR. TIEN + SHARP CLEAN HEROES)]` | `[SECTION C — PANEL-BY-PANEL SCRIPT 1 TO 12 (VARIED L/R BUBBLE & SFX PLACEMENT)]` | `[SECTION D — FINAL PURE-ENGLISH QA LOCK]`.\n" +
    "NO intro/outro chatter. Start directly with exact heading:\n### PART 10C — 12-PANEL COMIC IMAGE PROMPT\n\n" +
    "=== PRE-ALLOCATED PURE-ENGLISH UNIQUE KEYWORDS (100% REQUIRED, 0% REPEATS, 0% VIETNAMESE) ===\n" + panelAllocation +
    "\n\n=== WRITTEN STORY (PART 8A) ===\n" + String(part8AText || "").slice(0, 12000);
}
function buildStage5SuperPrompt_(partNum, ctx) {
  var globalRule =
    getServerRulePromptBlock_("stage5", ctx.gradeCode, ctx.targetCeiling) +
    "GLOBAL ROLE=Linguistics+ELT+Grammar+HSG+Data Expert. GRADE=" + ctx.gradeCode + " — " + ctx.unitName + " (" + ctx.targetCeiling + ").\n" +
    "BRAND=" + STAGE5_BRAND.site + " | TEACHER=" + STAGE5_BRAND.teacher + " | XƯNG HÔ BẮT BUỘC: luôn xưng \"" + STAGE5_BRAND.selfPronoun + "\", LUÔN gọi \"" + STAGE5_BRAND.studentPronoun + "\" (TUYỆT ĐỐI CẤM dùng \"em / các em / bạn lẻ / mình / tôi\").\n" +
    "NO INTRO/OUTRO CHATTER. NO INVENTION. PRESERVE EXACT MUST (*). NEVER USE HTML/LATEX/$.\n" +
    "LUẬT CÂU VÍ DỤ VÀNG (MUST — BẮT BUỘC CHO TẤT CẢ P1-P5, P7, P10): Mọi câu ví dụ tiếng Anh BẮT BUỘC dài **CHÍNH XÁC 8–12 TỪ** (KHÔNG dưới 8, KHÔNG quá 12 từ để gọn đẹp không rớt dòng!), PHẢI đủ **Chủ ngữ + Động từ (S + V)**, ý nghĩa trọn vẹn, **VUI VẺ / HÀI HƯỚC / THÚ VỊ HOẶC GIÀU THÔNG TIN (FUN, VIVID & INFORMATIVE)**, và **CHỈ DÙNG TỪ VỰNG XUNG QUANH SIÊU ĐƠN GIẢN (A1–A2)** — TUYỆT ĐỐI CẤM nhét từ dài, từ khó cao siêu quanh từ khóa vì mục đích là học sinh tập trung 100% vào TỪ KEYWORD (VD chuẩn: `My funny cat made a wise CHOICE and ate the fish.` — CẤM cụm cụt thiếu S/V!).\n" +
    (ctx.strictOriginal && [7, 8, 10].indexOf(partNum) !== -1
      ? "ORIGINALITY & ANTI-COPYRIGHT LOCK (MANDATORY): Use reference documents ONLY to extract target vocabulary, grammar points, and phonetic sounds. Author 100% BRAND-NEW original sentences, contexts, questions, and passages — NEVER copy verbatim questions/passages from reference exams or mention third-party source names/watermarks.\n\n"
      : "\n");
  if (partNum === 1) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 1 — WORD FORM (TỪ LOẠI)** — CHỈ XUẤT 1 DÒNG QUY TẮC + 1 BẢNG MARKDOWN ĐÚNG 8 CỘT (KHÔNG BÀI TẬP).\n" +
      "QUY TẮC CỨNG:\n" +
      "- Dòng mở đầu: `• Quy tắc biên soạn: Bao gồm ĐỦ 100% tất cả họ từ gốc đã phê duyệt. Các từ phát sinh viết IN HOA, để trống ô No. và không gắn dấu *. Mọi ví dụ dài 8–12 từ, đủ Chủ ngữ + Động từ (S+V), từ xung quanh đơn giản A1-A2, kèm IPA và [VN].`\n" +
      "- Bảng đúng 8 cột: `| No. | Từ vựng | Từ loại | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |`\n" +
      "- Từ gốc: đánh `No.` (1, 2, 3...), viết **IN HOA**, giữ nguyên `*` nếu là MUST. Loại họ từ tầm thường chỉ đổi từ loại giống hệt chính tả.\n" +
      "- Từ phát sinh ngay bên dưới từ gốc: CHỈ GỒM các từ CÙNG GỐC HÌNH THÁI trực tiếp, **để trống ô `No.`**, viết **IN HOA 100%**, **KHÔNG gắn `*`**.\n" +
      "- BẮT BUỘC hiển thị đầy đủ các dạng từ phát sinh đúng trình độ Khối " + ctx.gradeCode + " (L6: 3-4 dạng + phủ định thông dụng; L7-L9: đủ dạng thực chiến + phủ định thông dụng). **BẮT BUỘC liệt kê ĐỦ TẤT CẢ TÍNH TỪ DỄ NHẦM cùng họ kèm nghĩa phân biệt gọn (VD: varied/various/variable, diverse/diversified...); TRẠNG TỪ (adv): CHỈ liệt kê 1–2 adv thông dụng nhất, KHÔNG tự đẻ adv cho mọi adj!** Không in đậm `**` trong ô bảng.\n" +
      "- Cột Nghĩa tiếng Việt ghi `[C/U]` khi là danh từ. Cột ĐỒNG NGHĨA / TỪ TRÁI NGHĨA viết `sentence case`, >=2 từ tự nhiên (không có để TRỐNG — cấm `—`).\n" +
      "- Cột Ví dụ: **8–12 từ**, từ xung quanh đơn giản A1-A2, BẮT BUỘC đủ Chủ ngữ + Động từ (S+V, cấm cụm cụt/mệnh lệnh cụt), từ khóa IN HOA, kèm `[Dịch tiếng Việt]`.\n\n" +
      "=== NGUỒN WORD FORM ĐÃ KHÓA (1B) ===\n" + ctx.lockedWf;
  }
  if (partNum === 2) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 2 — PREPOSITIONS & PHRASAL VERBS** gồm ĐÚNG 2 BẢNG MARKDOWN:\n" +
      "### A. PREPOSITIONS\n" +
      "| No. | Giới từ | Cụm từ | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |\n" +
      "### B. PHRASAL VERBS\n" +
      "| No. | Cụm từ | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |\n" +
      "QUY TẮC CỨNG:\n" +
      "- Dùng 100% nguồn 1B đã phê duyệt. Không in đậm `**` trong ô bảng.\n" +
      "- Cột `Giới từ` ở 2A viết chữ thường (`for`, `with`, `in`, `of`...).\n" +
      "- Trong `Cụm từ` và `Ví dụ`: CHỈ viết **IN HOA DUY NHẤT giới từ / tiểu từ mục tiêu** (VD: `AT an early age`, `BE based ON`, `BE dependent ON*`, `pass down THROUGH`, `stay away FROM`), viết thường các từ khác trong cụm; giữ `*` nếu là MUST.\n" +
      "- `ĐỒNG NGHĨA / TỪ TRÁI NGHĨA`: `sentence case`, >=2 từ chuẩn khớp toàn cụm, không có để TRỐNG.\n" +
      "- Ví dụ **8–12 từ**, từ xung quanh đơn giản A1-A2, BẮT BUỘC đủ Chủ ngữ + Động từ (S+V), kèm `[Dịch tiếng Việt]`.\n" +
      "- **BẮT BUỘC GIỮ 100% BẪY ĐỔI GIỚI TỪ DỄ NHẦM (`[⚠️ DỄ NHẦM: ...]`):** Nếu mục có dòng `- Dễ nhầm:` trong nguồn 1B, giữ nguyên văn IN HOA đặt ngay cuối ô `Nghĩa tiếng Việt` (VD: `[⚠️ DỄ NHẦM: SUCCEED IN (v) | BE SUCCESSFUL IN (adj)]`).\n\n" +
      "=== NGUỒN PREP & PHRASAL VERBS ĐÃ KHÓA (1B) ===\n" + ctx.lockedPrep;
  }
  if (partNum === 3) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 3 — VOCABULARY (TỪ VỰNG CHỦ ĐỀ)** — 1 dòng quy tắc + 1 BẢNG MARKDOWN 7 CỘT (chia ĐÚNG 3 Chủ đề):\n" +
      "| No. | Cụm từ (KW) | IPA | Tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |\n" +
      "QUY TẮC CỨNG:\n" +
      "- Mở đầu mỗi nhóm chủ đề bằng 1 dòng riêng: `| **THEME 1: [ENGLISH THEME NAME IN ALL CAPS]** | | | | | | |` (100% PURE ENGLISH — NEVER Vietnamese `Chủ đề`) (dùng 100% từ đã khóa ở 1B).\n" +
      "- `Cụm từ (KW)`: **IN HOA 100%**, giữ `*` cho MUST. Không in đậm `**` trong ô dữ liệu.\n" +
      "- `ĐỒNG NGHĨA / TỪ TRÁI NGHĨA`: `sentence case`, >=2 từ chuẩn khớp ngữ cảnh, không có để TRỐNG.\n" +
      "- `Ví dụ`: **8–12 từ**, dùng từ đơn giản A1-A2 quanh từ khóa IN HOA, BẮT BUỘC đủ Chủ ngữ + Động từ (S+V), kèm `[Dịch tiếng Việt]`.\n" +
      "- **BẮT BUỘC GIỮ 100% GIẢI THÍCH THUẬT NGỮ CHUYÊN BIỆT:** Mọi cụm có phần giải thích ngắn trong ngoặc `(...)` sau nghĩa tiếng Việt trong nguồn 1B PHẢI GIỮ NGUYÊN VĂN 100%.\n\n" +
      "=== NGUỒN VOCABULARY ĐÃ KHÓA (1B) ===\n" + ctx.lockedVoc;
  }
  if (partNum === 4) {
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 4 — MINDMAP TREE: BẢN GIÁO VIÊN (FULL)** ánh xạ CHÍNH XÁC 100% dữ liệu từ P1-P3 bên dưới (KHÔNG thiếu, KHÔNG trùng, KHÔNG bịa).\n" +
      "**KHUÔN HÌNH CÂY CÂN ĐỐI ĐẸP MẮT & ĐỦ S:/A: Ở CẢ 3 CÂY (BẮT BUỘC TUYỆT ĐỐI):**\n" +
      "- Dùng nhánh chuẩn chuẩn 2 gạch đẹp mắt **`├── `** và **`└── `** (thụt lề `│   ├── `, `│   │   └── `). KHÔNG dùng tab.\n" +
      "- Mọi câu ví dụ tiếng Anh dài **8–12 từ**, PHẢI có đủ **Chủ ngữ + Động từ (S + V)**, ý nghĩa tự nhiên, logic (CẤM câu cụt như `Hard to CHOOSE...` hay `A CONSIDERABLE amount...`).\n" +
      "- **BẮT BUỘC GIỮ ĐỦ DÒNG ĐỒNG NGHĨA / TRÁI NGHĨA (`└── S: ... | A: ...`) CHO 100% MỌI MỤC Ở CẢ 3 CÂY (I. WORD FORM, II. PREPOSITIONS, III. VOCABULARY)!** Chỉ lược bỏ `| A:` nếu thực sự không có từ trái nghĩa (CẤM bỏ dòng `S:`, CẤM viết `A: —`).\n" +
      "1. `I. WORD FORM` — Từ gốc viết **IN HOA + IN ĐẬM** (`├── **CHOOSE**`, gốc cuối `└── **VARY**`). TẤT CẢ các **TỪ PHÁT SINH VIẾT IN HOA 100% (KHÔNG in đậm)** (`CHOOSE`, `CHOICE`, `CHOOSY`, `CHOSEN`):\n" +
      "```text\n" +
      "I. WORD FORM\n" +
      "├── **CHOOSE**\n" +
      "│   ├── CHOOSE (v) /tʃuːz/ - lựa chọn → Students can CHOOSE their favorite club this semester.\n" +
      "│   │   └── S: select, pick | A: reject, refuse\n" +
      "│   ├── CHOICE (n) /tʃɔɪs/ - sự lựa chọn → She made a wise CHOICE about her career.\n" +
      "│   │   └── S: option, selection\n" +
      "│   └── CHOSEN (adj) /ˈtʃəʊzn/ - được chọn → He became the CHOSEN leader of our class.\n" +
      "│       └── S: selected, picked\n" +
      "└── **VARY**\n" +
      "    ├── VARY (v) /ˈveəri/ - thay đổi → Local food prices VARY greatly across each season.\n" +
      "    │   └── S: change, differ\n" +
      "    └── VARIOUS (adj) /ˈveəriəs/ - đa dạng → Our school offers VARIOUS clubs for every student.\n" +
      "        └── S: diverse, different\n" +
      "```\n" +
      "2. `II. PREPOSITIONS & PHRASAL VERBS` — BẮT BUỘC chia ĐÚNG 2 NHÁNH LỚN SÁT LỀ TRÁI: `**[PREPOSITIONS]**` và `**[PHRASAL VERBS]**` (CẤM tách từng cụm `[BE amazed BY]` riêng lẻ!), sắp xếp toàn bộ cụm con đúng thứ tự A–Z (bỏ qua BE khi xếp A–Z), CHỈ IN HOA giới từ/tiểu từ mục tiêu (`be amazed BY`, `WITH permission*`, `ask FOR`), kèm đầy đủ nhánh `⚡ BẪY:` và dòng `└── S: ... | A: ...`:\n" +
      "```text\n" +
      "II. PREPOSITIONS\n" +
      "**[IN]**\n" +
      "├── take part IN /teɪk pɑːt ɪn/ - tham gia → All students TAKE PART IN the spring festival.\n" +
      "│   └── S: join, participate in\n" +
      "└── believe IN /bɪˈliːv ɪn/ - tin vào → Parents always BELIEVE IN their children's bright future.\n" +
      "    └── S: trust | A: doubt\n" +
      "```\n" +
      "3. `III. VOCABULARY` — Tiêu đề từng Chủ đề đặt **SÁT LỀ TRÁI** (`**[THEME 1: LIFESTYLE & FAMILY]**`), cụm từ khóa **VIẾT IN HOA 100%**, dùng `├── ` / `└── ` kèm đầy đủ dòng `└── S: ...`:\n" +
      "```text\n" +
      "III. VOCABULARY\n" +
      "**[THEME 1: LIFESTYLE & FAMILY]**\n" +
      "├── ADOPT A LIFESTYLE* /əˈdɒpt ə ˈlaɪfstaɪl/ - theo đuổi lối sống → Young people ADOPT A LIFESTYLE of daily exercise.\n" +
      "│   └── S: follow a way of life\n" +
      "└── EXTENDED FAMILY* /ɪkˈstendɪd ˈfæməli/ - đại gia đình → Many grandparents live happily in an EXTENDED FAMILY.\n" +
      "    └── S: multi-generational family | A: nuclear family\n" +
      "```\n\n" +
      "=== DỮ LIỆU ĐÃ PHÊ DUYỆT P1–P3 ===\n" + ctx.p123Combined;
  }
  if (partNum === 5) {
    var wfHsRule = ctx.isWfOnlyTree
      ? "- `I. WORD FORM` (BẢN HỌC SINH TỰ KIỂM TRA): **ZERO TIẾNG VIỆT**. Giữ nguyên nhánh `├── **ROOT**` + `│   ├── DERIV_ALLCAPS (pos) /IPA/ → Câu ví dụ 8–12 từ đủ S+V. => _________` + **GIỮ ĐẦY ĐỦ DÒNG `│   │   └── S: ... | A: ...`**.\n"
      : "- `I. WORD FORM`: **GIỮ NGUYÊN FULL 100% GIỐNG HỆT BẢN GIÁO VIÊN** (nhánh `├── **ROOT**`, TỪ PHÁT SINH VIẾT HOA 100%, giữ đầy đủ nghĩa tiếng Việt + ví dụ 8–12 từ đủ S+V + **100% DÒNG `└── S: ... | A: ...`**).\n";
    return globalRule +
      "NHIỆM VỤ: Xuất **PART 5 — MINDMAP TREE: BẢN HỌC SINH** ánh xạ 100% từ PART 4 bên dưới — **GIỮ Y HỆT NHÁNH `├── ` / `└── `, TỪ GỐC IN HOA ĐẬM, TỪ PHÁT SINH & VOCAB IN HOA 100%, VÀ BẮT BUỘC GIỮ NGUYÊN 100% DÒNG ĐỒNG NGHĨA / TRÁI NGHĨA (`└── S: ... | A: ...`) Ở CẢ 3 CÂY (TUYỆT ĐỐI KHÔNG XÓA DÒNG S:/A:!)**:\n" +
      wfHsRule +
      "- `II. PREPOSITIONS`: **ZERO TIẾNG VIỆT**. Nhóm `**[IN]**`... sát lề trái. **LUẬT CỨNG VỊ TRÍ Ô TRỐNG:** PHẢI đặt `=> _________` ở **CUỐI DÒNG (SAU CÂU VÍ DỤ)** theo ĐÚNG mẫu `├── BE close TO → My house is very close TO the big park. => _________` (**CẤM TUYỆT ĐỐI** đặt `=> _________` trước câu ví dụ kiểu `✗ ├── BE close TO => _________ → My house...`!). **GIỮ NGUYÊN 100% dòng `└── S: ... | A: ...` bên dưới**.\n" +
      "- `III. VOCABULARY`: **ZERO TIẾNG VIỆT**. Tiêu đề `**[THEME 1: ENGLISH TITLE]**` (100% PURE ENGLISH) sát lề trái, cụm từ khóa **VIẾT IN HOA 100%**. **LUẬT CỨNG VỊ TRÍ Ô TRỐNG:** PHẢI đặt `=> _________` ở **CUỐI DÒNG (SAU CÂU VÍ DỤ)** (`├── EXTENDED FAMILY → My cousin lives in a warm EXTENDED FAMILY. => _________`). **GIỮ NGUYÊN 100% dòng `└── S: ... | A: ...` bên dưới**.\n" +
      "- MỌI ví dụ **8–12 từ đủ S + V tự nhiên, logic**. KHÔNG dùng `--------`, KHÔNG hiện `A: —`. Đặt trong khối ```text.\n\n" +
      "=== NGUỒN PART 4 / PARTS 1–3 ===\n" + (ctx.part4Text || ctx.p123Combined);
  }
  if (partNum === 7) {
    return globalRule +
      "NHIỆM VỤ (NHỊP 7A — LÝ THUYẾT DEEP DIVE SÚC TÍCH, CHUẨN CHUNG CHO MỌI CHỦ ĐIỂM NGỮ PHÁP, ZERO OVERLAP): Viết riêng **I. LÝ THUYẾT TRỌNG TÂM** cho chủ điểm Ngữ pháp của Unit này (trần " + ctx.targetCeiling + ").\n" +
      "(50 câu bài tập & Đáp án sẽ chạy ở nhịp 7B riêng; ở nhịp 7A này DỒN 100% DUNG LƯỢNG cho 5 nhánh Lý thuyết. Cấm rác prompt `MAX ADVANCED`, `NHÁNH 1:`, `/HSG`).\n\n" +
      "**2 LUẬT VÀNG BẮT BUỘC (ÁP DỤNG CHUNG CHO MỌI CHỦ ĐIỂM NGỮ PHÁP):**\n" +
      "1. **CÔNG THỨC SIÊU NGẮN GỌN, SÚC TÍCH & IN ĐẬM 100%:** MỌI nhánh con dùng khuôn chuẩn `├── **[NHÃN NGẮN <=4 TỪ]:** **[CÔNG THỨC / DẤU HIỆU SIÊU GỌN <=12 TỪ]**`. TUYỆT ĐỐI CẤM viết câu văn giải thích dài dòng như `DÙNG ĐỂ CHỈ...`, `DÙNG SAU...`, `CẤU TRÚC DÙNG SAU CÁC ĐỘNG TỪ...` — hãy nén thẳng thành công thức/ký hiệu trực quan (VD: `├── **WH-WORD / INDEFINITE:** **WH-WORD / SOMETHING / ANYONE + TO-V**`, `├── **ORDINAL / ONLY:** **THE FIRST / LAST / ONLY / BEST + N + TO-V**`, `├── **PASSIVE SENSE:** **NEED / WANT + V-ING ⇔ TO BE V3/ED**`).\n" +
      "2. **CÂU VÍ DỤ 8–12 TỪ ĐƠN GIẢN, THÚ VỊ, ĐỦ S+V (MUST):** Dưới mỗi nhánh con viết ĐÚNG 1 dòng `└── Ví dụ:` dài **CHÍNH XÁC 8–12 TỪ**, đủ Chủ ngữ + Động từ (S+V), vui vẻ/thú vị/gần gũi, CHỈ dùng từ vựng A1–A2 siêu đơn giản (không dùng từ khó quanh cấu trúc mục tiêu!).\n\n" +
      "### I. LÝ THUYẾT TRỌNG TÂM\n" +
      "- Đặt trọn 1 cây kiến thức sạch trong khối ```text dùng nhánh `├── `, `└── `, `│   `.\n" +
      "- Dòng gốc cột 1: `NGỮ PHÁP TRỌNG TÂM: [TÊN CHỦ ĐIỂM IN HOA]`\n" +
      "- **5 TIÊU ĐỀ NHÁNH LỚN BẮT BUỘC VIẾT ĐÚNG NGUYÊN VĂN TIẾNG ANH THUẦN (KHÔNG THÊM TIẾNG VIỆT, KHÔNG GHI `& DANH SÁCH TỪ ĐẦY ĐỦ`):**\n" +
      "  1. `├── **CORE FORMULAS**` *(6–9 nhánh con cấu trúc nền tảng & nâng cao + list từ/dấu hiệu tiêu biểu ngay sau `:`, mỗi nhánh 1 ví dụ 8–12 từ)*\n" +
      "  2. `├── **USES, FUNCTIONS & EXAM SIGNALS**` *(6–8 nhánh con chức năng trong câu, ngữ cảnh đặc thù & mẹo nhận diện 1 giây — ZERO trùng lặp Nhánh 1, công thức cực gọn IN ĐẬM + 1 ví dụ 8–12 từ)*\n" +
      "  3. `├── **TRANSFORMATION MATRIX**` *(10–14 cặp công thức biến đổi `**A ⇔ B**` siêu gọn hay ra thi nhất + 1 ví dụ 8–12 từ)*\n" +
      "  4. `├── **EXAM TRAPS & CONFUSIONS**` *(10–14 cặp bẫy `**A ↔ B**` dễ mất điểm nhất, 100% IN HOA IN ĐẬM + 1 ví dụ 8–12 từ)*\n" +
      "  5. `└── **NATURAL EXPRESSIONS**` *(10–14 cụm cố định điểm cao `**EXPRESSION + FORM (NGHĨA GỌN)**`, 100% IN HOA IN ĐẬM + 1 ví dụ 8–12 từ)*\n\n" +
      "=== NGUỒN NGỮ PHÁP HIỆN TẠI (05_X_GRAMMAR) ===\n" + (ctx.grammarText || "(Theo chuẩn chương trình " + ctx.gradeCode + " - " + ctx.unitName + ")") +
      "\n\n=== TRÍCH ĐOẠN NGUỒN CHÍNH ===\n" + ctx.unitExcerpt;
  }
  if (partNum === 8) {
    return globalRule +
      "NHIỆM VỤ: Thực hiện **PART 8 — PHONETICS MASTER** [MỞ KHÓA 07_X_PHONETICS].\n" +
      "(Step B Image Prompt sẽ được sinh ở nhịp 2 riêng — ở mục III, sau Step A CHỈ đặt đúng 1 dòng `[[STEP_B_IMAGE_PROMPT]]` rồi đi tiếp ngay mục IV và V).\n" +
      "CASING LOCK TUYỆT ĐỐI: Chỉ viết **IN HOA chữ cái/cụm chữ đang kiểm tra** trong từ (VD: `FLash`, `reFLect`, `FRagile`, `aFRaid`), các chữ khác viết thường, KHÔNG in đậm chữ trong ô bảng.\n" +
      "THỨ TỰ:\n" +
      "### I. SOUND / RULES\n" +
      "- **CÁCH PHÁT ÂM BÌNH DÂN, TỰ NHIÊN, DỄ HIỂU 1 GIÂY:** TUYỆT ĐỐI CẤM dùng văn phong giải phẫu học rườm rà (như 'đặt môi dưới chạm nhẹ răng cửa trên tạo luồng hơi mượt mà...'). Hãy diễn đạt thật đời thường, trực quan như thầy giảng trực tiếp trên lớp để học sinh đọc 1 phát làm được liền (VD: 'Thổi nhẹ âm phờ rồi uốn lưỡi sang lờ liền một hơi, KHÔNG tách thành phờ-lờ!'). Kèm 1 bảng 5 cột (`| Từ | Chữ cái nhận diện | IPA | Nghĩa | Phân tích |`) gồm ĐÚNG 3 ví dụ chuẩn.\n" +
      "### II. SUMMARY\n" +
      "- 1 bảng 4 cột (`| Rule | IPA | Letter pattern | Quick rule |`).\n" +
      "### III. MINDMAP\n" +
      "- **Step A: ASCII Tree — BẮT BUỘC 1:1 KHUÔN CHUẨN (CẤM CHỮ TIẾNG VIỆT MÔ TẢ MIỆNG NHƯ `(MÍM MÔI)` VÀ CẤM VIẾT CÂU VÍ DỤ DÀI!):**\n" +
      "  Bọc trong khối ```text dùng đúng nhánh `├── `, `└── `, `│   `. Mọi công thức mặt chữ viết IN HOA (`I_E`, `IE`, `AI`, `AY`, `BL-`, `-BL-`, `CL-`), sau `| Ex:` ghi ĐÚNG 3 TỪ VÍ DỤ kèm `(/IPA/)` trên CÙNG 1 DÒNG, chỉ IN HOA đúng chữ cái kiểm tra (CASING LOCK):\n" +
      "```text\n" +
      "├── RULE 1: /[âm 1]/\n" +
      "│   ├── [PATTERN_1] | Ex: [Word1] (/[IPA]/), [Word2] (/[IPA]/), [Word3] (/[IPA]/)\n" +
      "│   ├── [PATTERN_2] | Ex: [Word1] (/[IPA]/), [Word2] (/[IPA]/), [Word3] (/[IPA]/)\n" +
      "│   └── [PATTERN_3] | Ex: [Word1] (/[IPA]/), [Word2] (/[IPA]/), [Word3] (/[IPA]/)\n" +
      "└── RULE 2: /[âm 2]/\n" +
      "    ├── [PATTERN_1] | Ex: [Word1] (/[IPA]/), [Word2] (/[IPA]/), [Word3] (/[IPA]/)\n" +
      "    ├── [PATTERN_2] | Ex: [Word1] (/[IPA]/), [Word2] (/[IPA]/), [Word3] (/[IPA]/)\n" +
      "    └── [PATTERN_3] | Ex: [Word1] (/[IPA]/), [Word2] (/[IPA]/), [Word3] (/[IPA]/)\n" +
      "```\n" +
      "  (VD chuẩn: `├── RULE 1: /aɪ/` ➔ `│   ├── I_E | Ex: bIkE (/baɪk/), kItE (/kaɪt/), sIdE (/saɪd/)`, hoặc phụ âm kép `├── RULE 1: /bl/` ➔ `│   ├── BL- | Ex: BLue (/bluː/), BLack (/blæk/), BLock (/blɒk/)`. TUYỆT ĐỐI KHÔNG ghi `(MÍM MÔI)` hay câu dài `BLue sky is...`!).\n" +
      "[[STEP_B_IMAGE_PROMPT]]\n" +
      "### IV. COMPARISON\n" +
      "- 1 bảng Markdown 3 cột (`| Từ vựng | Chữ cái giống nhau | Nguyên nhân phát âm khác |`).\n" +
      "### V. 50Q\n" +
      "- 1 bảng Markdown 5 cột DUY NHẤT (`| No. | A | B | C | D |`) chứa ĐÚNG 50 câu MCQ từ Q1 đến Q50.\n" +
      "  * **LUẬT TỪ THẬT 100% & 4 ĐÁP ÁN KHÁC NHAU & NGẪU NHIÊN VỊ TRÍ ĐÁP ÁN:** MỌI từ trong A, B, C, D BẮT BUỘC là từ tiếng Anh CÓ THẬT trong từ điển Oxford/Cambridge (CẤM bịa từ giả như `FRung`, `FLidge`). 4 phương án A, B, C, D trên CÙNG 1 DÒNG là 4 TỪ KHÁC NHAU hoàn toàn, đúng **3 từ cùng âm + DUY NHẤT 1 từ khác âm**; đảo ngẫu nhiên vị trí đáp án đúng A/B/C/D không theo quy luật nào. DỪNG NGAY SAU Q50.\n\n" +
      "=== NGUỒN PHÁT ÂM HIỆN TẠI (07_X_PHONETICS) ===\n" + (ctx.phoneticsText || "(Theo trọng tâm phát âm " + ctx.gradeCode + " - " + ctx.unitName + ")");
  }
  if (partNum === 9) {
    return "ROLE: STRICT PHONETICS TABLE ANNOTATOR.\n" +
      "TASK: Annotate EVERY SINGLE ROW below (100% all rows — DO NOT skip or stop early).\n" +
      "ABSOLUTE RULES:\n" +
      "1. Keep exact question number (Q1..Q50), exact English word, and exact UPPERCASE/lowercase (CASING LOCK). ZERO bolding.\n" +
      "2. EVERY SINGLE ONE of the 4 options A, B, C, D in EVERY row MUST end with its EXACT IPA sound of the UPPERCASE letters in parentheses `(/.../)` or `(silent)` — ZERO unannotated words allowed! Ensure exact 3 options share the SAME sound and EXACTLY 1 option has a DIFFERENT sound.\n" +
      "3. Output ONLY valid 5-column Markdown rows (`| Q1 | wordA (/.../) | wordB (/.../) | wordC (/.../) | wordD (/.../) |`). NO intro, NO summary, NO answers.\n\n" +
      "=== SOURCE TABLE ===\n" + ctx.part8Text;
  }
  return globalRule +
    "NHIỆM VỤ: Thực hiện **PART 10 — STORY (8A) + GIẢI MÃ TỪ VỰNG + TÓM TẮT BLACKLIST OLD_STORY** [MỞ KHÓA 06_X_OLD_STORY].\n" +
    "(Hệ thống sẽ tự nhân bản PART 8B nguyên văn 100% từ 8A và tự sinh PART 10C 12-Panel Comic ở nhịp 2 riêng — ở nhịp này CHỈ viết trọn vẹn **PART 8A** + **4 DÒNG BLACKLIST OLD_STORY**).\n" +
    "QUY TẮC THÉP:\n" +
    "1. **HEADER ĐÔI CHUẨN ĐÚNG 2 DÒNG ĐẦU TIÊN (KHÔNG NGOẶC VUÔNG `[ ]` THỪA):**\n" +
    "   - Dòng 1 (1 dòng duy nhất): `AN INTERESTING STORY - [TÊN TRUYỆN TIẾNG ANH 4–6 TỪ, IN HOA]`\n" +
    "   - Dòng 2 (1 dòng duy nhất): `[TÊN TRUYỆN TIẾNG VIỆT TƯƠNG ỨNG SÚC TÍCH, IN HOA]`\n" +
    "2. **CỐT TRUYỆN 4 HỒI LIÊN HOÀN GIÀU TWIST LOGIC & CẤM TRÙNG TUYỆT ĐỐI OLD STORY:**\n" +
    "   - ĐỌC KỸ `KHO TRUYỆN CŨ CẤM LẶP` bên dưới: **CẤM TUYỆT ĐỐI** tái sử dụng dù chỉ 1 **Nhân vật**, 1 **Bối cảnh**, 1 **Bảo bối/Vật phẩm** hay 1 **Mô-típ/Twist** nào đã xuất hiện ở các Unit trước dưới mọi hình thức!\n" +
    "   - Thể loại: **Thần thoại Trung Hoa / Tiên hiệp (Chinese mythology / xianxia)** hoàn toàn mới mẻ, lôi cuốn, chỉnh chu, hài hước thông minh, triển khai mạch lạc theo **4 Hồi liên hoàn** (Hồi 1: Mở màn & Xung đột -> Hồi 2: Bước ngoặt bất ngờ 1 -> Hồi 3: Phản twist lật kèo logic 2 -> Hồi 4: Cao trào bẻ lái & Kết mở gây tò mò). CẤM: space rift, dimensional crack, VR simulation, dream ending.\n" +
    "3. **PART 8A — 4 ĐOẠN VĂN KỂ CHUYỆN LIỀN MẠCH SIÊU LOGIC, NGỮ PHÁP VIỆT–ANH CHUẨN 100% & ĐỒNG BỘ 1:1 VỚI 12 KHUNG COMIC:**\n" +
    "   - **1 BỐI CẢNH THỐNG NHẤT & 12 NHỊP CẢNH LIỀN MẠCH (4 HỒI × 3 CẢNH = 12 KHUNG TRANH):** Giữ nguyên 1 thế giới & dòng thời gian nhất quán từ đầu đến cuối (CẤM nhảy bối cảnh phi lý kiểu đang cổ đại bỗng nhảy sang Thượng Hải 2099 rồi nhảy sang hồ băng!). Viết ĐÚNG **4 đoạn văn kể chuyện liền mạch** (KHÔNG ghi nhãn `P1:`, `Hồi 1:`...), mỗi đoạn 6–9 câu liền mạch nhưng tuần tự qua **3 cảnh hành động rõ ràng** để chuyển thể 1:1 sang Comic: Hồi 1 = Cảnh 1–3 (Mở màn & biến cố), Hồi 2 = Cảnh 4–6 (Thầy Tiến gợi ý & thử thách đầu), Hồi 3 = Cảnh 7–9 (Đối đầu gay cấn & bước ngoặt), Hồi 4 = Cảnh 10–12 (Thầy Tiến chốt bí kíp, chiến thắng & kết mở).\n" +
    "   - **LUẬT NGỮ PHÁP VIỆT–ANH TUYỆT ĐỐI (CẤM DÙNG DANH TỪ TIẾNG ANH THAY ĐỘNG TỪ TIẾNG VIỆT!):**\n" +
    "     * Nếu từ khóa là **DANH TỪ / CỤM DANH TỪ** (`ANCIENT CITY`, `ART EXHIBITION`, `ECOLOGICAL FOOTPRINT`, `RECOGNISABLE LANDMARK`, `ROCK FORMATION`), BẮT BUỘC phải có **động từ tiếng Việt tự nhiên đứng trước** (`tình cờ đến một 🗺️ RECOGNISABLE LANDMARK`, `đang tham quan 🖼️ ART EXHIBITION`, `để lại 👣 ECOLOGICAL FOOTPRINT`) — **CẤM TUYỆT ĐỐI** viết cụt ngớ ngẩn kiểu `✗ tình cờ RECOGNISABLE LANDMARK một nhóm thanh niên đang ART EXHIBITION` hay `✗ luôn ECOLOGICAL FOOTPRINT`!\n" +
    "     * Chỉ đặt ở vị trí động từ khi từ khóa là **ĐỘNG TỪ / CỤM ĐỘNG TỪ** (`RAISE AWARENESS`, `TAKE ACTION`, `PROTECT WILDLIFE`).\n" +
    "   - **KHÓA 36 CỤM THUẦN VOCABULARY (PART 3 ONLY — 9 CỤM/HỒI = 3 CỤM/CẢNH):** Chọn đúng **36 cụm từ khóa từ PART 3 VOCABULARY** (nhóm 3 cụm cùng bối cảnh vào cùng 1 cảnh hành động, KHÔNG lặp, CẤM Word Form & Prep/Phrasal Verb!), cú pháp `[emoji] [EXACT UPPERCASE VOCAB KW] (nghĩa tiếng Việt)` (CẤM `*`!). 36 cụm này sẽ được khóa 1:1 theo đúng thứ tự thành 36 bóng thoại của Truyện tranh 12 khung để đọc Comic và đọc Truyện khớp nhau 100%!\n" +
    "4. **LUẬT EMOJI ĐÚNG NGHĨA & ĐỘC NHẤT 100% (UNIQUE SEMANTIC EMOJI LOCK):**\n" +
    "   - MỌI từ khóa trong truyện PHẢI đi với **1 emoji phản ánh CHÍNH XÁC nghĩa hành động/vật thể của từ khóa đó** (VD: `🔓 BREAK INTO`, `🎨 DYE FABRIC`, `👨‍👩‍👧‍👦 EXTENDED FAMILY`, `⏳ GENERATION GAP`, `🤝 STRENGTHEN BONDS`, `🏛️ ANCIENT TEMPLES`).\n" +
    "   - **TUYỆT ĐỐI KHÔNG TRÙNG LẶP EMOJI** xuyên suốt cả truyện (mỗi emoji chỉ xuất hiện ĐÚNG 1 LẦN DUY NHẤT!). CẤM dùng emoji vô nghĩa/lệch pha (`🛑`, `🐒`, `🍵` nếu không đúng nghĩa!).\n" +
    "5. **4 KHỐI PHÂN BIỆT TỪ DỄ NHẦM CHUẨN SƯ PHẠM (NGAY SAU MỖI ĐOẠN HỒI 1, 2, 3, 4 — BẮT BUỘC ĐÚNG 3 CẶP/ĐOẠN = 12 CẶP CỰC ĐẮT GIÁ):**\n" +
    "   - **TUYỆT ĐỐI KHÔNG VIẾT TIÊU ĐỀ `GÓC GIẢI MÃ`** — đi thẳng vào ĐÚNG **3 dòng bullet** ngay sau MỖI đoạn văn Hồi 1, Hồi 2, Hồi 3, Hồi 4!\n" +
    "   - **LUẬT CONFUSING WORDS LINH HOẠT & SIÊU DỄ NHẦM (CÓ THỂ LÀ TỪ ĐƠN HOẶC CỤM TỪ — MIỄN CÀNG DỄ NHẦM CÀNG TỐT!):**\n" +
    "     * **Vế A (`KEYWORD A`)** lấy từ 1 từ đơn hoặc cụm từ vừa xuất hiện trong đoạn văn ngay phía trên (VD: `PREPARE TO`, `CHOP UP`, `MADE OF`, `BITTER`, `WEIGH`, `CAREFULLY`, `PERFECT`, `IN UNIFORM`).\n" +
    "     * **Vế B (`KEYWORD B`)** là **TỪ ĐƠN HOẶC CỤM TỪ CỰC DỄ NHẦM THẬT SỰ VỚI VẾ A TRONG ĐỀ THI** (VD: `BITTER VS SPICY`, `WEIGH VS WEIGHT`, `CAREFULLY VS CAREFUL`, `PERFECT VS PERFECTLY`, `IN UNIFORM VS IN A UNIFORM`, `PREPARE TO VS PREPARE FOR`, `MADE OF VS MADE FROM`), thuộc 1 trong 3 nhóm kinh điển:\n" +
    "       (1) **Dễ nhầm mặt chữ / phát âm / cùng gốc**: `ADOPT vs ADAPT`, `EXTENDED vs EXPANDED`, `MEMORISE vs REMEMBER`, `PRESERVE vs CONSERVE`, `CUSTOM vs COSTUME`, `PERSONAL vs PERSONNEL`, `PRIVACY vs PRIVATE`, `TRADITIONAL vs HISTORICAL`.\n" +
    "       (2) **Cùng động từ / tính từ nhưng khác giới từ / tiểu từ (bẫy điền giới từ)**: `BE BASED ON vs BE FOUNDED ON`, `PASS DOWN vs PASS AWAY / PASS OUT`, `TURN OUT vs TURN UP / TURN INTO`, `TAKE PART IN vs TAKE PLACE / TAKE CARE OF`, `BE FAMOUS FOR vs BE FAMOUS AS`, `BE IMPORTANT TO vs BE NECESSARY FOR`, `BE PACKED WITH vs BE CROWDED WITH`.\n" +
    "       (3) **Gần nghĩa nhưng khác ngữ cảnh / collocation**: `SEIZE AN OPPORTUNITY vs TAKE A CHANCE`, `PURSUE EDUCATION vs ATTEND SCHOOL`, `DYE FABRIC vs PAINT`, `CLOSE-KNIT vs INTIMATE`, `ACCESS INFORMATION vs APPROACH`.\n" +
    "     * **CẤM TUYỆT ĐỐI TẠO CẶP TỪ TRÁI NGHĨA (ANTONYMS)** như `✗ EXTENDED FAMILY vs NUCLEAR FAMILY`, `✗ MEET DEADLINES vs MISS DEADLINES`, `✗ BE DEPENDENT ON vs BE INDEPENDENT OF`, `✗ BE EXCITED ABOUT vs BE BORED WITH`, `✗ EAT OUT vs EAT IN` — và CẤM ghép 2 từ không liên quan!\n" +
    "   - Định dạng chuẩn 1 dòng bullet (BẮT BUỘC dùng đúng cụm `Nhớ vầy cho dễ nè:` — CẤM viết `Quy tắc nhận biết:`/`Mẹo nhớ:`! Phần `Nhớ vầy cho dễ nè:` BẮT BUỘC viết tương phản cho **CẢ 2 TỪ KHÓA A VÀ B** — TUYỆT ĐỐI CẤM chỉ nhắc 1 từ — thật súc tích theo khuôn `[Ý cốt lõi A] → KEYWORD A; [Ý cốt lõi B] → KEYWORD B.` để đọc 1 phát hiểu ngay FULL điểm khác biệt, VD: `Nhớ vầy cho dễ nè: Hăng hái muốn làm ngay → KEEN ON; thích nhẹ nhàng lâu dài → FOND OF.` hoặc `Nhớ vầy cho dễ nè: Thuốc đắng → BITTER; ớt cay → SPICY.`): `• **KEYWORD A VS KEYWORD B =>** [Phân tích ngắn gọn sắc bén điểm khác biệt cốt lõi]. Nhớ vầy cho dễ nè: [Ý cốt lõi A] → KEYWORD A; [Ý cốt lõi B] → KEYWORD B. Ví dụ KEYWORD A: [Câu ngắn 8–12 từ đủ S+V] [Dịch VN]. Ví dụ KEYWORD B: [Câu ngắn 8–12 từ đủ S+V] [Dịch VN].`\n" +
    "   - Xưng hô chỉ dùng `thầy` và `các bạn`.\n" +
    "6. Cuối cùng ghi đúng 4 dòng Blacklist chống trùng tuyệt đối cho các Unit sau:\n" +
    "=== TÓM TẮT CỐT TRUYỆN (OLD_STORY) ===\n- Nhân vật: [Liệt kê đầy đủ tên tất cả nhân vật]\n- Bối cảnh: [Địa danh & không gian chính]\n- Bảo bối/Vật phẩm: [Các vật phẩm trung tâm]\n- Cú Twist/Mô-típ: [Tóm tắt 2-3 cú twist & cốt truyện chính]\n\n" +
    "=== KHO TRUYỆN CŨ CẤM LẶP (06_X_OLD_STORY) ===\n" + (ctx.oldStoryText || "(Chưa có truyện cũ)") +
    "\n\n=== KHO TỪ VỰNG MỤC TIÊU (CHỈ DÙNG PART 3 VOCABULARY — CẤM WF & PREP!) ===\n" + (ctx.p3Only || ctx.lockedVoc || ctx.p23Combined);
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
    driveUrls: {
      unit: f.unitFolder ? f.unitFolder.getUrl() : "",
      b1: f.raw0A ? f.raw0A.getUrl() : "",
      b2: f.ready0B ? f.ready0B.getUrl() : "",
      b3: f.cand1A ? f.cand1A.getUrl() : "",
      b4: f.lock1B ? f.lock1B.getUrl() : "",
      b5: f.out2A ? f.out2A.getUrl() : "",
      b6: f.word2B ? f.word2B.getUrl() : ""
    },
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
    p123Combined: p123Combined, p23Combined: p23Combined, p3Only: p3Txt || lockedVoc,
    part4Text: p4Txt, part8Text: p8Txt,
    isWfOnlyTree: isWfOnlyTree,
    unitExcerpt: (partNum === 7) ? (readDriveTextById_(job.fullOcrFileId) || "").slice(0, 15000) : "",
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
    ctx.partsText = { 1: p1Txt, 2: p2Txt, 3: p3Txt };
    var inv6 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    aiRes = { usedModel: "V9.8 ZERO-COMPROMISE Super Meta-Prompt Compiler (0 AI • 0.05s)", usedEndpoint: "local-v91", usedKeyIndex: 0, usedKeyMasked: "LOCAL", latencyMs: Date.now() - tStartAll };
    finalText = [
      compileV91SuperMetaPromptGas_("WF", ctx, inv6, ""),
      compileV91SuperMetaPromptGas_("PREP", ctx, inv6, ""),
      compileV91SuperMetaPromptGas_("VOCAB", ctx, inv6, "")
    ].join("\n\n====================================================================\n\n");
  } else if (partNum === 7) {
    var r7A = callGeminiWithRotation_(apiKeys, "deep", buildStage5SuperPrompt_(7, ctx), 20480, stdOpts);
    var p7ACore = sanitizeStage5TextG2_(7, r7A.text);
    var r7B = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "deep", buildPart7B50QSub_(ctx, p7ACore), 24576, stdOpts);
    var p7BCore = sanitizeStage5TextG2_(7, r7B.text);
    var p7Core = p7ACore + "\n\n" + p7BCore;
    var r7Img = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 2), "deep", buildPart7ImagePromptSub_(ctx, p7Core), 12288, imgSubOpts);
    aiRes = { usedModel: r7A.usedModel, usedEndpoint: r7A.usedEndpoint, usedKeyIndex: r7A.usedKeyIndex, usedKeyMasked: r7A.usedKeyMasked, latencyMs: Date.now() - tStartAll };
    finalText = p7Core + "\n\n" + r7Img.text.trim();
  } else if (partNum === 8) {
    var r8Main = callGeminiWithRotation_(apiKeys, "deep", buildStage5SuperPrompt_(8, ctx), 24576, stdOpts);
    var p8Core = sanitizeStage5TextG2_(8, r8Main.text);
    var ex8Check = extractPart8Table50Q_(p8Core);
    if (ex8Check.rows.length > 0 && ex8Check.rows.length < 50) {
      var missStart8 = ex8Check.rows.length + 1;
      var topup8Prompt = "Continue the exact 5-column Phonetics 50Q Markdown table from Q" + missStart8 + " to Q50 (ONLY output `| Q" + missStart8 + " | ... |` up to `| Q50 | ... |`, NO header, NO answers, 100% REAL dictionary English words ONLY, ALL 4 options A/B/C/D MUST be 4 DISTINCT words with exact 3 same + 1 different sound, preserve Casing Lock).\nExisting last rows:\n" + ex8Check.rows.slice(-5).join("\n");
      try {
        var r8Top = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "fast", topup8Prompt, 8192, buildServerAiOpts_(payload, { fastFail: true, preferStableFast: true, noThink: true, noContinue: true, preferGroq: false }));
        var addRows8 = extractPart8Table50Q_(r8Top.text).rows;
        if (addRows8.length) p8Core = p8Core.trim() + "\n" + addRows8.join("\n");
      } catch (eT8) {}
    }
    var ex8Post = extractPart8Table50Q_(p8Core);
    var badRows8 = findBadPart8Rows_(ex8Post.rows);
    if (badRows8.length > 0) {
      var fix8Prompt = "Fix ONLY these defective Phonetics MCQ rows where options were repeated or invalid. Output ONLY the repaired 5-column Markdown rows (`| Qx | optA | optB | optC | optD |`) using 100% REAL English dictionary words (4 DISTINCT words per row, 3 same sound + 1 different sound, exact Casing Lock, ZERO fake words):\n" + badRows8.join("\n");
      try {
        var r8Fix = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 2), "fast", fix8Prompt, 4096, buildServerAiOpts_(payload, { fastFail: true, preferStableFast: true, noThink: true, noContinue: true, preferGroq: false }));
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
    var p9Opts = buildServerAiOpts_(payload, { fastFail: true, noThink: true, preferStableFast: true, noContinue: true, temperature: 0.1, maxTotalMs: 42000, preferGroq: payload.preferGroq !== false });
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
    // V7.7: Kiểm toán 3+1 & Xáo trộn Random vị trí A/B/C/D đồng bộ 100% giữa PART 8 & PART 9!
    var randRes9 = auditAndRandomizePhonetics50Q_(finalRows9, p8Txt);
    if (randRes9.syncedP8Text && randRes9.syncedP8Text !== p8Txt) {
      try { upsertTextFile_(f.out2A, prefix + "PART_8.txt", randRes9.syncedP8Text); } catch (eSync8) {}
    }
    finalText = "PHÁT ÂM SELF-CHECK\n| No. | A | B | C | D |\n| --- | --- | --- | --- | --- |\n" + randRes9.p9Rows.join("\n");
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
    var part8ABlock = enforceUniqueSemanticEmojisP10_(p10Raw.replace(/\n*(?:━+\s*|#{1,3}\s*)?(?:PART\s*(?:8B|10C|8\s*[—–-]\s*COMIC)|12-PANEL\s+COMIC|===\s*TÓM TẮT CỐT TRUYỆN)[\s\S]*$/i, "").trim());
    var part8BBlock = generateLiteralPart8BFrom8A_(part8ABlock);
    ctx.partsText = { 1: p1Txt, 2: p2Txt, 3: p3Txt };
    var inv10 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    var v91ComicTxt = compileV91SuperMetaPromptGas_("STORY", ctx, inv10, part8ABlock);
    finalText = part8ABlock +
      "\n\n━━━━━━━━ PART 8B — BẢN HỌC SINH TỰ ĐIỀN NGHĨA (LITERAL COPY) ━━━━━━━━\n\n" + part8BBlock +
      "\n\n" + v91ComicTxt + sumBlock;
    aiRes = { usedModel: r10Main.usedModel, usedEndpoint: r10Main.usedEndpoint, usedKeyIndex: r10Main.usedKeyIndex, usedKeyMasked: r10Main.usedKeyMasked, latencyMs: Date.now() - tStartAll };
  } else {
    var rGen = callGeminiWithRotation_(apiKeys, meta.tier, buildStage5SuperPrompt_(partNum, ctx), 24576, stdOpts);
    aiRes = rGen;
    finalText = sanitizeStage5TextG2_(partNum, rGen.text);
    if (partNum >= 1 && partNum <= 3) finalText = enforceEightWordExamples_(partNum, finalText, apiKeys, s5Pref);
    if (partNum === 1) {
      var expectedRoots = (String(ctx.lockedWf || "").match(/(?:^|\n)\s*\d+[.)]\s*[A-Za-z]/g) || []).length;
      var gotRoots = (finalText.match(/(?:^|\n)\|\s*\d+\s*\|/g) || []).length;
      if (expectedRoots >= 8 && gotRoots > 0 && gotRoots < Math.floor(expectedRoots * 0.8)) {
        try {
          var contP1 = "BẢNG PART 1 bên dưới mới dừng ở gốc số " + gotRoots + "/" + expectedRoots + ". Hãy viết TIẾP nối liền từ số " + (gotRoots + 1) + " đến hết số " + expectedRoots + " (CHỈ xuất các dòng Markdown 8 cột `| No. | Từ vựng | Từ loại | IPA | Nghĩa tiếng Việt | ĐỒNG NGHĨA | TỪ TRÁI NGHĨA | Ví dụ |`, KHÔNG lặp lại tiêu đề bảng, KHÔNG lặp các gốc 1.." + gotRoots + ", KHÔNG in đậm `**` trong ô).\n\n=== NGUỒN WORD FORM ĐẦY ĐỦ ===\n" + ctx.lockedWf;
          var rP1More = callGeminiWithRotation_(shiftApiKeysForSubCall_(apiKeys, 1), "fast", contP1, 16384, buildServerAiOpts_(payload, { fastFail: true, preferStableFast: true, noThink: true, preferGroq: false }));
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

function handleGetStage5ExecContext_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_(payload.driveFolderUrl || "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_";
  var lockedIds = job.lockedFileIds || {};
  var aux = job.auxFileIds || {};
  var pIds = job.parts2AFileIds || {};

  var lockedMaster = readDriveTextById_(lockedIds.master) || readDriveTextByName_(f.lock1B, prefix + "00_APPROVED_LOCKED_LISTS.txt") || "";
  if (!lockedMaster) {
    var fallback1A = readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_WORDFORM.txt") + "\n" +
      readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_PREP.txt") + "\n" +
      readDriveTextByName_(f.cand1A, prefix + "CANDIDATES_VOCAB.txt");
    var fallbackAux = stripAuxHeader_(readDriveTextById_(aux.wordformText) || readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt")) + "\n" +
      stripAuxHeader_(readDriveTextById_(aux.mustText) || readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt"));
    if (fallback1A.trim().length > 80) lockedMaster = fallback1A.trim();
    else if (fallbackAux.trim().length > 20) lockedMaster = fallbackAux.trim();
  }

  var partsText = {};
  for (var p = 1; p <= 10; p++) {
    partsText[p] = readDriveTextById_(pIds[p]) || readDriveTextByName_(f.out2A, prefix + "PART_" + p + ".txt") || "";
  }

  return {
    status: "success",
    jobKey: jobKey,
    gradeCode: job.gradeCode,
    unitName: job.unitName,
    targetCeiling: job.targetCeiling,
    lockedMaster: lockedMaster,
    lockedWf: prepareLockedListForStage5_(readDriveTextById_(lockedIds.wordform) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_WORDFORM.txt") || lockedMaster, "full"),
    lockedVoc: prepareLockedListForStage5_(readDriveTextById_(lockedIds.vocab) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_VOCAB.txt") || lockedMaster, "full"),
    lockedPrep: prepareLockedListForStage5_(readDriveTextById_(lockedIds.prep) || readDriveTextByName_(f.lock1B, prefix + "LOCKED_PREP.txt") || lockedMaster, "full"),
    grammarText: stripAuxHeader_(readDriveTextById_(aux.grammarText) || readDriveTextByName_(f.ready0B, prefix + "05_X_GRAMMAR_ONLY_P6.txt")),
    phoneticsText: stripAuxHeader_(readDriveTextById_(aux.phoneticsText) || readDriveTextByName_(f.ready0B, prefix + "07_X_PHONETICS_ONLY_P7.txt")),
    oldStoryText: stripAuxHeader_(readDriveTextById_(aux.oldStoryText) || readDriveTextByName_(f.ready0B, prefix + "06_X_OLD_STORY_ONLY_P8.txt")),
    unitExcerpt: (readDriveTextById_(job.fullOcrFileId) || readDriveTextByName_(f.ready0B, prefix + "01_SRC_UNIT_FULL_OCR.txt") || "").slice(0, 15000),
    partsText: partsText
  };
}

function handleSaveStage5DirectResult_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var partNum = Number(payload.partNum || 0);
  var content = String(payload.content || "").trim();
  if (partNum < 1 || partNum > 10) return { status: "error", message: "Part không hợp lệ: " + partNum };
  if (!content) return { status: "error", message: "Nội dung Part " + partNum + " trống!" };

  var idx0 = getJobsIndex_(false);
  var job0 = idx0[jobKey];
  if (!job0) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_(payload.driveFolderUrl || "", job0.gradeCode, job0.unitName);
  var prefix = "[" + jobKey + "]_";
  var usedModel = String(payload.usedModel || "Browser-Direct").trim();
  var clientReqTs = Number(payload.clientReqTs || Date.now());
  var storySaved = false;

  if (partNum === 10 && payload.storySummary && String(payload.storySummary).trim().length >= 10) {
    appendOldStoryToCumulativeSheet_(job0.gradeCode, job0.unitName, String(payload.storySummary).trim().slice(0, 600));
    storySaved = true;
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(28000);
  try {
    var freshIdx = getJobsIndex_(true);
    var fj = freshIdx[jobKey] || job0;
    if (!fj.parts2AFileIds) fj.parts2AFileIds = {};
    if (!fj.completedParts2A) fj.completedParts2A = {};
    var prevMeta = fj.completedParts2A[partNum] || {};
    if (prevMeta.reqTs && clientReqTs < prevMeta.reqTs) {
      return {
        status: "success", jobKey: jobKey, partNum: partNum,
        ignoredStaleOverwrite: true,
        content: readDriveTextById_(fj.parts2AFileIds[partNum]) || content
      };
    }
    var saved = upsertTextFile_(f.out2A, prefix + "PART_" + partNum + ".txt", content);
    fj.parts2AFileIds[partNum] = saved.id;
    fj.completedParts2A[partNum] = { done: true, model: usedModel, chars: content.length, ts: Date.now(), reqTs: clientReqTs };

    if (partNum === 9 && payload.syncedP8Text && String(payload.syncedP8Text).trim().length > 100) {
      var saved8 = upsertTextFile_(f.out2A, prefix + "PART_8.txt", String(payload.syncedP8Text));
      fj.parts2AFileIds[8] = saved8.id;
    }

    var doneCount = 0;
    for (var k = 1; k <= 10; k++) { if (fj.completedParts2A[k] && fj.completedParts2A[k].done) doneCount++; }
    fj.phaseStatus = (doneCount >= 10) ? "PHASE_2_READY_EXPORT" : "PHASE_2_RUNNING_8_PARTS";
    fj.checkpointDetail = "⚡ Pha 2 (Direct): Đã xong " + doneCount + "/10 Parts (mới nhất: P" + partNum + " • " + usedModel + ")";
    fj.updatedAt = Date.now();
    freshIdx[jobKey] = fj;
    saveJobsIndex_(freshIdx);
    syncJobToMonitorSheet_(fj);
    appendSysLog_("S5-DIRECT", jobKey, "✅ Lưu Drive 2A P" + partNum + " (" + content.length + "kt • " + usedModel + ")");
  } finally {
    lock.releaseLock();
  }

  return { status: "success", jobKey: jobKey, partNum: partNum, storySavedToSheets: storySaved };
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
    ctx.partsText = { 1: p1Txt, 2: p2Txt, 3: p3Txt };
    var inv6 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    targetSub = (subTarget === "WF" || subTarget === "PREP" || subTarget === "VOCAB") ? subTarget : "WF";
    aiRes = { usedModel: "V9.8 ZERO-COMPROMISE Super Meta-Prompt Compiler (0.05s)", usedEndpoint: "local-v91", usedKeyIndex: 0, usedKeyMasked: "LOCAL" };
    promptOnly = compileV91SuperMetaPromptGas_(targetSub, ctx, inv6, "");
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
    ctx.partsText = { 1: p1Txt, 2: p2Txt, 3: p3Txt };
    var inv10 = extractPlainInventoryP123_(p1Txt, p2Txt, p3Txt, ctx.lockedWf, ctx.lockedPrep, ctx.lockedVoc);
    aiRes = { usedModel: "V9.8 ZERO-COMPROMISE Super Meta-Prompt Compiler (0.05s)", usedEndpoint: "local-v91", usedKeyIndex: 0, usedKeyMasked: "LOCAL" };
    promptOnly = compileV91SuperMetaPromptGas_("STORY", ctx, inv10, story8AOnly);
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
  var clean = String(rawLine || "").replace(/<br\s*\/?>/gi, "\n").replace(/(\[\s*(?:⚠️|⚡)?\s*(?:DỄ\s*NHẦM|BẪY)\s*:(?:\[[^\]]*\]|[^\]])+\])/gi, "**$1**");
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
    var isThemeRow = !isHeader && /(?:chủ đề|theme)\s*\d*/i.test(normalized[rIdx][0] || "") && normalized[rIdx].slice(1).every(function(c) { return !c; });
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
    // V7.7: Xóa sạch 100% tiêu đề TEACHER SECTION / III. ĐÁP ÁN & toàn bộ đáp án + Image Prompt khỏi bản HS!
    txt = txt.replace(/(?:\n|^)(?:#{1,4}\s*)?(?:III\.\s*)?(?:TEACHER\s+SECTION|ĐÁP ÁN)[\s\S]*$/gi, "");
    txt = txt.replace(/===\s*ĐÁP ÁN[\s\S]*$/gi, "");
    txt = txt.replace(/(?:\n|^)(?:#{1,4}\s*)?(?:IV\.\s*|5\.\s*)?(?:ONE\s+FINAL\s+)?(?:GRAMMAR\s+)?MINDMAP\s+IMAGE[\s\S]*$/gi, "");
    txt = txt.replace(/\s*\(MAX ADVANCED[^)]*\)/gi, "").replace(/\/HSG\s*(?:&|và)?\s*Traps/gi, "");
  } else if (pNum === 8) {
    // V7.7: Bản HS chỉ giữ III. MINDMAP (Step A công thức gọn) + V. 50Q (ẩn hoàn toàn I. SOUND/RULES, II. SUMMARY, Step B Image Prompt, IV. COMPARISON!)
    var mMind = txt.match(/(?:^|\n)(?:#{1,4}\s*)?III\.\s*MINDMAP[\s\S]*?(?=(?:\n)(?:#{1,4}\s*)?(?:Step\s*B|IV\.|V\.)|$)/i);
    var m50 = txt.match(/(?:^|\n)(?:#{1,4}\s*)?V\.\s*50Q[\s\S]*$/i);
    if (mMind || m50) {
      var keepParts = [];
      if (mMind) keepParts.push(mMind[0].replace(/(?:^|\n)(?:#{1,4}\s*)?III\.\s*MINDMAP\s*/i, "### PHẦN PHÁT ÂM — PHONETICS MINDMAP\n").replace(/\*{0,2}Step\s*A\s*:\s*ASCII\s*Tree\*{0,2}/i, "").trim());
      if (m50) keepParts.push(m50[0].replace(/(?:^|\n)(?:#{1,4}\s*)?V\.\s*50Q/i, "### BÀI TẬP PHÁT ÂM (50 CÂU)").trim());
      txt = keepParts.join("\n\n");
    } else {
      txt = txt.replace(/(?:\n|^)(?:#{1,4}\s*)?Step\s*B[^\n]*(?:Image|Prompt)[^\n]*[\s\S]*?(?=(?:\n|^)(?:#{1,4}\s*)?(?:IV\.\s*COMPARISON|V\.\s*50Q)|$)/gi, "");
    }
  } else if (pNum === 9) {
    txt = txt.replace(/^SELF-CHECK\s*[—–-]\s*PHONETICS[^\n]*/i, "PHÁT ÂM SELF-CHECK");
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
  body.setMarginTop(36).setMarginBottom(32).setMarginLeft(25).setMarginRight(25);
  var customHeader = String(studentHeaderTitle || "").trim();
  try {
    var hdr = doc.getHeader() || doc.addHeader(); hdr.clear();
    var hdrLeft = customHeader || ("Tiếng Anh " + job.gradeCode + " GLOBAL SUCCESS - Ths. Nguyễn Tiến");
    var hp = hdr.appendParagraph(hdrLeft + "          Website/ Youtube: " + STAGE5_BRAND.site);
    hp.setAlignment(DocumentApp.HorizontalAlignment.LEFT);
    hp.editAsText().setFontFamily("Arial").setFontSize(10).setBold(true).setForegroundColor("#0f172a");
  } catch (eHdr) {}
  try {
    var ftr = doc.getFooter() || doc.addFooter(); ftr.clear();
    var fp = ftr.appendParagraph("[[ELT_PAGE_NUM_CENTER]]");
    fp.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    fp.editAsText().setFontFamily("Arial").setFontSize(10).setForegroundColor("#0f172a");
  } catch (eFtr) {}
  appendStyledParaDoc_(body,
    job.gradeCode + " — " + job.unitName + " | " + (isStudentVersion ? "BẢN HỌC SINH (STUDENT WORKSHEET)" : "GIÁO ÁN FULL 10 PARTS (TEACHER MASTER)"),
    14, true, "#0f172a", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 2 });
  appendStyledParaDoc_(body, "Mức độ: " + job.targetCeiling, 10, false, "#475569", 0, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 6 });
  var renderedPartsCount = 0;
  for (var pNum = 1; pNum <= 10; pNum++) {
    var content = String(partsMap[pNum] || "").trim();
    if (!content) continue;
    if (isStudentVersion && (pNum === 4 || pNum === 6)) continue;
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
        if (/^(?:I|II|III)\.\s*(?:WORD FORM|PREPOSITIONS|PREP|VOCABULARY)/i.test(trimmed)) {
          appendStyledParaDoc_(body, trimmed.replace(/\*\*/g, "").toUpperCase(), 13.5, true, "#0f172a", 7, "Arial", { align: DocumentApp.HorizontalAlignment.CENTER, spaceAfter: 4 });
        } else if (pNum === 4 || pNum === 5 || pNum === 7 || pNum === 8) {
          var isFlushGroup = /^\*{0,2}\[(?:CHỦ ĐỀ|THEME|IN|TO|AT|ON|OF|FOR|FROM|WITH|BY|ABOUT|INTO|OUT|UP|DOWN|OFF|OVER|AFTER|THROUGH|PHRASAL VERBS)[^\]]*\]\*{0,2}$/i.test(trimmed);
          var isWfRoot = (pNum === 4 || pNum === 5) && /^[├└]──?\s*\*{0,2}[A-Z][A-Z\s'-]{1,24}\*?\*{0,2}$/.test(trimmed);
          var fSize = (isWfRoot || isFlushGroup) ? 11 : 10;
          var formattedLine = isWfRoot && rawL.indexOf("**") === -1 ? rawL.replace(/^([├└]──?\s*)(.+)$/, "$1**$2**") : rawL;
          var pTree = appendStyledParaDoc_(body, formattedLine, fSize, isFlushGroup, "#0f172a", (isWfRoot || isFlushGroup) ? 3 : 0, "Arial", { spaceAfter: 0.5, lineSpacing: 1.02 });
          var mGlyph = pTree.getText().match(/^[\s│├└─\-|]+/);
          if (mGlyph && mGlyph[0].length > 0) {
            try { pTree.editAsText().setFontFamily(0, mGlyph[0].length - 1, "Consolas"); } catch (eHyb) {}
          }
        } else {
          appendStyledParaDoc_(body, rawL, 9, false, "#0f172a", 0, "Consolas", { spaceAfter: 0, lineSpacing: 1.0 });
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
function handleUploadClientDocxBundleToDrive_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };
  var f = getUnitFolders_(payload.driveFolderUrl || "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_";
  var docxMime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  var saveB64File = function(b64, fileName) {
    if (!b64) return null;
    var oldIt = f.word2B.getFilesByName(fileName);
    while (oldIt.hasNext()) { try { oldIt.next().setTrashed(true); } catch (eD) {} }
    var blob = Utilities.newBlob(Utilities.base64Decode(b64), docxMime, fileName);
    var saved = f.word2B.createFile(blob);
    return {
      id: saved.getId(),
      viewUrl: saved.getUrl(),
      downloadUrl: "https://drive.google.com/uc?export=download&id=" + saved.getId()
    };
  };

  var stuSaved = saveB64File(payload.studentDocxBase64, prefix + "BAN_HOC_SINH_A4.docx");
  var tchSaved = saveB64File(payload.teacherDocxBase64, prefix + "BAN_GIAO_VIEN_A4.docx");
  var promptsTxtUrl = "";
  if (payload.promptsTxt && String(payload.promptsTxt).trim().length > 40) {
    var pf = upsertTextFile_(f.word2B, prefix + "ALL_6_IMAGE_PROMPTS.txt", String(payload.promptsTxt));
    promptsTxtUrl = "https://drive.google.com/uc?export=download&id=" + pf.id;
  }

  var exportResult = {
    teacherDocUrl: tchSaved ? tchSaved.viewUrl : "",
    teacherDocxUrl: tchSaved ? tchSaved.downloadUrl : "",
    studentDocxUrl: stuSaved ? stuSaved.downloadUrl : "",
    promptsTxtUrl: promptsTxtUrl,
    folder2BUrl: f.word2B.getUrl(),
    partsIncluded: Number(payload.partsIncluded || 10),
    imagesEmbedded: Number(payload.imagesEmbedded || 0),
    engine: "OOXML-Browser-2s",
    exportedAt: Date.now(),
    exportedAtVN: getVietnamTimeNowStr_()
  };

  var lock = LockService.getScriptLock();
  lock.waitLock(18000);
  try {
    var freshIdx = getJobsIndex_(true);
    var fj = freshIdx[jobKey] || job;
    fj.wordExports = exportResult;
    fj.phaseStatus = "PHASE_2_DONE";
    fj.checkpointDetail = "⚡ Đã xuất & đồng bộ Word OOXML (HS + GV • " + exportResult.imagesEmbedded + "/6 ảnh) lên Drive B6!";
    fj.updatedAt = Date.now();
    freshIdx[jobKey] = fj;
    saveJobsIndex_(freshIdx);
    syncJobToMonitorSheet_(fj);
    appendSysLog_("DOCX-B6", jobKey, "✅ Đồng bộ 2 file .DOCX (HS + GV • " + exportResult.imagesEmbedded + "/6 ảnh) lên Drive B6!");
  } finally {
    lock.releaseLock();
  }

  return { status: "success", jobKey: jobKey, wordExports: exportResult };
}

// ================= PHASE 4 — ĐẨY 1-CLICK TSV LÊN GOOGLE SHEET TraBaiVOCAB_Bank THEO TỪNG KHỐI =================
function extractSpreadsheetId_(urlOrId) {
  var s = String(urlOrId || "").trim();
  if (!s) return "";
  var m = s.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{18,})/);
  if (m && m[1]) return m[1];
  var m2 = s.match(/[?&]id=([a-zA-Z0-9_-]{18,})/);
  if (m2 && m2[1]) return m2[1];
  if (/^[a-zA-Z0-9_-]{20,}$/.test(s)) return s;
  return "";
}

function handleSaveGradeTraBaiSheetLinks_(payload) {
  var map = getGradeTraBaiSheetLinksMap_();
  var incoming = payload.gradeTraBaiSheets || {};
  ["L6", "L7", "L8", "L9"].forEach(function(g) {
    if (incoming[g] !== undefined) {
      var rec = incoming[g] || {};
      map[g] = {
        url: String(rec.url || "").trim(),
        tabName: String(rec.tabName || "").trim()
      };
    }
  });
  PropertiesService.getScriptProperties().setProperty(ELT_V2.PROP_TRABAI_SHEETS, JSON.stringify(map));
  return { status: "success", gradeTraBaiSheets: map };
}

function handlePushTraBaiTsvToGradeSheet_(payload) {
  var gradeCode = String(payload.gradeCode || "L9").toUpperCase().trim();
  var sheetUrl = String(payload.sheetUrl || "").trim();
  var tabNameReq = String(payload.tabName || "").trim();
  var writeMode = String(payload.writeMode || "overwrite_unit").toLowerCase(); // "overwrite_unit" | "append"
  var unitNumStr = String(payload.unitNumber || "").replace(/[^\d]/g, "");
  var rawTsv = String(payload.tsvText || "").replace(/\r\n/g, "\n").trim();

  if (!sheetUrl) {
    var savedMap = getGradeTraBaiSheetLinksMap_();
    if (savedMap[gradeCode] && savedMap[gradeCode].url) {
      sheetUrl = savedMap[gradeCode].url;
      if (!tabNameReq) tabNameReq = savedMap[gradeCode].tabName || "";
    }
  }
  var ssId = extractSpreadsheetId_(sheetUrl);
  if (!ssId) return { status: "error", message: "Chưa dán link Google Sheet hợp lệ cho Khối " + gradeCode + "!" };
  if (!rawTsv) return { status: "error", message: "Bảng TSV Trả Bài đang trống — hãy bấm Xuất TSV 6 cột trước!" };

  // Lưu lại link cho Khối này luôn để đồng bộ mọi thiết bị
  var curMap = getGradeTraBaiSheetLinksMap_();
  curMap[gradeCode] = { url: sheetUrl, tabName: tabNameReq };
  PropertiesService.getScriptProperties().setProperty(ELT_V2.PROP_TRABAI_SHEETS, JSON.stringify(curMap));

  var headerCols7 = ["Unit", "Thể loại", "Từ gốc / Tiếng Việt", "Đáp án (Quy tắc điền)", "Câu hỏi Ngữ pháp - Nếu là vocab thì bỏ trống", "Nghĩa VN", "Bẫy Dễ Nhầm & Ví Dụ"];
  var dataRows = [];
  var hasColG = false;
  rawTsv.split("\n").forEach(function(ln) {
    if (!ln.trim()) return;
    var cols = ln.split("\t").map(function(c) { return String(c || "").trim(); });
    if (/^unit$/i.test(cols[0]) && /thể\s*loại/i.test(cols[1] || "")) return;
    if (cols.length >= 7 && cols[6]) hasColG = true;
    while (cols.length < 7) cols.push("");
    if (cols.length > 7) cols = cols.slice(0, 6).concat([cols.slice(6).join(" | ")]);
    if (!cols[2] && !cols[3]) return;
    if (!unitNumStr && /^\d+$/.test(cols[0])) unitNumStr = cols[0];
    dataRows.push(cols);
  });
  if (!dataRows.length) return { status: "error", message: "Không có dòng dữ liệu hợp lệ nào trong TSV để đẩy lên Sheet!" };

  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var ss = SpreadsheetApp.openById(ssId);
    var sh = null;
    if (tabNameReq) sh = ss.getSheetByName(tabNameReq);
    if (!sh) sh = ss.getSheetByName("TraBaiVOCAB_Bank") || ss.getSheetByName("VOCAB_BANK") || ss.getSheets()[0];
    if (!sh) return { status: "error", message: "Không tìm thấy trang tính (tab) trong Google Sheet!" };

    var writeCols = hasColG ? 7 : 6;
    if (sh.getLastRow() === 0) {
      sh.appendRow(headerCols7.slice(0, writeCols));
      sh.getRange(1, 1, 1, writeCols).setBackground("#0f172a").setFontColor("#ffffff").setFontWeight("bold");
      sh.setFrozenRows(1);
    } else if (hasColG) {
      var curG1 = String(sh.getRange(1, 7).getValue() || "").trim();
      if (!curG1) {
        sh.getRange(1, 7).setValue(headerCols7[6]).setBackground("#0f172a").setFontColor("#ffffff").setFontWeight("bold");
      }
    }

    var finalWriteRows = dataRows.map(function(r) { return r.slice(0, writeCols); });
    var removedOldCount = 0;
    if (writeMode === "overwrite_unit" && unitNumStr && sh.getLastRow() >= 2) {
      var existing = sh.getRange(2, 1, sh.getLastRow() - 1, writeCols).getValues();
      var keptRows = [];
      existing.forEach(function(row) {
        var rUnit = String(row[0] || "").replace(/[^\d]/g, "");
        if (rUnit === unitNumStr) removedOldCount++;
        else keptRows.push(row);
      });
      if (removedOldCount > 0) {
        sh.getRange(2, 1, sh.getLastRow() - 1, writeCols).clearContent();
        if (keptRows.length > 0) {
          sh.getRange(2, 1, keptRows.length, writeCols).setValues(keptRows);
        }
        var writeStart = 2 + keptRows.length;
        sh.getRange(writeStart, 1, finalWriteRows.length, writeCols).setValues(finalWriteRows);
      } else {
        sh.getRange(sh.getLastRow() + 1, 1, finalWriteRows.length, writeCols).setValues(finalWriteRows);
      }
    } else {
      sh.getRange(sh.getLastRow() + 1, 1, finalWriteRows.length, writeCols).setValues(finalWriteRows);
    }

    SpreadsheetApp.flush();
    var sheetLink = ss.getUrl() + "#gid=" + sh.getSheetId();
    appendSysLog_("TRABAI-SHEET", gradeCode + "_U" + (unitNumStr || "?"), "🚀 Đẩy " + dataRows.length + " dòng lên [" + ss.getName() + " / " + sh.getName() + "]" + (removedOldCount ? (" (thay " + removedOldCount + " dòng cũ)") : " (nối tiếp)"));
    return {
      status: "success",
      gradeCode: gradeCode,
      unitNumber: unitNumStr,
      spreadsheetName: ss.getName(),
      sheetTabName: sh.getName(),
      sheetUrl: sheetLink,
      pushedRows: dataRows.length,
      removedOldCount: removedOldCount,
      writeMode: writeMode
    };
  } catch (err) {
    return { status: "error", message: "Không ghi được Google Sheet (" + (err.message || err) + ") — hãy kiểm tra quyền Editor cho tài khoản chạy Apps Script!" };
  } finally {
    lock.releaseLock();
  }
}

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
      });
    } catch (eLease) {}

    // 2. V10.4.0 AUDIT R02: CHỈ đưa vào Thùng rác ĐÚNG thư mục thuộc App (`ELT_APP_OWNED_FOLDERS_`), TUYỆT ĐỐI KHÔNG chạm thư mục lạ!
    var root = getRootFolder_(payload.driveFolderUrl || "");
    var trashedFolders = [];
    var skippedForeignFolders = [];
    var isDryRun = Boolean(payload.dryRun);
    var fIt = root.getFolders();
    while (fIt.hasNext()) {
      var sub = fIt.next();
      var subName = String(sub.getName() || "").trim();
      var allowedResetFolders = payload.includeVaultSystem === true ? ELT_APP_OWNED_FOLDERS_ : ELT_APP_RESETTABLE_FOLDERS_;
      if (allowedResetFolders.indexOf(subName) !== -1) {
        trashedFolders.push(subName);
        if (!isDryRun) sub.setTrashed(true);
      } else {
        skippedForeignFolders.push(subName);
      }
    }
    if (isDryRun) {
      return {
        status: "success",
        dryRun: true,
        wouldTrashFolders: trashedFolders,
        skippedForeignFolders: skippedForeignFolders,
        serverNowMs: Date.now()
      };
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

    return {
      status: "success",
      trashedFoldersCount: trashedFolders.length,
      trashedFolders: trashedFolders,
      skippedForeignFolders: skippedForeignFolders,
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
  var activeRunId = (manifest && manifest.runId) ? String(manifest.runId) : "";

  if (manifest && manifest.batches) {
    Object.keys(manifest.batches).forEach(function(bk) {
      var bm = manifest.batches[bk];
      if (!bm) return;
      var bi = Number(bm.batchIndex || bk);
      if (bi > maxBatchIdx) maxBatchIdx = bi;
    });
  }

  var it = f0B.getFiles();
  while (it.hasNext()) {
    var fl = it.next();
    if (fl.isTrashed && fl.isTrashed()) continue;
    var nm = fl.getName();
    var mJson = nm.match(/01_OCR_BATCH_(\d+)\.json$/i);
    if (nm.indexOf(prefix) === 0 && mJson) {
      var bNum = parseInt(mJson[1], 10);
      if (bNum > maxBatchIdx) maxBatchIdx = bNum;
      try {
        var obj = JSON.parse(fl.getBlob().getDataAsString("UTF-8") || "{}");
        if (activeRunId && obj && obj.runId && String(obj.runId) !== activeRunId) continue;
        if (obj && Array.isArray(obj.pages) && obj.pages.length > 0) {
          doneSet[bNum] = true;
          if (Number(obj.totalBatches || 0) > maxBatchIdx) maxBatchIdx = Number(obj.totalBatches);
          if (!updatedAtVN && obj.savedAtVN) updatedAtVN = String(obj.savedAtVN);
          var lowP = obj.pages.filter(function(p) {
            return !p.noText && ((p.confidence == null ? 0 : Number(p.confidence)) < 85 || p.truncated || String(p.text || "").trim().length < 15);
          }).map(function(p) { return Number(p.pageIndex); });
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
    var nowMs = Date.now();
    var reportLines = [];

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
        } else if (fullOcr) {
          var miss = [];
          if (!hasWf) miss.push("WF");
          if (!hasPr) miss.push("Prep");
          if (!hasVo) miss.push("Vocab");
          phaseStatus = "PHASE_1_WAITING_NLM";
          detail = "♻️ Drive 0B✓" + (radarMeta ? "+Radar✓" : "") + " | 1A thiếu [" + miss.join(", ") + "]" + (trashedBad1A ? (" (đã xóa " + trashedBad1A + " file lỗi)") : "") + " ➔ Sẵn sàng bấm Bóc 3 Danh Sách AI!";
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
    saveJobsIndex_(idx);
    appendSysLog_("RESUME", "ALL", "♻️ Quét kiểm toán Drive xong (" + reportLines.length + " bài) • Sẵn sàng chạy Direct AI!");
    return { status: "success", auditedCount: reportLines.length, reportLines: reportLines, jobsIndex: idx, gradeTraBaiSheets: getGradeTraBaiSheetLinksMap_(), serverNowMs: nowMs };
  } finally {
    lock.releaseLock();
  }
}

// =========================================================================================
// 9. ELT STUDIO 2027 V4.0 — BÓC 3 DANH SÁCH TRỰC TIẾP BẰNG 18 GEMINI API KEYS (ZERO-NLM)
// =========================================================================================
function buildDirectExtractPromptV4_(listType, gradeCode, unitName, targetCeiling, radarTxt, ocrTxt, mustTxt, doneTxt, wfSrcTxt) {
  var rbScope = (listType === "wordform") ? "wf" : (listType === "prep" ? "prep" : "voc");
  var headerRule =
    getServerRulePromptBlock_(rbScope, gradeCode, targetCeiling) +
    "VAI TRÒ: Chuyên gia biên soạn giáo án tiếng Anh THCS Việt Nam (Khối " + gradeCode + " — " + unitName + " — Trần năng lực: " + targetCeiling + ").\n" +
    "TUYỆT ĐỐI KHÔNG lời chào, KHÔNG giải thích, KHÔNG markdown code block. Xuất thẳng danh sách sạch.\n" +
    "QUY TẮC BẮT BUỘC:\n" +
    "- Bảo toàn 100% từ trong MUST LIST phù hợp nhóm này và gắn dấu `*` ngay sau từ khóa (khuôn: `<KEYWORD>*`).\n" +
    "- LOẠI BỎ 100% mọi từ nằm trong DONE_VOCAB (đã học ở Unit trước).\n\n";

  var ctxBlock =
    "=== SMART VOCAB RADAR (ƯU TIÊN CAO) ===\n" + (radarTxt || "(Không có)").slice(0, 7500) + "\n\n" +
    "=== TỪ BẮT BUỘC (MUST — GẮN *) ===\n" + (mustTxt || "(Không có)").slice(0, 3000) + "\n\n" +
    "=== TỪ CŨ CẤM LẶP (DONE_VOCAB) ===\n" + (doneTxt || "(Không có)").slice(0, 3500) + "\n\n" +
    (listType === "wordform" && wfSrcTxt ? ("=== NGUỒN WORD FORM RIÊNG ===\n" + wfSrcTxt.slice(0, 4500) + "\n\n") : "") +
    "=== VĂN BẢN OCR GỐC CỦA UNIT ===\n" + (ocrTxt || "(Không có)").slice(0, 26000);

  if (listType === "wordform") {
    return headerRule +
      "NHIỆM VỤ: Bóc trọn bộ **25 họ từ gốc WORD FORM NGUYÊN MẪU (BASE LEMMA)** giá trị nhất (bỏ hoàn toàn -ed/-ing/-s/-es & số nhiều; 0% trùng gốc như DIVERSE/DIVERSITY; 0% giới từ; lấy 100% từ trong Nguồn Word Form & MUST phù hợp, sắp xếp A–Z).\n" +
      "ĐỊNH DẠNG MỖI MỤC (đủ 5 dòng, KHÔNG bỏ dòng nào):\n" +
      "1. ROOT_WORD* (pos) /IPA/ — [C/U nếu là danh từ] nghĩa tiếng Việt\n" +
      "   - Phát sinh: deriv1 (pos), deriv2 (pos), deriv3 (pos)... (CHỈ gồm từ cùng gốc hình thái thông dụng, không gắn *)\n" +
      "   - Đồng nghĩa: syn1, syn2\n" +
      "   - Trái nghĩa: ant1, ant2 (để trống nếu không có)\n" +
      "   - Ví dụ: Complete simple A1-A2 sentence (8-12 simple A1-A2 words (fun/interesting/informative), explicit Subject + Verb) with ROOT_WORD*. [Dịch tiếng Việt]\n\n" + ctxBlock;
  }
  if (listType === "prep") {
    return headerRule +
      "NHIỆM VỤ: Bóc **ĐÚNG 20 cụm PREPOSITIONS & PHRASAL VERBS** trọng tâm nhất của Unit (15 MUST STUDY + 5 BỔ SUNG), chia ĐÚNG 2 mục `A. PREPOSITIONS` và `B. PHRASAL VERBS` (chỉ đưa True Phrasal Verbs vào B), sắp xếp A–Z từng mục.\n" +
      "QUY TẮC VIẾT HOA: CHỈ viết IN HOA duy nhất GIỚI TỪ / TIỂU TỪ mục tiêu (khuôn: `BE <adj> <PREP>`, `<verb> <PARTICLE>`), các từ khác viết thường 100%.\n" +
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
    "NHIỆM VỤ: Bóc **50 cụm COLLOCATION 2–3 TỪ NGUYÊN MẪU** đắt giá nhất đúng Level (động từ đầu về V0, danh từ đếm được cuối về số ít; 0% cụm ngữ pháp như `do you fancy`, 0% cụm A1/A2 quá dễ như `plastic bottles`/`rare animal`, 0% giới từ, 0% trùng gốc WF), chia ĐÚNG 3 CHỦ ĐỀ (`THEME 1`, `THEME 2`, `THEME 3` — 100% PURE ENGLISH), sắp xếp A–Z trong từng Chủ đề.\n" +
    "ĐỊNH DẠNG MỖI MỤC:\n" +
    "THEME 1: [ENGLISH THEME NAME IN ALL CAPS]\n" +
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
          if (m && m.id && !/whisper|guard|tts|audio|prompt-guard|safeguard|orpheus|canopylabs|allam|playai|speech|embed|compound|distil/i.test(m.id)) avail.push(m.id);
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
  var sampleModel = "gemini-3.1-flash-lite";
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
  txt = txt
    .replace(/\s*\(\d+\s*(?:x|lần)(?:\s*[•·-][^)]*)?\)/gi, "")
    .replace(/\s*\[(?:Bù[^\]]*|Nạp\s*MUST\*?)\]/gi, "");
  if (String(vocabScope || "full").toLowerCase() !== "must_only") return txt.trim();

  var lines = txt.split("\n");
  var out = [];
  var inBonus = false;
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i], t = l.trim();
    if (/BỔ\s+SUNG/i.test(t) && /^(?:===|---|NHÓM\s*2|2\.)/i.test(t)) { inBonus = true; continue; }
    if (/MUST\s+STUDY/i.test(t) && /^(?:===|---|NHÓM\s*1|1\.)/i.test(t)) { inBonus = false; out.push(l); continue; }
    if (/^(?:CHỦ ĐỀ|THEME|A\.\s*PREPOSITIONS|B\.\s*PHRASAL)/i.test(t)) { inBonus = false; out.push(l); continue; }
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
  var mustTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "02_MUST_LIST.txt"));
  var doneTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "03_DONE_VOCAB_EXCLUDE.txt"));
  var wfSrcTxt = stripAuxHeader_(readDriveTextByName_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt"));
  if ((!ocrTxt || ocrTxt.trim().length < 40) && wfSrcTxt.length < 20 && mustTxt.length < 10) {
    return { status: "error", message: "Chưa có dữ liệu OCR trong thư mục B2_OCR cho [" + jobKey + "]! Hãy chạy Bước 2 (OCR) hoặc bấm ⚡ OCR riêng ở Ô 4 (Word Form) trước." };
  }
  if (!ocrTxt || ocrTxt.trim().length < 40) ocrTxt = wfSrcTxt || mustTxt;

  return {
    status: "success",
    jobKey: jobKey, gradeCode: f.gradeCode, unitName: f.safeUnit, targetCeiling: gCfg.targetCeiling,
    fullOcrText: ocrTxt, mustText: mustTxt, doneVocabText: doneTxt, wordformSourceText: wfSrcTxt,
    ocrChars: ocrTxt.length, wfSrcChars: wfSrcTxt.length,
    driveUrls: {
      unit: f.unitFolder ? f.unitFolder.getUrl() : "",
      b1: f.raw0A ? f.raw0A.getUrl() : "",
      b2: f.ready0B ? f.ready0B.getUrl() : "",
      b3: f.cand1A ? f.cand1A.getUrl() : "",
      b4: f.lock1B ? f.lock1B.getUrl() : "",
      b5: f.out2A ? f.out2A.getUrl() : "",
      b6: f.word2B ? f.word2B.getUrl() : "",
      wfSrcFile: (findDriveFileMeta_(f.ready0B, prefix + "04_WORDFORM_SOURCE.txt") || {}).url || ""
    }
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
      if (job.fixedCurationFileIds && job.fixedCurationFileIds[typ]) delete job.fixedCurationFileIds[typ];
      if (job.lockedFileIds && job.lockedFileIds[typ]) delete job.lockedFileIds[typ];
      try {
        var oldFixIt = f.cand1A.getFilesByName(prefix + "FIXED_" + typ.toUpperCase() + ".txt");
        while (oldFixIt.hasNext()) oldFixIt.next().setTrashed(true);
      } catch (eTrF) {}
      try {
        if (f.lock1B) {
          var oldLockIt = f.lock1B.getFilesByName(prefix + "LOCKED_" + typ.toUpperCase() + ".txt");
          while (oldLockIt.hasNext()) oldLockIt.next().setTrashed(true);
        }
      } catch (eTrL) {}
    });
    if (savedIds.wordform && savedIds.vocab && savedIds.prep) {
      job.fixedCurationFileIds = {};
      job.curationFixedAt = 0;
      job.lockedFileIds = {};
      job.lockedFileUrl = "";
      try {
        if (f.lock1B) {
          var oldMasterIt = f.lock1B.getFilesByName(prefix + "00_APPROVED_LOCKED_LISTS.txt");
          while (oldMasterIt.hasNext()) oldMasterIt.next().setTrashed(true);
        }
      } catch (eTrM) {}
    }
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


// =========================================================================================
// 13. CHẾ ĐỘ 3 — SECTION GIẢI BÀI TẬP (GIAI_BAI_TAP — 100% ĐỘC LẬP, ZERO-NLM)
// =========================================================================================
var ELT_SOLVER_ROOT_NAME_ = "GIAI_BAI_TAP";
var ELT_SOLVER_INDEX_FILE_ = "00_SOLVER_INDEX.json";

function getSolverRootAndIndex_(customDriveUrl) {
  var root = getRootFolder_(customDriveUrl || "");
  var solverRoot = ensureSubFolder_(root, ELT_SOLVER_ROOT_NAME_);
  var idxRaw = readDriveTextByName_(solverRoot, ELT_SOLVER_INDEX_FILE_);
  var idxObj = {};
  if (idxRaw) {
    try { idxObj = JSON.parse(idxRaw) || {}; } catch (e) { idxObj = {}; }
  }
  return { root: root, solverRoot: solverRoot, index: idxObj };
}

function saveSolverIndex_(solverRoot, idxObj) {
  upsertTextFile_(solverRoot, ELT_SOLVER_INDEX_FILE_, JSON.stringify(idxObj || {}, null, 2));
}

function getSolverJobFolders_(customDriveUrl, gradeCode, rawTitle, explicitKey) {
  var info = getSolverRootAndIndex_(customDriveUrl);
  var gCode = ELT_V2.GRADES[gradeCode] ? gradeCode : "L9";
  var safeTitle = String(rawTitle || "DE_PHAT_AM").trim()
    .replace(/[^a-zA-Z0-9À-ỹ_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48)
    .toUpperCase() || "DE_PHAT_AM";
  var solverKey = explicitKey
    ? String(explicitKey).trim().replace(/[^a-zA-Z0-9À-ỹ_-]/g, "_").toUpperCase()
    : (gCode + "_" + safeTitle);
  if (solverKey.indexOf(gCode + "_") !== 0 && !explicitKey) solverKey = gCode + "_" + safeTitle;

  var jobFolder = ensureSubFolder_(info.solverRoot, solverKey);
  var b1Input = ensureSubFolder_(jobFolder, "B1_INPUT");
  var b2Ocr = ensureSubFolder_(jobFolder, "B2_OCR");
  var b3Solved = ensureSubFolder_(jobFolder, "B3_QUESTIONS_SOLVED");
  var b4Docx = ensureSubFolder_(jobFolder, "B4_FINAL_DOCX");

  return {
    solverRoot: info.solverRoot,
    index: info.index,
    solverKey: solverKey,
    gradeCode: gCode,
    title: String(rawTitle || safeTitle).trim(),
    safeTitle: safeTitle,
    jobFolder: jobFolder,
    b1Input: b1Input,
    b2Ocr: b2Ocr,
    b3Solved: b3Solved,
    b4Docx: b4Docx,
    folderUrls: {
      job: jobFolder.getUrl(),
      b1: b1Input.getUrl(),
      b2: b2Ocr.getUrl(),
      b3: b3Solved.getUrl(),
      b4: b4Docx.getUrl()
    }
  };
}

function handleSolverListJobs_(payload) {
  var info = getSolverRootAndIndex_(payload.driveFolderUrl || "");
  var idx = info.index || {};
  var liveFolders = {};
  var it = info.solverRoot.getFolders();
  while (it.hasNext()) {
    var fl = it.next();
    if (!fl.isTrashed()) liveFolders[fl.getName()] = fl.getUrl();
  }
  var list = [];
  Object.keys(idx).forEach(function(k) {
    if (liveFolders[k]) {
      var rec = idx[k];
      rec.solverKey = k;
      rec.folderUrl = liveFolders[k];
      list.push(rec);
    }
  });
  Object.keys(liveFolders).forEach(function(k) {
    if (!idx[k]) {
      list.push({
        solverKey: k,
        gradeCode: (k.split("_")[0] || "L9"),
        title: k,
        exerciseType: "phonetics_stress",
        questionsCount: 0,
        solvedCount: 0,
        folderUrl: liveFolders[k],
        updatedAt: 0,
        updatedAtVN: ""
      });
    }
  });
  list.sort(function(a, b) { return Number(b.updatedAt || 0) - Number(a.updatedAt || 0); });
  return {
    status: "success",
    solverRootUrl: info.solverRoot.getUrl(),
    jobs: list
  };
}

function handleSolverSaveOcrBatch_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(18000);
  try {
    var f = getSolverJobFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.title, payload.solverKey || "");
    var batchIndex = Number(payload.batchIndex || 1);
    var totalBatches = Number(payload.totalBatches || 1);
    var batchLabel = String(payload.batchLabel || ("Me_" + batchIndex)).trim();
    var batchText = String(payload.text || "").trim();
    var nowVN = getVietnamTimeNowStr_();
    var prefix = "[" + f.solverKey + "]_";

    var txtFile = upsertTextFile_(f.b2Ocr, prefix + "01_OCR_BATCH_" + Utilities.formatString("%03d", batchIndex) + ".txt", batchText);

    var manName = prefix + "01_OCR_MANIFEST.json";
    var man = null;
    try { man = JSON.parse(readDriveTextByName_(f.b2Ocr, manName) || "null"); } catch (eM) {}
    if (!man) man = { version: "8.0", solverKey: f.solverKey, totalBatches: totalBatches, batches: {} };
    man.totalBatches = totalBatches;
    man.updatedAtVN = nowVN;
    man.batches[String(batchIndex)] = {
      batchIndex: batchIndex,
      batchLabel: batchLabel,
      pagesCount: Number(payload.pagesCount || 1),
      charsCount: batchText.length,
      fileId: txtFile.id,
      url: txtFile.url,
      savedAtVN: nowVN
    };
    upsertTextFile_(f.b2Ocr, manName, JSON.stringify(man, null, 2));

    var idx = f.index || {};
    var prev = idx[f.solverKey] || {};
    idx[f.solverKey] = {
      solverKey: f.solverKey,
      gradeCode: f.gradeCode,
      title: f.title,
      exerciseType: String(payload.exerciseType || prev.exerciseType || "phonetics_stress"),
      batchesDone: Object.keys(man.batches).length,
      totalBatches: totalBatches,
      questionsCount: Number(prev.questionsCount || 0),
      phoneticsCount: Number(prev.phoneticsCount || 0),
      stressCount: Number(prev.stressCount || 0),
      solvedCount: Number(prev.solvedCount || 0),
      phase: prev.phase || "OCR_RUNNING",
      folderUrl: f.jobFolder.getUrl(),
      folderUrls: f.folderUrls,
      updatedAt: Date.now(),
      updatedAtVN: nowVN
    };
    saveSolverIndex_(f.solverRoot, idx);

    appendSysLog_("SOLVER-OCR", f.solverKey, "💾 Chốt Mẻ " + batchIndex + "/" + totalBatches + " (" + batchText.length + "kt • " + nowVN + ")");
    return {
      status: "success",
      solverKey: f.solverKey,
      batchIndex: batchIndex,
      fileUrl: txtFile.url,
      folderUrl: f.jobFolder.getUrl(),
      folderUrls: f.folderUrls,
      savedAtVN: nowVN
    };
  } finally {
    lock.releaseLock();
  }
}

function handleSolverFinalizeOcrAndQuestions_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(18000);
  try {
    var f = getSolverJobFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.title, payload.solverKey || "");
    var prefix = "[" + f.solverKey + "]_";
    var fullOcrText = String(payload.fullOcrText || "").trim();
    var questions = Array.isArray(payload.questions) ? payload.questions : [];
    var nowVN = getVietnamTimeNowStr_();

    var fOcr = upsertTextFile_(f.b2Ocr, prefix + "01_FULL_OCR.txt", fullOcrText || "(Trống)");
    var qPayload = {
      version: "8.0",
      solverKey: f.solverKey,
      gradeCode: f.gradeCode,
      title: f.title,
      exerciseType: String(payload.exerciseType || "phonetics_stress"),
      savedAtVN: nowVN,
      questions: questions
    };
    var fQ = upsertTextFile_(f.b3Solved, prefix + "02_VERIFIED_QUESTIONS.json", JSON.stringify(qPayload, null, 2));

    var phonCnt = 0, stressCnt = 0, missingUCnt = 0;
    questions.forEach(function(q) {
      if (q.type === "stress") stressCnt++;
      else {
        phonCnt++;
        if (q.needsUnderlineReview) missingUCnt++;
      }
    });

    var idx = f.index || {};
    var prev = idx[f.solverKey] || {};
    idx[f.solverKey] = {
      solverKey: f.solverKey,
      gradeCode: f.gradeCode,
      title: f.title,
      exerciseType: String(payload.exerciseType || "phonetics_stress"),
      batchesDone: Number(payload.batchesDone || prev.batchesDone || 1),
      totalBatches: Number(payload.totalBatches || prev.totalBatches || 1),
      questionsCount: questions.length,
      phoneticsCount: phonCnt,
      stressCount: stressCnt,
      missingUnderlineCount: missingUCnt,
      solvedCount: Number(prev.solvedCount || 0),
      phase: questions.length > 0 ? "QUESTIONS_VERIFIED" : "OCR_DONE",
      folderUrl: f.jobFolder.getUrl(),
      folderUrls: f.folderUrls,
      ocrFileUrl: fOcr.url,
      questionsFileUrl: fQ.url,
      updatedAt: Date.now(),
      updatedAtVN: nowVN
    };
    saveSolverIndex_(f.solverRoot, idx);

    appendSysLog_("SOLVER-B2", f.solverKey, "🔒 Chốt " + questions.length + " câu hỏi (🔊" + phonCnt + " • 🎯" + stressCnt + (missingUCnt ? (" • ⚠️" + missingUCnt + " thiếu gạch chân") : " • 100% đủ <u>✓") + ")");
    return {
      status: "success",
      solverKey: f.solverKey,
      questionsCount: questions.length,
      phoneticsCount: phonCnt,
      stressCount: stressCnt,
      missingUnderlineCount: missingUCnt,
      folderUrl: f.jobFolder.getUrl(),
      folderUrls: f.folderUrls,
      ocrFileUrl: fOcr.url,
      questionsFileUrl: fQ.url,
      savedAtVN: nowVN
    };
  } finally {
    lock.releaseLock();
  }
}

function handleSolverLoadJob_(payload) {
  var solverKey = String(payload.solverKey || "").trim();
  if (!solverKey) return { status: "error", message: "Thiếu mã bài tập solverKey!" };
  var info = getSolverRootAndIndex_(payload.driveFolderUrl || "");
  var jobFolder = getSubFolderIfExists_(info.solverRoot, solverKey);
  if (!jobFolder) return { status: "error", message: "Không tìm thấy thư mục bài tập: " + solverKey };

  var b2Ocr = getSubFolderIfExists_(jobFolder, "B2_OCR");
  var b3Solved = getSubFolderIfExists_(jobFolder, "B3_QUESTIONS_SOLVED");
  var prefix = "[" + solverKey + "]_";

  var fullOcrText = b2Ocr ? readDriveTextByName_(b2Ocr, prefix + "01_FULL_OCR.txt") : "";
  var qJsonRaw = b3Solved ? readDriveTextByName_(b3Solved, prefix + "02_VERIFIED_QUESTIONS.json") : "";
  var solvedJsonRaw = b3Solved ? readDriveTextByName_(b3Solved, prefix + "03_SOLVED_DATA.json") : "";

  var qObj = null, solvedObj = null;
  if (qJsonRaw) { try { qObj = JSON.parse(qJsonRaw); } catch (eQ) {} }
  if (solvedJsonRaw) { try { solvedObj = JSON.parse(solvedJsonRaw); } catch (eS) {} }

  var meta = (info.index && info.index[solverKey]) || {
    solverKey: solverKey,
    gradeCode: (solverKey.split("_")[0] || "L9"),
    title: solverKey,
    exerciseType: "phonetics_stress",
    folderUrl: jobFolder.getUrl()
  };

  return {
    status: "success",
    meta: meta,
    fullOcrText: fullOcrText,
    questions: (qObj && Array.isArray(qObj.questions)) ? qObj.questions : [],
    solvedData: solvedObj
  };
}

function handleSolverDeleteJob_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var solverKey = String(payload.solverKey || "").trim();
    if (!solverKey) return { status: "error", message: "Thiếu mã bài tập cần xóa!" };
    var info = getSolverRootAndIndex_(payload.driveFolderUrl || "");
    if (payload.trashDriveFolder === true) {
      var jobFolder = getSubFolderIfExists_(info.solverRoot, solverKey);
      if (jobFolder) {
        try { jobFolder.setTrashed(true); } catch (eT) {}
      }
    }
    if (info.index && info.index[solverKey]) {
      delete info.index[solverKey];
      saveSolverIndex_(info.solverRoot, info.index);
    }
    appendSysLog_("SOLVER-DEL", solverKey, "🗑️ Đã xóa bài tập Giải Đề khỏi Drive GIAI_BAI_TAP.");
    return { status: "success", solverKey: solverKey };
  } finally {
    lock.releaseLock();
  }
}

function handleSolverSaveSolvedData_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var f = getSolverJobFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.title, payload.solverKey || "");
    var prefix = "[" + f.solverKey + "]_";
    var solvedData = payload.solvedData || {};
    var nowVN = getVietnamTimeNowStr_();
    solvedData.solverKey = f.solverKey;
    solvedData.gradeCode = f.gradeCode;
    solvedData.title = f.title;
    solvedData.savedAtVN = nowVN;
    solvedData.updatedAt = Date.now();

    var fSolved = upsertTextFile_(f.b3Solved, prefix + "03_SOLVED_DATA.json", JSON.stringify(solvedData, null, 2));

    var items = Array.isArray(solvedData.items) ? solvedData.items : [];
    var passCnt = items.filter(function(it) { return it && it.audit && it.audit.ok; }).length;
    var warnCnt = items.length - passCnt;
    var excCnt = Array.isArray(solvedData.masterExceptions) ? solvedData.masterExceptions.length : 0;
    var glsCnt = Array.isArray(solvedData.masterGlossary) ? solvedData.masterGlossary.length : 0;

    var idx = f.index || {};
    var prev = idx[f.solverKey] || {};
    idx[f.solverKey] = {
      solverKey: f.solverKey,
      gradeCode: f.gradeCode,
      title: f.title,
      exerciseType: String(payload.exerciseType || prev.exerciseType || "phonetics_stress"),
      batchesDone: Number(prev.batchesDone || 1),
      totalBatches: Number(prev.totalBatches || 1),
      questionsCount: Number(payload.questionsCount || prev.questionsCount || items.length),
      phoneticsCount: Number(prev.phoneticsCount || 0),
      stressCount: Number(prev.stressCount || 0),
      solvedCount: items.length,
      auditPassCount: passCnt,
      auditWarnCount: warnCnt,
      exceptionsCount: excCnt,
      glossaryCount: glsCnt,
      phase: items.length > 0 ? "SOLVED_READY_PREVIEW" : (prev.phase || "QUESTIONS_VERIFIED"),
      folderUrl: f.jobFolder.getUrl(),
      folderUrls: f.folderUrls,
      solvedFileUrl: fSolved.url,
      updatedAt: Date.now(),
      updatedAtVN: nowVN
    };
    saveSolverIndex_(f.solverRoot, idx);

    appendSysLog_("SOLVER-B3", f.solverKey, "💾 Lưu bản giải " + items.length + " câu (✅" + passCnt + " chuẩn 3+1 • 💡" + excCnt + " ngoại lệ • 📖" + glsCnt + " thuật ngữ)");
    return {
      status: "success",
      solverKey: f.solverKey,
      solvedCount: items.length,
      auditPassCount: passCnt,
      auditWarnCount: warnCnt,
      solvedFileUrl: fSolved.url,
      folderUrl: f.jobFolder.getUrl(),
      savedAtVN: nowVN
    };
  } finally {
    lock.releaseLock();
  }
}

function handleSolverUploadDocxBundle_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(22000);
  try {
    var f = getSolverJobFolders_(payload.driveFolderUrl || "", payload.gradeCode, payload.title, payload.solverKey || "");
    var prefix = "[" + f.solverKey + "]_";
    var docxMime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    var nowVN = getVietnamTimeNowStr_();

    var saveB64Docx = function(b64, fileName) {
      if (!b64) return null;
      var oldIt = f.b4Docx.getFilesByName(fileName);
      while (oldIt.hasNext()) { try { oldIt.next().setTrashed(true); } catch (eD) {} }
      var blob = Utilities.newBlob(Utilities.base64Decode(b64), docxMime, fileName);
      var saved = f.b4Docx.createFile(blob);
      return {
        id: saved.getId(),
        viewUrl: saved.getUrl(),
        downloadUrl: "https://drive.google.com/uc?export=download&id=" + saved.getId()
      };
    };

    var tchSaved = saveB64Docx(payload.teacherDocxBase64, prefix + "KEY_GIAO_VIEN_A4.docx");
    var stuSaved = saveB64Docx(payload.studentDocxBase64, prefix + "DE_SACH_HOC_SINH_A4.docx");
    var txtSaved = null;
    if (payload.plainTextContent && String(payload.plainTextContent).trim().length > 20) {
      txtSaved = upsertTextFile_(f.b4Docx, prefix + "PLAIN_TEXT_SUPER_PROMPT.txt", String(payload.plainTextContent));
    }

    var idx = f.index || {};
    var prev = idx[f.solverKey] || {};
    idx[f.solverKey] = {
      solverKey: f.solverKey,
      gradeCode: f.gradeCode,
      title: f.title,
      exerciseType: String(payload.exerciseType || prev.exerciseType || "phonetics_stress"),
      batchesDone: Number(prev.batchesDone || 1),
      totalBatches: Number(prev.totalBatches || 1),
      questionsCount: Number(prev.questionsCount || payload.solvedCount || 0),
      solvedCount: Number(payload.solvedCount || prev.solvedCount || 0),
      phase: "DOCX_EXPORTED",
      folderUrl: f.jobFolder.getUrl(),
      folderUrls: f.folderUrls,
      teacherDocxUrl: tchSaved ? tchSaved.downloadUrl : (prev.teacherDocxUrl || ""),
      studentDocxUrl: stuSaved ? stuSaved.downloadUrl : (prev.studentDocxUrl || ""),
      plainTextUrl: txtSaved ? ("https://drive.google.com/uc?export=download&id=" + txtSaved.id) : (prev.plainTextUrl || ""),
      b4FolderUrl: f.b4Docx.getUrl(),
      updatedAt: Date.now(),
      updatedAtVN: nowVN
    };
    saveSolverIndex_(f.solverRoot, idx);

    appendSysLog_("SOLVER-B4", f.solverKey, "📄 Đồng bộ .DOCX lên Drive GIAI_BAI_TAP/B4_FINAL_DOCX (" + nowVN + ")");
    return {
      status: "success",
      solverKey: f.solverKey,
      teacherDocxUrl: tchSaved ? tchSaved.downloadUrl : "",
      studentDocxUrl: stuSaved ? stuSaved.downloadUrl : "",
      plainTextUrl: txtSaved ? ("https://drive.google.com/uc?export=download&id=" + txtSaved.id) : "",
      b4FolderUrl: f.b4Docx.getUrl(),
      savedAtVN: nowVN
    };
  } finally {
    lock.releaseLock();
  }
}


// =========================================================================================
// V8.5.1 — KÉT BẢO VỆ CẤU HÌNH & API KEY TRÊN DRIVE `00_SYSTEM` (CHỐNG MẤT KEY 100%)
// =========================================================================================
function handleSaveConfigVault_(payload) {
  var sys = ensureSystemInfrastructure_(payload.driveFolderUrl || "");
  var sysFolder = ensureSubFolder_(sys.root, "00_SYSTEM");
  var vaultObj = payload.vault || {};
  vaultObj.savedAtVN = getVietnamTimeNowStr_();
  vaultObj.version = ELT_V2.VERSION;
  var raw = JSON.stringify(vaultObj, null, 2);
  var saved = upsertTextFile_(sysFolder, "ELT_CONFIG_VAULT_BACKUP.json", raw);
  appendSysLog_("VAULT", "SYSTEM", "🔐 Đã sao lưu Két Cấu Hình & " + Number(vaultObj.keysCount || 0) + " API Key lên Drive 00_SYSTEM!");
  return {
    status: "success",
    fileId: saved.id,
    fileUrl: saved.url,
    savedAtVN: vaultObj.savedAtVN,
    keysCount: Number(vaultObj.keysCount || 0)
  };
}

function handleLoadConfigVault_(payload) {
  var sys = ensureSystemInfrastructure_(payload.driveFolderUrl || "");
  var sysFolder = ensureSubFolder_(sys.root, "00_SYSTEM");
  var raw = readDriveTextByName_(sysFolder, "ELT_CONFIG_VAULT_BACKUP.json");
  if (!raw || raw.trim().length < 10) {
    return { status: "error", message: "Chưa có bản sao lưu Két Cấu Hình trong Drive 00_SYSTEM — hãy bấm '☁️ Lưu Két Lên Drive' trước!" };
  }
  var parsed = JSON.parse(raw);
  return { status: "success", vault: parsed };
}


// =========================================================================================
// V10.5.0 FULL 100% CLOUD SYNC — ĐỒNG BỘ KHAY 6 ẢNH MANGA BƯỚC 6 GIỮA PC & ĐIỆN THOẠI
// =========================================================================================
function handleSaveStage6ImageToDrive_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  if (!jobKey) return { status: "error", message: "Thiếu jobKey để đồng bộ ảnh Bước 6!" };
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_(payload.driveFolderUrl || "", job.gradeCode, job.unitName);
  var prefix = "[" + jobKey + "]_S6_IMG_";
  var nowMs = Date.now();

  if (payload.clearAll) {
    var itAll = f.out2A.getFiles();
    while (itAll.hasNext()) {
      var flA = itAll.next();
      if (flA.getName().indexOf(prefix) === 0) {
        try { flA.setTrashed(true); } catch (eT) {}
      }
    }
    var lockC = LockService.getScriptLock();
    lockC.waitLock(12000);
    try {
      var idxC = getJobsIndex_(true);
      if (idxC[jobKey]) {
        idxC[jobKey].stage6ImageMeta = {};
        idxC[jobKey].updatedAt = nowMs;
        saveJobsIndex_(idxC);
      }
    } finally { lockC.releaseLock(); }
    return { status: "success", jobKey: jobKey, clearedAll: true, savedAtVN: getVietnamTimeNowStr_() };
  }

  var slotKey = String(payload.slotKey || "").replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase();
  if (!slotKey) return { status: "error", message: "Thiếu slotKey ảnh!" };

  var itOld = f.out2A.getFiles();
  while (itOld.hasNext()) {
    var flO = itOld.next();
    if (flO.getName().indexOf(prefix + slotKey + ".") === 0) {
      try { flO.setTrashed(true); } catch (eTo) {}
    }
  }

  if (payload.deleteSlot) {
    var lockD = LockService.getScriptLock();
    lockD.waitLock(12000);
    try {
      var idxD = getJobsIndex_(true);
      if (idxD[jobKey]) {
        if (!idxD[jobKey].stage6ImageMeta) idxD[jobKey].stage6ImageMeta = {};
        delete idxD[jobKey].stage6ImageMeta[slotKey];
        idxD[jobKey].updatedAt = nowMs;
        saveJobsIndex_(idxD);
      }
    } finally { lockD.releaseLock(); }
    return { status: "success", jobKey: jobKey, slotKey: slotKey, deleted: true, savedAtVN: getVietnamTimeNowStr_() };
  }

  var dataUrl = String(payload.dataUrl || "").trim();
  var mData = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/);
  if (!mData) return { status: "error", message: "Dữ liệu ảnh base64 không hợp lệ!" };
  var mime = mData[1];
  var ext = /png/i.test(mime) ? "png" : (/webp/i.test(mime) ? "webp" : "jpg");
  var fileName = prefix + slotKey + "." + ext;
  var blob = Utilities.newBlob(Utilities.base64Decode(mData[2]), mime, fileName);
  var created = f.out2A.createFile(blob);

  var metaRec = {
    fileId: created.getId(),
    name: String(payload.name || (slotKey + "." + ext)).slice(0, 80),
    mimeType: mime,
    addedAt: Number(payload.addedAt || nowMs)
  };
  var lockS = LockService.getScriptLock();
  lockS.waitLock(12000);
  try {
    var idxS = getJobsIndex_(true);
    if (idxS[jobKey]) {
      if (!idxS[jobKey].stage6ImageMeta) idxS[jobKey].stage6ImageMeta = {};
      idxS[jobKey].stage6ImageMeta[slotKey] = metaRec;
      idxS[jobKey].updatedAt = nowMs;
      saveJobsIndex_(idxS);
    }
  } finally { lockS.releaseLock(); }

  return { status: "success", jobKey: jobKey, slotKey: slotKey, fileId: created.getId(), savedAtVN: getVietnamTimeNowStr_() };
}

function handleLoadStage6ImagesFromDrive_(payload) {
  var jobKey = String(payload.jobKey || "").trim();
  if (!jobKey) return { status: "error", message: "Thiếu jobKey!" };
  var idx = getJobsIndex_(false);
  var job = idx[jobKey];
  if (!job) return { status: "error", message: "Không tìm thấy Job: " + jobKey };

  var f = getUnitFolders_(payload.driveFolderUrl || "", job.gradeCode, job.unitName, false);
  if (!f.out2A) return { status: "success", jobKey: jobKey, images: {} };
  var prefix = "[" + jobKey + "]_S6_IMG_";
  var metaMap = (job.stage6ImageMeta && typeof job.stage6ImageMeta === "object") ? job.stage6ImageMeta : {};
  var images = {};

  var it = f.out2A.getFiles();
  while (it.hasNext()) {
    var fl = it.next();
    if (fl.isTrashed && fl.isTrashed()) continue;
    var nm = fl.getName();
    if (nm.indexOf(prefix) !== 0) continue;
    var slotKey = nm.slice(prefix.length).replace(/\.[^.]+$/, "").toLowerCase();
    if (!slotKey) continue;
    try {
      var blob = fl.getBlob();
      var mime = blob.getContentType() || (metaMap[slotKey] && metaMap[slotKey].mimeType) || "image/jpeg";
      var b64 = Utilities.base64Encode(blob.getBytes());
      images[slotKey] = {
        dataUrl: "data:" + mime + ";base64," + b64,
        name: (metaMap[slotKey] && metaMap[slotKey].name) || nm,
        addedAt: (metaMap[slotKey] && metaMap[slotKey].addedAt) || fl.getLastUpdated().getTime()
      };
    } catch (eImg) {}
  }
  return { status: "success", jobKey: jobKey, images: images, count: Object.keys(images).length };
}

