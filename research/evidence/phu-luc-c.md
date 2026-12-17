# Phụ lục C — Thư viện nghĩa vụ mẫu (thư viện đóng băng, tag `dong-bang-15-12`)

Xuất ngày 17/12/2026 từ MIS, chỉ SELECT trên bảng thư viện. Dấu vân tay khớp 6/6 với `research/dong-bang/van-tay.json` (đóng băng 15/12/2026):
- 2 văn bản active;
- 129 entity: 64 đã duyệt, 12 chờ duyệt, 53 từ chối;
- 88 cạnh: 45 đã duyệt, 11 chờ duyệt, 32 từ chối.

Phạm vi: nghĩa vụ (`hanh_vi`) và mức thuế suất (`muc_thue`) đã duyệt của văn bản active. Có 31 mục (26 nghĩa vụ, 5 mức thuế suất), trùng đúng 31 mục trong `research/dong-bang/ket-qua-doanh-nghiep-a-ban2-gd3.json`.

| STT | Văn bản | Điều, khoản | Nghĩa vụ / mức thuế suất (tóm tắt ngắn) | Mã điều kiện | Điều kiện áp dụng (viết thành chữ) | Ngoại lệ |
|---|---|---|---|---|---|---|
| 1 | Luật QLT 108/2025/QH15 | Điều 8, khoản 1 | Chiếm đoạt hoặc sử dụng trái phép tiền thuế | C0 | C0 (phạm vi chung, đã xác nhận) | — |
| 2 | Luật QLT 108/2025/QH15 | Điều 8, khoản 2 | Cản trở công chức quản lý thuế thi hành công vụ | C0 | C0 (phạm vi chung, đã xác nhận) | — |
| 3 | Luật QLT 108/2025/QH15 | Điều 8, khoản 2 | Chống đối, trì hoãn, không cung cấp thông tin | C0 | C0 (phạm vi chung, đã xác nhận) | — |
| 4 | Luật QLT 108/2025/QH15 | Điều 8, khoản 2 | Cố tình không kê khai hoặc kê khai không đầy đủ | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 5 | Luật QLT 108/2025/QH15 | Điều 8, khoản 3 | Sử dụng mã số thuế của người khác trái quy định | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 6 | Luật QLT 108/2025/QH15 | Điều 8, khoản 4 | Bán hàng không lập hóa đơn và sử dụng hóa đơn giả | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 7 | Luật QLT 108/2025/QH15 | Điều 8, khoản 5 | Phát tán thông tin sai lệch | C0 | C0 (phạm vi chung, đã xác nhận) | — |
| 8 | Luật QLT 108/2025/QH15 | Điều 8, khoản 5 | Truy cập trái phép và phá hủy hệ thống thông tin | C0 | C0 (phạm vi chung, đã xác nhận) | — |
| 9 | Luật QLT 108/2025/QH15 | Điều 10, khoản 1 | Chấm dứt hiệu lực mã số thuế | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 10 | Luật QLT 108/2025/QH15 | Điều 10, khoản 1 | Đăng ký thuế lần đầu | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 11 | Luật QLT 108/2025/QH15 | Điều 10, khoản 1 | Khôi phục mã số thuế | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 12 | Luật QLT 108/2025/QH15 | Điều 10, khoản 1 | Thông báo khi tạm ngừng hoạt động, kinh doanh | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 13 | Luật QLT 108/2025/QH15 | Điều 10, khoản 1 | Thông báo thay đổi thông tin đăng ký thuế | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 14 | Luật QLT 108/2025/QH15 | Điều 10, khoản 2 | Thực hiện đăng ký thuế cùng với việc đăng ký doanh nghiệp, đăng ký hợp tác xã, đăng ký liên hiệp hợp tác xã, đăng ký tổ hợp tác, đăng ký hộ kinh doanh, đăng ký hoạt động, kinh doanh theo cơ chế một cửa liên thông | C2 | C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 15 | Luật QLT 108/2025/QH15 | Điều 10, khoản 3 | Thực hiện đăng ký thuế trực tiếp với cơ quan thuế | — | chưa có điều kiện | — |
| 16 | Luật QLT 108/2025/QH15 | Điều 27, khoản 2, điểm b | Phản ánh đầy đủ, trung thực giao dịch phát sinh | C6 | C6, cần chuyên môn: Tổ chức lập chứng từ điện tử | — |
| 17 | Luật QLT 108/2025/QH15 | Điều 27, khoản 3 | Đáp ứng điều kiện kỹ thuật, bảo đảm an toàn, bảo mật dữ liệu | C6 | C6, cần chuyên môn: Tổ chức cung cấp dịch vụ | — |
| 18 | Luật QLT 108/2025/QH15 | Điều 48, khoản 6 | Nộp dần tiền thuế nợ | C2; C6 | C6, cần chuyên môn: Điều kiện nộp dần: đề nghị của người nộp thuế và bảo lãnh của tổ chức tín dụng; C2: loại hình kinh doanh là doanh nghiệp, hộ kinh doanh hoặc cá nhân kinh doanh | — |
| 19 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 5, khoản 1 | Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện | C0; C2 | C2: kỳ tính thuế TNDN là năm tài chính khác năm dương lịch; C0 (phạm vi chung, đã xác nhận): Doanh nghiệp | — |
| 20 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 5, khoản 1 | Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính | C0 | C0 (phạm vi chung, đã xác nhận): Doanh nghiệp | — |
| 21 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 7, khoản 3 | Bù trừ lỗ vào thu nhập chịu thuế của các hoạt động sản xuất, kinh doanh | C0; C6 | C0 (phạm vi chung, đã xác nhận): Doanh nghiệp; C6, cần chuyên môn: Điều kiện có hoạt động sản xuất, kinh doanh bị lỗ | — |
| 22 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 7, khoản 4 | Xác định thu nhập chịu thuế từ hoạt động chuyển nhượng dự án đầu tư khoáng sản | C0 | C0 (phạm vi chung, đã xác nhận): Doanh nghiệp | — |
| 23 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 9, khoản 2 | Không được trừ các khoản chi | — | chưa gán mã C0–C7, chưa có điều kiện máy đọc: Phần chi phí được phép thu hồi vượt quá tỷ lệ quy định tại hợp đồng dầu khí được duyệt; trường hợp hợp đồng dầu khí không quy định về tỷ lệ thu hồi chi phí thì phần chi phí vượt trên mức do Chính phủ quy định không được tính vào chi phí được trừ; chưa gán mã C0–C7, chưa có điều kiện máy đọc: Phần chi trả lãi tiền vay tương ứng với phần vốn điều lệ còn thiếu; lãi tiền vay trong quá trình đầu tư đã được ghi nhận vào giá trị đầu tư; lãi vay để triển khai thực hiện các hợp đồng tìm kiếm, thăm dò và khai thác dầu khí; phần chi trả lãi tiền vay vốn sản xuất, kinh doanh của đối tượng không phải là tổ chức tín dụng vượt mức theo quy định của Bộ luật Dân sự; chưa gán mã C0–C7, chưa có điều kiện máy đọc: Tiền lương, tiền công của chủ doanh nghiệp tư nhân, chủ công ty trách nhiệm hữu hạn một thành viên do cá nhân làm chủ; thù lao trả cho sáng lập viên doanh nghiệp không trực tiếp tham gia điều hành sản xuất, kinh doanh; tiền lương, tiền công, các khoản hạch toán chi khác để chi trả cho người lao động nhưng thực tế không chi trả hoặc không có hóa đơn, chứng từ theo quy định của pháp luật | — |
| 24 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 10, khoản 1 | Mức thuế suất 20% thu nhập doanh nghiệp | C6 | C6, cần chuyên môn: Điều kiện ưu đãi thuế suất quy định tại Điều 13; C6, cần chuyên môn: Điều kiện trừ trường hợp quy định tại các khoản 2, 3 và 4 | — |
| 25 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 10, khoản 2 | Mức thuế suất 15% thu nhập doanh nghiệp | C1 | C1: doanh thu kỳ trước không quá 03 tỷ đồng | Bác bỏ: Đ18 k4 — Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất [mục ngoại lệ chưa có điều kiện] |
| 26 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 10, khoản 3 | Mức thuế suất 17% thu nhập doanh nghiệp | C1 | C1: doanh thu kỳ trước từ trên 03 tỷ đồng đến không quá 50 tỷ đồng | Bác bỏ: Đ18 k4 — Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất [mục ngoại lệ chưa có điều kiện] |
| 27 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 10, khoản 4, điểm b | Mức thuế suất 40% thu nhập doanh nghiệp | C6 | C6, cần chuyên môn: Ngưỡng diện tích mỏ từ 70% trở lên | — |
| 28 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 10, khoản 4, điểm b | Mức thuế suất 50% thu nhập doanh nghiệp | — | chưa có điều kiện | — |
| 29 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 11, khoản 1 | Tính số thuế thu nhập doanh nghiệp | — | chưa có điều kiện | — |
| 30 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 16, khoản 2 | Chuyển lỗ sang năm sau | C0 | C0 (phạm vi chung, đã xác nhận): Doanh nghiệp; chưa gán mã C0–C7, chưa có điều kiện máy đọc: Lỗ từ hoạt động chuyển nhượng dự án thăm dò, khai thác khoáng sản | — |
| 31 | Luật TNDN (VBHN 113/VBHN-VPQH) | Điều 18, khoản 4 | Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất | — | chưa có điều kiện | — |

