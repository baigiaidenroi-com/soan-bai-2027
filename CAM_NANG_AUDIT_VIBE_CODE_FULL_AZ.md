# CẨM NANG AUDIT APP VIBE-CODE THỰC CHIẾN A–Z (DÀNH CHO NON-TECH)
*Phiên bản chuẩn hóa: 1.0 • Cập nhật: 26/12/2026 10:30*
*Thiết kế riêng cho môi trường **Gemini Pro/Neon** & **ChatGPT Business/Pro** (0% cần biết code, 0% cần cài Docker/Terminal).*

---

## 1. NGUYÊN TẮC VÀNG TRƯỚC KHI AUDIT

1. **Chạy được trên demo ≠ An toàn khi dùng thật:** AI viết code rất mượt cho đường chạy thuận lợi (*happy path*), nhưng thường bỏ sót lỗi rớt mạng, báo "Đã lưu" giả, mất dữ liệu khi đang sync dở, ghi đè chéo tab, hàm mồ côi và luật nghiệp vụ nằm rải rác.
2. **Cấm AI tự chấm bài của chính mình:** Luôn dùng **kiểm chéo 2 AI (Cross-AI Audit)** — AI nào vừa viết code (ví dụ Gemini) thì ném gói `.zip` sang AI còn lại (ChatGPT) để kiểm toán độc lập, và ngược lại.
3. **Tuyệt đối không loại file code theo tên (`*secret*`, `*key*`, `*token*`):** File mã nguồn như `07D_Secret_Vault.gs` hay `api_key_manager.js` PHẢI nằm đủ 100% trong gói audit. Nếu lỡ có API key thật dính bên trong thì **chỉ che chuỗi key trong bản copy audit** và ghi cảnh báo — tuyệt đối không bỏ file code ra ngoài.
4. **Phân tách 3 lớp trung thực khi nghiệm thu:**
   - *Đã sửa trong mã nguồn* ≠ *Đã kiểm thử bằng script Python* ≠ *Đã test thật trên trình duyệt/điện thoại thật*.
   - Bỏ qua mọi tuyên bố tốc độ chưa đo thực nghiệm (như "nhanh gấp 10×/20×" hay "đã mượt 100% trên mobile").

---

## 2. QUY TRÌNH AUDIT THỰC CHIẾN 4 BƯỚC (CHO MỌI APP)

