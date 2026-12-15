# Phản hồi người dùng — xếp report mục **5.7**

Ghi đúng lời được chuyển, không diễn giải thêm. Mỗi phản hồi là **một người, một lần xem**: không viết thành "người dùng thấy…" hay tỉ lệ.
Không ghi tên, số điện thoại, email người phản hồi; doanh nghiệp ghi "Doanh nghiệp A" (quy ước ẩn danh 13/12).

## P1 — phần căn cứ quá ngắn, khó hiểu; muốn xem nguyên văn luật (13/12)

| | |
|---|---|
| Người phản hồi | Kế toán của doanh nghiệp thử nghiệm (Doanh nghiệp A) — người ngoài nhóm |
| Nguồn | HA chuyển lại, 13/12 |
| Cách xem | [điền sau: xem trực tiếp trên preview hay qua ảnh chụp / màn hình chia sẻ; xem màn nào (kết quả onboarding, /tong-quan, chi tiết nghĩa vụ)] |
| Nội dung (theo lời chuyển) | Phần căn cứ quá ngắn và khó hiểu; muốn xem nguyên văn điều luật |
| Đang làm | Ngọc thêm "Xem toàn văn Điều" (nhánh `ui/ngoc-redesign`). Phía dữ liệu đã có: `tieu_de_dieu` trong kết quả onboarding (commit `5e8e6b8`) |
| Trạng thái | Chưa kiểm lại với người phản hồi sau khi có "Xem toàn văn Điều" |

**Liên quan, đã ghi trước (không phải nguyên nhân đã chứng minh):** DANH_SACH Q23a — `can_cu` của một số mục là **mảnh câu** (113 Đ7 k3 `24b48ed9`; 113 Đ10 k1
`61fd709f`, hai cạnh; 113 Đ10 k4 b `3c0b6e5a`). Chưa biết người phản hồi xem mục nào, nên **không** nối P1 với Q23a cho tới khi có dòng "Cách xem".

**Viết được trong 5.7:** "Kế toán của doanh nghiệp thử nghiệm nhận xét phần căn cứ quá ngắn, khó hiểu, và muốn xem nguyên văn điều luật; nhóm thêm chức năng xem
toàn văn Điều." **Không viết:** "người dùng hài lòng / không hài lòng", "kế toán xác nhận kết luận" — phản hồi nói về cách trình bày căn cứ, không nói về độ đúng.

---

## P2 — đề xuất tách mỗi nghĩa vụ thành việc cụ thể: làm gì, mẫu nào, nộp đâu, đính kèm gì (6/12; ghi 14/12)

| | |
|---|---|
| Người phản hồi | Kế toán của doanh nghiệp thử nghiệm — người ngoài nhóm |
| Nguồn | HA chuyển lại, 6/12 (chủ repo kể lại 14/12) |
| Cách xem | [điền sau] |
| Nội dung (theo lời chủ repo kể lại, **chưa phải nguyên văn**) | Đề xuất tách mỗi nghĩa vụ thành việc cụ thể: làm gì, mẫu nào, nộp ở đâu, đính kèm gì. Ví dụ: đăng ký thuế lần đầu, đăng ký phương pháp khấu hao TSCĐ, thuế điện tử, các mẫu kê khai / báo cáo |
| Lời nguyên văn | [chủ repo điền sau khi hỏi HA] |
| Đang làm | **Không làm trong hệ** (chủ repo chốt 14/12, không chốt nhật ký #35). Thiết kế đã đánh giá, hoãn: `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §15. Nhóm làm **mockup ngoài hệ** cho một mục ("Thông báo thay đổi thông tin đăng ký thuế") để hỏi ý kiến kế toán |
| Trạng thái | Chờ lời nguyên văn; chờ ý kiến kế toán về mockup |

**Cập nhật 15/12:**
- Đợt 2 **không thực hiện**: doanh nghiệp không sắp xếp được thời gian (chủ repo báo 15/12). Chỉ có góp ý đợt 1. Mockup "hướng dẫn thực hiện" vì vậy **chưa được
  doanh nghiệp duyệt**.
- Ngày của P2 còn lệch: repo ghi **6/12**, report ghi **13/12**. Nhóm cần chốt một ngày; chưa sửa dòng "Nguồn" ở trên.

**Viết được trong 5.7** (sau khi có lời nguyên văn): "Kế toán của doanh nghiệp thử nghiệm đề xuất tách mỗi nghĩa vụ thành việc cụ thể (mẫu biểu, nơi nộp, hồ sơ
đính kèm). Đề xuất này nằm ngoài ranh giới hệ thống đã chốt (không hướng dẫn cách thực hiện nghĩa vụ); nhóm ghi vào hướng phát triển." **Không viết:** "người dùng cần
hướng dẫn", "hệ thống sẽ hướng dẫn thực hiện", hay bất kỳ câu nào ngụ ý mockup là một phần của hệ. Một số ví dụ trong đề xuất (khấu hao TSCĐ, thuế điện tử) không thuộc
lát văn bản đã nạp — không suy ra thư viện thiếu sót từ đó.

---

Phản hồi mới: thêm mục P2, P3… cùng khung trên; không sửa mục cũ (thêm dòng "Cập nhật <ngày>" nếu có thông tin mới).
