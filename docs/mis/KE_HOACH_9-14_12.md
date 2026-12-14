# Kế hoạch 9–14/12/2026 (chủ repo duyệt 9/12)

> Bối cảnh mới (9/12): **report nộp 23/12**, Practical track, tiếng Anh. MVP chỉ còn một nhiệm vụ: **sinh bằng chứng cho các ô [điền] trong report và phục vụ demo**.
> Việc không có trong file này thì không làm. Ngọc làm lại UI/UX trong một phiên Claude Code riêng, trên nhánh riêng.
> File này thay §0.5 của `PLAN.md` cho giai đoạn 9–14/12; cổng cứng ở `PLAN.md` §0.5 vẫn giữ nguyên.

## 0b. Quyết định của chủ repo 14/12 (sáng sớm), sau khi trợ lý kiểm PR #7 và soạn phiên mở rộng

| # | Quyết định | Ai làm | Ghi chú |
|---|---|---|---|
| 1 | **PR #7 kiểm trên preview của chính PR trước khi merge** (phương án a). Bản preview hiện không chạy (thiếu `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) | Chủ repo: sáng 14/12 thêm hai biến (giá trị MIS) cho Preview nhánh `ui/ngoc-redesign`, redeploy. Trợ lý: chạy danh sách h (`BAN_GIAO_UI_NGOC.md`) trên preview đó, **rồi mới merge** | Kiểm tĩnh 13/12: merge thử với `mis/rebuild` không xung đột; tsc sạch; lint 0 lỗi; 128 test, 0 lỗi; build Vercel qua |
| 2 | **Logo `/login`, `/dang-ky`**: bỏ ảnh `public/logo-nexora-v2.png` (có chữ NEXORA), thay bằng biểu tượng + chữ **VERITAX** như sidebar | Ngọc | `components/nexora/auth-card.tsx` dòng 18. Viết hoa: **"VERITAX"** ở logo / wordmark, **"Veritax"** trong câu văn |
| 3 | **Nhãn nút toàn văn**: đổi thành **"Xem nguyên văn Điều {số}"**, thêm **" (khoản …)"** theo `dieu_khoan_range` của chunk khi văn bản không nạp đủ Điều. **Chủ repo duyệt đổi chữ ký khóa** `COPY.term.xemToanVanDieu` | Ngọc | Lý do: chunk VBHN 113 chỉ chứa một số khoản (vd "Điều 18 (khoản 1; 3; 4)"); nhãn "toàn văn Điều 18" sai. Luật 108: chunk là trọn Điều, không thêm phần khoản |
| 4 | **Phiên mở rộng tối 14/12** (dời từ chiều, chủ repo báo giờ) theo `PHIEN_MO_RONG_14_12.md`: chỉ 113 Đ5 k1; bỏ Đ11 k1 (lý do ở `research/dong-bang/KHA_THI_MO_RONG_THU_VIEN.md`) | Chủ repo tạo, HA duyệt, trợ lý chụp | Dự kiến gd3 đã commit trước phiên (`4a19e0b`): sau khi A trả lời "Năm dương lịch" ra 9 AD · 20 CBS · 2 KAD |
| 5 | **Tài khoản dự phòng tạo SAU phiên mở rộng** | Chủ repo | Hồ sơ tạo trước phiên sẽ lệch ở Đ5 k1 cho tới khi được cập nhật |
| 6 | **Đóng băng** (`--ghi-van-tay` + git tag) chỉ sau khi đủ ba việc: phiên mở rộng xong, đã chụp gd3, PR #7 đã merge (xong 14/12, `d4d3e53`). Dự kiến tối 14/12 hoặc sáng 15/12 | Trợ lý, chủ repo | **14/12 21:4x: đủ ba việc.** Phiên xong; gd3 chụp trên hồ sơ bản 2 `0c883f8b` (hồ sơ A cũ nhập nhầm kỳ tính thuế ở bước 6), lệch 0/31, 9 · 20 · 2, đối chiếu 0 lệch |
| 7 | **Danh sách h trên preview PR #7 (sáng 14/12)**: trước khi merge, Ngọc sửa 4 chỗ (dưới đây); trợ lý kiểm lại `/tong-quan` 375 px + 3 chỗ chữ trên phiên tài khoản tập số 2, đạt mới báo chủ repo merge | Ngọc sửa, trợ lý kiểm | (1) `/tong-quan` tràn ngang ở 375 px: dòng tiêu đề Điều (`truncate`) trong ô lưới thiếu `min-w-0` (`customer-overview.tsx`); (2) `/hop-thu` "Câu hỏi:" rỗng: từ 009, `notifications.noi_dung` có dạng `Lý do: … . Trường cần trả lời: …`, `department-inbox.tsx:154` tách cả chuỗi theo dấu phẩy nên không khớp mã nào; (3) chủ thể C2 rỗng nghĩa (vd "Đăng ký thuế lần đầu", `loai_hinh_kinh_doanh in […]`) thiếu "Đối tượng:" vì `vi-sao-ap-dung.tsx` chỉ gắn nhãn cho nhóm `chung`; (4) "gợi ý" → "soạn nội dung việc" (`COPY` `chuaCoViec`, `autoContentNotice`) |
| 8 | PR #7 merge (`d4d3e53`, merge commit) sau khi trợ lý kiểm lại 4 chỗ trên `33f1bf9`. `autoContentNotice` sửa thẳng trên `mis/rebuild` thành "Nội dung việc do AI soạn. Vui lòng kiểm tra trước khi xác nhận." | Chủ repo merge, trợ lý sửa chữ | Hai mục chưa kiểm được trên tài khoản tập (trả lời câu Cần bổ sung, lọc "Không áp dụng") kiểm trên Doanh nghiệp A trong phiên tối 14/12 |

