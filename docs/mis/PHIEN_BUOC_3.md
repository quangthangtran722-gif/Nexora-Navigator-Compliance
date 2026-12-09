# Phiên bước 3 (dự kiến 11–12/12): danh sách mục cho chủ repo và Huyền Anh

> Đang soạn (9/12). Mỗi mục: nguyên văn, thao tác, kết quả S9 dự kiến. Các mục cổng cứng (hai cạnh bác bỏ Đ18 k4, cạnh X1 nối nhầm,
> ngưỡng ≤ 3 tỷ, Đ10 k1 C6, Đ18 k1 C6, Đ18 k4) bổ sung khi màn tạo cạnh xong. Trợ lý chỉ liệt kê; người quyết là chủ repo và HA.

## A. Luật 108 Đ48 k6 "Nộp dần tiền thuế nợ": dương tính giả, phải xử lý trước đóng băng

**Nguyên văn (Luật 108 Đ48 k6):** "Chưa thực hiện biện pháp cưỡng chế thuế đối với khoản nợ của người nộp thuế được cơ quan quản lý thuế không tính tiền chậm nộp theo quy định;
**được nộp dần tiền thuế nợ** trong thời hạn không quá 12 tháng kể từ ngày cơ quan có thẩm quyền ban hành văn bản chấp nhận nộp dần tiền thuế nợ và trong thời gian thư bảo lãnh có hiệu lực.
Việc nộp dần tiền thuế nợ được thủ trưởng cơ quan quản lý thuế xem xét **trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng**."

**Hiện trạng CSDL:** mục `232fb499` đã duyệt, phạm vi `chung`, khóa. Nối duy nhất chủ thể "Người nộp thuế" (C2, rỗng nghĩa). Sau siết 9/12: **áp dụng cho mọi hồ sơ**. Nguyên văn là
quyền có điều kiện (có nợ thuế, có đề nghị, được chấp nhận, có bảo lãnh), không phải nghĩa vụ của mọi doanh nghiệp (Q5, Q15).

**Cơ chế hiện có KHÔNG đủ để sửa mà giữ đúng căn cứ** (trợ lý kiểm 9/12):

| Đường | Vì sao không dùng được |
|---|---|
| Sửa phạm vi / mã của chính mục | Đã duyệt → khóa (`khoa_entity`); không có hàm hoàn tác |
| Nối cạnh `dieu_kien` từ một điều kiện C4–C7 có sẵn | Luật 108 có **0** điều kiện C4–C7 đã duyệt nói về nợ thuế / nộp dần / bảo lãnh (5 chủ thể C6 đã duyệt đều thuộc Đ2, Đ27). Nối một entity không liên quan thì màn kết quả (T4 "xem căn cứ") hiện **sai căn cứ** → bác |
| Dùng 5 điều kiện Đ48 do LLM đề xuất | Cả 5 đã **bị từ chối** (Đ48 k1–k5, và không có điều kiện nào cho k6) → khóa |
| Trích xuất lại chunk Đ48 để LLM đề xuất điều kiện | API chặn: "Chunk đã có N entity, không trích xuất lại" (PT409) |
| Ngoại lệ cứng trong S9 / sửa thẳng DB | Chủ repo cấm |

**Chủ repo DUYỆT 9/12 (đúng 4 bước dưới; thử trên cụm local trước):** migration 012 cho phép chuyên viên **thêm một điều kiện bằng tay**, đi trọn qua màn duyệt:

1. Chủ repo tạo entity `dieu_kien` trên màn duyệt, `noi_dung_goc` **chép nguyên văn** câu "Việc nộp dần tiền thuế nợ được thủ trưởng cơ quan quản lý thuế xem xét trên cơ sở đề nghị
   của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng." CSDL kiểm câu đó là chuỗi con của chunk Đ48 (grounding ở tầng DB), ép `cho_duyet`, ghi `nguoi_tao_id = auth.uid()`,
   `pipeline_run_id` null (không giả làm đề xuất LLM).
