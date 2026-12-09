// S9 — phân giải khả áp dụng. CODE THUẦN, TẤT ĐỊNH, KHÔNG gọi LLM (CLAUDE.md §7). Không import gì ngoài type.
// Quy tắc: docs/mis/HE_THONG_DA_CHOT.md §8 (viết lại 23/11 theo PLAN.md §3 S9). Đầu vào: nghĩa vụ đã duyệt + chủ thể / điều
// kiện / ngoại lệ nối với nó (kèm trạng thái duyệt của cả entity lẫn cạnh) + một hồ sơ + NGÀY ĐÁNH GIÁ. Đầu ra mỗi cặp
// doanh nghiệp × nghĩa vụ đúng MỘT kết luận: ap_dung | sap_ap_dung | khong_ap_dung | chua_du_thong_tin (= cần bổ sung).
//
// Thứ tự (§8): lĩnh vực → hết hiệu lực → điều kiện AND, "sai thắng thiếu" → còn chưa xác định = cần bổ sung → ngoại lệ (chỉ
// khi điều kiện gốc thỏa) → áp dụng / sắp áp dụng. `dieu_kien_may_doc = null` KHÔNG có nghĩa là áp dụng mọi doanh nghiệp:
// chỉ C0 đã xác nhận (`pham_vi = chung`) mới không thêm điều kiện; còn lại là chưa xác định (`thu_vien_chua_du`).

export type TrangThaiApDung = "ap_dung" | "sap_ap_dung" | "khong_ap_dung" | "chua_du_thong_tin";
export type LyDoCanBoSung = "thu_vien_chua_du" | "ho_so_thieu" | "can_chuyen_mon";
export type LyDoKhongApDung = "ngoai_linh_vuc" | "het_hieu_luc" | "dieu_kien_khong_thoa" | "bi_ngoai_le_bac_bo" | "bi_thay_the";
export type TrangThaiDuyet = "cho_duyet" | "da_duyet" | "tu_choi";

export type GiaTriThuocTinh = boolean | number | string | string[] | null;
export type ThuocTinhKhachHang = Record<string, GiaTriThuocTinh>;

export type DieuKienMayDoc = {
  thuoc_tinh: string;
  toan_tu: "eq" | "neq" | "gt" | "gte" | "lt" | "lte" | "in" | "not_in" | "contains" | "contains_any";
  gia_tri: boolean | number | string | number[] | string[];
};

// Bộ mã C0–C7 (bảng bo_ma_dieu_kien, migration 007). S9 rẽ nhánh theo NHÓM, không theo tên mã.
export type NhomMa = "chung" | "may_doc" | "khong_hinh_thuc_hoa";
export type BoMa = Readonly<Record<string, { nhom: NhomMa; ly_do_mac_dinh: LyDoCanBoSung | null }>>;
export const BO_MA_V1: BoMa = {
  C0: { nhom: "chung", ly_do_mac_dinh: null },
  C1: { nhom: "may_doc", ly_do_mac_dinh: null },
  C2: { nhom: "may_doc", ly_do_mac_dinh: null },
  C3: { nhom: "may_doc", ly_do_mac_dinh: null },
  C4: { nhom: "khong_hinh_thuc_hoa", ly_do_mac_dinh: "thu_vien_chua_du" },
  C5: { nhom: "khong_hinh_thuc_hoa", ly_do_mac_dinh: "thu_vien_chua_du" },
  C6: { nhom: "khong_hinh_thuc_hoa", ly_do_mac_dinh: "can_chuyen_mon" },
  C7: { nhom: "khong_hinh_thuc_hoa", ly_do_mac_dinh: "thu_vien_chua_du" },
};

// Entity của thư viện mà S9 đọc (nghĩa vụ, chủ thể, điều kiện, ngưỡng, đối tượng, thời hạn)
// Loại entity S9 kết luận (nhật ký #27). Khớp hàm SQL la_loai_ket_luan (migration 011, test so khớp). `muc_thue`: "Thuế suất 15% áp
// dụng đối với…" là mức thuế áp lên doanh nghiệp, không phải nghĩa vụ — kết luận được nhưng không giao việc, không đếm là nghĩa vụ.
export const LOAI_KET_LUAN: readonly string[] = ["hanh_vi", "muc_thue"];

