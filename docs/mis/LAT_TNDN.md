# Lát TNDN ~30 entity — tiêu chí chọn (viết và commit TRƯỚC khi lọc)

> Lập 23/11/2026 theo nhật ký thiết kế #24. Tiêu chí, bảng cụm từ và quy tắc kéo theo dưới đây được commit **trước** khi
> chạy `scripts/mis/loc-lat-tndn.mjs` trên bất kỳ văn bản nào, như cách làm ở `UU_TIEN_LUAT_108.md`. Kết quả lọc ghi ở §6
> sau khi chạy. Sửa tiêu chí sau khi đã thấy kết quả lọc: chỉ khi một cụm từ sai chính tả so với nguyên văn, ghi vết ở §7.

## 1. Mục đích

Lát này phục vụ hai việc:

1. **Cho S9 điều kiện thật để phân biệt hồ sơ.** MVP chỉ có một doanh nghiệp test; thư viện phải có quy định mà kết luận
   đổi theo hồ sơ, nếu không S9 trả cùng một kết luận cho mọi hồ sơ (cổng §5).
2. **Đo ngoài mẫu cho `phan-luong-v1`** (đóng băng vĩnh viễn, `research/bao-cao/PHAN_LUONG.md` §4). Lát không ngẫu nhiên:
   chọn theo khả năng phân biệt nên giàu điều kiện / ngưỡng hơn một luật đầy đủ. Số đo trên lát không đại diện cho một luật.

## 2. Tiêu chí duy nhất (chủ repo chốt 23/11)

**Một đơn vị vào lát khi và chỉ khi điều kiện trong nguyên văn của nó phân biệt được hồ sơ theo một trong 9 trường của
nhật ký #19.** Vận hành hóa bằng bảng cụm từ §3, áp máy móc:

- **Đơn vị** là khoản; khoản có điểm thì đơn vị là điểm (câu dẫn của khoản ghép vào làm ngữ cảnh). Đoạn không đánh số sau một
  khoản thuộc khoản đó.
