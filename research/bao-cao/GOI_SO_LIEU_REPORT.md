# Gói số liệu cho nhóm viết report (15/12/2026) — file duy nhất gửi nhóm

Trợ lý soạn từ file **đã commit** trong repo (chỉ đọc repo; không đọc CSDL, không sửa code). Mỗi số có đường dẫn nguồn. Không có nguồn thì ghi
**chưa có**, không ước lượng. Đây là tài liệu kỹ thuật cho nhóm, không phải câu văn report (nhóm tự viết theo quy định dùng AI của môn).

Quy ước: AD = áp dụng, CBS = cần bổ sung thông tin, KAD = không áp dụng. `tvcd` = `thu_vien_chua_du`, `ccm` = `can_chuyen_mon`, `hst` = `ho_so_thieu`.
Các con số trong `research/evidence/f-numbers.md` vẫn là nguồn chính; file này chỉ gom lại theo từng mục report và bổ sung số từ 13/12 đến 15/12 (đóng băng).

## 0. Mục report → phần nào trong file này

Đánh số theo Google Doc "REPORT MIS".

| Mục report | Phần trong file này |
|---|---|
| 4.3 Bộ mã điều kiện C0–C7 | §2 (ví dụ thật cho từng mã) |
| 4 / 6.6 Đóng băng | §6 (tag, dấu vân tay, thư viện lúc đóng băng, hệ chỉ dùng phần đã duyệt) |
| 5 Kết quả: lỗi đã sửa, danh sách phát hiện | §4 (lỗi đã sửa; Q17–Q28) |
| 5.5 Trước / dự đoán / sau | §1 (gồm số trên Doanh nghiệp A; thử nghiệm SME là dòng 1c) |
| 4.4 Bộ mã: chỗ thư viện lệch định nghĩa; kappa | §4b (Q29); kappa: `research/kappa/KET_QUA_KAPPA.md` (26 dòng, kappa 0,692; đoạn nháp 4.4, 7.4, Phụ lục B.2) |
| 5.6 Góp ý doanh nghiệp theo 2 đợt | §7 (đợt 1 = P2; đợt 2 **không thực hiện**) |
| 6.1 Chi phí: giờ làm | §5 (giờ theo lịch sử commit, có cách tính và giới hạn) |
| 6.3 Lộ trình | §8 (hướng dẫn thực hiện, chỉ mockup ngoài hệ); email phòng ban: `DANH_SACH_PHAT_HIEN.md` §12 |
| 6.6 Kiểm soát | §3 (các kiểm soát) + §6 (đóng băng) |
| 7.2 Giao diện / trải nghiệm | §4c (F5 — đề xuất) |
| 7.4 Hạn chế, hướng phát triển | §4b (các mục Q xếp 7.4), §4c (mục không mang mã Q), §8, §9 (danh sách "chưa có") |

---

## 1. Bảng 5.5 — trước can thiệp, dự đoán, sau can thiệp

### 1a. Trước can thiệp (động cơ cũ, prod, chụp 9/11/2026 10:58 giờ VN, commit `9c62ff2`)

| Số đo | Giá trị | Nguồn |
|---|---|---|
| Tất định câm: nghĩa vụ kết luận mà không có điều kiện đã xác nhận | **18/25 = 72,0%** (Luật 108 18/18, TT 77 0/7) | `research/baseline/SUMMARY.md` (bảng đối chiếu §13.1); `f-numbers.md` §3 Đ4 |
| Δ (số tập nghĩa vụ "áp dụng" khác nhau) | **2** khi tính lại trên thư viện lúc chụp; **4** theo lượt đã lưu (3 DN quét khi văn bản khác còn active) | `research/baseline/SUMMARY.md` §4a, §4b và ghi chú cuối file |
| 250 cặp DN × nghĩa vụ (tính lại) | AD 208 · KAD 35 · CBS 7 | `research/baseline/SUMMARY.md` §4b |
| Tỉ lệ cần bổ sung | **0/203** dòng trong bảng `diagnostics` (lưu); động cơ có tính 7/253 = 2,8% nhưng **không lưu** (hồ sơ không có phòng khớp) | `research/baseline/SUMMARY.md` §5 |
| Trường hồ sơ S9 dùng | 2 (`domains`, `nganh`) / 23 trường thu qua form | `research/baseline/SUMMARY.md` bảng đối chiếu + ghi chú |
| Chất lượng đề xuất LLM "56 / 10 / 34" | **Không đếm lại được** (bảng `cards` bị 002 xóa). Dùng số thay thế ở `g-findings-map.md` §1 | `research/baseline/SUMMARY.md` dòng 159; `research/evidence/g-findings-map.md` §1 |

### 1b. Dự đoán (ghi trước khi đo, không sửa sau)

