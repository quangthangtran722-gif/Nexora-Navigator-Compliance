# Hồ sơ đóng băng — "Doanh nghiệp A" (bước 4, 13/12/2026)

Doanh nghiệp thật, **đã đồng ý** cho dùng trong demo và report (chủ repo xác nhận 13/12). Tên công ty **ẩn danh**: "Doanh nghiệp A".
**Không** ghi tên, số điện thoại, email người liên hệ, mã số thuế vào bất kỳ file nào.

## 1. Câu trả lời doanh nghiệp cung cấp (chủ repo chuyển, 13/12)

| Dữ kiện | Câu trả lời | Form hỏi? | Ghi vào CSDL ở đâu |
|---|---|---|---|
| Lĩnh vực theo dõi | Thuế, Kế toán | có (bước 2) | `customers.domains` = `thue`, `ke_toan` |
| Phòng ban | Kế toán, Ban Giám đốc | có (bước 4) | `departments`: `ke_toan`, `ban_giam_doc` |
| Loại hình | TNHH hai thành viên trở lên | **một phần**: form hỏi `loai_hinh_kinh_doanh` (Doanh nghiệp / Hộ / Cá nhân kinh doanh) | `loai_hinh_kinh_doanh` = `doanh_nghiep` |
| Khoảng doanh thu kỳ trước | trên 3 đến 50 tỷ | **không ở form onboarding** (trường phần 2): hỏi ở khối "Cần bổ sung thông tin" sau lần đối chiếu đầu | `khoang_doanh_thu_ky_truoc` = `tren_3_den_50_ty` |

Form onboarding hỏi gì là do thư viện quyết (`cau_hoi_ho_so()`, 010): chỉ trường mà điều kiện C1–C3 **đã duyệt của văn bản `active`** dùng. Đọc MIS 13/12:
`loai_hinh_kinh_doanh` (phần 1) và `khoang_doanh_thu_ky_truoc` (phần 2). Không trường nào khác.

## 2. Dữ kiện doanh nghiệp cung cấp, hệ chưa dùng

Không có trong `customers.thuoc_tinh` (form không hỏi, vì không quy định đã duyệt nào trong thư viện dùng tới). Giữ ở đây để report nói đúng: hệ **không** dựa vào các dữ kiện này.

| Dữ kiện | Câu trả lời | Vì sao hệ chưa dùng |
|---|---|---|
| Loại hình doanh nghiệp chi tiết | TNHH hai thành viên trở lên | Trường `loai_hinh_doanh_nghiep` có trong từ điển (lĩnh vực doanh nghiệp) nhưng Luật Doanh nghiệp không có trong thư viện |
| Phương pháp tính thuế TNDN | kê khai | Có trong từ điển; không điều kiện máy đọc nào đã duyệt dùng. (Chủ thể Đ18 k1 "nộp thuế theo phương pháp kê khai" là C6, không hình thức hóa) |
| Kỳ tính thuế TNDN | năm dương lịch | Có trong từ điển; không điều kiện máy đọc nào đã duyệt dùng |
| Niêm yết | không niêm yết | Trường `niem_yet` chỉ hỏi với công ty cổ phần; Luật Doanh nghiệp không có trong thư viện |
| Nhóm thu nhập đặc biệt (TNDN Đ18 k3) | không có | Đ18 k3 không có mục nào đã duyệt |
| Đổi thông tin đăng ký | có, ngày 13/10/2026 | Không có trường trong từ điển dùng tới; nghĩa vụ liên quan (thông báo thay đổi thông tin đăng ký thuế, 108 Đ10 k1) đang "cần bổ sung, thư viện chưa đủ" |
| Đổi cổ đông là nhà đầu tư nước ngoài | không | Chỉ công ty cổ phần; không có trong thư viện |
| Chuyển nhượng vốn | không | Trường ứng viên, chưa chốt |
| Ngành chính | bán buôn đồ dùng khác cho gia đình | Form không hỏi ngành (HE_THONG §9.2) |
| Số nhân sự / năm thành lập | 10 nhân sự, thành lập 2018 | Form không hỏi; không ai suy ra quy mô pháp lý từ con số này |