### Sửa sau đóng băng

Sau tag đóng băng không triển khai gì thêm, nên các mục dưới đây **không** có trong bản demo 25/12.

| # | Chỗ | Hiện trạng | Nguyên nhân / hướng sửa |
|---|---|---|---|
| S1 | Tên trang `/canh` | Thanh trên ghi "Quản trị › Veritax" thay vì tên trang. Có từ trước PR #7 (bản cũ ghi "Nexora") | `/canh` không có trong `lib/navigation.ts`; `top-bar.tsx:21` lấy `COPY.brand` thay vào. Thêm tiêu đề "Cạnh điều kiện và ngoại lệ" cho `/canh` vào chỗ tra tên trang, không cần hiện ở thanh bên |
| S2 | `/hop-thu`, thông báo "Cần bổ sung" thiếu hồ sơ | Không hiện câu hỏi (từ `33f1bf9` chỉ ẩn nhãn "Câu hỏi:" khi không tra được). Câu hỏi vẫn có ở khối Cần bổ sung của `/duyet-diagnostic` | Từ migration 009, `notifications.noi_dung` = `Lý do: … . Trường cần trả lời: ma1, ma2`; `department-inbox.tsx` tách cả chuỗi theo dấu phẩy. Chỉ lấy phần sau `Trường cần trả lời: ` để tra `dict`; không có trường thì hiện `CAU_HOI.lyDo[mã]` |
| S3 | Câu báo sau khi trả lời câu hỏi bổ sung (`COPY` `daCapNhat`) | "…còn 0 nghĩa vụ cần bổ sung thông tin" ngay trên "Cần bổ sung thông tin (20)" (Q27) | Đổi chữ: "Đã đối chiếu lại {n} nghĩa vụ, không còn câu hỏi nào cần bạn trả lời." (chủ repo đề xuất 14/12) |
| S4 | "Trả lời ngay" ở mọi mục cần bổ sung (Q26) | Dẫn tới khối không có câu hỏi khi lý do là `thu_vien_chua_du` / `can_chuyen_mon` | Chỉ hiện khi `ly_do` có `ho_so_thieu`; lý do khác hiện `CAU_HOI.lyDo[...]` |

## 0a. Trạng thái 10/12