| Dự đoán | Ghi lúc (commit) | Đo lúc | Kết quả so với dự đoán | Nguồn |
|---|---|---|---|---|
| Khung trước / sau của khâu duyệt (M1–M6), "điền 17/11, trước entity đầu tiên" | `439cc3c`, 17/11/2026 10:52 | lượt sau, 17/11 | Đ2 thời gian duyệt dự đoán 60 s: **sai** (trung vị 19,8 s); Đ7 M3: **đúng** | `research/bao-cao/KHUNG_TRUOC_SAU.md` §5, §9; `f-numbers.md` §1 |
| Cổng 2 tỷ / 80 tỷ: số nghĩa vụ khác nhau > 0 | PLAN / CLAUDE.md §8 (cổng cứng) | 9/12, **mô phỏng** | **0: sai** (Q10) | `research/s9-siet/BANG_TRUOC_SAU.md`; `f-numbers.md` §3 Q10 |
| Doanh nghiệp A, gd1 và gd2 (31 mục) | `758f805`, 13/12/2026 14:36 (hồ sơ A tạo 22:26:51 cùng ngày) | 13/12 tối | gd1 lệch 0/31; gd2 lệch 0/31 | `research/dong-bang/du-kien-doanh-nghiep-a.json`; `research/dong-bang/KET_QUA_BUOC4.md` §1, §2 |
| Doanh nghiệp A, gd3 sau phiên mở rộng 113 Đ5 k1 (gd3a trước khi trả lời, gd3b sau khi trả lời "Năm dương lịch") | `4a19e0b`, 13/12/2026 22:57 (phiên mở rộng tối 14/12) | 14/12 | gd3a lệch 0/31 (hồ sơ A cũ); gd3b lệch 0/31 (hồ sơ bản 2) | `research/dong-bang/du-kien-doanh-nghiep-a-gd3.json`; `docs/mis/PHIEN_MO_RONG_14_12.md` "Diễn biến tối 14/12" |
| Cột "Dự đoán sau" ở bảng chỉ số §14.4 | **chưa có**: cột đang để trống trong file | – | – | `docs/mis/HE_THONG_DA_CHOT.md` §14.4 |

### 1c. Sau can thiệp — Doanh nghiệp A (doanh nghiệp thật, ẩn danh), thư viện 108 + 113, 31 mục

| Giai đoạn | Hồ sơ | AD | CBS (`tvcd` / `ccm` / `hst`) | KAD | So dự kiến | Nguồn |
|---|---|---|---|---|---|---|
| gd1, sau đăng ký (từ nhật ký lượt `44b7617a`) | A cũ `334b5614` | 9 | 22 (14 / 6 / 2) | 0 | lệch 0/31 | `research/dong-bang/ket-qua-doanh-nghiep-a-gd1.json`; `KET_QUA_BUOC4.md` §1 |
| gd2, sau khi trả lời doanh thu (trên 3 đến 50 tỷ) | A cũ | 9 | 21 (15 / 6 / 0) | 1 (mức 15%) | lệch 0/31 | `ket-qua-doanh-nghiep-a-gd2.json`; `KET_QUA_BUOC4.md` §2 |
| gd3a, sau phiên mở rộng, trước khi trả lời kỳ tính thuế | A cũ | 9 | 21 (14 / 6 / 1) | 1 | lệch 0/31 | `ket-qua-doanh-nghiep-a-gd3a-lan2.json` (bản `…-gd3a.json` chụp trước lượt đối chiếu lại: **không dùng**) |
| Lần nhập nhầm 21:31 ("Năm tài chính khác") | A cũ | 10 | 20 (14 / 6 / 0) | 1 | lệch 1/31 so với gd3b: do **nhập sai**, S9 tính lại khớp | `ket-qua-doanh-nghiep-a-chon-nham-21h31.json`; `doi-chieu-…-chon-nham-21h31.json`; `PHIEN_MO_RONG_14_12.md` |
| gd1 bản 2, sau đăng ký (từ nhật ký lượt `3483df1a`) | **bản 2 `0c883f8b`** | 9 | 21 (13 / 6 / 2) | 1 (Đ5 k1) | chưa có dự kiến riêng cho giai đoạn này (script so với gd1 của A cũ → lệch 1/31 do thư viện đổi) | `ket-qua-doanh-nghiep-a-ban2-gd1.json` |
| **gd3 (hồ sơ tham chiếu đóng băng)** | **bản 2** | **9** | **20 (14 / 6 / 0)** | **2** (Đ5 k1, mức 15%) | **lệch 0/31** so với gd3b | `ket-qua-doanh-nghiep-a-ban2-gd3.json`; `KET_QUA_BUOC4.md` §5; `HO_SO_DOANH_NGHIEP_A.md` §6 |

Kiểm soát bù Q22 (tính lại S9 từ hồ sơ đang lưu, so từng dòng):

| Lần | Kết quả | Nguồn |
|---|---|---|
| A cũ, gd2 | 31/31 dòng khớp kết luận và vết | `research/dong-bang/doi-chieu-doanh-nghiep-a-gd2.json`; `KET_QUA_BUOC4.md` §3 |
| Bản 2, gd3 | **0 lệch kết luận, 0 lệch vết / 31**; 30 dòng `diagnostics` (Đ5 k1 KAD ngay từ đăng ký nên không có dòng — S9 không tạo dòng mới cho KAD) | `research/dong-bang/doi-chieu-doanh-nghiep-a-ban2-gd3.json`; `PHIEN_MO_RONG_14_12.md` |

Đọc kèm khi viết:
- Tỉ lệ cần bổ sung sau can thiệp trên hồ sơ tham chiếu: sau đăng ký 21/31; sau khi trả lời câu hỏi bổ sung 20/31, **0** mục còn lý do `hst`. Trước can thiệp: 0/203 dòng lưu.
  Hai số không cùng mẫu (10 hồ sơ mẫu × 25 nghĩa vụ trên prod với 1 doanh nghiệp × 31 mục trên MIS): đặt cạnh nhau, không tính chênh lệch.
