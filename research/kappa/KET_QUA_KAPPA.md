# Kết quả kappa — lượt gán mã C0–C7 trên 26 điều kiện (15/12/2026)

Nguồn:
- Mã của hai người: `research/kappa/raw/kappa_A.xlsx` (xong 15/12/2026 12:10) và `kappa_B.xlsx` (12:16). Tab GAN, cột B.
- Mẫu: `research/kappa/mau-30.json`. Sổ tay dùng khi gán: `research/kappa/SO_TAY_MA.md` (chốt 15/12). Dạng (a–h) của từng dòng: `research/kappa/KHOA_DAP_AN.md`.
- File tính: `research/kappa/kappa_tinh_ket_qua.xlsx`, tab TINH, đã điền 26 dòng.

Danh tính hai người: file chỉ ghi "người A / B", chủ repo báo sau.

Cách gán (hai người gán xác nhận, chủ repo chuyển lại 15/12/2026):
- **Không dùng AI** khi gán.
- **Hiệu chỉnh trước:** hai người gán chung và thảo luận 4 dòng -LT, sau đó mới gán độc lập 26 dòng tính kappa.

Đã kiểm trước khi tính:
- Tab MAU của cả hai file giữ nguyên chữ của bản phát ra (30/30 dòng).
- Thứ tự ID trùng với mẫu.
- 30/30 mã nằm trong C0–C7.
- Metadata hai file không chứa tên người (chỉ có `openpyxl`).

## 1. Số liệu chính

| | Giá trị | Ghi chú |
|---|---|---|
| Số dòng tính | 26 | Bỏ 4 dòng -LT |
| Hai người cùng mã | 19 / 26 | |
| po (đồng thuận quan sát) | 0,7308 (19/26) | |
| pe (đồng thuận do ngẫu nhiên) | 0,1257 | |
| **Cohen's kappa** | **0,692** | (po − pe) / (1 − pe) |
| Mức theo Landis & Koch (1977) | **Đáng kể** (*substantial*, 0,61–0,80) | |

Hai cách tính độc lập cho cùng kết quả, khớp số chủ repo tính sơ bộ (0,731 / 0,126 / 0,692):
- Python: po = 0,730769, pe = 0,125740, kappa = 0,692047.
- Excel 16, công thức trong `kappa_tinh_ket_qua.xlsx`: po = 0,730769230769231, pe = 0,125739644970414, kappa = 0,692047377326565.

Thang Landis & Koch (1977):

| Kappa | Mức |
|---|---|
| < 0 | kém |
| 0,00–0,20 | rất thấp |
| 0,21–0,40 | thấp |
| 0,41–0,60 | trung bình |
| 0,61–0,80 | đáng kể |
| 0,81–1,00 | gần hoàn hảo |

Thang này là quy ước, không phải kiểm định.

Giới hạn:
- Mẫu nhỏ (n = 26, 8 mã): mỗi dòng lệch kéo kappa xuống khoảng 0,04.
- Chỉ có một lượt gán.
- Kappa đo độ nhất quán giữa hai người, **không đo tính đúng pháp lý** (`docs/mis/HE_THONG_DA_CHOT.md` §9.1). Chưa có chuyên gia ngoài nhóm kiểm.

## 2. Ma trận nhầm lẫn

Dòng là người A, cột là người B. Đường chéo là hai người cùng mã.

| A \ B | C0 | C1 | C2 | C3 | C4 | C5 | C6 | C7 | Tổng A |
|---|---|---|---|---|---|---|---|---|---|
| **C0** | **2** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| **C1** | 0 | **3** | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| **C2** | 0 | 0 | **2** | 0 | 0 | 0 | 0 | 1 | 3 |
| **C3** | 0 | 0 | 3 | **1** | 0 | 0 | 0 | 0 | 4 |
| **C4** | 0 | 0 | 0 | 0 | **4** | 0 | 0 | 0 | 4 |
| **C5** | 0 | 0 | 0 | 0 | 0 | **4** | 0 | 0 | 4 |
| **C6** | 0 | 0 | 0 | 0 | 0 | 0 | **3** | 1 | 4 |
| **C7** | 1 | 0 | 1 | 0 | 0 | 0 | 0 | **0** | 2 |
| Tổng B | 3 | 3 | 6 | 1 | 4 | 4 | 3 | 2 | 26 |

