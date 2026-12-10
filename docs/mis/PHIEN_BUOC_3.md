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

## D. Thứ tự thao tác cuối cùng cho phiên 11/12 (gửi HA)

Hai vai, **không đổi vai giữa chừng**: **chủ repo = người tạo** (sửa cạnh X1, thêm cạnh, thêm điều kiện tay); **HA = người duyệt** (phân loại, duyệt, từ chối). CSDL chặn người
tạo / người sửa tự duyệt (008, 012). **HA không sửa cạnh nào** (ca 17 của `buoc3_canh_kiem_thu.sql`: HA sửa cạnh chủ repo tạo thì không ai trong hai người duyệt được nữa).
Cạnh sai → HA từ chối, chủ repo tạo lại. Hai màn: **Kiểm duyệt văn bản** (entity) và **`/canh`** (cạnh, điều kiện tay; liên kết ở đầu trang Kiểm duyệt).

**0. Trước phiên.** Chủ repo đã áp 012 lên MIS, câu kiểm ra `t t t t` (10/12). **Ngay trước thao tác 1a, chủ repo báo trợ lý chụp S9 (chỉ đọc MIS):**

```
node scripts/research/siet-s9.mjs --nhan buoc3-truoc --ra research/s9-buoc3
```

Chụp **trước 1a**, không chỉ trước khi HA duyệt: cạnh bác bỏ còn chờ duyệt đã làm S9 đổi kết luận (view 008 tính cạnh chờ, coi là chưa xác định).
Tùy chọn: chụp `buoc3-giua` sau bước 1, trước bước 2, để tách tác dụng của cạnh chờ và cạnh đã duyệt. Script không chụp đè file đã có.

**1. Chủ repo — trên `/canh`, theo đúng thứ tự:**

| # | Thao tác | Ở đâu trên màn | Vì sao phải trước |
|---|---|---|---|
| 1a | **Sửa cạnh X1** Đ18 k4 → chủ thể Đ18 k1 ("Doanh nghiệp thực hiện chế độ kế toán, hóa đơn, chứng từ và nộp thuế theo kê khai"): thay căn cứ đang có "..." bằng nguyên văn Đ18 k4, giữ nguyên đích, "Lưu sửa" | "Cạnh hệ thống đề xuất", lọc văn bản 113 | Nếu Đ18 k4 được duyệt khi X1 chưa bị sửa, X1 được duyệt kèm và không gỡ được (cổng cứng điều 2) |
| 1b | **Thêm cạnh bác bỏ** nguồn Đ18 k4 → đích "Mức thuế suất 15%" (Đ10 k2); căn cứ: nguyên văn Đ18 k4 | "Thêm cạnh", loại "Ngoại lệ bác bỏ" | Có cạnh (kể cả chờ duyệt) thì S9 thôi ra "áp dụng" 15% (cổng cứng điều 1) |
| 1c | Như 1b, đích "Mức thuế suất 17%" (Đ10 k3) | như trên | như trên |
| 1d | **Thêm điều kiện tay** Luật 108, phần Điều 48, điều khoản "Điều 48, khoản 6", tên "Điều kiện nộp dần: đề nghị của người nộp thuế và bảo lãnh của tổ chức tín dụng", trích dẫn: "Việc nộp dần tiền thuế nợ được thủ trưởng cơ quan quản lý thuế xem xét trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng." | "Thêm điều kiện bằng tay", lọc văn bản 108 | Mục A |
| 1e | **Thêm cạnh điều kiện** nguồn = điều kiện vừa thêm (1d) → đích "Nộp dần tiền thuế nợ" (Đ48 k6); căn cứ: cùng câu trích ở 1d | "Thêm cạnh", loại "Điều kiện của nghĩa vụ" | Nguồn còn chờ vẫn thêm được; HA duyệt cạnh ở bước 3 |
| 1f | *(Chỉ nếu chủ repo và HA quyết dùng 012 cho Đ10 k1 "Đăng ký thuế lần đầu", mục B)*: thêm điều kiện tay từ phần Điều 10 của Luật 108, trích nguyên văn k2, rồi cạnh điều kiện → "Đăng ký thuế lần đầu" | như 1d, 1e | Quyết **trong phiên, trước khi làm**; không làm thì mục này giữ "áp dụng" |

**2. HA — trên màn Kiểm duyệt văn bản:**

| # | Mục (văn bản, điều khoản) | Thao tác |
|---|---|---|
| 2a | 113 Đ10 k2 "Ngưỡng doanh thu không quá 03 tỷ đồng/năm" | Mã **C1**; điều kiện máy đọc `khoang_doanh_thu_ky_truoc` = "≤ 3 tỷ" (`den_3_ty`); Duyệt. **Mục duy nhất làm thước đo phụ của cổng 2 tỷ / 80 tỷ (mức thuế khác nhau) khác 0** |
| 2b | 113 Đ10 k1 "Điều kiện ưu đãi thuế suất quy định tại Điều 13" | Mã **C6**; Duyệt (cổng cứng điều 4) |
| 2c | 113 Đ18 k1 chủ thể "Doanh nghiệp thực hiện chế độ kế toán, hóa đơn, chứng từ và nộp thuế theo kê khai" | Mã **C6**; Duyệt (cổng cứng điều 3) |
| 2d | 113 Đ18 k4 "Không áp dụng ưu đãi thuế cho doanh nghiệp…" | **Chỉ sau khi 1a xong.** Phạm vi "có điều kiện"; Duyệt |
| 2e | 108 Đ48 k6 điều kiện thêm tay (1d) — hiện lại ở tab Điều 48 | Mã **C6**, trường ngoài từ điển: "có tiền thuế nợ; được chấp nhận nộp dần"; Duyệt. (Chủ repo bấm sẽ bị chặn: người thêm không tự duyệt) |
| 2f | *(nếu có 1f)* điều kiện tay Đ10 k1 | Phân loại theo quyết định trong phiên; Duyệt |

