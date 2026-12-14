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
  // Bản rút gọn (~1.600 ký tự): mỗi phần 1 tiêu đề + tối đa 1–2 câu; ý phụ thành nhãn ngắn kèm icon
  hero: {
    tieuDe: "Nghĩa vụ pháp luật nào áp dụng cho riêng doanh nghiệp bạn, và phòng nào phải làm?",
    // Phần "Vấn đề" gộp vào đây thành 1 câu dẫn
    dan: "Ở công ty nhỏ, kế toán vừa làm sổ sách vừa tự đoán luật nào liên quan.",
    phu: "Khai hồ sơ doanh nghiệp, đối chiếu với các luật thuế trong thư viện: xem nghĩa vụ nào áp dụng, phòng nào phải làm, và mục nào chưa đủ căn cứ để kết luận.",
    nutChinh: "Khai hồ sơ doanh nghiệp",
    nutPhu: "Xem cách hoạt động",
    vanBan: "Văn bản trong thư viện: Luật Quản lý thuế 108/2025/QH15 · Luật Thuế TNDN (VBHN 113/VBHN-VPQH). Mỗi quy định được kiểm duyệt trước khi dùng.",
    // Nửa phải phần đầu: kết quả đối chiếu mẫu, dựng bằng HTML. Không ghi số nghĩa vụ: số liệu chờ bản đo mới.
    minhHoa: {
      nhan: "Kết quả đối chiếu",
      congTy: "Doanh nghiệp mẫu",
      phongNhan: "Nghĩa vụ chia theo phòng ban",
      phong: ["Phòng Kế toán", "Ban Giám đốc", "Phòng Kinh doanh"],
      // Chừa chỗ: ví dụ một nghĩa vụ "áp dụng" do trợ lý đưa từ dữ liệu đóng băng (BAN_GIAO_UI_NGOC mục i, A3).
      // Không lấy Điều 8 Luật 108 (hành vi bị nghiêm cấm), không lấy Điều 48 khoản 6.
      moTa: "Kết quả đối chiếu của một doanh nghiệp mẫu: nghĩa vụ chia cho Phòng Kế toán, Ban Giám đốc và Phòng Kinh doanh",
    },
  },
  sanPham: {
    tieuDe: "Nghĩa vụ của riêng công ty bạn, kèm lý do và điều khoản",
    nhan: ["Vì sao áp dụng", "Việc cần làm kèm điều khoản", "Giao cho phòng phụ trách"],
  },
  cachHoatDong: {
    tieuDe: "Năm bước, có người kiểm duyệt ở giữa",
    buoc: [
      { ten: "Nạp văn bản", mo: "Văn bản như Luật Quản lý thuế 108/2025/QH15 được đưa vào thư viện; mỗi quy định phải qua người kiểm duyệt trước khi được dùng." },
      { ten: "AI bóc tách", mo: "Tách từng nghĩa vụ, điều kiện, thời hạn, kèm trích dẫn nguyên văn." },
      { ten: "Người duyệt", mo: "Người kiểm duyệt đọc từng mục cạnh trích dẫn gốc trước khi cho vào thư viện." },
      { ten: "Đối chiếu", mo: "Quy tắc cố định so điều kiện của nghĩa vụ với hồ sơ doanh nghiệp." },
      { ten: "Giao việc", mo: "Người phụ trách tuân thủ xác nhận, việc chuyển tới phòng ban." },
    ],
    buocNhan: 2, // "Người duyệt" — chỉ số trong mảng buoc
    nhanManh: {
      tieuDe: "AI không bao giờ tự quyết.",
      than: "AI đọc văn bản, bóc tách nghĩa vụ và soạn nội dung việc để người phụ trách duyệt. Nghĩa vụ nào áp dụng cho bạn do quy tắc cố định và con người quyết định.",
    },
  },
  cuoi: {
    tieuDe: "Xem nghĩa vụ nào áp dụng cho doanh nghiệp bạn, kèm điều khoản căn cứ.",
    nut: "Khai hồ sơ doanh nghiệp",
  },
  chan: {
    ten: "Veritax",
    team: "Team THE TANK",
    dangNhap: "Đăng nhập",
    dangKy: "Đăng ký",
  },
} as const;