- Cả 9 mục AD thuộc Q17 (Điều 8 Luật 108, lệnh cấm) hoặc Q18 (đăng ký thuế lần đầu): `KET_QUA_BUOC4.md` §2.
- Trên màn hình, bộ lọc "Không áp dụng" của bản 2 hiện **1** mục, không phải 2 (lý do ở dòng kiểm soát bù trên).
- **Chưa có:** Δ trên hồ sơ thật (chỉ có 1 doanh nghiệp); cổng 2 tỷ / 80 tỷ trên hồ sơ thật (Q10 vẫn là số mô phỏng); tất định câm sau can thiệp (không có file đếm);
  D(S) và phân bố C0–C7 trên toàn thư viện (HE_THONG §14.4 ghi "Chưa đo"); tỉ lệ từ chối theo câu ("Không muốn trả lời"): bản 2 không có trường nào để trống
  (`thuoc_tinh_trong` = {}, `PHIEN_MO_RONG_14_12.md`), một hồ sơ thì không ra tỉ lệ.

---

## 2. Bảng 4.3 — ví dụ thật cho từng mã C0–C7

Mã, tên và điều kiện máy đọc lấy từ vết lượt đối chiếu của hồ sơ bản 2 (`research/dong-bang/ket-qua-doanh-nghiep-a-ban2-gd3.json`, phần `nhat_ky_luot_filter`).
Trích dẫn ngắn lấy từ toàn văn trong repo: `research/van-ban/vbhn-113-tndn.txt`, `research/van-ban/luat-108-2025-QH15.txt`.

