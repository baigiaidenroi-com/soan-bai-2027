================================================================================
BỘ CÔNG CỤ 1-CLICK TẠO GÓI AUDIT FULL CODE (DÙNG CHUNG CHO MỌI APP)
Cập nhật: 26/12/2026 10:30
================================================================================

GỒM 2 FILE CHÍNH:
1. `1_CLICK_TAO_GOI_AUDIT_FULL.bat`
   - Copy thả vào thư mục gốc của BẤT KỲ APP NÀO (ELT Studio, Trả Bài Chữa Lành,
     MedFlow, VAM Studio, ExamForge, tool Python/.bat...).
   - Nhấp đúp chạy ➔ tự tạo thư mục `_BAN_GIAO_CHAT_MOI_DE_AUDIT\` và tự mở ra:
     * `00_FULL_CODE_DE_AUDIT_[TEN_APP].zip` (đủ 100% file code, KHÔNG BAO GIỜ
       bỏ sót file như `07D_Secret_Vault.gs`, tự che key thật nếu lỡ dính).
     * `01_MANIFEST_KIEM_KE_100_PHAN_TRAM.txt` (bảng kiểm kê từng file đã gói & bỏ qua).
     * `02A_SUPER_PROMPT_A_AUDIT.txt` (copy-paste 1 chạm kèm file ZIP).
     * `02B_SUPER_PROMPT_B_VA_LOI.txt` (copy-paste vá lỗi theo lô chống cắt cụt).
     * `02C_SUPER_PROMPT_C_HAU_KIEM.txt` (copy-paste giám khảo kiểm định cuối).
     * `03_CHECKLIST_5_PHUT_TU_BAM_TAY.txt` (6 bài test mắt thường sau deploy).

2. `CAM_NANG_AUDIT_VIBE_CODE_FULL_AZ.md`
   - Cẩm nang lưu máy gồm: Quy trình 4 bước Non-Tech, Bảng Audit 24 hạng mục,
     Bản đồ rủi ro & cách khắc phục, và đủ 3 Super Prompt A / B / C.

CÁCH CHẠY CHUẨN (30 GIÂY):
- Bước 1: Thả `1_CLICK_TAO_GOI_AUDIT_FULL.bat` vào thư mục app ➔ Nhấp đúp.
- Bước 2: Kéo file `00_FULL_CODE_DE_AUDIT_*.zip` vào khung chat AI mới (nên dùng
  AI khác với AI vừa viết code) + dán `02A_SUPER_PROMPT_A_AUDIT.txt`.
- Bước 3: Chốt lỗi ➔ chạy `02B_SUPER_PROMPT_B_VA_LOI.txt` ➔ chạy `02C_SUPER_PROMPT_C_HAU_KIEM.txt`.
