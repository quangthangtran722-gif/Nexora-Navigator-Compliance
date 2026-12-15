# a. Ca chấp nhận T1–T6 (Bảng 5.3) + số cho Mục 5.4, Bảng 5.4, Bảng 5.5, Mục 6.6 — chạy 15/12/2026

Đây là tài liệu kỹ thuật, không phải câu văn report. Nhóm tự viết lại theo quy định dùng AI của môn. Bảng dán thẳng vào report ở §A7 và §E4.

**Cách chạy chung**
- **Không ghi gì lên MIS.** Mọi truy vấn MIS là SELECT bằng supabase-js; script dừng nếu URL không phải project `sttopelrdxvyszfvvcrn`.
- **S9 tính trong bộ nhớ** bằng đúng hàm của tag `dong-bang-15-12` (`4cab741`).
  - Script nạp `lib/pipeline/ruleEngine.ts`, `lib/tuDienHoSo.ts`, `tests/fixtures/baDoanhNghiep.ts` từ một worktree tách riêng của tag.
  - Thư viện nạp theo đúng cách của `filterDomain`: nghĩa vụ và mức thuế đã duyệt của văn bản `active`, view `canh_dieu_kien_nghia_vu`, `bo_ma_dieu_kien`, `thuoc_tinh_ho_so`.
  - Không có file nào trong `lib/`, `supabase/`, `tests/`, `scripts/`, `package.json` khác nhau giữa tag và `HEAD` (`git diff --stat dong-bang-15-12 HEAD` rỗng cho các thư mục này).
- **Ngày đánh giá:** 15/12/2026, giờ VN.
- **Thư viện lúc chạy:** 31 mục (26 nghĩa vụ, 5 mức thuế), cùng dấu vân tay đóng băng (`--kiem` sau lần đẩy này, §F).
- **Hồ sơ tham chiếu:** hồ sơ bản 2 (`0c883f8b`, doanh nghiệp thật, ẩn danh "Doanh nghiệp A"). Thuộc tính S9 đọc:
  - `loai_hinh_kinh_doanh = doanh_nghiep`;
  - `khoang_doanh_thu_ky_truoc = tren_3_den_50_ty`;
  - `ky_tinh_thue_tndn = nam_duong_lich`;
  - `domains = {thue, ke_toan}`;
  - không trường nào để trống.
- **Test CSDL** chạy trên một cụm PostgreSQL 17 cục bộ, dựng mới từ migration của tag. Cụm này không nối với MIS hay prod.

**Lệnh**

| Việc | Lệnh |
|---|---|
| T1–T5, Bảng 5.5, phần E1 | `node research/evidence/a-acceptance.mjs <worktree tag> <file json ra>` (chạy từ gốc repo) → `research/evidence/a-acceptance-T1-T6.json` |
| npm test trên tag | `git worktree add --detach <thư mục> dong-bang-15-12`, nối `node_modules` vào worktree, `npm test` → `a-raw/npm-test-tag-dong-bang-15-12.txt` |
| Test CSDL trên tag | `PGHOST=127.0.0.1 PGPORT=54329 PGUSER=postgres DB=mis_test_tag bash scripts/test-db-local.sh` → `a-raw/test-db-local-tag-dong-bang-15-12.txt` |
| Thăm dò quyền khách hàng trên `diagnostics` (T6, Q22) | `psql -d mis_test_tag -f research/evidence/a-raw/t6-tham-do-quyen-diagnostics.sql` (một giao dịch, ROLLBACK) → `a-raw/t6-tham-do-ket-qua.txt` |
| Quét quyền + đếm bảo mật (E3) | `docs/mis/quet_quyen_chi_doc.sql`, `research/evidence/e-security-counts.sql` trên `mis_test_tag` → `a-raw/bao-mat-local-tag.txt` |

Quy ước: AD = áp dụng, KAD = không áp dụng, CBS = cần bổ sung thông tin.

---

## A. Sáu ca chấp nhận (Bảng 5.3)

### T1 (R1) — hai hồ sơ chỉ khác doanh thu kỳ trước