export type EntityThuVien = {
  id: string;
  ten_entity: string;
  loai_entity: string;
  trang_thai_duyet: TrangThaiDuyet;
  pham_vi: "chung" | "co_dieu_kien" | null;
  ma_dieu_kien: string | null;
  dieu_kien_may_doc: DieuKienMayDoc | null;
  khong_hinh_thuc_hoa: boolean;
  van_ban_dan_chieu: string | null;
  noi_dung_goc?: string | null;
};

// Cạnh theo view canh_dieu_kien_nghia_vu (008): `dieu_kien` điều kiện → nghĩa vụ; `ap_dung_cho` nghĩa vụ → chủ thể (view đã
// xoay về dạng hanh_vi_id / entity_id); `ngoai_le_*` ngoại lệ → nghĩa vụ. `thoi_han` nối kiểu nào cũng chỉ lấy nguyên văn.
export type LoaiCanh = "dieu_kien" | "ap_dung_cho" | "ngoai_le_bac_bo" | "ngoai_le_thay_the";
export type CanhNghiaVu = {
  hanh_vi_id: string;
  entity_id: string;
  loai_canh: LoaiCanh;
  canh_trang_thai_duyet: TrangThaiDuyet;
  chi_mot_phan: boolean;
};

export type NghiaVuQuet = {
  id: string;
  domain: string;
  ngayHieuLuc: string; // entity.ngay_co_hieu_luc ?? van_ban.ngay_hieu_luc, "YYYY-MM-DD"
  ngayHetHieuLuc: string | null; // entity.ngay_het_hieu_luc (S2 thủ công); null = còn hiệu lực
  phamVi: "chung" | "co_dieu_kien" | null;
};

export type NhomDieuKien = NhomMa | "chua_xac_nhan";
export type KetQuaDieuKien = {
  entity_id: string;
  ten_entity: string;
  nhom: NhomDieuKien;
  ma_dieu_kien: string | null;
  dieu_kien_may_doc: DieuKienMayDoc | null;
  van_ban_dan_chieu: string | null;
  gia_tri_ho_so: GiaTriThuocTinh | undefined;
  ket_qua: boolean | null; // true thỏa · false không thỏa · null chưa xác định
  ly_do: LyDoCanBoSung | null; // khi ket_qua = null
  rong_nghia?: boolean; // điều kiện máy đọc đúng với MỌI lựa chọn của từ điển → không phân biệt hồ sơ nào (KE_HOACH_9-14_12 bước 2)
};

export type KetQuaNgoaiLe = {
  entity_id: string;
  loai: "bac_bo" | "thay_the";
  chi_mot_phan: boolean;
  ket_qua: "thoa" | "khong_thoa" | "chua_xac_dinh" | "bo_qua_mot_phan" | "chua_xet";
  ly_do: LyDoCanBoSung[];
  thuoc_tinh_thieu: string[];
};

export type ThoiHan = { nguyen_van: string; ngay_su_kien: { truong: string; ngay: string | null }[] };

export type DanhGia = {
  trang_thai_ap_dung: TrangThaiApDung;
  ly_do: LyDoCanBoSung[]; // khác rỗng ⇔ chua_du_thong_tin
  ly_do_khong_ap_dung: LyDoKhongApDung | null;
  thuoc_tinh_thieu: string[];
  ngay_hieu_luc: string;
  ngay_danh_gia: string;
  dieu_kien: KetQuaDieuKien[];
  ngoai_le: KetQuaNgoaiLe[];
  phu_thuoc: string[]; // nghĩa vụ ngoại lệ đang chưa xác định mà kết luận này phụ thuộc
  thay_bang: string | null; // nghĩa vụ thay thế (khi bi_thay_the)
  thoi_han: ThoiHan[]; // nguyên văn + ngày sự kiện DN đã khai; KHÔNG tính ngày hạn (P1)
};

// ---------------------------------------------------------------- so một điều kiện máy đọc với hồ sơ

const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;

