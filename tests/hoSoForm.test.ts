// Form hồ sơ 9 trường — logic thuần của HS1 / HS2 (lib/hoSoForm.ts, HE_THONG §9.2). Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { cauHoiBoSung, cauHoiHien, donTraLoi, nghiaVuDungTruong, traLoiCau, truongDaDoi, type CauHoi, type TraLoi } from "../lib/hoSoForm.ts";
import { TRUONG_NGAY_V1, TU_DIEN_HO_SO_V1 } from "../lib/tuDienHoSo.ts";

// Như RPC cau_hoi_ho_so() trả về khi thư viện dùng đủ 9 trường
const DS: CauHoi[] = [
  ...TU_DIEN_HO_SO_V1.map((t): CauHoi => ({ ...t, lua_chon: t.lua_chon?.map((l) => l.gia_tri) ?? null, can_cu: [] })),
  ...TRUONG_NGAY_V1.map((ma): CauHoi => ({ ma, cau_hoi: "Ngày thay đổi", kieu: "date", lua_chon: null, phan: 2, tang: "T3", hien_khi: null, ma_ngay: null, can_cu: [] })),
];
const RONG: TraLoi = { thuoc_tinh: {}, thuoc_tinh_trong: {} };
const ma = (cs: CauHoi[]) => cs.map((c) => c.ma);

test("hien_khi: CTCP thấy niêm yết, TNHH và chưa trả lời thì không", () => {
  const p1 = DS.filter((c) => c.phan === 1);
  assert.ok(ma(cauHoiHien(p1, { loai_hinh_doanh_nghiep: "co_phan" })).includes("niem_yet"));
  assert.ok(!ma(cauHoiHien(p1, { loai_hinh_doanh_nghiep: "tnhh_1tv" })).includes("niem_yet"));
  assert.ok(!ma(cauHoiHien(p1, {})).includes("niem_yet"));
});

test("nhóm thu nhập Đ18 k3 chỉ hỏi khi doanh thu ≤ 50 tỷ", () => {
  const hien = (dt: string) => ma(cauHoiHien(DS, { khoang_doanh_thu_ky_truoc: dt })).includes("nhom_thu_nhap_tndn_d18k3");
  assert.deepEqual(["den_3_ty", "tren_3_den_50_ty", "tren_50_ty", "chua_co_ky_truoc"].map(hien), [true, true, false, false]);
});

test("câu ngày chỉ hiện khi sự kiện = Có, đứng ngay sau câu sự kiện", () => {
  const hien = ma(cauHoiHien(DS, { chuyen_nhuong_von: true, doi_thong_tin_dang_ky: false }));
  assert.equal(hien[hien.indexOf("chuyen_nhuong_von") + 1], "ngay_chuyen_nhuong_von");
  assert.ok(!hien.includes("ngay_doi_thong_tin_dang_ky"));
});

test("thư viện không dùng trường nào → không có câu hỏi nào (form không giữ danh sách cứng)", () => {
  assert.deepEqual(cauHoiHien([], { loai_hinh_doanh_nghiep: "co_phan" }), []);
});

test("để trống: null + lý do lưu riêng; trả lời lại thì lý do mất; không bao giờ có cả hai", () => {
  const a = traLoiCau(RONG, "ky_tinh_thue_tndn", null, "khong_muon_tra_loi");
  assert.deepEqual(a, { thuoc_tinh: { ky_tinh_thue_tndn: null }, thuoc_tinh_trong: { ky_tinh_thue_tndn: "khong_muon_tra_loi" } });
  const b = traLoiCau(a, "ky_tinh_thue_tndn", "nam_duong_lich");
  assert.deepEqual(b, { thuoc_tinh: { ky_tinh_thue_tndn: "nam_duong_lich" }, thuoc_tinh_trong: {} });
});

