# Danh sách phát hiện chính thức (dựng từ repo, 2/12/2026)

> Thay mọi cách nói "bảy phát hiện" (con số đếm miệng 23/11, không có danh sách đi kèm). Mục nào không truy được tới số liệu hoặc dấu vết thì không có ở đây; mục bị loại hay sửa ở §5.
>
> **Đ** = đo được: có phép đếm hoặc kiểm định, chạy lại được. **Q** = quan sát: có dấu vết, không có mẫu. **H** = hạn chế. "Phiên KT" = kết quả có phụ thuộc phiên kế toán không.

## 0. Số nổi bật (chủ repo chốt 2/12): Đ4

**Engine đầu tiên của nhóm kết luận 18/25 nghĩa vụ (72,0%) khi chưa có điều kiện nào được xác nhận.** Trên 250 cặp hồ sơ × nghĩa vụ: 208 "áp dụng", 35 "không áp dụng", 7 "cần bổ sung".

| Văn bản | Kết luận khi chưa có điều kiện nào xác nhận |
|---|---|
| **Luật 108/2025** | **18/18** |
| **Thông tư 77/2025** | **0/7** |

Hành vi này gắn với văn bản cụ thể, không đều. **Không viết** "engine cũ luôn kết luận bừa". Chỉ có hai văn bản nên cũng không suy ra văn bản nào khác sẽ thế nào.

Đọc cùng ba điều, không tách ra:
- **Định nghĩa "chưa có điều kiện nào xác nhận":** nghĩa vụ `active` không có điều kiện máy đọc hiệu lực nào và không nối với chủ thể đã xác nhận "chung" (`research/baseline/SUMMARY.md` §6).
- **Đây là số về việc kết luận thiếu căn cứ, không phải về kết luận sai.** Không ai chấm 18 nghĩa vụ đó đúng hay sai.
- **Engine mới cũng từng mắc, ở phạm vi hẹp hơn:** Q4 (đã sửa 2/12) và Q5 (chưa sửa). Không viết "bản mới đã hết lỗi này" trước khi xong PLAN bước 2.

## 1. Đo được

| Mã | Phát hiện | Số liệu | Chỗ lưu | Phiên KT |
|---|---|---|---|---|
| Đ1 | Hai lượt duyệt cùng 70 đề xuất không ra cùng thư viện | 21/70 đảo (30,0%); κ = 0,40, 95% 0,20–0,61 | KHUNG §9.1; `research/sau/TRUOC_SAU.md` | Không |
| Đ2 | Màn duyệt mới chậm hơn, không viết lại tên; **dự đoán 60 giây sai** | Trung vị 8,6 → 19,8 giây (U = 1032, p < 0,001); bị sửa 9/45 → 0/34 (Fisher p = 0,009). Tiêu chí đặt trước | KHUNG §5, §9.2, §9.3 | Không |
| Đ3 | Điều kiện máy đọc **do người duyệt viết** đúng luật nhưng rỗng nghĩa | 5/5 điều kiện C1–C3 đã duyệt nhận mọi giá trị; 0/10 chủ thể đã duyệt phân biệt được hồ sơ (C0 1, C2 5, C6 4) | `PHAM_VI_VA_PHUONG_PHAP.md` §2.6; `research/sau/phan-loai-sau.md`; KHUNG §9.3 M6 | Không |
| Đ4 | Engine cũ kết luận khi chưa có điều kiện nào xác nhận | 18/25 nghĩa vụ (72,0%); 250 cặp hồ sơ × nghĩa vụ: 208 áp dụng, 35 không, 7 cần bổ sung | `research/baseline/SUMMARY.md` | Không |
| Đ5 | Cạnh LLM: căn cứ hiện như trích dẫn mà không có trong văn bản | 21/44 cạnh; 9/23 cạnh đã duyệt trỏ vào entity đã bị từ chối, không có đường sửa | `CAN_THIEP_KHONG_VET.md` §4, §5 | Không |
| Đ6 | Quy ước gõ tay trôi, ràng buộc hệ ép thì giữ | Mã lý do từ chối sai hoặc thiếu 4/35; đúng tiền tố quy ước 0/36 | `CAN_THIEP_KHONG_VET.md` §6 | Không |
| Đ7 | Điều 8: lượt trước viết lại điều cấm ngoài màn duyệt | 7/13 tên viết lại, không có vết → lượt sau 0/13 | `DOI_XUNG_DIEU_8.md` | Không |
| Đ8 | Vá quyền bằng tay bỏ sót, test quét bắt được | `anon` gọi được 12 hàm; vá tay còn 11; sửa theo test còn 0 (11/11); đo lại trên MIS sau 011 vẫn 0 (2/12) | `QUYEN_GOI_HAM.md` | Không |
| Đ9 | Bộ lọc định tuyến `phan-luong-v1`, **trong mẫu** | 0 mục nhầm sang A; khớp 56/70 (80,0%); bỏ sót 14/34 | `PHAN_LUONG.md` §5 | Không |

