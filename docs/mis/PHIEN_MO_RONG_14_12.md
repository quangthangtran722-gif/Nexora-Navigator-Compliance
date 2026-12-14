# Phiên mở rộng thư viện, tối 14/12 (dời từ chiều): một điều kiện, 113 Đ5 k1

> Chủ repo chốt 13/12: **chỉ** 113 Đ5 k1. Bỏ 113 Đ11 k1 (lý do ở `research/dong-bang/KHA_THI_MO_RONG_THU_VIEN.md` §1).
> Dự kiến kết quả ghi **trước** phiên: `research/dong-bang/du-kien-doanh-nghiep-a-gd3.json`, commit `4a19e0b`, không sửa sau.
> Nhãn trên màn hình đọc từ code nhánh `mis/rebuild` ngày 13/12. **Nếu PR #7 của Ngọc merge trước phiên**, trợ lý đọc lại nhãn trước khi bắt đầu.

## Nguyên văn và việc cần làm

**113/VBHN-VPQH Điều 5 khoản 1** (chunk `270beb31`):

> "1. Kỳ tính thuế thu nhập doanh nghiệp được xác định theo năm dương lịch hoặc năm tài chính do doanh nghiệp lựa chọn, trừ trường hợp quy định tại khoản 2 Điều này.
> **Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch thì thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện.**"

- Nghĩa vụ "Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện" (`47f76e01`) đã duyệt và khóa. Hiện chỉ nối với chủ thể C0 "Doanh nghiệp", nên S9 ra
  "cần bổ sung, thư viện chưa đủ" ở mọi hồ sơ.
- Câu in đậm là **một** điều kiện, **một** trường (`ky_tinh_thue_tndn`), không có AND/OR, không phải suy diễn. LLM không tách câu này thành điều kiện. Thêm tay qua 012,
  cùng đường với Đ48 k6 ở phiên bước 3.
- Câu trích để dán: **`docs/mis/can_cu_D5k1.txt`** (lấy thẳng từ `noi_dung` của chunk trên MIS; trợ lý đã kiểm: khớp đúng 1 lần). Dùng cho **cả** ô trích dẫn
  của điều kiện (1a) **lẫn** ô căn cứ của cạnh (1b).

**Hai vai, không đổi vai giữa chừng:** **chủ repo = người tạo** (thêm điều kiện, thêm cạnh); **HA = người duyệt** (gán mã, điền điều kiện máy đọc, duyệt).
CSDL chặn người tạo tự duyệt (012, 008). **HA không sửa cạnh.** Bấm sai thì HA từ chối, chủ repo tạo lại.

## 0. Trước phiên

1. Chủ repo báo trợ lý. Trợ lý chạy (chỉ đọc MIS):

   ```
   node scripts/research/dong-bang.mjs --doi-chieu 334b5614-ed07-4aa4-84b9-804e2b26ef57        # Doanh nghiệp A phải KHỚP trước khi bắt đầu
   node scripts/research/siet-s9.mjs --nhan mo-rong-truoc --ra research/s9-mo-rong
   ```

   Phải chụp **trước 1a**: view cạnh tính cả cạnh đang chờ duyệt.
2. Không ai bấm "Quét lại tất cả" hay sửa hồ sơ Doanh nghiệp A cho tới bước 4.

## 1. Chủ repo, trên màn `/canh` ("Cạnh điều kiện và ngoại lệ", có liên kết ở đầu trang Kiểm duyệt văn bản)

Có thể chọn ô lọc **"Văn bản"** = 113/VBHN-VPQH để danh sách ngắn lại.

**1a. Khung "Thêm điều kiện bằng tay"**

| Ô trên màn hình | Giá trị |
|---|---|
| Phần văn bản | `113/VBHN-VPQH · Điều 5 (khoản 1; 2) · Kỳ tính thuế` |
| Điều khoản (vd: Điều 48, khoản 6) | `Điều 5, khoản 1` |
| Tên điều kiện | `Doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch` |
| Trích dẫn gốc: chép nguyên văn, ít nhất 20 ký tự | dán nguyên dòng trong `docs/mis/can_cu_D5k1.txt` |

Dưới ô trích dẫn phải hiện **"Căn cứ khớp nguyên văn phần văn bản của mục nguồn."** Bấm **"Thêm điều kiện (chờ duyệt)"**. Màn báo "Đã thêm. Mở màn Kiểm duyệt văn bản…".

**1b. Khung "Thêm cạnh"**