### Bước 1 — Tạo gói bàn giao 100% Full Code bằng 1-Click (10 giây)
1. Copy file **`1_CLICK_TAO_GOI_AUDIT_FULL.bat`** vào thư mục gốc của **bất kỳ app nào** (ELT Studio, Trả Bài Chữa Lành, MedFlow, VAM Studio, ExamForge, tool Python/.bat...).
2. Nhấp đúp chạy file `.bat`. Tool tự tạo thư mục **`_BAN_GIAO_CHAT_MOI_DE_AUDIT\`** và mở sẵn gồm:
   - `00_FULL_CODE_DE_AUDIT_[TEN_APP].zip` — Đủ 100% code, giữ nguyên cấu trúc thư mục chuẩn `/` (Linux/Windows đều giải nén đẹp), tự che key thật nếu lỡ dính, đã nhúng sẵn `_AUDIT_MANIFEST.txt`.
   - `01_MANIFEST_KIEM_KE_100_PHAN_TRAM.txt` — Bảng kiểm kê từng file đã gói & file bỏ qua (kèm lý do rõ ràng) + cảnh báo file thiếu tham chiếu / key lộ.
   - `02A_SUPER_PROMPT_A_AUDIT.txt` — Lệnh Audit chuẩn đã điền sẵn tên app, số file, số dòng.
   - `02B_SUPER_PROMPT_B_VA_LOI.txt` — Lệnh Vá lỗi theo lô chống cắt cụt.
   - `02C_SUPER_PROMPT_C_HAU_KIEM.txt` — Lệnh Giám khảo kiểm định cuối.
   - `03_CHECKLIST_5_PHUT_TU_BAM_TAY.txt` — 6 thao tác bấm tay kiểm chứng sau khi deploy.

### Bước 2 — Chạy Audit Độc Lập bằng AI #2 (Dùng SUPER PROMPT A)
- Mở cuộc trò chuyện mới ở **AI còn lại** (khác AI vừa code).
- Đính kèm file **`00_FULL_CODE_DE_AUDIT_[TEN_APP].zip`** + dán **`02A_SUPER_PROMPT_A_AUDIT.txt`**.
- **Tuyệt đối không yêu cầu sửa code ở lượt này** (tránh đụng giới hạn lượt chat và tránh AI sửa ẩu khi chưa chốt).
- Đọc bảng lỗi `P0 (Chặn phát hành)` / `P1 (Quan trọng)` / `P2 (Dọn dẹp)` mà AI trả về.

### Bước 3 — Vá Lỗi Theo Lô & Chống Cắt Cụt (Dùng SUPER PROMPT B)
- Chốt danh sách mã lỗi cần sửa (mỗi lượt tối đa **5–8 lỗi** để tránh *Context Rot* làm AI quên tính năng cũ).
- Dán **`02B_SUPER_PROMPT_B_VA_LOI.txt`** vào AI thi công (khuyên dùng Gemini Pro/Neon cho file dài >15.000 dòng vì ngữ cảnh rộng, hoặc ChatGPT với Python patch có chọn lọc).
- Ép AI chạy **Python Regression Diff** so sánh số hàm, số nút bấm `onclick`, số ID giữa `.zip` cũ và `.zip` mới trước khi xuất file.

### Bước 4 — Hậu-Kiểm Chéo & 5 Phút Tự Bấm Tay (Dùng SUPER PROMPT C + 6 Test)
- Tải `.zip` bản mới sang AI còn lại chạy **`02C_SUPER_PROMPT_C_HAU_KIEM.txt`** để chốt `ĐỦ ĐIỀU KIỆN DEPLOY` hoặc `CHƯA ĐỦ ĐIỀU KIỆN`.
- Đẩy bản mới lên Vercel / GitHub (và dán `Code.gs` chọn **Phiên bản mới** trên Apps Script nếu backend có thay đổi).
- Tự bấm đủ **6 thao tác mắt thường** ở Nhóm F bên dưới trong 5 phút.

---

## 3. BẢNG AUDIT THỰC CHIẾN 24 HẠNG MỤC (CHUẨN NON-TECH VIBE CODER)

Chấm từng mục: `🟢 Đạt (đã kiểm chứng)` • `🟡 Nợ kỹ thuật` • `🔴 Lỗi cần sửa` • `⚪ Chưa kiểm tra`.
*(Mục 1–18: AI tự chạy Python quét trên `.zip` | Mục 19–24: Người dùng tự bấm kiểm chứng trong 5 phút).*

| # | Mức | Hạng mục kiểm tra | Lỗi hay gặp nhất ở App Vibe-Code |
|---|---|---|---|
| **01** | `P0` | **Không lộ API Key / Mật khẩu / Token trong code public** | Dính `AIza`, `gsk_`, `sk-`, `ghp_`, `eyJ` trong HTML/JS/JSON/.bat hoặc từng dán vào chat AI mà chưa xoay key |
| **02** | `P0` | **Khóa hành động phá hủy (Reset / Xóa dữ liệu)** | Reset xóa nhầm thư mục Drive khác không thuộc app; thiếu xác nhận chủ động & PIN/xác thực phía server |
| **03** | `P0` | **Chống XSS & mã thực thi nguy hiểm** | Dùng `eval()` / `new Function()` trên dữ liệu ngoài; chèn thẳng dữ liệu chưa escape vào `innerHTML`; quên tắt `isEvalSupported: false` ở PDF.js |
| **04** | `P1` | **Thông báo lỗi cấu hình rõ ràng, dễ hiểu** | GAS trả trang HTML đăng nhập gây lỗi khó hiểu `Unexpected token '<'`; lộ stack trace kỹ thuật ra màn hình |
| **05** | `P0` | **Single Source of Truth (1 trung tâm luật duy nhất)** | Luật mới vá ở nút chính nhưng 4–5 nút phụ vẫn tự viết `if` lẻ bỏ sót luật mới |
| **06** | `P0` | **Khớp 100% giữa Rulebook, Prompt AI và Code lọc** | Prompt ở nút phụ/chạy lại/backend dự phòng vẫn đóng cứng quy tắc cũ (số lượng cũ, nhãn tiếng Việt cũ) |
| **07** | `P1` | **Đồng bộ 1:1 Frontend ↔ Backend** | Lệch tên `action`, lệch trường JSON, lệch số phiên bản (`version.json` vs `index.html` vs `Code.gs`) mà app không tự cảnh báo |
| **08** | `P0` | **Cấm báo xanh giả khi lỗi (`OWASP A10`)** | Nhánh `catch (e) {}` rỗng hoặc đổi đèn thành xanh *"Đã lưu / Sync 100%"* ngay cả khi API lỗi/rớt mạng |
| **09** | `P0` | **Chống nuốt bản sửa khi đang đồng bộ (`inFlight`)** | Đang gửi lượt sync trước thì bỏ qua luôn lần sửa mới (`if (inFlight) return;`), không xếp hàng đẩy tiếp |
| **10** | `P0` | **100% thao tác sửa (kể cả inline / nút phụ) đều kích hoạt lưu & sync** | Sửa trực tiếp trên `contenteditable`, nút xóa thẻ, Undo/Redo, Sắp xếp, Khôi phục quên cập nhật giao diện màu & quên sync Drive |
| **11** | `P0` | **Đồng bộ chuẩn cả thao tác Xóa & chống trộn mẻ cũ** | Xóa ảnh/mục trên máy A nhưng mở máy B bị "hồi sinh"; cắt mẻ OCR có `runId` nhưng quên ghi vào manifest nên trộn mẻ cũ |
| **12** | `P0` | **Chống ghi đè chéo ngữ cảnh (Race Condition) & Draft thật** | Chuyển Khối/Tab nhanh lúc tác vụ nền đang chạy làm dữ liệu bài cũ đổ đè lên bài mới; nháp IndexedDB chỉ ghi mà không bao giờ đọc lại |
| **13** | `P0` | **Thống nhất AI Router `Model-First, Xoay Full Key`** | Key #1 dính 429 rơi ngay xuống model yếu thay vì xoay hết dàn Key sống; lượt Repair/Retry xóa mất `preferredModel` đã chọn |
| **14** | `P1` | **Chống vượt giới hạn ngữ cảnh / vỡ JSON / treo vô hạn** | Prompt vượt TPM (dính 413), thiếu `AbortController`/timeout, parse JSON không có lớp phòng thủ khi AI trả thiếu trường |
| **15** | `P0` | **Toàn vẹn Cú pháp, Regex, DOM & Chống cắt cụt** | Lỗi cú pháp JS/GAS/Python, lệch ngoặc `{}()[]`, regex hỏng, ID HTML trùng, `onclick` trỏ hàm không tồn tại, AI cắt mất hàm cũ |
| **16** | `P1` | **An toàn cho Laptop RAM thấp & Điện thoại** | IndexedDB/RAM cache phình không giới hạn (thiếu LRU/TTL); `createObjectURL` quên `revokeObjectURL`; `setInterval` chạy khi ẩn tab hoặc ghi đè `innerHTML` phá nút đang bấm; lặp parse nặng `O(N²)` trong vòng render |
| **17** | `P2` | **Sạch mã rác & trung thực nhãn hiển thị** | Còn hàm mồ côi (`ref = 1`), Dead `getElementById`, toast nhắc bấm nút không còn tồn tại, nhãn `V3/V4/V6` cũ hoặc lời quảng cáo tốc độ chưa đo |
| **18** | `P1` | **Đủ 4 hồ sơ quản trị chống lặp lỗi trong `.zip`** | Có đủ & cập nhật đúng phiên bản hiện tại: `CODE_MAP.md`, `BUG_LEDGER.md`, `PROGRESS_LOG.md`, `ACCEPTANCE_REPORT.md` |
| **19** | `TEST` | **Mở bản deploy mới & soi Console (`F12`)** | Bấm `Ctrl + Shift + R` xác nhận đúng số phiên bản mới, không báo lệch GAS, Console không có lỗi đỏ |
| **20** | `TEST` | **Quét nhanh lộ Key trên trình duyệt** | `F12 → Sources → Ctrl+Shift+F` tìm `AIza`, `gsk_`, `sk_` ra đúng `0` key thật |
| **21** | `TEST` | **Thử rút Wi-Fi giữa lúc Lưu / Chạy** | Hiện cảnh báo lỗi rõ ràng, không trắng màn hình, không xoay mãi, không báo xanh giả; bật mạng lại lưu tiếp được |
| **22** | `TEST` | **Test đồng bộ chéo PC ↔ Điện thoại** | Sửa 1 dòng inline + xóa 1 mục/ảnh trên PC ➔ mở điện thoại kiểm tra nhận đủ cả sửa lẫn xóa |
| **23** | `TEST` | **Test chạm thật trên điện thoại tầm trung** | Chữ rõ, nút không bị chồng/khuất, chuyển Khối/Tab ăn ngay |
| **24** | `TEST` | **Mở file thành phẩm thật** | Mở `.docx` trên MS Word Windows (bản HS không lộ đáp án/nghĩa VN), kiểm tra TSV/Google Sheet đúng cột, chạy thử `.bat`/Python thật |

---

## 4. BẢN ĐỒ RỦI RO ĐẶC THÙ CỦA APP VIBE-CODE & CÁCH KHẮC PHỤC TẬN GỐC

| Rủi ro thường gặp | Nguyên nhân gốc | Cách khắc phục chuẩn |
|---|---|---|
| **Gói audit thiếu module (`07D_Secret_Vault.gs`)** | Tool gom code cũ lọc bỏ mọi tên file chứa chữ `secret/key/token` | Dùng `1_CLICK_TAO_GOI_AUDIT_FULL.bat`: giữ 100% file mã nguồn, chỉ che chuỗi key thật trong bản copy + xuất Manifest kiểm kê |
| **Sửa nút chính, nút phụ chạy luật cũ** | Luật bị copy-paste rải rác ở nhiều hàm | Gom 100% luật vào 1 Engine trung tâm (5 cổng: Chuẩn hóa đầu vào, Kiểm định ứng viên, Làm sạch dữ liệu, Chấm điểm hiển thị, Chốt & Đồng bộ) |
| **Báo xanh "Sync 100%" dù mất mạng** | `catch (e)` đặt lại trạng thái `ok` cho đẹp mắt | Nhánh lỗi & `!res.ok` BẮT BUỘC hiện trạng thái đỏ/cam "Chờ đồng bộ lại" + cho phép bấm thử lại |
| **Sửa liên tiếp bị mất bản sửa mới** | Chặn cứng `if (syncing) return;` mà không có hàng đợi | Dùng hàng đợi gộp 1 khe (*coalescing queue*): đang gửi dở thì đánh dấu chờ, xong lập tức đẩy tiếp bản mới nhất |
| **Ảnh/mục đã xóa bị hồi sinh trên máy khác** | Sync chỉ biết cộng dồn dữ liệu từ Cloud, không đồng bộ trạng thái xóa | Đánh dấu cờ `pendingCloudUpload` cho mục mới; khi Cloud xác nhận authoritative thì gỡ mục local đã bị xóa trên Cloud |
| **Tự động cắt cụt / mất nút khi AI sửa file dài** | Yêu cầu AI viết lại nguyên file >10.000 dòng bằng trí nhớ | Ép AI dùng Python patch có đối chiếu vị trí khớp duy nhất + chạy Regression Diff so sánh số hàm & nút bấm trước/sau |
| **Tràn bộ nhớ trên Laptop RAM thấp & Mobile** | Lưu ảnh `1450px` vào IndexedDB vô hạn, không dọn bài cũ | Giới hạn trần LRU/TTL (ví dụ giữ tối đa 250 trang/30 ngày, không bao giờ xóa bài đang mở) + dừng timer khi `document.hidden` |
| **Lặp lại lỗi cũ ở các phiên bản sau** | Không lưu sổ lỗi trong repo; `PROGRESS_LOG.md` bị bỏ quên | Bắt buộc duy trì `BUG_LEDGER.md` + `CODE_MAP.md` + `ACCEPTANCE_REPORT.md` trong mọi gói `.zip` bàn giao |

---

## 5. BỘ 3 SUPER PROMPT COPY-PASTE (DÙNG CHO GEMINI PRO/NEON & CHATGPT BUSINESS/PRO)

### SUPER PROMPT A — AUDIT TOÀN DIỆN BẰNG PYTHON SANDBOX (CHẠY ĐẦU TIÊN — KHÔNG CODE)
*(Đính kèm `00_FULL_CODE_DE_AUDIT_[TEN_APP].zip` vào cuộc trò chuyện mới ở AI đối chiếu, rồi dán nguyên văn)*

```text
VAI TRÒ: Chuyên gia Kiểm Toán Phần Mềm Độc Lập (Khắt khe, trung thực tuyệt đối, CẤM khen xã giao, CẤM sửa code ngay, CẤM bịa thông số tốc độ).
NGỮ CẢNH: Tôi không phải lập trình viên. Tôi đã đính kèm file `.zip` gói mã nguồn đầy đủ được xuất từ công cụ 1-Click Zero-Miss (KHÔNG loại bất kỳ file code nào kể cả file có tên chứa secret/key/vault).

