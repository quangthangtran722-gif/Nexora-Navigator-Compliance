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
| Q5 | Cùng họ Q4, **sửa 9/12** (`research/s9-siet/BANG_TRUOC_SAU.md`): điều kiện nhận mọi lựa chọn từng cho ra "áp dụng" | Đ10 k1 ×4 (tạm ngừng, thay đổi thông tin, chấm dứt, khôi phục mã số thuế) là dương tính giả **theo đọc nguyên văn**; Đ48 k6 cũng vậy, do người duyệt xác nhận "chung" và khóa | KHUNG §12 | Không |
| **Q6** | **Thư viện dựng trung thực thì phần lớn trả "cần bổ sung"** (gộp ba ca, §3) | Đ18 k4, Đ18 k1, Đ10 k1 | KHUNG §13 | Không |
| Q7 | Cụm PostgreSQL local bắt hai lỗi thật trước khi áp 010 | 23/11 14:01:13 UTC: `SAI Q2 … kiem_tra_hien_khi()` (anon gọi được hàm trigger). 14:03:01 UTC: `SAI 18 truong_ngoai_tu_dien …` (CHECK cho qua khi mã trống). **Repo chỉ có bản đã sửa**; hai dòng này lấy từ nhật ký phiên làm việc | mục này | Không |
| Q8 | Tài liệu thiết kế của nhóm dạy sai một ví dụ | HE_THONG §9.1 lấy Đ18 k1 làm ví dụ C2, từ bản 09/11 tới 2/12 | HE_THONG nhật ký #30 | Không |
| Q9 | Bản hợp nhất chính thức mâu thuẫn với chính nó | Mở đầu 01/10/2026, Đ19 k1 01/10/2025, kiểm trên PDF Công báo | `PHAM_VI_VA_PHUONG_PHAP.md` §2.7 | Không |
| Q10 | Cổng 2 tỷ / 80 tỷ: dự đoán sai | Nghĩa vụ khác nhau 0. **Mô phỏng**, thay số sau bước 4 | KHUNG §10.3 | Không |
| Q11 | Đọc "loại trừ phần thu nhập" thành "loại trừ doanh nghiệp" | Một người, một khoản, lúc viết tóm tắt | KHUNG §10.2b | Không |
| Q12 | Phát hiện quay lại đổi cách làm việc của chính nhóm (§4) | Hai ví dụ đã xong, một ví dụ dự định | KHUNG §14 | Không |
| **Q13** | **Mất câu dẫn khi khoản có câu dẫn rồi liệt kê điểm** ("Header Loss", tên do kế toán đặt 7/12). Một trong ba ca **đảo cực** quy định (§6) | 3/7 đơn vị dạng câu dẫn + liệt kê trong lát: Đ4 k11 c, Đ11 k2, Đ18 k3 | §6 | Không |
| Q14 | Loại `mien_giam` qua màn duyệt bằng một cú bấm, không bước phân loại (§6) | Đ4 k11 c, Đ18 k3 a–d; code `phan-loai-dieu-kien.tsx`, 011 | §6 | Không |
| **Q16** | **Hai lần mất dấu vết người thực hiện, trong chính dự án nghiên cứu về nhật ký kiểm toán** | 27/27 lượt trích xuất không có `nguoi_chay_id` (H2); 7/12, 31 quyết định entity + 20 cạnh của một kế toán ghi dưới tài khoản chủ repo (H7) | §7 | Không |
| **Q17** | **Lệnh cấm hiện thành "Áp dụng: <hành vi bị cấm>"** (đọc ngược nghĩa). Cùng nguyên nhân với Q13 (câu dẫn bị tách khỏi đơn vị trích), hậu quả khác: Q13 làm sai phạm vi, Q17 đảo cực khi hiển thị | Luật 108 Đ8: 8/8 mục đã duyệt, "áp dụng" ở mọi hồ sơ | §8 | Không |
| Q15 | Quyền lợi ("được chuyển lỗ", "được bù trừ lỗ") vào thư viện dưới nhãn nghĩa vụ (§6) | Đ7 k3, Đ16 k2 đã duyệt là `hanh_vi` | §6 | Không |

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
- **H7** Ngày 7/12, **31 quyết định entity và 20 cạnh đi kèm** ghi dưới **tài khoản của chủ repo**. Chủ repo xác nhận 8/12: **kế toán tự bấm, chủ repo ngồi cạnh hướng dẫn**. Từ CSDL chỉ thấy tài khoản chủ repo. Xem Q16, §7.
- **H9** Ba mục chủ repo tưởng đã quyết ngày 7/12 (hai mục Đ10, một mục trong 22) không có dòng nào trong CSDL. **Không phân biệt được chưa bấm hay bấm mà không lưu**: log Supabase (gói Free, giữ 1 ngày) không được đọc kịp.
  Bằng chứng gián tiếp nghiêng về "chưa bấm" (chọn mã được lưu ngay khi chọn; cả 16 mục chờ có `updated_at` = 2/12), nhưng không loại được trường hợp từ chối bị lỗi. Hệ không lưu lượt bấm thất bại vào CSDL.
- **H8** H1 đổi một phần từ 7/12: một kế toán ngoài nhóm (chủ repo mô tả: có nghiệp vụ luật) đã duyệt **thư viện**. Đây **không phải** phiên kế toán E2 (soát 20 **kết luận**, hỏi mù trước); E2 vẫn chưa diễn ra.
  Không gọi người này là "chuyên gia pháp lý" (KHUNG §10 E2).
- **H10** (hạn chế quy trình, 12/12) **Phiên bước 3 không có bản chụp "trước" đúng mốc.** Không chụp `buoc3-truoc` trước thao tác 1a (chủ repo quên báo). Các bản chụp thử
  ngày 10/12 (`research/s9-thu/`: `thu-lenh`, `thu-lenh-2`, `kiem-ui`, `kiem-ui2`) **do trợ lý xóa** ngay sau mỗi lần thử, nên không dùng được. Mốc trước dùng thay:
  `research/s9-siet/sau.json`, **chụp 09/12 (không còn bản 10/12), chỉ so trạng thái + lý do trên H1–H3** (bản 9/12 là định dạng cũ: không có cạnh từng mục, không có lý do
  "không áp dụng", không có kết quả từng điều kiện, không có hồ sơ H4). **H4 không có mốc trước:** chỉ trình bày giữa (`buoc3-giua`, 12/12 11:16, sau 1a–1e) → sau.
  Quan sát "H4 áp dụng" ngày 10/12 **không** dùng làm số liệu.
  Nhật ký MIS từ 09/12 14:51 đến 1b (12/12 10:59): không có entity tạo/sửa (có trigger `updated_at`), không có cạnh mới, không có dòng `approvals`, `van_ban`,
  `thuoc_tinh_ho_so`, `pipeline_runs` mới. **Không kiểm được:** sửa/xóa cạnh (`entity_relationships` chỉ có `created_at`; chính thao tác 1a cũng không thấy trong nhật ký)
  và `bo_ma_dieu_kien` (không có cột thời gian). Sửa tiến: từ 12/12 không xóa file chụp / kết quả nào trong `research/`, kể cả bản thử.
- **H11** (hạn chế quy trình, 13/12) **Kế hoạch phiên đòi một ô mà màn duyệt không có.** PHIEN_BUOC_3 D bước 2e (trợ lý soạn): "Mã C6, trường ngoài từ điển: 'có tiền thuế
  nợ; được chấp nhận nộp dần'". Cột `entities.truong_ngoai_tu_dien` có từ 010 và có trong test 012, nhưng **không component nào ghi vào** (trợ lý làm màn). HA chỉ gán C6 + tick
  không hình thức hóa; điều kiện thêm tay `36d09f4b` (Đ48 k6) duyệt với trường này trống, đã khóa. Kết luận S9 không đổi (C6 → `can_chuyen_mon` dù có hay không); cái mất là
  CSDL không ghi doanh nghiệp thiếu dữ kiện gì, chỉ kế hoạch phiên ghi. Chi tiết: `research/s9-buoc3/KET_QUA_BUOC3.md` §7.
