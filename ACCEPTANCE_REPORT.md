# BIÊN BẢN NGHIỆM THU — ELT STUDIO 2027 V10.13.0

*Ngày xuất: 02/01/2027 • Universal STOP / PAUSE / RESUME ở mọi bước + Cắt sạch Phần Bài Giảng ELT (Trang 1 → hết PART B Q50)*

| Hạng mục nâng cấp V10.13.0 | Tệp triển khai | Trạng thái |
|---|---|---|
| Thanh Điều Khiển Nổi + nút `⏸ Tạm Dừng / ▶ Tiếp Tục / ⏹ Dừng` ở cả B1–B2 OCR, B3 Giải Đề & B4 Xuất .DOCX | `solver/solver_control_v13.js`, `solver/solver_thin_header_v12.css`, `index.html` | Đã kiểm chứng |
| Tự cắt sạch từ Trang 1 đến hết `PART B: HARD LEVEL (Q26–Q50)` — chỉ giải từ Hình Bài Tập & REVISION trở đi | `solver/solver_docx_v12.js`, `solver/solver_parser_v11.js` | Đã kiểm chứng |
| Bật/Tắt từng Phần (`✅/⬜`) + nút `🎯 Giải từ phần này` ngay tại Gatekeeper | `solver/solver_ui_v11.js`, `solver/solver_engine_v11.js` | Đã kiểm chứng |
| Tự động vá chữ gạch chân `<u>` bị sót (khi 3/4 đáp án gạch cùng cụm chữ cái) + tắt banner xanh treo khi lưu mẻ ngầm | `solver/solver_parser_v11.js`, `solver/solver_ocr_v12.js` | Đã kiểm chứng |
