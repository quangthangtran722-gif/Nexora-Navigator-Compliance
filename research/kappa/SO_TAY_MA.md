# Sổ tay mã điều kiện C0–C7 cho lượt gán kappa (chốt 15/12/2026)

Dùng cho hai người gán độc lập (Task 19, kappa bản tối giản). Sổ tay **theo định nghĩa** của bộ mã, không theo cách thư viện đang dùng (chủ repo chốt 15/12; chỗ
thư viện lệch định nghĩa: `research/bao-cao/DANH_SACH_PHAT_HIEN.md` Q29). Thư viện đang đóng băng, không sửa theo sổ tay này.

Nguồn định nghĩa: `supabase/migrations/007_pham_vi_ma_dieu_kien.sql` (bảng `bo_ma_dieu_kien`); `lib/pipeline/ruleEngine.ts` `BO_MA_V1`;
`docs/mis/HE_THONG_DA_CHOT.md` §9.1 (bản nháp v1); `docs/mis/PLAN.md` N3.

## 1. Định nghĩa

Đơn vị gán: **một điều kiện** (phần điều kiện được đánh dấu trong câu nguyên văn). Gán đúng **một** mã.

| Mã | Tên | Gán khi | Hệ xử lý (để hiểu, không dùng để chọn mã) |
|---|---|---|---|
| C0 | Áp dụng mọi đối tượng của văn bản | Câu áp dụng cho mọi người nộp thuế / mọi doanh nghiệp thuộc phạm vi văn bản, không thêm điều kiện nào | Áp dụng, sau khi chuyên viên xác nhận phạm vi chung |
| C1 | Ngưỡng định lượng | Điều kiện là một ngưỡng số: số tiền, số người, tỷ lệ, số ngày / năm dùng làm ngưỡng | Máy đọc, trên khoảng hồ sơ (T1) |
| C2 | Phân loại dứt khoát | Điều kiện chia đối tượng thành nhóm rõ ràng: loại hình, phương pháp nộp thuế, kỳ tính thuế, loại thu nhập. **Lựa chọn tạo trạng thái kéo dài** (vd chọn năm tài chính khác năm dương lịch) là C2 | Máy đọc (T0 / T2) |
| C3 | Theo sự kiện | Một **sự kiện có ngày** kéo theo thời hạn: thành lập, thay đổi thông tin, chấm dứt, chuyển nhượng… "trong thời hạn N ngày kể từ ngày …" | Máy đọc (T3); hạn tính từ ngày sự kiện |
| C4 | Dẫn chiếu ra văn bản khác | "Theo quy định tại [điều, khoản] của [văn bản khác]", hoặc điều kiện nằm ở một văn bản khác (luật khác…). **Chỉ** dẫn chiếu ra văn bản khác | Không kết luận được đến khi văn bản đích được nạp |
| C5 | Giao văn bản dưới luật quy định | "Chính phủ / Bộ trưởng / cơ quan … quy định chi tiết / hướng dẫn …", **kể cả khi có số hiệu** nghị định, thông tư | Không kết luận được đến khi nghị định / thông tư được nạp |
| C6 | Thuật ngữ định tính | **Chỉ** khi điều kiện là một thuật ngữ định tính cần phán đoán chuyên môn ("hợp lý", "phù hợp", "có liên quan", "thực tế", "trung thực, cẩn trọng"…) | Không kết luận; cần chuyên môn |
| C7 | Điều kiện ngầm | Câu đọc riêng không thấy điều kiện; điều kiện **chỉ hiểu khi đọc tiêu đề chương, mục, tiêu đề Điều, hoặc câu dẫn của khoản** | Không kết luận khi đọc riêng câu |

## 2. Ba quy tắc gán và thứ tự ưu tiên

1. **Gán theo điều văn bản viết.** Không suy diễn điều văn bản không nói.
2. **Dẫn chiếu:** ra văn bản khác ("theo quy định tại … của [văn bản khác]") = **C4**. Giao Chính phủ / Bộ / cơ quan khác quy định chi tiết hoặc hướng dẫn = **C5**, kể cả
   khi nêu số hiệu văn bản.
3. **Chỉ hiểu khi đọc tiêu đề** chương, mục, Điều, hoặc câu dẫn của khoản = **C7**. Quy tắc 3 là **ngoại lệ của quy tắc 1**: khi điều kiện không nằm trong câu mà nằm ở
   tiêu đề / câu dẫn, gán C7 thay vì gán theo chữ trong câu.

**Thứ tự ưu tiên khi phân vân giữa hai mã:** C0 → C7 → C5 → C4 → C1 / C2 / C3 → C6.

## 3. Ví dụ mỗi mã

Ví dụ lấy từ thư viện nếu có; không có thì là **minh hoạ** (ghi rõ). Không ví dụ nào nằm trong mẫu 30 dòng.