- **H12** (hạn chế quy trình, 13/12) **Kế hoạch tự mâu thuẫn về thứ tự loại X1.** PLAN §0.5 cổng cứng điều 2 ghi X1 "đã bị loại, **trước khi duyệt Đ18 k4**"; PHIEN_BUOC_3 D
  (trợ lý soạn) lại đặt bước duyệt Đ18 k4 (2d) **trước** bước từ chối X1 (3a). Phiên làm đúng kế hoạch: Đ18 k4 duyệt 13/12 09:24, X1 từ chối 09:40. Bảo vệ thật là thao tác
  sửa 1a (12/12, trước 2d): 008 không duyệt kèm cạnh LLM đã bị sửa, nên X1 **chưa từng `da_duyet`**. **Chủ repo chốt 13/12: điều 2 đạt theo bản chất; chữ "loại X1 trước
  2d" trong kế hoạch là sai chữ → đủ bốn điều cổng cứng.**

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

## 6. Phát hiện từ lượt duyệt 7/12 (chủ repo báo 8/12; trợ lý đối chiếu với nguyên văn VBHN 113, code và CSDL)

**Q13 — mất câu dẫn ("Header Loss").** Khoản có câu dẫn rồi liệt kê điểm: máy cắt từng điểm thành entity riêng, phần điều kiện hoặc phủ định nằm ở câu dẫn không đi theo.

| Đơn vị | Câu dẫn (nguyên văn) | Entity máy tạo | Mất gì |
|---|---|---|---|
| Đ4 k11 c | "Thu nhập … **từ thực hiện nhiệm vụ Nhà nước giao** trong các trường hợp sau đây:" | `mien_giam` "Miễn thuế thu nhập cho Công ty TNHH một thành viên quản lý tài sản của các tổ chức tín dụng Việt Nam" | Phạm vi "từ nhiệm vụ Nhà nước giao": thành miễn **mọi** thu nhập của công ty đó |
| Đ11 k2 a, c | "**Chính phủ quy định** số thuế … tính theo **tỷ lệ % trên doanh thu** đối với các trường hợp sau đây:" | Chủ thể "Doanh nghiệp", "Hợp tác xã…"; đối tượng "Doanh thu", "Thu nhập chịu thuế…"; **không có hành vi nào** | Cả nội dung quy định (phương pháp tính, giao Chính phủ). Riêng điểm a còn mất "quy định tại điểm c, điểm d khoản 2 Điều 2", nên chủ thể đọc như mọi doanh nghiệp |
| Đ18 k3 a–d | "Thuế suất 15% và 17% … và quy định về ưu đãi thuế … **không áp dụng đối với:**" | 4 `mien_giam` "**Miễn** ưu đãi thuế cho thu nhập từ…"; 2 `muc_thue` "Mức thuế suất 15%", "Mức thuế suất 17%" | **Đảo cực**: cụm "không áp dụng" mất; loại `mien_giam` là loại mang nghĩa ưu đãi; hai mức thuế mà khoản này **loại trừ** lại được trích thành mức thuế |

