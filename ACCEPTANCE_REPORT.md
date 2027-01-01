# BIÊN BẢN NGHIỆM THU — ELT STUDIO 2027 V10.11.0 (SOLVER PRO)

*Ngày xuất: 01/01/2027 • Nâng cấp triệt để Chức năng 3 (Giải Đề) + Đồng bộ Deployer V2.6 Auto-Rollback*

| Hạng mục vá tận gốc (S3-01 → S3-16) | Tệp triển khai | Trạng thái |
|---|---|---|
| S3-01..S3-03: Khớp qNum tuyệt đối, Checkpoint localStorage từng mẻ + Resume, AbortController ngắt API thật | `solver/solver_engine_v11.js` | Đã vá & kiểm chứng |
| S3-04, S3-07, S3-08: Đọc `<w:numPr>` Word + bảng 2/4/5 cột, chế độ `mixed_auto` TS10, khử trùng qNum, lọc rác footer | `solver/solver_parser_v11.js` | Đã vá & kiểm chứng |
| S3-05, S3-06, S3-11, S3-13: Reset state sạch, đồng bộ dropdown, Gatekeeper 4 dạng, sửa/xóa đồng bộ `solvedMap`, đủ nút Đổi ĐA & 1-click 3+1 | `solver/solver_ui_v11.js` | Đã vá & kiểm chứng |
| S3-09, S3-10: Hậu kiểm 2 tầng (mâu thuẫn MCQ + kiểm khớp cue Transform) + JSON Mode an toàn fallback 400 | `solver/solver_engine_v11.js`, `index.html` | Đã vá & kiểm chứng |
| S3-12, S3-13: Preview A4 đủ 3 Tầng, `.DOCX` khóa `<w:tblGrid>`, Đề HS 0% lộ gợi ý + tự căn 1/2x2/4 dòng | `solver/solver_export_v11.js` | Đã vá & kiểm chứng |
| S3-14..S3-16: Cờ `hidden` chống Zombie Job, tự ghép mẻ OCR khi mở lại, bộ đếm 4 loại câu hỏi chuẩn | `gas/Mã.js` | Đã vá & kiểm chứng |
