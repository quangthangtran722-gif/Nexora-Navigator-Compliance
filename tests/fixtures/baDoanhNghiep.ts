// Bộ hồi quy chính của S9: thư viện §10.2 (L1, L2, L3, T1, N1, N2, N3, X3, K4) + hồ sơ A / B / C §10.1, ngày đánh giá
// 08/11/2026 (docs/mis/HE_THONG_DA_CHOT.md §10). Hồ sơ minh họa, không phải doanh nghiệp thật. Trường theo từ điển v1 (#19).
import type { CanhNghiaVu, EntityThuVien, NghiaVuQuet, ThuocTinhKhachHang } from "../../lib/pipeline/ruleEngine.ts";

export const NGAY_DANH_GIA = "2026-11-08";

const ent = (id: string, loai_entity: string, x: Partial<EntityThuVien> = {}): EntityThuVien => ({
  id, ten_entity: id, loai_entity, trang_thai_duyet: "da_duyet", pham_vi: null, ma_dieu_kien: null, dieu_kien_may_doc: null,
  khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null, ...x,
});

export const ENTITIES: EntityThuVien[] = [
  ent("ct_doanh_nghiep", "chu_the", { pham_vi: "chung", ma_dieu_kien: "C0" }),
  ent("dk_doi_dang_ky", "dieu_kien", { ma_dieu_kien: "C3", dieu_kien_may_doc: { thuoc_tinh: "doi_thong_tin_dang_ky", toan_tu: "eq", gia_tri: true } }),
  ent("ct_cong_ty_co_phan", "chu_the", { pham_vi: "co_dieu_kien", ma_dieu_kien: "C2", dieu_kien_may_doc: { thuoc_tinh: "loai_hinh_doanh_nghiep", toan_tu: "eq", gia_tri: "co_phan" } }),
  ent("dk_doi_co_dong_nn", "dieu_kien", { ma_dieu_kien: "C3", dieu_kien_may_doc: { thuoc_tinh: "doi_co_dong_ndt_nuoc_ngoai", toan_tu: "eq", gia_tri: true } }),
  ent("dk_nam_tai_chinh", "dieu_kien", { ma_dieu_kien: "C3", dieu_kien_may_doc: { thuoc_tinh: "ky_tinh_thue_tndn", toan_tu: "eq", gia_tri: "nam_tai_chinh_khac" } }),
  ent("ng_den_3_ty", "nguong", { ma_dieu_kien: "C1", dieu_kien_may_doc: { thuoc_tinh: "khoang_doanh_thu_ky_truoc", toan_tu: "eq", gia_tri: "den_3_ty" } }),
  ent("ng_3_den_50_ty", "nguong", { ma_dieu_kien: "C1", dieu_kien_may_doc: { thuoc_tinh: "khoang_doanh_thu_ky_truoc", toan_tu: "eq", gia_tri: "tren_3_den_50_ty" } }),
  ent("ng_den_50_ty", "nguong", { ma_dieu_kien: "C1", dieu_kien_may_doc: { thuoc_tinh: "khoang_doanh_thu_ky_truoc", toan_tu: "in", gia_tri: ["den_3_ty", "tren_3_den_50_ty"] } }),
  ent("dk_tro_choi_dien_tu", "dieu_kien", { ma_dieu_kien: "C3", dieu_kien_may_doc: { thuoc_tinh: "nhom_thu_nhap_tndn_d18k3", toan_tu: "contains", gia_tri: "diem_c" } }),
  ent("K4", "dieu_kien", { ma_dieu_kien: "C6", khong_hinh_thuc_hoa: true }), // Đ18 k4: quan hệ liên kết — T4, không hỏi
  // nghĩa vụ ngoại lệ X3 cũng là một entity của thư viện (đầu nguồn cạnh ngoại lệ)
  ...["L1", "L2", "L3", "T1", "N1", "N2", "N3", "X3"].map((id) => ent(id, "hanh_vi")),
];

const TNDN = { domain: "thue", ngayHieuLuc: "2025-10-01", ngayHetHieuLuc: null };
const LDN = { domain: "doanh_nghiep", ngayHieuLuc: "2021-01-01", ngayHetHieuLuc: null };
export const NGHIA_VU: (NghiaVuQuet & { primary_departments: string[] })[] = [
  { id: "L1", ...LDN, phamVi: "chung", primary_departments: ["ban_giam_doc", "van_hanh"] },
  { id: "L2", ...LDN, phamVi: "co_dieu_kien", primary_departments: ["ban_giam_doc", "van_hanh"] },
  { id: "L3", ...LDN, phamVi: "co_dieu_kien", primary_departments: ["ban_giam_doc"] },
  { id: "T1", ...TNDN, phamVi: "co_dieu_kien", primary_departments: ["ke_toan"] },
  { id: "N1", ...TNDN, phamVi: "chung", primary_departments: ["ke_toan"] },
  { id: "N2", ...TNDN, phamVi: "co_dieu_kien", primary_departments: ["ke_toan"] },
  { id: "N3", ...TNDN, phamVi: "co_dieu_kien", primary_departments: ["ke_toan"] },
  { id: "X3", ...TNDN, phamVi: "co_dieu_kien", primary_departments: ["ke_toan"] },
];

