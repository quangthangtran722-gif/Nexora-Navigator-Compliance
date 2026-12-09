// Bước 2 (KE_HOACH_9-14_12, 9/12): S9 siết điều kiện máy đọc "rỗng nghĩa" — đúng với MỌI lựa chọn của từ điển. Ca thật: 5 nghĩa
// vụ Luật 108 (Đ10 k1 ×4, Đ10 k2) phạm vi "có điều kiện", điều kiện duy nhất `loai_hinh_kinh_doanh in [cả ba lựa chọn]` (KHUNG §12).
import assert from "node:assert/strict";
import { test } from "node:test";

import { rongNghia as rongNghiaDo } from "../scripts/research/do-duyet-lib.mjs";
import {
  quetKhachHang,
  rongNghia,
  type CanhNghiaVu,
  type DieuKienMayDoc,
  type EntityThuVien,
  type NghiaVuQuet,
  type ThuocTinhKhachHang,
  type TuDienHoSo,
} from "../lib/pipeline/ruleEngine.ts";

const TU_DIEN: TuDienHoSo = {
  loai_hinh_kinh_doanh: { kieu: "text", lua_chon: ["doanh_nghiep", "ho_kinh_doanh", "ca_nhan_kinh_doanh"] },
  khoang_doanh_thu_ky_truoc: { kieu: "text", lua_chon: ["den_3_ty", "tren_3_den_50_ty", "tren_50_ty"] },
  niem_yet: { kieu: "boolean", lua_chon: null },
  nhom_thu_nhap_tndn_d18k3: { kieu: "text_array", lua_chon: ["diem_a", "diem_b", "diem_c", "khong_co"] },
  so_lao_dong: { kieu: "number", lua_chon: null },
  nganh: { kieu: "text", lua_chon: null },
};
const md = (thuoc_tinh: string, toan_tu: DieuKienMayDoc["toan_tu"], gia_tri: DieuKienMayDoc["gia_tri"]): DieuKienMayDoc => ({ thuoc_tinh, toan_tu, gia_tri });
const CA_BA = md("loai_hinh_kinh_doanh", "in", ["doanh_nghiep", "ho_kinh_doanh", "ca_nhan_kinh_doanh"]);
const ent = (id: string, x: Partial<EntityThuVien> = {}): EntityThuVien => ({
  id, ten_entity: id, loai_entity: "chu_the", trang_thai_duyet: "da_duyet", pham_vi: "co_dieu_kien", ma_dieu_kien: "C2",
  dieu_kien_may_doc: null, khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null, ...x,
});
const canh = (entity_id: string, loai_canh: CanhNghiaVu["loai_canh"] = "ap_dung_cho"): CanhNghiaVu =>
  ({ hanh_vi_id: "hv", entity_id, loai_canh, canh_trang_thai_duyet: "da_duyet", chi_mot_phan: false });
const mot = (o: { phamVi: NghiaVuQuet["phamVi"]; entities: EntityThuVien[]; canh: CanhNghiaVu[]; thuocTinh?: ThuocTinhKhachHang; tuDien?: TuDienHoSo }) =>
  quetKhachHang({
    nghiaVu: [{ id: "hv", domain: "thue", ngayHieuLuc: "2026-07-01", ngayHetHieuLuc: null, phamVi: o.phamVi }],
    canh: o.canh, entities: o.entities, customerDomains: ["thue"], thuocTinh: o.thuocTinh ?? {}, ngayDanhGia: "2026-12-09",
    tuDien: "tuDien" in o ? o.tuDien : TU_DIEN,
  }).get("hv")!;

test("rongNghia: đúng khi điều kiện nhận mọi lựa chọn của tập đóng; không xét trường số / text tự do / chọn nhiều", () => {
  assert.equal(rongNghia(CA_BA, TU_DIEN.loai_hinh_kinh_doanh), true);
  assert.equal(rongNghia(md("loai_hinh_kinh_doanh", "in", ["doanh_nghiep"]), TU_DIEN.loai_hinh_kinh_doanh), false);
  assert.equal(rongNghia(md("loai_hinh_kinh_doanh", "not_in", ["khac"]), TU_DIEN.loai_hinh_kinh_doanh), true);
  assert.equal(rongNghia(md("khoang_doanh_thu_ky_truoc", "eq", "den_3_ty"), TU_DIEN.khoang_doanh_thu_ky_truoc), false);
  assert.equal(rongNghia(md("niem_yet", "eq", true), TU_DIEN.niem_yet), false);
  assert.equal(rongNghia(md("niem_yet", "in", [true, false] as never), TU_DIEN.niem_yet), true);
  assert.equal(rongNghia(md("nhom_thu_nhap_tndn_d18k3", "contains_any", ["diem_a", "diem_b", "diem_c", "khong_co"]), TU_DIEN.nhom_thu_nhap_tndn_d18k3), false);
  assert.equal(rongNghia(md("so_lao_dong", "gte", 0), TU_DIEN.so_lao_dong), false);
  assert.equal(rongNghia(md("nganh", "neq", "x"), TU_DIEN.nganh), false);
  assert.equal(rongNghia(CA_BA, undefined), false); // trường không có trong từ điển: không đoán
});

