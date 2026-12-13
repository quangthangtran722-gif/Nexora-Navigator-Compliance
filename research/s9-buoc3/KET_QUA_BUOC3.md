# Phiên bước 3 — kết quả phần 4 (trợ lý, chỉ đọc MIS, 13/12/2026)

Phiên: 1a–1e chủ repo làm 12/12; phần 2, 3 HA làm sáng 13/12 (09:17–09:40 giờ VN, theo `approvals.created_at`). **Chưa bật văn bản nào**: 108 và 113 đều `draft`.
Kế hoạch và bảng dự kiến: `docs/mis/PHIEN_BUOC_3.md` mục D (không sửa).

## 1. Các bản chụp

| Nhãn | File | Chụp lúc (giờ VN) | Ghi chú |
|---|---|---|---|
| mốc trước | `research/s9-siet/sau.json` | 09/12 14:51 | **Chụp 09/12 (không còn bản 10/12), chỉ so trạng thái + lý do trên H1–H3** (DANH_SACH_PHAT_HIEN H10). Không có H4 |
| `buoc3-giua` | `buoc3-giua.json` | 12/12 11:16 | Sau 1a–1e, trước khi HA duyệt |
| `buoc3-sau` | `buoc3-sau.json` | 13/12 09:58 | Sau phần 2, 3. 31 mục (thêm Đ18 k4) |

Ngày đánh giá cố định 2026-12-09 ở cả ba. Engine S9 (`ruleEngine.ts`, `filterDomain.ts`) không đổi từ 09/12 (`git log c8d5ec1..`).
Bản in đầy đủ của `--so-sanh`: `so-sanh-giua-sau-buoc3.md` (`--chi buoc3`, kèm cạnh nối vào), `so-sanh-giua-sau-day-du.md` (cả 30 mục).

## 2. Giữa → sau (4 hồ sơ)

| Mục | H1 ≤ 3 tỷ | H2 > 50 tỷ | H3 trống | H4 3–50 tỷ |
|---|---|---|---|---|
| 15% (113 Đ10 k2) | CBS `thu_vien_chua_du` (không đổi) | CBS `thu_vien_chua_du` → **KAD** | CBS `thu_vien_chua_du` → **CBS `ho_so_thieu`** | CBS `thu_vien_chua_du` → **KAD** |
| 17% (113 Đ10 k3) | KAD | KAD | CBS `ho_so_thieu` | CBS `thu_vien_chua_du` (không đổi) |
| 20% (113 Đ10 k1) | CBS `can_chuyen_mon, thu_vien_chua_du` → **CBS `can_chuyen_mon`** | như H1 | như H1 | như H1 |
| Đ48 k6 (108) | CBS `thu_vien_chua_du` → **CBS `can_chuyen_mon`** | như H1 | như H1 | như H1 |
| Đ18 k4 (113), mục mới | CBS `thu_vien_chua_du` | CBS `thu_vien_chua_du` | CBS `thu_vien_chua_du` | CBS `thu_vien_chua_du` |

Đổi kết luận ở ít nhất một hồ sơ: **3/30** mục cũ (15%, 20%, Đ48 k6) + 1 mục mới. 26 mục còn lại không đổi.

| Hồ sơ | Giữa | Sau |
|---|---|---|
| H1 | AD 9 · CBS 20 · KAD 1 | AD 9 · CBS 21 · KAD 1 |
| H2 | AD 9 · CBS 20 · KAD 1 | AD 9 · CBS 20 · KAD 2 |
| H3 | AD 9 · CBS 21 | AD 9 · CBS 22 |
| H4 | AD 9 · CBS 21 | AD 9 · CBS 21 · KAD 1 |

Dấu vết ngoại lệ (`buoc3-sau`): 15% H1 và 17% H4 có ngoại lệ Đ18 k4 `bac_bo` = `chua_xac_dinh` (`thu_vien_chua_du`); 15% H4, 17% H1 = `chua_xet`
(điều kiện gốc không thỏa, S9 bước 6).

## 3. Mốc trước 09/12 → sau (H1–H3, chỉ trạng thái + lý do)

| Mục | H1 | H2 | H3 |
|---|---|---|---|
| Đ48 k6 (108) | AD → CBS `can_chuyen_mon` | AD → CBS `can_chuyen_mon` | AD → CBS `can_chuyen_mon` |
| 20% (113 Đ10 k1) | CBS `can_chuyen_mon, thu_vien_chua_du` → CBS `can_chuyen_mon` | như H1 | như H1 |
| 15% (113 Đ10 k2) | CBS `thu_vien_chua_du` (không đổi) | CBS `thu_vien_chua_du` → KAD | CBS `thu_vien_chua_du` → CBS `ho_so_thieu` |
| Đ18 k4 (113) | — → CBS `thu_vien_chua_du` | — → CBS `thu_vien_chua_du` | — → CBS `thu_vien_chua_du` |

