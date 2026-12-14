# Bàn giao giao diện cho Ngọc (10/12/2026, hạn merge 13/12)

> Viết từ bản rà **chỉ đọc** trên `mis/rebuild` ngày 10/12. Cập nhật cùng ngày theo quyết định của chủ repo:
> - P0-1 đã sửa ở commit `b976c2b`;
> - landing bỏ số liệu cũ, gói trả phí, đối tác, "thông báo mỗi tuần";
> - Ngọc chạy local, không cần Vercel;
> - có dữ liệu thật từ khoảng chiều 11/12.
>
> **Ngọc tách nhánh từ commit mới nhất của `mis/rebuild`**, tức commit chứa bản cập nhật này (có cả `b976c2b`).
>
> Cập nhật 11/12 (sau báo cáo của Ngọc, nhánh `ui/ngoc-redesign`). Ngọc **merge `origin/mis/rebuild` vào nhánh mình** để lấy các thay đổi sau:
> - nhãn "Doanh nghiệp" cho mã lĩnh vực `doanh_nghiep` (`lib/labels.ts`; logic ẩn/hiện lĩnh vực giữ nguyên tới đóng băng);
> - khóa `COPY.term.tieuDeDieu` (mục d);
> - `brand-facts.md` của skill `nexora-content` viết lại theo hiện trạng;
> - ESLint bỏ qua `.agents/`, `.codex/`, `docs/pitch/`.
>
> Hai việc trợ lý làm sau đóng băng: xem mục i.
> Nguồn: `docs/mis/KE_HOACH_9-14_12.md` §4–§6, `docs/mis/PHIEN_BUOC_3.md` mục C, `docs/mis/HE_THONG_DA_CHOT.md`.
> Bối cảnh: MVP giờ chỉ phục vụ **buổi thử với doanh nghiệp** và **buổi thuyết trình 25/12 (đổi từ 27/12 ngày 14/12)**. Không thêm tính năng.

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
| P0-1 | `/duyet-diagnostic` (mở một nghĩa vụ) | `components/nexora/vi-sao-ap-dung.tsx`; `rescan-panel.tsx` (màn chuyên viên) | **ĐÃ SỬA, commit `b976c2b`.** Khối "Vì sao áp dụng" đọc tên trường cũ, từ trước khi viết lại S9. Hệ quả:<br>- giá trị hồ sơ luôn hiện "Chưa trả lời";<br>- mục "Không áp dụng" được giải thích là "hồ sơ đáp ứng các điều kiện";<br>- mở nghĩa vụ có chủ thể C0 thì vỡ (`dieu_kien_may_doc` null). | Đã sửa bằng hàm thuần `lib/pipeline/giaiThich.ts` + `tests/giaiThich.test.ts`; chữ ở `VI_SAO` trong `lib/copy.ts`. Component nhận thêm prop `trangThai`, `entities` | **T** (xong). Ngọc chỉ đổi markup / style file này. **Không sửa** đoạn gọi `giaiThichKetLuan` và `switch (cau.kieu)` |
| P0-2 | `/duyet-diagnostic`, `/tong-quan`, `/hop-thu` | xem mục **d** | Căn cứ chỉ ghi "Điều X, khoản Y", chưa có **tiêu đề Điều** | Mục d | **N** |
| P0-3 | `/onboarding` (màn đang đối chiếu) | `lib/copy.ts` khóa `HO_SO.doiChieu.moTa`; `doi-chieu-truc-quan.tsx` | Câu mô tả chỉ nói hai kết cục: "Khớp thì giao về phòng ban phụ trách, không khớp thì bỏ qua". **Thiếu kết luận thứ ba "cần bổ sung thông tin"**, trái mục e. Hình động cũng chỉ có hai màu ô (vàng vào phòng, xám rơi) | Sửa chữ cho đủ ba kết luận. Hình động: thêm ô màu trạng thái "cần bổ sung" (token `status-chua-du-tt`), chỉ đổi markup/style | **N** |
| P0-4 | `/onboarding` (màn đang đối chiếu) | `lib/copy.ts` khóa `HO_SO.doiChieu.vanBanMacDinh` = `["108/2025/QH15", "77/2025/TT-BTC"]`; dùng ở `doi-chieu-truc-quan.tsx:110` | Danh sách dự phòng có **TT 77/2025/TT-BTC**. Văn bản này chỉ là dữ liệu trước can thiệp, **không có trong thư viện** (CLAUDE.md §2). Danh sách hiện ra trong lúc danh sách văn bản thật chưa tải xong | Sửa giá trị thành văn bản đang dùng: `108/2025/QH15`, `113/VBHN-VPQH` (Luật Thuế TNDN). Không đổi khóa | **N** |
| P0-5 | `/onboarding` bước 2 "Lĩnh vực theo dõi" | `components/nexora/onboarding-form.tsx` dòng 64–66 (chữ viết thẳng trong component) | Mô tả lĩnh vực hứa quá thư viện. "Thuế": "Hoá đơn, thuế GTGT, thuế TNDN, kê khai và nộp thuế", nhưng thư viện chỉ có **Thuế TNDN** và **Quản lý thuế (khai, nộp)**, không có GTGT, hóa đơn. "Kế toán", "Chứng khoán": thư viện **chưa có quy định nào** | Sửa chữ "Thuế" cho khớp hai luật đang có. Kế toán / Chứng khoán: **giữ ô chọn, không xóa** (điều kiện 1). Dòng "thư viện chưa có quy định cho lĩnh vực…" là việc của trợ lý (mục e) | **N** (chữ) + **T** (dòng lĩnh vực) |
| P0-6 | `/tong-quan` | `customer-overview.tsx` dòng 93–99; khóa `TONG_QUAN.dongPhu` | Dòng dưới tên công ty luôn hiện "chưa khai · Quy mô chưa khai" với hồ sơ mới, vì form **không còn hỏi** ngành và quy mô (HE_THONG §9.2). Nhìn như hồ sơ bị thiếu | Phần nào không có giá trị thì ẩn phần đó (markup trong component). Không thêm câu hỏi ngành / quy mô vào form | **N** |
| P0-7 | `/` landing | `lib/copy-landing.ts` khóa `hero.vanBan`, `hero.minhHoa`, `hero.anh`, `bangChung.*`, `sanPham.anh`, `oLai.anh`; markup ở `components/nexora/landing/*` (`hero-minh-hoa.tsx`, `landing-page.tsx`) | **Số liệu và văn bản cũ từ bản demo trước** (kiểm 21/10):<br>- "25 / 18 / 18 nghĩa vụ";<br>- "Công ty chứng khoán mẫu";<br>- "18 nghĩa vụ chung… 7 nghĩa vụ riêng chỉ ngành chứng khoán";<br>- "Đã kiểm duyệt: 108/2025/QH15 · 77/2025/TT-BTC";<br>- ví dụ "Lập hoá đơn đầy đủ khi bán hàng · Điều 8, khoản 4".<br>Không con số nào trong đó đúng với thư viện hiện tại | **Chủ repo chốt 10/12: bỏ hết số liệu cũ.** Bỏ 77/2025/TT-BTC.<br>Chỉ được hiện số **do trợ lý đưa từ dữ liệu đã đóng băng**, kèm ngày kiểm và nguồn. Không tự viết số, không ước lượng.<br>Chưa có số đóng băng thì phần minh họa không có số (vd chỉ tên phòng ban + một nghĩa vụ ví dụ lấy nguyên văn từ thư viện). | **N** (sau màn demo, xem g) |
| P0-8 | `/` landing | `lib/copy-landing.ts` khóa `goi`, `doiTac`, `oLai.nhan`, `nav.items` (mục "Gói dịch vụ", "Đối tác"), `LIEN_HE_DOI_TAC`; markup ở `components/nexora/landing/*` | Landing nói tới thứ MVP **không có**:<br>- gói trả phí "Theo dõi liên tục", "Thông báo văn bản mới";<br>- "Xem thông báo mỗi tuần";<br>- chương trình đối tác.<br>Hệ thống không tự phát hiện văn bản mới (CLAUDE.md §1, §11) | **Chủ repo chốt 10/12: bỏ hẳn**:<br>- phần gói dịch vụ (cả gói miễn phí / trả phí) và mục "Gói dịch vụ" trên thanh điều hướng;<br>- phần đối tác và mục "Đối tác";<br>- nhãn "Xem thông báo mỗi tuần".<br>Không ghi "dự kiến" để giữ lại. `copy-landing.ts` là file của Ngọc: bỏ markup thì xóa luôn khóa không còn dùng (điều kiện 3 chỉ áp cho `lib/copy.ts` và `lib/labels.ts`) | **N** |
| P0-9 (thêm 11/12) | `/login`, `/dang-ky`, thẻ tiêu đề trình duyệt / kết quả tìm kiếm | `lib/copy.ts` khóa `AUTH.tagline` ("Biết kịp văn bản pháp luật mới ảnh hưởng tới doanh nghiệp bạn"); `app/layout.tsx` `metadata.description` ("Biết văn bản pháp luật mới nào ảnh hưởng…") | Hai câu ngụ ý hệ thống theo dõi văn bản mới. Hệ thống **không tự phát hiện văn bản mới** (`brand-facts.md`) | Sửa chữ (không đổi khóa), vd nói về nghĩa vụ áp dụng cho doanh nghiệp từ các văn bản trong thư viện. Theo `brand-facts.md` | **N** |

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
- `vi-sao-ap-dung.tsx`: trợ lý đã sửa logic ở `b976c2b`, Ngọc chỉ đổi markup / style. `lib/pipeline/giaiThich.ts` là file của trợ lý.
- `lib/copy.ts` có khối mới `VI_SAO` (thêm ở `b976c2b`). Áp dụng điều kiện 3 như các khối khác.

