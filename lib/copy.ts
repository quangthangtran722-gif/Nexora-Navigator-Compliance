/*
 * CHỮ HIỂN THỊ TRÊN GIAO DIỆN — một chỗ duy nhất (nexora-wording-v1.md).
 * Đổi chữ ở đây là đổi cả app. Không viết thuật ngữ nội bộ (diagnostic, entity, chunk, pipeline, rule engine, AI)
 * ra giao diện; ngoại lệ duy nhất: mục "Chi tiết kỹ thuật" ở Lịch sử xử lý.
 * Chữ đến từ dữ liệu (tên văn bản, tên nghĩa vụ, email…) KHÔNG sửa ở giao diện (wording mục 6).
 */

export const COPY = {
  brand: "Veritax",

  /* ---------- Vai trò & khung chung (mục 3.1, 4) ---------- */
  role: {
    customerBadge: "Phụ trách tuân thủ",
    curatorBadge: "Chuyên viên pháp lý",
    curatorCrumb: "Quản trị", // breadcrumb phía Nexora: "Quản trị › Tên trang"
  },
  shell: {
    theme: "Giao diện",
    themeLight: "Sáng",
    themeDark: "Tối",
    themeSystem: "Theo máy",
    signOut: "Đăng xuất",
    home: "Veritax Compliance Navigator — về trang chủ",
    toggleSidebar: "Thu gọn / mở thanh bên",
  },

  /* ---------- Tên trang + mô tả (mục 3, 4). title cũng là tên menu ---------- */
  page: {
    tongQuan: { title: "Tổng quan", description: "Tình hình tuân thủ của công ty theo các lĩnh vực bạn đang theo dõi." },
    xacNhan: {
      title: "Xác nhận nghĩa vụ",
      description: "Xác nhận nghĩa vụ nào thật sự liên quan để giao cho phòng ban phụ trách.",
    },
    thongBao: { title: "Thông báo", description: "Nghĩa vụ mới cần bạn xác nhận và những thông tin cần bổ sung." },
    hoSo: {
      title: "Hồ sơ doanh nghiệp", // menu + tiêu đề khi đã hoàn tất
      titleSetup: "Thiết lập hồ sơ doanh nghiệp", // tiêu đề khi chưa hoàn tất
      description: "Thông tin càng đầy đủ, Veritax càng xác định chính xác nghĩa vụ áp dụng cho công ty bạn.",
    },
    nhapVanBan: { title: "Nhập văn bản", description: "Thêm văn bản pháp luật mới vào thư viện dùng chung cho mọi khách hàng." },
    kiemDuyet: { title: "Kiểm duyệt văn bản", description: "Đối chiếu nội dung trích xuất với văn bản gốc trước khi đưa vào thư viện." },
    thuVien: { title: "Thư viện pháp lý", description: "Các mục đã kiểm duyệt, dùng để xác định nghĩa vụ cho khách hàng." },
    capNhat: { title: "Cập nhật khách hàng", description: "Đối chiếu lại hồ sơ khách hàng sau khi thư viện có văn bản mới." },
    lichSu: { title: "Lịch sử xử lý", description: "Các lần trích xuất và cập nhật đã chạy." },
    login: { title: "Đăng nhập" },
    dangKy: { title: "Đăng ký doanh nghiệp" },
  },

  /* ---------- Trạng thái (bảng thuật ngữ mục 2) ---------- */
  status: {
    apDung: { ap_dung: "Đang áp dụng", sap_ap_dung: "Sắp có hiệu lực", chua_du_thong_tin: "Cần bổ sung thông tin", khong_ap_dung: "Không áp dụng" },
    // Phía doanh nghiệp: xác nhận nghĩa vụ
    xacNhan: { cho_duyet: "Chờ xác nhận", da_duyet: "Đã giao việc", tu_choi: "Không liên quan" },
    // Phía chuyên viên: kiểm duyệt mục trích xuất
    kiemDuyet: { cho_duyet: "Chờ duyệt", da_duyet: "Đã duyệt", tu_choi: "Từ chối" },
    phan: { cho_xu_ly: "Chờ xử lý", dang_xu_ly: "Đang trích xuất", da_trich_xuat: "Chờ kiểm duyệt", hoan_tat: "Hoàn tất", loi: "Lỗi" },
    lanChay: { cho_xu_ly: "Chờ xử lý", dang_xu_ly: "Đang chạy", hoan_tat: "Hoàn tất", loi: "Lỗi" },
    buocXuLy: { extract_entities: "Trích xuất văn bản", filter_domain: "Đối chiếu hồ sơ", generate_diagnostic: "Tạo việc cần làm" },
    vanBan: { draft: "Bản nháp", active: "Đang hiệu lực", replaced: "Đã bị thay thế" },
  },

  /* ---------- Thuật ngữ dùng lại ---------- */
  term: {
    nghiaVu: "nghĩa vụ",
    viecCanLam: "Việc cần làm",
    canCu: "Căn cứ pháp lý",
    viSao: "Vì sao áp dụng cho công ty bạn",
    mucTrichXuat: "mục",
    phan: "Phần", // "Phần 1 · Điều 1–3"
    dieuKien: "Điều kiện áp dụng",
    tomTat: "Tóm tắt",
    trichNguyenVan: "Trích nguyên văn",
    // Tiêu đề Điều cạnh căn cứ (BAN_GIAO_UI_NGOC mục d): so = entity.so_dieu, tieuDe = van_ban_chunks.tieu_de, giữ nguyên văn
    tieuDeDieu: (so: number, tieuDe: string) => `Điều ${so}. ${tieuDe}`,
    // Nút mở/đóng nguyên văn Điều (van_ban_chunks.noi_dung) cạnh căn cứ — chủ repo duyệt 14/12; một nhãn cho cả mở/đóng.
    // Không ghi "toàn văn": VBHN 113 mỗi Điều chỉ nạp một số khoản. khoan = phần "khoản …" trong dieu_khoan_range của chunk
    // (vd "khoản 1; 3; 4"); null khi chunk là cả Điều
    xemNguyenVanDieu: (so: number, khoan?: string | null) => (khoan ? `Xem nguyên văn Điều ${so} (${khoan})` : `Xem nguyên văn Điều ${so}`),
    hetHieuLuc: "Không áp dụng cho công ty bạn",
    lienKet: "Liên kết", // quan hệ giữa các mục trích xuất (vd chế tài của, áp dụng cho)
    chuaCoLienKet: "Chưa có liên kết nào.",
    ketQuaTrichXuat: (soMuc: number, soLienKet: number, soCanhBao: number) => `${soMuc} mục trích xuất · ${soLienKet} liên kết · ${soCanhBao} cảnh báo`,
  },

  /* ---------- Nút dùng chung ---------- */
  action: {
    retry: "Thử lại",
    cancel: "Huỷ",
    back: "Quay lại",
    next: "Tiếp tục",
    viewAll: "Xem tất cả",
    xacNhanGiao: "Xác nhận & giao việc",
    khongLienQuan: "Không liên quan",
    taoViec: "Tạo việc cần làm",
    capNhatTatCa: "Cập nhật tất cả",
    capNhatKhach: "Cập nhật khách hàng này",
    xemLichSu: "Xem lịch sử xử lý",
    hoanTatHoSo: "Hoàn tất & kiểm tra nghĩa vụ",
    xemXacNhan: "Xem và xác nhận nghĩa vụ",
    traLoi: "Trả lời",
    luu: "Lưu thông tin",
  },

  /* ---------- Dòng nhắc nội dung tạo tự động (mục 1 — chỉ dòng này) ---------- */
  autoContentNotice: "Nội dung gợi ý được tạo tự động. Vui lòng kiểm tra trước khi xác nhận.",

  /* ---------- Trạng thái rỗng / đang tải / lỗi (mục 5) ---------- */
  state: {
    noObligations: "Chưa có nghĩa vụ nào cần xác nhận.",
    noNotifications: "Bạn đã xem hết thông báo.",
    loading: "Đang tải…",
    matching: "Đang đối chiếu hồ sơ…",
    loadError: "Không tải được dữ liệu. Vui lòng thử lại.",
    saveError: "Chưa lưu được thay đổi. Vui lòng thử lại.",
    sessionExpired: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    forbidden: "Tài khoản của bạn không có quyền thực hiện thao tác này.",
    conflict: "Mục này vừa được cập nhật ở nơi khác. Đã tải lại dữ liệu mới nhất.",
    busy: "Đang có nhiều yêu cầu. Vui lòng thử lại sau khoảng 1 phút.",
    notFound: "Không tìm thấy mục này. Tải lại trang để xem bản mới nhất.",
    noAccessPage: "Tài khoản này không mở được trang này.",
  },
} as const;

