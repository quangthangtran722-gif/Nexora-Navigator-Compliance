# Khung phân tích trước / sau — hai màn duyệt, cùng 70 đề xuất LLM

> Viết 16/11/2026, **trước** lượt duyệt trên màn mới. Commit chứa file này là mốc thời gian cho các tiêu chí và dự đoán dưới
> đây (đăng ký trước, không chính thức). Không sửa §3–§5 sau khi lượt duyệt bắt đầu; muốn sửa thì thêm dòng ở §8 kèm ngày và lý do.

## 1. Câu hỏi

Can thiệp thiết kế ở màn duyệt (U1a) có làm người duyệt **chậm lại** và **bớt viết lại văn bản** không?

Trả lời bằng mô tả có / không có khác biệt giữa hai lượt duyệt. Không trả lời "vì sao".

## 2. Thiết kế

- **Đầu vào giống hệt:** cả hai lượt duyệt đúng 70 entity mà LLM đề xuất cho 9 điều Luật 108 ngày 20/10/2026 (`extract-v2`).
  Đề xuất gốc chụp bất biến ở `research/sau/de-xuat-goc-108.json`, đối chiếu lại với `pipeline_runs.output` mỗi lần đo.
  Đây là kiểm soát mạnh nhất của thiết kế: khác biệt không đến từ đầu vào.
- **Trước:** màn duyệt cũ, prod, lượt 20/10/2026, một người (bản chụp `research/baseline/raw`, 09/11).
- **Sau:** màn U1a, CSDL MIS, lượt 16–17/11/2026, một người, sổ tay mã v1.
- Can thiệp là **một gói**, không tách được từng phần:

| Màn U1a (sau) | Màn cũ (trước, theo `000_baseline_prod.sql` `approve_entity`) |
|---|---|
| Nghĩa vụ (`hanh_vi`) phải xác nhận phạm vi (chung / có điều kiện) mới duyệt được | Không yêu cầu gì với `hanh_vi` |
| Chủ thể / điều kiện / ngưỡng phải gán mã C0–C7 | Không có mã |
| Chủ thể áp dụng mọi doanh nghiệp: chọn C0 **và** tick xác nhận phạm vi chung riêng (`patchKhiDoiMa` không tự xác nhận) | Chủ thể không có điều kiện: tick "áp dụng mọi doanh nghiệp" — có từ 21/10 (commit `64339d5`), **sau** lượt duyệt 20/10 |
| C1–C3: phải viết điều kiện máy đọc | Điều kiện / ngưỡng: phải có điều kiện máy đọc (đã có ở màn cũ) |
| C4–C7: gắn cờ không hình thức hóa thay cho điều kiện máy đọc; C4/C5 phải ghi văn bản được dẫn chiếu | Không có lối này: điều kiện không viết thành máy đọc được thì chỉ còn từ chối |
| "Duyệt tất cả" bỏ qua entity chưa đủ trường, hiện số bị bỏ qua | "Duyệt tất cả" có; không có trường bắt buộc mới để bỏ qua |

Mọi chặn ở cột trái nằm ở CSDL (`entity_du_dieu_kien_duyet`, migration 007; `approve_entity` trả lỗi, `approve_chunk` bỏ qua);
nút Duyệt trên màn hình bị khóa theo cùng quy tắc (`lib/entity-rules.ts`). Đã kiểm cột phải: lượt duyệt cũ diễn ra 20/10
18:25–18:43 (giờ VN); bước "chủ thể phải chọn phạm vi" (migration 005 + màn hình) vào commit `64339d5` lúc 21/10 10:21 —
sau lượt duyệt; không dòng `approvals` nào của lượt đó mang ghi chú "Chủ thể chung".

- **Cái không đổi giữa hai màn — phải nói rõ:** **không màn nào có ô sửa tên / mô tả entity.** Ở lượt trước, 9 tên entity bị
  đổi (7 ở Điều 8) dù màn duyệt 20/10 không có ô sửa và không lượt trích xuất nào sinh ra các tên đó (đã kiểm 17 lượt
  `pipeline_runs`) — tức là tên được sửa **trực tiếp trong bảng**, ngoài màn duyệt, trước khi bấm Duyệt. Đường đó vẫn mở trên MIS:
  vai chuyên viên có quyền UPDATE cột `ten_entity`, `mo_ta`, `loai_entity` khi entity còn chờ duyệt, và việc sửa không để vết
  (`research/phat-hien/CAN_THIEP_KHONG_VET.md`). Hệ quả cho phép đo: chỉ số "viết lại" (M2, M3) đo **kết quả** — văn bản đã
  duyệt có khác đề xuất gốc không — bất kể sửa bằng đường nào; nó **không** đo tác dụng của một ô sửa trên màn hình, vì màn nào
  cũng không có ô đó.

## 3. Chỉ số

Script: `npm run do:sau` (= `nhip-duyet.mjs` + `so-sanh-de-xuat.mjs` trên MIS + `so-truoc-sau.mjs`), kết quả ở `research/sau/`.
Lượt trước: `npm run do:truoc` (đã chạy, số ở §4). Test tái lập số trước: `tests/doDuyet.test.ts`.

| # | Chỉ số | Cách tính | Kiểm định, tiêu chí cố định trước |
|---|---|---|---|
| M1 | Thời gian duyệt mỗi entity | Khoảng giữa hai dòng `approvals` entity liên tiếp của cùng người; bỏ khoảng = 0 (duyệt cả chunk) và > 10 phút; trung vị, p90 (hạng gần nhất); theo loại entity; lượt sau thêm theo mã C0–C7 | Mann–Whitney U hai phía, lượt trước vs sau; p < 0,05 → "có khác biệt", kèm chiều (trung vị cao / thấp hơn); ngược lại "không có khác biệt" |
| M2 | Tỉ lệ viết lại | Trên entity đã duyệt: y nguyên / sửa nhỏ không đổi nghĩa / viết lại đổi nghĩa. Máy quyết: y nguyên (giống sau chuẩn hóa khoảng trắng, hoa thường, dấu câu cuối), sửa nhỏ (chỉ khác dấu câu), đổi nghĩa (đổi loại entity, hoặc đảo phủ định "không / chưa / cấm / nghiêm cấm"). Còn lại người gán nhãn (`research/sau/nhan-nguoi-<lượt>.json`, ghi ai, ngày) | Fisher chính xác hai phía trên bảng 2×2 (bị sửa / không) và (đổi nghĩa / còn lại); p < 0,05 → "có khác biệt". Không kiểm định khi còn entity chưa có nhãn |
| M3 | 13 entity Điều 8 | Từng entity: lớp ở lượt trước, lớp ở lượt sau, tên sau duyệt | Không kiểm định; bảng mô tả |
| M4 | Thời gian nhóm bị sửa vs không sửa, trong từng lượt | Khoảng của lần quyết định cuối của mỗi entity | Mann–Whitney như M1; chỉ chạy khi mỗi nhóm ≥ 5 khoảng |
| M5 | Đi đường tắt | Tỉ lệ dòng duyệt cùng thời điểm (duyệt cả chunk) / tổng dòng duyệt entity | Không kiểm định |
| M6 | Trường mới được điền | Phân bố C0–C7; số chủ thể xác nhận chung | Chỉ lượt sau |