YÊU CẦU BẮT BUỘC:
1. HÃY DÙNG PYTHON (Code Interpreter) giải nén file `.zip`, đọc `_AUDIT_MANIFEST.txt` đầu tiên để xác nhận đã có ĐỦ 100% file mã nguồn (nếu thấy thiếu bất kỳ module nào được tham chiếu, báo ngay ở đầu báo cáo).
2. Thực hiện kiểm toán sâu qua 3 VÒNG (Think Deep Dive + Tự phản biện ít nhất 2 lần để loại cảnh báo giả và soi lỗi dây chuyền).

CHẠY SCRIPT PYTHON KIỂM TRA ĐỦ 6 TRỤ CỘT SAU (TRÍCH ĐÚNG TÊN FILE + SỐ DÒNG + TÊN HÀM):
1. TOÀN VẸN CÚ PHÁP & DOM: Kiểm tra cú pháp JS/GAS/Python, cân bằng ngoặc {} () [], 100% Regex hợp lệ, ID HTML trùng, `getElementById` trỏ ID không tồn tại, `onclick` gọi hàm không tồn tại, và danh sách 100% hàm mồ côi (`ref = 1`).
2. SINGLE SOURCE OF TRUTH & LỆCH BẢN CŨ: Liệt kê 100% điểm gọi AI và nút thao tác chính/phụ — chỉ rõ hàm nào tự viết `if` lẻ bỏ qua Rule Engine trung tâm, prompt nào còn đóng cứng bản cũ, Frontend lệch Backend chỗ nào, còn nhãn phiên bản cũ hay tuyên bố tốc độ chưa đo không.
3. LƯU DỮ LIỆU, CHECKPOINT & SYNC PC↔MOBILE (OWASP A10): Soi mọi hàm lưu/sync/checkpoint — tìm nhánh `catch` rỗng hoặc báo thành công/xanh giả khi lỗi; lỗi nuốt bản sửa khi đang `inFlight`; thao tác sửa inline/nút phụ quên sync; xóa trên máy A bị hồi sinh trên máy B; ghi đè chéo khi đổi tab/khối nhanh; bản nháp chỉ ghi mà không đọc; `runId`/checkpoint đứt mạch.
4. AI ROUTER, QUOTA & ĐẦU RA: Kiểm tra mọi AI router có đồng nhất Model-First (xoay hết dàn Key trên đúng Model chọn trước khi hạ cấp) chưa, có chỗ nào xóa mất `preferredModel` khi retry/repair, vượt giới hạn TPM, hay thiếu timeout/parse JSON an toàn không.
5. BẢO MẬT, BỘ NHỚ MÁY YẾU & MOBILE: Kiểm tra báo cáo che key trong `_AUDIT_MANIFEST.txt` và quét thêm lộ key/token/password; kiểm tra quyền xóa/Reset (whitelist thư mục + xác thực server); kiểm tra `eval()` / XSS `innerHTML` / PDF.js `isEvalSupported`; kiểm tra phình IndexedDB/RAM thiếu trần LRU/TTL, rò `createObjectURL`, `setInterval` phá DOM hoặc chạy khi ẩn tab, lặp nặng trong vòng render.
6. HỒ SƠ CHỐNG LẶP LỖI: Kiểm tra trong `.zip` đã có và cập nhật `CODE_MAP.md`, `BUG_LEDGER.md`, `PROGRESS_LOG.md`, `ACCEPTANCE_REPORT.md` chưa.

