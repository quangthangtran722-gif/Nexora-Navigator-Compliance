# Bộ 9 câu hỏi hồ sơ — soát theo nguyên văn VBHN 113 và lát TNDN (2/12/2026)

> Soát trên `research/van-ban/vbhn-113-tndn.txt` và 57 entity X1 đang **chờ duyệt**. **Chưa phải bản gửi doanh nghiệp**: câu nào được hỏi
> do điều kiện C1–C3 **đã duyệt** quyết (§9.2 nguyên tắc 1), nên cột "Đề xuất" chốt lại sau phiên duyệt.

> **Quy tắc (chủ repo, 2/12):** mọi diễn giải luật, từ bất kỳ ai, phải được đối chiếu nguyên văn trước khi vào file này hoặc vào báo cáo. Chỗ lệch thì bác và báo lại.
>
> **Cập nhật tối 2/12, sau phương án (b):** S9 đọc được câu 5 (doanh thu) qua `muc_thue`. Câu 6 **vẫn chưa**: X1 không trả điều kiện "nhóm thu nhập" nào thành entity riêng. Thêm câu 0
> `loai_hinh_kinh_doanh` (doanh nghiệp / hộ kinh doanh / cá nhân kinh doanh) cho 10 nghĩa vụ Luật 108. Vậy bộ câu hỏi **có tác dụng** hiện là: câu 0, câu 3, câu 5.
> Đã bỏ "chưa có kỳ trước" và chép nhãn câu 5, 6 theo nguyên văn (`tests/tuDienHoSo.test.ts` so với file luật).

