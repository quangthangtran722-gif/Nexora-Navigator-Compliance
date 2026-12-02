# Phiên duyệt 3/12 — gặp lỗi thì bấm gì

> Một trang, chỉ cho lát TNDN (văn bản 113/VBHN-VPQH). Mở màn **Duyệt bản nháp**. Mục đã duyệt hoặc từ chối là **khóa vĩnh viễn**.
> "Bỏ qua" = không bấm gì, mục vẫn chờ duyệt. Không chắc thì bỏ qua.

## Không đụng tới ngày mai (25 entity)

| Phần | Số entity | Vì sao |
|---|---|---|
| **Điều 10** (cả phần) | 12 | Migration 011 **đã áp (2/12), nhưng vẫn giữ**: duyệt ở PLAN bước 3, cùng các cạnh của cổng cứng |
| **Điều 18** (cả phần) | 11 | Đ18 k1, k4 duyệt ở PLAN bước 3 (cổng cứng); Đ18 k3 để ngoài đợt này; nhiều cạnh sai |
| **Điều 4 khoản 11 c** (cả phần) | 2 | Có mục `miễn giảm`, cùng câu hỏi với Đ18 k3 |

**Không dùng nút "Duyệt tất cả" ở ba phần trên.** Còn lại để duyệt: **32 entity, 7 phần** (Điều 3, 5, 7, 9, 11, 13, 16), ứng với 16 đơn vị của lát.

## Bốn lỗi đã biết

| Lỗi | Mục trên màn hình | Bấm gì |
|---|---|---|
| **1. Ghi sai khoản** (3 mục) | Đ7: "Không được bù trừ lỗ, lãi với hoạt động sản xuất, kinh doanh trong kỳ tính thuế", ghi **khoản 3**, nguyên văn nằm ở **khoản 4** | **Từ chối** → nhóm **"Lỗi trích xuất"** → ghi chú: `nguyên văn ở Điều 7 khoản 4`. Khoản không sửa được, duyệt là lưu căn cứ sai |
| | Đ18: hai mục ghi "Điều 18, khoản 2", nguyên văn ở khoản 1 | **Bỏ qua** (cả Đ18 đang giữ) |
| **2. Thiếu entity** | Đ11 k2 b (doanh thu ≤ 3 tỷ, không xác định được chi phí) và Đ5 k2 (doanh nghiệp nước ngoài) **không có trên màn** | Không có gì để bấm, không tự thêm. Nhưng hai thiếu sót này làm đổi cách bấm ở hai mục dưới |
| | ↳ Đ11 k1 "Tính số thuế thu nhập doanh nghiệp" ("trừ trường hợp quy định tại khoản 2") | Phạm vi: **"Có điều kiện"** → **Duyệt**. Chọn "Chung" là nói mọi doanh nghiệp đều tính cách này, trái khoản 2 |
| | ↳ Đ5 k1 "Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính" ("trừ trường hợp quy định tại khoản 2") | Phạm vi: **"Có điều kiện"** → **Duyệt** |
| **3. Thiếu điều kiện** | Đ5 k1 "Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện" | Phạm vi: **"Có điều kiện"** → **Duyệt**. **Không** chọn "Chung": nguyên văn chỉ nói "Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch" |
| **4. Cạnh nối nhầm chủ thể** | Đ18 k3 a–d và k4 | **Bỏ qua** (cả Đ18 đang giữ). Cạnh được duyệt kèm mục nguồn, nên duyệt mục là duyệt luôn cạnh sai |

**"Có điều kiện" ở ba mục trên dẫn tới gì:** hệ trả **"cần bổ sung thông tin", lý do thư viện chưa đủ**, cho mọi doanh nghiệp. Đó là kết luận an toàn khi điều kiện
chưa vào thư viện, không phải lỗi. Nó cũng nằm trong 20 mục của hồ sơ demo (`PHIEN_KE_TOAN.md`).

## Hai mục đi kèm

- Chủ thể **"Doanh nghiệp"** ở Đ5 và Đ7: mã **C0** → tick xác nhận phạm vi chung → Duyệt. Căn cứ: Đ2 k1 gọi mọi tổ chức nộp thuế TNDN là "doanh nghiệp".
- Đ7 k4 "Xác định thu nhập chịu thuế từ hoạt động chuyển nhượng dự án đầu tư khoáng sản": phạm vi **"Có điều kiện"** (chỉ doanh nghiệp có hoạt động đó).

Các mục khác: **hai người tự quyết** theo quy tắc #18 và sổ tay mã. Trang này cố ý không hướng dẫn chúng.

## Ghi vào số liệu

Các mục có tên ở trang này được bấm **theo hướng dẫn của trợ lý**, không phải phán đoán độc lập của người duyệt. Khi tính tỉ lệ từ chối, E4, E5 của lượt này, báo riêng
chúng (KHUNG §10.2).