- **Mẫu số:** lát có 7 đơn vị dạng câu dẫn + liệt kê. Mất câu dẫn rõ: **3** (bảng trên). Giữ: **2** (Đ9 k2: hành vi "Không được trừ các khoản chi" nối tới h, i, k; Đ13 k6 a: hành vi "Kéo dài thời gian áp dụng thuế suất ưu đãi" nhận điều kiện từ a1, a2). Không xếp chắc: **2** (Đ3 k2 "Thu nhập khác bao gồm:"; Đ10 k4). Trợ lý đếm, một người, chưa ai kiểm lại.
- **Viết được:** "Trong lát TNDN, 3 trên 7 khoản có câu dẫn mất câu dẫn khi trích xuất; một trong ba đảo cực quy định." **Không viết** "lỗi hệ thống của bước trích xuất": 7 đơn vị, một văn bản, một lượt chạy.
- **Đảo cực Đ18 k3 không gộp với Điều 8 Luật 108** (chủ repo đề nghị gộp 8/12; trợ lý bác theo nhật ký #27, chủ repo chưa trả lời). Hai ca khác nguồn và khác hiện tượng:
  - Điều 8: đề xuất của LLM **giữ** điều cấm ("Cố tình không kê khai…"); **người duyệt lượt trước** viết lại tên thành câu nghĩa vụ ("Kê khai thuế đầy đủ, trung thực"), ngoài màn duyệt (`DOI_XUNG_DIEU_8.md` §2–§3). Đổi toán tử cấm → bắt buộc, phần lớn giữ nghĩa; không xóa phủ định.
  - Đ18 k3: **LLM** bỏ phủ định nằm ở câu dẫn; quy định loại trừ thành quy định ưu đãi.
  - Điểm chung có thật: **quy phạm đổi dạng giữa nguyên văn và thư viện, ở cả người và máy**, cùng hình với KHUNG §10.2(d). Chỉ nói được ở mức đó.
- **Hiện trạng:** Đ18 k3 "Mức thuế suất 15%" đã bị từ chối (TX, 7/12); 4 `mien_giam` và "Mức thuế suất 17%" còn chờ. Đ4 k11 c bị từ chối cả hai mục (TX). Đ11 k2: 3 từ chối, chủ thể "Doanh nghiệp" điểm a còn chờ.

**Q14 — `mien_giam` qua màn duyệt bằng một cú bấm.** Đã kiểm trong code:

- `mien_giam` không thuộc `LOAI_KET_LUAN` (hanh_vi, muc_thue) nên không có nút phạm vi; không thuộc nhóm cần mã (chu_the, dieu_kien, nguong) nên không có ô mã. Hàm `entity_du_dieu_kien_duyet` (011) trả "đủ" ngay. Nút Duyệt bật sẵn, **cùng bộ điều khiển với Đối tượng**; huy hiệu vẫn ghi "Miễn giảm".
- **Hai chỗ trong mô tả ngày 8/12 lệch với repo:** (1) thiết kế có **9** loại entity, `mien_giam` là một (HE_THONG §5 dòng S5; schema trích xuất), không phải "ngoài 6 loại"; (2) không phải "chưa ai phát hiện": 011 ghi "`mien_giam` CHƯA vào (Đ18 k3 chờ chủ repo quyết)", và hướng dẫn 3/12 giữ Đ4 k11 c vì có mục miễn giảm. **Cái mới:** hệ quả trên màn hình chưa được ghi thành phát hiện, và màn hình không báo gì cho người duyệt.
- **Ảnh hưởng hôm nay:** không có kết luận sai. S9 và view cạnh chỉ đọc `hanh_vi`, `muc_thue`; trên MIS chưa có `mien_giam` nào được duyệt. **Ảnh hưởng tiềm ẩn:** khi `mien_giam` thành loại kết luận, mục duyệt trước đó không có phạm vi. Kết hợp Q13: loại này đang chứa cả quy định loại trừ (Đ18 k3).

**Q15 — quyền lợi dưới nhãn nghĩa vụ.** Nguyên văn Đ7 k3 "**được** bù trừ số lỗ…", Đ16 k2 "**được** chuyển lỗ sang năm sau…"; cả hai đã duyệt 7/12 là `hanh_vi`, tức "nghĩa vụ" trên màn kết quả.

- **Đã biết ở mức thiết kế:** HE_THONG §5 dòng S5 ghi "chưa có toán tử deontic tường minh"; prompt trích xuất xếp "quyền 'Được…'" vào `hanh_vi`. **Mới:** lỗ hổng này giờ đi tới màn kết quả.
- **Đề nghị của kế toán:** tách "nghĩa vụ" và "quyền lợi / ưu đãi" trên màn kết quả. **Chủ repo chốt 9/12: không tách trước 23/12**; Q15 vào report mục **7.4** (hạn chế + hướng phát triển). Cách làm nếu làm sau: cột phân loại trên entity + RPC gán có vết (4–6 giờ).

## 7. Q16 — hai lần mất dấu vết người thực hiện (chủ repo yêu cầu ghi thẳng, 8/12)

Dự án này nghiên cứu nhật ký kiểm toán của khâu duyệt. Chính dự án đã hai lần ghi sai **ai** làm một việc:

| Lần | Việc | Nhật ký ghi | Thực tế | Cơ chế |
|---|---|---|---|---|
| 1 (2/12 và nạp lại từ prod) | 27/27 lượt trích xuất trên MIS | `nguoi_chay_id` trống | 10 lượt do trợ lý chạy bằng khóa service; 17 lượt nạp lại từ prod (tài khoản prod không có trên MIS) | Script dùng khóa quản trị thay vì phiên chuyên viên, lệch đặc tả X1 (KHUNG §10.2a) |
| 2 (7/12) | 31 quyết định entity, 20 cạnh đi kèm | Tài khoản chủ repo | Một kế toán ngoài nhóm bấm, chủ repo ngồi cạnh hướng dẫn | Dùng chung một phiên đăng nhập |

- **Hai cơ chế khác nhau, cùng một kết quả:** nhật ký đúng về **cái gì** và **lúc nào**, sai hoặc trống về **ai**. Lần 1 nhật ký trống (biết là không biết); lần 2 nhật ký ghi **một người khác** (không có dấu hiệu nào cho thấy sai). Lần 2 nặng hơn ở chỗ đó.
- **Ràng buộc CSDL không bắt được lần 2.** RLS và "người duyệt ≠ người tạo" (008) so **tài khoản**, không so người. Ràng buộc chạy đúng; giả định "một tài khoản là một người" là cái bị vi phạm, và nó nằm ngoài CSDL.
- **Hệ quả cho số liệu:** 31 quyết định 7/12 không độc lập với chủ repo (chủ repo hướng dẫn tại chỗ); KHUNG §10.2(g).
- **Không sửa lùi** (không ghi đè tên người vào dòng đã khóa, KHUNG §10.2a). **Sửa tiến:** bước 3 tạo cạnh qua màn duyệt, không qua script (chủ repo chốt 8/12: "dùng script là lần thứ ba"); người ngoài nhóm nếu duyệt tiếp thì dùng tài khoản riêng.
- **Viết được:** "Trong chính dự án, nhóm hai lần tạo ra đúng loại lỗ hổng mà nghiên cứu mô tả: một lần nhật ký trống người thực hiện, một lần nhật ký ghi sai người." **Không viết** như một con số tỉ lệ: hai sự kiện, không có mẫu số.

## 8. Q17 — lệnh cấm hiện thành "Áp dụng: <hành vi bị cấm>" (chủ repo yêu cầu ghi riêng, 9/12)

- **Nguyên văn:** Luật 108 "Điều 8. **Các hành vi bị nghiêm cấm** trong quản lý thuế", các khoản 1–5 chỉ liệt kê hành vi. Chữ "cấm" chỉ có ở tiêu đề Điều.
- **Trong thư viện:** 8 mục Đ8 đã duyệt (`hanh_vi`, phạm vi `chung`), tên, mô tả và trích dẫn đều là chính hành vi, không có chữ "cấm". Sau siết 9/12 cả 8 "áp dụng" ở **mọi** hồ sơ:

| Mục | Điều khoản |
|---|---|
| Chiếm đoạt hoặc sử dụng trái phép tiền thuế | Đ8 k1 |
| Cố tình không kê khai hoặc kê khai không đầy đủ | Đ8 k2 |
| Cản trở công chức quản lý thuế thi hành công vụ | Đ8 k2 |
| Chống đối, trì hoãn, không cung cấp thông tin | Đ8 k2 |
| Sử dụng mã số thuế của người khác trái quy định | Đ8 k3 |
| Bán hàng không lập hóa đơn và sử dụng hóa đơn giả | Đ8 k4 |
| Phát tán thông tin sai lệch | Đ8 k5 |
| Truy cập trái phép và phá hủy hệ thống thông tin | Đ8 k5 |

- **Cùng nguyên nhân với Q13:** đơn vị trích bị tách khỏi câu dẫn mang nghĩa (ở đây là tiêu đề Điều). **Hậu quả khác:** Q13 (Đ18 k3) làm sai phạm vi kết luận; Q17 **không** sai khả áp dụng
  (lệnh cấm áp cho mọi người nộp thuế) nhưng màn kết quả đọc ngược cực. Không gộp hai mục; không gộp với Điều 8 trước can thiệp (DOI_XUNG_DIEU_8: người duyệt 20/10 viết lại cấm → bắt buộc, khác cơ chế).
- **Xử lý trước đóng băng (chủ repo 9/12):** dữ liệu **đã có** tiêu đề Điều (`van_ban_chunks.tieu_de`, mọi chunk chứa mục đã duyệt là một Điều). Hiện kèm tiêu đề Điều trên màn kết quả là việc giao diện (Ngọc);
  không sửa mục đã khóa. Mô tả trường: `docs/mis/PHIEN_BUOC_3.md` mục C.
- **Không viết:** "lỗi của LLM" (mô tả và tên đều chép đúng nguyên văn khoản); một Điều, 8 mục.

## 9. Phát hiện trong phiên bước 3 (12–13/12, chủ repo + HA) — Q18, Q19 xếp report mục **7.4**; Q20 xếp **6.6 + 7.4**

Chủ repo và HA bỏ thao tác 1f (dùng Đ10 k2 làm căn cứ cho Đ10 k1). Ghi lại thay vì sửa. Số liệu dưới đây lấy từ `research/s9-buoc3/buoc3-giua.json`
(chụp 12/12 11:16 giờ VN, sau 1a–1e, trước khi HA duyệt; ngày đánh giá cố định 09/12) và đọc MIS, chỉ đọc.

**Q18 — Đ10 k1 "Đăng ký thuế lần đầu" và Đ10 k2 trùng nội dung (Luật 108).**

| Mục | id | Phạm vi | Trích dẫn trong thư viện | Kết luận ở cả 4 hồ sơ H1–H4 |
|---|---|---|---|---|
| Đ10 k1 "Đăng ký thuế lần đầu" | `c2d950ca-2b50-4a0a-936a-fe9158e971f7` | `chung` | "đăng ký thuế lần đầu" (một cụm trong câu liệt kê "Phạm vi đăng ký thuế bao gồm …") | áp dụng |
| Đ10 k2 "Thực hiện đăng ký thuế cùng với việc đăng ký doanh nghiệp, …" | `4a230816-b27c-423a-8047-d7cad9b211b8` | `co_dieu_kien` | nguyên câu khoản 2 (`research/s9-buoc3/can_cu_D10k2.txt`) | cần bổ sung, `thu_vien_chua_du` |

- **Nguyên văn khoản 2:** "Doanh nghiệp, hợp tác xã, … thực hiện đăng ký thuế cùng với việc đăng ký doanh nghiệp, … theo cơ chế một cửa liên thông." Khoản 2 nói
  "đăng ký thuế", không nói "lần đầu"; khoản 1 liệt kê "đăng ký thuế lần đầu" là một trong năm việc thuộc phạm vi đăng ký thuế. Đánh giá "trùng nội dung" là của chủ repo
  và HA (12/12), không phải của trợ lý.
- **Hai mục trùng nội dung nhưng ra hai kết luận khác nhau** cho cùng một doanh nghiệp: k1 "áp dụng" (phạm vi chung), k2 "cần bổ sung" (chủ thể k2 là C2 rỗng nghĩa, quy tắc
  siết 9/12). Người đọc màn kết quả thấy một việc ở hai trạng thái.
- **Nghĩa vụ một lần đã hoàn thành vẫn ra "áp dụng".** Doanh nghiệp đang hoạt động đã đăng ký thuế lần đầu từ khi thành lập, nhưng k1 vẫn "áp dụng" ở cả 4 hồ sơ, vì hệ
  không ghi nhận trạng thái hoàn thành. Đây là giới hạn đã chốt trong thiết kế (CLAUDE.md §11: không ghi nhận bằng chứng hoàn thành nghĩa vụ); **mới** là nó hiện ra trên
  một mục cụ thể ở màn kết quả. Hồ sơ không có trường nào cho biết doanh nghiệp đã đăng ký thuế hay chưa.
- **Không viết** "thư viện có trùng lặp" như một tỉ lệ: một cặp, một Điều. Chưa ai rà các cặp khác.

**Q19 — tên entity Đ18 k4 do LLM đặt sai nghĩa (VBHN 113).**

- Entity `31db6037-7022-479a-abf2-e1fe38991c6f` (`hanh_vi`, `cho_duyet`), do LLM tạo: lượt trích xuất `d37d0d43-b56c-495a-8b20-6390d857bb53`, `openai/gpt-oss-120b`,
  2/12, `nguoi_tao_id` trống.
- **Tên:** "Không áp dụng **ưu đãi thuế** cho doanh nghiệp là công ty con hoặc công ty có quan hệ liên kết không đáp ứng điều kiện thuế suất".
- **Nguyên văn khoản 4** (`research/s9-buoc3/can_cu_D18k4.txt`): "**Thuế suất 15% và 17%** quy định tại khoản 2, khoản 3 Điều 10 của Luật này không áp dụng đối với doanh
  nghiệp là công ty con hoặc công ty có quan hệ liên kết …". Khoản 4 không nhắc ưu đãi thuế; ưu đãi thuế (các điều 4, 13, 14, 15) nằm ở khoản 3. `noi_dung_goc` của entity
  chép đúng nguyên văn; chỉ tên sai.
- **Vì sao đáng ghi:** entity này là nguồn của hai cạnh bác bỏ tạo ở 1b, 1c (`bbdcee54-…`, `c8dba379-…`, cùng `cho_duyet`). Nếu duyệt nguyên tên, màn kết quả và phần
  "Vì sao" sẽ ghi lý do loại trừ 15% / 17% bằng một câu nói về ưu đãi thuế.
- **Không gộp với Q13** (mất câu dẫn): khoản 4 không có câu dẫn + liệt kê. Điểm gần có thật: cùng Điều 18, máy lẫn "thuế suất" với "ưu đãi thuế". Một entity.
- **Cập nhật 13/12:** HA duyệt Đ18 k4 với nguyên tên (bước 2d; từ chối thì mất hai cạnh bác bỏ, hỏng cổng cứng điều 1). Tên sai giờ nằm trong thư viện đã khóa; màn kết
  quả dựa vào nguyên văn để không đọc sai (đoạn giao diện gửi Ngọc 13/12).

**Q20 — khối "Căn cứ pháp lý" có thể hiện cạnh chưa duyệt (view `entity_graph`).** Xếp report **6.6 + 7.4**.

- **Code:** view `entity_graph` (002) có trạng thái duyệt của **hai đầu** (`source_trang_thai_duyet`, `target_trang_thai_duyet`) nhưng **không có trạng thái duyệt của
  cạnh** (`entity_relationships.trang_thai_duyet`, thêm ở 008, view không tạo lại). Màn kết quả lọc căn cứ theo `source_trang_thai_duyet = 'da_duyet'`
  (`components/nexora/diagnostic-review.tsx` `contextOf`, `department-inbox.tsx`); Thư viện quy định cũng vậy (`entity-library.tsx`).
- **Hệ quả:** cạnh `cho_duyet` hoặc `tu_choi` có nguồn đã duyệt vẫn hiện làm căn cứ của nghĩa vụ, trong khi S9 chỉ dùng cạnh đã duyệt (view `canh_dieu_kien_nghia_vu`).
  Màn hình và kết luận có thể dựa trên hai tập cạnh khác nhau.
- **Hiện trạng (đọc MIS 12/12 sau 1a–1e, và lại 13/12 sau phần 2, 3):** **0** cạnh lọt (cạnh chưa duyệt, nguồn đã duyệt, đích là nghĩa vụ / mức thuế đã duyệt). Ví dụ có thể xảy ra: X1 (`87bfda4c`,
  `tu_choi`) có nguồn Đ18 k4 đã duyệt nhưng đích là chủ thể, không phải nghĩa vụ, nên không hiện trên màn kết quả; ở Thư viện quy định thì có hiện.
- **Không sửa trước 23/12:** cần migration tạo lại view (thêm cột trạng thái cạnh) rồi đổi bộ lọc. Sửa sau 23/12.
- **Không viết** "màn hình hiện sai căn cứ": hôm nay 0 ca trên màn kết quả. Viết được: "lớp hiển thị và lớp kết luận không dùng chung một điều kiện lọc cạnh".

## 10. Phát hiện 13/12 tối, khi Ngọc gửi hồ sơ tập — Q21, Q22 xếp report **6.6 + 7.4**; Q23 xếp **7.4**

**Q21 — đối chiếu lại bị 403: lỗi quyền lọt qua bộ test vì không có ca "đối chiếu lại dưới JWT". Người dùng thử phát hiện.** Xếp **6.6 + 7.4**.

- **Người phát hiện:** Ngọc gửi hồ sơ trên tài khoản tập (khách hàng `e6ef2395`, tạo 13/12 21:03 giờ VN), bấm đối chiếu lại thì lỗi; Claude Code của Ngọc chẩn đoán. Trợ lý xác minh lại.
- **Vết trên MIS (`pipeline_runs` của khách hàng này):** 21:03:35 `onboard` `hoan_tat` (lần quét đầu, chỉ INSERT); 21:04:40 `filter` `loi`, `error_log` = "permission denied
  for table diagnostics".
- **Nguyên nhân:** `002_ner_graph.sql:1177–1179` thu quyền UPDATE cả bảng `diagnostics` rồi cấp lại theo cột. `009` thêm `ly_do`, `ngay_danh_gia`, không cấp quyền UPDATE.
  S9 chạy bằng JWT người gọi (`lib/api/http.ts` `getCaller`, không dùng service role), và `filterDomain` UPDATE hai cột này. Đọc `information_schema.column_privileges`
  trên MIS 13/12: authenticated chỉ có UPDATE ở 6 cột của 002.
- **Hỏng:** trả lời "Cần bổ sung", "Quét lại", gửi lại hồ sơ. Lần quét đầu chạy được, nên mọi lần thử trước đều qua.
- **Vì sao lọt** (trợ lý kiểm repo 13/12): 009 không có file test DB; hai file test DB có chạm `diagnostics` (010, 011) ghi bằng vai `postgres` (vd
  `010_kiem_thu.sql:84` UPDATE cả `ly_do` ngay trước `set local role authenticated`), không ca nào UPDATE dưới vai `authenticated`. Test TS (`doiXung.test.ts`) chạy
  `ruleEngine` thuần trên fixture, không chạm CSDL. Test quét quyền (`quyen_kiem_thu.sql`) chỉ bắt quyền **thừa**, không bắt quyền **thiếu**. Trên MIS chưa có lượt
  đối chiếu nào trước lượt của Ngọc (trợ lý đọc 13/12 14:08 giờ VN: 0 lượt ngoài trích xuất).
- **Sửa:** migration `013_quyen_cap_nhat_ly_do.sql` (chỉ thêm hai cột vào GRANT, không đổi RLS, không đổi trigger) + `supabase/tests/013_kiem_thu.sql`: 9 ca, có ca
  "đối chiếu lại dưới JWT khách hàng" và "dưới JWT chuyên viên". Trên cụm local: bỏ quyền hai cột thì ca 02 ra "permission denied for table diagnostics"; có 013 thì 9/9.
- **Không viết** "hệ thống không chạy được": lần quét đầu và màn kết quả chạy; hỏng là đường đối chiếu lại.

**Q22 — S9 ghi bằng JWT khách hàng, nên khách hàng tự sửa được kết luận của chính mình.** Xếp **6.6 + 7.4**. Hạn chế toàn vẹn dữ liệu, **không sửa trước 23/12**.

- **Kiểm trên cụm local** (đóng vai khách hàng bằng `request.jwt.claims`, gọi thẳng bảng như PostgREST nhận từ trình duyệt với khóa anon + JWT của chính khách hàng;
  không qua `/api/pipeline/*`). Ca "GHI NHẬN" ở cuối `013_kiem_thu.sql`:

  | Thao tác của khách hàng trên dòng của chính mình | Trước 013 | Sau 013 |
  |---|---|---|
  | Q22a "cần bổ sung" → "không áp dụng" (dòng chờ duyệt) | bị chặn (42501, vì phải ghi `ly_do`) | **làm được** |
  | Q22b "không áp dụng" → "áp dụng" | **làm được** (chỉ cần `trang_thai_ap_dung`, cấp từ 002) | **làm được** |
  | Q22c chèn dòng kết luận mới, gắn vào một lượt S9 có sẵn của mình | **làm được** (INSERT cấp cả bảng từ 002) | **làm được** |
  | Q22d đổi `ngay_danh_gia` của dòng đã được người đầu mối xử lý | bị chặn (42501) | **làm được** (`khoa_diagnostic` không liệt kê cột này) |
  | Đổi kết luận của dòng đã xử lý | bị chặn (PT409) | bị chặn (PT409) |
  | Sửa dòng của công ty khác | 0 dòng (RLS) | 0 dòng (RLS) |

- **Đọc đúng:** đây là hạn chế **có từ thiết kế 002** (S9 chạy bằng JWT, quyền ở DB), 013 mở rộng thêm hai cột. Kết luận khách hàng tự sửa vẫn nằm trong bảng `diagnostics`
  dưới dạng dòng bình thường; vết duy nhất là `filter_run_id` không khớp `output.ket_qua` của lượt đó và `updated_at`. Người đầu mối là người của chính doanh nghiệp, nên rủi
  ro là doanh nghiệp tự sửa hồ sơ tuân thủ của mình, không phải người ngoài sửa.
- **Không sửa trước 23/12** (chủ repo chốt 13/12): sửa đúng là S9 ghi qua một hàm `security definer` (hoặc route dùng khóa riêng) và thu quyền UPDATE / INSERT kết luận của
  `authenticated`, đụng RLS, trigger và route. Chưa đo chi phí.
- **Không viết** "khách hàng đã sửa kết luận": không có dấu hiệu nào trên MIS; đây là khả năng, kiểm trên cụm local.
- **Chủ repo chốt 13/12:** ghi 6.6 + 7.4, không sửa trước 23/12; thêm **kiểm soát bù** (dưới).
- **Kiểm soát bù (6.6):** `node scripts/research/dong-bang.mjs --doi-chieu <customer_id>` — tính lại S9 từ hồ sơ **đang lưu** (cùng thư viện, cùng cách nạp như
  `filterDomain`: nghĩa vụ + mức thuế đã duyệt của văn bản active, `thuocTinhRuleEngine`, ngày hôm nay giờ VN) rồi so **từng dòng** `diagnostics`: (1) kết luận (trạng thái +
  lý do + trường thiếu) = tính lại; (2) vết: `filter_run_id` là lượt `filter_domain` `hoan_tat` của chính khách hàng, output lượt đó ghi đúng dòng này với cùng kết luận,
  `ngay_danh_gia` trùng ngày của lượt. Lệch → mã thoát 1. Chạy **trước mỗi lần tập và trước demo** (gộp được: `--kiem --khach <id>` chạy cả dấu vân tay thư viện).
  `--tu-kiem <id>` sửa giả trong bộ nhớ, không ghi DB: CBS → KAD, KAD → AD, đổi `ngay_danh_gia`, xóa một dòng AD; lần chạy 13/12 trên hồ sơ tập `e6ef2395` bắt đủ 4/4.
  Hồ sơ tập `e6ef2395` lúc đó: 31/31 dòng khớp cả kết luận lẫn vết.
  - **Giới hạn:** phát hiện **sau** khi sửa, không chặn. Dựa vào `pipeline_runs` khóa sau khi kết thúc (`khoa_pipeline_run`); khách hàng vẫn chèn được một lượt
    `filter_domain` mới của chính mình (RLS 002) nên vết có thể giả, nhưng kết luận tính lại từ hồ sơ vẫn lệch. Khách hàng đổi hồ sơ rồi chạy S9 thật là đường hợp lệ, không phải
    sửa. Phòng ban chỉ in để xem, không tính lệch (người đầu mối được chọn phòng khi duyệt). Lệch trên dòng đã duyệt / từ chối có thể do hồ sơ hoặc thư viện đổi sau khi duyệt:
    lệnh ghi rõ để người xem phân biệt.

**Q23 — bốn quan sát trên màn hình và thư viện, chủ repo ghi 13/12** (trợ lý đối chiếu MIS + code, chỉ đọc). Xếp **7.4**.

- **a. Căn cứ của cạnh chỉ là mảnh câu.** Cạnh đã duyệt, `can_cu` (nguyên văn, đúng chữ) nhưng không đủ một câu:
  - VBHN 113 Đ7 k3 (`24b48ed9`, "Bù trừ lỗ…"), cạnh điều kiện: "Trường hợp có hoạt động sản xuất, kinh doanh bị lỗ";
  - VBHN 113 Đ10 k1 (`61fd709f`, mức 20%), hai cạnh điều kiện: "trừ trường hợp quy định tại các khoản 2, 3 và 4 Điều này" và "đối tượng được ưu đãi về thuế suất quy định
    tại Điều 13 của Luật này";
  - VBHN 113 Đ10 k4 điểm b (`3c0b6e5a`, mức 40%), cạnh điều kiện từ ngưỡng: "các mỏ có từ 70% diện tích được giao trở lên".

  Hệ quả với đoạn "Vì sao" gửi Ngọc (BAN_GIAO mục j: hiện `can_cu` của cạnh trước, `noi_dung_goc` sau): người đọc thấy một mệnh đề cụt. Không sai chữ; thiếu ngữ cảnh.
- **b. Đ9 k2 ghi "mục k" thay vì "điểm k".** Entity `91aedf5d-3bdb-4aac-bec5-b4faea0266e8` (VBHN 113, `doi_tuong` — không phải `dieu_kien`; LLM tạo, đã duyệt; không có
  cạnh ra, nên S9 không dùng), `dieu_khoan` = "Điều 9, khoản 2, mục k". Nguyên văn chunk: "k) Phần chi phí được phép thu hồi …", là **điểm** k; chunk không có chữ "mục k";
  các entity khác ghi "điểm" (vd "Điều 27, khoản 2, điểm b"). `dieu_khoan` đã qua grounding, không sửa được sau duyệt.
- **c. Dòng thu gọn ở /duyet-diagnostic chỉ có badge "Chờ xác nhận".** `components/nexora/diagnostic-review.tsx` dòng 348–349: "Thu gọn: chỉ 1 badge (trạng thái xác nhận);
  trạng thái áp dụng nằm ở dòng meta khi mở". Chính trợ lý của Ngọc đọc nhầm Đ18 k4 ("Không áp dụng ưu đãi thuế…", `hanh_vi`) khi chỉ nhìn dòng thu gọn. Gộp với Q19 (tên
  Đ18 k4 sai nghĩa): tên bắt đầu bằng "Không áp dụng" + badge "Chờ xác nhận", không có trạng thái kết luận bên cạnh.