/* ---------- Trang Xác nhận nghĩa vụ (mục 3.3) ---------- */
export const XAC_NHAN = {
  dem: (cho: number, da: number, tuChoi: number) => `${cho} chờ xác nhận · ${da} đã giao việc · ${tuChoi} không liên quan`,
  locTatCa: "Mọi trạng thái",
  giaoCho: "Giao cho",
  ghiChu: "Ghi chú cho phòng ban (không bắt buộc)",
  phongRong: "chưa có nghĩa vụ nào",
  khongKhopLoc: "không có nghĩa vụ khớp bộ lọc",
  canBoSung: (n: number) => `Cần bổ sung thông tin (${n})`,
  chuaGanPhong: "Chưa gắn phòng",
  chonPhong: "Chọn phòng ban",
  mucThue: {
    tieuDe: "Mức thuế suất áp dụng cho công ty",
    moTa: "Mức thuế theo hồ sơ hiện tại. Không phải việc cần làm nên không giao cho phòng ban.",
  },
  choTraLoi: "Đang chờ bạn bổ sung thông tin ở đầu trang.",
  choTraLoiLink: "Trả lời ngay",
  chuaCoViec: "Nghĩa vụ này chưa có việc cần làm. Bấm “Tạo việc cần làm” để Veritax gợi ý.",
  hetHieuLuc: "Sau lần cập nhật gần nhất, nghĩa vụ này không còn áp dụng cho công ty.",
  ghiChuDaXacNhan: (s: string) => `Ghi chú khi xác nhận: ${s}`,
  dialog: {
    title: "Đánh dấu không liên quan?",
    body: "Nghĩa vụ này sẽ không được giao cho phòng ban nào.",
    confirm: "Đánh dấu không liên quan",
  },
  ketQuaMoi: (ten: string, trangThai: string) => `${ten}: kết quả mới — ${trangThai}.`,
  daLuuTraLoi: (ten: string) => `${ten}: đã lưu câu trả lời.`,
} as const;