| Việc | Commit | Ghi chú |
|---|---|---|
| Chủ repo áp 012 lên MIS, câu kiểm `t t t t`; bấm thử `/canh` chỉ đọc: đạt | – | Network không thấy request `supabase.co`: **chưa kiểm được host**, vì `/canh` gọi Supabase từ trình duyệt (`lib/supabase/client.ts`). Mở DevTools **trước** khi tải trang (hoặc bật Preserve log) rồi tải lại |
| Bước 5: Next.js 16.4.6 | `b836d1d` | Advisory 0 trước khi nâng; sau khi nâng `next` hết khỏi audit, `npm audit --omit=dev` 0; tsc, 115/115, build đạt. 15 lỗi lint đều ở `.agents/` (không commit) |
| Gói bằng chứng b | `74c742c`, `a75cdb2` | 115 test code, 175 ca DB / 7 file; `scripts/test-db-local.sh` + fixtures để người khác chạy lại. 127 đề xuất LLM: giữ 58, sửa 0, loại 53, chờ 16 |
| c | `26f250a` | ERD sinh từ catalog; schema local = MIS (326 mục, 0 lệch) |
| e | `d37bbdf` | Khối quét quyền chạy lần đầu trên MIS: 9/9 khớp. **Chủ repo điền:** cấu hình Auth và sao lưu (Dashboard) |
| f | `a75cdb2` | Chạy lại do:truoc, do:sau, kiem-phan-luong, siet-s9 --so-sanh: mọi số giữ nguyên. Sửa `so-sanh-de-xuat.mjs --nguon sau` bị dừng từ khi có đề xuất 113 |
| g | `bec250c` | Q15 và mọi H → 7.4; vị trí 5.x / 6.6 **chờ sườn report** |

**Việc tiếp:** phiên 11/12 (mục D `PHIEN_BUOC_3.md`) → trợ lý chạy `siet-s9.mjs` nhãn `buoc3` + `dem-phien-3-12.mjs` (số chốt); hàm thuần "thư viện chưa có quy định cho lĩnh vực…" + test (bước 4);
mục d (chi phí); mục a sau đóng băng; hồi quy sau khi Ngọc merge (13/12).

## 0. Trạng thái cuối ngày 9/12 (đọc mục này trước khi làm tiếp)

**Đã xong (mọi commit đã push lên `mis/rebuild`, đầu nhánh `59ec7e4` trước commit trạng thái này):**

| Việc | Commit | Bằng chứng / ghi chú |
|---|---|---|
| Đổi email tác giả 4 commit tài liệu sang noreply GitHub (push bị chặn do email privacy); repo này đặt `user.email` noreply cục bộ | `385867b`…`8dc7318` | Ngọc tách nhánh từ `8dc7318` trở đi |
| Bước 2 — chụp S9 trước khi siết | `21c1903` | `research/s9-siet/truoc.json` |
| Bước 2 — siết điều kiện rỗng nghĩa + bảng trước / sau | `c8d5ec1` | `research/s9-siet/BANG_TRUOC_SAU.md`; 5 mục 108 áp dụng → cần bổ sung; hồ sơ để trống loại hình: 5 mục "chung" → áp dụng (chủ repo giữ); TNDN không đổi |
| Danh sách phiên bước 3 + Đ48 k6 không sửa được bằng cơ chế cũ | `c1cf6e3` | `docs/mis/PHIEN_BUOC_3.md` mục A, B |
| Q17 Điều 8 đọc ngược nghĩa; tiêu đề Điều có sẵn (`van_ban_chunks.tieu_de`); đoạn gửi Ngọc | `02ceebc` | `DANH_SACH_PHAT_HIEN.md` §8; `PHIEN_BUOC_3.md` mục C |
| Màn `/canh` (thêm cạnh, duyệt / từ chối cạnh riêng, sửa cạnh LLM) | `8d966ba` | `supabase/tests/buoc3_canh_kiem_thu.sql` 17/17 trên cụm local; `next build` đạt. **Chưa bấm thử trên trình duyệt** |
| Migration 012 (điều kiện thêm tay) + form trên `/canh` | `afc3af5` | `supabase/tests/012_kiem_thu.sql` 20/20 local; hồi quy 7 file 175 ca; 115/115 test code. **CHƯA ÁP MIS** |
| Thứ tự thao tác cuối cho phiên 11/12 (gửi HA) + câu kiểm sau khi áp 012 | `59ec7e4` | `PHIEN_BUOC_3.md` mục D |
| Bước 5 — kiểm lỗ hổng trước khi nâng | (không commit) | `npm audit` 9/12: 7 advisory `next`, đều `<= 16.4.4`. API advisory bulk của npm: **0** advisory cho 16.4.5 và 16.4.6. Chủ repo chọn 16.4.6 |

**Chủ repo làm trước phiên 11/12:** áp `012_dieu_kien_them_tay.sql` lên MIS (SQL Editor), chạy câu kiểm cuối `PHIEN_BUOC_3.md` mục D (phải ra `t | t | t | t`); bấm thử `/canh` trên preview theo checklist **chỉ đọc**
(Network chỉ có GET; không bấm 5 nút ghi: "Thêm cạnh (chờ duyệt)", "Thêm điều kiện (chờ duyệt)", "Lưu sửa", "Duyệt cạnh", "Từ chối cạnh"); gửi Ngọc đoạn ở `PHIEN_BUOC_3.md` mục C.