- **Cách chạy:**
  - Lấy hồ sơ bản 2, tạo hai bản trong bộ nhớ: `khoang_doanh_thu_ky_truoc = den_3_ty` (≤ 3 tỷ) và `= tren_3_den_50_ty` (trên 3 đến 50 tỷ). Các trường khác giữ nguyên.
  - Chạy `quetKhachHang` trên cả 31 mục, so kết luận từng mục.
- **Kết quả:** **2/31 mục có kết luận khác**, cả hai là mức thuế suất.

| Mục | ≤ 3 tỷ | 3–50 tỷ | Điều kiện quyết định | Vì sao không ra "áp dụng" |
|---|---|---|---|---|
| 113 Đ10 k2 — mức thuế suất 15% (`83e3cbce`) | CBS `thu_vien_chua_du` | KAD (điều kiện không thỏa) | **C1** `khoang_doanh_thu_ky_truoc = den_3_ty` | Khi điều kiện thỏa, ngoại lệ bác bỏ từ 113 Đ18 k4 (`31db6037`) chưa xác định |
| 113 Đ10 k3 — mức thuế suất 17% (`a6abc88c`) | KAD (điều kiện không thỏa) | CBS `thu_vien_chua_du` | **C1** `khoang_doanh_thu_ky_truoc = tren_3_den_50_ty` | Cùng ngoại lệ bác bỏ 113 Đ18 k4 chưa xác định |

- **Tập "áp dụng" của hai hồ sơ giống hệt nhau:** 9 mục mỗi bên, 0 mục khác.
  - Hệ phân biệt hai hồ sơ ở cặp CBS ↔ KAD, không phải ở AD.
  - Ngoại lệ 113 Đ18 k4 (`31db6037`) là một nghĩa vụ "có điều kiện" nhưng chưa có cạnh điều kiện nào (xem T3), nên luôn CBS `thu_vien_chua_du`. Vì vậy mức đúng khoảng doanh thu không thể ra AD.
- **Cùng hiện tượng với Q10:** cổng 2 tỷ / 80 tỷ ra 0 nghĩa vụ khác nhau (`research/s9-siet/BANG_TRUOC_SAU.md`).
- **Đánh giá: Đạt một phần.** Kết luận đổi đúng theo điều kiện C1, nhưng không có nghĩa vụ hay mức thuế nào chuyển sang "áp dụng".
- **Bằng chứng:** `a-acceptance-T1-T6.json` → `T1`.

### T2 (R2) — để trống doanh thu

- **Cách chạy:** hồ sơ bản 2, bỏ trường `khoang_doanh_thu_ky_truoc`. Nhánh "Không chắc" hay "Không muốn trả lời" đều lưu null nên ra cùng kết quả. Liệt kê mọi mục có điều kiện (kể cả qua ngoại lệ) đọc trường này.
- **Kết quả:** 2 mục dùng trường này, **2/2 ra CBS, lý do `ho_so_thieu`**, `thuoc_tinh_thieu = [khoang_doanh_thu_ky_truoc]`:
  - mức 15% (113 Đ10 k2);
  - mức 17% (113 Đ10 k3).
- Không mục nào rơi về AD hay KAD vì thiếu trường.
- **Đánh giá: Đạt.**
- **Bằng chứng:** JSON → `T2`.

### T3 (R3) — nghĩa vụ chưa có điều kiện và chưa xác nhận phạm vi chung

- **Cách chạy:** trong 31 mục của thư viện đóng băng, đếm mục mà S9 không gom được chủ thể hay điều kiện nào (`dieu_kien` rỗng) và `pham_vi ≠ chung`. Sau đó xem kết luận của chúng trên bản 2.
- **Phạm vi trong thư viện:** 11 mục `chung`, 20 mục `co_dieu_kien`, 0 mục null.
- **Kết quả:** **4 mục**, đều `pham_vi = co_dieu_kien`. Hai mục không có cạnh điều kiện hay chủ thể nào; hai mục chỉ có cạnh tới entity bị từ chối.