export function evaluateCondition(dk: DieuKienMayDoc, value: GiaTriThuocTinh | undefined): boolean | null {
  if (value === undefined || value === null) return null;
  const { toan_tu: op, gia_tri: target } = dk;

  switch (op) {
    case "eq":
      return value === target;
    case "neq":
      return value !== target;
    case "gt":
    case "gte":
    case "lt":
    case "lte": {
      const soSanh =
        typeof value === "number" && typeof target === "number"
          ? value - target
          : typeof value === "string" && typeof target === "string" && LA_NGAY.test(value) && LA_NGAY.test(target)
            ? value.localeCompare(target) // ngày YYYY-MM-DD: so chuỗi = so ngày
            : null;
      if (soSanh === null) return null;
      if (op === "gt") return soSanh > 0;
      if (op === "gte") return soSanh >= 0;
      if (op === "lt") return soSanh < 0;
      return soSanh <= 0;
    }
    case "in":
    case "not_in": {
      if (!Array.isArray(target) || Array.isArray(value)) return null;
      const found = (target as (number | string)[]).includes(value as number | string);
      return op === "in" ? found : !found;
    }
    case "contains":
      return Array.isArray(value) ? value.includes(target as string) : null;
    case "contains_any":
      return Array.isArray(value) && Array.isArray(target) ? (target as string[]).some((t) => value.includes(t)) : null;
  }
}

// ---------------------------------------------------------------- điều kiện rỗng nghĩa (bước 2, 9/12)

// Từ điển hồ sơ (bảng thuoc_tinh_ho_so): kiểu + tập lựa chọn của mỗi trường.
export type TuDienHoSo = Readonly<Record<string, { kieu: string; lua_chon: readonly string[] | null }>>;

// Điều kiện máy đọc "rỗng nghĩa": trường có tập giá trị ĐÓNG và điều kiện đúng với MỌI giá trị trong tập → mọi câu trả lời
// đều thỏa, nên điều kiện không phân biệt được hồ sơ nào. Tập đóng: boolean {true,false}; text có lua_chon. Trường số, text
// không có lua_chon, text_array (có thể chọn rỗng) → không xét (false). Cùng quy tắc với `rongNghia` ở
// scripts/research/do-duyet-lib.mjs (PHAM_VI_VA_PHUONG_PHAP §2.6; test so khớp hai bản).
export function rongNghia(dk: DieuKienMayDoc | null, tt: TuDienHoSo[string] | undefined): boolean {
  if (!dk || !tt) return false;
  const tap: readonly (string | boolean)[] | null =
    tt.kieu === "boolean" ? [true, false] : tt.kieu === "text" && tt.lua_chon?.length ? tt.lua_chon : null;
  if (!tap) return false;
  const g = dk.gia_tri;
  return tap.every((v) => {
    switch (dk.toan_tu) {
      case "eq": return v === g;
      case "neq": return v !== g;
      case "in": return Array.isArray(g) && (g as (string | number)[]).includes(v as string);
      case "not_in": return Array.isArray(g) && !(g as (string | number)[]).includes(v as string);
      default: return false;
    }
  });
}

// ---------------------------------------------------------------- phân loại một entity nối với nghĩa vụ (§8 bước 3)

// null = bỏ qua (entity hoặc cạnh bị từ chối; thời hạn không phải điều kiện)
export function phanLoaiDieuKien(
  e: EntityThuVien,
  canhTrangThai: TrangThaiDuyet,
  thuocTinh: ThuocTinhKhachHang,
  boMa: BoMa = BO_MA_V1,
  tuDien: TuDienHoSo = {},
): KetQuaDieuKien | null {
  if (e.trang_thai_duyet === "tu_choi" || canhTrangThai === "tu_choi" || e.loai_entity === "thoi_han") return null;
  const base = {
    entity_id: e.id, ten_entity: e.ten_entity, ma_dieu_kien: e.ma_dieu_kien, dieu_kien_may_doc: e.dieu_kien_may_doc,
    van_ban_dan_chieu: e.van_ban_dan_chieu, gia_tri_ho_so: undefined,
  };
  // Cạnh hoặc entity chưa duyệt: thư viện chưa xác nhận (nhật ký #12)
  if (e.trang_thai_duyet !== "da_duyet" || canhTrangThai !== "da_duyet")
    return { ...base, nhom: "chua_xac_nhan", ket_qua: null, ly_do: "thu_vien_chua_du" };
  if (e.khong_hinh_thuc_hoa) {
    const ly_do = (e.ma_dieu_kien && boMa[e.ma_dieu_kien]?.ly_do_mac_dinh) || "thu_vien_chua_du";
    return { ...base, nhom: "khong_hinh_thuc_hoa", ket_qua: null, ly_do };
  }
  if (e.dieu_kien_may_doc) {
    const gia_tri_ho_so = thuocTinh[e.dieu_kien_may_doc.thuoc_tinh];
    // Rỗng nghĩa: mọi câu trả lời đều thỏa → thỏa, kể cả khi trường trống (hỏi thêm cũng không đổi gì). Không tự làm nghĩa vụ
    // "áp dụng": bước 5 coi nó như chủ thể C0 — nghĩa vụ "có điều kiện" chỉ có loại này nối vào → thu_vien_chua_du.
    if (rongNghia(e.dieu_kien_may_doc, tuDien[e.dieu_kien_may_doc.thuoc_tinh]))
      return { ...base, nhom: "may_doc", gia_tri_ho_so, ket_qua: true, ly_do: null, rong_nghia: true };
    const ket_qua = evaluateCondition(e.dieu_kien_may_doc, gia_tri_ho_so);
    return { ...base, nhom: "may_doc", gia_tri_ho_so, ket_qua, ly_do: ket_qua === null ? "ho_so_thieu" : null };
  }
  if (e.pham_vi === "chung") return { ...base, nhom: "chung", ket_qua: true, ly_do: null };
  return { ...base, nhom: "chua_xac_nhan", ket_qua: null, ly_do: "thu_vien_chua_du" };
}