**Việc tiếp theo của trợ lý (10/12):**

1. Bước 5: nâng Next.js 16.4.2 → 16.4.6, chạy lại audit trên bản đã cài, `npm test`, `next build`; test hỏng thì báo trước khi sửa.
2. Gói bằng chứng b, c, e, f, g (mục 2). Lưu ý b: đếm "đề xuất LLM giữ / sửa / loại" phải lọc `pipeline_run_id is not null` (entity thêm tay 012 không phải đề xuất).
3. Sau phiên 11/12: chạy `siet-s9.mjs` nhãn `buoc3`, đối chiếu bốn điều cổng cứng (mục D bước 4).

**Còn chờ chủ repo / người khác:** hồ sơ doanh nghiệp thật (chờ HA, chờ doanh nghiệp đồng ý); quyết Đ10 k1 có dùng 012 không (trong phiên); đồng ý trích dẫn của kế toán; xác nhận 27/12 với môn (14/12: chủ repo chốt thuyết trình / demo **25/12**);
Ngọc merge trước 13/12.

## 1. Thứ tự việc (hạn 12/12)

| # | Việc | Giờ ước | Ai | Xong khi |
|---|---|---|---|---|
| 1 | **Bước 2: siết S9** cho điều kiện nhận mọi lựa chọn. **Trước khi siết**: chạy và commit trạng thái 5 mục Luật 108 (Đ10 k1 ×4, Đ10 k2) | 3 | Trợ lý | Test xanh; bảng trước / sau đã commit. **Xong 9/12**: `research/s9-siet/BANG_TRUOC_SAU.md`, 115/115 test |
| 2 | **Màn tạo cạnh** (bác bỏ / thay thế), danh sách cạnh chờ duyệt + duyệt / từ chối, đường "một người sửa cạnh LLM, người kia từ chối". Thử trên cụm local với hai tài khoản, rồi push. **Không dùng script** (chủ repo 8/12: "dùng script là lần thứ ba" mất dấu vết người thực hiện) | 8 | Trợ lý | Thử local đủ các đường; push |
| 3 | **Danh sách mục cho phiên bước 3 với Huyền Anh** (dự kiến 11–12/12): hai cạnh bác bỏ Đ18 k4 → Đ10 k2, k3; loại cạnh X1 nối nhầm Đ18 k4 → chủ thể "kê khai" (sửa rồi từ chối, không xóa); ngưỡng "không quá 03 tỷ" (C1, `den_3_ty`); điều kiện "ưu đãi thuế suất quy định tại Điều 13" của Đ10 k1 (C6); chủ thể Đ18 k1 (C6); Đ18 k4. Mỗi mục kèm nguyên văn, thao tác, kết quả S9 dự kiến | 1 | Trợ lý soạn; chủ repo tạo, HA duyệt | Bốn điều của cổng cứng đều đúng |
| 4 | **Hồ sơ doanh nghiệp thật** (thay hồ sơ 0003 làm hồ sơ demo): nhập qua form → bật 108 và 113 (**chủ repo có mặt và bật**; không bật 113 trước khi có hai cạnh bác bỏ) → chạy S9 → **đóng băng**, file kết quả ẩn danh; script kiểm đóng băng (§4); **dòng "thư viện chưa có quy định cho lĩnh vực…"** (phần tính: hàm thuần + test; Ngọc đặt chữ lên màn) | 3 + 1,5 | Cả hai | File đóng băng đã commit; script kiểm chạy xanh; dòng lĩnh vực hiện đúng |
| 5 | Next.js 16.4.2 → **16.4.6** (chủ repo chọn 9/12; test hỏng thì báo trước khi sửa). Ba lỗ hổng của công cụ dev (cross-spawn, body-parser, systeminformation — qua eslint, shadcn CLI): **để nguyên** | 1–2 | Trợ lý | Build + test xanh; audit không còn advisory của `next` |
| | **Cộng** | **17,5–18,5** | | |

**Thêm 9/12 (chủ repo duyệt):** migration 012 điều kiện thêm tay qua màn duyệt (Đ48 k6; Đ10 k1 chờ quyết), +3 giờ, làm sau màn tạo cạnh. Thứ tự: màn tạo cạnh → 012 → gói bằng chứng b, c, e, f, g.

