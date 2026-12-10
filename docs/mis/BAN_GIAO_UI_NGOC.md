# Bàn giao giao diện cho Ngọc (10/12/2026, hạn merge 13/12)

> Viết từ bản rà **chỉ đọc** trên `mis/rebuild` ngày 10/12. Không sửa dòng code nào khi viết file này.
> Nguồn: `docs/mis/KE_HOACH_9-14_12.md` §4–§6, `docs/mis/PHIEN_BUOC_3.md` mục C, `docs/mis/HE_THONG_DA_CHOT.md`.
> Bối cảnh: MVP giờ chỉ phục vụ **buổi thử với doanh nghiệp** và **buổi thuyết trình 27/12**. Không thêm tính năng.

Đọc theo thứ tự: **c** (được sửa gì) → **e** (không được bỏ gì) → **b, d** (sửa gì) → **g** (làm theo thứ tự nào) → **f** (chạy máy) → **h** (tự kiểm trước khi báo merge).

---

## a. Luồng demo: các màn khách hàng sẽ thấy

Ở cả hai buổi, người xem chỉ thấy màn của **vai doanh nghiệp** (người phụ trách tuân thủ), cộng thêm landing ở đầu buổi thuyết trình.
Màn chuyên viên (`/duyet-ban-nhap`, `/canh`, `/kho-entity`…) có thể được chiếu khi kể bước "người duyệt". Các màn đó do trợ lý giữ, Ngọc không sửa.

| # | Route | Màn | Dùng để làm gì trong buổi demo | File chính |
|---|---|---|---|---|
| 0 | `/` | Landing (chưa đăng nhập) | Chỉ có ở buổi thuyết trình, khoảng 30 giây: bài toán, 5 bước, "AI không tự quyết" | `app/page.tsx` → `home-gate.tsx` → `components/nexora/landing/*`, chữ ở `lib/copy-landing.ts` |
| 1 | `/login` | Đăng nhập | Dùng **tài khoản tạo sẵn**. Không đăng ký trực tiếp trong buổi: email xác nhận bị giới hạn 2 thư/giờ (KE_HOACH §6) | `app/login/page.tsx`, `login-form.tsx` |
| (1b) | `/dang-ky` | Đăng ký doanh nghiệp | Chỉ nhắc tới, không bấm trong buổi | `app/dang-ky/page.tsx`, `signup-form.tsx` |
| 2 | `/onboarding` | Thiết lập hồ sơ: 4 bước (Thông tin công ty → Lĩnh vực theo dõi → Đặc điểm hoạt động → Phòng ban & người phụ trách) | **Buổi thử với DN:** doanh nghiệp tự trả lời trên một tài khoản tập mới. **Thuyết trình:** mở hồ sơ đã chạy sẵn, không nhập lại | `onboarding-form.tsx`, `thuoc-tinh-field.tsx` |
| 2b | `/onboarding` (sau khi gửi) | Màn "Đang đối chiếu hồ sơ" (hình động) | Lấp khoảng chờ 15–60 giây khi hệ thống so hồ sơ với thư viện | `doi-chieu-truc-quan.tsx` |
| 2c | `/onboarding` (xong) | "Hồ sơ đã sẵn sàng": phân bổ theo phòng ban, **đủ 4 trạng thái**, mức thuế, danh sách cần bổ sung | Khoảnh khắc chính: doanh nghiệp thấy số nghĩa vụ của **riêng mình** | `onboarding-form.tsx` (hàm kết quả, khoảng dòng 470–640) |
| 3 | `/duyet-diagnostic` | Xác nhận nghĩa vụ | Màn chính. Theo thứ tự trên màn: khối **Cần bổ sung thông tin** (trả lời câu hỏi rồi kết quả đổi ngay) → **Mức thuế suất** → danh sách theo phòng ban. Mở một nghĩa vụ để thấy: trạng thái, điều khoản, **Vì sao áp dụng**, **Việc cần làm**, **Căn cứ pháp lý**, nút **Xác nhận & giao việc / Không liên quan** | `diagnostic-review.tsx`, `hoi-bo-sung.tsx`, `vi-sao-ap-dung.tsx`, `diagnostic-body.tsx` |
| 4 | `/tong-quan` | Tổng quan | Sau khi xác nhận: con số chính, phân bổ theo trạng thái, theo phòng ban, mới trong 7 ngày | `customer-overview.tsx` |
| 5 | `/hop-thu` | Thông báo | Ba nhóm: Cần xác nhận, Cần bổ sung thông tin, Đã giao việc | `department-inbox.tsx` |