/* ---------- "Vì sao áp dụng" — đọc dấu vết kết luận S9 (lib/pipeline/giaiThich.ts) ---------- */
// Chỉ thuật lại kết luận và điều kiện đã dùng; không câu nào khuyên làm gì.
export const VI_SAO = {
  tieuDeKhong: "Vì sao không áp dụng cho công ty bạn",
  theoDoi: (linhVuc: string) => `Công ty đang theo dõi lĩnh vực ${linhVuc}`,
  theoDoiChung: "Nghĩa vụ thuộc lĩnh vực công ty đang theo dõi",
  dapUng: " và hồ sơ đáp ứng các điều kiện bên dưới",
  coHieuLucTu: (ngay: string) => `Nghĩa vụ có hiệu lực từ ${ngay}.`,
  seCoHieuLucTu: (ngay: string) => `Nghĩa vụ sẽ có hiệu lực từ ${ngay}.`,
  ngoaiLinhVuc: (linhVuc: string) => `Nghĩa vụ thuộc lĩnh vực ${linhVuc} mà công ty hiện không theo dõi.`,
  linhVucKhac: "khác",
  hetHieuLuc: "Quy định này không còn hiệu lực tại ngày đối chiếu.",
  dieuKienKhongThoa: "Hồ sơ của công ty không đáp ứng điều kiện của nghĩa vụ này.",
  biNgoaiLeBacBo: "Hồ sơ đáp ứng điều kiện của nghĩa vụ, nhưng thuộc trường hợp loại trừ dưới đây.",
  biThayThe: "Hồ sơ thuộc trường hợp văn bản quy định nghĩa vụ khác thay cho nghĩa vụ này.",
  ngoaiLe: "Trường hợp loại trừ",
  thayBang: "Nghĩa vụ thay thế",
  doiTuong: (ten: string) => `Đối tượng: ${ten}`,
  ketQua: { dat: "Đáp ứng", khongDat: "Không đáp ứng", chuaXacDinh: "Chưa xác định" },
} as const;

/* ---------- Thông báo (mục 3.4) ---------- */
export const THONG_BAO = {
  loc: { all: "Tất cả", unread: "Chưa đọc", read: "Đã đọc" },
  nhom: {
    cho_duyet: { title: "Cần xác nhận", subtitle: "Nghĩa vụ mới cần bạn xác nhận trước khi giao phòng ban", empty: "không có nghĩa vụ nào" },
    hoi_bo_sung: { title: "Cần bổ sung thông tin", subtitle: "Veritax cần thêm thông tin hồ sơ để xác định nghĩa vụ", empty: "không có yêu cầu nào" },
    da_giao: { title: "Đã giao việc", subtitle: "Nghĩa vụ đã xác nhận và giao xuống phòng ban", empty: "chưa giao việc nào" },
  },
  khongKhopLoc: "không có thông báo khớp bộ lọc",
  chuaDoc: "chưa đọc",
  thongBao: "thông báo",
  cauHoi: (s: string) => `Câu hỏi: ${s}`,
  giaoCho: (phong: string) => `Giao cho ${phong}`,
} as const;

