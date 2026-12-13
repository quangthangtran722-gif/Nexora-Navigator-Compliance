# Khả thi: mở rộng thư viện bằng các dữ kiện Doanh nghiệp A đã cung cấp mà hệ chưa dùng (trợ lý, 13/12, CHỈ ĐỌC — chưa làm gì)

Nguồn: đọc MIS 13/12 (19 chunk, mọi entity và cạnh của 108 và 113, mọi trạng thái duyệt); nguyên văn chunk trên MIS; `lib/tuDienHoSo.ts`;
`lib/pipeline/ruleEngine.ts`; migration 012. Kết quả dự kiến: **mô phỏng trong bộ nhớ** bằng `ruleEngine.quetKhachHang` trên thư viện MIS 13/12, thêm điều
kiện giả định, không ghi DB. Đây **không** phải bản dự kiến chính thức của gd3: nếu làm, bản dự kiến phải ghi và commit trước phiên duyệt.

## Quyết định của chủ repo (13/12, tối)

- **Chỉ làm X5** (113 Đ5 k1), chiều 14/12. Kịch bản: `docs/mis/PHIEN_MO_RONG_14_12.md`. Dự kiến gd3 ghi trước phiên: `du-kien-doanh-nghiep-a-gd3.json` (commit `4a19e0b`).
  Sau khi A trả lời "Năm dương lịch": **9 AD · 20 CBS · 2 KAD** (chủ repo ước "9 · 21 · 2"; thư viện có 31 mục, Đ5 k1 chuyển từ CBS sang KAD nên CBS giảm 1).
- **Bỏ X11** (113 Đ11 k1). Lý do: (1) mã hóa là **suy luận**: "không thuộc khoản 2" ⇔ "kê khai" không có trong nguyên văn (§1); (2) **báo cáo kế toán** (file Word,
  không nằm trong repo; chủ repo đọc, trợ lý chưa xem) cảnh báo **Đ11 k2 mất câu dẫn**, mà điều kiện của X11 chính là phần loại trừ dẫn sang khoản 2 đó; (3) báo cáo kế toán
  **không nhận xét** gì về Đ5 k1 hay Đ11 k1, nên không có ý kiến người hành nghề đỡ cho cách đọc ở (1).
- Mục "không tìm thấy file báo cáo kế toán" ở §0 dưới: file có, là file Word ngoài repo. Xếp hạng §1 **không** đối chiếu với file đó; trợ lý ghi lại theo lời chủ repo ở trên.

## 0. Kết luận trước (bản phân tích 13/12, giữ nguyên)

- **Chỉ 1 ứng viên đạt đủ tiêu chí** (X5), **1 ứng viên trung bình** cần HA đọc nguyên văn và chốt cách hiểu (X11). Không có ứng viên thứ 3: các dữ kiện còn lại
  hoặc không có câu nào trong 19 chunk của thư viện, hoặc phải suy diễn, hoặc dính Header Loss. Mục tiêu 3–5 kết luận **không đạt được** mà không phá tiêu chí.
- **Không tìm thấy file báo cáo kế toán ghi rõ "các mục nên bỏ qua"** trong `research/`. Nguồn gần nhất: nhận xét lượt duyệt 7/12 (DANH_SACH Q13 Header Loss, Q15 quyền
  lợi) và danh sách loại trong `docs/mis/PHIEN_KE_TOAN.md` §2 — danh sách đó do **trợ lý** soạn 2/12, không phải kế toán. Nếu có file khác, chủ repo chỉ giúp; xếp
  hạng dưới chưa đối chiếu được với nó.
- **Kịp trong 14/12:** X5 **kịp** (~3 giờ người, cần HA). X5 + X11: **sát** (~4,5–5 giờ), chỉ nên làm nếu HA chốt được cách đọc X11 trong 15 phút đầu.
  Mọi phương án đều **dời đóng băng** sang sau phiên duyệt và làm đổi số đã chụp của Doanh nghiệp A (gd1, gd2 thành lịch sử; thêm gd3).

## 1. Ứng viên đạt tiêu chí

