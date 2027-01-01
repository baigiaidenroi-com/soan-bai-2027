# BẢN ĐỒ MÃ NGUỒN (CODE MAP) — ELT STUDIO 2027 V10.12.0

*Cập nhật: 26/12/2026 • Kiến trúc: Single-File SPA (`index.html`) + Google Apps Script Backend (`Code.gs`) + Vercel Static Deploy*

## 1. Cấu trúc tệp dự án
| Tệp | Vai trò | Ghi chú triển khai |
|---|---|---|
| `index.html` | Giao diện 3 chế độ (Soạn Mới / Ôn Tập / Giải Đề), OCR 3 Tầng, Rule Engine 5 Cổng, Sync Engine, Xuất `.DOCX` OOXML | Đẩy GitHub → Vercel tự deploy |
| `Code.gs` | Backend Web App (`doGet` / `doPost`), Drive/Sheets, AI Router dự phòng, Auth PIN SHA-256 | Dán `Code_gs_V10_9_12_FULL.js` vào Apps Script → Chọn **Phiên bản mới** |
| `version.json` | Bản tin phiên bản & Auto-Updater (`no-store`) | Khớp `ELT_APP_VERSION = '10.10.8'` |
| `manifest.json` | Cấu hình PWA cho PC / iOS / Android | `short_name: ELT Studio V10.8` |
| `vercel.json` | Header chống cache cho `/`, `/index.html`, `/version.json`, `/manifest.json` | Giữ nguyên |
| `1_CLICK_DAY_LEN_GITHUB.bat` | Đẩy code lên GitHub 1-Click không cần cài Git | Nhãn `V10.12.0` |
| `BUG_LEDGER.md` / `CODE_MAP.md` / `PROGRESS_LOG.md` / `ACCEPTANCE_REPORT.md` | Bộ 4 hồ sơ quản trị chống lặp lỗi | Bắt buộc cập nhật theo từng phiên bản |

## 2. Các Trung Tâm Xử Lý Duy Nhất (Single Source of Truth)
1. **Kho Luật 5 Cổng (`ELT_RULE_ENGINE` trong `index.html` ↔ `ELT_SERVER_RULEBOOK_` trong `Code.gs`):**
   - `SPEC` đồng bộ 1:1 (`wf: 25`, `voc: 50 [17,17,16]`, `themeMust: [12,12,11]`, `prep: 20`, `allowOutsideOcr: false`, `exampleWords: [8,12]`, `confuseWords: [8,13]`).
   - Cổng 1 (`normalizeOcrLineForHarvest` ↔ `normalizeServerOcrLine_`), Cổng 2 (`validateCandidate`), Cổng 3 (`sanitizeStructuredItem`), Cổng 4 (`auditRenderedCard`), Cổng 5 (`commitCurationMutation`).
2. **Động cơ Đồng Bộ PC ↔ Mobile & Nháp Cục Bộ (`index.html`):**
   - `silentCloudSyncCurationV105(jobKeyOpt, reasonLabel, explicitSnap)` — hàng đợi gộp 1 khe `b4CloudSyncPendingReqV105`, 0 báo xanh giả.
   - `scheduleAutoSaveCurationDraftV7()` + `restoreLocalCurationDraftIfNewerV108()` — ghi & khôi phục `DRAFT_B4::` trong `OcrImageVault`.
   - `syncSingleStage6ImageToDriveV105()` + `pullStage6ImagesFromDriveV105()` — đồng bộ 2 chiều ảnh Bước 6 có cờ `pendingCloudUpload` chống hồi sinh ảnh đã xóa.
   - `selectGrade()` — hủy timer & flush snapshot của Khối cũ trước khi chuyển Khối.
