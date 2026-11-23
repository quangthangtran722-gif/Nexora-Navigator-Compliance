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
  định", "từ mức Chính phủ quy định", "mức Chính phủ quy định") → không phân biệt được (mọi hồ sơ nhận `thu_vien_chua_du`),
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
- đơn vị ghi "không áp dụng" và dẫn chiếu tới (Điều, khoản) của một đơn vị PB.

Lý do: bỏ ngoại lệ thì S9 kết luận "áp dụng" ở chỗ luật nói "trừ khi …" — lát nhỏ hơn nhưng **sai** (ví dụ bỏ Đ18 k4 thì
doanh nghiệp 2 tỷ nhận "áp dụng 15%" thay vì "cần bổ sung, `can_chuyen_mon`", §10.4). KT không phải tiêu chí chọn thứ hai:
nó giữ cho kết luận của đơn vị PB đúng.

## 5. Cổng sau khi nạp (chủ repo chốt 23/11)

Sau khi lát được duyệt: chạy S9 với hai hồ sơ khác nhau rõ rệt — doanh thu kỳ trước **2 tỷ** và **80 tỷ**, các trường khác
giống nhau — đếm số nghĩa vụ có kết luận khác nhau giữa hai hồ sơ. **Bằng 0 → lát chọn sai, phải chọn lại.** Báo số cho chủ
repo trước khi làm form.

## 6. Kết quả lọc

(Điền sau khi chạy `node scripts/mis/loc-lat-tndn.mjs <file văn bản>`; lát chính thức chạy trên VBHN 113/VBHN-VPQH.)

## 7. Sửa sau khi khóa

| Ngày | Sửa gì | Lý do |
|---|---|---|