const duyNhat = <T>(xs: Iterable<T>) => [...new Set(xs)];

// ---------------------------------------------------------------- quét một hồ sơ trên một tập nghĩa vụ

// Lõi quét DUY NHẤT — mọi điểm kích hoạt (onboard, rescan, hỏi bổ sung) đi qua đây qua filterDomain. Kết luận của một nghĩa
// vụ chỉ phụ thuộc chính nó + entity / cạnh nối với nó + kết luận của nghĩa vụ ngoại lệ nối tới nó + hồ sơ + ngày đánh giá,
// không phụ thuộc tập đang quét → quét một phần (kèm bao đóng ngoại lệ) = quét toàn bộ (tests/doiXung.test.ts).
export function quetKhachHang(input: {
  nghiaVu: readonly NghiaVuQuet[];
  canh: readonly CanhNghiaVu[];
  entities: readonly EntityThuVien[]; // mọi entity đầu kia của cạnh (kể cả chưa duyệt / bị từ chối — để phân loại đúng)
  thoiHan?: ReadonlyMap<string, readonly string[]>; // nghĩa vụ → nguyên văn thời hạn đã duyệt
  maNgayTheoTruong?: Readonly<Record<string, string>>; // trường sự kiện → trường ngày (tuDienHoSo)
  customerDomains: readonly string[];
  thuocTinh: ThuocTinhKhachHang;
  ngayDanhGia: string;
  boMa?: BoMa;
  tuDien?: TuDienHoSo; // thiếu = không nhận diện điều kiện rỗng nghĩa (chỉ dùng cho test cũ; filterDomain luôn truyền)
}): Map<string, DanhGia> {
  const boMa = input.boMa ?? BO_MA_V1;
  const tuDien = input.tuDien ?? {};
  const entityById = new Map(input.entities.map((e) => [e.id, e]));
  const nghiaVuById = new Map(input.nghiaVu.map((n) => [n.id, n]));
  const canhTheoNghiaVu = new Map<string, CanhNghiaVu[]>();
  for (const c of input.canh) canhTheoNghiaVu.set(c.hanh_vi_id, [...(canhTheoNghiaVu.get(c.hanh_vi_id) ?? []), c]);

  // Bước 1–5: kết luận gốc (chưa xét ngoại lệ)
  const goc = new Map<string, DanhGia>();
  for (const n of input.nghiaVu) goc.set(n.id, danhGiaGoc(n));

  // Vòng ngoại lệ giữa các nghĩa vụ (A thay B, B thay A) → không giải được, mọi nghĩa vụ trong vòng: thu_vien_chua_du
  const trongVong = timVongNgoaiLe(input.nghiaVu.map((n) => n.id), input.canh, nghiaVuById);

  const ket = new Map<string, DanhGia>();
  const dangXet = new Set<string>();
  const ketLuan = (id: string): DanhGia => {
    const daCo = ket.get(id);
    if (daCo) return daCo;
    const g = goc.get(id)!;
    if (g.trang_thai_ap_dung !== "ap_dung" && g.trang_thai_ap_dung !== "sap_ap_dung") {
      // Ngoại lệ chỉ xét khi điều kiện gốc thỏa
      const out = { ...g, ngoai_le: (canhTheoNghiaVu.get(id) ?? []).filter(laNgoaiLe).map(chuaXet) };
      ket.set(id, out);
      return out;
    }
    if (trongVong.has(id)) {
      const out = canBoSung(g, ["thu_vien_chua_du"], [], []);
      ket.set(id, out);
      return out;
    }
    dangXet.add(id);
    const ngoaiLe: KetQuaNgoaiLe[] = [];
    let quyetDinh: { ly: LyDoKhongApDung; thay: string | null } | null = null;
    const phuThuoc: string[] = [];
    for (const c of canhTheoNghiaVu.get(id) ?? []) {
      if (!laNgoaiLe(c)) continue;
      const loai = c.loai_canh === "ngoai_le_bac_bo" ? "bac_bo" : "thay_the";
      const kq = xetNgoaiLe(c);
      if (kq === null) continue; // cạnh / nguồn bị từ chối
      if (c.chi_mot_phan && c.canh_trang_thai_duyet === "da_duyet") {
        // Một phần (vd TNDN Đ18 k3): không bác bỏ gốc; nghĩa vụ ngoại lệ có kết luận riêng cho phần thu nhập đó
        ngoaiLe.push({ entity_id: c.entity_id, loai, chi_mot_phan: true, ket_qua: "bo_qua_mot_phan", ly_do: [], thuoc_tinh_thieu: [] });
        continue;
      }
      ngoaiLe.push({ entity_id: c.entity_id, loai, chi_mot_phan: c.chi_mot_phan, ...kq });
      if (kq.ket_qua === "thoa" && !quyetDinh)
        quyetDinh = loai === "bac_bo" ? { ly: "bi_ngoai_le_bac_bo", thay: null } : { ly: "bi_thay_the", thay: c.entity_id };
      if (kq.ket_qua === "chua_xac_dinh" && nghiaVuById.has(c.entity_id)) phuThuoc.push(c.entity_id);
    }
    dangXet.delete(id);
    let out: DanhGia;
    if (quyetDinh) {
      // Bác bỏ / thay thế đã thỏa thắng ngoại lệ chưa xác định ("sai thắng thiếu")
      out = { ...g, trang_thai_ap_dung: "khong_ap_dung", ly_do_khong_ap_dung: quyetDinh.ly, thay_bang: quyetDinh.thay, thoi_han: [], ngoai_le: ngoaiLe };
    } else {
      const chuaXd = ngoaiLe.filter((x) => x.ket_qua === "chua_xac_dinh");
      out = chuaXd.length
        ? canBoSung(g, chuaXd.flatMap((x) => x.ly_do), ngoaiLe, phuThuoc, chuaXd.flatMap((x) => x.thuoc_tinh_thieu))
        : { ...g, ngoai_le: ngoaiLe };
    }
    ket.set(id, out);
    return out;
  };

  // Ngoại lệ thỏa? Nguồn là nghĩa vụ → theo kết luận của chính nó (ap_dung = thỏa; sap_ap_dung = chưa thỏa ở ngày đánh giá);
  // nguồn là điều kiện / chủ thể → phân loại như điều kiện.
  type XetNgoaiLe = Pick<KetQuaNgoaiLe, "ly_do" | "thuoc_tinh_thieu"> & { ket_qua: "thoa" | "khong_thoa" | "chua_xac_dinh" };
  const THU_VIEN: XetNgoaiLe = { ket_qua: "chua_xac_dinh", ly_do: ["thu_vien_chua_du"], thuoc_tinh_thieu: [] };
  const xetNgoaiLe = (c: CanhNghiaVu): XetNgoaiLe | null => {
    const e = entityById.get(c.entity_id);
    if (c.canh_trang_thai_duyet === "tu_choi" || e?.trang_thai_duyet === "tu_choi") return null;
    if (c.canh_trang_thai_duyet !== "da_duyet") return THU_VIEN;
    if (nghiaVuById.has(c.entity_id)) {
      if (dangXet.has(c.entity_id)) return THU_VIEN;
      const k = ketLuan(c.entity_id);
      if (k.trang_thai_ap_dung === "ap_dung") return { ket_qua: "thoa", ly_do: [], thuoc_tinh_thieu: [] };
      if (k.trang_thai_ap_dung === "chua_du_thong_tin") return { ket_qua: "chua_xac_dinh", ly_do: k.ly_do, thuoc_tinh_thieu: k.thuoc_tinh_thieu };
      return { ket_qua: "khong_thoa", ly_do: [], thuoc_tinh_thieu: [] };
    }
    if (!e || LOAI_KET_LUAN.includes(e.loai_entity)) return THU_VIEN; // nguồn ngoài tập nạp / nghĩa vụ chưa vào tập quét
    const p = phanLoaiDieuKien(e, "da_duyet", input.thuocTinh, boMa, tuDien);
    if (!p) return null;
    if (p.ket_qua !== null) return { ket_qua: p.ket_qua ? "thoa" : "khong_thoa", ly_do: [], thuoc_tinh_thieu: [] };
    const thieu = p.ly_do === "ho_so_thieu" ? [p.dieu_kien_may_doc!.thuoc_tinh] : [];
    return { ket_qua: "chua_xac_dinh", ly_do: [p.ly_do!], thuoc_tinh_thieu: thieu };
  };

  function danhGiaGoc(n: NghiaVuQuet): DanhGia {
    const base: DanhGia = {
      trang_thai_ap_dung: "ap_dung", ly_do: [], ly_do_khong_ap_dung: null, thuoc_tinh_thieu: [], ngay_hieu_luc: n.ngayHieuLuc,
      ngay_danh_gia: input.ngayDanhGia, dieu_kien: [], ngoai_le: [], phu_thuoc: [], thay_bang: null, thoi_han: [],
    };
    // 1. Lĩnh vực
    if (!input.customerDomains.includes(n.domain)) return { ...base, trang_thai_ap_dung: "khong_ap_dung", ly_do_khong_ap_dung: "ngoai_linh_vuc" };
    // 2. Hết hiệu lực tại ngày đánh giá
    if (n.ngayHetHieuLuc && n.ngayHetHieuLuc < input.ngayDanhGia)
      return { ...base, trang_thai_ap_dung: "khong_ap_dung", ly_do_khong_ap_dung: "het_hieu_luc" };
    // 3. Gom + phân loại chủ thể / điều kiện
    const dieuKien: KetQuaDieuKien[] = [];
    for (const c of canhTheoNghiaVu.get(n.id) ?? []) {
      if (c.loai_canh !== "dieu_kien" && c.loai_canh !== "ap_dung_cho") continue;
      const e = entityById.get(c.entity_id);
      if (!e) continue; // đầu kia không nạp được = không thuộc thư viện đọc được (không xảy ra với view 008)
      const p = phanLoaiDieuKien(e, c.canh_trang_thai_duyet, input.thuocTinh, boMa, tuDien);
      if (p && !dieuKien.some((d) => d.entity_id === p.entity_id)) dieuKien.push(p);
    }
    const g = { ...base, dieu_kien: dieuKien };
    // 4. AND — một điều kiện sai thắng điều kiện thiếu
    if (dieuKien.some((d) => d.ket_qua === false)) return { ...g, trang_thai_ap_dung: "khong_ap_dung", ly_do_khong_ap_dung: "dieu_kien_khong_thoa" };
    // 5. Còn chưa xác định → cần bổ sung. Không có điều kiện nào: chỉ áp dụng khi nghĩa vụ đã xác nhận phạm vi chung (C0)
    const chuaXd = dieuKien.filter((d) => d.ket_qua === null);
    if (chuaXd.length) {
      return canBoSung(g, chuaXd.map((d) => d.ly_do!), [], [],
        chuaXd.filter((d) => d.ly_do === "ho_so_thieu").map((d) => d.dieu_kien_may_doc!.thuoc_tinh));
    }
    if (!dieuKien.length && n.phamVi !== "chung") return canBoSung(g, ["thu_vien_chua_du"], [], []);
    // Chuyên viên xác nhận "có điều kiện" mà thư viện chỉ có chủ thể C0 hoặc điều kiện rỗng nghĩa (đúng với mọi lựa chọn) → điều
    // kiện thật chưa vào thư viện, không phải áp dụng mọi DN (KHUNG §12; siết 9/12)
    if (n.phamVi === "co_dieu_kien" && dieuKien.every((d) => d.nhom === "chung" || d.rong_nghia))
      return canBoSung(g, ["thu_vien_chua_du"], [], []);
    // 7. Áp dụng / sắp áp dụng (ngoại lệ — bước 6 — xét ở ketLuan)
    return {
      ...g,
      trang_thai_ap_dung: n.ngayHieuLuc > input.ngayDanhGia ? "sap_ap_dung" : "ap_dung",
      thoi_han: (input.thoiHan?.get(n.id) ?? []).map((nguyen_van) => ({ nguyen_van, ngay_su_kien: ngaySuKien(dieuKien) })),
    };
  }

  // Ngày sự kiện: trường ngày đi kèm mọi điều kiện sự kiện (C3) đã thỏa — giá trị DN đã khai, không tính hạn
  function ngaySuKien(dieuKien: KetQuaDieuKien[]) {
    const ma = input.maNgayTheoTruong ?? {};
    return dieuKien
      .filter((d) => d.ket_qua === true && d.dieu_kien_may_doc && ma[d.dieu_kien_may_doc.thuoc_tinh])
      .map((d) => {
        const truong = ma[d.dieu_kien_may_doc!.thuoc_tinh];
        const v = input.thuocTinh[truong];
        return { truong, ngay: typeof v === "string" ? v : null };
      });
  }

  for (const n of input.nghiaVu) ketLuan(n.id);
  return ket;
}