/* ---------- Tổng quan (mục 3.2) ---------- */
export const TONG_QUAN = {
  xemHoSo: (da: number, tong: number) => `Xem hồ sơ doanh nghiệp (${da}/${tong} thông tin)`,
  // Ngành, quy mô rỗng thì bỏ phần đó (form không còn hỏi hai trường này, HE_THONG §9.2)
  dongPhu: (nganh: string, quyMo: string, soPhong: number, linhVuc: string) =>
    [nganh, quyMo && `Quy mô ${quyMo}`, `${soPhong} phòng ban`, `Theo dõi: ${linhVuc}`].filter(Boolean).join(" · "),
  chuaKhai: "chưa khai",
  // Mức thuế không phải nghĩa vụ: nêu riêng để khớp ô đếm "Cần bổ sung thông tin" (chỉ đếm nghĩa vụ)
  canBoSung: (nghiaVu: number, mucThue = 0) =>
    mucThue > 0
      ? `Cần bổ sung thông tin để xác định: ${nghiaVu} nghĩa vụ · ${mucThue} mức thuế.`
      : `Có ${nghiaVu} nghĩa vụ cần bổ sung thông tin để xác định.`,
  kpi: {
    apDung: "Nghĩa vụ đang áp dụng",
    apDungPhu: (cho: number, da: number) => `${cho} chờ xác nhận · ${da} đã giao việc`,
    sap: "Sắp có hiệu lực",
    canBoSung: "Cần bổ sung thông tin",
    canBoSungPhu: "Trả lời ở trang Xác nhận nghĩa vụ",
    hoSo: "Mức hoàn thiện hồ sơ",
    hoSoPhu: (da: number, tong: number) => `${da}/${tong} thông tin đã điền`,
  },
  // Dòng phụ dưới con số chính (thay 3 thẻ KPI cũ hay hiện 0)
  phu: { sap: "sắp có hiệu lực", canBoSung: "cần bổ sung thông tin" },
  dem: { apDung: "áp dụng", cho: "chờ xác nhận", da: "đã giao" },
  bieuDo: "Phân bổ nghĩa vụ theo trạng thái",
  bieuDoRong: "Chưa có nghĩa vụ nào được xác định cho công ty.",
  theoPhong: "Theo phòng ban",
  cot: { phong: "Phòng ban", apDung: "Đang áp dụng", sap: "Sắp có hiệu lực", canBoSung: "Cần bổ sung thông tin", cho: "Chờ xác nhận", da: "Đã giao việc" },
  moi7Ngay: "Mới trong 7 ngày qua",
  moi7NgayRong: "Không có nghĩa vụ mới trong 7 ngày qua.",
  moiCapNhat: "Mới cập nhật",
} as const;

/* ---------- Câu hỏi hồ sơ (form đăng ký + cần bổ sung thông tin) ---------- */
export const CAU_HOI = {
  co: "Có",
  khong: "Không",
  chonMot: "Chọn 1 phương án",
  trong: { khong_chac: "Không chắc", khong_muon_tra_loi: "Không muốn trả lời" },
  canCu: (s: string) => `Cần cho: ${s}`,
  tieuDe: "Trả lời để xác định nghĩa vụ",
  moTa: "Mỗi câu dùng cho mọi nghĩa vụ ghi ở dòng “Cần cho”. Để trống thì các nghĩa vụ đó vẫn cần bổ sung thông tin.",
  luu: "Lưu câu trả lời",
  daLuu: "Đã lưu câu trả lời.",
  daCapNhat: (n: number, con: number) => `Đã đối chiếu lại ${n} nghĩa vụ, còn ${con} nghĩa vụ cần bổ sung thông tin.`,
  luuNhungChuaDoiChieu: "Câu trả lời đã lưu nhưng chưa đối chiếu lại được.",
  // Lý do không hỏi được công ty
  lyDo: {
    thu_vien_chua_du: "Thư viện pháp lý chưa đủ căn cứ để kết luận",
    can_chuyen_mon: "Cần người có chuyên môn xem xét",
    ho_so_thieu: "Hồ sơ còn thiếu thông tin",
  },
  khongHoi: "Thiếu một thông tin mà hồ sơ hiện không hỏi",
} as const;