- **Khớp hoàn toàn:** C1, C4, C5. Ngưỡng, dẫn chiếu ra văn bản khác, giao Chính phủ / Bộ: 11/11 dòng cùng mã.
- **C7 không khớp dòng nào:** mỗi người gán C7 hai lần, không lần nào trùng nhau.
- **Lệch C3 → C2 theo một hướng:** người A gán C3 bốn lần; người B chỉ đồng ý một lần (Q13), ba lần còn lại B gán C2.

## 3. Bảy dòng lệch (26 dòng tính kappa)

Lý do chép nguyên văn từ cột "Ghi chú" của tab GAN.

| ID | Điều khoản | Phần điều kiện | Dạng (khoá) | Mã A | Mã B | Lý do của A (nguyên văn) | Lý do của B (nguyên văn) |
|---|---|---|---|---|---|---|---|
| N03 | VBHN 113 Đ8 k1 | doanh nghiệp | (h) → C0 | C7 | C0 | Phạm vi doanh nghiệp được hiểu từ bối cảnh quy định về thu nhập chịu thuế TNDN; phần điều kiện được trích riêng không nêu rõ chủ thể. | Áp dụng chung cho mọi doanh nghiệp thuộc phạm vi văn bản, không thêm điều kiện |
| Q06 | 108 Đ12 k4 a (đoạn 2) | Đối với trường hợp khai quyết toán thuế, khoản thu khác | (b) → C2 | C2 | C7 | “Khai quyết toán thuế” là một loại/trường hợp khai thuế được phân loại dứt khoát. | Điều kiện bất khả kháng nằm ở câu dẫn khoản 4 ('trong trường hợp bất khả kháng'); kết hợp phân loại trường hợp khai quyết toán thuế (C2) -> ưu tiên C7 |
| Q07 | 108 Đ17 k2 c | Doanh nghiệp được chuyển đổi loại hình doanh nghiệp | (c) → C3 | C3 | C2 | Việc chuyển đổi loại hình doanh nghiệp là sự kiện làm phát sinh trách nhiệm hoàn thành nghĩa vụ trước khi chuyển đổi. | Phân loại dứt khoát theo nhóm đối tượng/sự kiện tổ chức lại ('Doanh nghiệp được chuyển đổi loại hình doanh nghiệp'; không có mốc thời hạn N ngày như C3) |
| N10 | VBHN 113 Đ17 k5 | Doanh nghiệp đang hoạt động mà có thay đổi do sáp nhập, hợp nhất, chia, tách, chuyển đổi chủ sở hữu, chuyển đổi loại hình doanh nghiệp | (c) → C3 | C3 | C2 | Sáp nhập, hợp nhất, chia, tách hoặc chuyển đổi là các sự kiện làm phát sinh việc kế thừa trách nhiệm đối với quỹ. | Phân loại dứt khoát nhóm doanh nghiệp có thay đổi tổ chức lại (sáp nhập, hợp nhất, chia, tách, chuyển đổi; không có mốc thời hạn N ngày như C3) |
| Q11 | 108 Đ14 k7 a | gây ảnh hưởng trực tiếp đến sản xuất, kinh doanh | (f) → C6 | C6 | C7 | “Gây ảnh hưởng trực tiếp đến sản xuất, kinh doanh” là tiêu chí định tính cần đánh giá. | Điều kiện 'do gặp trường hợp bất khả kháng' nằm ở phần sau của câu/bối cảnh khoản 7, phần gạch chân chỉ nêu hệ quả định tính ('gây ảnh hưởng trực tiếp đến sản xuất, kinh doanh') -> phân vân C7/C6, ưu tiên C7 |
| N13 | VBHN 113 Đ9 k2 b | Khoản tiền phạt do vi phạm hành chính | (b) → C2 | C7 | C2 | Tính chất không được trừ chỉ được xác định khi đọc câu dẫn khoản 2 và tiêu đề Điều về khoản chi được trừ/không được trừ. | Phân loại dứt khoát loại khoản chi ('Khoản tiền phạt do vi phạm hành chính') |
| Q12 | 108 Đ17 k4 | trong trường hợp thay đổi địa chỉ trụ sở dẫn đến thay đổi cơ quan thuế quản lý | (c) → C3 | C3 | C2 | Thay đổi địa chỉ trụ sở dẫn đến thay đổi cơ quan thuế quản lý là sự kiện làm phát sinh nghĩa vụ. | Phân loại dứt khoát trường hợp/trạng thái ('thay đổi địa chỉ trụ sở dẫn đến thay đổi cơ quan thuế quản lý'; không kèm thời hạn N ngày như C3) |

"Dạng (khoá)" là dạng người soạn mẫu chọn khi lấy mẫu, kèm mã suy từ dạng theo sổ tay. Đây **không phải đáp án pháp lý**, chỉ dùng để thấy chỗ lệch rơi vào loại câu nào.