- **d. /tong-quan hiện 22 và 17 cho cùng "cần bổ sung".** Khách hàng tập `e6ef2395`: 31 dòng = 9 `hanh_vi` áp dụng + 17 `hanh_vi` cần bổ sung + 5 `muc_thue` cần bổ sung.
  `components/nexora/customer-overview.tsx`: ô "cần bổ sung" (dòng 73, 119–121, 142) đếm **mọi** entity kể cả mức thuế = 22; thanh phân bố và bảng theo phòng (dòng 66,
  69) bỏ mức thuế = 17. Lệch **có chủ ý trong code** (chú thích dòng 65: "trừ ô cần bổ sung vì câu hỏi dùng chung"), nhưng màn hình không nói hai số đếm hai tập khác nhau.

**Q24 — câu trả lời phần 2 của hồ sơ (doanh thu kỳ trước) không sửa được sau khi đã lưu.** Xếp **7.4** (rủi ro demo + dùng được). Ngọc phát hiện 13/12; trợ lý đối
chiếu code. **Không làm tính năng sửa trước 23/12**; hồ sơ tập của Ngọc (`e6ef2395`) giữ nguyên, **không sửa tay DB** (chủ repo chốt 13/12).

- **Code:** khối "Cần bổ sung" (`components/nexora/hoi-bo-sung.tsx` dòng 39, `lib/hoSoForm.ts` `cauHoiBoSung`) chỉ hỏi trường đang nằm trong `thuoc_tinh_thieu` của
  dòng "cần bổ sung". Trả lời xong, S9 chạy lại, trường hết thiếu → câu hỏi biến mất. Màn "Hồ sơ doanh nghiệp" (`/onboarding`, mục "Hồ sơ" ở thanh bên) sửa được và
  quét lại, nhưng chỉ hiện câu **phần 1** (`onboarding-form.tsx` dòng 179: `c.phan === 1`) — hiện là loại hình. Doanh thu là **phần 2** → không màn nào hiện lại.