> **Chốt form (chủ repo, 2/12, nhật ký #28).** Form chỉ còn **4 trường hỏi được**: `loai_hinh_kinh_doanh`, phương pháp nộp thuế, kỳ tính thuế, doanh thu kỳ trước. Bỏ: niêm yết, đổi thông tin đăng ký, đổi cổ
> đông nước ngoài. Hoãn: loại hình doanh nghiệp, chuyển nhượng vốn. **Đ18 k3 để ngoài đợt này** (X1 không trả điều kiện nhóm thu nhập), gỡ khỏi form. Trường hỏi được vẫn chỉ hiện khi có điều kiện đã duyệt dùng tới;
> kỳ tính thuế hiện chưa có.

## 0. Quy tắc viết câu hỏi

1. **Không diễn giải luật.** Phương án chọn chép nguyên văn, có test so với file luật.
2. **Phương án dài (trên khoảng 25 chữ, hoặc có mệnh đề "trừ…")** không để nguyên một khối, vì người trả lời sẽ tick theo cảm tính. Chọn một trong hai cách:
   - **Tách** khoản dài thành nhiều phương án ngắn, mỗi phương án vẫn **cắt từ nguyên văn**. Mệnh đề "trừ…" đi cùng phương án mà nó giới hạn, không tách rời.
   - **Nhãn ngắn kèm nút mở xem đủ nguyên văn.** Nhãn ngắn là một đoạn **liên tục** cắt từ nguyên văn, không viết lại. Có mệnh đề "trừ…" bị ẩn thì nhãn phải báo "có ngoại lệ, mở để xem".
3. **Câu hỏi không rộng hơn điều khoản ghi ở "Cần cho".** Ví dụ sai: hỏi "chuyển nhượng dự án đầu tư" với căn cứ Đ7 k4, trong khi khoản này chỉ nói dự án khoáng sản.
4. **Căn cứ ghi tới điểm** khi khoản là một danh sách. Ví dụ: Đ9 k2 **điểm h** (chủ doanh nghiệp tư nhân, chủ công ty TNHH một thành viên do cá nhân làm chủ), không ghi "Đ9 k2".
5. **Dữ liệu giả để xem giao diện phải ghi chữ "DỮ LIỆU GIẢ" trên chính trang đó.**

## 1. Trường nào làm đổi kết luận

"Nguyên văn" = đơn vị trong lát có chữ của trường. "X1" = có entity điều kiện / ngưỡng / chủ thể nối tới một **nghĩa vụ** (`hanh_vi`), tức là thứ
S9 đọc được. Hai cột khác nhau là điểm đáng chú ý nhất của bảng.

| # | Trường | Nguyên văn trong lát | X1: S9 đọc được chưa | Đề xuất |
|---|---|---|---|---|
| 1 | Loại hình doanh nghiệp | Đ9 k2 h (chủ DNTN, chủ TNHH 1TV do cá nhân làm chủ); Đ4 k11 c là một đơn vị cụ thể, khớp nhầm | **Chưa** (Đ9 k2 h ra `doi_tuong`) | Hoãn. Luật khác (LDN) mới cần |
| 2 | Niêm yết | **Không có** | Không | **Bỏ khỏi đợt này** |
| 3 | Phương pháp nộp thuế TNDN | Đ18 k1 ("nộp thuế theo phương pháp kê khai"); Đ11 k2 a–c ("tỷ lệ % trên doanh thu") | **Có** — chủ thể Đ18 k1 | **Hỏi** |
| 4 | Kỳ tính thuế TNDN | Đ5 k1 | **Chưa**: có nghĩa vụ thông báo, thiếu entity điều kiện "lựa chọn năm tài chính khác với năm dương lịch" | Hỏi **nếu** phiên duyệt xử lý được điều kiện này; không thì nghĩa vụ thông báo áp dụng nhầm cho mọi doanh nghiệp |
| 5 | Doanh thu kỳ trước | Đ10 k2, k3; Đ11 k2 b | **Chưa**: hai ngưỡng nối vào mức thuế suất, không nối vào nghĩa vụ (§3) | **Hỏi** sau khi quyết §3 |
| 6 | Nhóm thu nhập Đ18 k3 | Đ18 k3 a, b, c; Đ10 k4; Đ3 k2 b; Đ7 k3; Đ9 k2 i, k; Đ16 k2 | **Chưa** (Đ18 k3 ra `mien_giam`) | Hỏi sau khi quyết §3 |
| 7 | Đổi thông tin đăng ký | **Không có** | Không | **Bỏ khỏi đợt này** (LDN) |
| 8 | Đổi cổ đông NĐT nước ngoài | **Không có** | Không | **Bỏ khỏi đợt này** (LDN) |
| 9 | Chuyển nhượng vốn, dự án | Đ3 k2 a, c; Đ7 k3, k4; Đ18 k3 a | **Chưa** | Hoãn: trùng điểm a của câu 6; không điều nào trong lát dùng **ngày** chuyển nhượng |

**Tóm lại:** bỏ 3 câu (2, 7, 8), hoãn 2 câu (1, 9), còn tối đa **4 câu** (3, 4, 5, 6). Hôm nay S9 mới đọc được đúng **1** câu (3).

## 2. Phương án chọn — lấy từ nguyên văn

**Câu 3 — phương pháp nộp thuế**
- "phương pháp kê khai" (Đ18 k1)
- "tỷ lệ % trên doanh thu" (Đ11 k2)

**Câu 4 — kỳ tính thuế (Đ5 k1)**
- "năm dương lịch"
- "năm tài chính khác với năm dương lịch"

**Câu 5 — "tổng doanh thu của kỳ tính thuế thu nhập doanh nghiệp trước liền kề" (Đ10 k3 đoạn 2)**
- "không quá 03 tỷ đồng" (Đ10 k2)
- "từ trên 03 tỷ đồng đến không quá 50 tỷ đồng" (Đ10 k3)
- trên 50 tỷ đồng — phần còn lại, luật không viết ra
- ~~chưa có kỳ trước~~ — **không có trong nguyên văn.** Với điều kiện "bằng ≤ 3 tỷ", S9 sẽ kết luận doanh nghiệp mới **không** được 15% và rơi về 20%.
  Luật không nói vậy: Đ10 k3 giao "việc xác định tổng doanh thu" cho Chính phủ (C5). Đề xuất bỏ phương án này; doanh nghiệp test đã có kỳ trước.

**Câu 6 — Đ18 k3.** Tóm tắt gửi ngày 2/12 còn thiếu so với nguyên văn; phần **đậm** phải có vì đổi câu trả lời:
- a) "Thu nhập từ chuyển nhượng vốn, chuyển nhượng quyền góp vốn; thu nhập từ chuyển nhượng bất động sản, **trừ thu nhập từ đầu tư xây dựng nhà ở
  xã hội** quy định tại điểm s khoản 2 Điều 12 của Luật này; thu nhập từ chuyển nhượng dự án đầu tư **(trừ chuyển nhượng dự án chế biến khoáng
  sản)**, chuyển nhượng quyền tham gia dự án đầu tư, **chuyển nhượng quyền thăm dò, khai thác, chế biến khoáng sản; thu nhập từ hoạt động sản xuất,
  kinh doanh ở ngoài Việt Nam**"