Tỉ lệ từ chối (trên 70) báo kèm M2 — một entity bị từ chối không còn được tính vào "đã duyệt".

## 4. Số trước can thiệp (đã đo, 16/11)

`research/sau/nhip-duyet-truoc.json`, `research/sau/so-sanh-de-xuat-truoc.{json,md}`:

| Chỉ số | Lượt trước (20/10/2026) |
|---|---|
| M1 | 55 khoảng; trung vị 8,6 giây; p90 50,6 giây (≈ 51 giây như HE_THONG §14.4). Theo loại: hành vi trung vị 7,8 giây (n = 28); chủ thể 15,8 giây (n = 17) |
| M2 | 70 entity: 45 đã duyệt, 25 từ chối. Trong 45 đã duyệt: 36 y nguyên, 7 đổi nghĩa (máy quyết: đảo phủ định), 2 **chưa có nhãn người** (Đ10: rút gọn tên đăng ký thuế; Đ27: bỏ "đáp ứng điều kiện kỹ thuật") |
| M3 | Điều 8 (13 entity): 7 hành vi bị nghiêm cấm thành câu nghĩa vụ / câu "không …" (đổi nghĩa), 6 từ chối, 0 y nguyên |
| M4 | Không sửa: n = 22, trung vị 6,4 giây; bị sửa: n = 8, trung vị 5,5 giây; Mann–Whitney p = 0,41 → **không có khác biệt**. 15 entity đã xử lý không có khoảng đo (duyệt cả chunk / đầu phiên) |
| M5 | 14 / 69 khoảng bằng 0 (duyệt cả chunk) |

Cần làm trước khi so: hai entity chưa có nhãn của lượt trước phải được gán nhãn (sua_nho / doi_nghia) bởi người, ghi vào
`research/sau/nhan-nguoi-truoc.json` — **trước** khi thấy số lượt sau.

## 5. Dự đoán — nhóm điền trước khi duyệt, giữ nguyên dù kết quả khác (HE_THONG §14.4)

| Chỉ số | Dự đoán (điền trước 16/11, trước entity đầu tiên) | Người điền |
|---|---|---|
| M1 trung vị lượt sau | 60 giây | Trần Quang Thắng, 17/11 |
| M2 tỉ lệ đổi nghĩa lượt sau | 0% | Trần Quang Thắng, 17/11 |
| M3 7 hành vi Điều 8 | Giữ nguyên cả 7 tên gốc ở dạng hành vi bị cấm, không có cái nào bị viết thành nghĩa vụ | Trần Quang Thắng, 17/11 |
| M5 tỉ lệ duyệt cả chunk | 0% | Trần Quang Thắng, 17/11 |

Ngày điền thật: 17/11/2026 (không phải "trước 16/11" như tiêu đề cột). Lúc ghi (17/11, 10:51 giờ VN) bảng `approvals` trên MIS
có 0 dòng — dự đoán có trước entity đầu tiên của lượt sau.

Ghi chú của người điền — quyết định cách đọc kết quả:

- **M2 và M3 dự đoán bằng 0 KHÔNG phải vì kỳ vọng người duyệt cẩn thận hơn**, mà vì màn U1a không có ô sửa tên — muốn sửa
  phải đi vòng qua API. Khi phân tích, **không được** diễn giải kết quả 0 thành "can thiệp làm giảm việc viết lại".
- **M5 bằng 0 là cam kết quy trình** (không bấm "Duyệt tất cả"), không phải dự đoán hành vi. Khác 0 nghĩa là quy trình bị
  phá, phải ghi rõ trong báo cáo.

## 6. Điều kiện để số lượt sau dùng được

- **Duyệt từng entity, không bấm "Duyệt tất cả".** Dòng duyệt cả chunk có cùng thời điểm và bị loại khỏi M1, M4.
- Một người duyệt cho 70 entity; nghỉ quá 10 phút thì khoảng đó tự bị loại — không cần bấm giờ tay.
- Nếu có sửa tên / mô tả (bằng bất kỳ đường nào), cứ sửa như khi làm thật; M2 bắt được ở kết quả.
- Chạy `npm run do:sau` khi `con_cho_duyet` = 0.

## 7. Giới hạn — ghi nguyên văn vào báo cáo

1. **Cỡ mẫu nhỏ:** 70 entity, 55 khoảng đo ở lượt trước; Điều 8 chỉ 13 entity. Không đủ để phát hiện khác biệt nhỏ; "không có
   khác biệt" nghĩa là dữ liệu này không cho thấy khác biệt, không phải chứng minh hai lượt như nhau.
2. **Một người duyệt mỗi lượt;** nếu cùng một người duyệt cả hai lượt thì có hiệu ứng học (đã thấy 70 entity này) và người
   duyệt **biết giả thuyết** (đã đọc phát hiện Điều 8) — cả hai đẩy theo hướng "chậm hơn, ít viết lại hơn".
3. **Không ngẫu nhiên hóa, không làm mù:** thứ tự duyệt, thời điểm, áp lực thời gian (lượt trước: chuẩn bị demo; lượt sau:
   trước hạn nộp) khác nhau và không kiểm soát.
4. **Can thiệp là một gói** (§2): có khác biệt cũng không quy được cho phần nào của màn hình.
5. **Khoảng giữa hai lần bấm ≠ thời gian đọc một entity:** gồm cả chuyển sang entity tiếp, sửa trước khi duyệt; entity đầu
   phiên và entity duyệt cả chunk không có số.
6. **Đường sửa ngoài màn hình vẫn mở và không để vết** (§2): M2 bắt kết quả nhưng không biết sửa lúc nào, bởi ai, mất bao lâu.
7. **Nhãn "đổi nghĩa" ngoài quy tắc máy do người trong nhóm gán** — không có người gán thứ hai, không có kappa.
8. **Sổ tay mã v1** (PHAM_VI_VA_PHUONG_PHAP.md §2.1): M6 là phân bố của một người dùng v1.

Không viết "màn mới làm người duyệt cẩn thận hơn" hay "can thiệp giảm việc viết lại" dù kết quả có khác biệt. Viết: "lượt duyệt
trên màn mới có trung vị … so với …; khác biệt có / không có ý nghĩa thống kê theo tiêu chí đặt trước; thiết kế không cho phép
quy nguyên nhân".

## 8. Nhật ký sửa khung sau khi bắt đầu duyệt

- **17/11, trước entity đầu tiên — người duyệt được báo về dòng "căn cứ" của cạnh.** Khi mở màn duyệt, người duyệt hỏi dòng
  in nghiêng trong ngoặc kép ở phần "Liên kết" là trích nguyên văn hay câu ghép máy. Trợ lý trả lời bằng số kiểm trên DB:
  21/44 cạnh có câu "căn cứ" không có trong văn bản, gồm cả 5 cạnh điều kiện ở Điều 48 đảo nghĩa
  (`research/phat-hien/CAN_THIEP_KHONG_VET.md` §4). Không đổi chỉ số, tiêu chí hay màn hình. Hệ quả: người duyệt đọc cạnh
  khác với cách màn hình mời đọc; thời gian (M1) của các entity có cạnh có thể dài hơn vì phải đối chiếu tay. Ghi vào giới hạn.