Đ9 phải đi kèm ba chữ "trong mẫu" và câu: đáp án là quyết định của một người duyệt. Ngoài mẫu (lát TNDN): A 1, B 56, quá ít để kết luận.

## 2. Quan sát

| Mã | Phát hiện | Dấu vết | Chỗ lưu | Phiên KT |
|---|---|---|---|---|
| Q1 | Nhật ký ghi "duyệt", dữ liệu mang "từ chối" | **2 entity** (Đ8 k1, Đ10 k5), kèm nguyên văn dòng `approvals` | `CAN_THIEP_KHONG_VET.md` §0 | Không |
| Q2 | Quyền thừa ở tầng CSDL sau vòng vá đầu | **4 chỗ: 3 vá được, 1 vướng nền tảng** (`supabase_admin`). Riêng: 4 quyền `TRUNCATE`… vá ở M8; 31 quyền lệch khi dựng từ bản dump. Số 0 ngày 2/12 ở Đ8 chỉ đối chứng cho **phần hàm của chỗ c**, không cho cả bốn chỗ | `RA_SOAT_QUYEN.md` §1–§5, §5.1 | Không |
| Q3 | Nhãn công cụ nói một, nguyên văn nói khác: Đ4 k14a nghe như phân biệt mạnh mà máy không dùng được | Nguyên văn Đ4 k14a; lọc lát: loại C5 | KHUNG §11 | Không |
| Q4 | "Có điều kiện" bị đọc thành "mọi doanh nghiệp" trong S9; test không bắt, soạn hướng dẫn thì bắt | Đã sửa, commit `a48fbe9`, có test | KHUNG §12 | Không |
| Q5 | Cùng họ Q4, **chưa sửa**: điều kiện nhận mọi lựa chọn vẫn cho ra "áp dụng" | Đ10 k1 ×4 (tạm ngừng, thay đổi thông tin, chấm dứt, khôi phục mã số thuế) là dương tính giả **theo đọc nguyên văn**; Đ48 k6 cũng vậy, do người duyệt xác nhận "chung" và khóa | KHUNG §12 | Không |
| **Q6** | **Thư viện dựng trung thực thì phần lớn trả "cần bổ sung"** (gộp ba ca, §3) | Đ18 k4, Đ18 k1, Đ10 k1 | KHUNG §13 | Không |
| Q7 | Cụm PostgreSQL local bắt hai lỗi thật trước khi áp 010 | 23/11 14:01:13 UTC: `SAI Q2 … kiem_tra_hien_khi()` (anon gọi được hàm trigger). 14:03:01 UTC: `SAI 18 truong_ngoai_tu_dien …` (CHECK cho qua khi mã trống). **Repo chỉ có bản đã sửa**; hai dòng này lấy từ nhật ký phiên làm việc | mục này | Không |
| Q8 | Tài liệu thiết kế của nhóm dạy sai một ví dụ | HE_THONG §9.1 lấy Đ18 k1 làm ví dụ C2, từ bản 09/11 tới 2/12 | HE_THONG nhật ký #30 | Không |
| Q9 | Bản hợp nhất chính thức mâu thuẫn với chính nó | Mở đầu 01/10/2026, Đ19 k1 01/10/2025, kiểm trên PDF Công báo | `PHAM_VI_VA_PHUONG_PHAP.md` §2.7 | Không |
| Q10 | Cổng 2 tỷ / 80 tỷ: dự đoán sai | Nghĩa vụ khác nhau 0. **Mô phỏng**, thay số sau bước 4 | KHUNG §10.3 | Không |
| Q11 | Đọc "loại trừ phần thu nhập" thành "loại trừ doanh nghiệp" | Một người, một khoản, lúc viết tóm tắt | KHUNG §10.2b | Không |
| Q12 | Phát hiện quay lại đổi cách làm việc của chính nhóm (§4) | Hai ví dụ đã xong, một ví dụ dự định | KHUNG §14 | Không |

## 3. Q6 — ba ca, một hình dạng

Ba lần, một kết luận chắc nịch về thuế suất hoặc ưu đãi suýt được đưa ra khi luật còn một vế nằm ở chỗ khác. Cả ba sửa bằng cách cho ra "cần bổ sung".

| Ca | Kết luận sai nếu bỏ qua | Vế còn thiếu | Lộ ra bằng cách nào |
|---|---|---|---|
| Đ18 k4 → Đ10 k2, k3 | Hồ sơ ≤ 3 tỷ: "áp dụng 15%" | Công ty con, quan hệ liên kết | Mô phỏng các cạnh. Thiết kế §10.2 (09/11) **đã có** ngoại lệ này; cái mới là X1 nối sai nó |
| Đ18 k1 | Mọi doanh nghiệp kê khai: "áp dụng ưu đãi thuế" | Chế độ kế toán, hóa đơn; điều kiện ở Đ12–14 | Rà từng trường của form. Trợ lý từng ghi câu này là "có tác dụng" |
| Đ10 k1 | Hồ sơ > 50 tỷ: "áp dụng 20%" | Ưu đãi thuế suất Điều 13 | Chọn hồ sơ demo. Trợ lý từng đề xuất từ chối chính điều kiện này |