- b) "Thu nhập từ hoạt động tìm kiếm, thăm dò và khai thác dầu khí, tài nguyên quý hiếm khác và thu nhập từ hoạt động thăm dò, khai thác khoáng sản"
- c) "Thu nhập từ sản xuất, kinh doanh trò chơi điện tử trên mạng; thu nhập từ sản xuất, kinh doanh hàng hóa, dịch vụ thuộc đối tượng chịu thuế tiêu thụ
  đặc biệt theo quy định của Luật Thuế tiêu thụ đặc biệt, **trừ dự án sản xuất, lắp ráp ô tô, máy bay, trực thăng, tàu lượn, du thuyền, lọc hóa dầu**"
- d) không hỏi (C5)
- không có thu nhập nào ở trên

Nhãn câu 5, 6 trong `lib/tuDienHoSo.ts` đã đổi theo mục này (2/12).

**Ba điểm về câu 6:**
1. **Câu 6 không hủy quyền hưởng 15% / 17% của cả doanh nghiệp.** Điểm a, b, c đều mở đầu bằng "Thu nhập từ…": thuế suất ưu đãi không áp cho **phần thu
   nhập đó**. Thiết kế đã chốt là cờ `chi_mot_phan`: kết luận thuế suất gốc giữ nguyên, nghĩa vụ X3 có kết luận riêng. Cặp câu 5 + câu 6 vẫn dùng
   được cho demo, nhưng lời dẫn phải là "phần thu nhập này không được", không phải "doanh nghiệp mất quyền".
2. **Câu 6 đang ẩn khi doanh thu > 50 tỷ.** Nhưng Đ18 k3 còn loại các ưu đãi ở Đ4, 13, 14, 15, vốn không phụ thuộc doanh thu. Hồ sơ 80 tỷ vì vậy không bao giờ
   được hỏi. Với lát hiện tại (không có Đ13–15 trừ Đ13 k6 a) ảnh hưởng nhỏ; ghi là giới hạn.
3. **Điểm b gộp** dầu khí với tài nguyên quý hiếm. Đ10 k4 a (dầu khí, 25–50%) và k4 b (tài nguyên quý hiếm, 50%) cần tách hai thứ đó → điều kiện của Đ10 k4 là
   C6 + trường ngoài từ điển.

### Trường nào thực sự đổi kết luận (mô phỏng 2/12)

Thư viện giả định: Luật 108 đã duyệt (thật) + lát TNDN duyệt theo kế hoạch 4/12, đủ 4 cạnh ngoại lệ, đã bỏ cạnh sai của Đ18 k4, không có Đ18 k3. 35 mục được kết luận (29 nghĩa vụ, 6 mức thuế). Đổi từng trường, giữ nguyên các
trường khác:

| Trường | Đổi **giá trị** làm đổi | Để **trống** làm đổi | Có hiện trên form không |
|---|---|---|---|
| Doanh thu kỳ trước | **2 mức thuế (Đ10 k2, k3), 0 nghĩa vụ** — sửa 2/12, trước ghi 3: số cũ giả định từ chối điều kiện "ưu đãi Điều 13" của Đ10 k1, giả định đó sai | 1 mục | Có, khi Đ10 k2, k3 đã duyệt |
| `loai_hinh_kinh_doanh` | **0** | 10 nghĩa vụ | Có, khi Luật 108 được bật |
| Phương pháp nộp thuế | **0** nếu Đ18 k1 gán C6 · 2 nghĩa vụ nếu gán C2 (**kết luận sai**, xem dưới) | 0 · 1 | Không · Có |
| Kỳ tính thuế | **0** | 0 | **Không** (chưa có điều kiện nào dùng) |

**Kết luận: một câu có tác dụng (doanh thu), và nó chỉ đổi mức thuế, không đổi nghĩa vụ nào.** Form chỉ hiện trường có điều kiện đã duyệt, nên bộ gửi doanh nghiệp thực tế là **hai câu**: doanh thu (đổi kết luận) và loại hình kinh doanh
(chỉ để tránh bỏ trống).