Cách đọc bảng:
- **Cột "Nghĩa vụ / mức thuế suất":** tên mục trong thư viện (`entities.ten_entity`), không viết lại.
- **Cột "Điều kiện áp dụng" và "Ngoại lệ":** chỉ gồm cạnh và entity **đã duyệt**. Cạnh hoặc entity bị từ chối không đưa vào, vì S9 bỏ qua chúng. Không cạnh chờ duyệt nào nối vào 31 mục này: 11 cạnh chờ duyệt của thư viện đều nối vào mục chưa duyệt hoặc bị từ chối.
- **"C0 (phạm vi chung, đã xác nhận)"** là chủ thể hoặc mục đã được chuyên viên xác nhận `pham_vi = chung`.
- **"Chưa có điều kiện"** là mục không có cạnh điều kiện hay chủ thể nào đã duyệt.
- **"Chưa gán mã C0–C7, chưa có điều kiện máy đọc"** là điều kiện đã duyệt nhưng chưa được gán mã.
- **Nhãn giá trị:**
  - Loại hình kinh doanh: lấy từ `thuoc_tinh_ho_so.mo_ta`.
  - Doanh thu kỳ trước, kỳ tính thuế TNDN: `mo_ta` trên CSDL không có nhãn, nên lấy từ `lib/tuDienHoSo.ts` (từ điển v1; test `tuDienHoSo.test.ts` kiểm khớp với migration 010).
- **"[mục ngoại lệ chưa có điều kiện]":** mục làm ngoại lệ chưa có cạnh điều kiện hay chủ thể nào đã duyệt, và chưa xác nhận phạm vi chung.