const laNgoaiLe = (c: CanhNghiaVu) => c.loai_canh === "ngoai_le_bac_bo" || c.loai_canh === "ngoai_le_thay_the";
const chuaXet = (c: CanhNghiaVu): KetQuaNgoaiLe => ({
  entity_id: c.entity_id, loai: c.loai_canh === "ngoai_le_bac_bo" ? "bac_bo" : "thay_the", chi_mot_phan: c.chi_mot_phan,
  ket_qua: "chua_xet", ly_do: [], thuoc_tinh_thieu: [],
});

function canBoSung(g: DanhGia, lyDo: LyDoCanBoSung[], ngoaiLe: KetQuaNgoaiLe[], phuThuoc: string[], thieu: string[] = []): DanhGia {
  return {
    ...g, trang_thai_ap_dung: "chua_du_thong_tin", ly_do: duyNhat(lyDo).sort(), ly_do_khong_ap_dung: null,
    thuoc_tinh_thieu: duyNhat([...g.thuoc_tinh_thieu, ...thieu]), ngoai_le: ngoaiLe.length ? ngoaiLe : g.ngoai_le,
    phu_thuoc: duyNhat(phuThuoc), thoi_han: [],
  };
}

// Nghĩa vụ nằm trong một vòng của đồ thị ngoại lệ giữa các nghĩa vụ (cạnh đã duyệt, không một phần)
function timVongNgoaiLe(ids: string[], canh: readonly CanhNghiaVu[], nghiaVu: ReadonlyMap<string, NghiaVuQuet>): Set<string> {
  const ke = new Map<string, string[]>(); // nghĩa vụ → nghĩa vụ nguồn ngoại lệ của nó
  for (const c of canh)
    if (laNgoaiLe(c) && c.canh_trang_thai_duyet === "da_duyet" && !c.chi_mot_phan && nghiaVu.has(c.entity_id))
      ke.set(c.hanh_vi_id, [...(ke.get(c.hanh_vi_id) ?? []), c.entity_id]);
  const vong = new Set<string>();
  for (const goc of ids) {
    // goc nằm trong vòng ⇔ đi theo cạnh từ goc quay lại được goc
    const da = new Set<string>();
    const stack = [...(ke.get(goc) ?? [])];
    while (stack.length) {
      const x = stack.pop()!;
      if (x === goc) { vong.add(goc); break; }
      if (da.has(x)) continue;
      da.add(x);
      stack.push(...(ke.get(x) ?? []));
    }
  }
  return vong;
}