| Mục | Kết luận trên bản 2 |
|---|---|
| 108 Đ10 k3 — đăng ký thuế trực tiếp với cơ quan thuế (`dee721ac`) | CBS `thu_vien_chua_du` |
| 113 Đ11 k1 — tính số thuế TNDN (`a45f5de0`) | CBS `thu_vien_chua_du` |
| 113 Đ18 k4 — không áp dụng ưu đãi cho công ty con / có quan hệ liên kết… (`31db6037`) | CBS `thu_vien_chua_du` |
| 113 Đ10 k4 b — mức thuế suất 50% (`a37b2ca2`) | CBS `thu_vien_chua_du` |

- **0/4 mục kết luận "áp dụng".**
- **Tất định câm trên bản 2:** 0/31. Không mục nào ra AD hay KAD mà không có điều kiện đã xác nhận, ngoại lệ đã thỏa, hoặc phạm vi đã xác nhận chung.
- **Đánh giá: Đạt.**
- **Bằng chứng:** JSON → `T3`.

### T4 (R4) — một dòng `diagnostics` của bản 2 có đủ căn cứ không

- **Cách chạy:** đọc dòng CBS đầu tiên thuộc mức thuế của bản 2. Bản 2 có 30 dòng: 9 AD, 20 CBS, 1 KAD. Dòng được chọn là **`890b5b2c-bcb1-4733-b6d5-7fdf9fecd921`**.

| Phải có | Có không | Giá trị |
|---|---|---|
| Văn bản, điều, khoản | Có, qua `entity_id` → `61fd709f` | 113/VBHN-VPQH, Điều 10, khoản 1 — "Mức thuế suất 20% thu nhập doanh nghiệp" |
| Nguyên văn | Có (`entities.noi_dung_goc`) | "Thuế suất thuế thu nhập doanh nghiệp là 20%, trừ trường hợp quy định tại các khoản 2, 3 và 4 Điều này và đối tượng được ưu đãi về thuế suất quy định tại Điều 13 của Luật này." |
| Kết luận + lý do | Có (trên dòng) | `chua_du_thong_tin`, `ly_do = {can_chuyen_mon}` |
| Điều kiện dẫn tới lý do | Có, trong vết lượt `3483df1a` (`pipeline_runs.output.ket_qua`) | 2 điều kiện mã **C6** ("trừ trường hợp quy định tại các khoản 2, 3 và 4"; "ưu đãi thuế suất quy định tại Điều 13") |
| Ngày đánh giá | Có (trên dòng và trong `input` của lượt) | 14/12/2026 |
| Lượt S9 tạo dòng | Có | `filter_run_id = 3483df1a`, `filter_domain`, `hoan_tat`, `model` null |

- Tính lại ngày 15/12 vẫn ra CBS `can_chuyen_mon`.
- Dòng `diagnostics` **không tự chứa** điều, khoản và nguyên văn; chúng đến qua khóa `entity_id` và vết của lượt.
- **Đánh giá: Đạt.**
- **Bằng chứng:** JSON → `T4`.

### T5 (R5) — lượt S9 không dùng LLM

- **Cách chạy:** `select count(*) from pipeline_runs where pipeline_name = 'filter_domain'` (đếm qua supabase-js), rồi đếm riêng các dòng có `model` hoặc `prompt_version` khác null.
- **Kết quả:**
  - **17 lượt `filter_domain`** của 7 khách hàng (16 `hoan_tat`, 1 `loi`). Lượt lỗi là lỗi 403 của Q21 ngày 13/12.
  - **0 lượt có `model`, 0 lượt có `prompt_version`.**
  - Đối chứng: `extract_entities` 27 lượt và `generate_diagnostic` 13 lượt, cả hai đều 0 lượt thiếu `model`.
- **Ràng buộc CSDL:** `pipeline_runs_rule_engine_khong_ai`, `supabase/migrations/002_ner_graph.sql:214`.

  ```sql
  check ((pipeline_name = 'filter_domain') = (model is null and prompt_version is null))
  ```

  Nghĩa là lượt S9 không ghi được `model`, và lượt LLM không bỏ trống được `model`.
- **Đánh giá: Đạt.**
- **Bằng chứng:** JSON → `T5`.

### T6 (R6) — phân quyền ở CSDL (RLS)