- **Đọc đúng:** "không sửa được" đúng cho phần 2, **không** đúng cho phần 1 (loại hình, lĩnh vực, phòng ban sửa được ở màn Hồ sơ). Lưu lại màn Hồ sơ **không** xóa doanh thu
  đã trả lời (form điền sẵn toàn bộ `thuoc_tinh` cũ, dòng 159–166).
- **Vết trên hồ sơ tập:** lần trả lời đầu (`den_3_ty`, 21:04) gặp lỗi 403 (Q21) nên S9 không chạy lại, dòng vẫn "cần bổ sung" và câu hỏi còn hiện; nhờ vậy lần trả lời thứ
  hai (`tren_3_den_50_ty`, 21:59, sau 013) mới ghi đè được. Không có lỗi 403 thì câu trả lời đầu đã bị khóa trên giao diện.
- **Rủi ro demo:** bấm nhầm khoảng doanh thu khi trình bày thì không sửa trên giao diện được → đổi sang tài khoản dự phòng (`research/dong-bang/TAI_KHOAN_DU_PHONG.md`).
- **Không viết** "khách hàng không sửa được hồ sơ": chỉ phần 2.

## 11. Q25 — doanh nghiệp cung cấp đủ 9 trường từ điển, hệ dùng 1 trường trong đó (13/12); **2/9 từ 14/12** — xếp **7.4** + hướng phát triển