ĐẦU RA BẮT BUỘC (TIẾNG VIỆT DỄ HIỂU):
1. Xác nhận độ đầy đủ mã nguồn từ `_AUDIT_MANIFEST.txt`.
2. Bảng lỗi phân cấp `P0 (Chặn phát hành)` → `P1 (Quan trọng)` → `P2 (Dọn dẹp)` — mỗi lỗi ghi đủ: Mã | Vị trí (File + Dòng + Hàm) | Chuyện gì hỏng khi dùng thật | Cách sửa tận gốc tại 1 nơi duy nhất.
3. Phần Tự Phản Biện: Nếu vá các lỗi trên có nguy cơ sinh tác dụng phụ hoặc mất dữ liệu đang chờ lưu không? Cách phòng ngừa.
4. Bảng 3 cột trung thực: [Đã kiểm chứng bằng Python] | [Cần vá] | [Sandbox không test được — tôi phải tự bấm trên máy thật].
DỪNG LẠI CHỜ TÔI CHỐT DANH SÁCH LỖI RỒI MỚI ĐƯỢC CODE.
```

---

### SUPER PROMPT B — VÁ LỖI CÓ KIỂM SOÁT & CHỐNG CẮT CỤT (SAU KHI CHỐT LỖI)
```text
Tôi chốt phương án sửa các mã lỗi sau: [DÁN CÁC MÃ LỖI P0/P1 ĐÃ CHỌN].
QUY TẮC THI CÔNG TUYỆT ĐỐI (CHỐNG CONTEXT ROT & MẤT TÍNH NĂNG):
1. DÙNG PYTHON đọc file `.zip` gốc, áp dụng bản vá chính xác (kiểm tra khớp duy nhất 1 vị trí trước khi thay thế) — TUYỆT ĐỐI KHÔNG viết lại toàn bộ file bằng trí nhớ.
2. Mọi quy tắc sửa PHẢI gom vào 1 trung tâm duy nhất (Rule Engine / Cổng dùng chung), KHÔNG vá chắp vá bằng `if` lẻ ở từng nút.
3. Cập nhật đồng bộ đủ 4 file quản trị bên trong gói `.zip` mới:
   - `BUG_LEDGER.md`: ghi đủ mọi lỗi vừa sửa (nguyên nhân gốc + chốt ngăn tái diễn).
   - `CODE_MAP.md`: bản đồ cấu trúc file/hàm/cổng dữ liệu mới nhất.
   - `PROGRESS_LOG.md`: cập nhật đúng phiên bản hiện tại.
   - `ACCEPTANCE_REPORT.md`: biên bản 3 cột (Đã sửa | Đã kiểm chứng tự động bằng Python | Checklist 5 phút tôi phải tự bấm trên PC & điện thoại thật).