- **Test CSDL trên tag:** 8/8 file đạt, 184 ca.
  - `quyen_kiem_thu.sql`: 6/6 ca. Quét mọi bảng, view, sequence, hàm; `anon` có 0 quyền; mọi bảng đã bật RLS.
  - Ca RLS giữa hai công ty: "khách hàng khác không sửa được dòng của công ty khác" (`013_kiem_thu.sql` ca 08) đạt.
- **Quyền của vai `authenticated` (khách hàng) trên `diagnostics` sau 013** (local, `information_schema.column_privileges`; file `a-raw/quyen-cot-diagnostics-authenticated.txt`):
  - **UPDATE** 8 cột: `trang_thai_ap_dung`, `ly_do`, `thuoc_tinh_thieu`, `ngay_danh_gia`, `department_id`, `filter_run_id`, `generate_run_id`, `noi_dung_diagnostic`.
  - **INSERT** mọi cột, nhưng trigger `guard_trang_thai_duyet` ép dòng mới ở `cho_duyet`.
- **Thử bằng JWT khách hàng** (giao dịch ROLLBACK; `a-raw/t6-tham-do-ket-qua.txt`, `a-raw/013-kiem-thu-tag.txt`):

| Thao tác của khách hàng trên dòng của chính mình | Kết quả |
|---|---|
| Đổi `trang_thai_duyet` → `da_duyet` | **Bị chặn** (42501, không có quyền cột) |
| Chèn dòng mới với `trang_thai_duyet = da_duyet` | **Bị chặn** (PT403, trigger) |
| Đổi `nguoi_duyet_id` | **Bị chặn** (42501) |
| Q22a CBS → KAD trên dòng chờ duyệt | **Làm được** |
| Q22b KAD → AD | **Làm được** |
| Q22c chèn dòng kết luận mới gắn vào một lượt S9 có sẵn | **Làm được** (ở `cho_duyet`) |
| Q22d đổi `ngay_danh_gia` của dòng đã xử lý | **Làm được** |
| Đổi kết luận của dòng đã xử lý | Bị chặn (PT409) |
| Sửa dòng của công ty khác | 0 dòng (RLS) |

- **Đánh giá: Đạt một phần.** Đây là đánh giá của trợ lý; nhóm có thể đổi.
  - Cột trạng thái duyệt **không** sửa được, nên theo đúng tiêu chí "sửa được cột trạng thái duyệt" thì ca này đạt.
  - Nhưng cột **kết luận** (`trang_thai_ap_dung`, `ly_do`, `thuoc_tinh_thieu`) sửa được trên dòng chờ duyệt, và `ngay_danh_gia` sửa được cả trên dòng đã xử lý. Đây là Q22, chưa sửa trước 23/12.
- **Biện pháp bù:**
  - `node scripts/research/dong-bang.mjs --doi-chieu <customer_id>` tính lại S9 từ hồ sơ đang lưu và so từng dòng (kết luận và vết lượt).
  - `--kiem --khach 0c883f8b…` chạy sau mỗi lần đẩy. Lần gần nhất: §F.
- Trên MIS chưa đọc lại quyền theo cột hôm nay (cần SQL Editor). Số ở trên là cụm local dựng từ cùng chuỗi migration.

### A7. Bảng dán vào Bảng 5.3 (dòng 1–6 theo thứ tự T1–T6)

| Kết quả thực tế | Đạt / không đạt |
|---|---|
| Hai hồ sơ chỉ khác doanh thu (≤3 tỷ; 3–50 tỷ): 2/31 kết luận khác (mức 15%, 17%; điều kiện C1); tập áp dụng giống nhau, đều 9 mục. | Đạt một phần |
| Để trống doanh thu: 2/2 mục dùng trường này (mức 15%, 17%) ra cần bổ sung, lý do ho_so_thieu, có tên trường thiếu. | Đạt |
| 4/31 mục chưa có điều kiện, phạm vi chưa xác nhận chung: cả 4 cần bổ sung, thu_vien_chua_du; 0 mục áp dụng. | Đạt |
| Dòng 890b5b2c: Điều 10 khoản 1 VBHN 113, nguyên văn, lý do can_chuyen_mon (2 điều kiện C6), ngày đánh giá 14/12/2026. | Đạt |
| 17 lượt filter_domain: 0 có model, 0 có prompt_version; ràng buộc CHECK pipeline_runs_rule_engine_khong_ai (migration 002). | Đạt |
| 184/184 ca CSDL, quét quyền 6/6; khách không sửa được trạng thái duyệt, dòng công ty khác; vẫn tự sửa được kết luận (Q22), bù bằng --doi-chieu. | Đạt một phần |

