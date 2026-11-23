// Bộ hồi quy A/B/C — so TỪNG Ô với kết quả mong đợi §10.4 (PLAN.md §3 S9). Một trong ba điều kiện để báo "đủ ba điều kiện,
// sẵn sàng bật" (nhật ký #21, #23). Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { phongBanNhan } from "../lib/pipeline/phanBoDiagnostic.ts";
import { quetKhachHang, type DanhGia } from "../lib/pipeline/ruleEngine.ts";
import { MA_NGAY_THEO_TRUONG } from "../lib/tuDienHoSo.ts";
import { CANH, ENTITIES, HO_SO, NGAY_DANH_GIA, NGHIA_VU, THOI_HAN } from "./fixtures/baDoanhNghiep.ts";

const quet = (id: "A" | "B" | "C") => {
  const hs = HO_SO.find((h) => h.id === id)!;
  return quetKhachHang({
    nghiaVu: NGHIA_VU, canh: CANH, entities: ENTITIES, thoiHan: THOI_HAN, maNgayTheoTruong: MA_NGAY_THEO_TRUONG,
    customerDomains: ["thue", "doanh_nghiep"], thuocTinh: hs.thuocTinh, ngayDanhGia: NGAY_DANH_GIA,
  });
};
const phong = (id: "A" | "B" | "C", nv: string) => {
  const hs = HO_SO.find((h) => h.id === id)!;
  const departments = hs.phongBan.map((slug) => ({ id: slug, slug_phong_ban: slug }));
  return phongBanNhan(NGHIA_VU.find((n) => n.id === nv)!.primary_departments, departments).phong.map((d) => d.slug_phong_ban);
};

// [nghĩa vụ, A, B, C] — "ap" áp dụng · "ko" không áp dụng · "bs:<lý do>" cần bổ sung
const BANG_10_4: [string, string, string, string][] = [
  ["L1", "ap", "ap", "ap"],
  ["L2", "ko", "ap", "ko"],
  ["L3", "ap", "ko", "ko"],
  ["T1", "ko", "ap", "ko"],
  ["N2", "bs:can_chuyen_mon", "ko", "ko"],
  ["N3", "ko", "bs:can_chuyen_mon", "ko"],
  ["X3", "ko", "ap", "ko"],
  ["N1", "bs:can_chuyen_mon", "bs:can_chuyen_mon", "ap"],
];
const ma = (d: DanhGia) =>
  d.trang_thai_ap_dung === "ap_dung" ? "ap" : d.trang_thai_ap_dung === "khong_ap_dung" ? "ko" : d.trang_thai_ap_dung === "chua_du_thong_tin" ? `bs:${d.ly_do.join(",")}` : d.trang_thai_ap_dung;

for (const [i, dn] of (["A", "B", "C"] as const).entries()) {
  test(`§10.4 — doanh nghiệp ${dn}: mọi ô khớp`, () => {
    const kq = quet(dn);
    for (const dong of BANG_10_4) assert.equal(ma(kq.get(dong[0])!), dong[i + 1], `${dong[0]} × ${dn}`);
  });
}

test("§10.4 — phòng ban nhận", () => {
  assert.deepEqual(phong("A", "L1"), ["ban_giam_doc"]);
  assert.deepEqual(phong("B", "L1"), ["van_hanh"]); // B không có Ban giám đốc
  assert.deepEqual(phong("C", "L1"), ["ban_giam_doc"]);
  assert.deepEqual(phong("B", "L2"), ["van_hanh"]);
  assert.deepEqual(phong("A", "L3"), ["ban_giam_doc"]);
  for (const nv of ["T1", "X3", "N1"]) assert.deepEqual(phong("B", nv), ["ke_toan"]);
});

test("§10.4 — lý do và phụ thuộc: N1 phụ thuộc N2 (A) / N3 (B); X3 một phần không bác bỏ N3; K4 chưa xác định", () => {
  const a = quet("A"), b = quet("B");
  assert.deepEqual(a.get("N1")!.phu_thuoc, ["N2"]);
  assert.deepEqual(b.get("N1")!.phu_thuoc, ["N3"]);
  const n3 = b.get("N3")!.ngoai_le;
  assert.equal(n3.find((x) => x.entity_id === "X3")!.ket_qua, "bo_qua_mot_phan");
  assert.equal(n3.find((x) => x.entity_id === "K4")!.ket_qua, "chua_xac_dinh");
  assert.equal(a.get("N2")!.ngoai_le.find((x) => x.entity_id === "X3")!.ket_qua, "bo_qua_mot_phan");
});

test("§10.4 — C × N1: N2, N3 không thỏa → không bị thay → áp dụng; C × X3: sai thắng thiếu (doanh thu > 50 tỷ, nhóm thu nhập không hỏi)", () => {
  const c = quet("C");
  assert.equal(c.get("N1")!.trang_thai_ap_dung, "ap_dung");
  assert.deepEqual(c.get("N1")!.ngoai_le.map((x) => x.ket_qua), ["khong_thoa", "khong_thoa"]);
  assert.equal(c.get("X3")!.ly_do_khong_ap_dung, "dieu_kien_khong_thoa");
});

test("§10.4 — thời hạn: nguyên văn + ngày sự kiện DN đã khai, không có ngày hạn", () => {
  assert.deepEqual(quet("B").get("L2")!.thoi_han, [
    { nguyen_van: "trong thời hạn 10 ngày kể từ ngày có thay đổi", ngay_su_kien: [{ truong: "ngay_doi_thong_tin_dang_ky", ngay: "2026-11-05" }] },
  ]);
  assert.deepEqual(quet("A").get("L3")!.thoi_han[0].ngay_su_kien, [{ truong: "ngay_doi_co_dong_ndt_nuoc_ngoai", ngay: "2026-11-03" }]);
  assert.deepEqual(quet("B").get("T1")!.thoi_han, [{ nguyen_van: "trước khi thực hiện", ngay_su_kien: [] }]);
  assert.deepEqual(quet("A").get("L2")!.thoi_han, []); // không áp dụng → không có thời hạn
});

test("§10.5 — phân hóa: ba doanh nghiệp ra ba tập 'áp dụng' khác nhau", () => {
  const tap = (dn: "A" | "B" | "C") => [...quet(dn)].filter(([, d]) => d.trang_thai_ap_dung === "ap_dung").map(([k]) => k).sort();
  assert.deepEqual(tap("A"), ["L1", "L3"]);
  assert.deepEqual(tap("B"), ["L1", "L2", "T1", "X3"]);
  assert.deepEqual(tap("C"), ["L1", "N1"]);
});