- **17/11, giữa lượt (sau 6 entity Điều 10) — quy tắc từ chối và mã nhóm.** Người duyệt chốt từ chối 33 entity theo nhóm:
  17 chủ thể là cơ quan nhà nước / công chức, 2 điều khoản giao quyền, 9 nghĩa vụ do nhà nước mang, 5 entity điều kiện Điều
  48; thêm Đ52 k1 "Luật này" và Đ52 k4 "áp dụng toàn bộ các hình thức giao dịch điện tử"; Đ2 k4 duyệt với C6. Lý do từ chối
  mở đầu bằng mã `[NN-CT]` `[NN-NV]` `[GQ]` `[DV]` `[TX]`. Đây là quyết định của người duyệt, không đổi chỉ số hay kiểm
  định ở §3. Nhưng nó làm tỉ lệ từ chối và mẫu số của M2 (entity đã duyệt) phụ thuộc vào một quy tắc chốt giữa lượt, và
  quy tắc này không có ở lượt trước. Báo cáo phải nêu điều đó khi so tỉ lệ từ chối.
- **17/11 — thêm hai phép đếm mô tả, không kiểm định:** điều kiện rỗng nghĩa (`PHAM_VI_VA_PHUONG_PHAP.md` §2.6) và từ chối
  theo mã nhóm, cả hai chỉ ở lượt sau (`scripts/research/phan-loai-sau.mjs`, trong `do:sau`). Khung đối xứng Điều 8:
  `research/bao-cao/DOI_XUNG_DIEU_8.md`.
- **17/11, sau lượt duyệt — thêm bảng so từ chối từng entity giữa hai lượt** (mô tả, không kiểm định) vào
  `so-truoc-sau.mjs`, chỉ chạy khi lượt sau duyệt xong. Kết quả ở §9.
- **18/11, sau khi có số — thêm ba phép tính, đều không phải tiêu chí đặt trước:** (1) Cohen's kappa kèm khoảng tin cậy cho
  bảng chéo, đưa lên đầu kết quả (§9.1); (2) độ nhạy bỏ nhóm `NN-CT`; (3) M1 tách theo thao tác trước khi bấm (§9.3). Không
  thêm kiểm định nào. Kết luận M1 đặt trước giữ nguyên.

## 9. Kết quả (lượt sau duyệt xong 17/11/2026, `npm run do:sau`, `research/sau/TRUOC_SAU.md`)

Lượt sau: 70/70 entity đã xử lý (34 duyệt, 36 từ chối, 0 chờ), 70 dòng duyệt entity, 66 khoảng đo (bỏ 0 khoảng cùng thời
điểm, 3 khoảng > 10 phút).

### 9.1 Kết quả trung tâm — hai lượt duyệt cùng 70 đề xuất không ra cùng một thư viện

Cùng đề xuất máy, cùng văn bản, cùng 70 entity. Hai lượt duyệt của người:

| | Sau: duyệt | Sau: từ chối | Cộng |
|---|---|---|---|
| **Trước: duyệt** | 29 | 16 | 45 |
| **Trước: từ chối** | 5 | 20 | 25 |
| **Cộng** | 34 | 36 | 70 |

- **21/70 entity (30,0%) bị đảo quyết định** giữa hai lượt: 16 trước duyệt → sau từ chối, 5 trước từ chối → sau duyệt.
- **Cohen's kappa = 0,40** (0,405; sai số chuẩn 0,10; **khoảng tin cậy 95% 0,20–0,61**, sai số chuẩn tiệm cận Fleiss, Cohen &
  Everitt 1969; kiểm lại bằng bootstrap 20.000 lần: 0,20–0,60). Khớp quan sát 0,70, khớp do ngẫu nhiên 0,50. Cận dưới 0,20 là
  khớp kém; cận trên 0,61 vẫn chưa tới mức khớp cao. Tính trong `scripts/research/so-truoc-sau.mjs`, hàm `cohenKappa`
  (`do-duyet-lib.mjs`, có test).
- Tính theo thư viện: **16/45 (35,6%) entity của thư viện lượt trước bị lượt sau loại**; 5/34 (14,7%) entity của thư viện lượt
  sau là thứ lượt trước đã loại.

**Diễn giải.** Khâu người duyệt là cơ chế được thiết kế để bảo đảm AI không tự quyết. Trên cùng đề xuất, chính khâu đó không
tái lập được kết quả của nó: đổi lượt duyệt thì khoảng một phần ba thư viện lượt trước bị loại. Đây là điểm yếu của **khâu
người**, không phải của LLM, vì đầu vào máy giống hệt ở hai lượt.

**Độ nhạy (thêm sau khi thấy số, không phải tiêu chí đặt trước).** 12/21 ca đảo dồn vào một nhóm: chủ thể là cơ quan nhà nước
hoặc công chức (`NN-CT`), nhóm mà lượt sau có câu từ chối viết sẵn. Bỏ cả 16 entity lượt sau từ chối theo nhóm này → n = 54,
**kappa = 0,65** (95% 0,44–0,86). Tức phần lớn bất ổn không rải đều mà tập trung ở chỗ hai lượt dùng quy tắc khác nhau. Điều
này không làm nhẹ kết quả. Nó cho thấy thư viện phụ thuộc vào một quy tắc do người duyệt tự đặt, và quy tắc đó không nằm trong
hệ thống: lượt trước không có quy tắc viết nào, lượt sau gõ tay theo quy ước (`CAN_THIEP_KHONG_VET.md` §6).

**Nhóm "cơ học" chính là nhóm lệch nhiều nhất (chủ repo chốt đưa vào báo cáo, 21/11).** 12/21 lần đảo nằm ở chủ thể là cơ quan
nhà nước (`NN-CT`), và lượt trước đã **duyệt** chính các chủ thể đó. Ở lượt sau, việc từ chối chúng trở thành nhận dạng theo mẫu
(luồng cơ học, `PHAN_LUONG.md`) — nhưng chỉ **sau khi** có quy tắc #18 do người có chuyên môn viết. Kết luận: phần không cần
chuyên môn tồn tại vì người có chuyên môn đã viết quy tắc trước. Điều này củng cố, không làm yếu, phát hiện về giới hạn năng
lực của khâu người duyệt.

**Giới hạn — ghi nguyên văn.** Hai lượt không cùng điều kiện: người duyệt có thể khác; màn hình khác (màn cũ và U1a); lượt sau
có quy tắc từ chối theo mã nhóm, chốt giữa lượt (§8), lượt trước không có; người duyệt lượt sau biết giả thuyết (§7). Kappa ở
đây đo độ tái lập của **cả quy trình duyệt** (người + màn hình + quy tắc), không phải độ tin cậy giữa hai người duyệt độc lập
trong cùng điều kiện. **Đây là chỉ báo, không phải thí nghiệm có đối chứng.** Không quy 21 ca đảo cho riêng yếu tố nào.

Chi tiết từng entity ở §9.4.

### 9.2 Đối chiếu dự đoán §5 — giữ nguyên dự đoán, ghi đúng sai