---

## B. Bộ kiểm thử tự động chạy lại trên tag (Mục 5.4)

| Bộ | Lệnh | Kết quả |
|---|---|---|
| Unit (không CSDL, không LLM) | `npm test` trên worktree `dong-bang-15-12` | **128/128 đạt, 0 bỏ qua, 0 lỗi**; 17 file `tests/*.test.ts` |
| CSDL (RLS, trigger, hàm duyệt) | `scripts/test-db-local.sh` trên PostgreSQL 17 cục bộ | **8/8 file đạt, 184 ca** |

**Số ca từng file CSDL:**

| File | Số ca |
|---|---|
| 007 | 31 |
| 008 | 49 |
| 010 | 37 |
| 011 | 15 |
| 012 | 20 |
| 013 | 9 |
| buoc3_canh | 17 |
| quyen | 6 |

**Ghi chú:**
- **0 bỏ qua cần ảnh chụp prod:** 0 ca bỏ qua chỉ đúng khi có ảnh chụp prod `research/baseline/raw`, không commit; worktree được nối tới bản trên máy. Máy không có ảnh chụp này sẽ thấy một số ca của `doDuyet.test.ts` bị bỏ qua.
- **So với 10/12** (`b-tests.md`: 115 unit / 175 CSDL): thêm 2 file unit và `013_kiem_thu.sql` (9 ca).

**Câu thay cho "Bộ kiểm thử tự động đạt 43/43 ca":**

> Chạy lại trên phiên bản đóng băng (tag `dong-bang-15-12`, 15/12/2026), bộ kiểm thử đơn vị đạt 128/128 ca (0 bỏ qua) và bộ kiểm thử cơ sở dữ liệu đạt 184/184 ca trong 8 tệp.

---

## C. Bảng 5.4 — ba lỗi trước can thiệp: đã sửa ở đâu

Dòng code là của `main@9c62ff2`, tức bản trước can thiệp (`docs/mis/UNDERSTANDING.md`, `HE_THONG_DA_CHOT.md` §13.2).

| Lỗi | Sửa ở | Cách sửa | Ca test bảo vệ | Đo sau sửa |
|---|---|---|---|---|
| **Tất định câm:** `ruleEngine.ts:126` bỏ qua (`continue`) điều kiện chưa mã hóa; `filterDomain.ts:199` lọc `.not("dieu_kien_may_doc","is",null)` | `27b7358` (23/11/2026) "viết lại S9 theo §8" | S9 gom **mọi** chủ thể và điều kiện nối vào nghĩa vụ qua view cạnh (mọi trạng thái), phân loại từng cái; null không còn nghĩa là áp dụng; không cạnh + phạm vi chưa xác nhận chung → CBS `thu_vien_chua_du` | `ruleEngine.test.ts` #1, #3; `hoiQuyBaDN.test.ts` (A/B/C, §10.4) | Tất định câm 0/31 trên bản 2; 0/5 mức thuế × 4 hồ sơ (§D) |
| **"Cần bổ sung" bị rơi:** `filterDomain.ts:286–292` không tạo dòng khi không có phòng khớp và không có Ban giám đốc | `27b7358` (tách CBS khỏi định tuyến phòng) + migration 009 (`b32f60e`, 23/11: `department_id` bỏ NOT NULL) + `7bdda06` (2/12: R1 dòng "chưa gắn phòng") | Mọi kết luận CBS / AD đều có dòng; không có phòng thì dòng chưa gắn phòng, người đầu mối chọn khi duyệt | `mucThue.test.ts` "mức thuế không giao phòng nào… dòng chưa gắn phòng", "R1: dòng chưa gắn phòng giữ id qua các lượt quét" | Bản 2: 20/20 kết luận CBS có dòng lưu (4 dòng chưa gắn phòng) |
| **Không bao giờ thiếu dữ liệu:** `lib/schemas.ts:18` bắt buộc chọn ngành, trường duy nhất có điều kiện | `46c6dc3` (2/12/2026) form HS1 + HS2 | `nganh` thành `nullable()`, bỏ khỏi form; form sinh từ thư viện, mọi trường điều kiện có "Không chắc" / "Không muốn trả lời" → null → `ho_so_thieu` | `onboard.test.ts` "ngành để trống được", "null = Chưa chắc được chấp nhận"; `hoSoForm.test.ts` "để trống: null + lý do lưu riêng" | T2: để trống doanh thu → 2/2 mục CBS `ho_so_thieu` |