3. **Động cơ AI Router Model-First (`index.html` & `Code.gs`):**
   - `browserDirectTextAiCallV7`, `browserDirectStage5AiCallV77`, `runVisionMicroBatchesV3` (FE) & `callGeminiWithRotation_` + `buildServerAiOpts_` (BE): xoay đủ 100% dàn Key trên đúng Model chọn, 404 theo `(endpoint, model)`, 503 cooldown theo `(key, model)`, bảo toàn `preferredModel` 100%.
4. **Cổng Bảo Mật, Checkpoint & Bộ Nhớ Máy Yếu:**
   - `verifySensitiveActionAuth_` (`Code.gs`, tách `ELT_APP_RESETTABLE_FOLDERS_` bảo vệ `00_SYSTEM`) + `callSensitiveBackendWithPinV108` (`index.html`).
   - `handleInitJobAndAux_` → `handleSaveOcrBatchCheckpoint_` → `auditOcrManifestOnDrive_` nối mạch `runId`.
   - `OcrImageVault` (trần 250 trang / 30 ngày) & `ELT_IMG_IDB_NAME_V78` (`elt_v78_images_db`, trần 15 Unit + `clearAllJobImagesIdbV78()`).
   - `safeHttpsUrlV108()` + `escCurHtml()` cho mọi sink `innerHTML`.