- **PB (phân biệt):** nguyên văn đơn vị (chữ thường, gộp khoảng trắng) chứa ít nhất một cụm ở §3.
- **Loại C5:** đơn vị khớp PB **chỉ** qua ngưỡng doanh thu mà ngưỡng đó do Chính phủ quy định (cụm "mức do Chính phủ quy
  định", "từ mức Chính phủ quy định", "mức Chính phủ quy định"; thêm 2/12 theo nguyên văn: "mức quy định của Chính phủ") → không phân biệt được (mọi hồ sơ nhận `thu_vien_chua_du`),
  **không** vào lát; ghi vào danh sách loại kèm lý do.
- **Phạm vi:** bỏ Đ1, Đ6, Đ19, Đ20 (nhật ký #20).

## 3. Bảng cụm từ (cố định)

| Trường (#19) | Cụm khớp trong nguyên văn |
|---|---|
| `khoang_doanh_thu_ky_truoc` | "doanh thu năm không quá", "doanh thu năm từ trên", "doanh thu năm trên", "doanh thu năm từ mức", "tỷ đồng" (khi đơn vị có "doanh thu") |
| `phuong_phap_tinh_thue_tndn` | "phương pháp kê khai", "tỷ lệ % trên doanh thu", "tỷ lệ phần trăm trên doanh thu" |
| `ky_tinh_thue_tndn` | "năm dương lịch", "năm tài chính" |
| `nhom_thu_nhap_tndn_d18k3` | "trò chơi điện tử trên mạng", "tiêu thụ đặc biệt", "dầu khí", "tài nguyên quý hiếm", "khai thác khoáng sản", "chuyển nhượng bất động sản" |
| `chuyen_nhuong_von` | "chuyển nhượng vốn", "chuyển nhượng quyền góp vốn", "chuyển nhượng dự án đầu tư" |
| `loai_hinh_doanh_nghiep` | "công ty trách nhiệm hữu hạn", "công ty cổ phần", "công ty hợp danh", "doanh nghiệp tư nhân" |
| `niem_yet` | "niêm yết" |
| `doi_thong_tin_dang_ky` | "thay đổi nội dung đăng ký doanh nghiệp", "thay đổi ngành, nghề" |
| `doi_co_dong_ndt_nuoc_ngoai` | "cổ đông là nhà đầu tư nước ngoài" |

## 4. Kéo theo — ngoại lệ của đơn vị đã vào lát

Đơn vị **không** khớp PB nhưng là ngoại lệ của một đơn vị PB thì vào lát, đánh dấu **KT**, **không** tính là phân biệt:

- đơn vị PB ghi "trừ trường hợp quy định tại khoản …" → các khoản đó của cùng Điều;
- đơn vị ghi "không áp dụng" và dẫn chiếu tới (Điều, khoản) của một đơn vị PB;
- **(thêm 2/12, §7)** chiều ngược, **chỉ cho Đ10 k1 và Đ11 k1**: hai mức gốc này ghi "trừ trường hợp quy định tại khoản …" mà
  ít nhất một khoản được dẫn, cùng Điều, là PB → vào lát. Không áp cho đơn vị khác; KT không kéo tiếp KT.

Lý do: bỏ ngoại lệ thì S9 kết luận "áp dụng" ở chỗ luật nói "trừ khi …" — lát nhỏ hơn nhưng **sai** (ví dụ bỏ Đ18 k4 thì
doanh nghiệp 2 tỷ nhận "áp dụng 15%" thay vì "cần bổ sung, `can_chuyen_mon`", §10.4). KT không phải tiêu chí chọn thứ hai:
nó giữ cho kết luận của đơn vị PB đúng.

## 5. Cổng sau khi nạp (chủ repo chốt 23/11)

Sau khi lát được duyệt: chạy S9 với hai hồ sơ khác nhau rõ rệt — doanh thu kỳ trước **2 tỷ** và **80 tỷ**, các trường khác
giống nhau — đếm số nghĩa vụ có kết luận khác nhau giữa hai hồ sơ. **Bằng 0 → lát chọn sai, phải chọn lại.** Báo số cho chủ
repo trước khi làm form.

> **2/12 — cổng này đang chờ chủ repo định nghĩa lại.** Nguyên văn đếm "**nghĩa vụ** có kết luận khác nhau". Sau phương án (b), S9 kết luận cả trên `muc_thue` mà mức thuế không phải nghĩa vụ. Mô
> phỏng trên 57 đề xuất X1 (chưa duyệt, không ghi DB): nghĩa vụ khác nhau **0**; mức thuế khác nhau **1** (duyệt nguyên trạng) hoặc **2** (Đ10 k1 và k2, khi có hai cạnh thay thế). Đổi định
> nghĩa thành "kết luận" là **đổi sau khi đã thấy số**; nếu đổi thì báo cáo nêu cả hai con số.

## 6. Kết quả lọc

> **Con số 26 (23/11) và 28 (2/12) dưới đây là trên BẢN GỐC 67/2025, không phải con số cuối.** Bản gốc không có năm khoản chèn (Đ4
> k11a, k11b, k14a; Đ13 k1a; Đ20 k1a) và ba điểm chèn (Đ12 k2 e1, e2; Đ13 k4 d). Kết quả chính thức: §6.1.

File `113-vbhn-vpqh.pdf` tải đầu tiên 2/12 **không phải** văn bản này: đó là số 113 của năm **2025**, hợp nhất Luật Thương mại (ký tháng 8/2025). Số VBHN đánh lại từ đầu
mỗi năm; nhận đúng file bằng **tên luật + căn cứ có 09/2026/QH16 + 20 điều**, không bằng số.

**Chạy thử 23/11 trên bản gốc Luật 67/2025/QH15** (`research/lat-tndn/thu-ban-goc-67-2025.md`) — không phải lát chính thức;
bản gốc không có Đ4 k14a. 171 đơn vị xét → **PB 23, KT 3, loại C5 0** = 26 đơn vị. Ba điểm thấy được, chưa sửa gì:

1. **Bỏ sót mức gốc:** Đ10 k1 (thuế suất 20%, "trừ trường hợp quy định tại các khoản 2, 3 và 4") và Đ11 k1 (cách tính
   thông thường, "trừ trường hợp quy định tại khoản 2") **không** vào lát. Kết luận của chúng đổi theo doanh thu, nhưng qua
   dẫn chiếu tới khoản PB chứ không qua cụm từ; quy tắc KT §4 chỉ kéo chiều PB → ngoại lệ, không kéo chiều ngược. Thiếu Đ10 k1
   thì hồ sơ 80 tỷ không nhận kết luận nào về thuế suất. Đề xuất sửa ở §7 (chờ chủ repo).
2. **Khớp nhầm theo cụm (giữ nguyên, quyết ở bước duyệt):** Đ4 k11 c ("Công ty trách nhiệm hữu hạn một thành viên quản lý tài
   sản của các tổ chức tín dụng" — một đơn vị cụ thể, không phải loại hình); Đ13 k6 a ("tỷ đồng" là quy mô dự án, không phải
   doanh thu kỳ trước). Các đơn vị khớp "dầu khí", "khoáng sản" (Đ9 k2 i, k; Đ10 k4; Đ16 k2) phân biệt được qua
   `nhom_thu_nhap_tndn_d18k3` điểm b chỉ khi người duyệt chấp nhận cách hiểu đó.
3. **Cỡ lát:** 26 đơn vị × 2–3 đề xuất / đơn vị ≈ 50–80 đề xuất LLM; với tỉ lệ từ chối ~51% của Luật 108 còn ≈ 25–40 entity
   đã duyệt. "~30 entity" khớp nếu tính entity **đã duyệt**, không khớp nếu tính đề xuất.

**Chạy lại 2/12 sau khi áp §7, cùng bản gốc** (`research/lat-tndn/thu-ban-goc-67-2025-sau-sua.md`): PB 23, **KT 5** (thêm đúng Đ10 k1
và Đ11 k1), loại C5 0 = 28 đơn vị. Kết quả trước khi sửa giữ nguyên ở file cũ.

**Đ4 k14a theo chính tiêu chí này:** HE_THONG §9.1 ghi ngưỡng của k14a là "mức Chính phủ quy định" → khớp luật loại C5 → mọi
hồ sơ nhận `thu_vien_chua_du` → **không vào lát**. Kiểm lại nguyên văn khi có VBHN 113.

### 6.1 Kết quả chính thức — VBHN 113/VBHN-VPQH (2/12, `research/lat-tndn/vbhn-113.md`)

**178 đơn vị xét → PB 23, KT 5, loại C5 1 (Đ4 k14a) = 28 đơn vị**, ghép thành 10 chunk (mỗi Điều một chunk, chỉ nguyên văn đơn vị trong lát).

| So với 26 đơn vị ngày 23/11 (bản gốc) | |
|---|---|
| Thêm | Đ10 k1, Đ11 k1 (kéo ngược, §7) |
| Mất | không |
| Khoản / điểm chèn của bản hợp nhất | Đ4 k14a → loại C5. Đ4 k11a, k11b; Đ13 k1a; Đ12 k2 e1, e2; Đ13 k4 d → không khớp cụm nào. Đ20 k1a → Điều ngoài phạm vi |

- Nội dung luật ở 28 đơn vị này **không đổi** giữa bản gốc và bản hợp nhất: mọi sửa đổi nằm ở Đ4, Đ12, Đ13 k1a / k4 / k7, Đ14, Đ20.
- Đ10 k2, k3 được bảng cụm từ bắt ngay từ lần chạy 23/11 (cụm "doanh thu năm không quá", "doanh thu năm từ trên").
- **Bỏ sót đã biết, không sửa:** Đ15 k4 (doanh nghiệp ở Đ10 k2, k3 thành lập mới từ hộ kinh doanh được miễn 2 năm) phân biệt theo doanh thu
  qua dẫn chiếu, không qua cụm từ. Sửa thêm nữa là chỉnh tiêu chí theo kết quả; ghi vào giới hạn.
- **Nguồn:** Công báo số 303 ngày 02/6/2026. Kiểm: `research/van-ban/KIEM_TRA_113.json`; 10.690 từ thân điều luật so với chữ trong PDF tải độc
  lập, khớp trừ hai công thức dạng bảng ở Đ7 k1, k2 (không thuộc lát).
- **Lỗi in của chính Công báo, giữ nguyên chữ:** phần mở đầu ghi Luật 67/2025 hiệu lực "01 tháng 10 năm **2026**", trái Đ19 k1 ("01 tháng 10 năm
  **2025**"); Đ4 k14 b "trong trong"; Đ12 k2 b "vềan ninh". `van_ban.ngay_hieu_luc` ghi 2025-10-01 theo Đ19 k1.

### 6.2 X1 trên lát (2/12, `research/lat-tndn/x1-vbhn-113.json`)

**57 entity, 40 cạnh, tất cả `cho_duyet`**; 0 bị loại vì sai trích dẫn. Loại: 12 `hanh_vi`, 10 `doi_tuong`, 9 `dieu_kien`, 8 `muc_thue`, 7 `chu_the`,
6 `nguong`, 5 `mien_giam`. Luồng `phan-luong-v1`: **B 56, A 1** (chủ thể "Thủ tướng Chính phủ", Đ13 k6 a). Một mục luồng A là quá ít để kết luận về
bộ lọc ngoài mẫu; ghi đúng như vậy.

Lỗi nhìn thấy trước khi duyệt (chưa sửa gì, người duyệt quyết):

1. **Đ10 không có `hanh_vi`** → cổng §5 mô phỏng ra **0**. Chi tiết: `BO_CAU_HOI.md` §3.
2. **Ba entity ghi sai khoản:** hai mục của Đ18 k1 đoạn 2 ghi "Điều 18, khoản 2"; "Không được bù trừ lỗ, lãi…" của Đ7 k4 ghi "Điều 7, khoản 3".
   `dieu_khoan` bị khóa, không sửa được khi duyệt.
3. **Thiếu:** Đ11 k2 b (ngưỡng 3 tỷ) và Đ5 k2 không có entity riêng; nghĩa vụ thông báo ở Đ5 k1 thiếu điều kiện "lựa chọn năm tài chính khác".
4. **Cạnh sai ở Đ18:** các mục k3 a–d và k4 bị nối `ap_dung_cho` vào chủ thể "nộp thuế theo phương pháp kê khai" của k1.
5. **Tên gây hiểu ngược:** "Miễn ưu đãi thuế cho thu nhập từ…" (Đ18 k3) nghĩa là **không được** ưu đãi.

## 7. Sửa sau khi khóa

| Ngày | Sửa gì | Lý do |
|---|---|---|
| 23/11 đề xuất · **chủ repo duyệt, áp 2/12** | §4 thêm chiều ngược: đơn vị ghi "trừ trường hợp quy định tại khoản …" mà khoản đó là PB → vào lát, đánh dấu KT | **Sửa sau khi đã xem kết quả chạy thử** (§6 điểm 1, bản gốc 67/2025). Lý do là một rủi ro demo cụ thể: thiếu Đ10 k1 thì hồ sơ 80 tỷ không có kết luận nào về thuế suất. Không sửa để kết quả đẹp hơn; báo cáo nêu cả kết quả trước và sau khi sửa. Áp trước khi chạy trên VBHN 113 |
| 2/12 | Đ4 k14a **để ngoài lát** (chủ repo xác nhận; không sửa tiêu chí) | C5: ngưỡng do Chính phủ quy định. Kiểm lại nguyên văn khi có VBHN 113 |
| 2/12 (sau khi đọc nguyên văn VBHN, **trước** khi chạy lọc trên VBHN) | Chiều ngược thu hẹp: chỉ Đ10 k1, Đ11 k1 | Chủ repo chốt hẹp hơn đề xuất. Chạy thử trên bản gốc **đã bắt** Đ10 k2, k3 (số ghi thẳng trong câu) → bảng cụm từ không sai ở chỗ này, chỉ hai mức gốc cần kéo |
| 2/12 (như trên) | Cụm C5 thêm "mức quy định của Chính phủ" | Cụm cũ lấy từ HE_THONG §9.1 (diễn đạt lại), sai chữ so với nguyên văn Đ4 k14a: "từ mức quy định của Chính phủ trở xuống". Đúng trường hợp được sửa ở đầu file. Không sửa thì k14a lọt vào lát |
| 2/12 (như trên) | Script: nhận điểm chèn "e1)", dừng ở trang xác thực | Lỗi đọc văn bản, không phải tiêu chí. Tiểu điểm (b1–b12, c1, c2, g1, g2, a1, a2) vẫn thuộc điểm mẹ vì §2 định nghĩa đơn vị là khoản / điểm |