4. TRƯỚC KHI XUẤT `.ZIP`, BẮT BUỘC CHẠY PYTHON KIỂM ĐỊNH CHỐNG HỒI QUY (Regression Diff):
   - So sánh `.zip` mới vs `.zip` cũ: báo rõ số dòng, số hàm, số nút bấm `onclick` (không được mất bất kỳ tính năng nào ngoài danh sách đã chốt xóa).
   - Xác nhận: 0 lỗi cú pháp, 0 regex hỏng, ngoặc cân bằng 0, 0 ID HTML trùng, 0 Dead ID, 0 broken `onclick`, 0 lộ API key, 0 nhánh `catch` báo xanh giả.
5. Xuất file `.zip` mới (và file `.js` Apps Script riêng nếu `Code.gs` có thay đổi), kèm hướng dẫn cập nhật gọn 3 bước.
```

---

### SUPER PROMPT C — KIỂM ĐỊNH HẬU-VÁ ĐỘC LẬP (NÉM `.ZIP` MỚI SANG AI CÒN LẠI)
```text
VAI TRÒ: Giám Khảo Kiểm Định Độc Lập trước khi tôi bấm cập nhật lên mạng thật.
Tôi đính kèm gói `.zip` phiên bản mới vừa được sửa lỗi. Đừng tin vào lời giới thiệu trong hướng dẫn — hãy chạy Python kiểm tra trực tiếp mã nguồn thật và trả lời thẳng 4 câu hỏi:
1. Kiểm tra lại từng mã lỗi ghi trong `BUG_LEDGER.md` và `ACCEPTANCE_REPORT.md`: Trong code thực tế đã thực sự vá đúng chưa, hay chỉ mới sửa trên giấy / bỏ sót nút phụ?
2. Quét lại 5 nhóm lỗi chí mạng: (a) Cú pháp/Regex/Ngoặc; (b) Dead ID / Broken `onclick` / Hàm mồ côi; (c) Lộ API Key; (d) Nhánh `catch` báo xanh giả hoặc sync nuốt edit; (e) Lệch phiên bản/quy tắc giữa Frontend và Backend.
3. Có phát sinh lỗi mới hay rủi ro ẩn nào từ đợt sửa này không?
4. Chốt 1 trong 2 kết luận duy nhất:
   - `✅ ĐỦ ĐIỀU KIỆN DEPLOY` — kèm đúng 5 thao tác tôi cần tự bấm trên trình duyệt/điện thoại để nghiệm thu trong 5 phút.
   - `🛑 CHƯA ĐỦ ĐIỀU KIỆN DEPLOY` — chỉ rõ đúng các lỗi `P0` còn sót (kèm file + số dòng) để tôi gửi lại sửa tiếp.
