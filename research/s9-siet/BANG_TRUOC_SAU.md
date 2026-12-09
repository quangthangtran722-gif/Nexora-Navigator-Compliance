# Bước 2: bảng trước / sau khi siết điều kiện rỗng nghĩa (9/12)

Chạy lại: `node scripts/research/siet-s9.mjs --so-sanh` (đọc `truoc.json`, `sau.json` cùng thư mục). Chụp lại từ MIS: `--nhan truoc` / `--nhan sau`
(chỉ đọc; cần `.env.mis.local`). `truoc.json` commit riêng (`21c1903`) trước khi sửa engine.

- **Giả định:** coi 108 và 113 như `active` (cả hai còn draft); 30 mục kết luận đã duyệt; ngày đánh giá 2026-12-09.
- **Hồ sơ:** H1 doanh nghiệp, doanh thu ≤ 3 tỷ; H2 doanh nghiệp, > 50 tỷ; H3 mọi trường trống.
- **Quy tắc mới** (`lib/pipeline/ruleEngine.ts`, `rongNghia`; test `tests/rongNghia.test.ts`): điều kiện máy đọc đúng với **mọi** lựa chọn của từ điển là "rỗng nghĩa". Nó luôn thỏa, kể cả khi trường trống,
  và ở bước 5 được coi như chủ thể C0: nghĩa vụ "có điều kiện" mà chỉ có loại này nối vào → cần bổ sung, `thu_vien_chua_du`.

**Hai thay đổi, không phải một:**

1. **Đúng mục đích (siết):** 5 nghĩa vụ Luật 108 "có điều kiện" (Đ10 k1 ×4, Đ10 k2): **áp dụng → cần bổ sung (`thu_vien_chua_du`)** ở mọi hồ sơ. Số "áp dụng" của H1, H2: **15 → 10**, khớp dự đoán KHUNG §12.
2. **Hệ quả đi kèm (nới, chỉ ở hồ sơ để trống loại hình):** 5 nghĩa vụ phạm vi **"chung"** đã khóa (Đ10 k1 "Đăng ký thuế lần đầu", Đ48 k6, Đ8 k2–k4 ×3) có chủ thể C2 rỗng nghĩa: H3 **cần bổ sung (`ho_so_thieu`) → áp dụng**.
   Trước đây hệ hỏi loại hình, nhưng mọi câu trả lời đều cho "áp dụng". H1, H2 không đổi. Trong 5 mục này có **Đ48 k6 "Nộp dần tiền thuế nợ", đã ghi là dương tính giả theo nguyên văn** (Q5, PHIEN_KE_TOAN ‡):
   với hồ sơ để trống, lỗi đó giờ lộ ra thay vì bị che bởi câu hỏi thừa.
3. **TNDN (113): không mục nào đổi.** Cổng 2 tỷ / 80 tỷ (H1 so H2) vẫn **0** khác biệt trước và sau.

