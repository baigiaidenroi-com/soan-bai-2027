// FILE: 04_Rules_Catalog.gs | S16 V9.0 (Global_Rules 8 Ngan Chuan 10V = 1 VND)
// MO TA: Phan nhom toan bo gia vat pham 14 Bua Ngu Hanh + 6 Vat Pham, VIP 30N,
//        Phi Bao Hiem Kho, Boss 20k HP, Tet Auto-Lock & Ngan 0 Quy Doi 10V=1d.
var RulesS16 = (function () {
  var GROUPS = [
    {
      id: 'G0_HK2_PENDING', title: '0. QUY ĐỔI & KHAI XUÂN HK2 (10 VÀNG = 1 VNĐ)', icon: 'fa-triangle-exclamation', color: '#dc2626', pending: true,
      items: [
        ['EXCHANGE_GOLD_PER_1K_VND', 'Tỷ giá cố định V9.0 (10.000 Vàng = 1.000 VNĐ · 10V = 1đ)', 'num', 10000, 1000, 50000, 1000, 'V/1kđ'],
        ['HK2_WELCOME_POS_GOLD', 'Lì Xì Khai Xuân HS Dương Vàng', 'num', 4000, 0, 50000, 500, 'Vàng'],
        ['HK2_AMNESTY_STG1_GOLD', 'Hoàn Lương Âm Vàng — Chặng 1 (FC U7)', 'num', 1500, 0, 20000, 500, 'Vàng'],
        ['HK2_AMNESTY_STG2_GOLD', 'Hoàn Lương Âm Vàng — Chặng 2 (Thi L1 U7)', 'num', 2500, 0, 20000, 500, 'Vàng'],
        ['HK2_AMNESTY_STG3_GOLD', 'Hoàn Lương Âm Vàng — Chặng 3 (3 ngày)', 'num', 2000, 0, 20000, 500, 'Vàng'],
        ['BUG_BOUNTY_GOLD', 'Thưởng nóng Thợ Săn Lỗi 1 Chạm', 'num', 5000, 0, 30000, 500, 'Vàng']
      ]
    },
    {
      id: 'G1_STUDY', title: '1. Kinh Tế Học Tập, Thi L1 & TS10 (10V=1đ)', icon: 'fa-coins', color: '#16a34a',
      items: [
        ['BASE_GOLD_CORRECT', 'Vàng / 1 câu đúng (Thi L1 — 100% công bằng)', 'num', 700, 100, 3000, 50, 'Vàng'],
        ['DAILY_ATTENDANCE', 'Điểm danh tiền mặt (V9=0V -> nhận 1 Rương khi học >=1 bài)', 'num', 0, 0, 3000, 50, 'Vàng'],
        ['FLASHCARD_REWARD', 'Lật Thẻ tiền mặt (V9=0V -> nhận 1 Rương lần đầu)', 'num', 0, 0, 5000, 100, 'Vàng'],
        ['EARLY_BIRD_GOLD', 'Thưởng Early Bird L1 (Nộp sớm >=24h & >=8.0đ)', 'num', 3000, 0, 10000, 200, 'Vàng'],
        ['EARLY_BIRD_HOURS', 'Số giờ nộp sớm đạt Early Bird', 'num', 24, 1, 168, 1, 'Giờ'],
        ['EARLY_BIRD_MIN_SCORE', 'Điểm sàn đạt Early Bird', 'num', 8, 5, 10, 0.5, 'Điểm'],
        ['PERFECT_L1_BONUS', 'Thưởng Tuyệt Đối 10/10 L1 (+1 Rương Nhiệm Vụ)', 'num', 2000, 0, 10000, 200, 'Vàng'],
        ['MULTI_ATTEMPT_1', 'Hệ số Vàng Lần 1', 'num', 1.0, 0.1, 2, 0.1, 'x'],
        ['MULTI_ATTEMPT_2', 'Hệ số Vàng Lần 2', 'num', 0.3, 0, 1, 0.05, 'x'],
        ['MULTI_ATTEMPT_3', 'Hệ số Vàng Lần 3', 'num', 0.1, 0, 1, 0.05, 'x'],
        ['MAX_DAILY_FARM', 'Trần Cày L2+ / ngày', 'num', 600, 0, 5000, 100, 'Vàng'],
        ['COMBO_MOC_3', 'Thưởng mốc Combo 3', 'num', 50, 0, 500, 10, 'Vàng'],
        ['COMBO_MOC_5', 'Thưởng mốc Combo 5', 'num', 100, 0, 500, 10, 'Vàng'],
        ['COMBO_MOC_8', 'Thưởng mốc Combo 8', 'num', 100, 0, 500, 10, 'Vàng'],
        ['COMBO_MOC_9', 'Thưởng mốc Combo 9', 'num', 200, 0, 1000, 20, 'Vàng'],
        ['COMBO_MOC_10', 'Thưởng mốc Combo 10', 'num', 600, 0, 2000, 50, 'Vàng'],
        ['TS10_LV1_GOLD', '[TS10 L9] Thưởng mỗi câu mới Lv1 (cụm >=60%)', 'num', 80, 0, 500, 10, 'Vàng'],
        ['TS10_LV2_GOLD', '[TS10 L9] Thưởng mỗi câu mới Lv2 (cụm >=60%)', 'num', 120, 0, 500, 10, 'Vàng'],
        ['TS10_LV3_GOLD', '[TS10 L9] Thưởng mỗi câu mới Lv3 (cụm >=60%)', 'num', 180, 0, 800, 10, 'Vàng'],
        ['TS10_DAILY_CAP', '[TS10 L9] Trần Vàng Ôn Thi TS10 / ngày', 'num', 1200, 0, 5000, 100, 'Vàng']
      ]
    },
    {
      id: 'G2_DISCIPLINE', title: '2. Kỷ Luật Phòng Thi & Khóa 72h Unit Mới', icon: 'fa-shield-halved', color: '#b91c1c',
      items: [
        ['TU_HUYET_GATE_ON', 'Bật Bình Phong Tử Huyệt 5 giây trước khi vào Sảnh (0=Vào thẳng)', 'bool', 0, 0, 1, 1, 'Bật/Tắt'],
        ['TAB_AWAY_MIN_SEC', 'Ngưỡng rời màn hình an toàn (chống tắt màn hình oan)', 'num', 4.5, 2, 15, 0.5, 'Giây'],
        ['PENALTY_SPAM_SPEED', 'Ngưỡng Spam tốc độ Test', 'num', 1.5, 0.5, 5, 0.1, 's/câu'],
        ['FC_MIN_SEC_PER_CARD', 'Ngưỡng Spam Flashcard', 'num', 2.5, 0.5, 10, 0.5, 's/thẻ'],
        ['FC_SPAM_PENALTY', 'Phạt Spam Flashcard lần 3', 'num', -1000, -5000, 0, 100, 'Vàng'],
        ['PENALTY_LEAVE_TAB_1', 'Tỷ lệ trừ Vàng rời Tab L1-2', 'num', 0.5, 0, 1, 0.1, 'Tỷ lệ'],
        ['PENALTY_LEAVE_TAB_3', 'Phạt rời Tab lần 3 (Hủy bài)', 'num', -300, -3000, 0, 50, 'Vàng'],
        ['NEWBIE_LOCK_ON', 'Bật khóa Thi L1 đầu Unit mới (72h chỉ mở Flashcard)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['NEWBIE_LOCK_DAYS', 'Số ngày chỉ học Flashcard đầu Unit mới', 'num', 3, 0, 14, 1, 'Ngày'],
        ['CURFEW_HOUR', 'Giờ nhắc đi ngủ buổi tối', 'num', 22, 19, 24, 1, 'Giờ'],
        ['LOCK_MARKET_ON_OVERDUE', 'Khóa PvP & Rương khi nợ quá hạn Deadline', 'bool', 1, 0, 1, 1, 'ON/OFF']
      ]
    },
    {
      id: 'G3_BLACKBOOK', title: '3. Hình Bộ, Thuế 2 Bậc, Phí Kho Hoàng Gia & AI', icon: 'fa-scale-balanced', color: '#7c3aed',
      items: [
        ['BLACKBOOK_REWARD_FIX', 'Thưởng sửa đúng 1 từ Hình Bộ', 'num', 300, 0, 1500, 50, 'Vàng'],
        ['BLACKBOOK_PENALTY_WRONG', 'Phạt gõ sai 1 từ Hình Bộ', 'num', -600, -2000, 0, 50, 'Vàng'],
        ['TAX_MIN_WORDS', 'Số từ tồn bắt đầu thu Thuế', 'num', 5, 3, 50, 1, 'Từ'],
        ['TAX_PER_WORD_DAY', 'Thuế Bậc 1 (5–9 từ) / từ / ngày', 'num', 150, 0, 500, 10, 'Vàng'],
        ['TAX_TIER2_WORDS', 'Ngưỡng từ lên Thuế Bậc 2', 'num', 10, 6, 50, 1, 'Từ'],
        ['TAX_TIER2_PER_WORD', 'Thuế Bậc 2 (>=10 từ) / từ / ngày', 'num', 250, 0, 800, 10, 'Vàng'],
        ['TAX_MAX_DAYS', 'Số ngày truy thu tối đa', 'num', 7, 1, 14, 1, 'Ngày'],
        ['TAX_FLOOR_GOLD', 'Phanh sàn chặn âm ví (ngưng thu thuế)', 'num', 0, -2000, 1000, 100, 'Vàng'],
        ['VAULT_FEE_ON', 'Bật Phí Bảo Hiểm Ngân Khố Hoàng Gia (>300kV)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['VAULT_FEE_T1_MIN', 'Ngưỡng ví Bậc 1 Phí Bảo Hiểm Ngân Khố', 'num', 300000, 50000, 2000000, 10000, 'Vàng'],
        ['VAULT_FEE_T1_PCT', 'Phí Bảo Hiểm Bậc 1 (300k–800kV) %/ngày', 'num', 0.18, 0, 2, 0.02, '%/N'],
        ['VAULT_FEE_T2_MIN', 'Ngưỡng ví Bậc 2 Phí Bảo Hiểm Ngân Khố', 'num', 800000, 200000, 5000000, 50000, 'Vàng'],
        ['VAULT_FEE_T2_PCT', 'Phí Bảo Hiểm Bậc 2 (>800kV) %/ngày', 'num', 0.45, 0, 3, 0.05, '%/N'],
        ['HEAL_NO_LOSS_ON', 'Bật Chữa Lành 0 mất máu khi ví <= 0V', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['HEAL_NO_LOSS_BELOW', 'Ngưỡng ví bật Chữa Lành 0 mất máu', 'num', 0, -2000, 1000, 100, 'Vàng'],
        ['AMNESTY_ON', 'Bật Nhiệm vụ Ân Xá Hoàn Lương', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['AMNESTY_TRIGGER_GOLD', 'Mức âm ví đủ điều kiện Ân Xá', 'num', -500, -5000, -100, 100, 'Vàng'],
        ['AMNESTY_BONUS_GOLD', 'Vốn khởi nghiệp tặng thêm sau xóa nợ', 'num', 500, 0, 5000, 100, 'Vàng'],
        ['AMNESTY_COOLDOWN_DAYS', 'Chu kỳ khóa lại Ân Xá Hoàn Lương', 'num', 30, 7, 180, 1, 'Ngày'],
        ['PHAO_TRIGGER_GOLD', 'Ngưỡng ví hỏi Phao Cứu Sinh', 'num', 300, 0, 1500, 50, 'Vàng'],
        ['REVENGE_DAILY_LIMIT', 'Số lượt Phục Thù miễn phí / ngày', 'num', 1, 1, 5, 1, 'Lượt'],
        ['SP_DAIXA_COST', 'Giá Sắc Lệnh Đại Xá (VIP 1+, quét 100% Sổ Đen)', 'num', 24000, 5000, 100000, 1000, 'Vàng'],
        ['PENALTY_AI_SELF_ON', 'Bật HS tự nộp ảnh viết phạt (AI chấm)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['PENALTY_REQ_COUNT', 'Số dòng/lần bắt buộc chép mỗi từ phạt', 'num', 5, 1, 20, 1, 'Lần'],
        ['PENALTY_SUBMIT_MAX_DAY', 'Giới hạn lượt HS tự nộp ảnh phạt / ngày', 'num', 3, 1, 10, 1, 'Lượt'],
        ['PENALTY_STRICTNESS', 'Độ gắt AI chấm viết tay (1=Hợp lý, 2=Nghiêm khắc)', 'num', 1, 1, 2, 1, 'Mức']
      ]
    },
    {
      id: 'G4_BASIC_ITEMS', title: '4. 6 Vật Phẩm Học Tập & Upsale Nóng 2x', icon: 'fa-flask', color: '#2563eb',
      items: [
        ['ITM1_ON', 'Mở bán Gương Soi Đề', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['ITM1_COST', 'Giá Gương Soi Đề', 'num', 2400, 100, 20000, 100, 'Vàng'],
        ['ITM1_MAX_DAY', 'Max Gương Soi Đề / ngày', 'num', 3, 1, 20, 1, 'Cái'],
        ['ITM4_COST', 'Giá Bùa Ngưng Đọng (giữ thứ tự đề)', 'num', 4000, 500, 25000, 500, 'Vàng'],
        ['ITM2_ON', 'Mở bán Linh Đan Tập Trung 25p', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['ITM2_COST', 'Giá Linh Đan Tập Trung 25p', 'num', 5000, 500, 30000, 500, 'Vàng'],
        ['ELIXIR_MINS', 'Thời lượng hiệu lực Linh Đan Tập Trung', 'num', 25, 10, 60, 5, 'Phút'],
        ['ITM2_FARM_BONUS', 'Trần thưởng cộng thêm tối đa / bài (Linh Đan)', 'num', 3500, 500, 15000, 100, 'Vàng'],
        ['ITM3_ON', 'Mở bán Chuông Đỡ Phạt', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['ITM3_COST', 'Giá Chuông Đỡ Phạt (3 đòn Sổ Đen)', 'num', 1600, 100, 10000, 100, 'Vàng'],
        ['ITM3_HITS', 'Số đòn đỡ của Chuông Đỡ Phạt', 'num', 3, 1, 10, 1, 'Đòn'],
        ['ITM5_ON', 'Mở bán Thánh Chỉ Ân Xá (3 từ)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['ITM5_COST', 'Giá Thánh Chỉ Ân Xá', 'num', 5000, 500, 30000, 500, 'Vàng'],
        ['ITM5_WORDS', 'Số từ tạm xóa của Thánh Chỉ', 'num', 3, 1, 10, 1, 'Từ'],
        ['LOUPE_COST', 'Giá Kính Lúp Soi Chữ (dùng L1 & Sổ Đen)', 'num', 1200, 100, 5000, 100, 'Vàng'],
        ['STREAK_FIX_COST', 'Giá Bùa Vá Chuỗi Ngày', 'num', 1500, 200, 10000, 100, 'Vàng'],
        ['UPSALE_COMBO_COST', 'Giá Upsale nóng 2x: Giữ Chuỗi L1 trong thi', 'num', 4800, 500, 20000, 200, 'Vàng'],
        ['UPSALE_TIME_COST', 'Giá Upsale nóng 2x: Thêm 45 Giây trong thi', 'num', 4000, 500, 15000, 200, 'Vàng'],
        ['UPSALE_SHIELD_COST', 'Giá Upsale nóng 2x: Chuông Đỡ Phạt khẩn cấp', 'num', 3200, 300, 10000, 200, 'Vàng'],
        ['GHOST_REWARD', 'Thưởng trả bài Sổ Tay Thù Vặt đúng', 'num', 200, 0, 1000, 50, 'Vàng']
      ]
    },
    {
      id: 'G5_NGU_HANH', title: '5. 14 Bùa Ngũ Hành & 3 Tầng Bơm Xác Suất', icon: 'fa-yin-yang', color: '#b45309',
      items: [
        ['PVP_MASTER_ON', 'Bật toàn bộ Bùa Ngũ Hành & PvP', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['PVP_PROTECT_MIN_GOLD', 'Ví Bảo Hộ HS mới (<30kV miễn nhiễm PvP)', 'num', 30000, 5000, 100000, 1000, 'Vàng'],
        ['PVP_MIN_ATTACKER_GOLD', 'Ví tối thiểu để đi tấn công PvP', 'num', 10000, 1000, 50000, 1000, 'Vàng'],
        ['PVP_MAX_HITS_PROTECT', 'Số đòn mất Vàng/ngày bật Kim Thân Hộ Pháp 12h', 'num', 2, 1, 5, 1, 'Đòn'],
        ['PVP_SHIELD_AUTO_HOURS', 'Giờ Kim Thân Hộ Pháp tự động', 'num', 12, 6, 72, 6, 'Giờ'],
        ['PVP_PAIR_LOCK_HOURS', 'Giờ Khóa Cặp tách riêng PvP và 1v1', 'num', 24, 6, 168, 6, 'Giờ'],
        ['PVP_MAX_CAST_DAY', 'Trần ném bùa PvP / người / ngày', 'num', 5, 1, 15, 1, 'Lượt'],
        ['PVP_TAX_BURN_PCT', 'Thuế PvP/Phản Đòn/1v1 (100% vào Tụ Bảo Bồn)', 'num', 15, 5, 50, 5, '%'],
        ['PVP_HOCUS_PROTECT_SCORE', 'Điểm L1 đạt Kim Thân Học Bá 24h (0V)', 'num', 9.5, 8, 10, 0.5, 'Điểm'],
        ['PEACE_1D_COST', '[THỔ] Bùa Bình An 1N (2 Giáp · 70%)', 'num', 2500, 500, 20000, 500, 'Vàng'],
        ['PEACE_3D_COST', '[THỔ] Bùa Bình An 3N (3 Giáp · 75%)', 'num', 6000, 1000, 40000, 500, 'Vàng'],
        ['PEACE_7D_COST', '[THỔ] Bùa Bình An 7N (5 Giáp · 80% · VIP 1+)', 'num', 12000, 2000, 60000, 1000, 'Vàng'],
        ['SP_KIM1_ON', '[KIM] Bật Bùa Kim - Rút Vàng (1 Bùa Công duy nhất)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_KIM1_COST', '[KIM] Giá Bùa Kim - Rút Vàng (Tầng 1)', 'num', 2000, 500, 15000, 100, 'Vàng'],
        ['SP_KIM1_PCT', '[KIM] Tỷ lệ % ví đối thủ bị rút', 'num', 6, 2, 15, 1, '%'],
        ['SP_KIM1_MIN', '[KIM] Mức rút tối thiểu', 'num', 2500, 500, 10000, 100, 'Vàng'],
        ['SP_KIM1_MAX', '[KIM] Trần rút Tầng 1 (Phóng Thường)', 'num', 6000, 1000, 15000, 500, 'Vàng'],
        ['SP_BOOST2_COST', '[KIM] Phí Bơm Tầng 2 (Phá Giáp +35% xuyên)', 'num', 2000, 500, 15000, 500, 'Vàng'],
        ['SP_BOOST2_MAX', '[KIM] Trần rút Tầng 2 (Bơm Phá Giáp)', 'num', 8000, 2000, 20000, 500, 'Vàng'],
        ['SP_BOOST3_COST', '[KIM] Phí Bơm Tầng 3 (Kích Nổ +65% xuyên)', 'num', 4000, 1000, 20000, 500, 'Vàng'],
        ['SP_BOOST3_MAX', '[KIM] Trần rút Tầng 3 (Kích Nổ Xuyên)', 'num', 10000, 3000, 25000, 500, 'Vàng'],
        ['SP_BREAK_COST', '[KIM] Alias Phá Giáp (gộp Tầng 2 Bùa Rút Vàng)', 'num', 4000, 1000, 30000, 500, 'Vàng'],
        ['SP_KIM2_ON', '[KIM] Bật Bùa Kim - Phản Đòn (1 lần, max 2/N)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_KIM2_COST', '[KIM] Giá Bùa Kim - Phản Đòn (1 lần)', 'num', 2000, 500, 10000, 100, 'Vàng'],
        ['SP_KIM2_REFLECT', '[KIM] Phạt kẻ đánh khi dính Phản Đòn (-4k -> +3.4k & 600V Hũ)', 'num', 4000, 500, 15000, 200, 'Vàng'],
        ['SP_REFLECT7D_COST', '[KIM] Gói Phản Đòn 7N (4 lần · VIP 2+)', 'num', 16000, 3000, 80000, 1000, 'Vàng'],
        ['SP_KIM3_ON', '[KIM] Bật Bùa Kim - Nhân Điểm 10', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_KIM3_COST', '[KIM] Giá Bùa Kim - Nhân Điểm 10', 'num', 2000, 200, 10000, 100, 'Vàng'],
        ['SP_KIM3_MIN_SCORE', '[KIM] Điểm L1 kích hoạt Nhân Điểm 10', 'num', 9.0, 8, 10, 0.5, 'Điểm'],
        ['SP_KIM3_MAX_BONUS', '[KIM] Trần thưởng +15% Nhân Điểm 10', 'num', 2800, 500, 10000, 100, 'Vàng'],
        ['SP_MOC1_ON', '[MỘC] Bật Bùa Mộc - Học Chung 48h (max 1/tuần)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_MOC1_COST', '[MỘC] Giá Bùa Mộc - Học Chung 48h', 'num', 2000, 200, 10000, 100, 'Vàng'],
        ['SP_MOC1_HOURS', '[MỘC] Thời hạn Học Chung', 'num', 48, 24, 168, 12, 'Giờ'],
        ['SP_MOC1_BONUS', '[MỘC] Thưởng Vàng phụ Học Chung (V9 tặng +1 Rương)', 'num', 0, 0, 2000, 100, 'Vàng'],
        ['SP_MOC2_ON', '[MỘC] Bật Bùa Mộc - Cứu Bạn Sổ Đen (0 giảm VIP)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_MOC2_COST', '[MỘC] Giá Bùa Mộc - Cứu Bạn Sổ Đen', 'num', 2400, 200, 10000, 100, 'Vàng'],
        ['SP_MOC2_REFUND', '[MỘC] Hoàn thưởng Cứu Bạn', 'num', 0, 0, 2000, 100, 'Vàng'],
        ['SP_MOC3_ON', '[MỘC] Bật Mộc Linh Khai Ngục (cũ — tắt ở V9)', 'bool', 0, 0, 1, 1, 'ON/OFF'],
        ['SP_MOC3_COST', '[MỘC] Giá Mộc Linh Khai Ngục', 'num', 1200, 200, 5000, 100, 'Vàng'],
        ['SP_THUY1_ON', '[THỦY] Bật Bùa Thủy - Soi Mặt (chỉ soi thù địch)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_THUY1_COST', '[THỦY] Giá Bùa Thủy - Soi Mặt', 'num', 2000, 200, 10000, 100, 'Vàng'],
        ['SP_THUY1_HOURS', '[THỦY] Tầm quét mật án thù địch', 'num', 72, 24, 168, 12, 'Giờ'],
        ['SP_SPY_CHECK_COST', '[THỦY] Giá Bùa Thủy - Mật Thám (check lộ mặt)', 'num', 1600, 200, 10000, 200, 'Vàng'],
        ['SP_WIPE_TRACE_COST', '[THỦY] Phí Xóa Dấu 24h (trong Mật Thám)', 'num', 4000, 500, 20000, 500, 'Vàng'],
        ['SP_THUY2_ON', '[THỦY] Thiên Nhãn cũ (gộp vào Kính Lúp — tắt ở V9)', 'bool', 0, 0, 1, 1, 'ON/OFF'],
        ['SP_THUY2_COST', '[THỦY] Giá Thiên Nhãn cũ', 'num', 1200, 200, 8000, 100, 'Vàng'],
        ['SP_THUY2_USES', '[THỦY] Số lượt soi chữ', 'num', 3, 1, 10, 1, 'Lượt'],
        ['SP_THUY3_ON', '[THỦY] Bật Bùa Thủy - Hoãn Thuế 72h', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_THUY3_COST', '[THỦY] Giá Bùa Thủy - Hoãn Thuế 72h', 'num', 2000, 200, 8000, 100, 'Vàng'],
        ['SP_THUY3_HOURS', '[THỦY] Số giờ Hoãn Thuế Sổ Đen', 'num', 72, 24, 168, 24, 'Giờ'],
        ['SP_HOA1_ON', '[HỎA] Bật Bùa Hỏa - Thách Đấu 1v1 (0 giảm VIP)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_HOA1_COST', '[HỎA] Phí tham gia 1v1 Khối 7–9 (mỗi bên)', 'num', 3000, 500, 15000, 200, 'Vàng'],
        ['SP_HOA1_JOIN', '[HỎA] Phí nhận lời 1v1 Khối 7–9', 'num', 3000, 500, 15000, 200, 'Vàng'],
        ['SP_HOA1_PRIZE', '[HỎA] Giải thưởng người thắng 1v1 Khối 7–9 (900V vào Hũ)', 'num', 5100, 500, 25000, 100, 'Vàng'],
        ['SP_HOA1_G6_COST', '[HỎA] Phí Giao Lưu Đấu Trí 1v1 Khối 6 (mỗi bên)', 'num', 1000, 200, 5000, 100, 'Vàng'],
        ['SP_HOA1_WORDS', '[HỎA] Số từ thi đồng đề 1v1', 'num', 5, 3, 10, 1, 'Từ'],
        ['SP_HOA2_ON', '[HỎA] Bật Bùa Hỏa - Giữ Chuỗi L1', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_HOA2_COST', '[HỎA] Giá Bùa Hỏa - Giữ Chuỗi L1', 'num', 2400, 200, 10000, 100, 'Vàng'],
        ['SP_HOA3_ON', '[HỎA] Bật Bùa Hỏa - Loa Toàn Khối 48h', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_HOA3_COST', '[HỎA] Giá Bùa Hỏa - Loa Toàn Khối 48h', 'num', 7000, 500, 25000, 500, 'Vàng'],
        ['SP_HOA3_HOURS', '[HỎA] Thời gian ghim Loa Toàn Khối', 'num', 48, 6, 72, 6, 'Giờ'],
        ['SP_THO1_ON', '[THỔ] Bật Bùa Thổ - Ẩn Thân 72h (max 1/tuần)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_THO1_COST', '[THỔ] Giá Bùa Thổ - Ẩn Thân 72h', 'num', 9600, 1000, 30000, 400, 'Vàng'],
        ['SP_THO1_HOURS', '[THỔ] Thời hạn Ẩn Thân', 'num', 72, 24, 168, 12, 'Giờ'],
        ['SP_THO2_ON', '[THỔ] Bật Bùa Thổ - Hóa Hình 24h (vui thuần túy)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_THO2_COST', '[THỔ] Giá Bùa Thổ - Hóa Hình 24h', 'num', 2400, 200, 10000, 100, 'Vàng'],
        ['SP_THO2_HOURS', '[THỔ] Thời hạn Hóa Hình', 'num', 24, 6, 72, 6, 'Giờ'],
        ['SP_THO3_ON', '[THỔ] Bật Bùa Thổ - Thêm 45 Giây', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SP_THO3_COST', '[THỔ] Giá Bùa Thổ - Thêm 45 Giây', 'num', 2000, 200, 10000, 100, 'Vàng'],
        ['SP_THO3_ADD_SEC', '[THỔ] Số giây cộng thêm mỗi lần dùng', 'num', 45, 15, 120, 5, 'Giây']
      ]
    },
    {
      id: 'G6_VIP_PERKS', title: '6. VIP 30 Ngày, Flash Sale Max 35% & Đặc Quyền', icon: 'fa-crown', color: '#db2777',
      items: [
        ['VIP1_COST', '[VIP 1] Phí Ấn Tín Đồng (30 ngày · -25% Phí Kho)', 'num', 11000, 1000, 100000, 1000, 'Vàng'],
        ['VIP1_DISC_PCT', '[VIP 1] % Giảm giá Chợ Đen', 'num', 15, 5, 50, 5, '%'],
        ['VIP2_COST', '[VIP 2] Phí Kim Bài Bạc (30 ngày · -45% Phí Kho)', 'num', 25000, 5000, 150000, 1000, 'Vàng'],
        ['VIP2_DISC_PCT', '[VIP 2] % Giảm giá Chợ Đen', 'num', 25, 10, 60, 5, '%'],
        ['VIP3_COST', '[VIP 3] Phí Hoàng Kim Đế Vương (30 ngày · -65% Phí Kho)', 'num', 44000, 10000, 300000, 2000, 'Vàng'],
        ['VIP3_DISC_PCT', '[VIP 3] % Giảm giá Chợ Đen', 'num', 35, 15, 70, 5, '%'],
        ['FLASH_SALE_ON', 'Bật Giờ Vàng Flash Sale (max -35%, 0 cộng dồn VIP)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['FLASH_SALE_DISC_PCT', '% Giảm tối đa trong Giờ Vàng', 'num', 35, 10, 35, 5, '%'],
        ['AUCTION_MIN_BID', 'Giá khởi điểm Đấu Giá Kín cuối tháng', 'num', 20000, 5000, 200000, 5000, 'Vàng'],
        ['PERK_NICKNAME_COST', 'Đổi Biệt Danh Hoàng Cung 30 ngày', 'num', 18000, 2000, 100000, 1000, 'Vàng'],
        ['PERK_SEAT_COST', 'Chọn Chỗ Ngồi VIP 1 Tuần (VIP 1+)', 'num', 35000, 5000, 150000, 5000, 'Vàng'],
        ['PERK_PENALTY_HALF_COST', 'Giảm 50% dòng viết phạt (VIP 2+)', 'num', 50000, 10000, 250000, 5000, 'Vàng'],
        ['PERK_RESCUE_ALLY_COST', 'Cứu Bồ Đồng Đội -50% phạt (VIP 3)', 'num', 60000, 10000, 250000, 5000, 'Vàng']
      ]
    },
    {
      id: 'G7_BOSS_TET', title: '7. Boss Tụ Bảo Bồn 20k HP, Rương, Tết & BXH', icon: 'fa-gift', color: '#0284c7',
      items: [
        ['TET_EVENT_ON', 'BẬT / TẮT Không Khí & Sự Kiện Đón Tết', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['TET_END_ISO', '[TẾT] Ngày tự khóa Hái Lộc Tết (YYYY-MM-DD)', 'str', '2027-02-20', 0, 0, 0, 'ISO'],
        ['TET_FIREWORK_COST', '[TẾT] Pháo Hoa Khai Xuân 24h', 'num', 4000, 500, 20000, 500, 'Vàng'],
        ['TET_LIXI_COST', '[TẾT] Bao Lì Xì Gửi Tặng Bạn', 'num', 3000, 500, 20000, 500, 'Vàng'],
        ['TET_PEACE_COST', '[TẾT] Bùa Bình An Đầu Năm', 'num', 5000, 1000, 30000, 500, 'Vàng'],
        ['BOSS_WORLD_MAX_HP', '[BOSS] Máu Boss Tụ Bảo Bồn (chu kỳ 14 ngày)', 'num', 20000, 5000, 100000, 1000, 'HP'],
        ['BOSS_CYCLE_DAYS', '[BOSS] Số ngày tối đa 1 chu kỳ Boss', 'num', 14, 7, 30, 1, 'Ngày'],
        ['BOSS_USER_CAP_HP', '[BOSS] Trần công lao cá nhân (20% = 4.000 HP)', 'num', 4000, 1000, 20000, 500, 'HP'],
        ['BOSS_RAID_STD_COST', '[BOSS] Vé Thường (3 từ -> 1.400 HP)', 'num', 6000, 1000, 30000, 500, 'Vàng'],
        ['BOSS_RAID_VIP_COST', '[BOSS] Vé Đại Gia (5 từ -> 2.800 HP)', 'num', 11000, 2000, 50000, 500, 'Vàng'],
        ['BOSS_LOCK_MAX_HP', '[BOSS] Lớp khóa phụ (tương thích)', 'num', 5, 2, 20, 1, 'Lớp'],
        ['RAIN_ON', 'Bật Mưa Lì Xì Kiến Thức', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['RAIN_COST', 'Chi phí tung Mưa Lì Xì', 'num', 10000, 1000, 50000, 1000, 'Vàng'],
        ['RAIN_POOL', 'Tổng Vàng chia trong các phong bao', 'num', 7500, 500, 40000, 500, 'Vàng'],
        ['RAIN_PACKS', 'Số phong bao mỗi cơn mưa', 'num', 10, 3, 25, 1, 'Bao'],
        ['SOS_ON', 'Bật Bảng Tín Hiệu Cầu Cứu (SOS)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['SOS_MIN_BB', 'Số từ Hình Bộ tối thiểu để gọi SOS', 'num', 5, 2, 20, 1, 'Từ'],
        ['SOS_COOLDOWN_DAYS', 'Chu kỳ phát SOS trở lại', 'num', 7, 1, 30, 1, 'Ngày'],
        ['CHEST_ON', 'Bật Hệ Thống Rương & Chìa Khóa', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['KEY_ROYAL_COST', '[RƯƠNG] Giá 1 Chìa Khóa Rương', 'num', 2400, 500, 10000, 100, 'Vàng'],
        ['CHEST_DAILY_CAP', '[RƯƠNG] Trần Rương Chuyên Cần miễn phí', 'num', 5, 2, 15, 1, 'Rương'],
        ['CHEST_QUEST_CAP', '[RƯƠNG] Trần mặc định Rương Nhiệm Vụ', 'num', 5, 1, 25, 1, 'Rương'],
        ['CHEST_QUEST_CASH', '[RƯƠNG] Bán nhanh Rương Nhiệm Vụ không cần Chìa', 'num', 600, 100, 3000, 50, 'Vàng'],
        ['CHEST_VIP2_COST', '[RƯƠNG VIP] Rương Phú Hào (VIP 2+, max 2/N)', 'num', 9000, 2000, 30000, 500, 'Vàng'],
        ['CHEST_VIP2_MAX_DAY', '[RƯƠNG VIP] Tối đa Rương Phú Hào / ngày', 'num', 2, 1, 5, 1, 'Rương'],
        ['CHEST_VIP3_COST', '[RƯƠNG VIP] Siêu Rương Đế Vương (VIP 3, max 1/N)', 'num', 20000, 5000, 60000, 1000, 'Vàng'],
        ['CHEST_VIP3_MAX_DAY', '[RƯƠNG VIP] Tối đa Siêu Rương Đế Vương / ngày', 'num', 1, 1, 5, 1, 'Rương'],
        ['LOTTO_ON', 'Bật Kim Bảng Thiên Cơ Cuối Tuần (00-99)', 'bool', 1, 0, 1, 1, 'ON/OFF'],
        ['LOTTO_COST', 'Giá 1 Phiếu Ứng Thí Thiên Cơ', 'num', 1500, 100, 10000, 100, 'Vàng'],
        ['LOTTO_MAX_WEEK', 'Max Phiếu Thiên Cơ / HS / tuần', 'num', 3, 1, 10, 1, 'Phiếu'],
        ['LOTTO_POOL_PCT', '% tiền Phiếu chảy vào Quỹ Tụ Bảo Bồn', 'num', 60, 40, 90, 5, '%'],
        ['BXH_TOP1', 'Thưởng Phong Thần Top 1 (chống ăn đúp 4 bảng)', 'num', 8000, 500, 20000, 500, 'Vàng'],
        ['BXH_TOP23', 'Thưởng Phong Thần Top 2-3', 'num', 4000, 200, 15000, 200, 'Vàng'],
        ['BXH_TOP45', 'Thưởng Phong Thần Top 4-5', 'num', 2000, 100, 10000, 200, 'Vàng']
      ]
    }
  ];
  function toItemObj_(arr) { return { k: arr[0], n: arr[1], t: arr[2], d: arr[3], min: arr[4], max: arr[5], st: arr[6], u: arr[7] }; }
  function getFlatMeta_() {
    var map = {};
    GROUPS.forEach(function (g) { g.items.forEach(function (a) { var it = toItemObj_(a); map[it.k] = { group: g.id, item: it }; }); });
    return map;
  }
  function getDefaults() {
    var out = {};
    GROUPS.forEach(function (g) { g.items.forEach(function (a) { out[a[0]] = a[3]; }); });
    return out;
  }
  function clamp_(it, raw) {
    if (it.t === 'str' || it.t === 'text') {
      var s = String(raw === undefined || raw === null ? '' : raw).trim().slice(0, 40);
      return s || it.d;
    }
    var v = (it.t === 'bool') ? ((raw === true || raw === 1 || String(raw).toUpperCase() === 'TRUE' || String(raw).toUpperCase() === 'BẬT') ? 1 : 0) : parseFloat(raw);
    if (isNaN(v)) return it.d;
    return Math.max(it.min, Math.min(it.max, v));
  }
  function calcLotteryEV(rules) {
    var r = rules || getDefaults(), keyC = Math.max(1, parseFloat(r.KEY_ROYAL_COST) || 2400);
    var cashOutEv = 0.10 * 1200 + 0.01 * 6000;
    var cashOutVip3 = 0.03 * 6000;
    var pct = Math.round((cashOutEv / keyC) * 1000) / 10;
    var pctVip3 = Math.round((cashOutVip3 / keyC) * 1000) / 10;
    return { cost: keyC, expectedPayout: Math.round(cashOutEv), evPct: pct, evVip3Pct: pctVip3, houseEdgePct: Math.round((100 - pct) * 10) / 10, safe: Math.max(pct, pctVip3) <= 95 };
  }
  function writeGlobalRules_(mSS, rulesMap) {
    return CoreHub.withGradeLock('SANDBOX', function () {
      var ss = mSS || CoreHub.getMasterSS();
      var sh = ss.getSheetByName('Global_Rules') || ss.insertSheet('Global_Rules');
      var rows = [['Rule_ID', 'Group_ID', 'Ten_Thong_So', 'Loai', 'Gia_Tri', 'Don_Vi', 'Mac_Dinh']];
      GROUPS.forEach(function (g) {
        g.items.forEach(function (a) {
          var val = rulesMap[a[0]] !== undefined ? rulesMap[a[0]] : a[3];
          rows.push([a[0], g.id, a[1], a[2], val, a[7], a[3]]);
        });
      });
      var prevLast = sh.getLastRow();
      sh.getRange(1, 1, rows.length, 7).setValues(rows).setFontColor('#000000');
      if (prevLast > rows.length) sh.getRange(rows.length + 1, 1, prevLast - rows.length, 7).clearContent();
      sh.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#1e3a8a').setFontColor('#ffffff');
      sh.setFrozenRows(1);
      SpreadsheetApp.flush();
      try { CacheService.getScriptCache().put('S16_GLOBAL_RULES_V1', JSON.stringify(rulesMap), 600); } catch (e) {}
      return { count: rows.length - 1, version: 'V_' + Date.now() };
    }, 12000);
  }
  function seedDefaultRules(mSS) { return writeGlobalRules_(mSS, getDefaults()); }
  function saveRules(patchObj) {
    var cur = SchemaManager.readGlobalRules(true), meta = getFlatMeta_();
    Object.keys(patchObj || {}).forEach(function (k) { if (meta[k]) cur[k] = clamp_(meta[k].item, patchObj[k]); });
    var wr = writeGlobalRules_(CoreHub.getMasterSS(), cur);
    return { status: 'ok', version: wr.version, count: wr.count, rules: cur, ev: calcLotteryEV(cur), message: 'Đã lưu ' + wr.count + ' thông số động V9.0 — áp dụng tức thì cho cả 4 khối!' };
  }
  function resetRules() {
    var defs = getDefaults(), wr = writeGlobalRules_(CoreHub.getMasterSS(), defs);
    return { status: 'ok', version: wr.version, count: wr.count, rules: defs, ev: calcLotteryEV(defs), message: 'Đã khôi phục ' + wr.count + ' thông số về chuẩn V9.0 (10V = 1 VNĐ)!' };
  }
  function getAdminPayload() {
    var rules = SchemaManager.readGlobalRules(true);
    var uiGroups = GROUPS.map(function (g) { return { id: g.id, title: g.title, icon: g.icon, color: g.color, pending: !!g.pending, items: g.items.map(toItemObj_) }; });
    return { status: 'ok', count: Object.keys(rules).length, groups: uiGroups, rules: rules, ev: calcLotteryEV(rules) };
  }
  return { getDefaults: getDefaults, seedDefaultRules: seedDefaultRules, calcLotteryEV: calcLotteryEV, saveRules: saveRules, resetRules: resetRules, getAdminPayload: getAdminPayload };
})();