| Chỉ số | Dự đoán | Thực tế | Đúng / sai |
|---|---|---|---|
| M1 trung vị lượt sau | 60 giây | **19,8 giây** (p90 117,9 giây) | **SAI** — thấp hơn dự đoán 40 giây, khoảng 1/3 mức dự đoán |
| M2 tỉ lệ đổi nghĩa lượt sau | 0% | 0/34 (0%) | Đúng |
| M3 7 hành vi Điều 8 | Giữ nguyên cả 7 | 7/7 duyệt y nguyên | Đúng |
| M5 tỉ lệ duyệt cả chunk | 0% | 0/70 (0%) | Đúng — cam kết quy trình được giữ |

M2 và M3 đúng **không** được đọc thành "can thiệp làm giảm việc viết lại" (ghi chú của người điền, §5): màn nào cũng không có
ô sửa tên, và người duyệt lượt sau biết giả thuyết.

### 9.3 Chỉ số

| # | Lượt trước | Lượt sau | Kiểm định đặt trước |
|---|---|---|---|
| M1 | n = 55; trung vị 8,6 giây; p90 50,6 giây | n = 66; trung vị 19,8 giây; p90 117,9 giây | Mann–Whitney U = 1032, p < 0,001 → **có khác biệt**, trung vị lượt sau cao hơn |
| M1 theo loại | hành vi 7,8 giây (n = 28); chủ thể 15,8 giây (n = 17) | hành vi 21,3 giây (n = 29); chủ thể 19,8 giây (n = 26) | — |
| M2 bị sửa (mọi mức) | 9/45 (20,0%) | 0/34 (0%) | Fisher p = 0,009 → **có khác biệt** |
| M2 đổi nghĩa | 8/45 (17,8%) | 0/34 (0%) | Fisher p = 0,009 → **có khác biệt** |
| Từ chối (trên 70) | 25/70 (35,7%) | 36/70 (51,4%) | Không kiểm định (không có trong §3) |
| M3 Điều 8 | 7 đổi nghĩa, 6 từ chối, 0 y nguyên | 0 đổi nghĩa, 4 từ chối, 9 y nguyên | Mô tả |
| M4 trong lượt | Không sửa n = 22, 6,4 giây; bị sửa n = 8, 5,5 giây; p = 0,41 → **không có khác biệt** | Bị sửa n = 0 → **không kiểm định được** | Chỉ chạy khi mỗi nhóm ≥ 5 |
| M5 | 14/70 (20,0%) | 0/70 (0%) | Mô tả |
| M6 | — | Chủ thể đã duyệt: C0 1, C2 5, C6 4; 1 chủ thể xác nhận chung. Nghĩa vụ: phạm vi chung 10, có điều kiện 8 | Mô tả |

**M1 tách theo thao tác trước khi bấm** (thêm 18/11, sau khi có số; mô tả, không kiểm định; tiêu chí đặt trước chỉ có M1
gộp). Thao tác suy từ cột entity đã duyệt: có mã C0–C7 → gán mã (chủ thể); chỉ có phạm vi → chọn phạm vi (nghĩa vụ); còn lại
không trường bắt buộc (đối tượng, thời hạn). Màn cũ không có trường nào.

| Thao tác | Lượt trước | Lượt sau |
|---|---|---|
| Từ chối | n = 23; trung vị 9,4 giây; p90 66,9 giây | n = 34; trung vị 19,4 giây; p90 50,0 giây |
| Duyệt, gộp | n = 32; trung vị 6,6 giây; p90 37,1 giây | n = 32; trung vị 20,4 giây; **p90 262,6 giây** |
| — gán mã điều kiện (chủ thể) | — | n = 9; trung vị 42,0 giây; p90 528,1 giây |
| — chỉ chọn phạm vi (nghĩa vụ) | — | n = 17; trung vị 20,4 giây; p90 310,6 giây |
| — không trường bắt buộc | — | n = 6; trung vị 17,5 giây; p90 92,8 giây |

- Kết luận M1 giữ nguyên: dự đoán 60 giây **sai** (thực tế 19,8 giây). **Đuôi tăng mạnh hơn trung vị: p90 50,6 → 117,9 giây**
  (gấp 2,3 lần).
- **Số ngược với lý do tách:** trung vị từ chối lượt sau (19,4 giây) **gần bằng** trung vị duyệt (20,4 giây). Từ chối không
  nhanh hơn duyệt ở trung vị, và tự nó chậm gấp đôi so với từ chối lượt trước (9,4 → 19,4). Trung vị chậm lên ở **mọi** loại
  thao tác, kể cả loại không có trường bắt buộc nào. Tách theo thao tác không chỉ ra được một chỗ duy nhất làm chậm trung vị.
- Chỗ khác thật là **đuôi**: p90 của từ chối giảm (66,9 → 50,0), p90 của duyệt tăng (37,1 → 262,6). Đuôi dài nằm ở duyệt có
  trường bắt buộc: gán mã p90 528,1 giây, chọn phạm vi p90 310,6 giây.
- Giới hạn: n nhỏ (gán mã n = 9, nên p90 theo hạng gần nhất gần như là giá trị lớn nhất). Khoảng gồm cả thời gian hỏi trợ lý
  giữa lượt (§9.5), nên đuôi dài không đọc được là thời gian thao tác trên màn hình.

### 9.4 Từ chối từng entity giữa hai lượt — chi tiết của §9.1

- 16 entity trước duyệt → sau từ chối: 12 chủ thể là cơ quan nhà nước / công chức (`NN-CT`), Đ11 k3 và Đ52 k1 "Luật này"
  (`TX`), 2 nghĩa vụ Đ27 (`GQ`: k5 đúng kế hoạch, k2a nhầm).
- 5 entity trước từ chối → sau duyệt: Đ3 "Người nộp thuế trong quản lý thuế", Đ8 "người nộp thuế", Đ8 "Chiếm đoạt hoặc sử
  dụng trái phép tiền thuế", Đ48 "Nộp dần tiền thuế nợ", Đ52 "trước ngày 01 tháng 01 năm 2027".
- Từ chối có ghi chú: trước 0/23 dòng từ chối (thêm 2 entity mà nhật ký ghi `da_duyet` nhưng trạng thái là
  `tu_choi`, `CAN_THIEP_KHONG_VET.md` §0); sau 34/36.
- Tỉ lệ từ chối lượt sau phụ thuộc quy tắc từ chối chốt giữa lượt (§8), quy tắc mà lượt trước không có. Không so hai tỉ lệ từ
  chối như so cùng một phép đo.

### 9.5 Giới hạn riêng của số lượt sau (thêm vào §7)

- **M1 lượt sau gồm cả thời gian hỏi trợ lý giữa lượt** (cách gán mã, điều kiện máy đọc, đọc ngược DB) khi khoảng nghỉ dưới
  10 phút. 3 khoảng trên 10 phút đã bị bỏ. M1 vì vậy không phải thời gian đọc một entity.
- Quy tắc từ chối và mã nhóm chốt giữa lượt (§8); người duyệt đã được báo về 21/44 cạnh không nguyên văn trước entity đầu tiên.
- 5 lần từ chối có sai sót (4 sai / thiếu mã, 1 nhầm entity), không hoàn tác được (`CAN_THIEP_KHONG_VET.md` §6).