**Cắt:** script X1 bằng phiên chuyên viên; cảnh báo thẻ Miễn giảm (Q14); mọi văn bản luật mới; tách "Nghĩa vụ" / "Quyền lợi" (§3).

**Sau 12/12:** kiểm hồi quy sau khi Ngọc merge (13/12, ~2 giờ): ba trạng thái, lý do "cần bổ sung", căn cứ pháp lý, dòng "thư viện chưa có quy định cho lĩnh vực…", lựa chọn "Không chắc",
nhãn "Cần cho: Điều X, khoản Y", hai nhóm lý do thu gọn, **tiêu đề Điều hiện kèm căn cứ (Q17, Đ8)**.

## 2. Gói bằng chứng (hạn 14/12)

Xuất **tiếng Anh**, chỉ tài liệu kỹ thuật lấy từ repo (bảng, lệnh chạy, đường dẫn file). **Không viết văn xuôi cho report** (quy định AI của môn: nhóm tự viết).
b, c, e, f, g không phụ thuộc bản đóng băng → xen vào lúc chờ trong 9–12/12.

| Mục | Nội dung | Giờ ước | Phụ thuộc đóng băng |
|---|---|---|---|
| a | 6 ca T1–T6 (Bảng 5.3): T1 hai hồ sơ chỉ khác doanh thu; T2 để trống doanh thu; T3 nghĩa vụ chưa có điều kiện; T4 xem căn cứ; T5 lượt chạy S9 có `model` rỗng; T6 RLS hai tài khoản. Mỗi ca: kết quả thực tế, đạt / không, ảnh chụp | 3 | Có |
| b | Đếm lại test tự động (report ghi 43/43, cũ) và tỉ lệ đề xuất LLM giữ / sửa / loại (report ghi 56/10/34, chưa ai đếm lại). Kèm script và lệnh chạy | 2 | Không |
| c | ERD đúng schema hiện tại | 1,5 | Không |
| d | Chi phí vận hành thật mỗi tháng. **Supabase: Free. Vercel: Free** (chủ repo 9/12). Lượng gọi Groq đếm từ `pipeline_runs` | 1,5 | Không |
| e | Cấu hình bảo mật thật: Auth, RLS, sao lưu, chuỗi quét quyền 12 → 11 → 0, phân luồng | 1,5 | Không |
| f | Trang "bảng số liệu": mỗi con số có thể vào report (κ = 0,40; 8,6 → 19,8 giây; tỉ lệ từ chối; 18/25; buổi duyệt 7/12…), kèm file nguồn, script, lệnh chạy lại. Một thành viên khác phải tự chạy lại được | 2,5 | Không |
| g | Ánh xạ `DANH_SACH_PHAT_HIEN` vào mục report (5.x, 6.6, 7.4). Đã chốt: **Q15 → 7.4** (hạn chế + hướng phát triển) | 1 | Không |

## 3. Quyết định của chủ repo ngày 9/12

1. Dòng "thư viện chưa có quy định cho lĩnh vực…": **làm**, +1,5 giờ vào bước 4. Trợ lý làm phần tính, Ngọc đặt chữ.
2. Nghĩa vụ / Quyền lợi: **phương án (c)**: không tách trước 23/12; Q15 giữ trong danh sách phát hiện, ánh xạ sang **7.4**. Bỏ khỏi phần việc của Ngọc. (Phương án (a), cột `tinh_chat` + RPC có vết, 4–6 giờ, không làm.)
3. Hồ sơ doanh nghiệp thật: chủ repo gửi đủ 4 câu trả lời, lĩnh vực đã chọn và phòng ban **sau khi doanh nghiệp đồng ý** cho dùng trong demo / report. File đóng băng commit vào repo **ẩn danh**.
4. Log ngày 7/12: không chạy Logs Explorer, coi như đã hết hạn (gói Free giữ 1 ngày). Ghi: **"không phân biệt được chưa bấm hay bấm mà không lưu"** cho 3 mục không có dòng nào. Bằng chứng gián tiếp
   (chọn mã được lưu ngay khi chọn; cả 16 mục chờ có `updated_at` = 2/12) nghiêng về "chưa bấm", nhưng không loại được trường hợp từ chối bị lỗi. Bước 3 làm tiếp.