## 3. Dự kiến S9 (ghi TRƯỚC khi nhập, không sửa sau)

File máy: `du-kien-doanh-nghiep-a.json` (`node scripts/research/dong-bang.mjs --du-kien`, tính lúc 13/12, ngày đánh giá 2026-12-13, bằng đúng `ruleEngine.ts`,
giả định 108 và 113 `active`; kèm dấu vân tay thư viện lúc tính). Hai giai đoạn:

- **gd1 — sau form onboarding** (`loai_hinh_kinh_doanh = doanh_nghiep`, chưa có doanh thu): **AD 9 · CBS 22**.
- **gd2 — sau khi trả lời doanh thu** "trên 3 đến 50 tỷ" ở khối Cần bổ sung (S9 chạy lại cho 15%, 17%): **AD 9 · CBS 21 · KAD 1**.

| Mục | gd1 | gd2 |
|---|---|---|
| 108 Đ8 (8 mục: k1, k2 ×3, k3, k4, k5 ×2) | AD | AD |
| 108 Đ10 k1 "Đăng ký thuế lần đầu" | AD | AD |
| 108 Đ10 k1 (4 mục còn lại), Đ10 k2, Đ10 k3 | CBS `thu_vien_chua_du` | như gd1 |
| 108 Đ27 k2 b, Đ27 k3 | CBS `can_chuyen_mon` | như gd1 |
| 108 Đ48 k6 "Nộp dần tiền thuế nợ" | CBS `can_chuyen_mon` | như gd1 |
| 113 Đ10 k1 — 20% | CBS `can_chuyen_mon` | như gd1 |
| 113 Đ10 k2 — 15% | CBS `ho_so_thieu` | **KAD** (doanh thu không ≤ 3 tỷ) |
| 113 Đ10 k3 — 17% | CBS `ho_so_thieu` | **CBS `thu_vien_chua_du`** (gốc thỏa; ngoại lệ Đ18 k4 chưa xác định) |
| 113 Đ10 k4 b — 40% | CBS `can_chuyen_mon` | như gd1 |
| 113 Đ10 k4 b — 50% | CBS `thu_vien_chua_du` | như gd1 |
| 113 Đ18 k4 | CBS `thu_vien_chua_du` | như gd1 |
| 113 còn lại (Đ5 k1 ×2, Đ7 k3, Đ7 k4, Đ9 k2, Đ11 k1, Đ16 k2) | CBS (`thu_vien_chua_du`; Đ7 k3 `can_chuyen_mon`) | như gd1 |

Bảng đầy đủ 31 mục: in ra bởi lệnh trên; dữ liệu đầy đủ (kết quả từng điều kiện, ngoại lệ) trong file JSON. **Lĩnh vực Kế toán:** không có văn bản `active` → 0 mục; dòng
"thư viện chưa có quy định cho lĩnh vực…" (PLAN bước 4) **chưa làm**.

**Không dự kiến:** phòng ban nhận từng việc (phân việc, không đổi kết luận — KE_HOACH §5 mục 4); nội dung "Việc cần làm" (LLM, không tái lập).

## 4. Quy trình nhập và đóng băng

1. Chủ repo bật 108 và 113 **trên MIS** (`sttopelrdxvyszfvvcrn`); trợ lý kiểm trạng thái `active` (chỉ đọc) **trước** khi nhập. Nhập khi còn `draft` → form không hỏi
   câu hồ sơ nào và S9 không có mục nào để quét.