| Mã | Ví dụ | Loại |
|---|---|---|
| C0 | 113 Đ5 k1: "Kỳ tính thuế thu nhập doanh nghiệp được xác định theo năm dương lịch hoặc năm tài chính do doanh nghiệp lựa chọn" — áp dụng mọi doanh nghiệp | thật, thư viện (`a20cd1d3`) |
| C1 | 113 Đ10 k2: "doanh nghiệp có tổng doanh thu năm **không quá 03 tỷ đồng**" | thật, thư viện (`7305423f`) |
| C2 | 113 Đ5 k1: "Trường hợp **doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch** thì thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện" — lựa chọn tạo trạng thái kéo dài | thật, thư viện (`8b3717cd`) |
| C3 | Luật Doanh nghiệp Đ30 k2: đăng ký thay đổi "trong thời hạn 10 ngày **kể từ ngày có thay đổi**" | **minh hoạ** (không có trong thư viện) |
| C4 | Luật Doanh nghiệp Đ8 k1: kinh doanh "ngành, nghề đầu tư kinh doanh có điều kiện" — danh mục nằm ở Luật Đầu tư | **minh hoạ** |
| C5 | 113 Đ4 k14a: "có tổng doanh thu năm **từ mức quy định của Chính phủ** trở xuống được miễn thuế" | **minh hoạ** (văn bản thật, không có trong thư viện) |
| C6 | Luật Doanh nghiệp Đ13 k1 a: thực hiện quyền, nghĩa vụ "một cách **trung thực, cẩn trọng, tốt nhất**" | **minh hoạ** |
| C7 | Luật Doanh nghiệp Đ127 k7 (Chương V — Công ty cổ phần): "Công ty phải đăng ký thay đổi cổ đông … trong thời hạn 24 giờ" — câu không ghi "công ty cổ phần", điều kiện nằm ở tên chương | **minh hoạ** |

## 4. Không gán

- Dẫn chiếu hoặc ngoại lệ **trong cùng văn bản** ("trừ trường hợp quy định tại khoản 2 Điều này", "quy định tại Điều 13 của Luật này"): **loại khỏi mẫu**. Hệ mô hình
  những quan hệ này bằng cạnh, không bằng mã.

## 5. Lượt gán 15/12 (Task 19)

- Mẫu: `research/kappa/mau-30.json` — 30 điều kiện (15 Luật 108/2025/QH15, 15 VBHN 113/VBHN-VPQH), lấy nguyên văn từ `research/van-ban/luat-108-2025-QH15.txt`
  và `vbhn-113-tndn.txt` (đã kiểm 15/12: 18/19 chunk thư viện khớp từng dòng với hai file; 108 Điều 53 chỉ khác dòng chữ ký). Không có dạng, không có mã.
- Mỗi dòng đạt 6 phép kiểm bằng code (cột `kiem`): phần điều kiện nằm trong câu; câu và câu dẫn nằm trong văn bản; câu không nằm trong chunk nào của
  thư viện; không trùng trích dẫn của 129 entity (mọi trạng thái); phần điều kiện không chứa dẫn chiếu nội bộ (M1).
- 26 dòng tính kappa (xáo trộn, ID Q01–Q13, N01–N13) + 4 dòng -LT để cuối (Q14-LT, Q15-LT, N14-LT, N15-LT).
- File gán và file tính kappa không nằm trong repo (gửi qua Downloads). Tab MAU thêm cột "Câu dẫn của khoản" và ghép tiêu đề Điều vào cột vị trí, vì quy tắc 3
  cần người gán đọc được tiêu đề Điều và câu dẫn.
- Khoá đáp án (dạng a–h, lý do chọn): `research/kappa/KHOA_DAP_AN.md`, **chỉ commit sau khi hai người gán xong**.

## 6. Quyết định chốt 15/12 (vết)

| # | Câu hỏi | Chốt |
|---|---|---|
| M1 | Dẫn chiếu trong cùng văn bản | Loại khỏi mẫu; C4 chỉ = dẫn chiếu ra văn bản khác |
| M2 | C4 và C5 chồng nhau | "Chính phủ / Bộ … quy định chi tiết / hướng dẫn" = C5 kể cả có số hiệu; "theo quy định tại [điều, khoản] của [văn bản khác]" = C4 |
| M3 | C6 | Chỉ thuật ngữ định tính cần phán đoán (thư viện dùng rộng hơn: Q29) |
| M4 | C2 hay C3 | Lựa chọn tạo trạng thái kéo dài = C2; sự kiện có ngày kéo theo thời hạn = C3 |
| M5 | Phạm vi C7 | Tiêu đề chương, mục, tiêu đề Điều, câu dẫn của khoản |