## 3. Chốt Đồng Bộ Rule Engine ↔ Scorecard (V10.12.0)
- `morphFamilyKeyV7` ↔ `collectWfFamilyTokensV75` ↔ `ELT_RULE_ENGINE.validateCandidate` ↔ `evaluateCurationQuality`: dùng chung 1 thước đo họ từ ngắn (`safe↔safety`), 1 quy tắc Max-1 Content Root + chống bao hàm cụm con↔dài, 1 quy tắc miễn lọc dễ A1/A2 cho từ MUST gốc SGK, và 1 quy tắc chặn `V + a/an/the + bare Adj` (`make a meaningful`).
- `1_CLICK_DAY_LEN_GITHUB.bat`: bắt buộc giữ chuẩn xuống dòng Windows CRLF (`\r\n`) và phần đầu `cmd.exe` thuần ASCII 100%.
- `ELT_RULE_ENGINE.buildVocabBoxState` & `pruneSubsumedVocabBlocks` (V10.12.0): Trung tâm trạng thái Vocab dùng chung cho `fillMissingMustDirectV83`, `moveMissingMustToTargetBoxV86`, `upgradeSingleWordsInVocabV83`, `rescueMissingMustIntoBlueprintV90`.
- `enforceExactMustStarsSingleBoxV74` ↔ `evaluateCurationQuality`: Khớp 1:1 phạm vi đối chiếu WF MUST (CHỈ Head + `Phát sinh:`).
- `ELT_RULE_ENGINE.findEmergencyMustColloc` + `collidingStems` (V10.12.0): Trả đích danh từ phụ đụng gốc & đảm bảo 100% từ MUST có cụm 2–3 từ hợp lệ khi chuyển hoặc cứu MUST.
- `auditAndCleanBlueprintV85` Global Priority (V10.12.0): Xếp ưu tiên toàn cục `MUST đa từ > MUST đơn > Bổ sung` trên cả 3 Theme trước khi chia về từng Theme.
- `curationHistoryByJobV1086` + `getCurationHistoryBucketV99` (V10.12.0): Lịch sử Undo/Redo độc lập tuyệt đối cho từng Khối & từng Bài.
- `rebuildPrepAsciiTree2GroupsV1086` + `injectAndCleanPrepTrapBranchesV92` (V10.12.0): Dựng đúng 2 nhánh `[PREPOSITIONS]` & `[PHRASAL VERBS]` xếp A–Z + gắn FULL `⚡ BẪY:` lên cả WF/Prep/Vocab + 9.5pt/11pt.
- `s5VerifyAndRepairPart6PromptV1086` (V10.12.0): Hậu kiểm tự vá 100% phái sinh WF & cụm Prep đủ giới từ trong Image Prompts.
- `splitMdTableRowSafeV1087` (V10.12.0): Tách cột bảng Markdown an toàn không cắt nhầm dấu `|` bên trong `[⚠️ DỄ NHẦM: ...]`.
- `detectIncompleteManualEntriesV1087` + chế độ `augment` trong `runSingleBoxAiRescanV92` (V10.12.0): Chỉ bổ sung & chuẩn hóa từ mới nhập tay trên cả WF/Vocab/Prep, giữ nguyên 100% bài đã sửa.
- `reocrAndUpdateSingleAuxSlotV1087` + `lockApprovedListsTo1B` FULL sync (V10.12.0): Nạp lại & OCR riêng từng ô phụ B1 (DOCX/PDF scan/Ảnh) → cập nhật riêng WF B3/B4 → ép đồng bộ FULL `execCtx` sang B5–6.
- `S5_A4_LOCK_V77` & `STAGE5_A4_IMAGE_MASTER_LOCK_` High-Contrast Clean-Line B&W Manga (V10.12.0): Nền trắng thông thoáng 75–80%, nhân vật nét đậm tương phản B&W, 0% crosshatching tối & 0% khung tag góc Comic.
- `extractAllWfKeywordsFromSourceV1088` + `renderWfSourceCoverageMapV1088` + `quickAddMissingWfSourceWordsV1088` (V10.12.0): Bóc 100% từ khóa file Word Form Ô 4 (bảng + ngoặc đơn + ảnh OCR) và hiển thị thanh đối chiếu Xanh/Đỏ giống Bản đồ MUST trên cả B3 & B4.
- `s5FixComicBeGrammarV1088` (V10.12.0): Hậu kiểm tự chia động từ `BE` trong bóng thoại Comic (`I BE` → `I AM`, `WEAPONS BE` → `WEAPONS ARE`).
- `cleanSingleBoxStarsAndDupsV1089` (V10.12.0): Dọn dấu `*` nhầm & trùng DONE chỉ riêng 1 khung WF/Vocab/Prep không đụng 2 khung còn lại.
- `syncUnitDriveCheckBtnsV1089` (V10.12.0): Đồng bộ nút `📂 Check Drive` xuyên suốt B1→B6 từ `driveUrls` Backend.
- `s5EnsureFullPart123FromLockedV1090` + `s5CompileFullAsciiTreesFromP123V1090` (V10.12.0): Bảo đảm 100% Zero-Truncation cho P1/P2/P3/P4/P5/P6 & tự dựng đủ cây khi xuất `.DOCX`.
- `enforcePhoneticsCasingLockV1090` + `buildPhoneticsCasingMapV1090` (V10.12.0): IN HOA đúng âm phân biệt & IN ĐẬM đáp án trên `PHÁT ÂM SELF-CHECK`.
- `ensurePart7TeacherGreetingV1090` + nested-bracket 50Q inverter (V10.12.0): Khóa lời chào `thầy Tiến` & đảo ngược 180° 100% công thức `[...]`.
- `formatPhoneticsMindmapLineV1091` (V10.12.0): Tẩy thuật ngữ `Diphthong`, VIẾT HOA ĐẬM công thức & tô IN HOA + ĐẬM + GẠCH DƯỚI đúng chữ cái trong ví dụ Phonetics.
- Part 7B Adversarial Self-Audit Pass (V10.12.0): Tự quét & viết lại mọi câu 50Q phi logic (`WHO↔WHICH`) hoặc công thức in ngược bị cụt.
- `commitBackgroundCurationUpdateV1092` + `checkCrossGradeVocabContaminationV1092` (V10.12.0): Chốt cách ly tuyệt đối 100% giữa các Khối khi AI Bước 4 chạy ngầm & cảnh báo 1-click khôi phục Bản gốc B3 nếu phát hiện trùng chéo Vocab.
- `gradeSwitchEpochV1092` + `lastColorPaneSigV1092` + `s5ImgPulledAtV1092` + `#activeGradeIdentityBarV1092` (V10.12.0): Chuyển Khối tức thời ~16ms không giựt & dải nhận diện sáng trưng nổi bật Khối đang mở.
- `S5_A4_LOCK_V77` + `s5BuildPart6SubPromptV77` + `s5BuildPart8ImgPromptV77` + `s5BuildPart10ComicPromptV77` (FE) & `STAGE5_A4_IMAGE_MASTER_LOCK_` + `buildPart6SubPrompt_` + `buildPart8StepBImagePromptSub_` + `buildPart10ComicSubPrompt_` (BE) (V10.12.0): Đồng bộ 1:1 chuẩn 30/70 B&W + 0.5pt nền + đa phong cách nhân vật + Mr. Tiến chubby phúc hậu cấm rẽ 2 mái + bố cục 4 ảnh mẫu + Story 36 VOCAB-only (3/khung).
- `isGarbageIpaOrVnFragmentV1094` + hardened `extractAllWfKeywordsFromSourceV1088` (V10.12.0): Tẩy sạch IPA `/.../` và chặn tuyệt đối mảnh rác `BJU, CHUY, DEZ, EKSPL, HEZ, NHI, NSI, POZ, QUAN, QUY, TENH, STR`.
- `ELT_MASTER_RULES_V99.visualStory` (V10.12.0): Trụ cột luật cố định trong Kho Luật App & `Code.gs` về 30/70 B&W + 0.5pt nền + Mr. Tiến trung niên 1x hòa bối cảnh + Story 3 bóng thoại VOCAB đối đáp logic.
- Dedicated Story Comic Style & 12-Panel Camera/Gaze Matrix (`s5BuildPart10ComicPromptV77` FE + `buildPart10ComicSubPrompt_` BE, V10.12.0): Khóa độc lập 1:1 `L9_UNIT_6_STORY_6.png`, 12 góc máy/hướng nhìn khác nhau & Mr. Tiến trẻ trung ~28–32 tuổi (0 nếp nhăn).
- `RETIRED_404_MODELS_V1096` + hardened `pickStage5DirectModelsV77` + `eltProgForceDismissV1096` (V10.12.0): Diệt sạch 404 models, đảm bảo `gemini-3.1-flash-lite` luôn chạy trực tiếp trên trình duyệt, chặn luồng zombie P6 và cung cấp nút `✕` dọn thanh tiến độ tức thì.
- Zero-Amnesia Engine (`getMasterRulePromptBlockV99` FE + `getServerRulePromptBlock_` BE, V10.12.0): Luôn bơm Trụ cột 7 `visualStory` vào 100% gọi AI Bước 5–6; FNV-1a color-pane hash; 100% bold-safe 180° formula flip; chronological Story-to-Comic 36-VOCAB extractor.
- DOCX Fidelity Engine (`renderConfGroupBoxV1098`, upgraded `enforcePhoneticsCasingLockV1090`, `boldUppercasePhonPatternV1098`, full-map `flipUpsideDownFormulaV720`, synced `buildPart7B50QSub_`, V10.12.0): Khớp 1:1 3 ảnh mẫu DOCX (Story Confusing Box, P8/P9 Phonetics, 50Q 180° Formula Flip) đồng bộ FE↔BE; giữ nguyên 100% Story Comic prompt V10.9.7.
- Surgical Polish (`splitGrammarTheoryAnd50QV78`, diacritic-folding `flipUpsideDownFormulaV720`, Full & Single-Part P7 DOCX `isStudent` parity, Both-KW `Nhớ vầy cho dễ nè:` FE↔BE lock, V10.12.0).
- 4-Layer Zero-Duplicate `S:/A:` Guard (`injectSynAntFromP123IntoTreeV791`, `rebuildPrepAsciiTree2GroupsV1086`, `injectAndCleanPrepTrapBranchesV92`, `renderHybridTreeLinesXmlV78`, V10.12.0): Chặn tuyệt đối trùng lặp nhánh `S: ... | A: ...` ngay cả khi có `⚡ BẪY:` nằm chắn phía trên.
- `VALID_3LETTER_EN_WF_V10911` + hardened `isGarbageIpaOrVnFragmentV1094` + numbered-bracket `extractAllWfKeywordsFromSourceV1088` + self-healing `mergeJsonDetailsIntoItemsV86` (V10.12.0): Diệt 100% rác `LUS/RSSQU/RZZJII` và bắt đủ 100% ngoặc đánh số `(1.GOOD)` → `(10.LITTLE)`.
- `syncFreshImgPromptMetaForPartV10912` + 1:1 Plot-Agnostic Story-Faithful Comic Matrix (`s5BuildPart10ComicPromptV77` FE + `buildPart10ComicSubPrompt_` BE, V10.12.0): Đồng bộ tuyệt đối Truyện 10A ↔ Prompt Ảnh 10C & không bao giờ hiển thị prompt cũ trong hộp.