Mục "áp dụng" ở mỗi hồ sơ H1–H3: **10 → 9** (Đ48 k6). 17% không đổi ở H1–H3. **H4 không có mốc trước**: chỉ trình bày giữa → sau (bảng 2).

## 4. Đối chiếu bảng dự kiến (PHIEN_BUOC_3 D)

| Mục | Dự kiến sau | Thực tế sau | Khớp |
|---|---|---|---|
| 15% | H1 CBS `thu_vien_chua_du`; H2 KAD; H3 CBS `ho_so_thieu`; H4 KAD | như dự kiến; lý do H1 đúng đường dự kiến (ngoại lệ Đ18 k4 chưa xác định vì Đ18 k4 tự nó `thu_vien_chua_du`) | có |
| 17% | H1, H2, H3 không đổi; H4 AD → CBS `thu_vien_chua_du` | H1 KAD, H2 KAD, H3 CBS `ho_so_thieu`, H4 CBS `thu_vien_chua_du` | **trạng thái cuối khớp**; bước AD → CBS ở H4 **không đo được**: ở `buoc3-giua` H4 đã là CBS (cạnh bác bỏ 1c còn chờ đã tính là chưa xác định, như PHIEN_BUOC_3 D ghi), và không có bản chụp trước 1a có H4 (H10) |
| Đ48 k6 | CBS `can_chuyen_mon` ở cả 4 | CBS `can_chuyen_mon` ở cả 4 | có |
| Thước đo phụ 2 tỷ / 80 tỷ | 1 (15%: H1 CBS, H2 KAD) | **1**, đúng mục đó. Giữa: 0; 09/12: 0 | có |
| Đ18 k4 | mục mới, CBS `thu_vien_chua_du` | mục mới, CBS `thu_vien_chua_du` ở cả 4 | có |

**Không có lệch so với dự kiến.** Một thay đổi **không có trong bảng dự kiến**: 20% (113 Đ10 k1), trạng thái giữ CBS, lý do bớt `thu_vien_chua_du`, do 2b
(điều kiện "ưu đãi Điều 13" gán C6 và duyệt; cạnh LLM `31430042` của nó duyệt kèm). Đây là chỗ bảng bỏ sót, không phải kết quả ngược dự kiến.

## 5. Bốn điều cổng cứng (PLAN §0.5, nguyên văn đối chiếu với CSDL)

| # | Điều | CSDL | Đúng? |
|---|---|---|---|
| 1 | Hai cạnh bác bỏ Đ18 k4 → Đ10 k2, Đ18 k4 → Đ10 k3 tồn tại và đã duyệt | `bbdcee54` (→ 15%), `c8dba379` (→ 17%): `da_duyet`; người tạo chủ repo, người duyệt HA, 13/12 09:40 | **đúng** |
| 2 | Cạnh X1 nối nhầm Đ18 k4 → chủ thể "kê khai" đã bị loại, **trước khi duyệt Đ18 k4**; không xóa; một người sửa, người kia từ chối qua `approve_relationship` | `87bfda4c`: `tu_choi`, ghi chú "Đ18 k4 không áp dụng cho chủ thể kê khai; X1 nối nhầm"; sửa bởi chủ repo (1a), từ chối bởi HA; cạnh còn trong CSDL; `approvals` có dòng từ chối. X1 **chưa từng `da_duyet`**: 008 chỉ duyệt kèm cạnh LLM chưa ai sửa (`nguoi_sua_cuoi_id is null`), và lượt duyệt Đ18 k4 không kèm dòng cạnh nào | **đúng về kết quả; lệch chữ về thứ tự**: Đ18 k4 duyệt **09:24**, X1 từ chối **09:40**. Cái chặn X1 đi kèm là thao tác sửa 1a (12/12, trước 11:16), không phải lượt từ chối. Thứ tự 2d trước 3a là do chính kế hoạch phiên (PHIEN_BUOC_3 D, trợ lý soạn) đặt |
| 3 | Chủ thể Đ18 k1 gán C6 | `a3e38b7c`: C6, `khong_hinh_thuc_hoa`, `da_duyet` 09:21 | **đúng** |
| 4 | Điều kiện "ưu đãi thuế suất quy định tại Điều 13" ở Đ10 k1 không bị từ chối, gán C6 | `60c51337`: C6, `khong_hinh_thuc_hoa`, `da_duyet` 09:19 | **đúng** |