---

## d. Việc P0: tiêu đề Điều cạnh căn cứ (chép PHIEN_BUOC_3.md mục C)

Kiểm trên MIS ngày 9/12 (chỉ đọc): cả 30 mục kết luận đã duyệt nằm trong chunk **một Điều**, và `van_ban_chunks.tieu_de` có giá trị (vd Đ8: "Các hành vi bị nghiêm cấm trong quản lý thuế"). Không cần đổi dữ liệu.

> **Gửi Ngọc:** Trên màn kết quả, cạnh căn cứ "Điều X, khoản Y" của mỗi mục, hiện thêm **tiêu đề Điều**: `entity.chunk_id` → `van_ban_chunks.tieu_de` (vd "Điều 8. Các hành vi bị nghiêm cấm trong quản lý thuế").
> Màn `diagnostic-review` đã nạp sẵn `getChunks()` (đủ cột). Màn `customer-overview` chưa nạp: được **thêm một lời gọi `getChunks()` có sẵn** trong `lib/data/queries.ts` (ngoại lệ duy nhất của điều kiện 1; không sửa file `lib/data`).
> Nếu `dieu_khoan_range` của chunk có dấu "–" (chunk gộp nhiều Điều, `tieu_de` nối bằng " · ") thì lấy dòng bắt đầu bằng `Điều {entity.so_dieu}.` trong `van_ban_chunks.noi_dung`; hiện chưa có mục nào rơi vào trường hợp này.
> Khách hàng chỉ đọc được chunk của văn bản đã `active` (RLS), đúng lúc màn kết quả có dữ liệu. Chữ hiển thị đặt ở `lib/copy.ts`, không thêm câu diễn giải ("bị cấm", "không được làm") ngoài tiêu đề nguyên văn.