Câu được phép viết (kết quả trung tâm, đặt đầu phần kết quả): "Trên cùng 70 đề xuất của LLM, hai lượt duyệt của người đảo
quyết định ở 21 entity (30%); Cohen's kappa = 0,40 (khoảng tin cậy 95% 0,20–0,61). 16/45 entity lượt trước đưa vào thư viện bị
lượt sau loại. Hai lượt khác nhau về màn hình, quy tắc từ chối và có thể về người duyệt, nên đây là chỉ báo về độ tái lập của khâu
người duyệt, không phải thí nghiệm có đối chứng."

Câu được phép viết (M1, M2): "Lượt duyệt trên màn mới có trung vị 19,8 giây mỗi entity so với 8,6 giây ở lượt trước; khác biệt có ý
nghĩa thống kê theo tiêu chí đặt trước (p < 0,001). Lượt sau không viết lại tên entity nào (0/34) so với 9/45 ở lượt trước (p =
0,009). Thiết kế không cho phép quy nguyên nhân; dự đoán M1 (60 giây) sai. p90 tăng từ 50,6 lên 117,9 giây."

## 10. Khung đo cho các lượt duyệt TNDN, LDN — quy ước tự giữ và hệ ép (chốt 21/11, trước lượt duyệt TNDN)

Ba lần đo cùng một luận điểm: cái người tự giữ bằng quy ước thì trôi; cái hệ ép thì không. Lần 1, 2 đã có (cạnh không nguyên
văn 21/44; mã nhóm gõ tay sai / thiếu 4/35). Mục này cố định cách đo trước khi có số.

