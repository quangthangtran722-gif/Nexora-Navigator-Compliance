// S9 kết luận trên mức thuế (nhật ký #27, migration 011): loại vẫn là `muc_thue`, không đổi thành nghĩa vụ. Dữ liệu theo đúng hình
// dạng X1 trả về cho TNDN Điều 10 (VBHN 113): ngưỡng → mức thuế. Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { tongHopKetQua } from "../lib/onboard.ts";
import { CHUA_GAN_PHONG, phanBoDiagnostic, phongBanNhan } from "../lib/pipeline/phanBoDiagnostic.ts";
import { dungThuVien, quetKhachHang, type DongCanhView, type EntityThuVien } from "../lib/pipeline/ruleEngine.ts";

const dong = (hv: string, e: string, loai: string, eLoai: string): DongCanhView => ({
  hanh_vi_id: hv, entity_id: e, loai_canh: loai, entity_trang_thai_duyet: "da_duyet", canh_trang_thai_duyet: "da_duyet", chi_mot_phan: false, entity_loai: eLoai,
});
const nguong = (id: string, gia_tri: string): EntityThuVien => ({
  id, ten_entity: id, loai_entity: "nguong", trang_thai_duyet: "da_duyet", pham_vi: "co_dieu_kien", ma_dieu_kien: "C1",
  dieu_kien_may_doc: { thuoc_tinh: "khoang_doanh_thu_ky_truoc", toan_tu: "eq", gia_tri }, khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null,
});
// T20 (k1) bị T15 (k2), T17 (k3) thay thế; T15, T17 có ngưỡng doanh thu
const ROWS = [
  dong("T15", "n3", "dieu_kien", "nguong"), dong("T17", "n50", "dieu_kien", "nguong"),
  dong("T20", "T15", "ngoai_le_thay_the", "muc_thue"), dong("T20", "T17", "ngoai_le_thay_the", "muc_thue"),
];
const muc = (id: string, phamVi: "chung" | "co_dieu_kien") => ({ id, domain: "thue", ngayHieuLuc: "2025-10-01", ngayHetHieuLuc: null, phamVi });

function quet(doanhThu: string | null, ids = ["T20", "T15", "T17"]) {
  const k = quetKhachHang({
    nghiaVu: [muc("T20", "chung"), muc("T15", "co_dieu_kien"), muc("T17", "co_dieu_kien")].filter((m) => ids.includes(m.id)),
    ...dungThuVien(ROWS, [nguong("n3", "den_3_ty"), nguong("n50", "tren_3_den_50_ty")]),
    customerDomains: ["thue"], thuocTinh: { khoang_doanh_thu_ky_truoc: doanhThu }, ngayDanhGia: "2026-12-02",
  });
  return ids.map((id) => k.get(id)!.trang_thai_ap_dung);
}

test("mỗi khoảng doanh thu nhận đúng một mức thuế suất (Đ10 k1–k3)", () => {
  assert.deepEqual(quet("den_3_ty"), ["khong_ap_dung", "ap_dung", "khong_ap_dung"]);
  assert.deepEqual(quet("tren_3_den_50_ty"), ["khong_ap_dung", "khong_ap_dung", "ap_dung"]);
  assert.deepEqual(quet("tren_50_ty"), ["ap_dung", "khong_ap_dung", "khong_ap_dung"]);
});

test("chưa khai doanh thu → cả ba mức cần bổ sung, không rơi về 20%", () => {
  assert.deepEqual(quet(null), ["chua_du_thong_tin", "chua_du_thong_tin", "chua_du_thong_tin"]);
});

test("mức thuế nguồn ngoại lệ chưa nạp vào tập quét → cần bổ sung (không đọc như một điều kiện)", () => {
  assert.deepEqual(quet("tren_50_ty", ["T20"]), ["chua_du_thong_tin"]);
});