**Khóa chữ (thêm 11/12):** `COPY.term.tieuDeDieu(so, tieuDe)` trong `lib/copy.ts`, ra `"Điều {so}. {tieuDe}"`. Ví dụ `COPY.term.tieuDeDieu(8, "Các hành vi bị nghiêm cấm trong quản lý thuế")`.
- `so`: dùng `entity.so_dieu`.
- `tieuDe`: dùng `van_ban_chunks.tieu_de`, giữ nguyên văn.
- Không ghép chuỗi tay trong component.

Kiểm MIS 11/12 (chỉ đọc), chunk của các mục kết luận đã duyệt:
- Luật 108: `dieu_khoan_range` dạng "Điều 8", "Điều 10"…
- Văn bản 113: dạng "Điều 10 (khoản 1; 2; 3; 4)".
- Không chunk nào gộp nhiều Điều.
- `tieu_de` không chứa sẵn chữ "Điều N.", nên phải ghép qua khóa trên.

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
git switch -c ui/ngoc-redesign origin/mis/rebuild
```

Trợ lý đẩy thêm commit lên `mis/rebuild` (vd dòng lĩnh vực ở mục e) thì lấy về bằng `git fetch origin && git rebase origin/mis/rebuild`.
**Không** tách từ `main`: `main` là bản demo cũ và project Supabase cũ.

**2. Cài và chạy local** (Next.js 16 cần Node ≥ 20.9):

```bash
npm ci          # cài đúng phiên bản trong package-lock.json (Next.js 16.4.6)
npm run dev     # http://localhost:3000
```

Next.js 16 khác bản cũ. Đọc `AGENTS.md` và `node_modules/next/dist/docs/` trước khi đụng tới code Next (layout, metadata, route).

**3. Biến môi trường.** Tạo file `.env.local` ở gốc repo (file này đã nằm trong `.gitignore`). Ngọc **chỉ cần 2 biến**. Giá trị xin chủ repo gửi riêng; không dán vào chat nhóm, không commit.

| Tên biến | Ngọc cần? | Vì sao |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | **Bắt buộc** | Địa chỉ project **MIS**. Không dùng project cũ (CLAUDE.md §10). Không có thì app không chạy |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **Bắt buộc** | Khóa public của project MIS (loại khóa nào trình duyệt cũng thấy). Quyền đọc / ghi do RLS ở DB quyết định |
| `SUPABASE_SERVICE_ROLE_KEY` | **Không cần, không được xin** | **Khóa bí mật**, vượt qua RLS. Thiếu khóa này, gửi hồ sơ onboarding vẫn chạy theo đường dự phòng có sẵn: `/api/onboard` trả 202 "làm mới phiên", form tự `refreshSession()` rồi quét dưới quyền của chính tài khoản (`onboarding-form.tsx` dòng 48–49). Chỉ chậm hơn vài giây |
| `GROQ_API_KEY` | **Không cần, không được xin** | **Khóa bí mật** của LLM. Chỉ dùng để soạn "Việc cần làm". Thiếu khóa thì nghĩa vụ "áp dụng" hiện "Nghĩa vụ này chưa có việc cần làm" và bấm "Tạo việc cần làm" sẽ báo lỗi. Kết luận S9 không phụ thuộc khóa này (S9 không gọi LLM). Muốn xem màn có nội dung "Việc cần làm" thì dùng tài khoản tập số 2 (dưới đây) |

Không cần, không dùng: `CRON_SECRET`, `DEMO_ONBOARD_EMAIL`, `DEMO_ONBOARD_PASSWORD`, `SMOKE_BASE_URL`, `MIS_DB_URL`, `MIS_SUPABASE_URL`, `MIS_SUPABASE_SERVICE_ROLE_KEY` (script kiểm và nghiên cứu).

Chưa ai thử đường dự phòng không có khóa service role trên máy khác. Nếu gửi hồ sơ báo lỗi thì chụp màn hình gửi trợ lý; **không** xin khóa bí mật để chữa.

**4. Đăng nhập bằng tài khoản tập** (không cần Vercel)

Chủ repo tạo hai tài khoản tập cho Ngọc trong Supabase Dashboard của project MIS (Authentication → Users → Add user → Create new user, bật **Auto Confirm User**), rồi gửi riêng email + mật khẩu:

| Tài khoản | Trạng thái khi giao | Dùng để |
|---|---|---|
| Tập số 1 | Chưa có hồ sơ | Đi luồng `/onboarding` từ đầu: 4 bước → màn đang đối chiếu → màn kết quả |
| Tập số 2 | Chủ repo đã làm onboarding (sau khi bật 108/113) và đã bấm "Tạo việc cần làm" cho vài nghĩa vụ, trên máy có khóa Groq | Xem `/duyet-diagnostic`, `/tong-quan`, `/hop-thu` có đủ dữ liệu, kể cả "Việc cần làm" |

Cách đăng nhập:
1. `npm run dev`, mở http://localhost:3000/login.
2. Nhập email + mật khẩu của tài khoản tập. Không dùng `/dang-ky`: đăng ký cần email xác nhận và bị giới hạn 2 thư/giờ.
3. Hệ thống tự chuyển trang:
   - chưa có hồ sơ → `/onboarding`;
   - đã có hồ sơ → `/tong-quan`.

Quy tắc:
- **Không** dùng tài khoản của hồ sơ đóng băng / hồ sơ demo.
- **Không** xóa hồ sơ: xóa hồ sơ là xóa nhật ký (KE_HOACH §5).
- Đã làm onboarding trên tập số 1 mà muốn đi lại từ đầu thì xin tài khoản tập mới.
- Tài khoản tập chỉ ghi vào hồ sơ của chính nó, không đụng thư viện.
- Tài khoản doanh nghiệp không mở được màn chuyên viên. Phần kiểm màn chuyên viên ở mục h do trợ lý làm.

**Lịch dữ liệu.** Kiểm MIS 10/12: hai văn bản `108/2025/QH15` và `113/VBHN-VPQH` vẫn ở `draft`.
- **Chủ repo bật cả hai ngay sau phiên duyệt 11/12, có mặt lúc bật.** Trợ lý không bật.
- Ngọc có **dữ liệu thật từ khoảng chiều 11/12**: tài khoản tập số 2 có sau khi bật; tập số 1 đi onboarding sẽ ra kết quả thật từ lúc đó.
- Trước lúc đó, onboarding ra "Thư viện chưa có văn bản đang có hiệu lực…". Các màn kết quả chỉ có trạng thái rỗng, và RLS chặn đọc chunk nên tiêu đề Điều cũng chưa hiện.
  Sáng 11/12 làm các việc không cần dữ liệu (mục g).

Không cần Vercel, không cần push để xem. Push nhánh `ui/ngoc-redesign` lên GitHub chỉ để trợ lý lấy về kiểm và merge (push sẽ tự tạo bản preview trên Vercel, Ngọc không cần mở).

**5. Chữ.** Mọi chữ hiển thị viết theo skill `nexora-content` trong repo (`.claude/skills/nexora-content/`):
- đọc `SKILL.md` → `references/brand-facts.md`, `references/anti-slop.md`, `references/glossary.md`;
- chữ trong app: thêm `voices/ui.md`, `formats/ui-microcopy.md`;
- landing: `voices/marketing.md`, `formats/landing-section.md`.

Trong Claude Code, gõ `/nexora-content` để gọi skill.

---

## g. Thứ tự đề xuất cho 2 ngày (11–12/12, merge 13/12)

**Ngày 1 (11/12): P0 của các màn trong luồng demo, theo thứ tự luồng ở mục a**

**Sáng 11/12 (chưa có dữ liệu, xem f "Lịch dữ liệu"):** việc chỉ cần chữ / bố cục.
1. `/onboarding`:
   - P0-5: chữ lĩnh vực, chừa chỗ cho dòng lĩnh vực;
   - P0-3, P0-4: màn đang đối chiếu.
2. `/tong-quan`: P0-6.
3. Trạng thái rỗng / đang tải / lỗi của các màn demo.

**Chiều 11/12 (sau khi chủ repo bật 108/113):**
1. `/onboarding` trên tài khoản tập số 1: đi trọn luồng, sửa màn kết quả (giữ đủ 4 ô, mục e).
2. `/duyet-diagnostic` trên tài khoản tập số 2:
   - P0-2 / mục d (tiêu đề Điều);
   - bố cục khối Cần bổ sung;
   - khối Mức thuế (P1-1 nếu kịp);
   - khối "Vì sao áp dụng": chỉ markup (P0-1 đã sửa).
3. `/tong-quan`: tiêu đề Điều (thêm `getChunks()`).
4. `/hop-thu`: tiêu đề Điều.
5. Tự chạy danh sách kiểm h trên máy (`npm run dev`).

**Ngày 2 (12/12): P1 các màn demo, rồi tới landing**

1. P1-1 → P1-7 trên các màn demo.
2. Landing:
   - P0-7: bỏ hết số cũ và 77/2025/TT-BTC; chỉ dùng số trợ lý đưa từ dữ liệu đóng băng;
   - P0-8: bỏ phần gói dịch vụ, đối tác, "Xem thông báo mỗi tuần" và hai mục điều hướng tương ứng;
   - sau đó mới tới bố cục / thẩm mỹ.
3. **SEO chỉ cho landing**:
   - `metadata` của `app/page.tsx` / `app/layout.tsx` (title, description, Open Graph);
   - không làm SEO cho các màn sau đăng nhập.
4. P2 nếu còn giờ.

**13/12 sáng:** Ngọc chạy lại danh sách h, `git push -u origin ui/ngoc-redesign`, báo trợ lý tên nhánh và commit cuối. Trợ lý chạy phần kiểm của mình rồi mới merge vào `mis/rebuild`.
Mọi thay đổi phải vào **trước** khi đóng băng (KE_HOACH §5 mục 3). Sau tag đóng băng không deploy thêm.

---

## h. Danh sách kiểm hồi quy sau merge

**Ngọc tự kiểm trước khi báo (trên nhánh `ui/ngoc-redesign`)**

- [ ] `git diff --stat origin/mis/rebuild...ui/ngoc-redesign` chỉ có file thuộc danh sách "Ngọc sửa" ở mục c.
- [ ] `git diff origin/mis/rebuild...ui/ngoc-redesign -- lib/copy.ts lib/labels.ts`: chỉ đổi chuỗi bên phải dấu `:`, không thêm / xóa / đổi tên khóa.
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

**Bấm tay trên máy (`npm run dev`) bằng tài khoản tập. Ngọc làm trước khi báo, trợ lý / chủ repo làm lại sau merge**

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
- [ ] "Vì sao áp dụng" (mở một nghĩa vụ):
  - điều kiện máy đọc hiện đúng giá trị hồ sơ đã khai, không phải "Chưa trả lời";
  - chủ thể chung hiện "Đối tượng: …";
  - lọc "Không áp dụng" thì tiêu đề là "Vì sao không áp dụng…" và câu nói đúng lý do.
- [ ] (Chỉ trợ lý / chủ repo, tài khoản chuyên viên) Màn chuyên viên vẫn hiện bình thường (dùng chung component), chỉ mở, không bấm nút ghi: `/duyet-ban-nhap`, `/kho-entity`, `/canh`, `/nhat-ky`, `/quet-lai`.
- [ ] Landing:
  - không còn 77/2025/TT-BTC;
  - không còn số 25 / 18 / 18 hay số nào không do trợ lý đưa;
  - không còn phần gói dịch vụ, đối tác, "Xem thông báo mỗi tuần", không còn hai mục điều hướng tương ứng.
- [ ] Giao diện sáng / tối; độ rộng 375 px; bật "giảm chuyển động" thì màn đối chiếu không chạy hình động.
- [ ] Soát chữ theo `nexora-content`: không câu tư vấn, không lộ thuật ngữ nội bộ (diagnostic, entity, chunk, pipeline, rule engine) trên màn khách hàng.

---

## i. Trợ lý còn nợ Ngọc (làm sau đóng băng / sau khi bật 113)

Ngọc **không tự điền** hai chỗ này. Trong lúc chờ, để trống phần đó hoặc bỏ hẳn khỏi landing.

| # | Việc | Khi nào | Ràng buộc |
|---|---|---|---|
| A3 | Đưa **một ví dụ nghĩa vụ "áp dụng"** cho landing (tên nghĩa vụ, "Điều X, khoản Y", tên văn bản, phòng nhận) | Sau đóng băng thư viện | Lấy từ dữ liệu đóng băng, kèm **ngày kiểm và nguồn** (câu truy vấn / file).<br>**Không** lấy Điều 8 Luật 108 (các hành vi bị nghiêm cấm).<br>**Không** lấy Điều 48 khoản 6.<br>Ví dụ hiện tại trên landing ("Lập hoá đơn đầy đủ khi bán hàng · Điều 8, khoản 4") rơi đúng lỗi Q17 (`research/bao-cao/DANH_SACH_PHAT_HIEN.md` §8), phải bỏ |
| B1 | Đưa **câu chính xác cho dòng "Đã kiểm duyệt"** trên landing (`LANDING.hero.vanBan`) | Sau khi chủ repo bật 113 | Khớp DB: chỉ văn bản ở `active`, đúng số hiệu trong bảng `van_ban`. Kèm ngày kiểm |

---

> Mục j, k: hai đoạn chủ repo đã gửi Ngọc trực tiếp ngày 13/12. Chép vào đây để lưu vết: **nội dung như bản trợ lý đưa chủ repo** (13/12); chủ repo có thể đã chỉnh câu chữ khi gửi. Bối cảnh: phiên bước 3
> (`research/s9-buoc3/KET_QUA_BUOC3.md`); tên entity Đ18 k4 do máy đặt sai nghĩa (`research/bao-cao/DANH_SACH_PHAT_HIEN.md` Q19).

## j. "Vì sao áp dụng": hiện nguyên văn căn cứ của ngoại lệ

**Vì sao áp dụng — hiện nguyên văn căn cứ của ngoại lệ / nghĩa vụ thay thế** (file `components/nexora/vi-sao-ap-dung.tsx`, khối danh sách ngoại lệ cuối component;
`diagnostic-review.tsx` truyền thêm prop `graph` — đã có trong `res.data`). Hiện mỗi ngoại lệ chỉ hiện tên mục + điều khoản. Sửa: với mỗi id trong danh sách, tìm dòng
`graph` có `source_id` = id đó, `target_id` = `d.entity_id`, `loai_relationship` là `ngoai_le_bac_bo` hoặc `ngoai_le_thay_the`; hiện **điều khoản** làm dòng đầu và
`can_cu` của dòng đó trong khung trích dẫn (`InsetBlock as="blockquote"`, như mục Căn cứ pháp lý trong `diagnostic-body.tsx`). Không có dòng cạnh thì dùng `noi_dung_goc`
của entity; không có cả hai thì bỏ mục như hiện nay. Với nghĩa vụ thay thế (`thayBang`) thì hiện `noi_dung_goc` của nghĩa vụ đó. **Không lấy `ten_entity` làm dòng chính**:
tên do máy đặt và có thể sai nghĩa (Đ18 k4 ghi "ưu đãi thuế" trong khi nguyên văn nói "thuế suất 15% và 17%"); căn cứ là nguyên văn. Nhãn dùng lại `VI_SAO.ngoaiLe` /
`VI_SAO.thayBang`, không thêm khóa. Không tự viết lại hay rút gọn câu trích.

## k. "Cần bổ sung thông tin": hiện điều khoản và nguyên văn gây ra

**Cần bổ sung thông tin — hiện điều khoản và nguyên văn gây ra.** Sửa ở `components/nexora/hoi-bo-sung.tsx` (danh sách trong các khối `<details>`).
`diagnostic-review.tsx` truyền thêm prop `lyDo` (map dấu vết đã có trong `res.data`, đang truyền từng phần tử cho `ViSaoApDung`); `graph` và `entities` đã có sẵn trong
`HoiBoSung`.

Với mỗi mục trong danh sách, gọi `giaiThichKetLuan("chua_du_thong_tin", lyDo[e.id])` (`lib/pipeline/giaiThich.ts`, có sẵn) và lấy các dòng gây ra:

- điều kiện: `dieuKien` có `ketQua === null` và `lyDo !== "ho_so_thieu"` (điều kiện C4–C7 và điều kiện chưa phân loại; điều kiện thiếu hồ sơ đã có câu hỏi ở trên);
- ngoại lệ: `ngoaiLe` có `ket_qua === "chua_xac_dinh"`.

Mỗi dòng gây ra: hiện **điều khoản** (`dieu_khoan` của entity đó) và **câu nguyên văn** trong khung trích dẫn, lấy theo thứ tự: `can_cu` của dòng `graph` có `source_id` =
id đó và `target_id` = mục đang xét → không có thì `noi_dung_goc` của entity → không có cả hai thì bỏ dòng. Có thể hiện `CAU_HOI.lyDo[...]` của dòng (khóa có sẵn). **Không**
lấy `ten_entity` của entity gây ra làm dòng chính (cùng lý do như đoạn "Vì sao"). Không có dấu vết / dấu vết dạng cũ (`khong_co_dau_vet`), hoặc mục không có dòng gây ra
nào (vd Đ18 k4), thì giữ như hiện nay.

**Kiểm sau khi bật 113, hồ sơ doanh thu ≤ 3 tỷ:** "Mức thuế suất 15%" phải hiện "Điều 18, khoản 4" + câu "Thuế suất 15% và 17% … không áp dụng đối với doanh nghiệp là
công ty con…". "Nộp dần tiền thuế nợ" phải hiện "Điều 48, khoản 6" + câu "Việc nộp dần tiền thuế nợ … phải có bảo lãnh của tổ chức tín dụng."