**Đ18 k1 không được gán C2.** Nguyên văn: "Ưu đãi thuế thu nhập doanh nghiệp quy định tại các điều 13, 14 và 15 của Luật này áp dụng đối với doanh nghiệp thực hiện chế độ kế toán, hóa đơn, chứng từ và nộp thuế theo phương pháp kê khai." Đây là điều
kiện **cần** để hưởng ưu đãi của Đ13–15, không phải điều kiện đủ; nó còn đòi chế độ kế toán, hóa đơn, chứng từ. Gán C2 "phương pháp = kê khai" thì **mọi** doanh nghiệp kê khai nhận "Áp dụng ưu đãi thuế TNDN: áp dụng". Cùng loại sai với Đ10 k2 thiếu
Đ18 k4. Đề xuất: gán C6 (ra "cần bổ sung, cần chuyên môn"). Vì vậy ô "Có" của câu 3 ở bảng §1 **không còn đúng**.

### Giá trị của câu `loai_hinh_kinh_doanh`

Cả 5 điều kiện Luật 108 đã khóa đều nhận **cả ba** lựa chọn (doanh nghiệp, hộ kinh doanh, cá nhân kinh doanh). Vì vậy trả lời gì cũng thỏa; câu này **không phân biệt hồ sơ nào**. Nó chỉ có tác dụng tránh "cần bổ sung" vì để
trống. Hai chỗ lệch nguyên văn, đã khóa, không sửa được:
- Đ11 k1 chỉ nói "cá nhân, hộ gia đình, hộ kinh doanh, cá nhân kinh doanh", nhưng điều kiện gồm cả "doanh nghiệp". Không nối nghĩa vụ nào nên không ảnh hưởng kết luận.
- Đ10 k2 và Đ11 k2 có hợp tác xã, tổ hợp tác, đơn vị phụ thuộc; câu hỏi không có lựa chọn đó.

## 3. Cổng 2 tỷ / 80 tỷ — mô phỏng ra 0

S9 chỉ kết luận trên `hanh_vi`. X1 trả Đ10 thành 12 entity: 6 `muc_thue`, 3 `nguong`, 3 `dieu_kien`, **0 `hanh_vi`**. Mô phỏng trong bộ nhớ (giả định duyệt hết, không ghi DB):

| Kịch bản | Nghĩa vụ | Khác kết luận giữa 2 tỷ và 80 tỷ |
|---|---|---|
| Đúng như X1 trả về | 12 | **0** |
| Đổi loại Đ10 k1, k2, k3 sang `hanh_vi` + cạnh thay thế N2 → N1, N3 → N1 | 15 | **2** (Đ10 k1, Đ10 k2) |

**Nguyên nhân không phải chọn sai luật:** Đ10 k2, k3 có trong lát và đúng là điều kiện doanh thu. Thiết kế §10.2 coi N1–N3 là nghĩa vụ ("kê khai theo thuế suất
15%"), còn prompt `extract-v4` gọi "thuế suất" là `muc_thue`. Chọn lại lát không sửa được chỗ này.

**Quyết định 2/12:** không đổi loại sang `hanh_vi` (mức thuế không phải hành vi; đổi là ghi phân loại sai vào thư viện để demo ra số). Làm phương án (b), migration 011. Kết quả mô phỏng với engine
mới, cùng giả định duyệt hết:

| Kịch bản (engine mới) | Mục được kết luận | Khác nhau giữa 2 tỷ và 80 tỷ |
|---|---|---|
| Duyệt nguyên trạng | 20 | 1 mức thuế (Đ10 k2) |
| + từ chối 2 điều kiện tự dẫn chiếu ở Đ10 k1 và 2 mức trùng ở Đ18 k3, + 2 cạnh thay thế | 18 | 2 mức thuế (Đ10 k1, k2) |
| + cạnh bác bỏ Đ18 k4 (quan hệ liên kết, C6) | 18 | 2 mức thuế, nhưng hồ sơ 2 tỷ ra **"cần bổ sung"**, không phải "áp dụng 15%" |

Kịch bản cuối đúng thiết kế §10.4. **Lời dẫn demo phải theo nó:** hồ sơ 2 tỷ không nhận câu "bạn được 15%", mà nhận "cần người có chuyên môn xem quan hệ liên kết".