5. Gói hạ tầng: Supabase Free, Vercel Free.
6. Xen b, c, e, f, g vào lúc chờ trong 9–12/12: đồng ý.

## 4. Ranh giới file với Ngọc (Ngọc merge trước 13/12)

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

## 5. Sáu thứ phải khóa khi đóng băng (để nhập lại cùng câu trả lời ra cùng kết luận)

Kết luận S9 tất định. **Không tái lập được:** nội dung việc cần làm do LLM soạn (`generateAll` gọi Groq sau S9) và id / thời điểm bản ghi. Trạng thái, lý do, căn cứ thì tái lập được nếu khóa:

1. **Thư viện:** sau đóng băng không ai duyệt / từ chối thêm mục nào của 108 và 113, kể cả 16 mục đang chờ. CSDL không khóa cứng → **script kiểm**: dấu vân tay mọi entity và cạnh thuộc văn bản `active`, so với bản đóng băng; chạy trước mỗi lần tập và trước giờ demo.
2. **Bộ mã C0–C7 và từ điển hồ sơ** không đổi (cùng script kiểm).
3. **Code:** git tag lúc đóng băng, không deploy gì sau tag. Bản merge của Ngọc vào **trước** đóng băng.
4. **Câu trả lời:** đúng 4 câu, đúng **lĩnh vực đã chọn**, đúng các lựa chọn "Không chắc". Phòng ban đổi phân việc, không đổi kết luận.
5. **Ngày đánh giá:** hiện không ảnh hưởng (hai luật đã có hiệu lực, không mục nào có ngày hết hiệu lực). Kiểm lại nếu thư viện đổi.
6. **Không bật / tắt văn bản nào** sau đóng băng.

**Tập lại nhiều lần: không xóa hồ sơ.** Xóa hồ sơ xóa dây chuyền `pipeline_runs`, `approvals`, `diagnostics` của nó, tức xóa nhật ký (lần thứ ba của Q16). Thay vào đó: tạo sẵn tài khoản tập
(`demo-tap-1`, `demo-tap-2`, …) qua Dashboard + Auto Confirm, ghi rõ là tài khoản tập; mỗi lần tập một tài khoản mới; hồ sơ đóng băng không đụng tới. Thử trọn quy trình trên cụm local ở bước 4
(gồm có phải đăng nhập lại sau khi tạo hồ sơ không).

## 6. Rủi ro khi demo online (chia sẻ màn hình)

| Rủi ro | Cách tránh |
|---|---|
| **Project MIS bị tạm dừng**: Supabase Free tự dừng sau 7 ngày không hoạt động; cron keep-alive (`vercel.json`) chỉ chạy trên production = project prod, không cho MIS | Kiểm MIS sáng hôm demo; truy cập ít nhất 3 ngày / lần |
| **Cold start** Vercel: lần gọi đầu chậm vài giây | Mở và bấm qua mọi màn 5 phút trước giờ demo |
| **Hết phiên đăng nhập**: gặp lỗi thì bị đẩy về trang đăng nhập giữa chừng | Đăng nhập lại ngay trước giờ demo; không để tab ngủ lâu |
| **Vercel Authentication** trên bản preview | Người trình bày đăng nhập Vercel trên đúng trình duyệt demo |
| **Groq lỗi / chạm giới hạn** khi tạo việc cần làm | Kết luận S9 vẫn có; demo trên hồ sơ đã chạy sẵn, không gọi LLM trực tiếp |
| **Đăng ký trực tiếp**: email xác nhận tối đa 2 thư / giờ | Không đăng ký trong buổi demo; dùng tài khoản tạo sẵn |
| **Mạng** | Video quay sẵn trọn luồng + ảnh chụp từng màn làm phương án dự phòng |

## 7. Ràng buộc vẫn giữ

- Cổng cứng (`PLAN.md` §0.5): không người ngoài nhóm nào xem kết luận trước khi đủ bốn điều. **Không bật 113 trước khi có hai cạnh bác bỏ.**
- LLM không ghi thẳng vào thư viện; mọi duyệt qua `approve_*` với người thật. Người ngoài nhóm nếu duyệt thì dùng tài khoản riêng (Q16).
- Không đụng prod. Trợ lý không cấp vai, không bật văn bản. Không in giá trị bí mật.
- Mọi diễn giải luật đối chiếu nguyên văn trước khi vào tài liệu (nhật ký #27).