Khung chung cho mọi màn 2–5: `app/(khach-hang)/layout.tsx` → `app-shell.tsx`, `app-sidebar.tsx`, `top-bar.tsx`. Menu lấy từ `lib/navigation.ts`.

---

## b. Vấn đề giao diện hiện tại

Thang ưu tiên:
- **P0:** người xem thấy rõ trong demo, hoặc màn nói sai sự thật về hệ thống.
- **P1:** thấy được nhưng không gây hiểu sai.
- **P2:** đánh bóng.

Cột "Ai sửa": **N** là Ngọc. **T** là trợ lý; Ngọc không đụng phần logic đó, chỉ chờ bản sửa rồi rebase.

### P0

| # | Route | File (dòng / khóa) | Vấn đề | Hướng sửa | Ai sửa |
|---|---|---|---|---|---|
| P0-1 | `/duyet-diagnostic` (mở một nghĩa vụ) | `components/nexora/vi-sao-ap-dung.tsx` dòng 33–60; kiểu dữ liệu `lib/data/queries.ts` dòng 107–113 | **Khối "Vì sao áp dụng" đọc tên trường cũ**, trước khi viết lại S9. Hệ quả:<br>(1) giá trị hồ sơ của **mọi** điều kiện hiện "Chưa trả lời", vì component đọc `gia_tri_khach_hang` còn S9 ghi `gia_tri_ho_so`;<br>(2) `ly_do` giờ là mảng, nên với mục "Không áp dụng" câu giải thích rơi vào nhánh "hồ sơ đáp ứng các điều kiện bên dưới", tức nói ngược kết luận;<br>(3) mục "Sắp có hiệu lực" bị nói thành "có hiệu lực từ" | Sửa phần đọc dữ liệu theo kết quả S9 hiện tại (`gia_tri_ho_so`, `ly_do` mảng, `ly_do_khong_ap_dung`) | **T** (cần chủ repo cho phép). Ngọc chỉ sửa markup file này, không sửa phần tính câu |
| P0-2 | `/duyet-diagnostic`, `/tong-quan`, `/hop-thu` | xem mục **d** | Căn cứ chỉ ghi "Điều X, khoản Y", chưa có **tiêu đề Điều** | Mục d | **N** |
| P0-3 | `/onboarding` (màn đang đối chiếu) | `lib/copy.ts` khóa `HO_SO.doiChieu.moTa`; `doi-chieu-truc-quan.tsx` | Câu mô tả chỉ nói hai kết cục: "Khớp thì giao về phòng ban phụ trách, không khớp thì bỏ qua". **Thiếu kết luận thứ ba "cần bổ sung thông tin"**, trái mục e. Hình động cũng chỉ có hai màu ô (vàng vào phòng, xám rơi) | Sửa chữ cho đủ ba kết luận. Hình động: thêm ô màu trạng thái "cần bổ sung" (token `status-chua-du-tt`), chỉ đổi markup/style | **N** |
| P0-4 | `/onboarding` (màn đang đối chiếu) | `lib/copy.ts` khóa `HO_SO.doiChieu.vanBanMacDinh` = `["108/2025/QH15", "77/2025/TT-BTC"]`; dùng ở `doi-chieu-truc-quan.tsx:110` | Danh sách dự phòng có **TT 77/2025/TT-BTC**. Văn bản này chỉ là dữ liệu trước can thiệp, **không có trong thư viện** (CLAUDE.md §2). Danh sách hiện ra trong lúc danh sách văn bản thật chưa tải xong | Sửa giá trị thành văn bản đang dùng: `108/2025/QH15`, `113/VBHN-VPQH` (Luật Thuế TNDN). Không đổi khóa | **N** |
| P0-5 | `/onboarding` bước 2 "Lĩnh vực theo dõi" | `components/nexora/onboarding-form.tsx` dòng 64–66 (chữ viết thẳng trong component) | Mô tả lĩnh vực hứa quá thư viện. "Thuế": "Hoá đơn, thuế GTGT, thuế TNDN, kê khai và nộp thuế", nhưng thư viện chỉ có **Thuế TNDN** và **Quản lý thuế (khai, nộp)**, không có GTGT, hóa đơn. "Kế toán", "Chứng khoán": thư viện **chưa có quy định nào** | Sửa chữ "Thuế" cho khớp hai luật đang có. Kế toán / Chứng khoán: **giữ ô chọn, không xóa** (điều kiện 1). Dòng "thư viện chưa có quy định cho lĩnh vực…" là việc của trợ lý (mục e) | **N** (chữ) + **T** (dòng lĩnh vực) |
| P0-6 | `/tong-quan` | `customer-overview.tsx` dòng 93–99; khóa `TONG_QUAN.dongPhu` | Dòng dưới tên công ty luôn hiện "chưa khai · Quy mô chưa khai" với hồ sơ mới, vì form **không còn hỏi** ngành và quy mô (HE_THONG §9.2). Nhìn như hồ sơ bị thiếu | Phần nào không có giá trị thì ẩn phần đó (markup trong component). Không thêm câu hỏi ngành / quy mô vào form | **N** |
| P0-7 | `/` landing | `lib/copy-landing.ts` khóa `hero.vanBan`, `hero.minhHoa`, `hero.anh`, `bangChung.*`, `sanPham.anh`, `oLai.anh` | **Số liệu và văn bản cũ từ bản demo trước** (kiểm 21/10):<br>- "25 / 18 / 18 nghĩa vụ";<br>- "Công ty chứng khoán mẫu";<br>- "18 nghĩa vụ chung… 7 nghĩa vụ riêng chỉ ngành chứng khoán";<br>- "Đã kiểm duyệt: 108/2025/QH15 · 77/2025/TT-BTC";<br>- ví dụ "Lập hoá đơn đầy đủ khi bán hàng · Điều 8, khoản 4".<br>Không con số nào trong đó đúng với thư viện hiện tại | **Bỏ hết số liệu** khỏi landing, trừ số do trợ lý đưa từ dữ liệu đã đóng băng. Không tự viết số. Bỏ 77/2025/TT-BTC | **N** (sau màn demo, xem g) |
| P0-8 | `/` landing | `lib/copy-landing.ts` khóa `goi`, `doiTac`, `oLai.nhan`, `nav.items` (Gói dịch vụ, Đối tác) | Landing nói tới thứ MVP **không có**: gói trả phí "Theo dõi liên tục", "Thông báo văn bản mới", "Xem thông báo mỗi tuần", chương trình đối tác. Hệ thống không tự phát hiện văn bản mới (CLAUDE.md §1, §11) | Bỏ hoặc đổi thành mô tả đúng điều MVP làm. Nếu nhóm cần giữ phần gói / đối tác cho pitch kinh doanh thì ghi rõ là **dự kiến**, không trình bày như tính năng đang chạy | **N** + chủ repo quyết |

