# BIÊN BẢN NGHIỆM THU 3 CỘT — ELT STUDIO 2027 V10.8.4 MASTER ZERO-CONFLICT

*Ngày xuất: 26/12/2026 • Nâng cấp từ `V10.8.3` → `V10.8.4` (đủ 4 Chốt Khóa Vĩnh Viễn)*

## 1. Python Regression Diff (`V10.8.3` → `V10.8.4`)
- **`index.html`:** `29364` → `29439` dòng (`+75`) | `0` hàm mất | `onclick`: `384/384` (`0` mất nút)
- **`Code.gs`:** `7847` → `7847` dòng (`+0`) | `0` hàm mất
- **Kiểm định 4 Chốt Khóa Vĩnh Viễn:** `0` lỗi cú pháp/ngoặc/regex | `0` ID trùng | `0` Dead ID | `0` lộ key | `0` báo xanh giả | `100%` caller `validateCandidate('voc', ...)` đều truyền đủ `seenKeys + wfFamKeys + usedVocRoots` | `100%` Unit Test tái hiện ca hỏng & ca hợp lệ ĐẠT | `1_CLICK_DAY_LEN_GITHUB.bat` chuẩn Windows CRLF (`100%` `\r\n`).

## 2. Bảng 3 Cột Trung Thực

| Đã vá tận gốc (`V10.8.3` + `V10.8.4`) | Đã kiểm chứng tự động bằng Python | Checklist 5 phút tự bấm trên máy thật |
|---|---|---|
| `L0-06`–`L0-10` (số ít/nhiều `lanes/planes/handlebars`, cấm cướp gốc MUST đa từ `zebra crossing`, timeout 90s + toast hạ cấp cho `hydrogen`/`pro`, `Chạy Lại AI` Vocab đủ 50/50 + Rescue 100% MUST, bảo vệ `Dễ nhầm:` Prep) + **`L0-11`** (`enforceExactMustStarsSingleBoxV74` chỉ khớp Head + `Phát sinh:` → hết gắn nhầm `*` cho `DANGER*/FASTEN*/PROHIBIT*`), **`L0-12`** (`lightStemWord` sửa đuôi `-es` cho `planes`/`vehicles`), **`L0-13`** (SSOT `buildVocabBoxState` + `pruneSubsumedVocabBlocks` cho 100% caller → `obey TRAFFIC rule*` tự thay thế `TRAFFIC rule*`), **`L0-14`** (chặn `quiz/quizzes` + đồng bộ 100% Rulebook FE↔BE). | Regression Diff `0` lỗi cú pháp/ngoặc/regex/ID trùng/Dead ID/lộ key/báo xanh giả; kiểm tra tự động `100%` caller `validateCandidate('voc')`; Unit tests `DANGER` vs `SAFE*`, `planes`/`vehicles` stem, `obey TRAFFIC rule*` thay `TRAFFIC rule*` giữ `TRAFFIC jam*`, `lanes↔lane`, `handlebars` ĐẠT; kiểm tra byte-level Windows CRLF + ASCII header cho `.bat` ĐẠT. | 1. Dán `Code_gs_V10_8_4_FULL.js` (chọn **Phiên bản mới**) + giải nén đè `.zip` & nhấp đúp `1_CLICK_DAY_LEN_GITHUB.bat`.<br>2. `Ctrl + Shift + R` xác nhận huy hiệu **`V10.8.4`** và Test GAS xanh **`Code.gs V10.8.4 • OCR OK✓`**.<br>3. Mở `L7_UNIT_7` → bấm **⚡ CHẠY MASTER FIX B4**: xác nhận `0` gắn nhầm `*` (`DANGER`/`FASTEN`/`PROHIBIT` sạch `*`), `0` trùng `TRAFFIC rule*` / `obey TRAFFIC rule*`, `0` kẹt `lane`/`handlebars`/`zebra crossing`.<br>4. Thử bấm `Chạy Lại AI` khung Vocab chọn `hydrogen` (hoặc `Auto`) → xác nhận ra đủ 50/50 + 100% MUST (nếu `hydrogen` hết quota trên Key Hub, hiện toast cảnh báo rõ lý do thật).<br>5. Bấm `✨ Chuẩn BE Dễ Nhầm` bên Prep xác nhận câu ví dụ vẫn giữ `WAS delayed`, không đổi thành `BE delayed`. |
