# 20 mục trên hồ sơ demo — dùng cho demo, và cho phiên kế toán nếu có (2/12/2026)

> **Phiên kế toán là điểm cộng, không phải điều kiện** (PLAN §0.5, nhật ký #31). Nhóm chưa liên hệ được doanh nghiệp. 20 mục soạn trên **hồ sơ demo**; có doanh nghiệp thật thì đổi hồ sơ, **giữ nguyên 20 mục và cách hỏi**.
> Trạng thái ghi dưới đây là **mô phỏng** (TNDN chưa duyệt); chốt khi đóng băng kết luận, trước khi bất kỳ người ngoài nào xem.

## 0. Hồ sơ demo

Chọn **`a0000000-0000-4000-8000-000000000003`**: hồ sơ mẫu do nhóm tạo, công ty chứng khoán, quy mô vừa, 4 phòng (pháp chế, kinh doanh, kế toán, ban giám đốc). **Không phải khách hàng, không phải dữ liệu thật.**

| Hồ sơ | Ngành | Vì sao chọn / không chọn |
|---|---|---|
| …0001 | Phần mềm | Không. "Sản xuất sản phẩm phần mềm" là ngành ưu đãi (TNDN Đ12 k2 b), ưu đãi nằm ở Đ13–14, ngoài lát → người xem hỏi ngay vì sao không thấy. Hồ sơ này cũng mang tên sản phẩm, dễ bị hiểu là khách hàng thật |
| …0002 | Y tế | Không. Có thể thuộc xã hội hóa y tế (Đ12 k2 r), cũng ngoài lát. Chỉ 3 phòng |
| **…0003** | Chứng khoán | **Chọn.** Đ12 k2 không nêu chứng khoán, nên ít nguy cơ bị điều ngoài lát làm kết luận sai. Đủ phòng để cho thấy giao việc |

**Điểm yếu phải biết trước khi demo:** hồ sơ này theo dõi cả lĩnh vực kế toán và chứng khoán, nhưng thư viện chỉ có **thuế** (Thông tư 77/2025 không nạp sang MIS). **Giữ cả ba lĩnh vực** (chủ repo chốt 2/12); màn hình sẽ ghi lĩnh vực nào thư viện chưa có (PLAN bước 4).

**Doanh thu:** trường mới chưa khai. Trường cũ ghi 12 tỷ, là số mẫu, và là "doanh thu năm" chứ không phải "kỳ tính thuế trước liền kề". Chủ repo khai khoảng "Từ trên 03 tỷ đồng đến không quá 50 tỷ đồng" **qua form**, không sửa thẳng DB. Đây là giả định của
hồ sơ mẫu. Trường đang trống nên demo được cả vòng hỏi bổ sung: trống → trả lời → kết luận đổi.

## 1. Phiên này chứng minh được gì — đọc trước khi dựa vào nó

Trên 35 mục hệ sẽ kết luận (mô phỏng 2/12; điều kiện "ưu đãi Điều 13" của Đ10 k1 được giữ; Đ18 k1 gán C6; đủ 4 cạnh):

| | Doanh thu ≤ 3 tỷ | > 3–50 tỷ (**hồ sơ demo**) | > 50 tỷ |
|---|---|---|---|
| Áp dụng: trước siết → sau siết S9 | 15 → 10 | **15 → 10** | 15 → 10 |
| Cần bổ sung: trước → sau | 19 → 24 | **19 → 24** | 18 → 23 |
| **Không áp dụng** | **1** | **1** | **2** |

1. **Không chia đều ba trạng thái được.** "Không áp dụng" chỉ có 1–2 mục, đều là mức thuế. Không nghĩa vụ nào ra "không áp dụng".
2. **8 trong 15 mục "áp dụng" (8 trong 10 sau siết) là hành vi bị cấm ở Luật 108 Đ8** (chiếm đoạt tiền thuế, làm giả hóa đơn…). Kế toán nào cũng đồng ý; đưa cả 8 vào là bơm tỉ lệ khớp. Danh sách chỉ giữ **1**.
3. **n = 20, một người, một doanh nghiệp.** Báo số đếm thô theo từng trạng thái. Không tính kappa, không suy ra "độ chính xác". Đo độ khớp với một người làm thuế thực tế, không đo tính đúng pháp lý.
4. Phần có giá trị nhất là **các bất đồng**, không phải tỉ lệ khớp.

## 2. Quy tắc chọn 20 mục (viết trước khi có kết luận thật)

- Lấy đủ ba mức thuế Đ10 k1–k3: nơi hồ sơ làm đổi kết luận.
- Lấy **mọi** mục "áp dụng" của Luật 108 ngoài Đ8 (7 mục), **kể cả** các mục trợ lý dự đoán là hệ sai. Không loại mục vì sợ lộ lỗi.
- Đ8: chỉ một mục, khoản 4 (hóa đơn), vì đúng việc kế toán làm.
- "Cần bổ sung": lấy 9 mục mà một doanh nghiệp bình thường có thể gặp.
- Loại 15 mục: 7 mục Đ8 còn lại; 6 mục dầu khí, khoáng sản, dự án 6.000 tỷ (Đ7 k4, Đ10 k4 ×3, Đ13 k6 a, Đ16 k2); Đ18 k2 và k4 (quan hệ liên kết đã xét qua Đ10 k2, k3).

## 3. Danh sách 20 mục

AD = áp dụng · KAD = không áp dụng · CBS = cần bổ sung. Cột trạng thái: ≤ 3 tỷ / > 3–50 tỷ / > 50 tỷ. `TV` = `thu_vien_chua_du`, `CM` = `can_chuyen_mon`.

| # | Căn cứ | Mục | Trạng thái mô phỏng | `ly_do` |
|---|---|---|---|---|
| 1 | 113 Đ10 k1 | Mức thuế suất 20% | CBS | CM |
| 2 | 113 Đ10 k2 | Mức thuế suất 15% | CBS / KAD / KAD | TV |
| 3 | 113 Đ10 k3 | Mức thuế suất 17% | KAD / CBS / KAD | TV |
| 4 | 108 Đ8 k4 | Cấm bán hàng không lập hóa đơn, dùng hóa đơn giả | AD | |
| 5 | 108 Đ10 k1 | Đăng ký thuế lần đầu | AD | |
| 6 | 108 Đ10 k1 | Thông báo thay đổi thông tin đăng ký thuế | AD **†** | |
| 7 | 108 Đ10 k1 | Thông báo khi tạm ngừng hoạt động, kinh doanh | AD **†** | |
| 8 | 108 Đ10 k1 | Chấm dứt hiệu lực mã số thuế | AD **†** | |
| 9 | 108 Đ10 k1 | Khôi phục mã số thuế | AD **†** | |
| 10 | 108 Đ10 k2 | Đăng ký thuế cùng với đăng ký doanh nghiệp | AD **†** | |
| 11 | 108 Đ48 k6 | Nộp dần tiền thuế nợ | AD **‡** | |
| 12 | 108 Đ10 k3 | Đăng ký thuế trực tiếp với cơ quan thuế | CBS | TV |
| 13 | 108 Đ27 k2 b | Chứng từ điện tử: phản ánh đầy đủ, trung thực giao dịch | CBS | CM |
| 14 | 108 Đ27 k3 | Tổ chức cung cấp dịch vụ chứng từ điện tử: điều kiện kỹ thuật, an toàn | CBS | CM |
| 15 | 113 Đ5 k1 | Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính | CBS | TV |
| 16 | 113 Đ5 k1 | Thông báo cơ quan thuế khi chọn năm tài chính khác năm dương lịch | CBS | TV |
| 17 | 113 Đ7 k3 | Bù trừ lỗ giữa các hoạt động kinh doanh | CBS | CM |
| 18 | 113 Đ9 k2 | Các khoản chi không được trừ | CBS | TV |
| 19 | 113 Đ11 k1 | Tính số thuế = thu nhập tính thuế × thuế suất | CBS | TV |
| 20 | 113 Đ18 k1 | Áp dụng ưu đãi thuế TNDN | CBS | CM |

Cộng trước siết: ≤ 3 tỷ: AD 8, KAD 1, CBS 11 · **hồ sơ demo (> 3–50 tỷ): AD 8, KAD 1, CBS 11** · > 50 tỷ: AD 8, KAD 2, CBS 10. Sau siết: 5 mục † chuyển từ AD sang CBS (hồ sơ demo: AD 3, KAD 1, CBS 16).

- **†** Năm mục "có điều kiện" nhưng điều kiện duy nhất nối vào (`loai_hinh_kinh_doanh`) nhận mọi lựa chọn, nên hệ ra "áp dụng" cho mọi doanh nghiệp. Trợ lý dự đoán kế toán **không đồng ý** ở mục 7, 8, 9. Nếu siết engine trước
  phiên thì cả năm thành CBS (TV).
- **‡** Người duyệt đã xác nhận phạm vi "chung" và khóa. Nguyên văn là quyền có điều kiện (có nợ, có đề nghị, có bảo lãnh). Dự đoán không đồng ý.

## 4. Điều kiện tối thiểu

**Để có 20 kết luận đóng băng (dùng cho demo):** các bước 0–4 ở PLAN §0.5. Không cần doanh nghiệp.

**Để chạy phiên kế toán, nếu liên hệ được ai đó:**

| # | Điều kiện |
|---|---|
| 1 | Qua **cổng cứng** (PLAN §0.5). Chưa qua thì chỉ chạy được bước 1 (mù), vì bước 2 cho xem kết luận |
| 2 | 20 kết luận đã commit **trước** buổi gặp; từ đó tới hết phiên không duyệt thêm, không sửa engine |
| 3 | Nếu soát trên hồ sơ của chính họ: họ trả lời hai câu ở §6 và khai qua form. Nếu chưa có hồ sơ của họ: soát trên hồ sơ demo, ghi rõ là **hồ sơ mẫu**; câu hỏi thành "với một công ty như thế này…" |
| 4 | Có người ghi riêng, không phải người hỏi |

## 5. Cách hỏi và cách ghi

**Hỏi trước, cho xem sau.** Kế toán thấy kết luận của hệ trước thì dễ xuôi theo.

- **Bước 1 (mù):** đọc nguyên văn điều khoản. Hỏi: *"Với công ty mình, điều này hiện áp dụng, không áp dụng, hay chưa kết luận được?"* Ghi ngay.
- **Bước 2:** cho xem kết luận và căn cứ của hệ. Hỏi: *"Anh/chị thấy kết luận này đúng không, vì sao?"* Ghi câu trả lời mới riêng, **không sửa** câu ở bước 1.

Thứ tự 20 mục xáo một lần trước phiên, ghi lại thứ tự. Không giải thích luật cho kế toán trong lúc hỏi.

**Phiếu cho mỗi mục:**

| Ô | Ghi gì |
|---|---|
| A. Câu trả lời mù | AD / KAD / chưa kết luận được / không biết |
| B. Hệ kết luận | điền sẵn khi đóng băng, kèm `ly_do` |
| C. Sau khi xem | đồng ý / không đồng ý / không biết |
| D. Lý do của kế toán | **nguyên lời**, không tóm tắt |
| E. Căn cứ kế toán nêu | điều khoản, nghị định, thông tư, quy trình nội bộ, hay kinh nghiệm |
| F. Dữ kiện của công ty khiến kết luận khác đi | vd "không có nợ thuế", "là công ty con" |

**Phân loại sau phiên** (chủ repo và Huyền Anh gán riêng rồi mới so, ghi cả chỗ lệch):

| Mã | Nghĩa | Dấu hiệu |
|---|---|---|
| TV | Thư viện thiếu: văn bản dưới luật, hoặc điều kiện chưa có entity | E nêu văn bản chưa nạp |
| HS | Hồ sơ thiếu hoặc khai sai | F là dữ kiện hệ có hỏi |
| NT | Hệ không hỏi dữ kiện cần thiết | F là dữ kiện hệ không có trường |
| DK | Điều kiện gán sai hoặc rỗng khi duyệt | nguyên văn hẹp hơn kết luận |
| NL | Thiếu cạnh ngoại lệ | có điều khoản loại trừ chưa nối |
| S9 | Lỗi engine | thư viện đúng, kết luận sai |
| CH | Câu chữ: hai bên hiểu "áp dụng" khác nhau | kế toán hiểu là "đang phải làm ngay" |
| KT | Kế toán trái nguyên văn | đối chiếu được câu luật |
| ? | Không phân loại được | ghi lý do, không ép vào mã khác |

Một bất đồng nhận **một** mã chính. Mục "cần bổ sung" mà kế toán kết luận được ngay: ghi là bất đồng, rồi phân theo KHUNG §10.1.

**Báo cáo:** số khớp ở bước 1 theo từng trạng thái; số đổi ý ở bước 2; số bất đồng theo mã. Nêu rõ trợ lý đã dự đoán trước mục 7, 8, 9 và 11 là bất đồng.

## 6. Tin gửi doanh nghiệp — chỉ dùng khi đã liên hệ được (bản nháp, hai câu)

> Chào anh/chị. Nhóm sinh viên UEH cần anh/chị trả lời **hai câu** về công ty. Nhóm chỉ hỏi khoảng, không hỏi con số. Câu nào không chắc hoặc không muốn trả lời thì ghi như vậy.
>
> 1. **Đơn vị của bạn thuộc loại hình nào?** Doanh nghiệp / Hộ kinh doanh / Cá nhân kinh doanh
> 2. **Tổng doanh thu của kỳ tính thuế thu nhập doanh nghiệp trước liền kề:** Không quá 03 tỷ đồng / Từ trên 03 tỷ đồng đến không quá 50 tỷ đồng / Trên 50 tỷ đồng
>
> Nhóm xin hẹn kế toán của công ty một buổi khoảng 60 phút, vào ngày anh/chị tiện. Kết quả của hệ thống sẽ cho xem tại buổi đó, không gửi trước. Đây là đồ án môn học, không phải tư vấn thuế.

**Con số thật của bộ gửi:** hai câu. Câu 2 có tác dụng (đổi **2** mức thuế, 0 nghĩa vụ; trước đây ghi 3, tính trên giả định sai về Đ10 k1). Câu 1 chỉ để tránh bỏ trống.