**Một dòng cho cột "Trạng thái sửa":**
1. Đã sửa (`27b7358`, 23/11): S9 phân loại mọi điều kiện, null ≠ áp dụng; test `ruleEngine` #1, #3, hồi quy A/B/C.
2. Đã sửa (`27b7358` + 009 + `7bdda06`, 2/12): CBS luôn có dòng, không phòng thì "chưa gắn phòng"; test `mucThue` R1.
3. Đã sửa (`46c6dc3`, 2/12): bỏ bắt buộc ngành, mọi trường điều kiện có "Không chắc"; test `onboard`, `hoSoForm`.

---

## D. Bảng 5.5 cột "Sau can thiệp" — chạy S9 thật: 5 mức thuế × 4 hồ sơ

- **Hồ sơ:**
  - A, B, C lấy nguyên `thuocTinh` từ `tests/fixtures/baDoanhNghiep.ts`; mọi khóa đều có trong từ điển 32 trường của MIS.
  - Bản 2 lấy hồ sơ đang lưu.
  - Lĩnh vực dùng chung `{thue, ke_toan}` của bản 2. Cả 5 mức thuế thuộc `thue`.
- **Năm mức thuế chỉ đọc một trường**, `khoang_doanh_thu_ky_truoc`: A `den_3_ty`, B `tren_3_den_50_ty`, C `tren_50_ty`, bản 2 `tren_3_den_50_ty`. Vì vậy B và bản 2 ra giống nhau.
- **Thư viện:** đóng băng. Ngày đánh giá 15/12/2026.

| Mức (113/VBHN-VPQH) | A (≤ 3 tỷ) | B (3–50 tỷ) | C (> 50 tỷ) | Bản 2 (3–50 tỷ) |
|---|---|---|---|---|
| Đ10 k1 — 20% (`61fd709f`) | CBS `can_chuyen_mon` | CBS `can_chuyen_mon` | CBS `can_chuyen_mon` | CBS `can_chuyen_mon` |
| Đ10 k2 — 15% (`83e3cbce`) | CBS `thu_vien_chua_du` | KAD | KAD | KAD |
| Đ10 k3 — 17% (`a6abc88c`) | KAD | CBS `thu_vien_chua_du` | KAD | CBS `thu_vien_chua_du` |
| Đ10 k4 b — 40% (`3c0b6e5a`) | CBS `can_chuyen_mon` | CBS `can_chuyen_mon` | CBS `can_chuyen_mon` | CBS `can_chuyen_mon` |
| Đ10 k4 b — 50% (`a37b2ca2`) | CBS `thu_vien_chua_du` | CBS `thu_vien_chua_du` | CBS `thu_vien_chua_du` | CBS `thu_vien_chua_du` |

| Chỉ số (HE_THONG §14.4) | Tính tay (report) | Hệ chạy thật | Khớp? |
|---|---|---|---|
| Δ = số tập "áp dụng" khác nhau | 3 | **1** (cả 4 hồ sơ có tập AD rỗng) | **Lệch** |
| Tỉ lệ cần bổ sung | 5/20 | **15/20** (`can_chuyen_mon` 8, `thu_vien_chua_du` 7) | **Lệch** |
| Tỉ lệ tất định câm | 0/5 | **0/5** | Khớp |