## 4. Cập nhật V10.12.0 (28/12/2026) — Lõi V9.1 Super Meta-Prompt & Xưởng Lọc 1-Bit
- `v91/v91_meta_prompt_engine.js`: Lõi lắp ráp cơ học 4 khuôn V9.1 (WF/PREP/VOCAB/STORY) chạy 0.05s, 0 tốn API, Auto-Grid động.
- `v91/v91_image_processor.js`: Bộ lọc 1-Bit Photocopy (White-Point Clipping) & Auto-Trim 0.5% (tối thiểu 6px) gắn trực tiếp vào `readImgFileToSlotV78`.
- `gas/Mã.js` (đồng bộ 1:1 với `Code_gs_V10_10_0_FULL.js`): Bổ sung `compileV91SuperMetaPromptGas_` và chuẩn hóa tên tệp duy nhất `Mã.js` trong `gas_backend/` chống trùng `doGet`/`doPost` khi đẩy Clasp.

- V10.12.0 (29/12/2026): Nâng cấp `v91_meta_prompt_engine.js` lên V9.2 (`extractKeywordsInStoryOrder`, `describeAlignedZoneGrid`, `detectMrTienCell` lọc từ tích cực, `s5ExtractThemedVocabGroupsV1011`), tăng lực tẩy xám `whiteClip: 185` trong `v91_image_processor.js`, và vá Stale-While-Revalidate chống nháy trắng Bước 4.
- V10.12.0 (29/12/2026): Nâng cấp `v91_meta_prompt_engine.js` lên V9.3 MAX-SCALE (chữ + hình to nhất hết cỡ trên cả 4 khuôn, xóa sạch token kích mắt mở P10/P11, biển ngang ngực P4/P10/P11), tinh chỉnh `v91_image_processor.js` V4.2 (`whiteClip=180/blackClip=96`) và thêm `toggleCompareSlotImageV1012` trên khay 6 ảnh.
- V10.12.0 (29/12/2026): Nâng cấp `v91_meta_prompt_engine.js` lên V9.4 (Hệ thống Bẫy Kép Prep `■ Khung chữ nhật đen` + `◯ Khoanh tròn viền đen` + chú thích thanh giữa + bộ trích `extractTrapPrepForPhrase`; khóa chính tả `B-A-I-G-I-A-I-D-E-N-R-O-I.C-O-M`; khóa hình học mực thuần túy `^ ^` không dùng từ `eyes`; Story-Era Adapter + 12 SFX không trùng; Vocab ô rộng 2 cột in 1 dòng lớn; WF viên thuốc 26%/22%). Bổ sung nút bật/tắt & xem trước danh sách bẫy Prep (`onV94PrepDualBadgeToggleV1013`) ngay trên hộp Prompt Prep.
- V10.12.0 (29/12/2026): Nâng cấp `v91_meta_prompt_engine.js` lên V9.5 (diệt 100% lỗi cắt đôi đáy khung Story, khóa KW Story to gấp rưỡi 1.5x–1.6x & in đậm gấp 3 lần); nhúng nguyên bản 100% lõi V9.5 vào `gas/Mã.js` (`ELT_V95_ENGINE_GAS_`) và lưu cứng trọn bộ luật V9.5 vào cả `ELT_MASTER_RULES_V99` (FE) lẫn `ELT_SERVER_RULEBOOK_` (BE); thêm `getMergedStage5CtxV1014` chống thiếu dữ liệu Bước 4 khi cold-load.
- V10.12.0 (29/12/2026): Đóng băng 100% khuôn Vocab & Prep; nâng cấp lõi `v91_meta_prompt_engine.js` lên V9.6 (nhúng nguyên bản 1:1 vào `gas/Mã.js`) với hộp đen WF siêu mỏng 11–13% + từ phát sinh 1.3x–2.0x xếp khít, Story cô lập tiền cảnh 30/70 trên 75–80% nền trắng tinh + micro-SFX bên hông + KW to 1.8x–2.0x dày 4x + cấm lặp KW; thêm khiên tự kiểm định 8 luật `auditCompiledPrompt` trên cả FE/BE và chế độ tẩy xám mạnh `story_pure_white` trong `v91_image_processor.js` V4.3.
- V10.12.0 (29/12/2026): Đóng băng nguyên bản 100% 3 khuôn Vocab, Word Form, Prep (0 byte đổi); nâng cấp Story trong `v91_meta_prompt_engine.js` lên V9.7 (nhúng 1:1 vào `gas/Mã.js`): khóa tỷ lệ Shonen/Seinen trưởng thành 7.5–8 đầu + 12 góc máy cận cảnh ngực/vai/mặt (cấm đứng toàn thân lộ chân & chibi), khóa tối đa 3 bóng/khung (cấm 4 góc), khóa đích danh từ khóa từng khung diệt từ bịa P12, bổ sung speedlines 30/70 trên nền trắng tinh.
- V10.12.0 (29/12/2026): Nâng cấp `v91_meta_prompt_engine.js` lên V9.8 (nhúng 1:1 vào `gas/Mã.js`): Vocab 100% ô bằng kích thước nhau (ô lẻ dùng thẻ Mascot Thầy Tiến) + truyền `meaningMap` + bộ luật diễn tả full nghĩa từ trừu tượng; Story mực đen thô không tô xám 1-bit + P8 trắng tinh + khóa riêng 3 KW P12 + auto `story_pure_white` (`whiteClip=152`) khi thả ảnh Story; xóa sạch chuỗi mồi sai `BAIGIAIDENROI.COM`; khóa `[SINGLE-BOX ONLY]` chống bịa vòng tròn bẫy Prep.
- V10.12.0 (29/12/2026): Tinh gọn ~25% lõi `v91_meta_prompt_engine.js` lên V9.9 LEAN & PERFECT (nhúng 1:1 vào `gas/Mã.js`): khôi phục chữ Prep to gấp đôi (băng 85–92% ngang, Dòng 1 & Khung đen 22–25% cao, bỏ icon thừa & dấu `/`, tách GROUP A/B chống bịa vòng tròn, chỉ lấy bẫy thật Bước 4/P2), đổi ô Mascot Vocab sang ruy-băng đen đỉnh `★ MR. TIEN'S TIP`, khóa bóng thoại Story 2 dòng + khớp từ Truyện 10A chống lặp P12, sửa HESITATE/IMPRESS & đệm 2.5mm Word Form.

## 3. Module Chức Năng 3 (V10.12.0)
- `solver/solver_parser_v11.js`
- `solver/solver_engine_v11.js`
- `solver/solver_ui_v11.js`
- `solver/solver_export_v11.js`