/* ---------- Hồ sơ doanh nghiệp (mục 3.5) ---------- */
export const HO_SO = {
  buoc: ["Thông tin công ty", "Lĩnh vực theo dõi", "Đặc điểm hoạt động", "Phòng ban & người phụ trách"] as const,
  buocSo: (i: number, tong: number, ten: string) => `Bước ${i}/${tong} — ${ten}`,
  tenCongTy: "Tên công ty",
  tenCongTyPh: "Tên đầy đủ theo giấy chứng nhận đăng ký doanh nghiệp",
  nganh: "Ngành kinh doanh",
  nganhPh: "Chọn ngành",
  quyMo: "Quy mô doanh nghiệp",
  chuaChon: "Chưa chọn",
  linhVucHoi: "Công ty cần theo dõi quy định thuộc lĩnh vực nào?",
  dacDiemMoTa: "Trả lời để xác định nghĩa vụ áp dụng cho công ty. Chưa rõ thì chọn “Không chắc”.",
  dacDiemRong: "Chưa có quy định nào trong thư viện cần thêm thông tin ở bước này. Bấm tiếp tục để khai phòng ban.",
  phongMoTa: "Đặt tên phòng ban theo cách công ty đang gọi; chọn loại phòng ban để Veritax giao việc đúng nơi.",
  tenPhong: "Tên phòng ban",
  loaiPhong: "Loại phòng ban",
  emailPhong: "Email trưởng phòng",
  khongBatBuoc: "Không bắt buộc",
  themPhong: "Thêm phòng ban",
  xoaPhong: (i: number) => `Xoá phòng ban ${i}`,
  dangLuu: "Đang lưu…",
  // Đăng ký doanh nghiệp mới (tài khoản chưa gắn công ty)
  mst: "Mã số thuế",
  mstHint: "Không bắt buộc · 10 số, chi nhánh thêm -3 số",
  loaiPhongTuNhan: "Tự nhận diện theo tên phòng",
  phongMoTaDangKy: "Đặt tên phòng ban theo cách công ty đang gọi. Veritax tự nhận diện loại phòng từ tên; nếu không nhận ra, bạn chọn giúp loại phòng ban.",
  loi: {
    chung: "Một số thông tin chưa hợp lệ — xem các ô được đánh dấu.",
    tenCongTy: "Nhập tên công ty",
    mstSai: "Mã số thuế gồm 10 số, chi nhánh thêm -3 số (vd 0312345678-001)",
    mstDaDangKy: "Mã số thuế này đã được đăng ký. Nếu đây là công ty của bạn, hãy liên hệ Veritax để được cấp quyền.",
    linhVuc: "Chọn ít nhất 1 lĩnh vực",
    thuocTinh: "Câu trả lời chưa hợp lệ — vui lòng chọn lại.",
    tenPhong: "Nhập tên phòng ban",
    tenPhongTrung: "Tên phòng ban bị trùng",
    loaiPhong: "Veritax chưa nhận ra loại phòng này — hãy chọn loại phòng ban.",
    email: "Email không hợp lệ",
    phongBan: "Thêm ít nhất 1 phòng ban",
    khac: "Thông tin chưa hợp lệ",
  },
  // Màn đang đối chiếu (thay spinner): văn bản → bộ lọc → phòng ban
  doiChieu: {
    dang: "Đang đối chiếu hồ sơ",
    xong: "Đối chiếu xong",
    moTa: "Mỗi điều khoản được so với hồ sơ của công ty và nhận một trong ba kết luận: áp dụng thì giao về phòng ban phụ trách, không áp dụng thì bỏ qua, chưa đủ căn cứ thì xếp vào cần bổ sung thông tin. Có thể mất tới 1 phút, đừng đóng trang.",
    vanBan: "Văn bản",
    vanBanMacDinh: ["108/2025/QH15", "113/VBHN-VPQH"],
    hoSo: "Hồ sơ công ty",
    boLoc: "Điều kiện",
    phongBan: "Phòng ban",
    dem: "nghĩa vụ áp dụng cho công ty",
    traLoi: (n: number) => `${n} câu trả lời`,
  },
  ketQua: {
    title: "Hồ sơ đã sẵn sàng",
    body: (soVanBan: number, soNghiaVu: number) =>
      `Veritax đã đối chiếu hồ sơ của bạn với ${soVanBan} văn bản đang có hiệu lực và tìm thấy ${soNghiaVu} nghĩa vụ có thể áp dụng.`,
    chuaCoVanBan: "Thư viện chưa có văn bản đang có hiệu lực để đối chiếu. Hồ sơ của công ty đã được lưu.",
    chuaDoiChieu: "Hồ sơ đã được lưu nhưng chưa đối chiếu xong. Bạn thử đối chiếu lại sau ít phút.",
    doiChieuLai: "Đối chiếu lại",
    thieuPhong: (n: number) => `${n} nghĩa vụ chưa có phòng ban nhận.`,
    thongKe: "Kết quả đối chiếu",
    phanBo: "Phân bổ theo phòng ban",
    phanBoPhu: "Mọi phòng ban trong hồ sơ, kể cả phòng chưa có nghĩa vụ",
    soViec: (n: number) => `${n} nghĩa vụ`,
    khongCoViec: "Chưa có nghĩa vụ",
    dieu: (so: number) => `Điều ${so}`,
    canBoSungMoTa: (n: number) => `${n} nghĩa vụ cần thêm thông tin để Veritax kết luận có áp dụng cho công ty bạn hay không.`,
    canTraLoi: "Cần trả lời:",
    traLoiNgay: "Trả lời ngay",
    suaHoSo: "Sửa hồ sơ",
  },
} as const;