| Ô trên màn hình | Giá trị |
|---|---|
| Loại cạnh | `Điều kiện của nghĩa vụ` |
| Nghĩa vụ hoặc mức thuế nhận cạnh | `113/VBHN-VPQH · Điều 5, khoản 1 · Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện (đã duyệt)` |
| Mục nguồn (điều kiện hoặc ngoại lệ) | `113/VBHN-VPQH · Điều 5, khoản 1 · Doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch (chờ duyệt)` (điều kiện vừa thêm ở 1a) |
| Căn cứ: chép nguyên văn từ phần văn bản của mục nguồn | dán lại đúng dòng trong `docs/mis/can_cu_D5k1.txt` |

- **Chú ý ô đích:** Điều 5 khoản 1 có **hai** nghĩa vụ. Chọn **"Thông báo với cơ quan thuế…"**, **không** chọn "Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính".
- Phải hiện "Căn cứ khớp nguyên văn phần văn bản của mục nguồn.", rồi bấm **"Thêm cạnh (chờ duyệt)"**.

## 2. HA, trên màn "Kiểm duyệt văn bản"

Tab **`113/VBHN-VPQH · Phần … · Điều 5 (khoản 1; 2)`** hiện lại: 012 mở lại phần văn bản khi có điều kiện thêm tay. Mở mục **"Doanh nghiệp lựa chọn năm tài chính khác với năm
dương lịch"** (điều kiện, chờ duyệt). **Không** đụng mục nào khác trong tab: các mục đó đã khóa.

| # | Ô / nút | Giá trị |
|---|---|---|
| 2a | Phân loại điều kiện → **Mã điều kiện** | `C2 — Phân loại dứt khoát` |
| 2b | Nút **"Điền điều kiện"** → **Thuộc tính hồ sơ** | `Kỳ tính thuế thu nhập doanh nghiệp` |
| 2c | **Toán tử** | `=` |
| 2d | **Giá trị** | **`nam_tai_chinh_khac`**: danh sách này hiện **mã**, không hiện nhãn. **Không** chọn `nam_duong_lich` |
| 2e | **"Lưu điều kiện"** | Dòng hiển thị phải đọc: **"Kỳ tính thuế thu nhập doanh nghiệp = Năm tài chính khác năm dương lịch"** |
| 2f | **"Duyệt"** | Chủ repo bấm sẽ bị chặn (người thêm không tự duyệt) |

**Vì sao chọn `nam_tai_chinh_khac`:** nguyên văn là "Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch **thì** thông báo…". Nghĩa vụ áp dụng khi điều kiện
đúng, tức khi kỳ tính thuế **là** năm tài chính khác.

## 3. HA, trên `/canh`, khung "Cạnh chờ duyệt riêng"

Cạnh điều kiện từ 1b (người tạo: "chuyên viên khác") → **"Duyệt cạnh"**. Làm **sau** 2f. Nếu điều kiện còn chờ, màn hiện "Một đầu cạnh còn chờ duyệt: duyệt hai đầu
trước." và không duyệt được.

## 4. Chủ repo: cập nhật Doanh nghiệp A

Màn **"Cập nhật khách hàng"** (`/quet-lai`) → hàng Doanh nghiệp A → nút **"Thao tác"** → **"Cập nhật khách hàng này"**. **Chỉ** hàng này, **không** bấm "Quét lại tất cả".
Báo trợ lý.

Các hồ sơ khác (hồ sơ tập của Ngọc, dự phòng) **không** cập nhật theo: `--doi-chieu` trên các hồ sơ đó sẽ **lệch** ở Đ5 k1 cho tới khi được cập nhật. Tạo tài khoản dự
phòng **sau** phiên. Form onboarding từ giờ hỏi thêm câu phần 1 "Kỳ tính thuế thu nhập doanh nghiệp".

## 5. Trợ lý, sau bước 4 (chỉ đọc)

```
node scripts/research/dong-bang.mjs --chup 334b5614-ed07-4aa4-84b9-804e2b26ef57 --nhan doanh-nghiep-a-gd3a --so-voi gd3a_sau_phien_truoc_tra_loi --kem-nhat-ky
node scripts/research/siet-s9.mjs --nhan mo-rong-sau --ra research/s9-mo-rong
node scripts/research/siet-s9.mjs --so-sanh mo-rong-truoc mo-rong-sau --ra research/s9-mo-rong --chi mo_rong
node scripts/research/siet-s9.mjs --so-sanh mo-rong-truoc mo-rong-sau --ra research/s9-mo-rong
```

## 6. Chủ repo: Doanh nghiệp A trả lời kỳ tính thuế, MỘT LẦN