2. Tạo tài khoản demo riêng (Dashboard + Auto Confirm), nhập form onboarding với tên "Doanh nghiệp A", **để trống** mã số thuế và email trưởng phòng.
3. Ngay sau onboarding: `node scripts/research/dong-bang.mjs --liet-ke` (lấy id) → `--chup <id> --nhan doanh-nghiep-a-gd1`.
4. Trả lời doanh thu ở khối Cần bổ sung → `--chup <id> --nhan doanh-nghiep-a-gd2`.
5. Sau khi Ngọc merge và code chốt: `--ghi-van-tay` (đòi hai văn bản `active`) → git tag. Trước mỗi lần tập / demo: `--kiem`.

## 5. Nhập thật (13/12) — ghi sau khi nhập; §3 không sửa

- **Hồ sơ Doanh nghiệp A:** `customer_id` `334b5614-ed07-4aa4-84b9-804e2b26ef57`, tạo 13/12 **22:26:51** giờ VN, trên preview `git-mis-rebuild`, tài khoản demo riêng.
  Thuế + Kế toán; phòng Kế toán + Ban Giám đốc (email trống); loại hình Doanh nghiệp; mã số thuế trống. Tên lưu khác "Doanh nghiệp A" đúng **một dấu** (bỏ dấu thì trùng):
  vẫn ẩn danh, không phải tên thật.
- **Không chụp `diagnostics` giữa hai bước.** Chủ repo làm liền hai bước (onboarding 22:26:53, trả lời doanh thu 22:28:18) và quên báo chụp; bước 3 của §4 bị bỏ qua.
  **Sửa 13/12, tối (chủ repo chốt):** số gd1 lấy từ lượt `filter_domain` onboarding `44b7617a` (22:26:53) — **nguồn: nhật ký lượt đối chiếu của hệ lúc onboarding,
  trước khi trả lời doanh thu** — `ket-qua-doanh-nghiep-a-gd1.json`, lệch 0/31 (KET_QUA_BUOC4 §1). Không tính lại, không dựng lại. Bù trên hồ sơ dự phòng số 1
  (nhãn `du-phong-1-gd1`) chuyển thành **không bắt buộc**.
- **gd2:** `ket-qua-doanh-nghiep-a-gd2.json` — **lệch 0/31** so với dự kiến gd2 (§3). Kết quả chi tiết: `KET_QUA_BUOC4.md`.

## 6. Hồ sơ tham chiếu đổi sang bản 2 (14/12, chủ repo chốt) — §1–§5 không sửa

- Lý do: ở bước 6 phiên mở rộng (21:31), người nhập chọn nhầm "Năm tài chính khác năm dương lịch" trên hồ sơ `334b5614`. Không sửa DB tay, không sửa qua màn Hồ sơ;
  tạo hồ sơ mới đi đúng đường demo (`docs/mis/PHIEN_MO_RONG_14_12.md`, "Diễn biến tối 14/12").
- **Hồ sơ tham chiếu: `0c883f8b-a228-48a7-bba8-87a4e9249964`** (tạo 14/12 21:39:12, preview `git-mis-rebuild`). Nhập như §5 + câu mới ở phần 1 "Kỳ tính thuế thu nhập
  doanh nghiệp" = **Năm dương lịch** (đúng câu trả lời thật ở §1); doanh thu trả lời ở khối Cần bổ sung = trên 3 đến 50 tỷ. Mã số thuế trống, tên ẩn danh.
- gd3: `ket-qua-doanh-nghiep-a-ban2-gd3.json`, lệch 0/31, **9 AD · 20 CBS · 2 KAD**; đối chiếu 0 lệch.
- Hồ sơ `334b5614` giữ làm vết: gd1, gd2 (13/12), gd3a-lan2 (14/12, 0/31), `chon-nham-21h31`. Không dùng cho demo, ảnh report hay `--kiem`.
- Ảnh report và demo chụp trên **bản 2** sau khi đóng băng. Trước mỗi lần tập / demo: `--kiem --khach 0c883f8b-a228-48a7-bba8-87a4e9249964`.
