# BIÊN BẢN NGHIỆM THU 3 CỘT — ELT STUDIO 2027 V10.8.5 MASTER ZERO-DROP

*Ngày xuất: 26/12/2026 • Nâng cấp từ `V10.8.4` → `V10.8.5` (đủ 4 Chốt Khóa Vĩnh Viễn)*

## 1. Python Regression Diff (`V10.8.4` → `V10.8.5`)
- **`index.html`:** `29439` → `29613` dòng (`+174`) | `0` hàm mất | `onclick`: `384/384` (`0` mất nút)
- **`Code.gs`:** `7847` → `7847` dòng (`+0`) | `0` hàm mất
- **Kiểm định 4 Chốt Khóa Vĩnh Viễn:** `0` lỗi cú pháp/ngoặc/regex | `0` ID trùng | `0` Dead ID | `0` lộ key | `0` báo xanh giả | `100%` Unit Test tái hiện 5 ảnh `V10.8.4` ĐẠT | `1_CLICK_DAY_LEN_GITHUB.bat` chuẩn Windows CRLF (`100%` `\r\n`).

## 2. Bảng 3 Cột Trung Thực

| Đã vá tận gốc (`V10.8.5`) | Đã kiểm chứng tự động bằng Python | Checklist 5 phút tự bấm trên máy thật |
|---|---|---|
| `L0-15` (tách trần A1 riêng cho L7 khỏi kho A1+A2 của L8/L9 + `allowSubsumedPool` ở `rankGrounded` + 3 lượt vét OCR toàn văn để Vocab đạt 50/50), `L0-16` (xếp ưu tiên toàn cục trên cả 3 Theme `MUST đa từ > MUST đơn > Bổ sung` trong `auditAndCleanBlueprintV85`), `L0-17` (`validateCandidate` trả `collidingStems` + retry 2 vòng cấm đích danh từ phụ đụng gốc + dự phòng SSOT `findEmergencyMustColloc` cho 100% MUST vào mượt), `L0-18` (chặn `definitions EXPLANATION` & rác đề thi), `L0-19` (chạy `enforceExactMustStarsSingleBoxV74` trước khi lưu + đồng bộ `s3MustCoverageBox` theo kết quả thật sau Bước 3). | Regression Diff `0` lỗi cú pháp/ngoặc/regex/ID trùng/Dead ID/lộ key/báo xanh giả; Unit tests L7 CEFR (`busy street`/`safe road`/`local bus` ĐẠT; `old refrigerator`/`plastic bottle`/`definitions explanation` CHẶN), ưu tiên toàn cục 3 Theme (`obey traffic rule` thắng `traffic rule`, `car roof` thắng `car accident`), dự phòng `roof` khi đụng `car` (`flat roof`) ĐẠT; Windows CRLF + ASCII header cho `.bat` ĐẠT. | 1. Dán `Code_gs_V10_8_5_FULL.js` (chọn **Phiên bản mới**) + giải nén đè `.zip` & nhấp đúp `1_CLICK_DAY_LEN_GITHUB.bat`.<br>2. `Ctrl + Shift + R` xác nhận huy hiệu **`V10.8.5`** và Test GAS xanh **`Code.gs V10.8.5 • OCR OK✓`**.<br>3. Mở `L7_UNIT_7` → chạy lại Bước 3 (hoặc bấm **⚡ CHẠY MASTER FIX B4**): xác nhận `Vocab` chạm chuẩn `50/50` (hết hụt 31/50), `0` `definitions EXPLANATION`.<br>4. Xác nhận phủ đủ `20/20` MUST (`0` quên `*`, Bản đồ MUST trên Bước 3 khớp 1:1 với Bước 4).<br>5. Thử xóa 1 từ MUST bất kỳ (VD `roof`) rồi bấm `roof ➔ Vocab` → xác nhận vào mượt ngay (không còn kẹt lặp `CAR ROOF`). |