**Vì sao lệch.** Δ = 3 khớp với cách tính "mỗi hồ sơ nhận đúng một mức theo khoảng doanh thu": A 15%, B và bản 2 17%, C 20%. Hệ không ra như vậy vì ba lý do, đều nằm ở thư viện, không ở S9:
1. **Mức 20%:** hai điều kiện "trừ trường hợp quy định tại các khoản 2, 3 và 4" và "ưu đãi thuế suất quy định tại Điều 13" được gán **C6**. Vì vậy 20% ra CBS `can_chuyen_mon` với mọi hồ sơ, kể cả C (> 50 tỷ). Đây là cách dùng C6 làm mã chứa mọi thứ đã ghi ở Q29.
2. **Mức 15% / 17% đúng khoảng doanh thu:** điều kiện C1 thỏa, nhưng ngoại lệ bác bỏ từ 113 Đ18 k4 (`31db6037`) chưa xác định, vì mục này "có điều kiện" mà chưa có cạnh điều kiện (T3). Kết quả là CBS `thu_vien_chua_du`, không ra AD.
3. **Mức 40% / 50%** (Đ10 k4 b): một mục mang điều kiện C6, một mục chưa có điều kiện (T3). Cả hai ra CBS với mọi hồ sơ.

Nếu đếm số **bộ kết luận** khác nhau (AD / KAD / CBS cho cả 5 mức) thì ra 3 (A; B và bản 2; C). Nhưng đó không phải định nghĩa Δ ở §14.4 (tập "áp dụng").

**Số dùng cho report:** Δ = 1, cần bổ sung 15/20, tất định câm 0/5. Ghi kèm ba lý do trên. Không giữ số tính tay.

---

## E. Mục 6.6

### E1. Ba câu trong report có còn đúng sau can thiệp không

| Câu | Trạng thái | Số liệu / căn cứ |
|---|---|---|
| (a) "Cờ seed của dữ liệu mẫu cho phép đổi trạng thái duyệt ngoài hàm duyệt nếu có quyền SQL trực tiếp" | **Còn đúng** (cơ chế còn) | Nhánh `nexora.seed` vẫn ở đầu `guard_trang_thai_duyet` (`002_ner_graph.sql:583`); không migration nào sau định nghĩa lại hàm. Cờ chỉ bật được bằng SQL trực tiếp (PostgREST không cho gọi `set_config`). Script nạp lại thư viện từ chối chạy nếu cờ bật (`scripts/mis/nap-lai-thu-vien.mjs:234`). Trên MIS 15/12: 117 entity đã xử lý, **0** không có bản ghi `approvals`; quyết định cuối trong `approvals` khác trạng thái hiện tại: **0**; 77 cạnh đã xử lý đều có bản ghi `approvals` riêng. Không thấy dấu hiệu đã dùng cờ |
| (b) "Kích hoạt văn bản không ghi bảng phê duyệt" | **Còn đúng** | `activateVanBan` (`lib/data/mutations.ts:138`) UPDATE thẳng `van_ban.trang_thai`; bảng `approvals` không có cột văn bản (cột: `entity_id`, `diagnostic_id`, `relationship_id`, …). Vết duy nhất trên MIS là `updated_at` của 2 văn bản `active` (13/12/2026, 14:42 giờ VN) |
| (c) "Hai nghĩa vụ Luật 108 có bản ghi 'đã duyệt' nhưng đang ở trạng thái từ chối" | **Không còn áp dụng** cho hệ sau can thiệp. Câu vẫn đúng với prod trước can thiệp (`research/baseline/SUMMARY.md` dòng 37–38) | MIS là CSDL mới; Luật 108 nạp lại ở `cho_duyet` và duyệt lại. Trên MIS 15/12: 0/129 entity `tu_choi` có bản ghi `da_duyet`; 0 entity lệch giữa quyết định cuối và trạng thái hiện tại; 195 bản ghi `approvals`, 0 thiếu người duyệt |

### E2. Q22 — một câu cho 6.6

