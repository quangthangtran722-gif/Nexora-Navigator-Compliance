# Khả thi: gửi email cho phòng ban (trợ lý, 14/12 — CHỈ ĐÁNH GIÁ, CHƯA LÀM)

Yêu cầu của chủ repo (14/12):
- chỉ gửi tới email phòng ban có trong hồ sơ của chính khách hàng;
- chỉ gửi khi người dùng bấm;
- giới hạn N thư mỗi ngày cho mỗi khách hàng;
- ghi nhật ký mỗi lần gửi;
- trong thư có câu "Đây không phải tư vấn pháp lý";
- người gửi hiện "Veritax".

Nguồn đọc: MIS 14/12 (chỉ đọc, không in địa chỉ email), migration 002 / 006, `lib/onboard.ts`, `lib/data/mutations.ts`, `components/nexora/*`.

## 1. Email phòng ban lưu ở đâu, đã có dữ liệu chưa

- **Cột `departments.email_head`** (text, có thể trống; 002 dòng 325).
  - Nhập ở bước phòng ban của onboarding. Kiểm định dạng ở `lib/schemas.ts:34` (Zod) và `lib/onboard.ts:118`.
  - Sửa lại được ở màn Hồ sơ (`saveOnboarding`, upsert theo tên phòng). Lưu Hồ sơ thì **quét lại S9** cho khách hàng đó.
  - Hiện đã hiển thị ở `/hop-thu` (`department-inbox.tsx:178`) và trên màn Xác nhận nghĩa vụ (`diagnostic-review.tsx:222`).
- **RLS:** khách hàng đọc, thêm, sửa phòng của chính mình (`departments_select / insert / update`, 002 dòng 1130–1136). Không có DELETE.
  Chuyên viên chỉ đọc.
- **Dữ liệu MIS 14/12:**
  - 15 phòng, **11 phòng có email**, thuộc **3 / 6** khách hàng.
  - **Doanh nghiệp A: 0 / 2 phòng có email** (Kế toán, Ban Giám đốc đều trống).
  - Muốn thử trên A thì phải nhập email qua màn Hồ sơ, mà lưu Hồ sơ sẽ quét lại S9 và thêm một lượt vào nhật ký của hồ sơ đóng băng. **Thử trên tài khoản tập, không trên A.**

## 2. Cách làm đề xuất (đúng sáu điều kiện)

| Điều kiện | Làm ở đâu | Cách |
|---|---|---|
| Chỉ gửi tới email phòng của chính khách | DB (RPC `security definer`) + API | Client chỉ gửi `department_id` và danh sách nghĩa vụ, **không gửi địa chỉ**. RPC kiểm phòng thuộc `current_customer_id()`, mọi nghĩa vụ thuộc cùng khách và **đã được người đầu mối xác nhận** (`trang_thai_duyet = da_duyet`), rồi mới trả địa chỉ đọc từ `departments.email_head` |
| Gửi khi người dùng bấm | Giao diện | Nút trên nhóm phòng ban, hộp xác nhận hiện địa chỉ nhận + số thư còn lại hôm nay. Không có cron, không gửi tự động sau duyệt |
| Giới hạn N thư / ngày / khách | DB | Cùng RPC đó đếm số dòng nhật ký của khách trong ngày (giờ VN); vượt N → PT429. Đếm **mọi lần thử**, kể cả lần lỗi |
| Nhật ký mỗi lần gửi | DB | Bảng mới `email_gui`: khách, phòng, người bấm (`auth.uid()`), địa chỉ nhận lúc gửi, các nghĩa vụ, tiêu đề, trạng thái `cho_gui → da_gui / loi`, mã thư của nhà cung cấp, lỗi, thời gian. RLS: khách đọc của mình, chuyên viên đọc hết; không UPDATE / DELETE trực tiếp |
| "Đây không phải tư vấn pháp lý" | Mẫu thư (code) | Dòng cố định cuối thư, có test. Thân thư chỉ gồm: tên nghĩa vụ, điều khoản, tên văn bản, thời hạn nguyên văn (nếu có), nội dung việc **đã được người đầu mối duyệt**. Không thêm câu nào |
| Người gửi "Veritax" | Cấu hình gửi | Tên hiển thị "Veritax", địa chỉ là hộp thư nhóm (Gmail) hoặc địa chỉ đã xác minh (Brevo) |

Khóa SMTP / API chỉ nằm ở biến môi trường server (Vercel), không bao giờ ra trình duyệt.

## 3. So hai cách miễn phí

| | **Gmail nhóm + mật khẩu ứng dụng (nodemailer, SMTP)** | **Brevo free (HTTP API)** |
|---|---|---|
| Thư viện mới | **Có**: `nodemailer`. CLAUDE.md §9 hạn chế thêm thư viện | **Không**: gọi API bằng `fetch` từ route server |
| Dịch vụ mới | Tài khoản Google (cần bật xác minh 2 bước mới tạo được mật khẩu ứng dụng) | Tài khoản Brevo + xác minh địa chỉ người gửi |
| Giới hạn | Giới hạn gửi của tài khoản Gmail cá nhân (chưa kiểm số cụ thể; rất dư cho N nhỏ) | 300 thư / ngày (theo anh nêu) |
| Thư hiện ra | "Veritax <hộp thư nhóm>", không có chữ thương hiệu lạ | Có dòng "Sent with Brevo" (theo anh nêu) |
| Rủi ro riêng | Google có thể khóa tạm tài khoản mới gửi thư tự động; mật khẩu ứng dụng là bí mật cấp tài khoản | Dùng địa chỉ Gmail làm người gửi qua máy chủ Brevo dễ bị đánh dấu spam (không cùng tên miền). **Chưa kiểm, phải thử thật** |
| Chạy trên Vercel | SMTP cổng 465 / 587 từ hàm serverless: **chưa kiểm**, phải thử trên preview | HTTPS: không có vấn đề cổng |