### P1

| # | Route | File | Vấn đề | Hướng sửa |
|---|---|---|---|---|
| P1-1 | `/duyet-diagnostic`, `/onboarding` (kết quả) | `diagnostic-review.tsx` dòng 158–177; `onboarding-form.tsx` khoảng dòng 576–595; khóa `XAC_NHAN.mucThue.tieuDe` | Tiêu đề "Mức thuế suất **áp dụng** cho công ty" đứng trên các dòng có nhãn "Cần bổ sung thông tin". Tiêu đề và nhãn nói ngược nhau. Nhiều mức (15%, 17%, 20%) cùng hiện không có thứ bậc | Đổi tiêu đề trung tính (vd "Mức thuế suất theo hồ sơ"). Tách dòng "áp dụng" khỏi dòng "cần bổ sung" bằng bố cục. Giữ nhãn trạng thái từng dòng |
| P1-2 | `/onboarding` (kết quả) | khóa `HO_SO.ketQua.body` | "tìm thấy N nghĩa vụ **có thể** áp dụng": chữ "có thể" làm mờ kết luận "áp dụng", và câu không nhắc số "cần bổ sung" dù bảng ngay dưới có | Câu nêu thẳng "N nghĩa vụ áp dụng" (N = áp dụng + sắp áp dụng, cách đếm giữ nguyên). Số "cần bổ sung" đã có ở bảng 4 ô, không cần nhắc lại |
| P1-3 | `/onboarding` (màn đang đối chiếu) | `doi-chieu-truc-quan.tsx` dòng 55 | Ô minh họa rơi theo xác suất 50/50. Người xem có thể đọc thành "một nửa điều khoản áp dụng" | Giữ là minh họa, không gợi tỷ lệ. Hoặc chia đều ba màu (xem P0-3) |
| P1-4 | `/duyet-diagnostic` | `diagnostic-review.tsx` dòng 183, 187 | Chữ "Phòng ban", "Tất cả" viết thẳng trong component, không qua `lib/copy.ts` | Để nguyên chữ hoặc chỉ sửa chữ tại chỗ. **Không thêm khóa mới vào `lib/copy.ts`** khi chưa báo trợ lý |
| P1-5 | `/onboarding` bước 2 | `onboarding-form.tsx` dòng 64–66 | Cùng chỗ P0-5: chữ viết thẳng trong component | Sửa chữ tại chỗ là đủ |
| P1-6 | `/` landing → `/dang-ky` | `copy-landing.ts` các nút "Quét miễn phí" | Mọi nút chính dẫn tới đăng ký, mà trong buổi demo không đăng ký trực tiếp | Trong buổi thuyết trình, người trình bày đi từ nút "Đăng nhập". Chữ nút không cần đổi |
| P1-7 | Mọi màn khách hàng | `item-row.tsx` (dùng chung) | Khi thu gọn, dòng gợi ý ghi "Điều X, khoản Y — <tên văn bản đầy đủ>". Tên luật hợp nhất rất dài, xuống 2–3 dòng | Cắt bằng CSS (`truncate` / `line-clamp`) ở **phía gọi**. **Không đổi props** của `ItemRow` (điều kiện 2) |