| Văn bản | Điều khoản | Mục | H1_dn_2ty trước → sau | H2_dn_80ty trước → sau | H3_trong trước → sau |
|---|---|---|---|---|---|
| 108/2025/QH15 | Điều 10, khoản 1 | **Chấm dứt hiệu lực mã số thuế** | **AD → CBS (thu_vien_chua_du)** | **AD → CBS (thu_vien_chua_du)** | **CBS (ho_so_thieu) → CBS (thu_vien_chua_du)** |
| 108/2025/QH15 | Điều 10, khoản 1 | **Đăng ký thuế lần đầu** | AD | AD | **CBS (ho_so_thieu) → AD** |
| 108/2025/QH15 | Điều 10, khoản 1 | **Khôi phục mã số thuế** | **AD → CBS (thu_vien_chua_du)** | **AD → CBS (thu_vien_chua_du)** | **CBS (ho_so_thieu) → CBS (thu_vien_chua_du)** |
| 108/2025/QH15 | Điều 10, khoản 1 | **Thông báo khi tạm ngừng hoạt động, kinh doanh** | **AD → CBS (thu_vien_chua_du)** | **AD → CBS (thu_vien_chua_du)** | **CBS (ho_so_thieu) → CBS (thu_vien_chua_du)** |
| 108/2025/QH15 | Điều 10, khoản 1 | **Thông báo thay đổi thông tin đăng ký thuế** | **AD → CBS (thu_vien_chua_du)** | **AD → CBS (thu_vien_chua_du)** | **CBS (ho_so_thieu) → CBS (thu_vien_chua_du)** |
| 108/2025/QH15 | Điều 10, khoản 2 | **Thực hiện đăng ký thuế cùng với việc đăng ký doanh nghiệp, đăng ký hợp tác xã, đăng ký liên hiệp hợp tác xã, đăng ký tổ hợp tác, đăng ký hộ kinh doanh, đăng ký hoạt động, kinh doanh theo cơ chế một cửa liên thông** | **AD → CBS (thu_vien_chua_du)** | **AD → CBS (thu_vien_chua_du)** | **CBS (ho_so_thieu) → CBS (thu_vien_chua_du)** |
| 108/2025/QH15 | Điều 10, khoản 3 | Thực hiện đăng ký thuế trực tiếp với cơ quan thuế | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 108/2025/QH15 | Điều 27, khoản 2, điểm b | Phản ánh đầy đủ, trung thực giao dịch phát sinh | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) |
| 108/2025/QH15 | Điều 27, khoản 3 | Đáp ứng điều kiện kỹ thuật, bảo đảm an toàn, bảo mật dữ liệu | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) |
| 108/2025/QH15 | Điều 48, khoản 6 | **Nộp dần tiền thuế nợ** | AD | AD | **CBS (ho_so_thieu) → AD** |
| 108/2025/QH15 | Điều 8, khoản 1 | Chiếm đoạt hoặc sử dụng trái phép tiền thuế | AD | AD | AD |
| 108/2025/QH15 | Điều 8, khoản 2 | Cản trở công chức quản lý thuế thi hành công vụ | AD | AD | AD |
| 108/2025/QH15 | Điều 8, khoản 2 | Chống đối, trì hoãn, không cung cấp thông tin | AD | AD | AD |
| 108/2025/QH15 | Điều 8, khoản 2 | **Cố tình không kê khai hoặc kê khai không đầy đủ** | AD | AD | **CBS (ho_so_thieu) → AD** |
| 108/2025/QH15 | Điều 8, khoản 3 | **Sử dụng mã số thuế của người khác trái quy định** | AD | AD | **CBS (ho_so_thieu) → AD** |
| 108/2025/QH15 | Điều 8, khoản 4 | **Bán hàng không lập hóa đơn và sử dụng hóa đơn giả** | AD | AD | **CBS (ho_so_thieu) → AD** |
| 108/2025/QH15 | Điều 8, khoản 5 | Phát tán thông tin sai lệch | AD | AD | AD |
| 108/2025/QH15 | Điều 8, khoản 5 | Truy cập trái phép và phá hủy hệ thống thông tin | AD | AD | AD |
| 113/VBHN-VPQH | Điều 10, khoản 1 | Mức thuế suất 20% thu nhập doanh nghiệp | CBS (can_chuyen_mon, thu_vien_chua_du) | CBS (can_chuyen_mon, thu_vien_chua_du) | CBS (can_chuyen_mon, thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 10, khoản 2 | Mức thuế suất 15% thu nhập doanh nghiệp | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 10, khoản 3 | Mức thuế suất 17% thu nhập doanh nghiệp | KAD | KAD | CBS (ho_so_thieu) |
| 113/VBHN-VPQH | Điều 10, khoản 4, điểm b | Mức thuế suất 40% thu nhập doanh nghiệp | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) |
| 113/VBHN-VPQH | Điều 10, khoản 4, điểm b | Mức thuế suất 50% thu nhập doanh nghiệp | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 11, khoản 1 | Tính số thuế thu nhập doanh nghiệp | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 16, khoản 2 | Chuyển lỗ sang năm sau | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 5, khoản 1 | Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 5, khoản 1 | Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 7, khoản 3 | Bù trừ lỗ vào thu nhập chịu thuế của các hoạt động sản xuất, kinh doanh | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) | CBS (can_chuyen_mon) |
| 113/VBHN-VPQH | Điều 7, khoản 4 | Xác định thu nhập chịu thuế từ hoạt động chuyển nhượng dự án đầu tư khoáng sản | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |
| 113/VBHN-VPQH | Điều 9, khoản 2 | Không được trừ các khoản chi | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) | CBS (thu_vien_chua_du) |

Mục đổi kết luận ở ít nhất một hồ sơ: 10/30
H1_dn_2ty: trước {"ap_dung":15,"chua_du_thong_tin":14,"khong_ap_dung":1} · sau {"ap_dung":10,"chua_du_thong_tin":19,"khong_ap_dung":1}
H2_dn_80ty: trước {"ap_dung":15,"chua_du_thong_tin":14,"khong_ap_dung":1} · sau {"ap_dung":10,"chua_du_thong_tin":19,"khong_ap_dung":1}
H3_trong: trước {"ap_dung":5,"chua_du_thong_tin":25} · sau {"ap_dung":10,"chua_du_thong_tin":20}