So với khoá (chỉ để tham khảo, không phải độ chính xác):
- Người A khớp khoá 21/26, người B khớp khoá 18/26.
- Ba dòng hai người **cùng mã nhưng khác khoá**: N08 (cả hai C2; khoá C3), Q10 (cả hai C0; khoá C7), Q13 (cả hai C3; khoá C7).
- Kappa không thấy ba dòng này, vì nó chỉ đo việc hai người khớp nhau.

## 4. Nhận xét các cặp mã lệch nhiều nhất

### C2 / C3 — 3 trong 7 dòng lệch (Q07, N10, Q12)

- **Cùng một hướng:** cả ba dòng đều A gán C3, B gán C2.
- **Lý do của B giống nhau ở cả ba dòng:** "không có mốc thời hạn N ngày như C3".
- **Nguyên nhân:**
  - Sổ tay định nghĩa C3 là "một sự kiện có ngày kéo theo thời hạn" và nêu mẫu "trong thời hạn N ngày kể từ ngày …". B đọc mẫu này như **điều kiện bắt buộc**.
  - Cả ba câu đều có sự kiện (chuyển đổi loại hình, tổ chức lại, đổi địa chỉ trụ sở) nhưng không ghi "N ngày". Hạn ở đây là "trước khi chuyển đổi" hoặc không ghi.
  - Quy tắc M4 ("lựa chọn tạo trạng thái kéo dài = C2") có thể đã bị B mở rộng thành "nhóm doanh nghiệp đã có sự kiện = C2".
- **Cùng gốc, nhưng hai người khớp nhau:** N08 "Doanh nghiệp có lỗ". Cả hai gán C2, khoá là C3: lỗ phát sinh theo năm, thời hạn chuyển lỗ tính từ năm sau năm phát sinh lỗ. Ranh giới "sự kiện" và "trạng thái" chưa rõ với cả hai người, không riêng B.

### C7 — 4 trong 7 dòng lệch (N03, Q06, Q11, N13), cộng N15-LT

C7 có mặt trong hơn nửa số dòng lệch, và hai người không cùng gán C7 ở dòng nào. Hai cách đọc khác nhau:

1. **Người A gán C7 khi tiêu đề hoặc câu dẫn cho biết hệ quả** (N13 "không được trừ", N15-LT "thu nhập khác"), hoặc **cho biết bối cảnh của chủ thể** (N03). Phần điều kiện được đánh dấu tự nó đọc được ("Khoản tiền phạt do vi phạm hành chính" là một loại khoản chi). Cái phải đọc câu dẫn mới biết là **hệ quả**, không phải **điều kiện**.
2. **Người B gán C7 khi câu dẫn hoặc phần khác của câu chứa một điều kiện khác** ("bất khả kháng" ở Q06, Q11). Phần được đánh dấu mang mã khác (C2, C6). B ghi rõ đã áp thứ tự ưu tiên C0 → C7 → … ("ưu tiên C7").

- **Hai dòng (g) trong khoá, không ai gán C7:** Q10 (cả hai C0), Q13 (cả hai C3). Nghĩa là C7 được dùng ở chỗ khoá không định, và không được dùng ở chỗ khoá định.
- **Định nghĩa hiện hành quá rộng:** "chỉ hiểu khi đọc … câu dẫn của khoản" (M5). Gần như mọi điểm nằm dưới một câu dẫn đều phải đọc câu dẫn mới biết hệ quả.
- **Thứ tự ưu tiên đẩy C7 lên trước:** C7 đứng thứ hai, nên khi phân vân C7 thắng mã khớp với chính chữ được đánh dấu.

### Dòng -LT

Bốn dòng -LT là dòng **hiệu chỉnh**: hai người gán chung và thảo luận trước khi gán độc lập. Vì vậy chúng không tính vào kappa, và mã ghi trong file không phải mã gán độc lập.

- 3/4 dòng hai người ghi cùng mã: Q14-LT C2, Q15-LT C0, N14-LT C1.
- **N15-LT vẫn khác mã sau thảo luận:** A ghi C7, B ghi C2. Lý do của A là "thu nhập khác" chỉ thể hiện ở câu dẫn khoản 2 Điều 3, tức cùng cách đọc C7 kiểu 1 ở trên.
- **Hệ quả:** buổi hiệu chỉnh đã chạm đúng chỗ khó nhất (C7) nhưng **không thống nhất được** cách đọc C7 trước khi gán độc lập. 4/7 dòng lệch sau đó cũng có C7. Đây là căn cứ để sửa định nghĩa C7 ở §5, không phải dấu hiệu bỏ qua bước hiệu chỉnh.