2. HA gán **C6** (cần trường ngoài từ điển: có tiền thuế nợ, được chấp nhận nộp dần → `truong_ngoai_tu_dien`) và duyệt. CSDL chặn người duyệt = người tạo (như cạnh, 008).
3. Chủ repo tạo cạnh `dieu_kien` điều kiện mới → Đ48 k6 trên màn tạo cạnh; HA duyệt cạnh.
4. **S9 dự kiến:** Đ48 k6 → cần bổ sung, `can_chuyen_mon`, ở mọi hồ sơ (điều kiện C6 chưa xác định; phạm vi `chung` không chặn điều kiện nối vào).

Ước lượng thêm: **3 giờ** (migration + test trên cụm local + một form trên màn duyệt), cộng vào bước 3.

## B. Bốn mục còn lại của nhóm "chung + chủ thể rỗng nghĩa": có thể dương tính giả với doanh nghiệp đang hoạt động, đã có mã số thuế?

Chỉ liệt kê. **Không sửa.** Chủ repo và HA quyết trong phiên.

| Mục | Nguyên văn (Luật 108) | Nhận xét của trợ lý (để quyết, không phải kết luận) |
|---|---|---|
| Đ10 k1 "Đăng ký thuế lần đầu" (`c2d950ca`) — **CẦN HA VÀ CHỦ REPO QUYẾT có dùng cơ chế 012 không** (điều kiện thêm tay, nguyên văn k2) | k1: "Phạm vi đăng ký thuế bao gồm **đăng ký thuế lần đầu**; thông báo thay đổi thông tin đăng ký thuế; …". k2: "Doanh nghiệp, … thực hiện đăng ký thuế **cùng với việc đăng ký doanh nghiệp** … theo cơ chế một cửa liên thông." | **Có thể là dương tính giả.** Doanh nghiệp đã có mã số thuế đã đăng ký thuế lần đầu cùng lúc đăng ký doanh nghiệp (k2). Khoản 1 chỉ liệt kê phạm vi, không phải câu giao nghĩa vụ. Hệ không ghi nhận việc đã hoàn thành (§14.3), nên "áp dụng" ở đây đọc như một việc còn phải làm |
| Đ8 k2 "Cố tình không kê khai hoặc kê khai không đầy đủ" (`8b1ac774`) | Đ8 tiêu đề: "**Các hành vi bị nghiêm cấm** trong quản lý thuế". k2: "Cố tình không kê khai hoặc kê khai thuế, khoản thu khác không đầy đủ, kịp thời, chính xác …" | **Về khả áp dụng: không phải dương tính giả.** Lệnh cấm áp cho mọi người nộp thuế. **Rủi ro khác:** tên mục và mô tả không có chữ "cấm"; màn kết quả hiện "Áp dụng: Cố tình không kê khai…", đọc ngược cực. Cùng kiểu mất câu dẫn ở Q13 (lần này tiêu đề Điều), nhưng Q13 chỉ đếm TNDN; chưa ghi vào danh sách phát hiện |
| Đ8 k3 "Sử dụng mã số thuế của người khác trái quy định" (`55b0e904`) | "Sử dụng mã số thuế của người nộp thuế khác để thực hiện hành vi vi phạm pháp luật hoặc cho người khác sử dụng mã số thuế của mình không đúng quy định của pháp luật." | Như Đ8 k2: áp cho mọi người nộp thuế; rủi ro đọc ngược cực |
| Đ8 k4 "Bán hàng không lập hóa đơn và sử dụng hóa đơn giả" (`38a099b6`) | "Bán hàng hóa, cung cấp dịch vụ không lập hóa đơn theo quy định của pháp luật; sử dụng hóa đơn, chứng từ không hợp pháp, sử dụng không hợp pháp hóa đơn, chứng từ, làm giả hóa đơn, chứng từ **để thực hiện hành vi trái pháp luật**. …" | Như Đ8 k2. Thêm: `mo_ta` (bản LLM, đã duyệt) **bỏ** cụm "sử dụng không hợp pháp hóa đơn, chứng từ" và "để thực hiện hành vi trái pháp luật"; `noi_dung_goc` đủ |

Ghi chú: 5 mục Đ8 khác đã duyệt (k1, k2 ×2, k5 ×2) không thuộc nhóm này (đã "áp dụng" ở mọi hồ sơ từ trước siết) nhưng có cùng rủi ro đọc ngược cực.

## C. Điều 8: tiêu đề Điều có sẵn trong dữ liệu (đoạn gửi Ngọc)