### P2

| # | Route | File | Vấn đề |
|---|---|---|---|
| P2-1 | `/login` | `app/login/page.tsx` | Tiêu đề trang viết thẳng "Đăng nhập", trong khi đã có `COPY.page.login.title` |
| P2-2 | `/onboarding` (kết quả) | khóa `HO_SO.ketQua.thieuPhong` | "nên thêm phòng ban phù hợp…": câu hướng dẫn dùng app, không phải lời khuyên pháp lý, có thể giữ. Muốn trung tính hơn thì viết "N nghĩa vụ chưa có phòng ban nhận" |
| P2-3 | `/tong-quan` | `customer-overview.tsx` "Mới trong 7 ngày qua" | Với hồ sơ mới tạo, mọi nghĩa vụ đều "mới", nên khối này lặp lại danh sách |
| P2-4 | Mọi màn | `status-badges.tsx` dòng 146 | Chữ "Chính" / "Phụ" viết thẳng trong component dùng chung |
| P2-5 | `/dang-ky` | khóa `AUTH.dangKy.matKhauHint` | Form đòi ≥ 8 ký tự, Supabase đặt tối thiểu 6. Không mâu thuẫn (app chặt hơn), ghi lại để khỏi thắc mắc |

---

## c. Ranh giới file và ba điều kiện (chép nguyên văn KE_HOACH_9-14_12.md §4)

**Trợ lý giữ — Ngọc không sửa:**

- `supabase/**`, `tests/**`, `scripts/**`, `research/**`, `docs/mis/**`
- `app/api/**`, `app/(curator)/**`
- `lib/pipeline/**`, `lib/data/**`, `lib/supabase/**`, `lib/api/**`, `lib/auth/**`
- `lib/types.ts`, `lib/schemas.ts`, `lib/tuDienHoSo.ts`, `lib/hoSoForm.ts`, `lib/onboard.ts`, `lib/entity-rules.ts`, `lib/parse-van-ban.ts`, `lib/van-ban-parse.ts`, `lib/department-codes.ts`
- Component màn chuyên viên trong `components/nexora/`: `draft-review`, `phan-loai-dieu-kien`, `dieu-kien-editor`, `edge-line`, `entity-library`, `draft-van-ban-list`, `law-input-form`, `activate-van-ban`, `rescan-panel`, `pipeline-log`, `require-role`
- `package.json`, `package-lock.json`, `next.config.ts`, `vercel.json`, `tsconfig.json` (bước 5 sửa các file này; Ngọc cần thư viện mới thì báo trợ lý)

**Ngọc sửa:**

- `app/(khach-hang)/**`, `app/login`, `app/dang-ky`, `app/page.tsx`, `app/layout.tsx`, CSS toàn cục
- `components/ui/**`, `components/nexora/landing/**`, `hooks/**`, `lib/copy-landing.ts`, `lib/navigation.ts`
- Phần còn lại của `components/nexora/`: khung trang, sidebar, header, thẻ, badge; màn khách hàng `customer-overview`, `diagnostic-review`, `diagnostic-body`, `hoi-bo-sung`, `onboarding-form`, `thuoc-tinh-field`, `vi-sao-ap-dung`, `department-inbox`, `so-lieu`, `doi-chieu-truc-quan`

**Ba điều kiện (gửi Ngọc nguyên văn):**