// ---------------------------------------------------------------- dựng thư viện từ view cạnh (filterDomain)

// Dòng của view canh_dieu_kien_nghia_vu (009: có entity_loai)
export type DongCanhView = {
  hanh_vi_id: string;
  entity_id: string;
  loai_canh: string;
  entity_trang_thai_duyet: TrangThaiDuyet;
  canh_trang_thai_duyet: TrangThaiDuyet;
  chi_mot_phan: boolean;
  entity_loai: string;
};

// Khách hàng chỉ đọc được entity đã duyệt (RLS); chuyên viên đọc được cả entity chờ duyệt. Để cùng thư viện cho cùng kết
// luận bất kể ai gọi (PLAN S9 test #5): entity CHƯA duyệt luôn dựng từ view (chỉ id + loại + trạng thái), không từ nội dung
// đọc được — S9 không dùng nội dung của entity chưa duyệt.
export function dungThuVien(
  rows: readonly DongCanhView[],
  daDoc: readonly EntityThuVien[],
): { canh: CanhNghiaVu[]; entities: EntityThuVien[] } {
  const LOAI = new Set(["dieu_kien", "ap_dung_cho", "ngoai_le_bac_bo", "ngoai_le_thay_the"]);
  const canh = rows
    .filter((r) => LOAI.has(r.loai_canh))
    .map((r) => ({
      hanh_vi_id: r.hanh_vi_id, entity_id: r.entity_id, loai_canh: r.loai_canh as LoaiCanh,
      canh_trang_thai_duyet: r.canh_trang_thai_duyet, chi_mot_phan: r.chi_mot_phan,
    }));
  const daDuyet = new Map(daDoc.filter((e) => e.trang_thai_duyet === "da_duyet").map((e) => [e.id, e]));
  const entities = new Map<string, EntityThuVien>();
  for (const r of rows) {
    if (entities.has(r.entity_id)) continue;
    const e = r.entity_trang_thai_duyet === "da_duyet" ? daDuyet.get(r.entity_id) : undefined;
    entities.set(r.entity_id, e ?? {
      id: r.entity_id, ten_entity: "", loai_entity: r.entity_loai, trang_thai_duyet: r.entity_trang_thai_duyet,
      pham_vi: null, ma_dieu_kien: null, dieu_kien_may_doc: null, khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null,
    });
  }
  return { canh, entities: [...entities.values()] };
}

