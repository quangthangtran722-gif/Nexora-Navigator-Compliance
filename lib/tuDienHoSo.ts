// Từ điển hồ sơ v1 — 9 trường, chốt 21/11 (HE_THONG_DA_CHOT nhật ký #19). NGUỒN SỰ THẬT DUY NHẤT của từ điển: migration 010
// nạp đúng danh sách này (test tests/tuDienHoSo.test.ts so khớp), form sinh câu hỏi lúc chạy từ thư viện đã duyệt (HS1, HS2),
// S9 đọc `ma_ngay` để lấy ngày sự kiện. Không thêm trường sau ngày chốt: điều kiện cần trường khác → C6 + `truong_ngoai_tu_dien`.
// Ba trường ngày đi kèm câu sự kiện (`ma_ngay`) không tính vào 9 trường.
import type { DieuKienMayDoc } from "./pipeline/ruleEngine.ts";

export type KieuTruong = "boolean" | "text" | "text_array" | "date";
export type TruongHoSo = {
  ma: string;
  cau_hoi: string;
  kieu: KieuTruong;
  lua_chon: { gia_tri: string; nhan: string }[] | null;
  phan: 1 | 2; // 1 = hỏi khi đăng ký; 2 = chỉ qua hỏi bổ sung khi S9 cần
  tang: "T0" | "T1" | "T2" | "T3";
  hien_khi: DieuKienMayDoc | null; // cùng định dạng điều kiện máy đọc, lọc bằng evaluateCondition
  ma_ngay: string | null; // trường ngày đi kèm (câu sự kiện)
};

const LA_CTCP: DieuKienMayDoc = { thuoc_tinh: "loai_hinh_doanh_nghiep", toan_tu: "eq", gia_tri: "co_phan" };

export const TU_DIEN_HO_SO_V1: readonly TruongHoSo[] = [
  {
    ma: "loai_hinh_doanh_nghiep", cau_hoi: "Loại hình doanh nghiệp", kieu: "text", phan: 1, tang: "T0", hien_khi: null, ma_ngay: null,
    lua_chon: [
      { gia_tri: "tnhh_1tv", nhan: "Công ty TNHH một thành viên" },
      { gia_tri: "tnhh_2tv_tro_len", nhan: "Công ty TNHH hai thành viên trở lên" },
      { gia_tri: "co_phan", nhan: "Công ty cổ phần" },
      { gia_tri: "hop_danh", nhan: "Công ty hợp danh" },
      { gia_tri: "tu_nhan", nhan: "Doanh nghiệp tư nhân" },
    ],
  },
  {
    ma: "niem_yet", cau_hoi: "Cổ phiếu của công ty có niêm yết hoặc đăng ký giao dịch chứng khoán không?", kieu: "boolean",
    phan: 1, tang: "T0", hien_khi: LA_CTCP, ma_ngay: null, lua_chon: null,
  },
  {
    ma: "phuong_phap_tinh_thue_tndn", cau_hoi: "Doanh nghiệp nộp thuế thu nhập doanh nghiệp theo phương pháp nào?", kieu: "text",
    phan: 1, tang: "T2", hien_khi: null, ma_ngay: null,
    lua_chon: [
      { gia_tri: "ke_khai", nhan: "Kê khai (thu nhập tính thuế × thuế suất)" },
      { gia_tri: "ty_le_tren_doanh_thu", nhan: "Tỷ lệ % trên doanh thu" },
    ],
  },
  {
    ma: "ky_tinh_thue_tndn", cau_hoi: "Kỳ tính thuế thu nhập doanh nghiệp", kieu: "text", phan: 1, tang: "T2", hien_khi: null, ma_ngay: null,
    lua_chon: [
      { gia_tri: "nam_duong_lich", nhan: "Năm dương lịch" },
      { gia_tri: "nam_tai_chinh_khac", nhan: "Năm tài chính khác năm dương lịch" },
    ],
  },
  {
    ma: "khoang_doanh_thu_ky_truoc", cau_hoi: "Tổng doanh thu của kỳ tính thuế thu nhập doanh nghiệp trước liền kề", kieu: "text",
    phan: 2, tang: "T1", hien_khi: null, ma_ngay: null,
    lua_chon: [
      { gia_tri: "den_3_ty", nhan: "Không quá 3 tỷ đồng" },
      { gia_tri: "tren_3_den_50_ty", nhan: "Trên 3 tỷ đến 50 tỷ đồng" },
      { gia_tri: "tren_50_ty", nhan: "Trên 50 tỷ đồng" },
      { gia_tri: "chua_co_ky_truoc", nhan: "Chưa có kỳ tính thuế trước" },
    ],
  },
  {
    ma: "nhom_thu_nhap_tndn_d18k3", cau_hoi: "Doanh nghiệp có thu nhập thuộc nhóm nào dưới đây?", kieu: "text_array",
    phan: 2, tang: "T3", ma_ngay: null,
    hien_khi: { thuoc_tinh: "khoang_doanh_thu_ky_truoc", toan_tu: "in", gia_tri: ["den_3_ty", "tren_3_den_50_ty"] },
    lua_chon: [
      { gia_tri: "diem_a", nhan: "Chuyển nhượng vốn, quyền góp vốn, bất động sản, dự án đầu tư" },
      { gia_tri: "diem_b", nhan: "Tìm kiếm, thăm dò, khai thác dầu khí, tài nguyên quý hiếm, khoáng sản" },
      { gia_tri: "diem_c", nhan: "Trò chơi điện tử trên mạng; hàng hóa, dịch vụ chịu thuế tiêu thụ đặc biệt" },
      { gia_tri: "khong_co", nhan: "Không có thu nhập nào ở trên" },
    ],
  },
  {
    ma: "doi_thong_tin_dang_ky", cau_hoi: "Doanh nghiệp có thay đổi ngành, nghề hoặc nội dung đăng ký doanh nghiệp không?", kieu: "boolean",
    phan: 2, tang: "T3", hien_khi: null, ma_ngay: "ngay_doi_thong_tin_dang_ky", lua_chon: null,
  },
  {
    ma: "doi_co_dong_ndt_nuoc_ngoai", cau_hoi: "Công ty có thay đổi cổ đông là nhà đầu tư nước ngoài không?", kieu: "boolean",
    phan: 2, tang: "T3", hien_khi: LA_CTCP, ma_ngay: "ngay_doi_co_dong_ndt_nuoc_ngoai", lua_chon: null,
  },
  {
    ma: "chuyen_nhuong_von", cau_hoi: "Doanh nghiệp có chuyển nhượng hoặc nhận chuyển nhượng vốn, dự án đầu tư không?", kieu: "boolean",
    phan: 2, tang: "T3", hien_khi: null, ma_ngay: "ngay_chuyen_nhuong_von", lua_chon: null,
  },
];

export const TRUONG_NGAY_V1: readonly string[] = TU_DIEN_HO_SO_V1.flatMap((t) => (t.ma_ngay ? [t.ma_ngay] : []));

// Trường sự kiện → trường ngày đi kèm (S9 dùng cho thời hạn: nguyên văn + ngày sự kiện, không tự tính ngày hạn)
export const MA_NGAY_THEO_TRUONG: Readonly<Record<string, string>> = Object.fromEntries(
  TU_DIEN_HO_SO_V1.flatMap((t) => (t.ma_ngay ? [[t.ma, t.ma_ngay]] : [])),
);