**Trợ lý nghiêng về Gmail để thử** (thư hiện đúng "Veritax", không có dòng quảng cáo), đổi lại phải thêm một thư viện, cần chủ repo duyệt.
Nếu không muốn thêm thư viện thì dùng Brevo, chấp nhận dòng "Sent with Brevo" và rủi ro spam. Resend loại vì cần tên miền riêng.

## 4. Ai làm gì, ước lượng

| Phần | Người | Giờ |
|---|---|---|
| Tạo hộp thư nhóm / tài khoản Brevo, bật 2 bước, lấy mật khẩu ứng dụng / API key, thêm biến môi trường Vercel (Preview) | **Chủ repo** (trợ lý không tạo tài khoản, không giữ bí mật) | 0,5–0,75 |
| Migration 014: bảng `email_gui` + RPC kiểm phòng / nghĩa vụ / giới hạn N + RLS; test DB (khách khác, nghĩa vụ chưa duyệt, vượt N, địa chỉ trống) trên cụm local | Trợ lý | 2–2,5 |
| Route `POST /api/email/phong-ban` (JWT người gọi, không service role), mẫu thư + chữ (`nexora-content`), ghi kết quả; unit test mẫu thư (có câu "không phải tư vấn pháp lý", không câu tư vấn) | Trợ lý | 2 |
| Nút + hộp xác nhận + trạng thái trên màn Xác nhận nghĩa vụ / Hộp thư | **Ngọc** (màn khách hàng) | 1,5–2 |
| Chủ repo áp 014 lên MIS; thử thật trên preview với tài khoản tập (gửi tới hộp thư của nhóm), kiểm nhật ký, giới hạn, thư rơi vào đâu | Chủ repo + trợ lý | 1 |
| **Cộng** | | **~7–8 giờ người**, trong đó trợ lý ~5 giờ |

## 5. Kịp thử trước sáng 15/12 không

**Kịp về giờ thì sát, và đụng đóng băng.** Hôm nay còn danh sách h của PR #7, phiên mở rộng chiều nay + gd3, rồi đóng băng tối nay.
KE_HOACH / BAN_GIAO ghi "sau tag đóng băng không deploy thêm", nên làm email thì phải:
- **dời đóng băng** sang sau khi email chạy (sớm nhất sáng 15/12), **hoặc**
- **tách**: đóng băng thư viện tối nay như kế hoạch, coi email là thay đổi code sau đóng băng. Cách này phải sửa quy tắc trên và chạy lại hồi quy.

Migration 014 không đụng các bảng thư viện nên không làm đổi dấu vân tay. Nhưng nó đổi schema MIS ngay trước demo.
**Trợ lý đề nghị:** không làm trước 23/12. Ghi vào báo cáo mục 7.4 (hướng phát triển) kèm thiết kế ở §2.
Nếu chủ repo vẫn muốn có trong demo: chỉ làm **sau** khi đóng băng xong và PR #7 đã merge, trên nhánh riêng, thử trên preview với tài khoản tập.

## 6. Rủi ro

1. **Khách tự nhập địa chỉ nhận.** Điều kiện "email phòng trong hồ sơ của chính khách" thỏa, nhưng địa chỉ do khách tự gõ và **không được xác minh**:
   có thể là bất kỳ ai ngoài công ty. Giới hạn N chỉ chặn số lượng. Muốn chặt hơn phải xác minh địa chỉ (gửi mã) — thêm việc.
2. **Q22 vẫn mở:** khách sửa được kết luận của chính mình qua API, nên thư có thể mang kết luận đã bị sửa.
   Chỉ gửi mục `da_duyet` thu hẹp nhưng không đóng lỗ này. Thư mang thương hiệu "Veritax".
3. **Nội dung pháp lý ra khỏi hệ.** Nội dung việc do LLM soạn, người đầu mối đã duyệt. Thư chép đúng nội dung đó + dòng "không phải tư vấn pháp lý",
   không thêm chữ. Vẫn là một kênh mới đưa chữ của LLM ra ngoài màn hình có ngữ cảnh.
4. **Dữ liệu cá nhân:** địa chỉ email người thật nằm trong nhật ký và ở nhà cung cấp gửi thư (Google / Brevo). Bảng nhật ký phải khóa RLS như trên;
   không ghi địa chỉ vào file research.
5. **Giao thư:** thư mới từ hộp thư mới hay vào spam. Demo phụ thuộc dịch vụ ngoài: mạng, khóa tài khoản, giới hạn.
6. **Bí mật mới:** mật khẩu ứng dụng / API key trên Vercel. Lộ thì người khác gửi thư dưới tên Veritax.
7. **Gửi trùng:** bấm hai lần → hai thư; giới hạn N che phần nào. Muốn chặn hẳn phải khóa theo (phòng, nghĩa vụ, ngày).