/* ---------- Đăng nhập / đăng ký (brief mục 5.10) ---------- */
export const AUTH = {
  tagline: "Biết nghĩa vụ pháp luật nào áp dụng cho doanh nghiệp bạn và phòng nào phải làm",
  email: "Email",
  matKhau: "Mật khẩu",
  login: {
    title: "Đăng nhập",
    moTa: "Dùng tài khoản Veritax của bạn.",
    nut: "Đăng nhập",
    dangGui: "Đang đăng nhập…",
    sai: "Email hoặc mật khẩu không đúng.",
    loi: "Chưa đăng nhập được. Vui lòng thử lại.",
    chuaCoTk: "Doanh nghiệp chưa dùng Veritax?",
    linkDangKy: "Đăng ký doanh nghiệp",
  },
  dangKy: {
    title: "Đăng ký doanh nghiệp",
    moTa: "Tạo tài khoản cho người phụ trách tuân thủ. Bước sau bạn thiết lập hồ sơ doanh nghiệp.",
    nhapLai: "Nhập lại mật khẩu",
    matKhauHint: "Ít nhất 8 ký tự",
    nut: "Tạo tài khoản",
    dangGui: "Đang tạo tài khoản…",
    daCoTk: "Đã có tài khoản?",
    linkDangNhap: "Đăng nhập",
    loi: {
      email: "Email không hợp lệ",
      matKhauNgan: "Mật khẩu cần ít nhất 8 ký tự",
      khongKhop: "Hai mật khẩu chưa khớp",
      daTonTai: "Email này đã có tài khoản.",
      daTonTaiLink: "Đăng nhập bằng email này",
      dongDangKy: "Veritax chưa mở đăng ký tự do. Vui lòng liên hệ Veritax để được cấp tài khoản.",
      matKhauYeu: "Mật khẩu chưa đạt yêu cầu.", // quy tắc mật khẩu cấu hình ở Supabase Dashboard, repo không có — không ghi quy tắc cụ thể
      chung: "Chưa tạo được tài khoản. Vui lòng thử lại.",
    },
    xacNhanEmail: {
      title: "Kiểm tra hộp thư của bạn",
      body: (email: string) => `Veritax đã gửi email xác nhận tới ${email}. Mở email và bấm liên kết xác nhận, sau đó đăng nhập để thiết lập hồ sơ doanh nghiệp.`,
    },
  },
  dangDoiChieu: {
    title: "Đang đối chiếu hồ sơ…",
    body: "Veritax đang so hồ sơ của bạn với các văn bản đang có hiệu lực. Việc này có thể mất tới 1 phút — vui lòng không đóng trang.",
  },
} as const;

/* ---------- Trang lỗi chung (app/error.tsx) ---------- */
export const LOI_TRANG = {
  title: "Trang này đang gặp lỗi",
  body: "Bấm Thử lại. Nếu vẫn lỗi, quay về trang chủ.",
  veTrangChu: "Về trang chủ",
} as const;
