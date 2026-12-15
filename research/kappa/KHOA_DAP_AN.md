# Khoá đáp án — mẫu 30 điều kiện kappa (Task 19) — CHƯA COMMIT

> Chỉ commit sau khi hai người gán xong (chủ repo, 15/12/2026). Không gửi file này cho người gán.
> Xáo trộn: `random.Random(20261215).shuffle` trên 26 dòng tính kappa, đánh ID theo thứ tự sau xáo; 4 dòng -LT để cuối.
> Script dựng mẫu (chứa dạng) ở scratchpad phiên 15/12: `kappa_mau.py`, `kappa_xuat.py`, `xlsx_min.py`; bảng dưới là bản đầy đủ của dạng, nên mất script không mất khoá.

## Số dòng mỗi dạng

| Dạng | Tên | Mã theo sổ tay | 30 dòng | 26 dòng tính kappa |
|---|---|---|---|---|
| (a) | ngưỡng định lượng | C1 | 4 | 3 |
| (b) | phân loại rõ | C2 | 5 | 3 |
| (c) | sự kiện có ngày | C3 | 4 | 4 |
| (d) | dẫn chiếu văn bản khác | C4 | 4 | 4 |
| (e) | giao Chính phủ / Bộ quy định | C5 | 4 | 4 |
| (f) | thuật ngữ định tính | C6 | 4 | 4 |
| (g) | chỉ hiểu khi đọc tiêu đề / câu dẫn | C7 | 2 | 2 |
| (h) | áp dụng chung | C0 | 3 | 2 |

Luật 108: 15 dòng · VBHN 113: 15 dòng. Dạng (g) chỉ có ở Luật 108: ở VBHN 113 ngoài thư viện, các ứng viên (g) đã xét (Đ13, Đ14 k5–k6, Đ17 k3) hoặc kèm dẫn chiếu nội bộ (loại M1) hoặc ghi điều kiện ngay trong câu. Không rà hết từng câu, nên đây là "không tìm được", không phải "không có".

## Từng dòng