| Mã | Ví dụ trong thư viện | Điều kiện / cờ | Trích nguyên văn (ngắn) | Kết luận trên bản 2 |
|---|---|---|---|---|
| C0 | Chủ thể "Doanh nghiệp" (`a20cd1d3`) của 113 Đ5 k1 | `pham_vi = chung` | "Kỳ tính thuế thu nhập doanh nghiệp được xác định theo năm dương lịch hoặc năm tài chính do doanh nghiệp lựa chọn" (113 Đ5 k1) | Không thêm điều kiện |
| C1 | "Ngưỡng doanh thu không quá 03 tỷ đồng/năm" (`7305423f`) → mức thuế suất 15% | `khoang_doanh_thu_ky_truoc eq den_3_ty` | "doanh nghiệp có tổng doanh thu năm không quá 03 tỷ đồng" (113 Đ10 k2) | Sai → mức 15% KAD |
| C1 | "Ngưỡng doanh thu từ trên 03 tỷ đồng đến không quá 50 tỷ đồng/năm" (`d006189a`) → mức 17% | `khoang_doanh_thu_ky_truoc eq tren_3_den_50_ty` | "từ trên 03 tỷ đồng đến không quá 50 tỷ đồng" (113 Đ10 k3) | Đúng; mức 17% vẫn CBS `tvcd` vì ngoại lệ bác bỏ (entity 113 Đ18 k4 `31db6037`) chưa xác định |
| C2 | "Doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch" (`8b3717cd`), chuyên viên thêm 14/12, HA duyệt → "Thông báo với cơ quan thuế…" (113 Đ5 k1) | `ky_tinh_thue_tndn eq nam_tai_chinh_khac` | "Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch thì thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện." | Sai (năm dương lịch) → KAD |
| C2 (rỗng nghĩa) | Chủ thể "Người nộp thuế" (`52417810`, 108 Đ48 k6) và chủ thể 108 Đ10 k2 (`a391d688`) | `loai_hinh_kinh_doanh in [doanh_nghiep, ho_kinh_doanh, ca_nhan_kinh_doanh]`, đúng với mọi lựa chọn → `rong_nghia` | (108 Đ10 k2) "Doanh nghiệp, hợp tác xã, …" | Không phân biệt hồ sơ (Đ3, Q5) |
| C3 | **Report dùng ví dụ minh hoạ, ghi rõ không có trong thư viện đã duyệt** (không điều kiện C3 nào trong vết 31 mục của bản 2 hay file đã commit khác) | – | – | – |
| C4 | **Report dùng ví dụ minh hoạ, ghi rõ không có trong thư viện đã duyệt.** Lưu ý: dẫn chiếu "ưu đãi về thuế suất quy định tại Điều 13" của 113 Đ10 k1 đang mang mã **C6**, không phải C4 (dòng C6 dưới) | – | – | – |
| C5 | **chưa có trong thư viện đã duyệt**. Ví dụ ở khâu **chọn lát** (bị loại khỏi lát vì C5): 113 Đ4 k14a | – | "có tổng doanh thu năm từ mức quy định của Chính phủ trở xuống được miễn thuế" (113 Đ4 k14a) | Không nạp (`research/lat-tndn/vbhn-113.md` mục "Loại vì C5"; Q3) |
| C6 | "Điều kiện nộp dần: đề nghị của người nộp thuế và bảo lãnh của tổ chức tín dụng" (`36d09f4b`) → "Nộp dần tiền thuế nợ" (108 Đ48 k6) | cờ không hình thức hóa | "trong thời gian thư bảo lãnh có hiệu lực" (108 Đ48 k6) | CBS `ccm` |
| C6 | "Điều kiện ưu đãi thuế suất quy định tại Điều 13" (`60c51337`) → mức 20% (113 Đ10 k1) | cờ không hình thức hóa | "đối tượng được ưu đãi về thuế suất quy định tại Điều 13 của Luật này" (113 Đ10 k1) | CBS |
| C6 | "Ngưỡng diện tích mỏ từ 70% trở lên" (`cf92c53c`) → mức 40% (113 Đ10 k4 b) | cờ không hình thức hóa | "các mỏ có từ 70% diện tích được giao trở lên" (113 Đ10 k4 b) | CBS |
| C6 | Chủ thể 113 Đ18 k1 ("theo phương pháp kê khai", AND nhiều vế): **gán C6, không phải C2** | – | "áp dụng đối với doanh nghiệp thực hiện chế độ kế toán, hóa đơn, chứng từ và nộp thuế theo phương pháp kê khai" (113 Đ18 k1) | Nguồn mã: `DANH_SACH_PHAT_HIEN.md` §11 (bảng Q25); tài liệu thiết kế từng dạy sai là C2 (Q8, nhật ký #30) |
| C7 | **Report dùng ví dụ minh hoạ, ghi rõ không có trong thư viện đã duyệt** | – | – | – |

Đọc kèm: vết bản 2 còn 4 điều kiện **chưa phân loại**, nhóm `chua_xac_nhan` (3 ở 113 Đ9 k2, 1 ở 113 Đ16 k2) → S9 xếp "chưa xác định" (CLAUDE.md §5 bước 3). Bộ mã là bản
nháp v1, phân bố mã là của một người duyệt, chưa có độ tin cậy liên người gán (`research/bao-cao/PHAM_VI_VA_PHUONG_PHAP.md` dòng 20–25).

---

## 3. Mục 6.6 — các kiểm soát đã có

| Kiểm soát | Cơ chế | Số đo / trạng thái | Nguồn |
|---|---|---|---|
| Quy tắc hai người (người duyệt ≠ người tạo) | `approve_relationship` (PT403); điều kiện thêm tay: trigger `entity_truoc_khi_them`, `entity_bon_mat` (012) | Test: `008`, `buoc3_canh`, `012` (20 ca). **Giới hạn:** ép theo **tài khoản**, không theo người (Q16, H7) | `research/evidence/e-security.md` §4 |
| LLM không ghi thẳng vào thư viện | trigger `entities_guard_trang_thai_duyet`, `rel_guard_trang_thai_duyet`; 4 hàm `approve_*` đòi `auth.uid()` | `approvals`: 181 dòng, 0 dòng thiếu người duyệt (10/12) | `e-security.md` §2, §4 |
| Trích dẫn nguyên văn | `lib/pipeline/grounding.ts` (LLM); trigger 012 (thêm tay) | `grounding.test.ts`; `012` | `e-security.md` §4 |
| RLS | Bật trên mọi bảng | **18/18 bảng**, 40 chính sách, 11 hàm `security definer` (0 thiếu `search_path` cố định) (10/12) | `e-security.md` §2; `f-numbers.md` §5 |
| Quyền theo cột | UPDATE chỉ cấp theo cột cho `authenticated` | Bảng cột ở `e-security.md` §2 là trạng thái **10/12, trước 013** (chưa có `ly_do`, `ngay_danh_gia`) | `e-security.md` §2; `supabase/migrations/013_quyen_cap_nhat_ly_do.sql` |
| Quét quyền sau mỗi migration | `has_function_privilege('anon', …)` | Hàm `anon` gọi được: 12 → 11 → 0 (11/11) → 0 (2/12) → 0 (10/12); quét đủ 9/9 dòng khớp; dòng 9 = 3 do nền tảng, **không sửa được** | `e-security.md` §3; `f-numbers.md` §5 Đ8 |
| Migration 013 (Q21) | Cấp UPDATE (`ly_do`, `ngay_danh_gia`) cho `authenticated`; sửa lỗi 403 khi đối chiếu lại | commit `2c6eded` 13/12 21:39; test `supabase/tests/013_kiem_thu.sql` 9 ca (local: bỏ quyền thì ca 02 lỗi, có 013 thì 9/9) | `DANH_SACH_PHAT_HIEN.md` §10 Q21 |
| Q22 + biện pháp bù | Hạn chế: S9 ghi bằng JWT khách hàng nên khách sửa được kết luận của chính mình (4 thao tác làm được, kiểm trên cụm local). **Không sửa trước 23/12.** Bù: `dong-bang.mjs --doi-chieu` tính lại và so từng dòng; `--tu-kiem` bắt 4/4 sửa giả | Bản 2: 0 lệch / 31. Giới hạn: phát hiện **sau** khi sửa, không chặn | `DANH_SACH_PHAT_HIEN.md` §10 Q22; mục 1c ở trên |
| Dấu vân tay đóng băng | `dong-bang.mjs` `vanTay`: băm 6 phần thư viện (`van_ban`, chunk, entity, cạnh, bộ mã, từ điển); `--kiem` so trước mỗi lần tập / demo | Ghi 15/12/2026 11:10 giờ VN, tag `dong-bang-15-12` (commit `4cab741`): 6 phần, 129 entity, 88 cạnh, 8 mã, 32 trường; kiểm ngay sau: khớp 6/6, hồ sơ bản 2 lệch 0/31. Sau tag chỉ nhận landing + tài liệu đến hết 22/12, mỗi lần push kiểm lại | `research/dong-bang/van-tay.json`; `docs/mis/DONG_BANG.md`; `scripts/research/dong-bang.mjs` |
| Luồng duyệt A / B (010) | `luong`, `vai_duyet`, `chuyen_luong`, nhật ký chặn | 0 tài khoản vai cơ học trên MIS → hạn chế có nhưng **chưa được dùng**; lệch luồng (E3) không đo được (H3) | `e-security.md` §5 |
| Gói Supabase Free (và Vercel Free) | – | **Không sao lưu tự động**; khôi phục dữ liệu MIS **chưa thử**; schema dựng lại được từ migration (0 khác biệt, 10/12); nhật ký nền tảng giữ 1 ngày (H9) | `e-security.md` §6; `g-findings-map.md` §5 (H9, dòng 6.8) |

---

## 4. Mục 5 — lỗi đã sửa, và danh sách Q17–Q28

### 4a. Lỗi đã sửa (có commit)

| Lỗi | Sửa | Commit | Nguồn |
|---|---|---|---|
| Đối chiếu lại bị **403** ("permission denied for table diagnostics"): 009 thêm cột mà không cấp UPDATE; bộ test không có ca "đối chiếu lại dưới JWT" (Q21) | Migration **013** + test 9 ca | `2c6eded` (13/12 21:39) | `DANH_SACH_PHAT_HIEN.md` §10 Q21; `supabase/migrations/013_quyen_cap_nhat_ly_do.sql` |
| Loại hình hiện "Doanh nghiep" không dấu ở `/tong-quan`: nhãn lựa chọn ngoài từ điển v1 rơi về nhãn dự phòng | Nhãn vào code (`lib/nhanLuaChon.ts`) | `c596437` (13/12 22:18) | thông điệp commit; **chưa có** mục riêng trong `DANH_SACH_PHAT_HIEN.md` |
| `/tong-quan` tràn ngang ở màn 375 px (ô lưới thiếu `min-w-0`), phát hiện khi kiểm PR #7 | `min-w-0` cho ô lưới | `b425757` (14/12 11:15, Ngọc) | thông điệp commit; `docs/mis/KE_HOACH_9-14_12.md` §0b dòng 7 |
| Q4: "có điều kiện" bị đọc thành "mọi doanh nghiệp" trong S9 | Có test | `a48fbe9` (2/12) | `g-findings-map.md` §4 Q4 |
| Q5: điều kiện đúng với mọi lựa chọn ra "áp dụng" | Siết S9: H1/H2 AD 15 → 10 | `c8d5ec1` (9/12) | `research/s9-siet/BANG_TRUOC_SAU.md`; `f-numbers.md` §3 |

### 4b. Q17–Q29

| Mã | Nội dung (một dòng) | Xếp mục | Trạng thái | Nguồn |
|---|---|---|---|---|
| Q17 | Lệnh cấm Điều 8 Luật 108 hiện thành "Áp dụng: <hành vi bị cấm>"; 8/8 mục AD ở mọi hồ sơ | 5.8 (cùng Q13) | Giao diện hiện kèm tiêu đề Điều; không sửa mục đã khóa | `DANH_SACH_PHAT_HIEN.md` §8 |
| Q18 | 108 Đ10 k1 "Đăng ký thuế lần đầu" và Đ10 k2 trùng nội dung, hai kết luận khác nhau; nghĩa vụ một lần đã hoàn thành vẫn AD | 7.4 | Ghi lại, không sửa | §9 |
| Q19 | Tên entity 113 Đ18 k4 sai nghĩa ("ưu đãi thuế" thay vì "thuế suất 15%, 17%"), đã duyệt nguyên tên | 7.4 | Trong thư viện đã khóa | §9 |
| Q20 | Khối "Căn cứ pháp lý" lọc theo trạng thái nguồn, không theo trạng thái cạnh; 0 ca lọt trên màn kết quả | 6.6 + 7.4 | Sửa sau 23/12 | §9 |
| Q21 | Đối chiếu lại bị 403 | 6.6 + 7.4 | **Đã sửa** (013) | §10 |
| Q22 | Khách hàng tự sửa được kết luận của chính mình (S9 ghi bằng JWT) | 6.6 + 7.4 | Không sửa trước 23/12; có kiểm soát bù | §10 |
| Q23 | Bốn quan sát: căn cứ là mảnh câu; "mục k" thay vì "điểm k"; dòng thu gọn chỉ có badge; `/tong-quan` hiện 22 và 17 cho cùng "cần bổ sung" | 7.4 | Ghi lại | §10 |
| Q24 | Câu trả lời phần 2 (doanh thu) không sửa được sau khi lưu | 7.4 | Không làm trước 23/12 | §10 |
| Q25 | Doanh nghiệp cung cấp đủ 9 trường, hệ dùng 1 (13/12) → **2/9** từ 14/12 | 7.4 | Ghi lại | §11 |
| Q26 | "Trả lời ngay" hiện ở mọi mục CBS, kể cả mục không có gì để trả lời | 7.4 | Sửa sau đóng băng (KE_HOACH S4) | §13 |
| Q27 | Câu báo "còn 0 nghĩa vụ cần bổ sung thông tin" ngay trên "Cần bổ sung thông tin (20)" | 7.4 | Sửa sau đóng băng (KE_HOACH S3) | §14 |
| Q28 | Bộ lọc "Không áp dụng" của bản 2 hiện 1 mục trong khi S9 kết luận 2: mục không áp dụng ngay lúc đăng ký không được lưu thành dòng | 7.4 | Ghi lại | §16 |
| Q29 | Thư viện dùng C6 làm "rổ chung" cho điều kiện không có trường hồ sơ (mỏ 70%, tổ chức cung cấp dịch vụ, Đ18 k1, dẫn chiếu Điều 13), lệch định nghĩa C6; ví dụ C3 ở HE_THONG §9.1 ngược thư viện (113 Đ5 k1 = C2) | 4.4 + 7.4 | Ghi lại; không sửa thư viện (đóng băng) | §17 |

Sửa sau đóng băng S1 (`/canh`), S2 (`/hop-thu`): `docs/mis/KE_HOACH_9-14_12.md` mục "Sửa sau đóng băng".

### 4c. Mục khác xếp 7.2 / 7.4 (không mang mã Q)

| Mục | Nội dung | Xếp mục | Trạng thái | Nguồn |
|---|---|---|---|---|
| Đợt 2 góp ý doanh nghiệp | **Không thực hiện** — doanh nghiệp không sắp xếp được thời gian; chỉ có góp ý đợt 1 | 5.6 + 7.4 | Đã chốt (chủ repo báo 15/12) | `research/phan-hoi-nguoi-dung.md` P2, dòng "Cập nhật 15/12" |
| F5 | 3 dòng giải thích lý do "cần bổ sung" — **đề xuất**, **chưa kiểm với người dùng**. Hệ hiện chỉ có nhãn một cụm cho 3 lý do (`lib/copy.ts` dòng 237–239) | 7.2 + 7.4 | Đề xuất; không làm trong giai đoạn đóng băng (luật DONG_BANG: không đổi màn hình app) | Chủ repo báo 15/12; repo **chưa có** mô tả F5 |
| Hướng dẫn thực hiện | Mockup ngoài hệ, chưa được doanh nghiệp duyệt | 6.3 + 7.4 | Xem §8 | `DANH_SACH_PHAT_HIEN.md` §15 |
| Email cho phòng ban | Thiết kế đã đánh giá, hoãn | 6.3 + 7.4 | Hoãn | `DANH_SACH_PHAT_HIEN.md` §12 |

---

## 5. Mục 6.1 — số giờ làm ước theo lịch sử commit

| Người (tài khoản git) | Commit | Phiên | Giờ ước (ngưỡng 2 giờ) | Ngày có commit |
|---|---|---|---|---|
| Chủ repo (`quangthangtran722-gif`, gộp 1 commit tên "Trần Quang Thắng") | 98 | 24 | **27,2** | 14 |
| Ngọc (`rosangoc`) | 35 | 6 | **7,9** | 5 |
| Cả nhóm (giờ trùng nhau tính một lần) | 133 | 26 | **31,9** | 14 |

Độ nhạy theo ngưỡng: 1 giờ → cả nhóm 31,3 giờ; 3 giờ → 36,6 giờ.

**Cách tính** (trợ lý chạy 15/12, có thể chạy lại):
1. Lấy commit **không phải merge** trên `mis/rebuild` từ điểm tách khỏi `main` (`git merge-base main mis/rebuild` = `9c62ff2`):
   `git log --no-merges --format="%at|%an" 9c62ff2..mis/rebuild`. Khoảng thời gian: 9/11/2026 11:14 → 14/12/2026 22:09 (giờ VN), commit cuối `9798413`.
2. Xếp commit của từng người theo giờ. Hai commit cách nhau ≤ 2 giờ thuộc cùng một phiên.
3. Giờ một phiên = (giờ commit cuối − giờ commit đầu) + 0,5 giờ cho phần làm trước commit đầu tiên.
4. Cộng các phiên. Dòng "cả nhóm" gộp mọi commit trước khi chia phiên, nên giờ hai người làm cùng lúc chỉ tính một lần.

**Giới hạn (phải ghi kèm khi dùng):**
- Đây là **giờ có commit**, không phải công sức. Không tính: đọc luật, phiên duyệt (3/12, 7/12, 11/12, 14/12), họp, viết báo cáo ngoài repo, việc không commit.
  Chỉ 14/36 ngày có commit: commit thường gom việc nhiều ngày.
- **133/138 commit** trên nhánh có dòng `Co-Authored-By: Claude`: phần lớn commit do trợ lý AI soạn trong phiên của chủ repo. Giờ ở đây là giờ phiên làm việc có AI, không
  tách được giờ người với giờ máy.
- HA không có commit nào trên nhánh: việc duyệt ghi ở CSDL (`approvals`), không ở git. Giờ của HA: **chưa có**.
- Ngưỡng 2 giờ và 0,5 giờ là quy ước của trợ lý, không có chuẩn; bảng độ nhạy ở trên.

---

## 6. Đóng băng (mục 4 / 6.6)

| | Giá trị | Nguồn |
|---|---|---|
| Tag | `dong-bang-15-12` (annotated), đặt 15/12/2026 khoảng 11:11 giờ VN | `docs/mis/DONG_BANG.md` |
| Commit của tag | `4cab741` (commit `van-tay.json`); code app cuối cùng `0a9c4f0` (bỏ ô "N câu trả lời") | `docs/mis/DONG_BANG.md` |
| Dấu vân tay thư viện | 6 phần (văn bản, chunk, entity, cạnh, bộ mã, từ điển). **Khớp 6/6** cả hai lần kiểm: 11:10 (trước tag) và 11:12 (sau khi commit tài liệu `c2efb09` build xong) | `research/dong-bang/van-tay.json`; `docs/mis/DONG_BANG.md` |
| Hồ sơ tham chiếu bản 2 (`0c883f8b`) | **0 lệch kết luận, 0 lệch vết / 31** cả hai lần (30 dòng `diagnostics`, xem Q28) | `docs/mis/DONG_BANG.md`; `research/dong-bang/doi-chieu-doanh-nghiep-a-ban2-gd3.json` |
| Văn bản | 2, cả hai `active`: 108/2025/QH15, 113/VBHN-VPQH; 19 chunk | `research/dong-bang/van-tay.json` (`van_ban_trang_thai`, `dem`) |
| Entity | **129**: 64 đã duyệt, 12 chờ duyệt, 53 từ chối | `van-tay.json` (`dem_trang_thai_duyet`) |
| Cạnh | **88**: 45 đã duyệt, 11 chờ duyệt, 32 từ chối | `van-tay.json` (`dem_trang_thai_duyet`) |
| Bộ mã điều kiện | **8** mã (C0–C7) | `van-tay.json` (`dem`) |
| Từ điển hồ sơ | **32** trường | `van-tay.json` (`dem`) |
| Luật sau đóng băng (đến hết 22/12) | Chỉ nhận landing (PR của Ngọc) và tài liệu trong `docs/`, `research/`; sau mỗi lần push / merge chạy `--kiem --khach 0c883f8b-…` | `docs/mis/DONG_BANG.md` |

**Hệ chỉ dùng phần đã duyệt** — trợ lý đối chiếu code ngày 15/12 trước khi ghi câu này:
- S9 chỉ kết luận trên nghĩa vụ và mức thuế `da_duyet` thuộc văn bản `active` (`lib/pipeline/filterDomain.ts`, khoảng dòng 180–190: `.eq("trang_thai_duyet", "da_duyet")`,
  `.eq("chunk.van_ban.trang_thai", "active")`). 12 entity chờ duyệt và 53 entity từ chối không bao giờ là đối tượng kết luận.
- Nội dung điều kiện, chủ thể, ngoại lệ chỉ được đọc khi entity đã duyệt (`lib/pipeline/ruleEngine.ts` `dungThuVien`, khoảng dòng 430–455). Entity hoặc cạnh **từ chối**
  bị bỏ qua (`ruleEngine.ts` khoảng dòng 192, 307).
- **Đọc đúng:** mục **chờ duyệt** nối vào một nghĩa vụ đã duyệt **không bị bỏ qua**: S9 không dùng nội dung của nó nhưng xếp nghĩa vụ đó "cần bổ sung, lý do
  `thu_vien_chua_du`" (`ruleEngine.ts` khoảng dòng 197–199, 308). Tức phần chưa duyệt không tạo ra kết luận "áp dụng" hay "không áp dụng", nhưng làm kết luận dừng ở
  "cần bổ sung". Không viết "phần chưa duyệt không ảnh hưởng gì".
- Thư viện bị khóa bằng **script kiểm** (dấu vân tay), không bằng khóa cứng trong CSDL (`docs/mis/KE_HOACH_9-14_12.md` §5 mục 1).

## 7. Góp ý doanh nghiệp đợt 1 (mục 5.6) — chép từ P2

Chép nguyên từ `research/phan-hoi-nguoi-dung.md` mục P2 (không sửa chữ):

| | |
|---|---|
| Người phản hồi | Kế toán của doanh nghiệp thử nghiệm — người ngoài nhóm |
| Nguồn | HA chuyển lại, 6/12 (chủ repo kể lại 14/12) |
| Cách xem | [điền sau] |
| Nội dung (theo lời chủ repo kể lại, **chưa phải nguyên văn**) | Đề xuất tách mỗi nghĩa vụ thành việc cụ thể: làm gì, mẫu nào, nộp ở đâu, đính kèm gì. Ví dụ: đăng ký thuế lần đầu, đăng ký phương pháp khấu hao TSCĐ, thuế điện tử, các mẫu kê khai / báo cáo |
| Lời nguyên văn | [chủ repo điền sau khi hỏi HA] |
| Đang làm | **Không làm trong hệ** (chủ repo chốt 14/12, không chốt nhật ký #35). Thiết kế đã đánh giá, hoãn: `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §15. Nhóm làm **mockup ngoài hệ** cho một mục ("Thông báo thay đổi thông tin đăng ký thuế") để hỏi ý kiến kế toán |
| Trạng thái | Chờ lời nguyên văn; chờ ý kiến kế toán về mockup |

- **Ngày:** repo ghi **6/12/2026** (đúng như `phan-hoi-nguoi-dung.md`); report đang ghi **13/12**. **Còn lệch, nhóm cần chốt** một ngày trước khi nộp. (P1 trong
  cùng file mới là ngày 13/12, có thể là nguồn của chỗ lệch — chưa kiểm.)
- **Viết được** (sau khi có lời nguyên văn): kế toán của doanh nghiệp thử nghiệm đề xuất tách mỗi nghĩa vụ thành việc cụ thể (mẫu biểu, nơi nộp, hồ sơ đính kèm); đề xuất
  nằm ngoài ranh giới hệ đã chốt (không hướng dẫn cách thực hiện nghĩa vụ); nhóm ghi vào hướng phát triển. **Không viết:** "người dùng cần hướng dẫn", "hệ thống sẽ hướng
  dẫn thực hiện", hay câu nào ngụ ý mockup là một phần của hệ. Một số ví dụ (khấu hao TSCĐ, thuế điện tử) không thuộc lát văn bản đã nạp — không suy ra thư viện thiếu sót.
- **Đợt 2:** **không thực hiện — doanh nghiệp không sắp xếp được thời gian; chỉ có góp ý đợt 1** (chủ repo báo 15/12; `phan-hoi-nguoi-dung.md` P2, "Cập nhật
  15/12"). Xếp thêm 7.4 (§4c). Không viết "doanh nghiệp đánh giá…" cho đợt 2. Phản hồi P1 (13/12, căn cứ quá ngắn, muốn xem nguyên văn): cùng file, mục P1.

## 8. Hướng dẫn thực hiện (mục 6.3, 7.4) — tóm tắt §15

**Chỉ là mockup ngoài hệ.** Không có dòng code, bảng hay dữ liệu nào trong Veritax. Nhóm làm mockup cho một mục (108 Đ10 k1 "Thông báo thay đổi thông tin đăng ký
thuế", `b488cfb2`). Nguồn: `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §15.

**Trạng thái mockup (chủ repo báo 15/12):**

| | |
|---|---|
| Bản cuối | Xong 15/12 |
| Đã kiểm | **Chỉ đối chiếu với văn bản luật**: 35 đoạn, 0 lệch, 28/28 nguồn. File đối chiếu: **chưa có trong repo** |
| Chưa kiểm | **Chưa được doanh nghiệp duyệt** (đợt 2 không thực hiện, §7). **Chưa kiểm khả năng đọc**: có khối dài do chép nguyên văn |
| Nguồn tra | HA, có dùng AI hỗ trợ; HA đối chiếu văn bản gốc — **chờ HA xác nhận** |

**Viết được:** mockup ngoài hệ, nội dung đối chiếu nguyên văn văn bản luật (35 đoạn, 0 lệch). **Không viết:** "kế toán / doanh nghiệp đã duyệt", "dễ đọc", "đã kiểm
với người dùng", hay câu nào ngụ ý mockup là một phần của Veritax. Khi viết phần dùng AI, ghi đúng như HA xác nhận.

- **Đã xét:** mỗi nghĩa vụ nhóm Điều 10 Luật 108 có khối "hướng dẫn thực hiện" (mẫu biểu, kênh nộp, thời hạn, hồ sơ đính kèm), nội dung nhóm biên soạn từ TT 90/2026/TT-BTC,
  NĐ 252/2026/NĐ-CP, mỗi bước có nguồn, kế toán duyệt, không dùng LLM, kèm câu "không phải tư vấn pháp lý".
- **Thiết kế đã đánh giá (chưa làm):** bảng mới một dòng một bước, gắn `entity_id`, bắt buộc nguồn; RLS khách chỉ đọc dòng đã duyệt; duyệt qua RPC, người duyệt ≠ người tạo;
  nội dung soạn trong file trong repo, script kiểm trích dẫn nguyên văn, script chỉ chèn ở `cho_duyet`. Ước lượng code ~9–12 giờ người, biên soạn ~4–8 giờ, chưa tính chờ
  duyệt. Không đổi kết luận S9; dấu vân tay hiện tại không băm bảng này.
- **Lý do hoãn (chủ repo chốt 14/12, không chốt nhật ký #35):**
  1. Ngoài ranh giới đã chốt: `docs/mis/HE_THONG_DA_CHOT.md` §1 "Hệ thống không làm" mục 2 — không hướng dẫn cách thực hiện nghĩa vụ.
  2. Nhật ký #10: NĐ 252, TT 90 không nạp trong MVP.
  3. Chưa nạp TT 90 / NĐ 252 nên không kiểm được nguyên văn từng bước.
  4. 5/6 mục Điều 10 đang `thu_vien_chua_du` trên hồ sơ bản 2 (chỉ "Đăng ký thuế lần đầu" áp dụng, mà theo Q18 doanh nghiệp đã đăng ký từ 2018).
  5. Phụ thuộc người duyệt ngoài nhóm.
- **6.3 (lộ trình):** sau khi nạp TT 90 / NĐ 252 qua S1–S8 và sửa §1 bằng một mục nhật ký thiết kế. **7.4:** hướng phát triển.
- Cùng loại, cũng hoãn: gửi email cho phòng ban (`DANH_SACH_PHAT_HIEN.md` §12; 6.3 + 7.4).

---

## 9. Danh sách "chưa có" (gom lại)

- Dự đoán cột "Dự đoán sau" ở HE_THONG §14.4.
- Δ, cổng 2 tỷ / 80 tỷ, tất định câm sau can thiệp, D(S), phân bố C0–C7 trên toàn thư viện, tỉ lệ từ chối theo câu: không có file đếm trên hồ sơ thật.
- Ví dụ thư viện cho C3, C4, C7 (report dùng ví dụ minh hoạ, ghi rõ) và C5 đã duyệt.
- Mục riêng cho lỗi `c596437` trong `DANH_SACH_PHAT_HIEN.md`.
- Số test hiện tại trong file: `research/evidence/b-tests.md` ghi 115/115 test đơn vị và 175 ca DB (10/12); các lần chạy sau (13–15/12, kể cả lần trước tag) chưa ghi vào file nào.
- Lời nguyên văn và "Cách xem" của P2. Ngày P2: repo 6/12, report 13/12 — **nhóm chốt** (§7). Góp ý đợt 2: **không thực hiện** (không phải "chưa có").
- Mockup "hướng dẫn thực hiện": file đối chiếu 35 đoạn / 28 nguồn chưa có trong repo; HA chưa xác nhận cách tra (§8).
- Mô tả F5 trong repo (§4c).
- Giờ làm của HA; chi phí vận hành tháng (mục d của gói bằng chứng, `research/evidence/README.md`).
