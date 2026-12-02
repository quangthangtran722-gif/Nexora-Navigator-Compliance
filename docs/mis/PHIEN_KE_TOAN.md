# Phiên kế toán — 20 mục (bản dự kiến 2/12/2026)

> Một phiên, kế toán của doanh nghiệp test, khoảng 60 phút. Chủ repo hỏi, Huyền Anh ghi. **20 mục dưới đây cố định từ hôm nay; trạng thái của từng mục chốt khi
> đóng băng thư viện, trước buổi gặp.** Trạng thái hiện ghi là **mô phỏng** (TNDN chưa duyệt).

## 1. Phiên này chứng minh được gì — đọc trước khi dựa vào nó

Trên 35 mục hệ sẽ kết luận:

| | Doanh thu ≤ 3 tỷ | > 3–50 tỷ | > 50 tỷ |
|---|---|---|---|
| Áp dụng | 15 | 15 | 16 |
| Cần bổ sung | 19 | 19 | 17 |
| **Không áp dụng** | **1** | **1** | **2** |

1. **Không chia đều ba trạng thái được.** "Không áp dụng" chỉ có 1–2 mục, đều là mức thuế. Không nghĩa vụ nào ra "không áp dụng".
2. **8 trong 15 mục "áp dụng" là hành vi bị cấm ở Luật 108 Đ8** (chiếm đoạt tiền thuế, làm giả hóa đơn…). Kế toán nào cũng đồng ý; đưa cả 8 vào là bơm tỉ lệ khớp. Danh sách chỉ giữ **1**.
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
| 1 | 113 Đ10 k1 | Mức thuế suất 20% | CBS / CBS / AD | TV |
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

Cộng: ≤ 3 tỷ: AD 8, KAD 1, CBS 11 · > 3–50 tỷ: AD 8, KAD 1, CBS 11 · > 50 tỷ: AD 9, KAD 2, CBS 9.

- **†** Năm mục "có điều kiện" nhưng điều kiện duy nhất nối vào (`loai_hinh_kinh_doanh`) nhận mọi lựa chọn, nên hệ ra "áp dụng" cho mọi doanh nghiệp. Trợ lý dự đoán kế toán **không đồng ý** ở mục 7, 8, 9. Nếu siết engine trước
  phiên thì cả năm thành CBS (TV).
- **‡** Người duyệt đã xác nhận phạm vi "chung" và khóa. Nguyên văn là quyền có điều kiện (có nợ, có đề nghị, có bảo lãnh). Dự đoán không đồng ý.

## 4. Điều kiện tối thiểu để phiên chạy được

| # | Điều kiện | Ai | Sớm nhất |
|---|---|---|---|
| 1 | Migration 011 đã áp, 16 dòng kiểm đều true | Chủ repo | 2/12 |
| 2 | Duyệt xong 32 entity | Cả hai | 3/12 |
| 3 | Luật 108 đã bật, lần quét đầu không lỗi | Chủ repo + trợ lý | 3/12 |
| 4 | Thao tác tạo cạnh và bỏ cạnh trên màn duyệt | Trợ lý | 3/12 tối |
| 5 | Bỏ cạnh sai của Đ18 k4 → duyệt Đ10, Đ18 k1 (gán C6), Đ18 k4 → tạo và **duyệt** hai cạnh bác bỏ | Chủ repo tạo, Huyền Anh duyệt | 4/12 |
| 6 | TNDN đã bật | Chủ repo | 5/12 |
| 7 | Doanh nghiệp trả lời hai câu; hồ sơ nhập vào hệ | Doanh nghiệp, chủ repo | phụ thuộc họ |
| 8 | Chạy S9 trên hồ sơ thật; đóng băng thư viện; commit 20 kết luận | Trợ lý | 5–6/12 |
| 9 | Đã hẹn giờ với kế toán | Chủ repo | **hẹn từ 3/12, không chờ câu trả lời hồ sơ** |

**Điều kiện 5 và 8 là cứng.** Sau khi đóng băng (8), không duyệt thêm, không sửa engine cho tới khi phiên xong.

**Đường lui nếu tối 7/12 điều kiện 5 chưa đạt:** vẫn chạy **bước 1** của phiên (§5), không cho xem kết quả nào của hệ, nên không chạm cổng Đ18 k4. Kết luận của hệ phải commit trước buổi gặp. Bước 2 làm sau khi qua cổng.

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

## 6. Tin gửi doanh nghiệp (bản nháp, hai câu)

> Chào anh/chị. Nhóm sinh viên UEH cần anh/chị trả lời **hai câu** về công ty. Nhóm chỉ hỏi khoảng, không hỏi con số. Câu nào không chắc hoặc không muốn trả lời thì ghi như vậy.
>
> 1. **Đơn vị của bạn thuộc loại hình nào?** Doanh nghiệp / Hộ kinh doanh / Cá nhân kinh doanh
> 2. **Tổng doanh thu của kỳ tính thuế thu nhập doanh nghiệp trước liền kề:** Không quá 03 tỷ đồng / Từ trên 03 tỷ đồng đến không quá 50 tỷ đồng / Trên 50 tỷ đồng
>
> Nhóm xin hẹn kế toán của công ty một buổi khoảng 60 phút, trong các ngày 7, 8 hoặc 9/12. Kết quả của hệ thống sẽ cho xem tại buổi đó, không gửi trước. Đây là đồ án môn học, không phải tư vấn thuế.

**Con số thật của bộ gửi:** hai câu. Câu 2 có tác dụng (đổi 3 mức thuế, 0 nghĩa vụ). Câu 1 chỉ để tránh bỏ trống.