Đăng nhập tài khoản Doanh nghiệp A → khối **"Cần bổ sung thông tin"** → câu **"Kỳ tính thuế thu nhập doanh nghiệp"** → chọn **"Năm dương lịch"** → **"Lưu câu trả lời"**.

- Chỉ lưu **một lần**: phần trả lời ở khối này không sửa lại được trên giao diện (Q24). Câu này là phần 1, nên vẫn sửa được ở màn Hồ sơ, nhưng **không** dùng đường đó trong phiên.
- Báo trợ lý ngay sau khi lưu.

## 7. Trợ lý, sau bước 6 (chỉ đọc)

```
node scripts/research/dong-bang.mjs --chup 334b5614-ed07-4aa4-84b9-804e2b26ef57 --nhan doanh-nghiep-a-gd3 --so-voi gd3b_sau_tra_loi_nam_duong_lich --kem-nhat-ky
node scripts/research/dong-bang.mjs --doi-chieu 334b5614-ed07-4aa4-84b9-804e2b26ef57 --ghi doanh-nghiep-a-gd3
```

Sau đó: cập nhật Q25 (2/9 trường từ điển), ghi kết quả vào `research/dong-bang/KET_QUA_BUOC4.md`. Đóng băng (`--ghi-van-tay` + git tag) chỉ làm khi đủ ba việc:
phiên xong, đã chụp gd3, PR #7 đã merge.

## Dự kiến (từ `du-kien-doanh-nghiep-a-gd3.json`, ngày đánh giá 2026-12-14)

| Giai đoạn | Hồ sơ A | Tổng | Đ5 k1 "Thông báo… trước khi thực hiện" |
|---|---|---|---|
| gd2 (đã chụp 13/12) | loại hình + doanh thu | 9 AD · 21 CBS · 1 KAD | CBS `thu_vien_chua_du` |
| Giữa phiên (điều kiện, cạnh còn chờ) | như gd2 | 9 · 21 · 1 | CBS `thu_vien_chua_du` (không đổi) |
| **gd3a**: sau bước 4, chưa trả lời | như gd2 | **9 · 21 · 1** | **CBS `ho_so_thieu`**, thiếu `ky_tinh_thue_tndn` |
| **gd3b**: sau bước 6, "Năm dương lịch" | + `ky_tinh_thue_tndn = nam_duong_lich` | **9 AD · 20 CBS · 2 KAD** | **KAD** (`dieu_kien_khong_thoa`) |

- 30 mục còn lại không đổi so với gd2. Đây là **nghĩa vụ** đầu tiên ra "không áp dụng" (KAD kia là mức thuế 15%).
- Tổng gd3b là **9 · 20 · 2**, không phải "9 · 21 · 2": thư viện có 31 mục, Đ5 k1 chuyển từ CBS sang KAD.
- Bốn hồ sơ mẫu của `siet-s9` (ngày 2026-12-09): H1, H2, H4 có `ky_tinh_thue_tndn = nam_duong_lich` → Đ5 k1 **KAD**; H3 (trống) → **CBS `ho_so_thieu`**.
  "Xác định kỳ tính thuế…" (`a800b111`) không đổi ở cả bốn hồ sơ.
- Thư viện sau phiên so với lúc dự kiến: `entities` và `canh` **phải** đổi (thêm 1 điều kiện, 1 cạnh). `chunks` về như cũ (phần văn bản về `hoan_tat` khi HA duyệt xong).
  Các phần còn lại không đổi.

Ra khác bảng trên thì trợ lý báo và đọc lại từ phần "cạnh nối vào" của `--chi mo_rong`, **không sửa dự kiến cho khớp**.

**Câu kiểm sau phiên (SQL Editor, chỉ đọc).** Ba cột đầu phải ra `1 | 1 | hoan_tat`; cột thứ tư là điều kiện máy đọc:

```sql
select (select count(*) from public.entities e join public.van_ban_chunks c on c.id = e.chunk_id
         where c.id::text like '270beb31%' and e.nguoi_tao_id is not null and e.trang_thai_duyet = 'da_duyet' and e.ma_dieu_kien = 'C2') as dieu_kien_tay,
       (select count(*) from public.entity_relationships r
         where r.target_entity_id = '47f76e01-6571-4c72-8a21-b08a5a20a621' and r.loai_relationship = 'dieu_kien' and r.trang_thai_duyet = 'da_duyet') as canh,
       (select trang_thai from public.van_ban_chunks where id::text like '270beb31%') as chunk,
       (select dieu_kien_may_doc from public.entities e where e.chunk_id::text like '270beb31%' and e.nguoi_tao_id is not null) as dk;
```