test("chọn nhiều: 'Không có' loại trừ nhóm khác hai chiều; bỏ hết ô = chưa trả lời", () => {
  const f = "nhom_thu_nhap_tndn_d18k3";
  assert.deepEqual(traLoiCau(RONG, f, ["diem_a", "khong_co"]).thuoc_tinh[f], ["khong_co"]);
  assert.deepEqual(traLoiCau(RONG, f, ["khong_co", "diem_c"]).thuoc_tinh[f], ["diem_c"]);
  assert.deepEqual(traLoiCau(traLoiCau(RONG, f, ["diem_a"]), f, []), RONG);
});

test("đổi CTCP → TNHH: bỏ niêm yết, đổi cổ đông và ngày của nó; giữ trường khác và trường cũ", () => {
  const sau = donTraLoi({
    thuoc_tinh: {
      loai_hinh_doanh_nghiep: "tnhh_1tv", niem_yet: true, doi_co_dong_ndt_nuoc_ngoai: true, ngay_doi_co_dong_ndt_nuoc_ngoai: "2026-11-03",
      chuyen_nhuong_von: true, ngay_chuyen_nhuong_von: "2026-10-01", loai_hinh_kinh_doanh: "cong_ty_tnhh",
    },
    thuoc_tinh_trong: {},
  });
  assert.deepEqual(sau.thuoc_tinh, {
    loai_hinh_doanh_nghiep: "tnhh_1tv", chuyen_nhuong_von: true, ngay_chuyen_nhuong_von: "2026-10-01", loai_hinh_kinh_doanh: "cong_ty_tnhh",
  });
});

test("sự kiện đổi Có → Không: bỏ ngày và lý do để trống của ngày", () => {
  const sau = donTraLoi({ thuoc_tinh: { chuyen_nhuong_von: false, ngay_chuyen_nhuong_von: null }, thuoc_tinh_trong: { ngay_chuyen_nhuong_von: "khong_chac" } });
  assert.deepEqual(sau, { thuoc_tinh: { chuyen_nhuong_von: false }, thuoc_tinh_trong: {} });
});

test("hỏi bổ sung gom theo trường, kéo trường điều kiện hiện và trường ngày; trường form không hỏi phải hiện ra", () => {
  const { hoi, khongHoi } = cauHoiBoSung(DS, ["nhom_thu_nhap_tndn_d18k3", "chuyen_nhuong_von", "chuyen_nhuong_von", "loai_hinh_kinh_doanh"]);
  assert.deepEqual(ma(hoi).sort(), ["chuyen_nhuong_von", "khoang_doanh_thu_ky_truoc", "ngay_chuyen_nhuong_von", "nhom_thu_nhap_tndn_d18k3"]);
  assert.deepEqual(khongHoi, ["loai_hinh_kinh_doanh"]);
});

test("trường đổi → đúng tập nghĩa vụ chạy lại, cả hai chiều cạnh; trường ngày kéo điều kiện của câu sự kiện", () => {
  const dk = (id: string, t: string) => ({ id, loai_entity: "dieu_kien", dieu_kien_may_doc: { thuoc_tinh: t } });
  const hv = (id: string) => ({ id, loai_entity: "hanh_vi", dieu_kien_may_doc: null });
  const entities = [dk("d1", "khoang_doanh_thu_ky_truoc"), dk("d2", "chuyen_nhuong_von"), hv("N2"), hv("N3"), hv("L1"), hv("X")];
  const canh = [
    { source_id: "d1", target_id: "N2" }, { source_id: "N3", target_id: "d1" }, { source_id: "d2", target_id: "X" }, { source_id: "L1", target_id: null },
  ];
  assert.deepEqual(nghiaVuDungTruong(["khoang_doanh_thu_ky_truoc"], entities, canh), ["N2", "N3"]);
  assert.deepEqual(nghiaVuDungTruong(["ngay_chuyen_nhuong_von"], entities, canh), ["X"]);
  assert.deepEqual(nghiaVuDungTruong([], entities, canh), []);
});

test("truongDaDoi: null và vắng là một; mảng so theo nội dung; trường bị bỏ cũng tính", () => {
  assert.deepEqual(truongDaDoi({ a: null, b: ["x"], c: true, d: 1 }, { b: ["x"], d: 2 }), ["c", "d"]);
});