> Vì S9 ghi kết quả bằng phiên đăng nhập của người gọi, tài khoản khách hàng gọi thẳng API vẫn sửa được kết luận trên dòng chờ duyệt của chính mình (`trang_thai_ap_dung`, `ly_do`, `thuoc_tinh_thieu`; `ngay_danh_gia` sửa được cả trên dòng đã xử lý), nhưng không sửa được trạng thái duyệt, người duyệt hay dòng của công ty khác. Kiểm soát bù là tính lại S9 từ hồ sơ đang lưu và so từng dòng (`--doi-chieu`, `--kiem`); lần kiểm gần nhất (15/12/2026, §F) lệch 0/31.

### E3. Số liệu bảo mật sau 013, so với `e-security.md` (MIS, 10/12)

| Chỉ số | MIS 10/12 (sau 012) | 15/12 (sau 013) | Nguồn 15/12 |
|---|---|---|---|
| Bảng `public` bật RLS | 18/18 | 18/18 | Local, dựng từ tag |
| Policy RLS | 40 | 40 | Local |
| Hàm `public` / `security definer` / không cố định `search_path` | 32 / 11 / 0 | 32 / 11 / 0 | Local |
| Trigger người dùng | 21 | 21 | Local |
| Quét quyền `anon` (bảng, sequence, hàm gọi được) | 0 / 0 / 0 | 0 / 0 / 0 | Local (`quet_quyen_chi_doc.sql` dòng 1–3) |
| Quyền mặc định `supabase_admin` cấp `anon` (nền tảng đặt) | 3 | Local 0 (không có vai này); **MIS chưa kiểm lại** | – |
| Cột `diagnostics` khách hàng UPDATE được | 6 | **8** (+ `ly_do`, `ngay_danh_gia`, migration 013) | Local |
| Bản ghi `approvals` / thiếu người duyệt | 181 / 0 | 195 / 0 | **MIS** (supabase-js) |

013 chỉ thêm một lệnh GRANT theo cột; các số khác không đổi.

**Chưa kiểm trên MIS hôm nay:** các số đếm trên catalog cần SQL Editor (dán `docs/mis/quet_quyen_chi_doc.sql` và `research/evidence/e-security-counts.sql`). Script ở đây không dùng kết nối SQL trực tiếp. Cột "15/12" là cụm local dựng từ cùng chuỗi migration 002–013; ngày 10/12 đã kiểm schema local và MIS lệch 0 (`c-erd.md`, khi đó đến 012).

### E4. Đoạn thay cho "[Điền: sao lưu…]" (≤ 120 từ)

> Dữ liệu chạy trên gói Supabase Free, không có sao lưu tự động (đọc trong Dashboard ngày 10/12/2026, chưa kiểm lại). Cấu trúc cơ sở dữ liệu dựng lại được từ chuỗi migration 002–013: ngày 15/12/2026, bản dựng lại từ phiên bản đóng băng trên PostgreSQL 17 cục bộ chạy đạt 184/184 ca kiểm thử. Thư viện đóng băng được giữ bằng dấu vân tay sáu phần (2 văn bản, 19 đoạn, 129 thực thể, 88 cạnh, 8 mã, 32 trường); mọi lần kiểm sau triển khai đều khớp, lần gần nhất ngày 15/12/2026. Đầu ra gốc của mô hình ngôn ngữ được khóa trong nhật ký lượt chạy. Khôi phục dữ liệu từ bản sao lưu: chưa kiểm.

---

## F. Kiểm đóng băng

- **Lần gần nhất trước khi đẩy file này:** 15/12/2026 15:25 giờ VN, sau merge PR #9 (`33186b8`).
  - Lệnh: `node scripts/research/dong-bang.mjs --kiem --khach 0c883f8b-a228-48a7-bba8-87a4e9249964`.
  - Kết quả: kết luận lệch 0, vết lệch 0/31, hồ sơ khớp, dấu vân tay 6/6 (2 văn bản, 19 đoạn, 129 entity, 88 cạnh, 8 mã, 32 trường).
- **Sau khi đẩy file này:** chạy lại cùng lệnh; kết quả báo trong phiên làm việc. File này chỉ thêm tài liệu trong `research/`, nên đây là thay đổi loại (b) theo `docs/mis/DONG_BANG.md`.
