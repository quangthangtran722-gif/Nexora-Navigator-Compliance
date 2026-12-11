# Dữ kiện về Nexora — chỉ điều đã đúng

Cập nhật 11/12/2026 theo hiện trạng nhánh `mis/rebuild`.
Nguồn: `CLAUDE.md`, `docs/mis/HE_THONG_DA_CHOT.md`, `docs/mis/BAN_GIAO_UI_NGOC.md`.
Không suy diễn thêm. Thiếu dữ kiện thì hỏi team, không tự điền.

## Nexora làm gì, cho ai

- Nexora Compliance Navigator cho doanh nghiệp biết, với các văn bản **đã có trong thư viện**, nghĩa vụ nào **áp dụng cho chính mình** và phòng nào nhận việc.
- Khách hàng: doanh nghiệp nhỏ và vừa ở Việt Nam **không có bộ phận pháp chế riêng**. Người dùng phía doanh nghiệp thường là kế toán hoặc giám đốc.
- Doanh nghiệp khai **hồ sơ doanh nghiệp** một lần: thông tin công ty, lĩnh vực theo dõi, đặc điểm hoạt động (câu hỏi sinh từ các quy định đã kiểm duyệt), phòng ban.
  Câu hỏi thêm chỉ xuất hiện khi cần để kết luận.
- Với mỗi nghĩa vụ, hệ thống trả **một trong ba kết luận**: **áp dụng** · **không áp dụng** · **cần bổ sung thông tin**. "Sắp có hiệu lực" là biến thể của "áp dụng".
- Mỗi kết luận kèm:
  - điều khoản căn cứ (số hiệu + điều, khoản) và trích nguyên văn;
  - các thông tin hồ sơ đã dùng;
  - lý do nếu cần bổ sung;
  - phòng ban nhận.
- Văn bản mới do **chuyên viên pháp lý nạp và kiểm duyệt**. Sau đó chuyên viên chạy cập nhật lại cho các doanh nghiệp. Doanh nghiệp sửa hồ sơ thì hệ thống đối chiếu lại cho doanh nghiệp đó.
- **Hệ thống không tự phát hiện văn bản mới.** Không viết "theo dõi văn bản pháp luật mới", "báo ngay khi có luật mới", "cập nhật tự động".

## Hai vai trò

- **Chuyên viên pháp lý** (phía Nexora): nhập văn bản, kiểm duyệt từng mục trích xuất, cập nhật khách hàng.
- **Người phụ trách tuân thủ** (phía doanh nghiệp): xác nhận nghĩa vụ, giao việc cho phòng ban, trả lời khi cần bổ sung thông tin.

## Vai trò của AI (chỉ nói đúng như sau)

- AI đọc văn bản, đề xuất các mục trích xuất (nghĩa vụ, điều kiện, thời hạn) kèm trích dẫn nguyên văn. AI cũng soạn nội dung "Việc cần làm": nêu nghĩa vụ, căn cứ, thời hạn, phòng nhận, **không hướng dẫn cách làm**.
- Mọi thứ AI tạo ra là bản nháp:
  - chuyên viên pháp lý kiểm duyệt từng mục trước khi vào thư viện;
  - người phụ trách tuân thủ xác nhận nghĩa vụ trước khi giao việc.
- Nghĩa vụ nào áp dụng cho doanh nghiệp nào do **quy tắc cố định** quyết định (so điều kiện với hồ sơ), không do AI.
- Trong app không nói "AI" (xem `voices/ui.md`). Trên landing được nói, đúng các ý trên.

## Văn bản trong thư viện

- Luật Quản lý thuế, số hiệu **108/2025/QH15** (hiệu lực 01/07/2026).
- Luật Thuế thu nhập doanh nghiệp, **văn bản hợp nhất 113/VBHN-VPQH**.
- **Chỉ hai văn bản này.** Thư viện chưa phủ hết hai luật: chỉ các mục đã kiểm duyệt mới được dùng để kết luận.
- Ngày 11/12 hai văn bản đang được bật sau phiên kiểm duyệt. Câu "đã kiểm duyệt …" trên landing chỉ viết theo đúng câu trợ lý đưa sau khi đối chiếu cơ sở dữ liệu.
- Lĩnh vực có quy định: **Thuế**. Kế toán, Chứng khoán, Doanh nghiệp: thư viện **chưa có quy định nào**.
- Thông tư 77/2025/TT-BTC **không** có trong thư viện. Không nhắc tới.

## Số liệu

- **Chưa có số liệu được phép dùng.** Mọi số (số nghĩa vụ, số doanh nghiệp, số mục đã kiểm duyệt) chỉ lấy từ **dữ liệu đã đóng băng do trợ lý đưa**, kèm ngày kiểm và nguồn. Không tự đếm, không ước lượng.
- Số cũ ngày 21/10 (25 / 18 / 18 nghĩa vụ, 5 doanh nghiệp mẫu) là của bản demo trước, **không còn đúng**. Không dùng.
- Ví dụ nghĩa vụ trên landing: chỉ dùng ví dụ trợ lý đưa từ dữ liệu đóng băng.
  - **Không** lấy Điều 8 Luật Quản lý thuế (các hành vi bị nghiêm cấm).
  - **Không** lấy Điều 48 khoản 6.
- Hồ sơ dùng thử là hồ sơ mẫu do team tạo, không phải khách hàng thật. Không gọi là "khách hàng" hay "doanh nghiệp đang dùng".

## KHÔNG làm — không được hứa

- Tư vấn pháp luật, chịu trách nhiệm pháp lý thay doanh nghiệp. Nexora là phần mềm, người phụ trách tuân thủ của doanh nghiệp vẫn là người quyết định.
- Tính số thuế; hướng dẫn cách thực hiện nghĩa vụ; đề xuất phương án (kể cả tối ưu thuế); nộp hồ sơ thay.
- Tự phát hiện văn bản mới; theo dõi văn bản pháp luật mới.
- **Gói trả phí, thuê bao, bảng giá:** không có. Không viết "theo dõi liên tục", "gói trả phí", "quét miễn phí rồi trả phí".
- **Chương trình đối tác:** không có.
- Một tài khoản quản lý nhiều doanh nghiệp (hiện 1 tài khoản = 1 doanh nghiệp).
- Tích hợp phần mềm kế toán.
- Lĩnh vực ngoài Thuế (lao động, dữ liệu cá nhân, kế toán, chứng khoán… chưa có văn bản).
- Email thông báo tự động; thông báo theo lịch (vd "mỗi tuần"). Thông báo hiện chỉ có trong app.
- Kiểm tra bằng chứng hoàn thành việc; lịch hạn, nhắc hạn, báo quá hạn.