1. Màn khách hàng: **chỉ đổi markup và style**. Không sửa dòng gọi `lib/data/*`, không đổi thứ tự hay điều kiện hiện của trường trong form, không bỏ phần tử nào.
2. Thành phần dùng chung (`item-row`, `inset-block`, `page-header`, `status-badges`, `components/ui/*`) **giữ nguyên props**: màn chuyên viên dùng chung.
3. `lib/copy.ts` và `lib/labels.ts` dùng chung: Ngọc sửa chữ, **không đổi khóa**. Giữ nguyên nghĩa: tên ba trạng thái; ba lý do "cần bổ sung"; "Cần cho: Điều X, khoản Y"; hai ô "Không chắc" /
   "Không muốn trả lời"; hai nhóm lý do thu gọn; không câu nào mang tính tư vấn. Dùng skill `nexora-content` có trong repo.

Ghi thêm (không thuộc đoạn nguyên văn):
- `components/nexora/canh-editor.tsx` là màn chuyên viên, làm sau ngày chốt danh sách trên. Coi như thuộc phần trợ lý giữ.
- Ngoại lệ duy nhất của điều kiện 1 nằm ở mục d.
- `vi-sao-ap-dung.tsx` có lỗi P0-1 do trợ lý sửa. Ngọc chỉ đổi markup file này để hai bên không sửa cùng một dòng.

---

## d. Việc P0: tiêu đề Điều cạnh căn cứ (chép PHIEN_BUOC_3.md mục C)

Kiểm trên MIS ngày 9/12 (chỉ đọc): cả 30 mục kết luận đã duyệt nằm trong chunk **một Điều**, và `van_ban_chunks.tieu_de` có giá trị (vd Đ8: "Các hành vi bị nghiêm cấm trong quản lý thuế"). Không cần đổi dữ liệu.

> **Gửi Ngọc:** Trên màn kết quả, cạnh căn cứ "Điều X, khoản Y" của mỗi mục, hiện thêm **tiêu đề Điều**: `entity.chunk_id` → `van_ban_chunks.tieu_de` (vd "Điều 8. Các hành vi bị nghiêm cấm trong quản lý thuế").
> Màn `diagnostic-review` đã nạp sẵn `getChunks()` (đủ cột). Màn `customer-overview` chưa nạp: được **thêm một lời gọi `getChunks()` có sẵn** trong `lib/data/queries.ts` (ngoại lệ duy nhất của điều kiện 1; không sửa file `lib/data`).
> Nếu `dieu_khoan_range` của chunk có dấu "–" (chunk gộp nhiều Điều, `tieu_de` nối bằng " · ") thì lấy dòng bắt đầu bằng `Điều {entity.so_dieu}.` trong `van_ban_chunks.noi_dung`; hiện chưa có mục nào rơi vào trường hợp này.
> Khách hàng chỉ đọc được chunk của văn bản đã `active` (RLS), đúng lúc màn kết quả có dữ liệu. Chữ hiển thị đặt ở `lib/copy.ts`, không thêm câu diễn giải ("bị cấm", "không được làm") ngoài tiêu đề nguyên văn.

Chỗ cần hiện, theo rà ngày 10/12:

| Màn | Chỗ đang in "Điều X, khoản Y" | Đã nạp `getChunks()`? |
|---|---|---|
| `/duyet-diagnostic` | `diagnostic-review.tsx` dòng 169 (mức thuế), 343 (dòng gợi ý khi thu gọn), 355 (dòng meta khi mở); `diagnostic-body.tsx` dòng 70 (Căn cứ pháp lý) | Có (dòng 88) |
| `/hop-thu` | `department-inbox.tsx` dòng 181 | Có (dòng 50) |
| `/tong-quan` | `customer-overview.tsx` (danh sách "Mới trong 7 ngày" / "Mới cập nhật") | **Chưa**: thêm đúng một lời gọi `getChunks()` |
| `/onboarding` (kết quả) | `onboarding-form.tsx` hàm `nguon()` (in "số hiệu, Điều N") | Dữ liệu từ `/api/onboard`, không có `chunk_id`. **Không thêm lời gọi ở đây**: giữ nguyên, hoặc báo trợ lý |

