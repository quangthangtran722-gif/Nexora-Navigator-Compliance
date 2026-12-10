// Giải thích kết luận S9 từ dấu vết đã lưu (lib/pipeline/giaiThich.ts) — khối "Vì sao áp dụng" và trang Cập nhật khách hàng.
// Dấu vết đi qua JSON như khi ghi vào pipeline_runs.output (undefined bị bỏ). Ba doanh nghiệp §10 làm đầu vào thật.
// Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { giaiThichKetLuan } from "../lib/pipeline/giaiThich.ts";
import { quetKhachHang, type DanhGia } from "../lib/pipeline/ruleEngine.ts";
import { MA_NGAY_THEO_TRUONG } from "../lib/tuDienHoSo.ts";
import { CANH, ENTITIES, HO_SO, NGAY_DANH_GIA, NGHIA_VU, THOI_HAN } from "./fixtures/baDoanhNghiep.ts";

const quet = (id: "A" | "B" | "C", ngayDanhGia = NGAY_DANH_GIA) =>
  quetKhachHang({
    nghiaVu: NGHIA_VU,
    canh: CANH,
    entities: ENTITIES,
    thoiHan: THOI_HAN,
    maNgayTheoTruong: MA_NGAY_THEO_TRUONG,
    customerDomains: ["thue", "doanh_nghiep"],
    thuocTinh: HO_SO.find((h) => h.id === id)!.thuocTinh,
    ngayDanhGia,
  });
// Như filterDomain ghi: { entity_id, ten_entity, …, ...DanhGia } rồi lưu JSON
const luu = (entityId: string, d: DanhGia) => JSON.parse(JSON.stringify({ entity_id: entityId, ten_entity: entityId, ...d }));

test("áp dụng: chủ thể C0 (dieu_kien_may_doc null) không làm vỡ, không hiện giá trị hồ sơ", () => {
  const g = giaiThichKetLuan("ap_dung", luu("L1", quet("A").get("L1")!));
  assert.deepEqual(g.cau, {
    kieu: "ap_dung",
    ngayHieuLuc: quet("A").get("L1")!.ngay_hieu_luc,
  });
  assert.equal(g.dieuKien.length, 1);
  assert.equal(g.dieuKien[0].nhom, "chung");
  assert.equal(g.dieuKien[0].thuocTinh, null);
  assert.equal(g.dieuKien[0].hienGiaTri, false);
});

test("áp dụng: giá trị hồ sơ lấy từ gia_tri_ho_so (không còn 'Chưa trả lời' với mọi dòng)", () => {
  const g = giaiThichKetLuan("ap_dung", luu("L3", quet("A").get("L3")!));
  const loaiHinh = g.dieuKien.find((d) => d.thuocTinh === "loai_hinh_doanh_nghiep")!;
  assert.equal(loaiHinh.giaTri, "co_phan");
  assert.equal(loaiHinh.hienGiaTri, true);
  assert.equal(loaiHinh.ketQua, true);
});

test("không áp dụng vì điều kiện: câu đúng lý do, điều kiện sai đứng đầu, rồi chưa xác định, rồi thỏa", () => {
  const g = giaiThichKetLuan("khong_ap_dung", luu("L3", quet("B").get("L3")!));
  assert.deepEqual(g.cau, { kieu: "dieu_kien_khong_thoa" });
  assert.deepEqual(
    g.dieuKien.map((d) => d.ketQua),
    [false, null],
  );
  assert.equal(g.dieuKien[0].giaTri, "tnhh_1tv");
  assert.equal(g.dieuKien[1].lyDo, "ho_so_thieu");

  const x3 = giaiThichKetLuan("khong_ap_dung", luu("X3", quet("C").get("X3")!));
  assert.deepEqual(
    x3.dieuKien.map((d) => d.ketQua),
    [false, null, true],
  );
});

test("sắp áp dụng: giữ ngày hiệu lực của dấu vết", () => {
  const d = quet("A", "2000-01-01").get("L1")!;
  assert.equal(d.trang_thai_ap_dung, "sap_ap_dung");
  assert.deepEqual(giaiThichKetLuan("sap_ap_dung", luu("L1", d)).cau, {
    kieu: "sap_ap_dung",
    ngayHieuLuc: d.ngay_hieu_luc,
  });
});

test("cần bổ sung: trả đúng mảng lý do", () => {
  const d = quet("A").get("N2")!;
  assert.deepEqual(giaiThichKetLuan("chua_du_thong_tin", luu("N2", d)).cau, {
    kieu: "can_bo_sung",
    lyDo: d.ly_do,
  });
});

test("không áp dụng vì ngoại lệ bác bỏ / thay thế: nêu đúng ngoại lệ đã thỏa", () => {
  const goc = quet("C").get("N1")!; // áp dụng, có hai ngoại lệ thay thế không thỏa
  const bacBo = {
    ...goc,
    trang_thai_ap_dung: "khong_ap_dung",
    ly_do_khong_ap_dung: "bi_ngoai_le_bac_bo",
    ngoai_le: [
      {
        entity_id: "K9",
        loai: "bac_bo",
        chi_mot_phan: false,
        ket_qua: "thoa",
        ly_do: [],
        thuoc_tinh_thieu: [],
      },
      ...goc.ngoai_le,
    ],
  };
  assert.deepEqual(giaiThichKetLuan("khong_ap_dung", luu("N1", bacBo as DanhGia)).cau, { kieu: "bi_ngoai_le_bac_bo", ngoaiLe: ["K9"] });

  const thayThe = {
    ...goc,
    trang_thai_ap_dung: "khong_ap_dung",
    ly_do_khong_ap_dung: "bi_thay_the",
    thay_bang: "N2",
    ngoai_le: goc.ngoai_le.map((n) => (n.entity_id === "N2" ? { ...n, ket_qua: "thoa" } : n)),
  };
  assert.deepEqual(giaiThichKetLuan("khong_ap_dung", luu("N1", thayThe as DanhGia)).cau, { kieu: "bi_thay_the", ngoaiLe: ["N2"], thayBang: "N2" });
});

test("không suy diễn: không có dấu vết, dấu vết dạng cũ, hoặc lệch trạng thái → khong_co_dau_vet", () => {
  const rong = { cau: { kieu: "khong_co_dau_vet" }, dieuKien: [], ngoaiLe: [] };
  assert.deepEqual(giaiThichKetLuan("ap_dung", undefined), rong);
  // Dạng trước khi viết lại S9: ly_do là chuỗi, giá trị ở gia_tri_khach_hang
  const cu = {
    entity_id: "L1",
    trang_thai_ap_dung: "khong_ap_dung",
    ly_do: "dieu_kien_khong_thoa",
    dieu_kien: [
      {
        ten_entity: "x",
        dieu_kien_may_doc: { thuoc_tinh: "a" },
        gia_tri_khach_hang: 1,
        ket_qua: false,
      },
    ],
  };
  assert.deepEqual(giaiThichKetLuan("khong_ap_dung", cu), rong);
  // Dấu vết nói áp dụng, kết luận đang hiện là không áp dụng (lần quét sau chưa có dấu vết) → không mượn lý do cũ
  assert.deepEqual(giaiThichKetLuan("khong_ap_dung", luu("L1", quet("A").get("L1")!)), rong);
});
