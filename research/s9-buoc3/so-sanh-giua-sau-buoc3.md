| Văn bản | Điều khoản | Mục | H1_dn_2ty trước → sau | H2_dn_80ty trước → sau | H3_trong trước → sau | H4_dn_20ty trước → sau |
|---|---|---|---|---|---|---|
| 108/2025/QH15 | Điều 48, khoản 6 | **Nộp dần tiền thuế nợ** | **CBS (thu_vien_chua_du) → CBS (can_chuyen_mon)** | **CBS (thu_vien_chua_du) → CBS (can_chuyen_mon)** | **CBS (thu_vien_chua_du) → CBS (can_chuyen_mon)** | **CBS (thu_vien_chua_du) → CBS (can_chuyen_mon)** |
| 113/VBHN-VPQH | Điều 10, khoản 2 | **Mức thuế suất 15% thu nhập doanh nghiệp** | CBS (thu_vien_chua_du) | **CBS (thu_vien_chua_du) → KAD** | **CBS (thu_vien_chua_du) → CBS (ho_so_thieu)** | **CBS (thu_vien_chua_du) → KAD** |
| 113/VBHN-VPQH | Điều 10, khoản 3 | Mức thuế suất 17% thu nhập doanh nghiệp | KAD | KAD | CBS (ho_so_thieu) | CBS (thu_vien_chua_du) |

Mục đổi kết luận ở ít nhất một hồ sơ: 2/3

### 108/2025/QH15 Điều 48, khoản 6 — Nộp dần tiền thuế nợ
- buoc3-giua:
  - dieu_kien ← "Điều kiện nộp dần: đề nghị của người nộp thuế và bảo lãnh của tổ chức tín dụng" [cạnh cho_duyet, đầu kia cho_duyet]
  - ap_dung_cho ← "Người nộp thuế" [cạnh da_duyet, đầu kia da_duyet, C2, {"gia_tri":["doanh_nghiep","ho_kinh_doanh","ca_nhan_kinh_doanh"],"toan_tu":"in","thuoc_tinh":"loai_hinh_kinh_doanh"}]
- buoc3-sau:
  - dieu_kien ← "Điều kiện nộp dần: đề nghị của người nộp thuế và bảo lãnh của tổ chức tín dụng" [cạnh da_duyet, đầu kia da_duyet, C6]
  - ap_dung_cho ← "Người nộp thuế" [cạnh da_duyet, đầu kia da_duyet, C2, {"gia_tri":["doanh_nghiep","ho_kinh_doanh","ca_nhan_kinh_doanh"],"toan_tu":"in","thuoc_tinh":"loai_hinh_kinh_doanh"}]

### 113/VBHN-VPQH Điều 10, khoản 2 — Mức thuế suất 15% thu nhập doanh nghiệp
- buoc3-giua:
  - dieu_kien ← "Ngưỡng doanh thu không quá 03 tỷ đồng/năm" [cạnh cho_duyet, đầu kia cho_duyet]
  - ngoai_le_bac_bo ← "Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất" [cạnh cho_duyet, đầu kia cho_duyet]
- buoc3-sau:
  - dieu_kien ← "Ngưỡng doanh thu không quá 03 tỷ đồng/năm" [cạnh da_duyet, đầu kia da_duyet, C1, {"gia_tri":"den_3_ty","toan_tu":"eq","thuoc_tinh":"khoang_doanh_thu_ky_truoc"}]
  - ngoai_le_bac_bo ← "Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất" [cạnh da_duyet, đầu kia da_duyet]

### 113/VBHN-VPQH Điều 10, khoản 3 — Mức thuế suất 17% thu nhập doanh nghiệp
- buoc3-giua:
  - dieu_kien ← "Ngưỡng doanh thu từ trên 03 tỷ đồng đến không quá 50 tỷ đồng/năm" [cạnh da_duyet, đầu kia da_duyet, C1, {"gia_tri":"tren_3_den_50_ty","toan_tu":"eq","thuoc_tinh":"khoang_doanh_thu_ky_truoc"}]
  - ngoai_le_bac_bo ← "Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất" [cạnh cho_duyet, đầu kia cho_duyet]
- buoc3-sau:
  - dieu_kien ← "Ngưỡng doanh thu từ trên 03 tỷ đồng đến không quá 50 tỷ đồng/năm" [cạnh da_duyet, đầu kia da_duyet, C1, {"gia_tri":"tren_3_den_50_ty","toan_tu":"eq","thuoc_tinh":"khoang_doanh_thu_ky_truoc"}]
  - ngoai_le_bac_bo ← "Không áp dụng ưu đãi thuế cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất" [cạnh da_duyet, đầu kia da_duyet]
H1_dn_2ty: trước {"ap_dung":9,"chua_du_thong_tin":20,"khong_ap_dung":1} · sau {"ap_dung":9,"chua_du_thong_tin":21,"khong_ap_dung":1}
H2_dn_80ty: trước {"ap_dung":9,"chua_du_thong_tin":20,"khong_ap_dung":1} · sau {"ap_dung":9,"chua_du_thong_tin":20,"khong_ap_dung":2}
H3_trong: trước {"ap_dung":9,"chua_du_thong_tin":21} · sau {"ap_dung":9,"chua_du_thong_tin":22}
H4_dn_20ty: trước {"ap_dung":9,"chua_du_thong_tin":21} · sau {"ap_dung":9,"chua_du_thong_tin":21,"khong_ap_dung":1}