## Diễn biến tối 14/12 (trợ lý ghi, chỉ đọc MIS lúc 21:18–21:30)

- **§0 không chạy.** Trợ lý không nhận được tin báo trước bước 1a, nên không có `--doi-chieu` trước phiên và không có `siet-s9 --nhan mo-rong-truoc`.
  Mốc "trước" còn lại: `ket-qua-doanh-nghiep-a-gd2.json`, `doi-chieu-doanh-nghiep-a-gd2.json` (13/12) và dự kiến `du-kien-doanh-nghiep-a-gd3.json` (`4a19e0b`). So sánh
  `--so-sanh mo-rong-truoc mo-rong-sau` **không làm được**.
- **Thư viện đúng như kịch bản.** Điều kiện `8b3717cd` (C2, `ky_tinh_thue_tndn eq nam_tai_chinh_khac`, `da_duyet`, tạo 20:55) và cạnh `003cb006` (`dieu_kien` → `47f76e01`,
  `da_duyet`, người tạo khác người duyệt). Form sinh từ thư viện (`cau_hoi_ho_so`) giờ có `ky_tinh_thue_tndn` (phần 1).
- **`siet-s9 --nhan mo-rong-sau` khớp dự kiến:** Đ5 k1 "Thông báo…" H1, H2, H4 → KAD `dieu_kien_khong_thoa`; H3 → CBS `ho_so_thieu` thiếu `ky_tinh_thue_tndn`.
- **Bước 4 ("Cập nhật khách hàng này" cho A) không để lại lượt chạy nào trên MIS.** `pipeline_runs` từ 0h 14/12 chỉ có 2 lượt `generate_diagnostic` (tài khoản tập, sáng).
  31 dòng `diagnostics` của A vẫn `filter_run_id` 13/12, `ngay_danh_gia` 2026-12-13. **Chủ repo xác nhận: bước 4 bị bỏ sót** (chưa bấm; không lỗi, không có gì chạy trên prod).
- **Bước 4 làm lúc 21:25** trên preview `mis/rebuild`, tài khoản chuyên viên. Nhật ký ghi **6 lượt `filter_domain`, `kich_hoat = rescan`, 21:25:26–21:26:37, một lượt cho mỗi
  khách hàng** (A là `c448d2a2`). `kich_hoat = rescan` chỉ do `POST /api/pipeline/rescan` ghi, tức nút **"Cập nhật tất cả"**, không phải nút một dòng như §4. Cùng hàm
  `filterDomain`, nên kết luận của A không khác; các hồ sơ khác (tập, dự phòng cũ, ba hồ sơ mẫu `a0000000-…`) cũng được cập nhật theo thư viện mới.
- **gd3a chụp lại: `ket-qua-doanh-nghiep-a-gd3a-lan2.json`, lệch 0/31 so với dự kiến** (9 AD · 21 CBS · 1 KAD). Đ5 k1 "Thông báo…" = CBS `ho_so_thieu`, thiếu
  `ky_tinh_thue_tndn`, lượt `c448d2a2`. Đây là gd3a dùng cho báo cáo.
- **`ket-qua-doanh-nghiep-a-gd3a.json` chụp lúc A chưa được đối chiếu lại** → lệch 1/31 (Đ5 k1 "Thông báo…": dự kiến CBS `ho_so_thieu`, thực CBS `thu_vien_chua_du`
  = kết luận 13/12). **Không dùng làm gd3a.** Giữ file (không xóa file trong research/); bản dùng là `…-gd3a-lan2.json` (dòng trên).
- **Bước 6, 21:31 (tài khoản A, khối Cần bổ sung): người nhập chọn nhầm đáp án** — chọn "Năm tài chính khác năm dương lịch" thay vì "Năm dương lịch" (chủ repo xác nhận).
  Doanh nghiệp thật dùng **năm dương lịch** (`research/dong-bang/HO_SO_DOANH_NGHIEP_A.md`). Hồ sơ A lưu `ky_tinh_thue_tndn = nam_tai_chinh_khac` (lượt `46762be9`,
  `kich_hoat = filter`, chỉ `47f76e01`). Đ5 k1 "Thông báo…" thành "áp dụng"; hệ tự chạy `generate_diagnostic` (`c88b4797`) cho mục đó.
  Màn báo "Đã đối chiếu lại 1 nghĩa vụ, còn 0 nghĩa vụ cần bổ sung thông tin." (Q27).