```

---

## 6. MẸO PHỐI HỢP GEMINI PRO/NEON & CHATGPT BUSINESS/PRO KHÔNG BỊ KỊCH TRẦN LƯỢT
- **Gemini Pro/Neon:** Ngữ cảnh rộng, xử lý tốt file dài 20.000–30.000 dòng và đóng gói `.zip` nhanh ➔ Hợp làm **AI thi công chính (Prompt B)**.
- **ChatGPT Business/Pro:** Phản biện sâu, bắt lỗi logic & race condition sắc ➔ Hợp làm **AI Kiểm Toán Độc Lập (Prompt A & Prompt C)**.
- **Tránh đụng giới hạn lượt (Usage Limit):** Luôn tách thành 3 lượt độc lập `Prompt A (chỉ Audit)` ➔ `Prompt B (chỉ Vá lô 5–8 lỗi)` ➔ `Prompt C (chỉ Kiểm định cuối)` thay vì gộp chung trong 1 tin nhắn.

---

## 7. QUY TẮC KHÓA LUẬT VĨNH VIỄN (CHỐNG LỖI LẶP LẠI SAU MỖI LẦN PHÁT HIỆN LỖI THẬT)

Mỗi khi bấm chạy thật phát hiện lỗi (như lặp từ, thiếu từ, lọt từ sai ngữ pháp, nút phụ báo lỗi), dán kèm đúng **Khối Lệnh 4 Chốt** này cho AI để mọi bản vá được khắc vĩnh viễn vào kiến trúc:

```text
KHI VÁ LỖI NÀY, BẮT BUỘC THỰC HIỆN ĐỦ 4 CHỐT KHÓA VĨNH VIỄN (ZERO RECURRENCE):
1. SỬA TẠI 1 TRUNG TÂM DUY NHẤT: Đưa luật mới vào đúng Cổng trung tâm (`ELT_RULE_ENGINE` / validator dùng chung), CẤM vá `if` lẻ ở từng nút; đối chiếu 1:1 giữa bộ lọc đầu vào (Gate 2) và bộ chấm điểm hiển thị (Gate 4 / Scorecard) để hai bên không bao giờ đánh nhau.
2. CẬP NHẬT ĐỒNG BỘ RULEBOOK & PROMPT: Cập nhật ngay quy tắc vừa phát hiện vào Kho Luật hiển thị & bơm AI ở cả Frontend (`ELT_MASTER_RULES_V99`) lẫn Backend (`ELT_SERVER_RULEBOOK_`).
3. VIẾT BÀI TEST MẪU TRONG PYTHON TÁI HIỆN CHÍNH XÁC CA LỖI VỪA CHỤP ẢNH: Chạy Python chứng minh 100% ca lỗi thật đã bị chặn/xử lý đúng VÀ các ca hợp lệ gần giống không bị chặn oan (kèm kiểm định Windows CRLF cho file `.bat`).
4. GHI SỔ CHỐNG TÁI DIỄN: Ghi nguyên nhân gốc + chốt phòng ngừa vào `BUG_LEDGER.md`, cập nhật `CODE_MAP.md`, `PROGRESS_LOG.md`, `ACCEPTANCE_REPORT.md` trước khi đóng gói `.zip`.
```
