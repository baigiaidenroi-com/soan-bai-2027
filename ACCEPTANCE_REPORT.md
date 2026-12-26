# BIÊN BẢN NGHIỆM THU 3 CỘT — ELT STUDIO 2027 V10.9.7 MASTER ZERO-AMNESIA & STORY-COMIC-SYNC

*Ngày xuất: 26/12/2026 • Nâng cấp từ `V10.9.6` → `V10.9.7`*

## 1. Python Regression Diff (`V10.9.6` → `V10.9.7`)
- **`index.html`:** `31409` → `31469` dòng (`+60`) | `0` hàm mất | `onclick`: `395/395` (`0` mất nút)
- **`Code.gs`:** `7911` → `7936` dòng (`+25`) | `0` hàm mất
- **Kiểm định tĩnh & 6 Unit Tests:** `0` lỗi cú pháp/ngoặc/regex | `0` ID trùng | `0` Dead ID | `0` lộ key | `0` báo xanh giả | `100%` pass test FNV-1a đổi từ đục lỗ, test lật ngược 180° cả câu có `**(KW) [FORMULA]**`, test bảo toàn `[giải thích]` cho `rock FORMATION` & `sand DUNE`, test đồng bộ FE↔BE khuôn Phonetics 1:1, Story↔Comic 36 VOCAB theo trình tự, bóng thoại tam giác bất đối xứng + 1-bit `2.2pt` B&W và bơm Trụ cột 7 `visualStory` vào `stage5`; `1_CLICK_DAY_LEN_GITHUB.bat` chuẩn Windows CRLF (`100%` `\r\n`).

## 2. Bảng 3 Cột Trung Thực

| Đã vá tận gốc (`V10.9.7`) | Đã kiểm chứng tự động bằng Python | Checklist 5 phút tự bấm trên máy thật |
|---|---|---|
| `L0-72` (FNV-1a full-string hash + xóa cache khi đổi từ đục lỗ Vocab), `L0-73` (tẩy `**...**` quanh `(KW)`/`[FORMULA]` + nhánh dự phòng lật ngược 180° 100% công thức Biến đổi câu trong Word HS), `L0-74` (đảo bộ lọc sang chỉ bỏ đồ vật tầm thường, bắt buộc & bảo toàn `[giải thích súc tích]` cho mọi Special Term như `rock formation`, `sand dune`), `L0-75` (khóa khuôn 1:1 Phonetics Mindmap `├── RULE 1: /âm/ → PATTERN | Ex: Word (/IPA/), ...`, 0 chữ `(MÍM MÔI)`, 0 câu dài), `L0-76` (đồng bộ 1:1 Truyện 4 Hồi 10A ↔ Bài điền khuyết 8B ↔ Comic 12 khung 10C cùng 36 cụm thuần VOCAB theo trình tự + 1-bit `2.2pt` B&W + nền `0.5pt` + bóng thoại tam giác bất đối xứng chuẩn `L9_UNIT_6_STORY_7.png`), `L0-77` (bơm Trụ cột 7 `visualStory` trực tiếp vào 100% lệnh gọi AI `stage5` trên cả FE & BE — chống quên luật vĩnh viễn). | Regression Diff `0` lỗi cú pháp/ngoặc/regex/ID trùng/Dead ID/lộ key/báo xanh giả; 6/6 bộ unit test mục tiêu ĐẠT 100%; byte-level Windows CRLF + ASCII header cho `.bat` ĐẠT. | 1. Dán `Code_gs_V10_9_7_FULL.js` (chọn Phiên bản mới) + giải nén đè `.zip` & nhấp đúp `1_CLICK_DAY_LEN_GITHUB.bat`.<br>2. `Ctrl + Shift + R` xác nhận **`V10.9.7`**, bấm đổi từ đục lỗ `rush HOUR` → `RUSH hour` xác nhận cập nhật ngay tức thì.<br>3. Xuất lại Word HS kiểm tra `[CÔNG THỨC]` Biến đổi câu đã lật ngược 180° 100%.<br>4. Chạy lại riêng **P8** (kiểm tra Phonetics Mindmap đúng y ảnh mẫu `image_fb4e10.png`) và **P10** (Truyện 4 Hồi + Comic 12 khung khớp 1:1 36 từ khóa VOCAB IN HOA điền khuyết, bóng thoại tam giác bất đối xứng & viền đen đậm 1-bit B&W!). |
