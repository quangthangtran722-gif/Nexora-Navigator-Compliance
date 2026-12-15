/*
 * Chữ của landing page ("/" khi chưa đăng nhập). Viết theo skill .claude/skills/nexora-content
 * (voices/marketing.md + formats/landing-section.md), đã soát anti-slop.md và brand-facts.md.
 * Landing được nói "AI" (trang nói với người mua); trong app thì không.
 */

// TODO(team): thay bằng email liên hệ của team khi có; chưa có thì chân trang không hiện email
export const LIEN_HE_DOI_TAC: string | null = null;

export const LANDING = {
  brand: { ten: "VERITAX", tenDayDu: "Veritax" }, // ten: wordmark; tenDayDu: tên trong câu / nhãn (aria, menu điện thoại)
  nav: {
    items: [
      { href: "#san-pham", label: "Sản phẩm" },
      { href: "#cach-hoat-dong", label: "Cách hoạt động" },
    ],
    dangNhap: "Đăng nhập",
    dangKy: "Đăng ký doanh nghiệp",
    dangKyNgan: "Đăng ký",
    moMenu: "Mở menu",
    boQua: "Bỏ qua phần giới thiệu",
  },
  // Bản rút gọn 16/12 (~1.000 ký tự, đề xuất DE_XUAT_LANDING_MAU_CHU_15_12 mục 3): mỗi phần 1 tiêu đề + tối đa 1 câu
  hero: {
    tieuDe: "Nghĩa vụ pháp luật nào áp dụng cho doanh nghiệp bạn, và phòng nào phải làm?",
    dan: "Khai hồ sơ doanh nghiệp. Xem nghĩa vụ nào áp dụng, phòng nào nhận việc, mục nào còn thiếu căn cứ.",
    nutChinh: "Khai hồ sơ doanh nghiệp",
    nutPhu: "Xem cách hoạt động",
    vanBan: "Thư viện: Luật Quản lý thuế 108/2025/QH15 · Luật Thuế TNDN. Mỗi quy định được dùng đều đã qua người kiểm duyệt.",
    // Nửa phải phần đầu: kết quả đối chiếu mẫu, dựng bằng HTML. Không ghi số nghĩa vụ: số liệu chờ bản đo mới.
    minhHoa: {
      nhan: "Kết quả đối chiếu",
      congTy: "Doanh nghiệp mẫu",
      phong: ["Phòng Kế toán", "Ban Giám đốc", "Phòng Kinh doanh"],
      // Chừa chỗ: ví dụ một nghĩa vụ "áp dụng" do trợ lý đưa từ dữ liệu đóng băng (BAN_GIAO_UI_NGOC mục i, A3).
      // Không lấy Điều 8 Luật 108 (hành vi bị nghiêm cấm), không lấy Điều 48 khoản 6.
      moTa: "Kết quả đối chiếu của một doanh nghiệp mẫu: nghĩa vụ chia cho Phòng Kế toán, Ban Giám đốc và Phòng Kinh doanh",
    },
  },
  sanPham: {
    tieuDe: "Nghĩa vụ của riêng công ty bạn, kèm lý do và điều khoản",
    // Câu mở phần Sản phẩm (chuyển từ phần đầu xuống, 16/12)
    dan: "Ở công ty nhỏ, kế toán vừa làm sổ sách vừa tự đoán luật nào liên quan.",
    nhan: ["Vì sao áp dụng", "Việc cần làm kèm điều khoản", "Giao cho phòng phụ trách"],
  },
  cachHoatDong: {
    tieuDe: "Năm bước, có người kiểm duyệt ở giữa",
    buoc: [
      { ten: "Nạp văn bản", mo: "Luật được đưa vào thư viện." },
      { ten: "AI bóc tách", mo: "Tách nghĩa vụ, điều kiện, thời hạn kèm trích dẫn." },
      { ten: "Người duyệt", mo: "Đọc từng mục cạnh nguyên văn trước khi cho vào thư viện." },
      { ten: "Đối chiếu", mo: "Quy tắc cố định so điều kiện với hồ sơ." },
      { ten: "Giao việc", mo: "Người phụ trách xác nhận rồi chuyển phòng ban." },
    ],
    buocNhan: 2, // "Người duyệt" — chỉ số trong mảng buoc
    nhanManh: {
      tieuDe: "AI không bao giờ tự quyết.",
      than: "Nghĩa vụ nào áp dụng do quy tắc cố định và con người quyết định.",
    },
  },
  cuoi: {
    tieuDe: "Xem nghĩa vụ áp dụng cho doanh nghiệp bạn.",
    nut: "Khai hồ sơ doanh nghiệp",
  },
  chan: {
    ten: "Veritax",
    team: "Team THE TANK",
    dangNhap: "Đăng nhập",
    dangKy: "Đăng ký",
  },
} as const;