Kiểm sau khi làm: cả 8 mục Đ8 (đang "áp dụng" ở mọi hồ sơ, xem `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §8) hiện đúng "Điều 8. Các hành vi bị nghiêm cấm trong quản lý thuế".

---

## e. Những phần không được bỏ

Áp dụng cho cả bố cục mới. Có thể đổi chỗ, đổi kiểu hiển thị, nhưng phải **còn trên màn**:

1. **Ba kết luận** (áp dụng · không áp dụng · cần bổ sung thông tin), cộng biến thể "Sắp có hiệu lực". Nhãn ở `COPY.status.apDung`, badge `ApDungBadge`. Màn kết quả onboarding giữ **đủ 4 ô đếm**. Không gộp "cần bổ sung" vào "không áp dụng". Không ẩn "cần bổ sung" khi bằng 0 ở chỗ đang hiện.
2. **Lý do của "cần bổ sung"**, ba nhóm (`CAU_HOI.lyDo`):
   - "Thư viện pháp lý chưa đủ căn cứ để kết luận";
   - "Cần người có chuyên môn xem xét";
   - "Hồ sơ còn thiếu thông tin" (hiện dưới dạng câu hỏi);
   - kèm nhóm "Thiếu một thông tin mà hồ sơ hiện không hỏi".

   Hai nhóm lý do thu gọn (`<details>` trong `hoi-bo-sung.tsx`) phải còn, kèm danh sách nghĩa vụ và điều khoản. Người đầu mối phải thấy cả những mục không trả lời được.
3. **Căn cứ pháp lý**:
   - điều khoản "Điều X, khoản Y" và tên văn bản ở mọi nghĩa vụ;
   - khối "Căn cứ pháp lý (N)" có **trích nguyên văn**;
   - thêm tiêu đề Điều (mục d).
4. **"Cần cho: Điều X, khoản Y"** dưới mỗi câu hỏi hồ sơ (`CAU_HOI.canCu`, `thuoc-tinh-field.tsx`).
5. Hai lựa chọn **"Không chắc"** và **"Không muốn trả lời"** ở mọi câu hỏi điều kiện, cả form onboarding lẫn khối Cần bổ sung.
6. Dòng **"thư viện chưa có quy định cho lĩnh vực…"**: trợ lý đang làm (bước 4, hàm thuần + test), chưa có trên `mis/rebuild`. Ngọc **chừa chỗ** ở:
   - bước 2 onboarding (cạnh ô lĩnh vực);
   - màn kết quả onboarding;
   - Tổng quan (dòng "Theo dõi: …").

   Không tự viết logic này. Nếu trợ lý đẩy trước 13/12 thì rebase lấy về.
7. Dòng nhắc nội dung tạo tự động `COPY.autoContentNotice`, ngay trên nút "Xác nhận & giao việc".
8. Hộp xác nhận "Đánh dấu không liên quan?" trước khi từ chối một nghĩa vụ.
9. Nhóm **"Chưa gắn phòng"** trên màn Xác nhận nghĩa vụ (nghĩa vụ áp dụng mà không có phòng khớp).

**Không thêm** câu nào mang tính tư vấn hay đề xuất hành động pháp lý: "nên", "cần làm ngay", "để tối ưu thuế", "rủi ro bị phạt"… (CLAUDE.md §1). Chữ "Việc cần làm" là nội dung do người đầu mối duyệt, giữ nguyên.

---

## f. Cách chạy

**1. Tách nhánh** từ commit mới nhất của `mis/rebuild`, tức commit chứa file này:

```bash
git fetch origin
git switch -c ui/ngoc origin/mis/rebuild
```

Trợ lý đẩy thêm commit lên `mis/rebuild` (vd sửa P0-1, dòng lĩnh vực ở mục e) thì lấy về bằng `git fetch origin && git rebase origin/mis/rebuild`.
**Không** tách từ `main`: `main` là bản demo cũ và project Supabase cũ.

**2. Cài và chạy local** (Next.js 16 cần Node ≥ 20.9):

```bash
npm ci          # cài đúng phiên bản trong package-lock.json (Next.js 16.4.6)
npm run dev     # http://localhost:3000
```

Next.js 16 khác bản cũ. Đọc `AGENTS.md` và `node_modules/next/dist/docs/` trước khi đụng tới code Next (layout, metadata, route).

**3. Biến môi trường.** Tạo file `.env.local` ở gốc repo. Tên biến dưới đây; **giá trị xin chủ repo gửi riêng**. Không dán vào chat nhóm, không commit.

| Tên biến | Cần cho | Ghi chú |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Mọi màn | Phải là project **MIS**, không phải project cũ (CLAUDE.md §10) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Mọi màn | Khóa public của project MIS |
| `SUPABASE_SERVICE_ROLE_KEY` | Gửi hồ sơ onboarding (`/api/onboard`) | Chỉ dùng phía server. **Không** đặt vào biến `NEXT_PUBLIC_*` |
| `GROQ_API_KEY` | Nút "Tạo việc cần làm" | Thiếu thì các màn vẫn chạy, chỉ nút này báo lỗi |

Không cần cho giao diện: `CRON_SECRET`, `DEMO_ONBOARD_EMAIL`, `DEMO_ONBOARD_PASSWORD`, `SMOKE_BASE_URL`, `MIS_DB_URL`, `MIS_SUPABASE_URL`, `MIS_SUPABASE_SERVICE_ROLE_KEY` (dùng cho script kiểm và nghiên cứu).

**Tài khoản:**
- Xin chủ repo một **tài khoản tập riêng** cho Ngọc (vd `demo-tap-ngoc`).
- **Không** dùng tài khoản của hồ sơ đóng băng / hồ sơ demo.
- **Không** xóa hồ sơ: xóa hồ sơ là xóa nhật ký (KE_HOACH §5).
- Muốn xem lại luồng onboarding từ đầu thì xin tài khoản tập mới.
- Tài khoản tập chỉ ghi vào hồ sơ của chính nó, không đụng thư viện.

**Lưu ý dữ liệu (kiểm MIS 10/12):** cả hai văn bản `108/2025/QH15` và `113/VBHN-VPQH` vẫn ở trạng thái `draft`.
- Khi hai văn bản chưa bật, onboarding trên tài khoản tập ra "Thư viện chưa có văn bản đang có hiệu lực…". Các màn kết quả chỉ có trạng thái rỗng, và RLS chặn đọc chunk nên tiêu đề Điều cũng không hiện.
- Việc bật văn bản là của **chủ repo** (sau phiên duyệt 11/12 và cổng cứng). Trợ lý không bật.
- Trước khi bật: làm trạng thái rỗng / đang tải / lỗi, landing, khung trang.
- Sau khi bật: dùng tài khoản tập mới để có dữ liệu thật, rồi làm mục d và các màn kết quả.

**4. URL preview.**
- `git push -u origin ui/ngoc`. Vercel tự tạo preview deployment cho nhánh.
- Lấy link ở GitHub, mục kiểm tra của commit/PR (dòng "Vercel – Preview"), hoặc trong Vercel Dashboard → project → Deployments.
- Preview bật Vercel Authentication: mở link phải đăng nhập Vercel bằng tài khoản có trong team.
- Preview dùng biến môi trường cấu hình trên Vercel, không dùng `.env.local` của máy.

**5. Chữ.** Mọi chữ hiển thị viết theo skill `nexora-content` trong repo (`.claude/skills/nexora-content/`):
- đọc `SKILL.md` → `references/brand-facts.md`, `references/anti-slop.md`, `references/glossary.md`;
- chữ trong app: thêm `voices/ui.md`, `formats/ui-microcopy.md`;
- landing: `voices/marketing.md`, `formats/landing-section.md`.

Trong Claude Code, gõ `/nexora-content` để gọi skill.

---

## g. Thứ tự đề xuất cho 2 ngày (11–12/12, merge 13/12)

**Ngày 1 (11/12): P0 của các màn trong luồng demo, theo thứ tự luồng ở mục a**

Nếu sáng 11/12 hai văn bản chưa bật (xem f, "Lưu ý dữ liệu"):
- làm trước các việc chỉ cần chữ / bố cục: P0-3, P0-4, P0-5, P0-6;
- làm thêm trạng thái rỗng;
- tiêu đề Điều (mục d) để tới khi có dữ liệu.

1. `/onboarding`:
   - P0-5: chữ lĩnh vực, chừa chỗ cho dòng lĩnh vực;
   - P0-3, P0-4: màn đang đối chiếu;
   - màn kết quả: giữ đủ 4 ô (mục e).
2. `/duyet-diagnostic`: P0-2 / mục d (tiêu đề Điều), bố cục khối Cần bổ sung, khối Mức thuế (P1-1 nếu kịp). **P0-1 không đụng** (trợ lý sửa).
3. `/tong-quan`: P0-6, tiêu đề Điều (thêm `getChunks()`).
4. `/hop-thu`: tiêu đề Điều.
5. Push để có preview, tự chạy danh sách kiểm h trên preview.

**Ngày 2 (12/12): P1 các màn demo, rồi tới landing**

1. P1-1 → P1-7 trên các màn demo.
2. Landing:
   - P0-7: bỏ số cũ;
   - P0-8: tính năng chưa có (chờ chủ repo quyết giữ hay bỏ phần gói / đối tác);
   - sau đó mới tới bố cục / thẩm mỹ.
3. **SEO chỉ cho landing**:
   - `metadata` của `app/page.tsx` / `app/layout.tsx` (title, description, Open Graph);
   - không làm SEO cho các màn sau đăng nhập.
4. P2 nếu còn giờ.

**13/12 sáng:** Ngọc chạy lại danh sách h, báo trợ lý tên nhánh và commit cuối. Trợ lý chạy phần kiểm của mình rồi mới merge vào `mis/rebuild`.
Mọi thay đổi phải vào **trước** khi đóng băng (KE_HOACH §5 mục 3). Sau tag đóng băng không deploy thêm.

---

## h. Danh sách kiểm hồi quy sau merge

**Ngọc tự kiểm trước khi báo (trên nhánh `ui/ngoc`)**

- [ ] `git diff --stat origin/mis/rebuild...ui/ngoc` chỉ có file thuộc danh sách "Ngọc sửa" ở mục c.
- [ ] `git diff origin/mis/rebuild...ui/ngoc -- lib/copy.ts lib/labels.ts`: chỉ đổi chuỗi bên phải dấu `:`, không thêm / xóa / đổi tên khóa.
- [ ] Không thêm import / lời gọi `lib/data/*` nào, trừ đúng một `getChunks()` ở `customer-overview.tsx`.
- [ ] Không đổi props của `item-row`, `inset-block`, `page-header`, `status-badges`, `components/ui/*`.
- [ ] `npx tsc --noEmit` sạch.
- [ ] `npm run lint` sạch.
- [ ] `npm run build` qua.
- [ ] `npm test` xanh.

**Trợ lý kiểm sau khi merge vào `mis/rebuild`**

- [ ] Bốn lệnh trên chạy lại trên `mis/rebuild`.
- [ ] `bash scripts/test-db-local.sh`: 175 ca, 0 file lỗi. DB không đổi; chạy để chắc merge không kéo theo migration.
- [ ] Kết luận S9 không đổi:
  - `node scripts/research/siet-s9.mjs --nhan truoc-merge-ui --ra research/s9-merge` chạy **trước** merge;
  - `--nhan sau-merge-ui` chạy sau merge;
  - `--so-sanh truoc-merge-ui sau-merge-ui --ra research/s9-merge` cho **0 khác biệt**;
  - cả hai lần chụp phải cùng trạng thái thư viện: không duyệt thêm, không bật / tắt văn bản giữa hai lần.

**Bấm tay trên preview, tài khoản tập, cả hai người cùng xem**

- [ ] `/login` đăng nhập được, vào đúng `/tong-quan` (hoặc `/onboarding` nếu chưa có hồ sơ).
- [ ] `/onboarding`:
  - đủ 4 bước, đúng thứ tự trường;
  - mỗi câu có "Cần cho: Điều X, khoản Y" và hai ô "Không chắc" / "Không muốn trả lời";
  - màn đang đối chiếu nói đủ ba kết luận;
  - màn kết quả có 4 ô đếm và khối mức thuế.
- [ ] `/duyet-diagnostic`:
  - khối Cần bổ sung: trả lời một câu → có dòng "Đã đối chiếu lại…", số mục đổi;
  - hai nhóm lý do thu gọn còn;
  - mở một nghĩa vụ: điều khoản + **tiêu đề Điều**, "Vì sao áp dụng", "Việc cần làm", "Căn cứ pháp lý" có trích nguyên văn;
  - "Xác nhận & giao việc" chạy;
  - "Không liên quan" có hộp xác nhận;
  - lọc "Không áp dụng" hiện mục gạch.
- [ ] Đ8: cả 8 mục hiện "Điều 8. Các hành vi bị nghiêm cấm trong quản lý thuế".
- [ ] `/tong-quan`: số khớp với `/duyet-diagnostic`; không còn "chưa khai · Quy mô chưa khai"; tiêu đề Điều hiện.
- [ ] `/hop-thu`: ba nhóm; bấm một thông báo đi đúng tới nghĩa vụ (`#diag-<id>`).
- [ ] Màn chuyên viên vẫn hiện bình thường (dùng chung component), chỉ mở, không bấm nút ghi: `/duyet-ban-nhap`, `/kho-entity`, `/canh`, `/nhat-ky`.
- [ ] Landing: không còn 77/2025/TT-BTC, không còn số 25 / 18 / 18, không còn tính năng chưa có (hoặc đã ghi "dự kiến").
- [ ] Giao diện sáng / tối; độ rộng 375 px; bật "giảm chuyển động" thì màn đối chiếu không chạy hình động.
- [ ] Soát chữ theo `nexora-content`: không câu tư vấn, không lộ thuật ngữ nội bộ (diagnostic, entity, chunk, pipeline, rule engine) trên màn khách hàng.
