# BIÊN BẢN NGHIỆM THU 3 CỘT — ELT STUDIO 2027 V10.9.6 MASTER ZERO-404 & ZERO-90%-STALL

*Ngày xuất: 26/12/2026 • Nâng cấp từ `V10.9.5` → `V10.9.6`*

## 1. Python Regression Diff (`V10.9.5` → `V10.9.6`)
- **`index.html`:** `31380` → `31409` dòng (`+29`) | `0` hàm mất | `onclick`: `394` → `395` (`+1` nút `✕` dọn thanh tiến độ, `0` mất nút)
- **`Code.gs`:** `7911` → `7911` dòng (`+0`) | `0` hàm mất
- **Kiểm định tĩnh & Router:** `0` lỗi cú pháp/ngoặc/regex | `0` ID trùng | `0` Dead ID | `0` lộ key | `0` báo xanh giả | `0` model 404 cũ còn lại trong `pickStage5DirectModelsV77` & `callGeminiWithRotation_` | `100%` pass kiểm tra `p6AbortCtrl`, `RETIRED_404_MODELS_V1096`, và `eltProgForceDismissV1096`; `1_CLICK_DAY_LEN_GITHUB.bat` chuẩn Windows CRLF (`100%` `\r\n`).

## 2. Bảng 3 Cột Trung Thực

| Đã vá tận gốc (`V10.9.6`) | Đã kiểm chứng tự động bằng Python | Checklist 5 phút tự bấm trên máy thật |
|---|---|---|
| `L0-70` (xóa sạch 3 model 404 đã bị Google khai tử `gemini-2.5-pro`, `gemini-3-pro-preview`, `gemini-2.5-flash` khỏi toàn bộ router FE & BE; bỏ `.slice(0, 4)` từng cắt mất `gemini-3.1-flash-lite` trong `pickStage5DirectModelsV77` + đọc thẳng model `ok` từ ma trận Key + chặn toàn cục 2 giờ ngay lần 404 đầu tiên), `L0-71` (gắn `AbortController` chung cho 3 luồng P6 diệt luồng zombie `P6 VOCAB`, rút trần GAS dự phòng từ 4 lượt × 135s xuống tối đa 2 lượt × 75s với Key Gemini ưu tiên & `forceFastFallback: true`, và thêm nút **`✕`** đóng/dọn thanh tiến độ ngay trên góc phải thanh trên cùng). | Regression Diff `0` lỗi cú pháp/ngoặc/regex/ID trùng/Dead ID/lộ key/báo xanh giả; xác minh 0 model 404 cũ trong `pickStage5DirectModelsV77` & `callGeminiWithRotation_`, có `p6AbortCtrl` và `eltProgForceDismissV1096` ĐẠT 100%; byte-level Windows CRLF + ASCII header cho `.bat` ĐẠT. | 1. Dán `Code_gs_V10_9_6_FULL.js` (chọn Phiên bản mới) + giải nén đè `.zip` & nhấp đúp `1_CLICK_DAY_LEN_GITHUB.bat`.<br>2. `Ctrl + Shift + R` xác nhận **`V10.9.6`**, vào Tab **P6: 3 Img Prompts** hoặc **P10: Story+Comic** bấm **🤖 Chạy Lại AI** → xác nhận chạy trực tiếp Browser-Direct xong trong ~5–15 giây (tự rớt mượt xuống `gemini-3.1-flash-lite` khi `hydrogen`/`3-flash` chạm 429/503, KHÔNG còn rớt GAS hay treo cứng 90%).<br>3. Kiểm tra nút **`✕`** nhỏ góc phải thanh tiến độ trên cùng hoạt động tức thì. |
