// Đọc lại dấu vết một kết luận S9 để giải thích cho người dùng ("Vì sao áp dụng", trang Cập nhật khách hàng).
// CODE THUẦN, chỉ import type. Không tính lại kết luận: chỉ đọc đúng cái filterDomain đã ghi vào
// pipeline_runs.output.ket_qua (mỗi mục = DanhGia của ruleEngine + entity_id, tên, điều khoản…).
// Dấu vết không đúng dạng (bản ghi cũ trước khi viết lại S9) hoặc không cùng trạng thái với kết luận đang hiện
// → "khong_co_dau_vet": không suy diễn lý do.

import type { GiaTriThuocTinh, KetQuaDieuKien, KetQuaNgoaiLe, LyDoCanBoSung, NhomDieuKien, TrangThaiApDung } from "./ruleEngine";

export type CauGiaiThich =
  | { kieu: "khong_co_dau_vet" }
  | { kieu: "ngoai_linh_vuc" }
  | { kieu: "het_hieu_luc" }
  | { kieu: "dieu_kien_khong_thoa" }
  | { kieu: "bi_ngoai_le_bac_bo"; ngoaiLe: string[] } // entity_id ngoại lệ đã thỏa
  | { kieu: "bi_thay_the"; ngoaiLe: string[]; thayBang: string | null }
  | { kieu: "can_bo_sung"; lyDo: LyDoCanBoSung[] }
  | { kieu: "ap_dung" | "sap_ap_dung"; ngayHieuLuc: string | null };

export type DongDieuKien = {
  entityId: string;
  ten: string;
  nhom: NhomDieuKien;
  thuocTinh: string | null; // trường hồ sơ (chỉ điều kiện máy đọc)
  hienGiaTri: boolean; // false: chủ thể chung, điều kiện không hình thức hóa, hoặc điều kiện rỗng nghĩa (đúng với mọi lựa chọn)
  giaTri: GiaTriThuocTinh | undefined; // undefined = hồ sơ chưa trả lời
  ketQua: boolean | null;
  lyDo: LyDoCanBoSung | null;
};

export type GiaiThich = {
  cau: CauGiaiThich;
  dieuKien: DongDieuKien[];
  ngoaiLe: KetQuaNgoaiLe[];
};

const KHONG_CO: GiaiThich = {
  cau: { kieu: "khong_co_dau_vet" },
  dieuKien: [],
  ngoaiLe: [],
};
const TRANG_THAI = ["ap_dung", "sap_ap_dung", "khong_ap_dung", "chua_du_thong_tin"];

// Sai trước, chưa xác định sau, thỏa cuối: người đọc thấy ngay điều kiện quyết định kết luận
const THU_TU = (k: boolean | null) => (k === false ? 0 : k === null ? 1 : 2);

export function giaiThichKetLuan(trangThai: TrangThaiApDung, dauVet: unknown): GiaiThich {
  if (!dauVet || typeof dauVet !== "object") return KHONG_CO;
  const d = dauVet as Record<string, unknown>;
  // Dạng S9 hiện tại: ly_do là mảng; dạng cũ (chuỗi) không đọc
  if (!TRANG_THAI.includes(d.trang_thai_ap_dung as string) || !Array.isArray(d.ly_do)) return KHONG_CO;
  if (d.trang_thai_ap_dung !== trangThai) return KHONG_CO;

  const dieuKienGoc = Array.isArray(d.dieu_kien) ? (d.dieu_kien as KetQuaDieuKien[]) : [];
  const dieuKien: DongDieuKien[] = dieuKienGoc
    .map((k) => {
      const thuocTinh = k.dieu_kien_may_doc?.thuoc_tinh ?? null;
      return {
        entityId: k.entity_id,
        ten: k.ten_entity,
        nhom: k.nhom,
        thuocTinh,
        hienGiaTri: k.nhom === "may_doc" && thuocTinh !== null && !k.rong_nghia,
        giaTri: k.gia_tri_ho_so,
        ketQua: k.ket_qua,
        lyDo: k.ly_do ?? null,
      };
    })
    .sort((a, b) => THU_TU(a.ketQua) - THU_TU(b.ketQua));
  const ngoaiLe = Array.isArray(d.ngoai_le) ? (d.ngoai_le as KetQuaNgoaiLe[]) : [];
  const ngoaiLeThoa = (loai: KetQuaNgoaiLe["loai"]) => ngoaiLe.filter((n) => n.loai === loai && n.ket_qua === "thoa").map((n) => n.entity_id);
  const ngay = typeof d.ngay_hieu_luc === "string" ? d.ngay_hieu_luc : null;

  let cau: CauGiaiThich;
  if (trangThai === "chua_du_thong_tin") cau = { kieu: "can_bo_sung", lyDo: d.ly_do as LyDoCanBoSung[] };
  else if (trangThai === "ap_dung" || trangThai === "sap_ap_dung") cau = { kieu: trangThai, ngayHieuLuc: ngay };
  else {
    switch (d.ly_do_khong_ap_dung) {
      case "ngoai_linh_vuc":
        cau = { kieu: "ngoai_linh_vuc" };
        break;
      case "het_hieu_luc":
        cau = { kieu: "het_hieu_luc" };
        break;
      case "dieu_kien_khong_thoa":
        cau = { kieu: "dieu_kien_khong_thoa" };
        break;
      case "bi_ngoai_le_bac_bo":
        cau = { kieu: "bi_ngoai_le_bac_bo", ngoaiLe: ngoaiLeThoa("bac_bo") };
        break;
      case "bi_thay_the":
        cau = {
          kieu: "bi_thay_the",
          ngoaiLe: ngoaiLeThoa("thay_the"),
          thayBang: typeof d.thay_bang === "string" ? d.thay_bang : null,
        };
        break;
      default:
        return KHONG_CO;
    }
  }
  return { cau, dieuKien, ngoaiLe };
}