test("'có điều kiện' mà chỉ nối chủ thể C0 → thư viện chưa đủ, không áp dụng cho mọi DN (TNDN Đ5 k1 thiếu điều kiện đổi năm tài chính)", () => {
  const dn: EntityThuVien = {
    id: "dn", ten_entity: "Doanh nghiệp", loai_entity: "chu_the", trang_thai_duyet: "da_duyet", pham_vi: "chung", ma_dieu_kien: "C0",
    dieu_kien_may_doc: null, khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null,
  };
  const chay = (phamVi: "chung" | "co_dieu_kien") =>
    quetKhachHang({
      nghiaVu: [muc("tb", phamVi)], ...dungThuVien([dong("tb", "dn", "ap_dung_cho", "chu_the")], [dn]),
      customerDomains: ["thue"], thuocTinh: { ky_tinh_thue_tndn: "nam_duong_lich" }, ngayDanhGia: "2026-12-02",
    }).get("tb")!;
  assert.equal(chay("co_dieu_kien").trang_thai_ap_dung, "chua_du_thong_tin");
  assert.deepEqual(chay("co_dieu_kien").ly_do, ["thu_vien_chua_du"]);
  assert.equal(chay("chung").trang_thai_ap_dung, "ap_dung");
});

test("mức thuế không giao phòng nào, kể cả khi có Ban Giám đốc; nghĩa vụ không có phòng khớp → dòng chưa gắn phòng", () => {
  const phong = [{ id: "gd", slug_phong_ban: "ban_giam_doc" }, { id: "kt", slug_phong_ban: "ke_toan" }];
  assert.deepEqual(phongBanNhan([], phong, "muc_thue").phong, []);
  assert.deepEqual(phongBanNhan(["nhan_su"], phong).phong.map((p) => p.id), ["gd"]);
  assert.match(phongBanNhan(["nhan_su"], [phong[1]]).ghiChu!, /chưa gắn phòng/);
});

test("R1: dòng chưa gắn phòng giữ id qua các lượt quét; có phòng khớp thì chính dòng đó được gán phòng", () => {
  const cu = [{ id: "d1", department_id: CHUA_GAN_PHONG, trang_thai_duyet: "cho_duyet" }];
  assert.deepEqual(phanBoDiagnostic([], [CHUA_GAN_PHONG]).taoMoi, [CHUA_GAN_PHONG]);
  assert.deepEqual(phanBoDiagnostic(cu, [CHUA_GAN_PHONG]), { capNhat: [{ id: "d1", department_id: CHUA_GAN_PHONG }], taoMoi: [], thua: [] });
  assert.deepEqual(phanBoDiagnostic(cu, ["kt"]), { capNhat: [{ id: "d1", department_id: "kt" }], taoMoi: [], thua: [] });
});

test("mức thuế không được đếm là nghĩa vụ ở màn kết quả đăng ký", () => {
  const vb = { so_hieu: "113/VBHN-VPQH", ten_van_ban: "Luật Thuế TNDN" };
  const r = tongHopKetQua("kh", [
    { entity_id: "T15", loai_entity: "muc_thue", ten_entity: "Mức thuế suất 15%", dieu_khoan: "Điều 10, khoản 2", van_ban: vb, trang_thai_ap_dung: "ap_dung", thuoc_tinh_thieu: [], diagnostic_ids: ["d1"] },
    { entity_id: "hv", loai_entity: "hanh_vi", ten_entity: "Thông báo", dieu_khoan: "Điều 5, khoản 1", van_ban: vb, trang_thai_ap_dung: "ap_dung", thuoc_tinh_thieu: [], diagnostic_ids: ["d2"] },
  ], [{ id: "d1", department_id: null }, { id: "d2", department_id: null }], []);
  assert.equal(r.tong_nghia_vu, 1);
  assert.deepEqual(r.muc_thue.map((m) => m.entity_id), ["T15"]);
  assert.deepEqual(r.ket_qua.map((k) => [k.entity_id, k.ten_phong_ban]), [["hv", null]]);
});