| # | Đo | Lượt 108 (quy ước) | Lượt TNDN, LDN (hệ ép) | Ghi chú phải nêu |
|---|---|---|---|---|
| E1 | Nhóm từ chối: thiếu hoặc sai định dạng | 2/35 không ghi; 0/36 có tiền tố đúng | Đếm từ DB | **Bằng 0 theo cấu tạo** (DB bắt buộc chọn 1 trong 5): không phải bằng chứng, chỉ xác nhận ràng buộc chạy |
| E2 | ~~Nhóm từ chối: chọn nhầm nhóm, chuyên gia đọc lại mỗi luật~~ **Thay 23/11 (nhật ký #24): một phiên duy nhất — kế toán của doanh nghiệp test soát 20 mục. Từ 2/12 (nhật ký #31): CÓ ĐIỀU KIỆN, chưa có doanh nghiệp** | 2/35 sai nhóm | **Nếu có phiên:** một phiên, 20 mục, người soát là kế toán của một doanh nghiệp. **Nếu không: E2 không đo được, ghi đúng như vậy** | **Lý do thay:** nhóm không có chuyên gia pháp lý; Huyền Anh cũng không có đào tạo pháp lý; chỉ nạp lát TNDN, không còn "mỗi luật". **Hệ quả phải nêu:** người soát là kế toán, không phải luật sư — số này đo độ khớp với người làm thuế thực tế ở một doanh nghiệp, không đo tính đúng pháp lý; n = 20, một người |
| E3 | ~~Thao tác sai luồng bị DB chặn~~ **Không đo được trong phạm vi hiện tại (chốt 2/12, nhật ký #25)** | — (chưa có luồng) | **Không có số liệu quan sát** | Chỉ có 2 người duyệt và cả hai ở vai chuyên môn, nên không ai bị giới hạn ở luồng A. Số 0 trong `thao_tac_bi_chan` **không phải bằng chứng** người duyệt giữ đúng luồng. "Vai chuyên môn" là quyền trong hệ, không phải bằng cấp pháp lý. Phân luồng được mô tả là **ràng buộc đã cài và test được** (010: 18 ca về luồng, số 20–37, trong tổng 37 ca của file) |
| E4 | Phân luồng: nhầm sang A, van chuyển A → B | Trong mẫu: `PHAN_LUONG.md` §5 | Ngoài mẫu: `phan-luong-v1` đóng băng trước X1 TNDN | Đáp án là quyết định của người, không phải "đúng luật" |
| E5 | Tỉ lệ quyết định không đòi hỏi phán đoán pháp lý | — | Mục quyết ở A không bị van chuyển, trên tổng số | Chỉ có sau khi duyệt; trước đó tỉ lệ luồng A chỉ là dự báo |
| E6 | C6 vì cần trường ngoài từ điển | — | `do:sau`, theo văn bản (nhật ký #19) | Độ phủ của mô hình dữ liệu cố định |

### 10.1 Phiên kế toán — 20 mục (CÓ ĐIỀU KIỆN; đặc tả chốt 2/12)

**Phiên này có thể không diễn ra.** Ngày 2/12 nhóm chưa liên hệ được doanh nghiệp nào. Báo cáo phải đứng được khi không có phiên; dùng một trong hai câu:

- **Không có phiên:** "Kết luận của hệ chưa được người làm thuế ngoài nhóm kiểm. Nhóm đã đặc tả phiên kiểm (20 mục, hỏi mù trước) nhưng chưa thực hiện. Không có số liệu về độ khớp với thực tế." Đưa vào **giới hạn** và **hướng tiếp theo**.
- **Có phiên:** số đếm thô theo từng trạng thái và theo mã bất đồng, kèm n và một người soát.

Không kết quả nào ở §9, §10.2, §10.3, §11, §12, §13 phụ thuộc phiên này.

Đặc tả, nếu có phiên:


- **Mục là gì:** 20 kết luận S9 trên **hồ sơ demo** (hoặc hồ sơ doanh nghiệp thật, nếu có), chia sẵn theo ba trạng thái (áp dụng / không áp dụng / cần bổ sung).
  Danh sách chốt và commit **trước** buổi gặp; không thay mục sau khi gặp.
- **Đặc tả đầy đủ:** `docs/mis/PHIEN_KE_TOAN.md` (20 mục, quy tắc chọn, hỏi mù trước, phiếu ghi, mã phân loại). Ba trạng thái **không chia đều được**: "không áp dụng" chỉ có 1–2 mục.
- **Hồ sơ gửi doanh nghiệp: hai câu, một câu có tác dụng** (doanh thu: đổi 2 mức thuế, 0 nghĩa vụ; mô phỏng), một câu để tránh bỏ trống (loại hình kinh doanh).
- **Bắt buộc có mục "cần bổ sung".** Nếu kế toán nói "cái này rõ ràng áp dụng", ghi nhận là **bất đồng**, rồi phân theo `ly_do`
  **đã lưu trước buổi gặp**:

| `ly_do` hệ đã ghi | Kế toán kết luận được ngay → nghĩa là |
|---|---|
| `thu_vien_chua_du` | Bằng chứng **thư viện thiếu** (văn bản dưới luật chưa nạp, phạm vi chưa xác nhận), không phải suy luận sai |
| `ho_so_thieu` | Hồ sơ chưa khai: hỏi kế toán giá trị trường đó, chạy lại S9 rồi so |
| `can_chuyen_mon` | Kế toán phán đoán được chỗ hệ chủ ý không phán đoán: giới hạn thiết kế |

- **Không quy mọi bất đồng cho thư viện.** Mục "áp dụng" / "không áp dụng" mà kế toán nói ngược thì kiểm nguyên văn; hệ có thể
  sai (điều kiện gán sai, thiếu cạnh ngoại lệ, lỗi S9). Báo đủ số bất đồng ở cả ba trạng thái.

### 10.2 Hạn chế của lượt TNDN 2–3/12

**(a) Lượt nạp không truy được về người nào.** 10 lượt trích xuất ngày 2/12 có `pipeline_runs.nguoi_chay_id` trống. Với một nghiên cứu mà phát hiện trung tâm là về
nhật ký kiểm toán, đây là lỗ hổng cùng loại, do chính nhóm tạo ra.

- **Nguyên nhân: script đăng nhập bằng khóa service thay vì phiên của một chuyên viên.** Không phải do máy thiếu IPv6: dùng `psql` cũng để trống. Đặc tả X1
  (`PLAN.md` §1.5) đã ghi "chạy bằng phiên chuyên viên"; trợ lý làm khác đặc tả.
- **Không riêng ngày 2/12.** 17 lượt Luật 108 nạp lại từ prod (ngày chạy gốc 20/10) cũng trống, vì tài khoản prod không có trên MIS. Tổng **27/27** lượt trích xuất trên
  MIS không có người chạy.
- **Hệ quả:** từ CSDL chỉ biết lượt nào, lúc nào, model nào, prompt nào; không biết ai chạy. Bước duyệt thì vẫn truy được (`approvals` ghi `auth.uid()`).
- **Không sửa lùi:** dòng đã hoàn tất bị khóa, và điền tên người vào sau là tạo ra một vết không có thật.
- **Sửa tiến (sau phiên 3/12, trước khi nạp bất kỳ văn bản nào tiếp):** script đăng nhập bằng phiên chuyên viên qua HTTPS.

**(b) Một người duyệt đã đọc "loại trừ phần thu nhập" thành "loại trừ doanh nghiệp".** Ngày 2/12, khi tóm tắt TNDN Đ18 k3 để soạn câu hỏi gửi doanh nghiệp, một trong hai người
duyệt viết rằng các nhóm thu nhập đó "làm doanh nghiệp mất quyền hưởng thuế suất 15%/17%". Nguyên văn: thuế suất này "không áp dụng đối với: a) **Thu nhập từ**…", tức chỉ
loại phần thu nhập. Bản tóm tắt cũng thiếu "thu nhập từ hoạt động sản xuất, kinh doanh ở ngoài Việt Nam" và ba mệnh đề "trừ…". Lỗi được bắt khi đối chiếu nguyên văn, trước khi
vào bộ câu hỏi.

- **Được phép viết:** một quan sát có ghi lại, cùng chiều với luận điểm về năng lực của khâu người duyệt.
- **Không được viết:** "người duyệt không phân biệt được" như một tính chất chung. Đây là một người, một khoản, lúc viết tóm tắt chứ không phải lúc bấm duyệt; người duyệt thứ hai
  không được quan sát. Cũng không dùng nó để giải thích κ = 0,40 (§9.1: không quy 21 ca đảo cho riêng yếu tố nào).
- **Biện pháp từ 2/12:** mọi diễn giải luật phải đối chiếu nguyên văn trước khi vào `BO_CAU_HOI.md` hoặc báo cáo; nhãn câu hỏi chép nguyên văn, có test so với file luật.

**(c) Một số quyết định duyệt ngày 3/12 theo hướng dẫn của trợ lý** (`docs/mis/HUONG_DAN_DUYET_3_12.md`). Báo riêng các mục đó khi tính tỉ lệ từ chối, E4, E5: chúng không đo
phán đoán độc lập của người duyệt. Danh sách khóa trước phiên: `research/lat-tndn/huong-dan-3-12.json` (**7** theo hướng dẫn, **25** tự quyết, 25 giữ lại); đếm bằng
`scripts/research/dem-phien-3-12.mjs`. Hai con số này **mô tả** phiên, không đo năng lực: hai nhóm khác nhau về loại mục, và nhóm tự quyết không có đáp án đúng để so.

- **Xếp lại 7/12, sau phiên đầu:** chủ repo tự khai đã nhận **phân tích cụ thể** từ một trợ lý cho 4 mục Điều 11 khoản 2 (hai chủ thể, hai đối tượng). 4 mục ra khỏi nhóm tự quyết, thành nhóm
  thứ ba "phân tích khai sau" (`research/lat-tndn/huong-dan-3-12-bo-sung.json`). Số đếm: **7 theo hướng dẫn + 4 khai sau = 11 không độc lập; 21 tự quyết**. Danh sách khóa 2/12 không sửa.
- **Khác 7 mục theo hướng dẫn:** nội dung phân tích chưa lưu và không có trong nhật ký phiên Claude Code ngày 3/12 (phiên đó từ chối chỉ từng mục), nên không kiểm được người bấm có làm theo nó không.
  Chỉ báo số đếm.
- **Còn trong nhóm tự quyết, có ghi chú:** Điều 3 khoản 2 a, b, c (chủ repo khai: chỉ được chỉ chỗ đọc, không nhận đáp án); chủ thể "Doanh nghiệp" Điều 16 khoản 2 (tin của trợ lý 3/12 có nêu tên mục,
  không có đáp án).
- **Ai bấm:** 7 mục theo hướng dẫn do người duyệt thứ hai bấm (3/12, 09:52–09:55); Điều 3 khoản 2 do chủ repo bấm (3/12, 12:04–12:07). Hệ chỉ lưu người bấm; mục bàn chung không tách được.

**(f) Lượt TNDN không có số thời gian mỗi quyết định so được với lượt 17/11. Không báo M1 cho lượt này.**

Phiên bị cắt làm hai (3/12 và từ 7/12, cách 4 ngày) **không phải lý do chính**. Lượt này vốn đã không so được, và không có phép so nào được đặt trước cho nó (M1 ở §3 chỉ định nghĩa cho cùng 70 entity
Luật 108, lượt trước và lượt sau; E1–E6 ở §10 không có thời gian):

- **Khác đầu vào:** văn bản khác (TNDN, không phải Luật 108), tập mục khác, tỉ lệ loại mục khác.
- **11/32 mục không độc lập** (mục c): thời gian của chúng gồm việc đọc hướng dẫn hoặc phân tích, hoặc không gồm, tùy lúc hỏi.
- **Hai người bấm**, mỗi người một phần khác nhau; lượt 17/11 một người.
- **Cắt hai phiên:** quy tắc M1 bỏ khoảng trên 10 phút, nên khoảng 4 ngày tự bị loại, không làm sai số. Nhưng mỗi phiên mất khoảng đầu tiên, và phiên sau có thời gian làm quen lại không tách được.
- **n rất nhỏ:** sau phiên 3/12 chỉ có 6 khoảng (người duyệt thứ hai, đều là mục theo hướng dẫn) và 2 khoảng (chủ repo).

**Được phép viết:** "Lượt TNDN không đo thời gian duyệt so với lượt trước." **Không được viết:** bất kỳ trung vị, p90 hay "nhanh hơn / chậm hơn" nào của lượt TNDN đặt cạnh 19,8 giây.

**(d) Nới một quy định hẹp thành câu rộng: thấy ở người và ở công cụ của nhóm, không thấy ở pipeline LLM.**

- Người: tóm tắt Đ18 k3 (mục b).
- Bảng cụm từ của bộ lọc lát: cụm "chuyển nhượng dự án đầu tư" khớp Đ7 k4, trong khi khoản này chỉ nói dự án **thăm dò, khai thác, chế biến khoáng sản**. Bảng câu hỏi vì vậy từng ghi Đ7 k4 là căn cứ
  của câu "có chuyển nhượng vốn, dự án đầu tư không". Câu hỏi này đã gỡ.
- **Không dùng làm bằng chứng:** nhãn "Cần cho: Điều 1", "Điều 7, khoản 4", "Điều 9, khoản 2" trên ảnh chụp form ngày 2/12. Đó là dữ liệu giả trợ lý gõ vào trang tạm để xem giao diện (báo cáo
  có ghi "dữ liệu giả", trên ảnh thì không). Trên hệ thống thật, nhãn lấy từ `dieu_khoan` của điều kiện đã duyệt. Đã kiểm 5 nhãn thật (Luật 108 Đ8 k1, Đ10 k2, Đ11 k1, Đ11 k2, Đ48 k1): trích dẫn có trong nguyên văn.

**(e) Danh sách lỗi đã khóa, không vá** (mục đã duyệt không sửa được; ghi để người đọc biết thư viện có sẵn lỗi nào):

| Mục | Nguyên văn | Điều kiện đã khóa | Ảnh hưởng |
|---|---|---|---|
| Luật 108 Đ11 k1 | "cá nhân, hộ gia đình, hộ kinh doanh, cá nhân kinh doanh" | gồm cả `doanh_nghiep` | Không nối nghĩa vụ nào → không đổi kết luận |
| Luật 108 Đ10 k2, Đ11 k2 | có hợp tác xã, tổ hợp tác, đơn vị phụ thuộc, tổ chức khác | chỉ 3 lựa chọn, thiếu các loại này | Hồ sơ demo không thuộc nhóm thiếu |
| Luật 108, cả 5 điều kiện `loai_hinh_kinh_doanh` | — | nhận **mọi** lựa chọn | Không phân biệt hồ sơ nào; để trống thì 10 nghĩa vụ ra "cần bổ sung" |
| TNDN Đ10 k1, mức 20% (khóa 7/12) | "là 20%, **trừ trường hợp quy định tại các khoản 2, 3 và 4** Điều này và đối tượng được ưu đãi … Điều 13" | Điều kiện "trừ trường hợp … khoản 2, 3 và 4" gán **C6**, cạnh `dieu_kien` vào mức 20% đã duyệt | **Mọi hồ sơ mãi nhận "cần bổ sung (cần chuyên môn)" cho mức 20%.** Cạnh thay thế Đ10 k2, k3 → k1 thêm sau cũng không đổi được: S9 chỉ xét ngoại lệ khi điều kiện gốc thỏa, mà C6 không bao giờ thỏa. Không có hàm hoàn tác. Với hồ sơ demo không mất gì: giữ điều kiện "ưu đãi Điều 13" ở C6 (cổng cứng điều 4) cũng cho đúng kết quả này |

**(g) Lượt 7/12: kế toán duyệt, điều kiện khác hẳn lượt Luật 108. Không so hai tỉ lệ từ chối.**

| | Luật 108, 17/11 | Lát TNDN, 22 mục còn lại, 7/12 |
|---|---|---|
| Người quyết | Chủ repo (không có đào tạo pháp lý) | Một kế toán ngoài nhóm (chủ repo mô tả: có nghiệp vụ luật) tự bấm, **chủ repo ngồi cạnh hướng dẫn**; **ghi dưới tài khoản chủ repo** (DANH_SACH H7, Q16). Không độc lập với chủ repo |
| Văn bản, tập mục | 70 đề xuất, 9 điều Luật 108 | 22 mục còn lại của 32 mục trong 7 điều TNDN (đã bớt 10 mục dễ hoặc có hướng dẫn ngày 3/12) |
| Từ chối | 36/70 (51,4%) | **11** từ chối, 9 duyệt, **2 còn chờ** (CSDL 8/12): 11/20 mục đã quyết (55,0%), 11/22 (50,0%) |

- **Không so trực tiếp:** khác văn bản, khác tập mục, khác người, và tập TNDN là phần **còn lại** sau khi đã lấy ra mục có hướng dẫn. Báo cáo chủ repo ghi 12 từ chối, 1 bỏ qua; CSDL có 11 và 2; số trong bảng lấy theo CSDL. Chênh 1 mục chưa giải thích được (hai mục còn chờ: chủ thể "Doanh nghiệp" Đ11 k2 a, điều kiện "hạ tầng kinh tế kỹ thuật" Đ13 k6 a2).
- **Mô tả được: loại lý do khác nhau.** Luật 108: nhóm "nhà nước" chiếm 25/36 (NN-CT 16, NN-NV 9), GQ 4, DV 5, TX 2. TNDN 7/12: DV **6**/11, TX 2, NN-NV 2, NN-CT 1, GQ 0.
  Cả 6 DV nằm ở Đ13 k6 a và đi theo **một** quyết định (từ chối hành vi "Kéo dài thời gian áp dụng thuế suất ưu đãi"): đó là hệ quả dây chuyền, không phải 6 phán đoán độc lập. Phần lớn khác biệt về loại lý do
  phản ánh **nội dung văn bản** (Luật 108 nhiều chủ thể nhà nước) hơn là người duyệt; không quy cho đào tạo của người duyệt.
- **Ngoài 22 mục:** cùng ngày còn 11 quyết định ở phần giữ lại (Đ4 k11 c 2 từ chối; Đ10 8 duyệt; Đ18 k3 1 từ chối). Không tính vào tỉ lệ trên.

### 10.3 Cổng chọn lát 2 tỷ / 80 tỷ — giữ thước đo đã định trước

Thước đo và ngưỡng chốt ngày 23/11, trước khi có dữ liệu (`LAT_TNDN.md` §5): số **nghĩa vụ** có kết luận khác nhau giữa hồ sơ 2 tỷ và 80 tỷ; bằng 0 thì "lát chọn sai, phải chọn lại".

| | Thước đo | Kết quả | Nhãn |
|---|---|---|---|
| **Chính** | Nghĩa vụ khác nhau | **0** | Định trước. **Dự đoán sai** |
| Phụ | Kết luận khác nhau, gồm mức thuế | 1–2 (giữ điều kiện "ưu đãi Điều 13" của Đ10 k1 thì là **1**) | **Hậu nghiệm**: thêm ngày 2/12, SAU khi đã thấy số 0 |

- **Cả hai số trên đều là mô phỏng** trên 57 đề xuất chưa duyệt. Chạy thật sau khi duyệt, rồi thay số; giữ nguyên thứ bậc chính / phụ dù số ra sao.
- **Lệch so với quy tắc đã định, phải khai:** quy tắc nói bằng 0 thì chọn lại lát. Nhóm **không** chọn lại. Lý do: Đ10 k2, k3 có trong lát và đúng là điều kiện doanh thu; số 0 đến từ chỗ luật viết chúng
  thành mức thuế chứ không thành nghĩa vụ. Lý do này cũng là hậu nghiệm.

## 11. Phát hiện bổ sung — điều khoản nghe như phân biệt mạnh nhưng máy không dùng được (2/12)

**Trường hợp:** TNDN Đ4 k14a (bổ sung bởi Luật 09/2026/QH16): thu nhập của doanh nghiệp "có tổng doanh thu năm từ mức quy định của
Chính phủ trở xuống được miễn thuế thu nhập doanh nghiệp". Trước khi đọc nguyên văn, chủ repo xếp khoản này **ưu tiên đầu tiên** cho
lát TNDN vì tưởng ngưỡng nằm trong luật. Bảng cụm từ của chính nhóm cũng sai chữ ở khoản này (LAT_TNDN §7), cho tới khi có nguyên văn. Thực tế ngưỡng được giao cho
Chính phủ (C5). Áp đúng tiêu chí đã commit trước khi lọc thì khoản này bị loại: mọi hồ sơ, 2 tỷ hay 80 tỷ, đều nhận "cần bổ sung",
`thu_vien_chua_du`.

**Ý nghĩa:** thư viện chỉ phân biệt hồ sơ tới mức **văn bản đã nạp** ghi tường minh điều kiện (con số ngưỡng, hoặc phân loại dứt
khoát như loại hình, phương pháp nộp thuế). Một điều khoản phân biệt rất mạnh về nội dung vẫn không phân biệt được gì với máy nếu
ngưỡng nằm ở văn bản khác.

**Giới hạn của phát hiện, phải nêu cùng:**

1. Nó gồm hai phần. Kiến trúc: hệ không suy ra ngưỡng không có trong thư viện. Phạm vi: nghị định chưa nạp; nạp và duyệt nghị định
   thì điều kiện này có thể mã hóa được. Vì vậy không viết "phương pháp không xử lý được".
2. Một trường hợp, không phải tỉ lệ.
3. Nguyên văn đã đối chiếu với VBHN 113/VBHN-VPQH (20/5/2026), PDF Công báo số 303, ngày 2/12.

## 12. Phát hiện — "Có điều kiện" bị đọc thành "mọi doanh nghiệp" (2/12)

**Lỗi:** người duyệt xác nhận một nghĩa vụ là "có điều kiện", nhưng điều kiện đó không có entity riêng, và nghĩa vụ chỉ nối với chủ thể "Doanh nghiệp" (C0). S9 trả **"áp dụng" cho mọi doanh nghiệp**. Ca
thật: TNDN Đ5 k1, nghĩa vụ thông báo chỉ dành cho doanh nghiệp "lựa chọn năm tài chính khác với năm dương lịch". Đây là dương tính giả, loại sai mà nhóm coi là nặng nhất với sản phẩm này.

**Bắt được bằng cách nào:** không phải bằng test. Lỗi có từ bản viết lại S9 ngày 23/11 và qua 85 test lúc đó, rồi 97, rồi 106, kể cả bộ hồi quy ba doanh nghiệp. Nó lộ ra khi soạn một trang hướng dẫn cho người
duyệt: muốn viết "bấm nút này thì hệ trả gì" thì phải đọc lại engine cho đúng ca đó.

**Vì sao test không bắt được:** test viết theo đặc tả, và đặc tả §8 bước 3 ghi "C0 đã xác nhận → không thêm điều kiện" mà không nói gì về phạm vi của chính nghĩa vụ. Test và code cùng thiếu một chỗ.

**Đã sửa:** S9 trả "cần bổ sung", `thu_vien_chua_du`; có test riêng; CLAUDE.md §5 và nhật ký #27 ghi quy tắc.

**Giới hạn:** một lỗi, một lần. Người soạn hướng dẫn là trợ lý AI. Chưa doanh nghiệp nào nhận kết luận sai vì MIS chưa có văn bản `active` và chưa có dòng `diagnostics` nào. Được phép viết: "soạn hướng dẫn thao tác
cho người dùng là một bước kiểm chứng đã bắt được lỗi mà test tự động bỏ qua". Không viết: "tốt hơn test".

**Cùng họ, phát hiện 2/12 khi soạn phiên kế toán, ĐÃ SỬA 9/12** (`research/s9-siet/BANG_TRUOC_SAU.md`; thực đo trên MIS 9/12: H1, H2 áp dụng 15 → 10; kèm một thay đổi nới ở hồ sơ để trống loại hình, ghi trong file đó): 5 nghĩa vụ Luật 108 (Đ10 k1: tạm ngừng, thay đổi thông tin, chấm dứt, khôi phục mã số thuế; Đ10 k2) có phạm vi "có điều kiện", nhưng điều kiện duy nhất nối vào nhận
**mọi** lựa chọn. S9 ra "áp dụng" cho mọi doanh nghiệp, gồm cả "Khôi phục mã số thuế". Bản sửa ở trên chỉ bắt trường hợp chủ thể C0, không bắt điều kiện máy đọc rỗng nghĩa. Siết thêm thì số "áp dụng" trên 35 mục giảm từ 15 xuống 10 (mô phỏng,
doanh thu ≤ 3 tỷ).

## 13. "Thư viện dựng trung thực thì phần lớn trả 'cần bổ sung'" (gộp ba ca, 2/12)

Ba ca cùng một hình dạng: Đ18 k4, Đ18 k1, Đ10 k1. Bảng đối chiếu, số đỡ và điều không được viết: `DANH_SACH_PHAT_HIEN.md` §3 (mã Q6). Mục này chỉ giữ chi tiết ca Đ18 k4.

**Đ18 k4.** Không phải lỗi. Mô phỏng trên lát TNDN, hồ sơ doanh thu 2 tỷ:

| Thư viện | Thuế suất 15% (Đ10 k2) |
|---|---|
| Không có cạnh ngoại lệ Đ18 k4 | "Áp dụng" |
| Có cạnh ngoại lệ Đ18 k4 | "Cần bổ sung thông tin" |

Đ18 k4 loại công ty con, công ty có quan hệ liên kết không đáp ứng điều kiện; hệ chủ ý không hỏi dữ kiện này (T4). Câu thứ hai kém dứt khoát hơn và đúng với luật hơn. Ba trạng thái là lựa chọn thiết kế có giá: cái
giá là demo ít câu trả lời "có / không" hơn.

**Không viết:** "điều này giải thích vì sao các công cụ tuân thủ khác trả lời dứt khoát". Nhóm không khảo sát công cụ nào. Cũng không viết thành quy luật chung: đây là một ngoại lệ, và thêm một ngoại lệ máy đọc được
thì câu trả lời có thể dứt khoát hơn.

## 14. Phát hiện quay lại đổi cách làm của chính nhóm (2/12)

Hai ví dụ đã xong: test quét quyền thay quy ước tự thu quyền (và ngày 23/11 chính test đó bắt lỗi của migration 010); danh sách nhóm từ chối thay mã gõ tay. Một ví dụ **dự định**: loại cạnh LLM sai bằng "một người sửa, một người từ
chối" thay vì xóa, vì xóa cạnh không để lại vết. Ví dụ thứ ba chỉ được viết như việc đã làm sau khi làm xong. Phản ví dụ nêu cùng: 10 lượt nạp ngày 2/12 không gắn người chạy (§10.2a). Bảng: `DANH_SACH_PHAT_HIEN.md` §4.