Kiểm trên MIS 9/12 (chỉ đọc): cả 30 mục kết luận đã duyệt nằm trong chunk **một Điều**, `van_ban_chunks.tieu_de` có giá trị (Đ8: "Các hành vi bị nghiêm cấm trong quản lý thuế"). Không cần đổi dữ liệu.

> **Gửi Ngọc:** Trên màn kết quả, cạnh căn cứ "Điều X, khoản Y" của mỗi mục, hiện thêm **tiêu đề Điều**: `entity.chunk_id` → `van_ban_chunks.tieu_de` (vd "Điều 8. Các hành vi bị nghiêm cấm trong quản lý thuế").
> Màn `diagnostic-review` đã nạp sẵn `getChunks()` (đủ cột). Màn `customer-overview` chưa nạp: được **thêm một lời gọi `getChunks()` có sẵn** trong `lib/data/queries.ts` (ngoại lệ duy nhất của điều kiện 1; không sửa file `lib/data`).
> Nếu `dieu_khoan_range` của chunk có dấu "–" (chunk gộp nhiều Điều, `tieu_de` nối bằng " · ") thì lấy dòng bắt đầu bằng `Điều {entity.so_dieu}.` trong `van_ban_chunks.noi_dung`; hiện chưa có mục nào rơi vào trường hợp này.
> Khách hàng chỉ đọc được chunk của văn bản đã `active` (RLS), đúng lúc màn kết quả có dữ liệu. Chữ hiển thị đặt ở `lib/copy.ts`, không thêm câu diễn giải ("bị cấm", "không được làm") ngoài tiêu đề nguyên văn.

Cả 8 mục Đ8 đang "áp dụng" ở mọi hồ sơ: danh sách ở `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §8 (Q17). Kiểm hồi quy 13/12 thêm: tiêu đề Điều hiện đúng cho Đ8.

## D. Màn cạnh `/canh` (xong 9/12) và thứ tự thao tác

Màn: Kiểm duyệt văn bản hoặc Thư viện pháp lý → liên kết "Cạnh điều kiện và ngoại lệ". Chỉ dùng đường ghi CSDL đã có (008); thử trên cụm local: `supabase/tests/buoc3_canh_kiem_thu.sql`, 17/17 ca.

**Hai cạnh bác bỏ Đ18 k4** (chủ repo tạo, HA duyệt): loại "Ngoại lệ bác bỏ", đích = mức 15% (Đ10 k2) rồi mức 17% (Đ10 k3), nguồn = Đ18 k4, căn cứ chép nguyên văn từ Đ18 k4
(màn chặn nút nếu căn cứ không khớp chunk Đ18). Ngay khi cạnh **chờ duyệt**, S9 đã không còn ra "áp dụng" cho 15% / 17% (ngoại lệ chưa xác nhận → cần bổ sung; ca 04).
HA duyệt cạnh **sau khi** Đ18 k4 đã được xử lý (ca 07: nguồn còn chờ → CSDL chặn).

**Cạnh X1 nối nhầm Đ18 k4 → chủ thể "kê khai" (Đ18 k1) — THỨ TỰ BẮT BUỘC:**
1. Chủ repo **sửa** cạnh X1 trên màn (mục "Cạnh hệ thống đề xuất"): thay căn cứ đang có "..." bằng nguyên văn Đ18 k4. Cạnh chuyển sang "chờ duyệt riêng", ghi người sửa = chủ repo.
   **Phải làm TRƯỚC khi ai duyệt Đ18 k4**: duyệt Đ18 k4 khi cạnh X1 chưa bị sửa thì cạnh được duyệt kèm (008), không gỡ được (cổng cứng điều 2).
2. HA xử lý chủ thể Đ18 k1 (C6, cổng cứng điều 3) và Đ18 k4.
3. HA **từ chối** cạnh X1, ghi chú lý do (ca 12). Không xóa.

**Lưu ý do kiểm thử tìm ra (ca 17):** người duyệt không được là người tạo **và** không được là người sửa cuối. Nếu HA sửa một cạnh chủ repo tạo thì **không ai trong hai người** duyệt được cạnh đó
(cần người thứ ba). Trong phiên: HA không sửa cạnh; cạnh sai thì HA **từ chối** và chủ repo tạo lại.