| ID | Dạng | Mã kỳ vọng | Vị trí | Phần điều kiện | Lý do chọn |
|---|---|---|---|---|---|
| N01 | (f) | C6 | Điều 9, khoản 1, điểm a (VBHN 113, dòng 207) | Khoản chi thực tế phát sinh liên quan đến hoạt động sản xuất, kinh doanh của doanh nghiệp | 'Thực tế phát sinh', 'liên quan đến' — định tính. |
| Q01 | (f) | C6 | Điều 37, khoản 2, điểm g (108, dòng 987) | thông tin, tài liệu liên quan đến việc xác định nghĩa vụ thuế | 'Liên quan đến' xác định phạm vi tài liệu phải cung cấp — định tính. |
| N02 | (d) | C4 | Điều 12, khoản 2, điểm e (VBHN 113, dòng 335) | doanh nghiệp khoa học và công nghệ theo quy định của Luật Khoa học, công nghệ và đổi mới sáng tạo | Điều kiện xác định theo Luật Khoa học, công nghệ và đổi mới sáng tạo. |
| N03 | (h) | C0 | Điều 8, khoản 1 (VBHN 113, dòng 199) | doanh nghiệp | Cách xác định doanh thu áp dụng mọi doanh nghiệp ('không phân biệt đã thu được tiền hay chưa'). |
| Q02 | (e) | C5 | Điều 12, khoản 1 (108, dòng 251) | trừ trường hợp việc tính thuế, khoản thu khác, thông báo thuế, khoản thu khác do cơ quan quản lý thuế thực hiện theo quy định của Chính phủ | Ngoại lệ giao Chính phủ quy định. |
| N04 | (d) | C4 | Điều 12, khoản 2, điểm o (VBHN 113, dòng 361) | đầu tư kinh doanh khu làm việc chung hỗ trợ doanh nghiệp nhỏ và vừa khởi nghiệp sáng tạo theo quy định của Luật Hỗ trợ doanh nghiệp nhỏ và vừa | Điều kiện xác định theo Luật Hỗ trợ doanh nghiệp nhỏ và vừa. |
| Q03 | (d) | C4 | Điều 18, khoản 1, điểm a (108, dòng 489) | tổ chức, cá nhân thuộc trường hợp hoàn thuế theo quy định của pháp luật về thuế | Trường hợp được hoàn thuế nằm ở các luật thuế (GTGT, TNDN…), không ở Luật 108. |
| Q04 | (h) | C0 | Điều 12, khoản 1 (108, dòng 251) | Người nộp thuế | Nghĩa vụ khai chính xác, tự tính thuế áp dụng mọi người nộp thuế. |
| N05 | (f) | C6 | Điều 15, khoản 1 (VBHN 113, dòng 485) | sử dụng nhiều lao động nữ | 'Nhiều' không có ngưỡng trong luật — định tính. |
| Q05 | (a) | C1 | Điều 45, khoản 4, điểm a (108, dòng 1309) | nộp hồ sơ khai thuế sau 90 ngày kể từ ngày hết thời hạn nộp hồ sơ khai thuế hoặc ngày hết thời hạn gia hạn nộp hồ sơ khai thuế | Ngưỡng số ngày (90 ngày) chia hành vi chậm nộp hồ sơ thành trốn thuế hay không. Có thể lẫn C3 ('kể từ ngày hết thời hạn'). |
| N06 | (a) | C1 | Điều 4, khoản 5 (VBHN 113, dòng 129) | có từ 30% số lao động bình quân trong năm trở lên là người khuyết tật, người sau cai nghiện ma túy, người nhiễm vi rút gây ra hội chứng suy giảm miễn dịch mắc phải ở người (HIV/AIDS) | Ngưỡng tỷ lệ 30% lao động. |
| N07 | (a) | C1 | Điều 17, khoản 2 (VBHN 113, dòng 509) | sử dụng không hết 70% | Ngưỡng tỷ lệ sử dụng quỹ (70%). Câu chứa dẫn chiếu nội bộ 'khoản 1 Điều này' nhưng phần điều kiện không chứa. |
| Q06 | (b) | C2 | Điều 12, khoản 4, điểm a (đoạn 2) (108, dòng 267) | Đối với trường hợp khai quyết toán thuế, khoản thu khác | Phân loại theo loại hồ sơ khai (khai quyết toán / khai theo tháng, quý, năm, từng lần). Có thể lẫn C7: câu dẫn khoản 4 chứa điều kiện ngầm 'bất khả kháng' — nhưng phần điều kiện được đánh dấu là loại hồ sơ khai. |
| N08 | (c) | C3 | Điều 16, khoản 1 (VBHN 113, dòng 499) | Doanh nghiệp có lỗ | Lỗ phát sinh theo năm; thời hạn chuyển lỗ 05 năm tính từ năm sau năm phát sinh lỗ. Có thể lẫn C2 (đọc 'có lỗ' như một trạng thái). |
| N09 | (e) | C5 | Điều 9, khoản 1, điểm b (tiểu điểm b9) (VBHN 113, dòng 227) | Một số khoản chi phục vụ sản xuất, kinh doanh của doanh nghiệp nhưng chưa tương ứng với doanh thu phát sinh trong kỳ theo quy định của Chính phủ | Khoản chi nào được trừ do Chính phủ quy định. |
| Q07 | (c) | C3 | Điều 17, khoản 2, điểm c (108, dòng 449) | Doanh nghiệp được chuyển đổi loại hình doanh nghiệp | Sự kiện chuyển đổi loại hình; thời hạn gắn với sự kiện (trước khi chuyển đổi). |
| Q08 | (e) | C5 | Điều 14, khoản 7, điểm c (108, dòng 363) | trong trường hợp đặc biệt do Chính phủ quy định | Trường hợp gia hạn đặc biệt do Chính phủ quy định. |
| Q09 | (d) | C4 | Điều 12, khoản 3, điểm a (108, dòng 257) | Tổ chức, cá nhân thuộc trường hợp khấu trừ, nộp thay số thuế đã khấu trừ theo quy định của pháp luật về thuế | Trường hợp khấu trừ, nộp thay do luật thuế khác (TNCN, TNDN…) xác định — dẫn chiếu ra văn bản khác. |
| N10 | (c) | C3 | Điều 17, khoản 5 (VBHN 113, dòng 517) | Doanh nghiệp đang hoạt động mà có thay đổi do sáp nhập, hợp nhất, chia, tách, chuyển đổi chủ sở hữu, chuyển đổi loại hình doanh nghiệp | Sự kiện tổ chức lại doanh nghiệp (sáp nhập, chia, tách, chuyển đổi). |
| Q10 | (g) | C7 | Điều 26, khoản 5, điểm d (108, dòng 757) | Người nộp thuế | Đọc riêng câu tưởng áp dụng mọi người nộp thuế; phạm vi là người lập, sử dụng hóa đơn điện tử — chỉ hiểu qua tiêu đề Điều 26 và câu dẫn khoản 5. Có thể lẫn C0 (đọc riêng câu thấy 'Người nộp thuế'). |
| N11 | (e) | C5 | Điều 9, khoản 1, điểm c (VBHN 113, dòng 235) | trừ các trường hợp đặc thù theo quy định của Chính phủ | Ngoại lệ giao Chính phủ quy định. |
| N12 | (b) | C2 | Điều 3, khoản 2, điểm l (VBHN 113, dòng 103) | Thu nhập từ hợp đồng hợp tác kinh doanh | Phân loại loại thu nhập (thu nhập khác). |
| Q11 | (f) | C6 | Điều 14, khoản 7, điểm a (108, dòng 359) | gây ảnh hưởng trực tiếp đến sản xuất, kinh doanh | 'Ảnh hưởng trực tiếp' là thuật ngữ định tính cần phán đoán. |
| N13 | (b) | C2 | Điều 9, khoản 2, điểm b (VBHN 113, dòng 241) | Khoản tiền phạt do vi phạm hành chính | Phân loại khoản chi (tiền phạt vi phạm hành chính) — loại chi không được trừ. |
| Q12 | (c) | C3 | Điều 17, khoản 4 (108, dòng 463) | trong trường hợp thay đổi địa chỉ trụ sở dẫn đến thay đổi cơ quan thuế quản lý | Sự kiện thay đổi thông tin (địa chỉ trụ sở) kéo theo nghĩa vụ hoàn thành nộp thuế. |
| Q13 | (g) | C7 | Điều 12, khoản 5, điểm a (108, dòng 273) | Trước khi cơ quan thuế, cơ quan có thẩm quyền công bố quyết định thanh tra, kiểm tra | Điểm không có chủ thể; điều kiện chính (người nộp thuế phát hiện hồ sơ có sai, sót; được khai bổ sung trong 05 năm) nằm ở câu dẫn khoản 5. |
| Q14-LT | (b) | C2 | Điều 14, khoản 1, điểm a (108, dòng 327) | Trường hợp người nộp thuế tự tính thuế, khoản thu khác | Phân loại dứt khoát: người nộp thuế tự tính / cơ quan quản lý thuế tính (điểm b). |
| Q15-LT | (h) | C0 | Điều 14, khoản 4 (108, dòng 343) | Người nộp thuế | Mọi người nộp thuế sau khi nộp tiền được cấp chứng từ. |
| N14-LT | (a) | C1 | Điều 4, khoản 5 (VBHN 113, dòng 129) | có số lao động bình quân trong năm từ 20 người trở lên | Ngưỡng số người (20 lao động). |
| N15-LT | (b) | C2 | Điều 3, khoản 2, điểm i (VBHN 113, dòng 99) | Các khoản tài trợ, tặng cho bằng tiền hoặc hiện vật nhận được | Phân loại loại thu nhập (tài trợ, tặng cho). |

## Tiêu chí chọn và loại

- Nguồn: `research/van-ban/luat-108-2025-QH15.txt`, `research/van-ban/vbhn-113-tndn.txt` (đã kiểm 15/12: 18/19 chunk khớp từng dòng; 108 Điều 53 chỉ khác dòng chữ ký có dấu `*`, `KIEM_TRA.json` đã ghi).
- Loại mọi câu nằm trong 19 chunk của thư viện và mọi câu chứa trích dẫn của 129 entity (mọi trạng thái); kiểm bằng code, cột `kiem` trong `mau-30.json`.
- Loại M1: phần điều kiện không chứa 'Điều này / khoản này / điểm này / Luật này'.
- Loại theo lĩnh vực: tín dụng, dầu khí, chứng khoán, FDI, phần chỉ dành cho cơ quan thuế; hộ kinh doanh (không phải doanh nghiệp).
- Mã kỳ vọng là mã suy từ dạng theo sổ tay; không phải đáp án pháp lý. Kappa đo độ nhất quán giữa hai người, không đo độ khớp với khoá này.