- **§7 đã chạy trên hồ sơ nhập nhầm → KHÔNG phải gd3.** Hai file đổi tên (giữ nguyên nội dung):
  `ket-qua-doanh-nghiep-a-chon-nham-21h31.json` và `doi-chieu-doanh-nghiep-a-chon-nham-21h31.json` (tên gốc `…-gd3.json`; trường `nhan` bên trong vẫn ghi
  `doanh-nghiep-a-gd3` vì được ghi lúc chụp). Kết quả: 10 AD · 20 CBS · 1 KAD; so với dự kiến gd3b (năm dương lịch) lệch 1/31 ở Đ5 k1 (dự kiến KAD, thực AD).
  **Lệch là do nhập sai, không do hệ:** với `nam_tai_chinh_khac`, điều kiện C2 `ky_tinh_thue_tndn eq nam_tai_chinh_khac` thỏa, chủ thể C0 → "áp dụng"; S9 tính lại độc
  lập từ hồ sơ đang lưu ra AD, khớp kết luận đang lưu (đối chiếu: 0 lệch / 31, vết đủ). Tức với đáp án này, dự kiến đúng là AD.
- **Câu kiểm cuối phiên (qua API, chỉ đọc):** `1 | 1 | hoan_tat | {ky_tinh_thue_tndn eq nam_tai_chinh_khac}`; 0 entity chờ duyệt trong phần văn bản đó. Đạt.
- **Chưa có gd3.** Chờ chủ repo chọn cách sửa (sửa ở màn Hồ sơ của A, hoặc tạo hồ sơ "Doanh nghiệp A" bản 2). Không sửa DB tay.
- **Hồ sơ "Doanh nghiệp A" bản 2 (chủ repo chọn cách (b), 14/12):** `customer_id` `0c883f8b-a228-48a7-bba8-87a4e9249964`, tạo 21:39:12 trên preview `git-mis-rebuild`,
  tài khoản mới. Hồ sơ lưu (trợ lý đọc, chỉ đọc): `loai_hinh_kinh_doanh = doanh_nghiep`, `ky_tinh_thue_tndn = nam_duong_lich`, `khoang_doanh_thu_ky_truoc = tren_3_den_50_ty`,
  không trường để trống; lĩnh vực Thuế + Kế toán; phòng Kế toán + Ban Giám đốc, mã và email trống giống A cũ. Lượt: onboarding `3483df1a` (21:39:13) → 3 lượt
  `generate_diagnostic` → trả lời doanh thu `540e10a1` (21:40:38, 2 mục 15%, 17%).
  - `ket-qua-doanh-nghiep-a-ban2-gd1.json` (`--den-luot 3483df1a`, nhật ký lượt onboarding): 9 AD · 21 CBS (13 `thu_vien_chua_du`, 6 `can_chuyen_mon`, 2 `ho_so_thieu`) ·
    1 KAD (Đ5 k1). Script tự so với dự kiến gd1 của A cũ (13/12, trước phiên) → lệch 1/31 ở Đ5 k1; lệch đó là do thư viện đổi trong phiên, không phải lỗi. Chỉ để tham khảo.
  - **gd3 = `ket-qua-doanh-nghiep-a-ban2-gd3.json`: lệch 0/31 so với dự kiến `gd3b_sau_tra_loi_nam_duong_lich`** → **9 AD · 20 CBS · 2 KAD** (Đ5 k1, Đ10 k2 mức 15%).
    Dòng "CHÚ Ý: hồ sơ thực ≠ hồ sơ của giai đoạn" là báo giả: cùng ba cặp khóa = giá trị, chỉ khác thứ tự khóa.
  - `doi-chieu-doanh-nghiep-a-ban2-gd3.json`: 0 lệch kết luận, 0 lệch vết / 31. **30 dòng `diagnostics` cho 31 mục:** Đ5 k1 KAD ngay từ onboarding nên không có dòng
    (S9 không tạo dòng mới cho "không áp dụng", chỉ đổi dòng cũ còn chờ duyệt — `filterDomain.ts`); kết luận và vết nằm ở nhật ký lượt `3483df1a`. Hệ quả trên màn: lọc
    "Không áp dụng" của bản 2 hiện **1** mục (Đ10 k2), không phải 2.
- **Hồ sơ tham chiếu đóng băng từ 14/12 là bản 2.** Hồ sơ A cũ `334b5614` giữ nguyên làm vết (gd1, gd2, gd3a-lan2, lần nhập nhầm 21:31); không sửa, không xóa.