### X5 — VBHN 113 Đ5 k1 "Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện" (`47f76e01`) — độ chắc **cao**

- **Nguyên văn** (chunk `270beb31`): "Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch thì thông báo với cơ quan thuế quản lý trực tiếp trước
  khi thực hiện." Một điều kiện, một trường, không AND/OR, không dẫn chiếu.
- **Trạng thái hiện tại:** `hanh_vi` đã duyệt, khóa, `pham_vi = co_dieu_kien`; chỉ nối chủ thể C0 "Doanh nghiệp" → S9 ra **cần bổ sung, `thu_vien_chua_du`** (quy tắc 5).
  Có trong 20 mục PHIEN_KE_TOAN (#16). Không thuộc danh sách loại.
- **Trường:** `ky_tinh_thue_tndn` (T2, phần 1), lựa chọn `nam_duong_lich` / `nam_tai_chinh_khac`. Nhãn **đã có dấu** (từ điển v1: "Năm dương lịch", "Năm tài chính khác
  năm dương lịch"; quét MIS 13/12: thiếu nhãn 0).
- **Điều kiện:** `{thuoc_tinh: "ky_tinh_thue_tndn", toan_tu: "eq", gia_tri: "nam_tai_chinh_khac"}`, mã **C2**. S9 hỗ trợ sẵn (cùng kiểu với điều kiện loại hình đang chạy).
- **Thao tác** (cùng đường với Đ48 k6 ở bước 3, migration 012):
  1. **Thắng** thêm tay một `dieu_kien`: `noi_dung_goc` = "Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch" (chuỗi con nguyên văn, ≥ 20 ký tự),
     `dieu_khoan` "Điều 5, khoản 1", `so_dieu` 5; gán C2 + điều kiện máy đọc trên.
  2. **HA** duyệt entity đó (012 ép người duyệt ≠ người tạo).
  3. **Thắng** thêm cạnh `dieu_kien` (điều kiện mới → `47f76e01`) trên `/canh`, `can_cu` = cùng câu; **HA** duyệt cạnh.
  4. Chủ repo duyệt **dùng lại 012** cho ca thứ hai (lần trước duyệt cho Đ48 k6).
- **Dự kiến cho Doanh nghiệp A** (mô phỏng): sau quét lại, trước khi trả lời → **cần bổ sung, `ho_so_thieu`** (thiếu `ky_tinh_thue_tndn`); trả lời "Năm dương lịch"
  → **không áp dụng**. Tổng gd3: **9 AD · 20 CBS · 2 KAD**. Đây sẽ là **nghĩa vụ đầu tiên ra "không áp dụng"** (hiện chỉ có mức thuế 15%; PHIEN_KE_TOAN §1 ghi
  "không nghĩa vụ nào ra không áp dụng").
- **Hệ quả phụ:** `cau_hoi_ho_so()` trả thêm `ky_tinh_thue_tndn` → form onboarding hỏi thêm một câu phần 1; mọi hồ sơ cũ (A, dự phòng, tập) ra `ho_so_thieu` ở mục
  này cho tới khi trả lời. Cạnh `tham_chieu` "trừ khoản 2" của Đ5 k1 nằm ở **câu đầu** (`a800b111`), không chạm X5.

### X11 — VBHN 113 Đ11 k1 "Tính số thuế thu nhập doanh nghiệp" (`a45f5de0`) — độ chắc **trung bình**

- **Nguyên văn** (chunk `f090084f`): "1. Số thuế thu nhập doanh nghiệp phải nộp trong kỳ tính thuế được tính bằng thu nhập tính thuế nhân với thuế suất, **trừ trường
  hợp quy định tại khoản 2 Điều này**. 2. Chính phủ quy định số thuế thu nhập doanh nghiệp phải nộp tính theo **tỷ lệ % trên doanh thu** đối với các trường hợp sau đây: …"
- **Vì sao chỉ trung bình:** điều kiện trong nguyên văn là **ngoại trừ bằng dẫn chiếu nội bộ** ("trừ trường hợp khoản 2"), không phải câu "trường hợp … thì". Mã hóa
  thành `phuong_phap_tinh_thue_tndn = ke_khai` dựa trên cách đọc: "không thuộc khoản 2" ⇔ "nộp theo phương pháp kê khai". Cách đọc có chỗ dựa (tiêu đề khoản 2 nói đúng
  "tỷ lệ % trên doanh thu"; nhãn từ điển v1 của `ke_khai` là "Kê khai (thu nhập tính thuế × thuế suất)", tức chính công thức khoản 1), nhưng **là suy luận**: các
  trường hợp khoản 2 được định nghĩa bằng dữ kiện (điểm a, b, c), không bằng phương pháp doanh nghiệp khai. **HA phải đọc và chốt**; trợ lý không chốt.
- **Header Loss:** X11 **không dùng** entity nào của Đ11 k2 (Q13), chỉ dùng câu khoản 1. Chủ thể `55737a2a` (Đ11 k2 a, còn chờ) không liên quan.
- **Trạng thái:** `hanh_vi` đã duyệt, khóa, `co_dieu_kien`, **không có cạnh nào** (đọc MIS 13/12: 0 cạnh vào, 0 ra) → `thu_vien_chua_du`. Có trong 20 mục
  PHIEN_KE_TOAN (#19). Nhật ký #25 (a) cho phép duyệt chiều kéo ngược riêng cho Đ10 k1 và Đ11 k1.
- **Trường:** `phuong_phap_tinh_thue_tndn` (T2, phần 1), nhãn **đã có dấu**. Điều kiện C2 `eq ke_khai`. S9 hỗ trợ sẵn.
- **Thao tác:** như X5 (Thắng thêm tay `dieu_kien` với `noi_dung_goc` "trừ trường hợp quy định tại khoản 2 Điều này" — một **mảnh câu**, cùng hình với Q23a; hoặc HA chọn
  câu khác), HA duyệt, cạnh + duyệt cạnh.
- **Dự kiến cho Doanh nghiệp A** (mô phỏng, cùng X5): trả lời "kê khai" → **áp dụng** (phòng Kế toán). Tổng: **10 AD · 19 CBS · 2 KAD**. Đây sẽ là mục "áp dụng" đầu tiên
  **không thuộc Q17 / Q18** — có ích cho ví dụ landing A3.
- **Rủi ro riêng:** nội dung việc do LLM soạn cho "Tính số thuế" dễ trượt sang hướng dẫn cách tính; CLAUDE.md §1 cấm. Người đầu mối duyệt trước khi giao, nhưng nên đọc kỹ.

## 2. KHÔNG nên làm (trợ lý nói thẳng)

| Dữ kiện | Mục gần nhất | Vì sao không |
|---|---|---|
| Đổi thông tin đăng ký 13/10/2026 (C3 có ngày) | 108 Đ10 k1 "Thông báo thay đổi thông tin đăng ký thuế" (`b488cfb2`) | Khoản 1 chỉ **liệt kê phạm vi** đăng ký thuế, không có câu điều kiện. Trường hỏi "thay đổi ngành, nghề hoặc nội dung **đăng ký doanh nghiệp**", không phải "thông tin **đăng ký thuế**": nối hai thứ là suy diễn (qua cơ chế một cửa ở khoản 2). S9 **có** hỗ trợ C3 + ngày (`maNgayTheoTruong`, `ruleEngine.ts` dòng 365–367), nhưng không có câu nguyên văn để gắn. Thêm nữa: ô ngày trên /tong-quan sẽ hiện dạng `2026-10-13` (`formatGiaTri` không định dạng kiểu `date`) — cùng họ lỗi nhãn |
| Chuyển nhượng vốn: không | 113 Đ7 k4 (`3122e008`, chuyển nhượng dự án **khoáng sản**) | Trường rộng hơn điều kiện (vốn, dự án đầu tư nói chung). "Không" → không áp dụng thì đúng, nhưng "Có" → máy sẽ ra "áp dụng" sai cho mọi chuyển nhượng không phải khoáng sản. Đ7 k4 cũng nằm trong nhóm khoáng sản PHIEN_KE_TOAN đã loại |
| Chuyển nhượng vốn | 113 Đ3 k2 a "Thu nhập từ chuyển nhượng vốn" (`doi_tuong`) | Điều định nghĩa thu nhập chịu thuế, không có nghĩa vụ để kết luận |
| Nhóm thu nhập đặc biệt: không | 113 Đ18 k3 a–d | **Header Loss** (Q13, đảo cực); 4 entity là `mien_giam` — **S9 không kết luận loại này** (không thuộc `LOAI_KET_LUAN`), nên dù gắn điều kiện cũng không ra kết luận mới trên màn |
| Phương pháp kê khai | 113 Đ18 k1 "Áp dụng ưu đãi thuế" (`3dfad8a1`, chờ) | Chủ thể là **AND** (chế độ kế toán, hóa đơn, chứng từ **và** kê khai), đã gán C6; là quyền lợi (Q15) |
| Kỳ tính thuế | 113 Đ5 k1 câu đầu "Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính" (`a800b111`) | Điều kiện theo trường này **nhận mọi lựa chọn** (rỗng nghĩa) → S9 vẫn ra cần bổ sung; muốn "áp dụng" phải là phạm vi chung, mà entity đã khóa |
| Không niêm yết; không đổi cổ đông nước ngoài; TNHH hai thành viên | — | Câu tương ứng nằm ở **Luật Doanh nghiệp**, không có trong thư viện. 108 Đ3 "Phân nhóm người nộp thuế" đã bị từ chối và cũng không dùng các trường này |

## 3. Ước lượng (nếu làm, ngày 14/12)

| Việc | X5 | X5 + X11 | Ai |
|---|---|---|---|
| Chủ repo duyệt dùng lại 012; HA đọc nguyên văn (X11: chốt cách hiểu) | 10 phút | 30 phút | Chủ repo, HA |
| Trợ lý ghi **dự kiến gd3** (file + commit) **trước** phiên | 30 phút | 40 phút | Trợ lý |
| Phiên duyệt: thêm tay điều kiện + gán mã (Thắng), duyệt entity (HA), thêm cạnh (Thắng), duyệt cạnh (HA) | 40 phút | 75 phút | Thắng, HA |
| "Cập nhật khách hàng" + trả lời câu mới trên A và cả 3 dự phòng (dự phòng phải dựng lại hoặc quét lại) | 30 phút | 40 phút | Chủ repo |
| Chụp gd3 A, `--doi-chieu`, so dự kiến; chụp lại S9 H1–H4 (`siet-s9.mjs`) để biết ảnh hưởng hồ sơ mẫu | 45 phút | 60 phút | Trợ lý |
| Ngọc kiểm hồi quy màn onboarding (thêm 1–2 câu phần 1) và màn kết quả | 20 phút | 30 phút | Ngọc |
| Đóng băng lại: `--ghi-van-tay` + git tag (dời từ tối 13/12 sang sau phiên) | 10 phút | 10 phút | Trợ lý, chủ repo |
| **Cộng** | **~3 giờ** | **~4,5–5 giờ** | |

**Đánh đổi phải biết:**

- Số đã chụp tối 13/12 (A gd1, gd2; hồ sơ tập) thành **trước can thiệp**; báo cáo phải trình bày thêm một giai đoạn. Báo cáo và lời dẫn đã viết theo "9 · 21 · 1" phải sửa.
- Hồ sơ dự phòng chuẩn bị theo hướng dẫn 13/12 sẽ không còn giống thư viện mới cho tới khi quét lại; chuẩn bị dự phòng **sau** phiên duyệt.
- Mỗi lần thêm tay là một ca "người thêm điều kiện mà LLM bỏ sót" — có ích cho báo cáo (cùng hình Đ48 k6), nhưng cũng là thêm một can thiệp ngoài đề xuất LLM phải đếm.
- Không làm phiên nào thì không mất gì đã có: X5 và X11 vẫn là "cần bổ sung, thư viện chưa đủ", đúng với thiết kế.