**Số đỡ cho mục này: chưa có.** Không dùng 16/20: trợ lý chọn 20 mục và **cố ý** lấy 9 mục "cần bổ sung". Số ít lệch hơn là **24/35 (69%)** trên mọi mục được kết luận, nhưng đó là mô phỏng, trên một lát chọn theo tiêu chí, và giả định
người duyệt gán "có điều kiện" cho mọi nghĩa vụ TNDN. Thay bằng số thật sau khi đóng băng (PLAN bước 4).

**Không viết:** "luật không quyết định được". Nguyên nhân của 16 mục "cần bổ sung" trong 20 mục (trợ lý phân loại, một người, chưa ai kiểm):

| Nguyên nhân | Mục | Số |
|---|---|---|
| Thư viện thiếu, hoặc điều kiện ghi rỗng nghĩa | 6, 7, 8, 9, 10, 12, 15, 16, 18, 19 | 10 |
| Hệ không hỏi dữ kiện đó (T4, hoặc không có trường) | 3, 13, 14, 17 | 4 |
| Điều nằm ngoài lát (Đ12–14) | 1, 20 | 2 |
| Luật thật sự không quyết định được | — | **0** |

## 4. Q12 — phát hiện đổi cách làm

| Phát hiện | Đổi thành | Trạng thái |
|---|---|---|
| Đ8: vá quyền tay bỏ sót | Test quét quyền sau mỗi migration. Ngày 23/11 chính test này bắt lỗi của 010 (Q7) | **Đã xong** |
| Đ6: mã từ chối gõ tay trôi | Danh sách chọn, DB bắt buộc (010) | **Đã xong** |
| Đ5 và `CAN_THIEP_KHONG_VET.md` §3: xóa cạnh không để vết | Loại cạnh X1 sai bằng "một người sửa, một người từ chối", không xóa | **Dự định**, chưa thử. Chỉ viết vào báo cáo như việc đã làm sau PLAN bước 3 |

**Phản ví dụ phải nêu cùng:** ngày 2/12 nhóm nạp 10 lượt trích xuất không gắn người chạy (H2), đúng loại lỗ hổng mà nghiên cứu này nói tới.

## 5. Hạn chế, và những gì đã loại hoặc sửa

**Hạn chế (không đếm là phát hiện):**
- **H1** Người duyệt không có đào tạo pháp lý; không có chuyên gia ngoài nhóm.
- **H2** 27/27 lượt trích xuất trên MIS không có `nguoi_chay_id`; nguyên nhân với 10 lượt 2/12 là lệch đặc tả X1 (KHUNG §10.2a).
- **H3** E3 (thao tác sai luồng) không đo được: cả hai người duyệt ở vai chuyên môn.
- **H4** E2 (kế toán soát 20 mục) **có thể không diễn ra**; mục duy nhất phụ thuộc phiên kế toán.
- **H5** Lỗi đã khóa, không vá: KHUNG §10.2e.
- **H6** Một hồ sơ mẫu, một lát của một luật và 9 điều của một luật khác.

**Loại hoặc sửa so với danh sách ứng viên của chủ repo:**

| Ứng viên | Xử lý | Vì sao |
|---|---|---|
| "Điều kiện **máy đề xuất** rỗng nghĩa" | Sửa thành "do **người duyệt** viết" (Đ3) | LLM không sinh điều kiện máy đọc; người duyệt chốt 17/11 |
| "4 lỗ hổng quyền" | Sửa thành "4 **chỗ quyền thừa**" (Q2) | Một chỗ (UPDATE `van_ban_thay_the`) đang bị RLS chặn |
| "Người duyệt không có đào tạo pháp lý" | Chuyển sang hạn chế (H1) | Đúng như chủ repo tự nêu |
| "5 dương tính giả Đ10 k1/k2" | Còn **4** ở Đ10 k1, cộng Đ48 k6 (Q5) | Đ10 k2 (đăng ký thuế cùng đăng ký doanh nghiệp) đúng với một doanh nghiệp; cùng cơ chế kỹ thuật nhưng kết luận không sai |
| "16/20 là số liệu đỡ cho Q6" | **Loại** | Mẫu do trợ lý chọn (§3) |
| "27/27 lượt không gắn người chạy" | Chuyển sang hạn chế (H2) | Lỗi cách làm, không phải kết quả nghiên cứu |
| "Công cụ khác trả lời chắc nịch" | **Loại** | Không khảo sát công cụ nào. Thay bằng Đ4: engine cũ của chính nhóm |