Chủ repo quyết điều 2 có tính là đúng hay không. Trợ lý không báo "đủ bốn điều" khi một điều lệch chữ.

**Chủ repo chốt 13/12:** điều 2 **đạt theo bản chất** (X1 chưa từng được duyệt; bảo vệ thật là 1a làm trước 2d). Thứ tự "loại X1 trước 2d" trong kế hoạch là sai chữ, ghi
DANH_SACH_PHAT_HIEN H12. → **Đủ bốn điều cổng cứng.**

## 6. Kiểm thao tác phiên

| Kiểm | Kết quả |
|---|---|
| X1 bị từ chối | có (`87bfda4c`, bảng 5) |
| 2 cạnh bác bỏ + cạnh điều kiện Đ48 k6 đã duyệt | `bbdcee54`, `c8dba379`, `3898aba4`: `da_duyet` |
| 2a | `7305423f` "Ngưỡng doanh thu không quá 03 tỷ đồng/năm": C1, `{khoang_doanh_thu_ky_truoc eq den_3_ty}`, `da_duyet` (cạnh LLM `e51bae55` → 15% duyệt kèm) |
| 2b | `60c51337`: C6, `khong_hinh_thuc_hoa` |
| 2c | `a3e38b7c`: C6, `khong_hinh_thuc_hoa` |
| 2d | `31db6037` Đ18 k4: `hanh_vi`, phạm vi `co_dieu_kien`, `da_duyet` |
| 2e | `36d09f4b` (điều kiện thêm tay): C6, `khong_hinh_thuc_hoa`, **`truong_ngoai_tu_dien` trống** (mục 7) |
| Người duyệt ≠ người tạo | 11/11 dòng `approvals` từ 12/12 do một tài khoản (`bc528c3e…`, chủ repo cho biết là HA). Mọi entity / cạnh do người tạo (1b, 1c, 1d, 1e) và cạnh do người sửa (X1) đều ghi tài khoản chủ repo (`bd390d4a…`). Không dòng nào người duyệt = người tạo / người sửa. Từ CSDL chỉ thấy **tài khoản**, không thấy người (Q16) |
| Ngoài danh sách | Không entity nào khác đổi `updated_at` từ 12/12; không dòng `approvals` nào khác |

## 6b. Bật 108 và 113 (chủ repo, 13/12)

- **Thời điểm bật thật** (`van_ban.updated_at`, trigger `set_updated_at`): 108/2025/QH15 → `active` **13/12 14:42:07** giờ VN; 113/VBHN-VPQH → `active` **14:42:12**.
  Chủ repo bật qua trang Nhập văn bản của bản preview `git-mis-rebuild`, kiểm lại bằng SQL Editor (project nexora-mis). Không thao tác nào trên prod.
- Trước đó cùng ngày chủ repo báo "đã bật" nhưng chưa bấm; trợ lý đọc MIS lúc 14:08 thấy cả hai còn `draft` và báo lại. Không có lượt nhập hồ sơ nào trong khoảng đó.
- Trợ lý kiểm sau khi bật (chỉ đọc): 3 hồ sơ mẫu cũ (`a0000000-…0001/0002/0003`) không đổi (`updated_at` 09/11), **0** lượt `filter_domain`, **0** diagnostics ("Cập nhật
  khách hàng" không chạy). Thư viện (entity, cạnh, chunk, bộ mã, từ điển) **không đổi** so với lúc tính dự kiến Doanh nghiệp A; chỉ trạng thái văn bản đổi.
  `cau_hoi_ho_so()` trả `loai_hinh_kinh_doanh` (phần 1), `khoang_doanh_thu_ky_truoc` (phần 2), đúng như `research/dong-bang/HO_SO_DOANH_NGHIEP_A.md` §1.

## 7. Ghi nhận: trường ngoài từ điển ở 2e

Kế hoạch 2e ghi "Mã C6, trường ngoài từ điển: 'có tiền thuế nợ; được chấp nhận nộp dần'". Màn duyệt **không có ô đó**: cột `entities.truong_ngoai_tu_dien` có từ 010
và được dùng trong test 012, nhưng không component nào ghi vào. HA chỉ gán C6 + tick không hình thức hóa. Mục đã duyệt nên đã khóa. Kết luận S9 **không đổi** (C6 →
`can_chuyen_mon` có hay không có trường đó); cái mất là CSDL không ghi doanh nghiệp thiếu dữ kiện gì. Ghi vào DANH_SACH_PHAT_HIEN H11.