Không đụng các mục khác đang chờ (Đ10 k4 a ×2, phần còn lại của Đ18, Đ11 k2 a, Đ13 a2): để chờ là an toàn (S9 coi là thư viện chưa đủ).

**3. HA — trên `/canh`, mục "Cạnh chờ duyệt riêng":**

| # | Cạnh | Quyết định |
|---|---|---|
| 3a | X1 (đã sửa ở 1a) Đ18 k4 → chủ thể Đ18 k1 | **Từ chối**, ghi chú "Đ18 k4 không áp dụng cho chủ thể kê khai; X1 nối nhầm" |
| 3b, 3c | Hai cạnh bác bỏ 1b, 1c | **Duyệt** (cần 2d xong) |
| 3d | Cạnh điều kiện 1e → Đ48 k6 | **Duyệt** (cần 2e xong) |
| 3e | *(nếu có 1f)* | **Duyệt** |

**4. Trợ lý — sau phiên, chỉ đọc:**

```
node scripts/research/siet-s9.mjs --nhan buoc3-sau --ra research/s9-buoc3
node scripts/research/siet-s9.mjs --so-sanh buoc3-truoc buoc3-sau --ra research/s9-buoc3 --chi buoc3   # ba mục theo dõi + cạnh nối vào
node scripts/research/siet-s9.mjs --so-sanh buoc3-truoc buoc3-sau --ra research/s9-buoc3              # cả 30 mục
```

Ngày đánh giá cố định 2026-12-09 (như bảng 9/12): giữa hai lần chụp chỉ thư viện đổi. Bốn hồ sơ trong bộ nhớ: H1 ≤ 3 tỷ, H2 > 50 tỷ, H3 để trống,
**H4 > 3–50 tỷ** (thêm 10/12). Ngoại lệ chỉ được xét khi điều kiện gốc thỏa (S9 bước 6), nên tác dụng của cạnh bác bỏ lên 17% chỉ thấy ở H4.

Kết quả dự kiến (sửa 10/12; bản 9/12 ghi "15%, 17% → cần bổ sung ở mọi hồ sơ" là **sai**, vì đã bỏ qua quy tắc trên):

| Mục | Trước (chụp thử 10/12) | Dự kiến sau | Vì sao |
|---|---|---|---|
| 15% (113 Đ10 k2) | CBS `thu_vien_chua_du` ở cả 4 hồ sơ (ngưỡng ≤ 3 tỷ còn chờ) | H1 **CBS `thu_vien_chua_du`**; H2 **KAD**; H3 **CBS `ho_so_thieu`**; H4 **KAD** | 2a mã hóa ngưỡng. Chỉ H1 thỏa gốc → xét ngoại lệ Đ18 k4. Đ18 k4 (`hanh_vi`) sau khi duyệt không còn điều kiện nào (X1 bị từ chối) → chính nó CBS `thu_vien_chua_du` → ngoại lệ chưa xác định |
| 17% (113 Đ10 k3) | H1 KAD; H2 KAD; H3 CBS `ho_so_thieu`; **H4 AD** | H1, H2, H3 không đổi; H4 **AD → CBS `thu_vien_chua_du`** | H4 là hồ sơ duy nhất thỏa gốc. "Áp dụng 17%" cho doanh nghiệp 3–50 tỷ hiện là ca Q6 |
| Đ48 k6 (108) | AD ở cả 4 hồ sơ | **CBS `can_chuyen_mon`** ở cả 4 | Điều kiện thêm tay C6 (1d, 2e) + cạnh điều kiện (1e, 3d). Chủ thể "Người nộp thuế" C2 rỗng nghĩa, luôn thỏa |
| Thước đo phụ cổng 2 tỷ / 80 tỷ | 0 | **1** (15%: H1 CBS, H2 KAD) | – |
| Đ18 k4 | không có trong lần chụp trước (còn chờ) | mục mới, CBS `thu_vien_chua_du` | `--so-sanh` chỉ liệt kê mục có ở lần chụp trước; số đếm cuối bảng có thêm mục này |

Lý do cụ thể của 15% / 17% phụ thuộc cách HA xử lý Đ18 k4 ở bước 2d. Nếu ra lý do khác bảng trên, trợ lý báo và đọc lại từ phần "cạnh nối vào"
của `--chi buoc3`, **không sửa dự kiến cho khớp**. Sau đó đối chiếu bốn điều cổng cứng, báo chủ repo "đủ bốn điều" hoặc chỉ ra điều nào chưa.
**Chủ repo** bật 108 và 113 ở bước 4, không phải trợ lý.

**Câu kiểm sau khi áp 012 (SQL Editor, chỉ đọc), phải ra `t | t | t | t`:**

```sql
select exists (select 1 from information_schema.columns where table_name = 'entities' and column_name = 'nguoi_tao_id'),
       (select is_nullable = 'YES' from information_schema.columns where table_name = 'entities' and column_name = 'pipeline_run_id'),
       (select count(*) = 3 from pg_trigger where tgname in ('entities_truoc_khi_them', 'entities_mo_lai_chunk', 'entities_bon_mat')),
       not exists (select 1 from public.entities where pipeline_run_id is null);
```