## 5. ĐỀ XUẤT sửa định nghĩa cho bộ mã v2 — CHƯA CHỐT, nhóm họp chốt

Không sửa `SO_TAY_MA.md` và thư viện cho tới khi nhóm chốt. Thư viện đang đóng băng (`docs/mis/DONG_BANG.md`). Ví dụ dưới đây nằm ngoài 26 dòng tính kappa, hoặc là dòng -LT hai người đã cùng mã.

| Mã | Định nghĩa v1 (đang dùng) | Đề xuất v2 | Ví dụ |
|---|---|---|---|
| **C2** | Phân loại dứt khoát: loại hình, phương pháp nộp thuế, kỳ tính thuế, loại thu nhập. Lựa chọn tạo trạng thái kéo dài là C2 | Điều kiện là **thuộc tính hoặc trạng thái** của doanh nghiệp tại ngày đánh giá, hỏi được bằng "**thuộc nhóm nào?**" (loại hình, phương pháp nộp thuế, kỳ tính thuế, loại thu nhập, loại khoản chi). Lựa chọn tạo trạng thái kéo dài vẫn là C2. **Không** gán C2 cho một việc đã xảy ra chỉ vì nó chia doanh nghiệp thành "có / không" | 108 Đ14 k1 a: "Trường hợp người nộp thuế tự tính thuế, khoản thu khác" (Q14-LT, hai người cùng C2) |
| **C3** | Một sự kiện có ngày kéo theo thời hạn ("trong thời hạn N ngày kể từ ngày …") | Điều kiện là một **việc xảy ra vào một thời điểm**: thành lập, thay đổi thông tin đăng ký hoặc địa chỉ, tổ chức lại (sáp nhập, chia, tách, chuyển đổi), chấm dứt, chuyển nhượng, phát sinh lỗ. Hỏi được bằng "**có xảy ra không, ngày nào?**". **Không cần** luật ghi "N ngày": hạn có thể là "trước khi …", "kể từ năm …", hoặc không ghi | Luật Doanh nghiệp Đ30 k2: đăng ký thay đổi "trong thời hạn 10 ngày kể từ ngày có thay đổi" (minh hoạ, đã có trong sổ tay v1) |
| **C7** | Câu đọc riêng không thấy điều kiện; điều kiện chỉ hiểu khi đọc tiêu đề chương, mục, Điều, hoặc câu dẫn của khoản | Gán C7 khi **chính phần được đánh dấu** bị tiêu đề hoặc câu dẫn **thu hẹp**: đọc riêng thì hiểu rộng hơn luật. **Không** gán C7 khi: (i) tiêu đề hoặc câu dẫn chỉ cho biết **hệ quả** (được trừ, không được trừ, là thu nhập khác, được gia hạn) — gán theo nội dung phần đánh dấu; (ii) tiêu đề hoặc câu dẫn chứa **một điều kiện khác** (vd "bất khả kháng") — gán phần đánh dấu theo mã của nó, ghi điều kiện kia vào Ghi chú | Luật Doanh nghiệp Đ127 k7 (Chương V — Công ty cổ phần): "Công ty phải đăng ký thay đổi cổ đông … trong thời hạn 24 giờ". Phần đánh dấu "Công ty" bị tên chương thu hẹp thành công ty cổ phần (minh hoạ, đã có trong sổ tay v1) |

Kèm theo, cũng chưa chốt:
- **Thứ tự ưu tiên** chỉ dùng khi phần đánh dấu khớp thật với cả hai mã. C7 không thắng một mã đã khớp với chữ của phần đánh dấu.
- **Câu hỏi để nhóm chốt:** dưới định nghĩa v2, Q10 ("Người nộp thuế" ở Điều 26 Hóa đơn điện tử) và Q13 (điểm a không có chủ thể, dưới câu dẫn khoản 5 Điều 12) là C7 hay không? Cả hai người đều không gán C7 cho hai dòng này.
- **Sau khi chốt v2:** nếu muốn nói "sửa định nghĩa làm tăng độ nhất quán" thì phải đo lại trên một mẫu mới, không dùng lại 26 dòng này. Hai người đã thấy các dòng này và đã thảo luận chỗ lệch.

## 6. Đoạn nháp cho report — nhóm tự viết lại theo quy định dùng AI của môn

**4.4 (2–3 câu):**