test("rongNghia của S9 khớp quy tắc đếm của nghiên cứu (do-duyet-lib.mjs) trên mọi ca", () => {
  const ca: [DieuKienMayDoc, keyof typeof TU_DIEN][] = [
    [CA_BA, "loai_hinh_kinh_doanh"], [md("loai_hinh_kinh_doanh", "in", ["doanh_nghiep"]), "loai_hinh_kinh_doanh"],
    [md("loai_hinh_kinh_doanh", "neq", "x"), "loai_hinh_kinh_doanh"], [md("khoang_doanh_thu_ky_truoc", "not_in", []), "khoang_doanh_thu_ky_truoc"],
    [md("niem_yet", "eq", true), "niem_yet"], [md("niem_yet", "neq", "x"), "niem_yet"], [md("so_lao_dong", "gte", 0), "so_lao_dong"],
    [md("nhom_thu_nhap_tndn_d18k3", "contains", "diem_a"), "nhom_thu_nhap_tndn_d18k3"],
  ];
  for (const [dk, tr] of ca) assert.equal(rongNghia(dk, TU_DIEN[tr]), rongNghiaDo(dk, TU_DIEN[tr]), JSON.stringify(dk));
});

test("ca thật Luật 108 Đ10 k1: 'có điều kiện' + chỉ điều kiện rỗng nghĩa → cần bổ sung thu_vien_chua_du, với MỌI hồ sơ", () => {
  const o = { phamVi: "co_dieu_kien" as const, entities: [ent("nnt", { dieu_kien_may_doc: CA_BA })], canh: [canh("nnt")] };
  const hoSo: ThuocTinhKhachHang[] = [{ loai_hinh_kinh_doanh: "doanh_nghiep" }, { loai_hinh_kinh_doanh: "ho_kinh_doanh" }, {}];
  for (const thuocTinh of hoSo) {
    const d = mot({ ...o, thuocTinh });
    assert.equal(d.trang_thai_ap_dung, "chua_du_thong_tin", JSON.stringify(thuocTinh));
    assert.deepEqual(d.ly_do, ["thu_vien_chua_du"]);
    assert.deepEqual(d.thuoc_tinh_thieu, []); // không hỏi doanh nghiệp một câu mà mọi câu trả lời cho cùng kết quả
    assert.equal(d.dieu_kien[0].rong_nghia, true);
  }
});

test("trước khi siết (không truyền từ điển): hành vi cũ — áp dụng khi đã khai, ho_so_thieu khi trống", () => {
  const o = { phamVi: "co_dieu_kien" as const, entities: [ent("nnt", { dieu_kien_may_doc: CA_BA })], canh: [canh("nnt")], tuDien: undefined };
  assert.equal(mot({ ...o, thuocTinh: { loai_hinh_kinh_doanh: "doanh_nghiep" } }).trang_thai_ap_dung, "ap_dung");
  assert.deepEqual(mot(o).ly_do, ["ho_so_thieu"]);
});

test("phạm vi 'chung' đã xác nhận + điều kiện rỗng nghĩa → áp dụng, kể cả khi trường trống (Luật 108 Đ48 k6, Đ8)", () => {
  const d = mot({ phamVi: "chung", entities: [ent("nnt", { dieu_kien_may_doc: CA_BA })], canh: [canh("nnt")] });
  assert.equal(d.trang_thai_ap_dung, "ap_dung");
  assert.deepEqual(d.thuoc_tinh_thieu, []);
});

test("'có điều kiện' + rỗng nghĩa + một điều kiện thật: điều kiện thật quyết định", () => {
  const o = {
    phamVi: "co_dieu_kien" as const,
    entities: [ent("nnt", { dieu_kien_may_doc: CA_BA }), ent("dt", { loai_entity: "nguong", ma_dieu_kien: "C1", dieu_kien_may_doc: md("khoang_doanh_thu_ky_truoc", "eq", "den_3_ty") })],
    canh: [canh("nnt"), canh("dt", "dieu_kien")],
  };
  assert.equal(mot({ ...o, thuocTinh: { khoang_doanh_thu_ky_truoc: "den_3_ty" } }).trang_thai_ap_dung, "ap_dung");
  assert.equal(mot({ ...o, thuocTinh: { khoang_doanh_thu_ky_truoc: "tren_50_ty" } }).trang_thai_ap_dung, "khong_ap_dung");
  const trong = mot(o);
  assert.deepEqual([trong.ly_do, trong.thuoc_tinh_thieu], [["ho_so_thieu"], ["khoang_doanh_thu_ky_truoc"]]);
});

test("điều kiện rỗng nghĩa nhưng chưa duyệt / cạnh chưa duyệt: vẫn thu_vien_chua_du như mọi điều kiện chưa duyệt", () => {
  const d = mot({ phamVi: "co_dieu_kien", entities: [ent("nnt", { dieu_kien_may_doc: CA_BA, trang_thai_duyet: "cho_duyet" })], canh: [canh("nnt")],
    thuocTinh: { loai_hinh_kinh_doanh: "doanh_nghiep" } });
  assert.deepEqual(d.ly_do, ["thu_vien_chua_du"]);
  assert.equal(d.dieu_kien[0].nhom, "chua_xac_nhan");
});