const c = (hanh_vi_id: string, entity_id: string, loai_canh: CanhNghiaVu["loai_canh"], chi_mot_phan = false): CanhNghiaVu =>
  ({ hanh_vi_id, entity_id, loai_canh, canh_trang_thai_duyet: "da_duyet", chi_mot_phan });

export const CANH: CanhNghiaVu[] = [
  c("L1", "ct_doanh_nghiep", "ap_dung_cho"),
  c("L2", "ct_doanh_nghiep", "ap_dung_cho"), c("L2", "dk_doi_dang_ky", "dieu_kien"),
  c("L3", "ct_cong_ty_co_phan", "ap_dung_cho"), c("L3", "dk_doi_co_dong_nn", "dieu_kien"),
  c("T1", "ct_doanh_nghiep", "ap_dung_cho"), c("T1", "dk_nam_tai_chinh", "dieu_kien"),
  c("N1", "ct_doanh_nghiep", "ap_dung_cho"),
  c("N1", "N2", "ngoai_le_thay_the"), c("N1", "N3", "ngoai_le_thay_the"),
  c("N2", "ct_doanh_nghiep", "ap_dung_cho"), c("N2", "ng_den_3_ty", "dieu_kien"),
  c("N3", "ct_doanh_nghiep", "ap_dung_cho"), c("N3", "ng_3_den_50_ty", "dieu_kien"),
  c("N2", "X3", "ngoai_le_bac_bo", true), c("N3", "X3", "ngoai_le_bac_bo", true),
  c("N2", "K4", "ngoai_le_bac_bo"), c("N3", "K4", "ngoai_le_bac_bo"),
  c("X3", "ct_doanh_nghiep", "ap_dung_cho"), c("X3", "dk_tro_choi_dien_tu", "dieu_kien"), c("X3", "ng_den_50_ty", "dieu_kien"),
];

export const THOI_HAN = new Map<string, string[]>([
  ["L2", ["trong thời hạn 10 ngày kể từ ngày có thay đổi"]],
  ["L3", ["trong thời hạn 10 ngày kể từ ngày có thay đổi"]],
  ["T1", ["trước khi thực hiện"]],
]);

export type HoSoMinhHoa = { id: "A" | "B" | "C"; thuocTinh: ThuocTinhKhachHang; phongBan: string[] };
export const HO_SO: HoSoMinhHoa[] = [
  {
    id: "A",
    thuocTinh: {
      loai_hinh_doanh_nghiep: "co_phan", niem_yet: false, phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich",
      khoang_doanh_thu_ky_truoc: "den_3_ty", nhom_thu_nhap_tndn_d18k3: ["khong_co"], doi_thong_tin_dang_ky: false,
      doi_co_dong_ndt_nuoc_ngoai: true, ngay_doi_co_dong_ndt_nuoc_ngoai: "2026-11-03",
    },
    phongBan: ["ke_toan", "ban_giam_doc"],
  },
  {
    id: "B",
    thuocTinh: {
      loai_hinh_doanh_nghiep: "tnhh_1tv", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_tai_chinh_khac",
      khoang_doanh_thu_ky_truoc: "tren_3_den_50_ty", nhom_thu_nhap_tndn_d18k3: ["diem_c"], doi_thong_tin_dang_ky: true,
      ngay_doi_thong_tin_dang_ky: "2026-11-05", doi_co_dong_ndt_nuoc_ngoai: null, // không hỏi: không phải CTCP
    },
    phongBan: ["ke_toan", "van_hanh"],
  },
  {
    id: "C",
    thuocTinh: {
      loai_hinh_doanh_nghiep: "tnhh_2tv_tro_len", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich",
      khoang_doanh_thu_ky_truoc: "tren_50_ty", nhom_thu_nhap_tndn_d18k3: null, // không hỏi: doanh thu > 50 tỷ
      doi_thong_tin_dang_ky: false, doi_co_dong_ndt_nuoc_ngoai: null,
    },
    phongBan: ["ke_toan", "ban_giam_doc"],
  },
];