> Để kiểm độ nhất quán của bộ mã C0–C7, hai thành viên (không dùng AI) cùng gán và thảo luận 4 điều kiện hiệu chỉnh, rồi gán mã độc lập cho 26 điều kiện trích
> nguyên văn từ Luật Quản lý thuế 108/2025/QH15 và Luật Thuế thu nhập doanh nghiệp (VBHN 113/VBHN-VPQH), không lấy các điều kiện đã có trong thư viện. Hai người cùng
> mã ở 19/26 điều kiện (po = 0,731; pe = 0,126), Cohen's kappa = 0,69, mức "đáng kể" theo Landis và Koch (1977). Các chỗ lệch tập trung ở ranh giới C2/C3 (3/7) và ở
> mã C7 (4/7); ngay cả sau thảo luận, một điều kiện hiệu chỉnh vẫn được hai người gán khác mã (C7 và C2), nên nhóm đề xuất sửa định nghĩa hai nhóm mã này cho bộ mã v2.

**7.4 — thay câu "chưa đo kappa":**

> Độ nhất quán của bộ mã mới được đo một lượt, trên 26 điều kiện với hai người gán (kappa = 0,69). Mẫu nhỏ, chưa đo lại sau khi sửa định nghĩa C2/C3 và C7, và kappa chỉ
> đo mức đồng thuận giữa hai người, không đo tính đúng pháp lý của mã; tính đúng chưa được chuyên gia ngoài nhóm kiểm.

**Không viết:** "bộ mã có độ chính xác 0,69", "độ tin cậy cao", "đã kiểm định bộ mã", "sau khi sửa, kappa tăng" (chưa đo), "hiệu chỉnh giúp hai người thống nhất" (N15-LT vẫn khác mã sau thảo luận, §4). Viết được: "có bước hiệu chỉnh 4 điều kiện trước khi gán độc lập; hai người gán không dùng AI". Nếu viết số khớp với khoá (21/26, 18/26), phải ghi khoá là mã người soạn mẫu chọn, không phải đáp án pháp lý.

**Phụ lục B.2 — bảng 26 điều kiện:**

| ID | Điều khoản | Mã A | Mã B | Mã thống nhất |
|---|---|---|---|---|
| N01 | VBHN 113 Đ9 k1 a | C6 | C6 | |
| Q01 | 108 Đ37 k2 g | C6 | C6 | |
| N02 | VBHN 113 Đ12 k2 e | C4 | C4 | |
| N03 | VBHN 113 Đ8 k1 | C7 | C0 | |
| Q02 | 108 Đ12 k1 | C5 | C5 | |
| N04 | VBHN 113 Đ12 k2 o | C4 | C4 | |
| Q03 | 108 Đ18 k1 a | C4 | C4 | |
| Q04 | 108 Đ12 k1 | C0 | C0 | |
| N05 | VBHN 113 Đ15 k1 | C6 | C6 | |
| Q05 | 108 Đ45 k4 a | C1 | C1 | |
| N06 | VBHN 113 Đ4 k5 | C1 | C1 | |
| N07 | VBHN 113 Đ17 k2 | C1 | C1 | |
| Q06 | 108 Đ12 k4 a (đoạn 2) | C2 | C7 | |
| N08 | VBHN 113 Đ16 k1 | C2 | C2 | |
| N09 | VBHN 113 Đ9 k1 b (tiểu điểm b9) | C5 | C5 | |
| Q07 | 108 Đ17 k2 c | C3 | C2 | |
| Q08 | 108 Đ14 k7 c | C5 | C5 | |
| Q09 | 108 Đ12 k3 a | C4 | C4 | |
| N10 | VBHN 113 Đ17 k5 | C3 | C2 | |
| Q10 | 108 Đ26 k5 d | C0 | C0 | |
| N11 | VBHN 113 Đ9 k1 c | C5 | C5 | |
| N12 | VBHN 113 Đ3 k2 l | C2 | C2 | |
| Q11 | 108 Đ14 k7 a | C6 | C7 | |
| N13 | VBHN 113 Đ9 k2 b | C7 | C2 | |
| Q12 | 108 Đ17 k4 | C3 | C2 | |
| Q13 | 108 Đ12 k5 a | C3 | C3 | |

Q02 và Q04 cùng là 108 Đ12 k1: hai điều kiện khác nhau trong cùng một câu, tách dòng theo quy ước "một điều kiện một dòng". Cột "Mã thống nhất" để trống, nhóm điền sau buổi họp chốt v2.

Tài liệu tham khảo: Landis, J. R., & Koch, G. G. (1977). The measurement of observer agreement for categorical data. *Biometrics, 33*(1), 159–174.