// ---------------------------------------------------------------- bao đóng khi quét một phần

// Quét một phần (hỏi bổ sung, văn bản mới duyệt) phải ra cùng kết luận như quét toàn bộ (đối xứng):
//   - `tinh`: tập phải NẠP để tính — nghĩa vụ cần quét + mọi nghĩa vụ nguồn ngoại lệ của chúng (đệ quy);
//   - `ghi`: tập kết luận có thể ĐỔI — nghĩa vụ cần quét + mọi nghĩa vụ nhận ngoại lệ từ chúng (đệ quy), vì kết luận của nghĩa
//     vụ gốc phụ thuộc kết luận của nghĩa vụ ngoại lệ. `tinh` của tập `ghi` mới đủ để tính lại tập `ghi`.
export function baoDongQuet(ids: Iterable<string>, canh: readonly CanhNghiaVu[]): { ghi: Set<string>; tinh: Set<string> } {
  const ngoaiLe = canh.filter(laNgoaiLe);
  const lan = (bat: Set<string>, tu: (c: CanhNghiaVu) => string, den: (c: CanhNghiaVu) => string) => {
    const out = new Set(bat);
    const stack = [...bat];
    while (stack.length) {
      const x = stack.pop()!;
      for (const c of ngoaiLe) if (tu(c) === x && !out.has(den(c))) { out.add(den(c)); stack.push(den(c)); }
    }
    return out;
  };
  const ghi = lan(new Set(ids), (c) => c.entity_id, (c) => c.hanh_vi_id);
  return { ghi, tinh: lan(ghi, (c) => c.hanh_vi_id, (c) => c.entity_id) };
}

// ---------------------------------------------------------------- hồ sơ, ngày

// Thuộc tính S9 thấy = customers.thuoc_tinh + các CỘT nganh, quy_mo của customers (cột thắng JSONB).
export const THUOC_TINH_TU_COT: readonly string[] = ["nganh", "quy_mo"];

export function thuocTinhRuleEngine(customer: {
  nganh: string | null;
  quy_mo?: string | null;
  thuoc_tinh: ThuocTinhKhachHang;
}): ThuocTinhKhachHang {
  return {
    ...customer.thuoc_tinh,
    nganh: customer.nganh ?? customer.thuoc_tinh.nganh ?? null,
    quy_mo: customer.quy_mo ?? customer.thuoc_tinh.quy_mo ?? null,
  };
}

export function todayInVietnam(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(now);
}