Doanh nghiệp A trả lời đủ 9 trường của từ điển hồ sơ v1 (`lib/tuDienHoSo.ts`; câu trả lời ở `research/dong-bang/HO_SO_DOANH_NGHIEP_A.md` §1–§2). S9 dùng **2 trường**:
`khoang_doanh_thu_ky_truoc` (trong 9) và `loai_hinh_kinh_doanh` (**ngoài** 9: chỉ phân Doanh nghiệp / Hộ / Cá nhân kinh doanh, do chủ thể 108 Đ10 k2, Đ11 k1–2 dùng).
Trường loại hình chi tiết trong từ điển (`loai_hinh_doanh_nghiep`, TNHH hai thành viên) **không** dùng. Form chỉ hỏi trường có điều kiện C1–C3 đã duyệt của văn bản
`active` dùng tới (nguyên tắc 1, §9.2) — nên 8 câu trả lời còn lại không vào `customers.thuoc_tinh`.

| Trường (từ điển v1) | Doanh nghiệp A | Vì sao hệ không dùng (đọc MIS 13/12) |
|---|---|---|
| `loai_hinh_doanh_nghiep` | TNHH hai thành viên trở lên | Điều kiện theo loại hình chi tiết nằm ở Luật Doanh nghiệp — chưa nạp (nhật ký #24) |
| `niem_yet` | không | Chỉ CTCP, chỉ khi LDN Đ31 k1 được chọn; LDN chưa nạp |
| `phuong_phap_tinh_thue_tndn` | kê khai | Không điều kiện máy đọc nào dùng. Chủ thể 113 Đ18 k1 có "theo phương pháp kê khai" nhưng là AND nhiều vế, gán C6. 113 Đ11 k1 không có cạnh nào |
| `ky_tinh_thue_tndn` | năm dương lịch | Không điều kiện máy đọc nào dùng. 113 Đ5 k1 câu 2 có điều kiện đúng trường này, nhưng LLM không tách thành entity điều kiện |
| ↳ **14/12** | | **Dùng** từ phiên mở rộng: chuyên viên thêm điều kiện C2 `ky_tinh_thue_tndn eq nam_tai_chinh_khac` cho 113 Đ5 k1 "Thông báo…" (HA duyệt). Hồ sơ tham chiếu bản 2: KAD |
| `nhom_thu_nhap_tndn_d18k3` | không có | 113 Đ18 k3 mất câu dẫn (Q13); các mục a–d là `mien_giam`, S9 không kết luận loại này |
| `doi_thong_tin_dang_ky` (+ ngày) | có, 13/10/2026 | Không có câu điều kiện nguyên văn: 108 Đ10 k1 chỉ liệt kê phạm vi; trường hỏi "đăng ký doanh nghiệp", nghĩa vụ nói "đăng ký thuế" |
| `doi_co_dong_ndt_nuoc_ngoai` (+ ngày) | không | Chỉ CTCP; LDN chưa nạp |
| `chuyen_nhuong_von` | không | Trường ứng viên, chưa chốt; câu gần nhất (113 Đ7 k4) hẹp hơn trường (chỉ khoáng sản) |
| `khoang_doanh_thu_ky_truoc` | trên 3 đến 50 tỷ | **Dùng** (113 Đ10 k2, k3: mức 15%, 17%) |

- **Viết được (7.4):** "Doanh nghiệp thử nghiệm cung cấp đủ 9 trường của từ điển hồ sơ; với thư viện hiện tại, hệ dùng 1 trong 9 trường đó và một trường phân loại
  thô ngoài từ điển. Câu hỏi sinh từ thư viện nên hồ sơ ngắn, nhưng thư viện hẹp thì phần lớn dữ kiện doanh nghiệp có sẵn không đi vào kết luận nào."
- **Không viết:** "hệ bỏ phí dữ liệu" hay "thiếu 7 kết luận": mỗi trường không dùng là vì **không có câu nguyên văn đã duyệt** dùng tới, không phải vì code bỏ qua.
- **Hướng phát triển:** nạp LDN (loại hình, niêm yết, cổ đông nước ngoài); tách điều kiện trong câu "Trường hợp … thì …" mà LLM bỏ sót (cùng hình Đ48 k6, migration 012).
  Khả thi trước 23/12: `research/dong-bang/KHA_THI_MO_RONG_THU_VIEN.md` — đạt tiêu chí chỉ 113 Đ5 k1 (`ky_tinh_thue_tndn`), trung bình 113 Đ11 k1 (`phuong_phap_tinh_thue_tndn`).
- **Cập nhật** bảng này nếu thư viện được mở rộng trước khi đóng băng. **Chờ phiên 14/12** (`docs/mis/PHIEN_MO_RONG_14_12.md`, chỉ 113 Đ5 k1): nếu xong và gd3 khớp, sửa
  thành "hệ dùng **2/9** trường từ điển (doanh thu, kỳ tính thuế) và một trường thô ngoài từ điển". Chưa sửa trước khi có số đo.

## 12. Gửi email cho phòng ban: thiết kế đã đánh giá, hoãn (14/12) — xếp report **6.3** (lộ trình) + **7.4** (hướng phát triển)

**Không phải phát hiện**, không có số đo. Là một tính năng đã đánh giá khả thi nhưng **chủ repo chốt 14/12: không làm trước đóng băng**. Nguồn duy nhất:
`docs/mis/KHA_THI_EMAIL_PHONG_BAN.md` (trợ lý, 14/12, chỉ đánh giá, chưa có dòng code nào).

- **Thiết kế (§2 file trên):** gửi tới email phòng ban trong hồ sơ của chính khách hàng (`departments.email_head`), chỉ khi người dùng bấm, giới hạn N thư / ngày / khách
  (DB đếm mọi lần thử), nhật ký từng lần gửi (bảng mới `email_gui`, RLS), thân thư chỉ chép nội dung đã được người đầu mối duyệt + dòng cố định "Đây không phải tư vấn pháp lý",
  người gửi "Veritax". Trình duyệt chỉ gửi mã phòng; RPC `security definer` kiểm phòng thuộc khách, nghĩa vụ `da_duyet`, rồi mới đọc địa chỉ.
- **Ước lượng:** ~7–8 giờ người (§4). Nhà cung cấp: Gmail nhóm + mật khẩu ứng dụng (thêm `nodemailer`) hoặc Brevo free (có dòng "Sent with Brevo", dễ vào spam); Resend loại (cần tên miền).
- **Lý do hoãn (viết được):**
  - **Q22 còn mở** (§10): khách hàng sửa được kết luận của chính mình qua API, nên thư mang thương hiệu Veritax có thể chở kết luận đã bị sửa; chỉ gửi mục `da_duyet` thu hẹp nhưng không đóng lỗ này.
  - **Địa chỉ nhận do khách tự nhập, không được xác minh**: giới hạn N chỉ chặn số lượng.
  - **Chữ do LLM soạn đi ra ngoài màn hình có ngữ cảnh** (dù đã được người duyệt); dữ liệu cá nhân (địa chỉ email) nằm ở nhật ký và ở nhà cung cấp gửi thư.
  - Thêm một khóa bí mật và một dịch vụ ngoài ngay trước demo; thư mới dễ vào spam; bấm hai lần gửi hai thư.
  - **Lịch:** làm trước đóng băng nghĩa là đổi schema MIS và triển khai code ngay trước phiên mở rộng + đóng băng, trong khi demo dời sớm lên 25/12.
- **6.3 (lộ trình):** đặt sau khi đóng Q22 (S9 ghi bằng quyền máy chủ, khách không sửa được kết luận) và có xác minh địa chỉ nhận (gửi mã).
- **Không viết:** "hệ thống gửi thông báo qua email" hay bất kỳ câu nào ngụ ý tính năng đã có / đã thử.

## 13. Q26 — "Trả lời ngay" hiện ở mọi mục "Cần bổ sung", kể cả mục không có gì để trả lời (14/12) — xếp **7.4**

Chủ repo phát hiện trong phiên mở rộng tối 14/12, trên tài khoản Doanh nghiệp A; trợ lý đối chiếu code (chỉ đọc).

- `components/nexora/diagnostic-review.tsx` (khối `chuaDu ? … : …`, khoảng dòng 384–390): mọi mục `chua_du_thong_tin` đều hiện "Đang chờ bạn bổ sung thông tin ở đầu trang.
  Trả lời ngay" (`XAC_NHAN.choTraLoi`, `choTraLoiLink`) và dẫn về `#hoi-bo-sung`, **không xét lý do**. Với `thu_vien_chua_du` và `can_chuyen_mon` thì khối Cần bổ sung không
  có câu hỏi nào cho mục đó (câu hỏi chỉ sinh từ `thuoc_tinh_thieu`, tức `ho_so_thieu`).
- Ví dụ: A, "Xác định kỳ tính thuế theo năm dương lịch hoặc năm tài chính" (113 Đ5 k1, `a800b111`), CBS `thu_vien_chua_du` từ 13/12 — bấm "Trả lời ngay" lên đầu trang không có câu
  "Kỳ tính thuế thu nhập doanh nghiệp". 21/31 mục CBS của A ở gd2 đều thuộc hai lý do không trả lời được.
- **Viết được (7.4):** lời nhắc trên màn xác nhận không phân biệt lý do "cần bổ sung"; người dùng được dẫn tới chỗ không có việc để làm.
- **Hướng sửa (sau đóng băng):** chỉ hiện "Trả lời ngay" khi mục có `ly_do` chứa `ho_so_thieu`; lý do khác hiện `CAU_HOI.lyDo[...]` (khóa có sẵn).

## 14. Q27 — câu báo sau khi trả lời "còn 0 nghĩa vụ cần bổ sung thông tin" mâu thuẫn với "Cần bổ sung thông tin (20)" ngay dưới (14/12) — xếp **7.4**, sửa sau đóng băng

Chủ repo phát hiện ở bước 6 phiên mở rộng (tài khoản Doanh nghiệp A, 21:31). `lib/copy.ts` `daCapNhat`: "Đã đối chiếu lại {n} nghĩa vụ, còn {con} nghĩa vụ cần bổ sung
thông tin." — `con` là số mục còn **thiếu thông tin hồ sơ** (`ho_so_thieu`), còn tiêu đề khối đếm mọi mục "cần bổ sung" (cả `thu_vien_chua_du`, `can_chuyen_mon`).
- **Viết được (7.4):** cùng chữ "cần bổ sung thông tin" chỉ hai tập khác nhau trên một màn; người dùng thấy 0 và 20 cạnh nhau. Cùng gốc với Q26 (giao diện không tách lý do).
- **Chữ đề xuất (chủ repo):** "Đã đối chiếu lại {n} nghĩa vụ, không còn câu hỏi nào cần bạn trả lời." (khi còn 0; khi còn > 0 cần câu riêng, chưa chốt).

## 15. "Hướng dẫn thực hiện" cho từng nghĩa vụ: thiết kế đã đánh giá, hoãn (14/12) — xếp report **6.3** (lộ trình) + **7.4** (hướng phát triển)

**Không phải phát hiện**, không có số đo. Từ phản hồi P2 (`research/phan-hoi-nguoi-dung.md`). Chủ repo chốt 14/12: **không làm trước đóng băng, không chốt nhật ký #35**.
Trợ lý chỉ đánh giá, chưa có dòng code nào. Nhóm làm mockup **ngoài hệ** cho 108 Đ10 k1 "Thông báo thay đổi thông tin đăng ký thuế" (`b488cfb2`) để hỏi kế toán.

- **Phạm vi đã xét:** nhóm Điều 10 Luật 108, nội dung nhóm biên soạn từ TT 90/2026/TT-BTC, NĐ 252/2026/NĐ-CP, mỗi bước có nguồn, kế toán duyệt, **không LLM**, hiện như khối
  tham khảo kèm câu "không phải tư vấn pháp lý".
- **Thiết kế (1) — dữ liệu:** bảng mới `huong_dan_thuc_hien`, một dòng một bước: `entity_id` (chỉ `hanh_vi` đã duyệt), `thu_tu`, `noi_dung_buoc`, `mau_bieu`, `kenh_nop`,
  `thoi_han_nguyen_van`, `ho_so_dinh_kem[]`, `nguon` (bắt buộc ≥ 1 `{so_hieu, dieu_khoan, trich_dan}`), `nguoi_tao_id`, `nguoi_duyet_id`, `trang_thai_duyet`, `ngay_kiem`,
  `xac_nhan_ngoai` (không ghi tên). RLS: khách chỉ đọc dòng `da_duyet`; chuyên viên thêm / sửa ở `cho_duyet`; sang `da_duyet` chỉ qua RPC duyệt, người duyệt ≠ người tạo
  (mẫu `approve_relationship`, migration 008) + trigger chặn ghi thẳng. S9 không đọc bảng này (kết luận, đối chiếu, test đối xứng không đổi). Dấu vân tay đóng băng
  (`dong-bang.mjs` `vanTay`) băm 6 bảng liệt kê cứng → bảng mới không đổi dấu vân tay nhưng cũng **không được đóng băng bảo vệ**; muốn hiện trong demo phải thêm phần thứ 7.
- **Thiết kế (2) — hiển thị:** khối "Tham khảo thủ tục" trong chi tiết nghĩa vụ (chữ ở `lib/copy.ts`) + nút duyệt cho người duyệt (RPC cần `auth.uid()`). Ước lượng code
  ~9–12 giờ người (trợ lý: migration, RLS, RPC, test, hàm đọc ~4–5 giờ; Ngọc: khối hiển thị ~3–4 giờ; nút duyệt ~1–2 giờ; kiểm preview ~1 giờ). Biên soạn nội dung
  ~4–8 giờ, chưa tính chờ duyệt.
- **Thiết kế (3) — đưa nội dung vào có vết:** nhóm soạn trong file trong repo (commit = vết biên soạn) → đưa toàn văn TT 90 / NĐ 252 vào `research/van-ban/` → script kiểm
  từng trích dẫn nằm nguyên văn trong văn bản (cách `grounding.ts`), lệch thì dừng → ghi xác nhận kế toán (ngày, không tên) → script chỉ INSERT ở `cho_duyet` → người duyệt
  bấm duyệt qua RPC. Không sửa DB tay.
- **Lý do hoãn (viết được):**
  - **Ngoài ranh giới đã chốt:** `HE_THONG_DA_CHOT.md` §1 "Hệ thống không làm" mục 2 — không hướng dẫn cách thực hiện nghĩa vụ. Câu "không phải tư vấn pháp lý" không đổi bản chất.
  - **Nhật ký #10:** NĐ 252, TT 90 không nạp trong MVP; nghĩa vụ 108 dẫn chiếu sang đó nhận C5, `thu_vien_chua_du`.
  - **Chưa nạp TT 90 / NĐ 252 nên không kiểm được nguyên văn** từng bước (repo chỉ có toàn văn 108 và 113).
  - **5/6 mục Điều 10 đang `thu_vien_chua_du`** trên hồ sơ tham chiếu bản 2 (chỉ "Đăng ký thuế lần đầu" `c2d950ca` áp dụng, mà theo Q18 doanh nghiệp đã có mã số thuế từ
    2018): hệ vừa báo "thư viện chưa đủ để kết luận" vừa hiện các bước lấy từ chính văn bản chưa nạp.
  - **Phụ thuộc người duyệt ngoài nhóm** (kế toán), thời gian trả lời không kiểm soát được, ngay trước đóng băng.
- **6.3 (lộ trình):** sau khi nạp TT 90 / NĐ 252 vào thư viện qua S1–S8 (các mục C5 hết `thu_vien_chua_du`) và sửa §1 bằng một mục nhật ký thay đổi thiết kế.
- **Không viết:** "hệ thống hướng dẫn thực hiện nghĩa vụ" hay câu nào ngụ ý tính năng hoặc mockup đã có trong hệ.

## 16. Q28 — bộ lọc "Không áp dụng" hiện 1 mục trong khi S9 kết luận 2 (14/12) — xếp **7.4**

Quan sát trên hồ sơ tham chiếu bản 2 (`0c883f8b`) ngày 14/12; trợ lý đối chiếu code và bản chụp (chỉ đọc).
- **Số:** S9 kết luận 9 AD · 20 CBS · **2 KAD** (113 Đ5 k1 "Thông báo…", 113 Đ10 k2 mức 15%), lệch 0/31 so với dự kiến; bảng `diagnostics` có **30** dòng, chỉ 1 dòng KAD
  (`research/dong-bang/ket-qua-doanh-nghiep-a-ban2-gd3.json`, `doi-chieu-doanh-nghiep-a-ban2-gd3.json`).
- **Cơ chế:** `lib/pipeline/filterDomain.ts` không tạo dòng mới cho kết luận "không áp dụng", chỉ đổi dòng cũ còn chờ duyệt sang KAD. Đ5 k1 ra KAD ngay ở lượt đăng ký
  (`3483df1a`, kỳ tính thuế đã trả lời ở phần 1) nên không bao giờ có dòng; mức 15% từng là CBS (thiếu doanh thu) nên có dòng và được đổi. Kết luận và vết của Đ5 k1
  vẫn nằm trong nhật ký lượt (`pipeline_runs.output`).
- **Hệ quả:** màn hình đếm theo dòng, nên cùng một hồ sơ hiện 1 mục "Không áp dụng"; số trên màn phụ thuộc thứ tự trả lời câu hỏi, không chỉ phụ thuộc hồ sơ.
- **Không viết** "hệ thống bỏ sót kết luận": kết luận đúng và có vết; lệch là giữa lớp lưu dòng và lớp hiển thị.

## 17. Q29 — thư viện dùng C6 làm "rổ chung" cho điều kiện không có trường hồ sơ, lệch định nghĩa C6; ví dụ C3 ở tài liệu thiết kế mâu thuẫn với thư viện (15/12) — xếp **4.4, 7.4**

Phát hiện khi soạn sổ tay mã cho lượt gán kappa (`research/kappa/SO_TAY_MA.md`). **Không sửa thư viện** (đang đóng băng, `docs/mis/DONG_BANG.md`).
- **Định nghĩa C6** (`supabase/migrations/007_pham_vi_ma_dieu_kien.sql`, `bo_ma_dieu_kien`): "Thuật ngữ định tính — cần phán đoán chuyên môn".
- **Thư viện gán C6 cho cả** (vết lượt đối chiếu bản 2, `research/dong-bang/ket-qua-doanh-nghiep-a-ban2-gd3.json`; Đ18 k1 theo §11 bảng Q25):
  - ngưỡng định lượng: "Ngưỡng diện tích mỏ từ 70% trở lên" (`cf92c53c`, 113 Đ10 k4 b) — theo định nghĩa là C1;
  - phân loại chủ thể: "Tổ chức cung cấp dịch vụ" (`16c517f2`), "Tổ chức lập chứng từ điện tử" (`ae2dd348`) (108 Đ27) — theo định nghĩa gần C2;
  - điều kiện nhiều vế: chủ thể 113 Đ18 k1 ("theo phương pháp kê khai", AND nhiều vế);
  - dẫn chiếu trong cùng văn bản: "Điều kiện ưu đãi thuế suất quy định tại Điều 13" (`60c51337`), "trừ trường hợp quy định tại các khoản 2, 3 và 4" (`65424a88`) (113 Đ10 k1).
  Điểm chung: hồ sơ không có trường để máy kết luận. Tức C6 trong thư viện mang nghĩa "không hình thức hóa được", không phải "thuật ngữ định tính". Kết luận S9 không đổi
  (cả hai cách đều ra "cần bổ sung", lý do `can_chuyen_mon`), nhưng phân bố mã C0–C7 đếm từ thư viện sẽ thổi phồng C6.
- **Ví dụ C3 ở `docs/mis/HE_THONG_DA_CHOT.md` §9.1** dùng 113 Đ5 k1 (chọn năm tài chính khác → thông báo trước khi thực hiện); thư viện gán điều kiện đó **C2** (`8b3717cd`,
  `ky_tinh_thue_tndn eq nam_tai_chinh_khac`). Sổ tay chốt 15/12 (M4): lựa chọn tạo trạng thái kéo dài = C2, nên thư viện đúng, tài liệu thiết kế sai ví dụ.
- **Viết được (4.4, 7.4):** bộ mã v1 được dùng rộng hơn định nghĩa khi duyệt; lượt gán kappa dùng sổ tay theo định nghĩa. **Không viết:** "thư viện gán sai mã" như một tỉ lệ
  (chưa rà toàn bộ; các ca trên là các ca đã thấy).
