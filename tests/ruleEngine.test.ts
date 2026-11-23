// Test S9 (code thuần) theo PLAN.md §3 S9 bảng test #1–#12 + chốt chặn số liệu của generate. Chạy: npm test
// Viết lại 23/11: hai test cũ mã hóa lỗi ("chủ thể chung / hanh_vi không cạnh → áp dụng mọi DN", "chủ thể chưa duyệt → không
// thêm điều kiện") đã thay bằng #1–#3.
import assert from "node:assert/strict";
import { test } from "node:test";

import { numbersNotInSource } from "../lib/pipeline/generateDiagnostic.prompt.ts";
import { phanBoDiagnostic } from "../lib/pipeline/phanBoDiagnostic.ts";
import {
  evaluateCondition,
  quetKhachHang,
  thuocTinhRuleEngine,
  todayInVietnam,
  type CanhNghiaVu,
  type DieuKienMayDoc,
  type EntityThuVien,
  type NghiaVuQuet,
  type ThuocTinhKhachHang,
} from "../lib/pipeline/ruleEngine.ts";

const NGAY = "2026-11-08";
const ent = (id: string, x: Partial<EntityThuVien> = {}): EntityThuVien => ({
  id, ten_entity: id, loai_entity: "dieu_kien", trang_thai_duyet: "da_duyet", pham_vi: null, ma_dieu_kien: null,
  dieu_kien_may_doc: null, khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null, ...x,
});
const md = (thuoc_tinh: string, toan_tu: DieuKienMayDoc["toan_tu"], gia_tri: DieuKienMayDoc["gia_tri"]) => ({ thuoc_tinh, toan_tu, gia_tri });
const canh = (entity_id: string, x: Partial<CanhNghiaVu> = {}): CanhNghiaVu =>
  ({ hanh_vi_id: "hv", entity_id, loai_canh: "dieu_kien", canh_trang_thai_duyet: "da_duyet", chi_mot_phan: false, ...x });
const nv = (x: Partial<NghiaVuQuet> = {}): NghiaVuQuet => ({ id: "hv", domain: "thue", ngayHieuLuc: "2026-07-01", ngayHetHieuLuc: null, phamVi: null, ...x });

// Quét một nghĩa vụ "hv" (cộng các nghĩa vụ phụ nếu có)
const mot = (o: { entities?: EntityThuVien[]; canh?: CanhNghiaVu[]; nghiaVu?: NghiaVuQuet[]; thuocTinh?: ThuocTinhKhachHang; ngay?: string; domains?: string[] } = {}) =>
  quetKhachHang({
    nghiaVu: o.nghiaVu ?? [nv()], canh: o.canh ?? [], entities: o.entities ?? [], customerDomains: o.domains ?? ["thue"],
    thuocTinh: o.thuocTinh ?? {}, ngayDanhGia: o.ngay ?? NGAY,
  }).get("hv")!;

test("#1 chủ thể đã duyệt, không máy đọc, pham_vi null → chưa xác nhận → cần bổ sung thu_vien_chua_du, KHÔNG áp dụng", () => {
  const d = mot({ entities: [ent("ct", { loai_entity: "chu_the" })], canh: [canh("ct", { loai_canh: "ap_dung_cho" })] });
  assert.equal(d.trang_thai_ap_dung, "chua_du_thong_tin");
  assert.deepEqual(d.ly_do, ["thu_vien_chua_du"]);
  assert.equal(d.dieu_kien[0].nhom, "chua_xac_nhan");
});

test("#2 như #1 nhưng chủ thể đã xác nhận pham_vi = chung (C0) → áp dụng", () => {
  const d = mot({ entities: [ent("ct", { loai_entity: "chu_the", pham_vi: "chung", ma_dieu_kien: "C0" })], canh: [canh("ct", { loai_canh: "ap_dung_cho" })] });
  assert.equal(d.trang_thai_ap_dung, "ap_dung");
});

test("#3 nghĩa vụ không có cạnh nào: pham_vi null → thu_vien_chua_du; pham_vi chung → áp dụng", () => {
  assert.deepEqual(mot().ly_do, ["thu_vien_chua_du"]);
  assert.equal(mot({ nghiaVu: [nv({ phamVi: "chung" })] }).trang_thai_ap_dung, "ap_dung");
});

test("#6 một điều kiện sai + một chưa xác định → không áp dụng (sai thắng thiếu)", () => {
  const d = mot({
    entities: [ent("a", { dieu_kien_may_doc: md("x", "eq", true) }), ent("b", { khong_hinh_thuc_hoa: true, ma_dieu_kien: "C6" })],
    canh: [canh("a"), canh("b")], thuocTinh: { x: false },
  });
  assert.equal(d.trang_thai_ap_dung, "khong_ap_dung");
  assert.equal(d.ly_do_khong_ap_dung, "dieu_kien_khong_thoa");
});

test("#7 ba lý do: C6 → can_chuyen_mon; C4 có văn bản đích → thu_vien_chua_du; trường null → ho_so_thieu + tên trường", () => {
  const voi = (e: EntityThuVien, thuocTinh: ThuocTinhKhachHang = {}) => mot({ entities: [e], canh: [canh(e.id)], thuocTinh });
  assert.deepEqual(voi(ent("c6", { khong_hinh_thuc_hoa: true, ma_dieu_kien: "C6" })).ly_do, ["can_chuyen_mon"]);
  const c4 = voi(ent("c4", { khong_hinh_thuc_hoa: true, ma_dieu_kien: "C4", van_ban_dan_chieu: "252/2026/NĐ-CP" }));
  assert.deepEqual(c4.ly_do, ["thu_vien_chua_du"]);
  assert.equal(c4.dieu_kien[0].van_ban_dan_chieu, "252/2026/NĐ-CP");
  // "Không chắc" và "Không muốn trả lời" đều lưu null trong thuoc_tinh (§9.2 nguyên tắc 7)
  const thieu = voi(ent("dt", { dieu_kien_may_doc: md("khoang_doanh_thu_ky_truoc", "eq", "den_3_ty") }), { khoang_doanh_thu_ky_truoc: null });
  assert.deepEqual(thieu.ly_do, ["ho_so_thieu"]);
  assert.deepEqual(thieu.thuoc_tinh_thieu, ["khoang_doanh_thu_ky_truoc"]);
  // hai lý do cùng lúc
  const hai = mot({
    entities: [ent("c6", { khong_hinh_thuc_hoa: true, ma_dieu_kien: "C6" }), ent("dt", { dieu_kien_may_doc: md("y", "eq", 1) })],
    canh: [canh("c6"), canh("dt")],
  });
  assert.deepEqual(hai.ly_do, ["can_chuyen_mon", "ho_so_thieu"]);
});

test("#8 ngoại lệ: chỉ xét khi gốc thỏa; bác bỏ; thay thế; bác bỏ thỏa thắng ngoại lệ chưa xác định; vòng", () => {
  const thoa = ent("gốc", { dieu_kien_may_doc: md("g", "eq", true) });
  const bb = ent("bb", { dieu_kien_may_doc: md("b", "eq", true) });
  const c6 = ent("c6", { khong_hinh_thuc_hoa: true, ma_dieu_kien: "C6" });
  const base = { entities: [thoa, bb, c6] };
  const ngl = (id: string, loai: CanhNghiaVu["loai_canh"] = "ngoai_le_bac_bo") => canh(id, { loai_canh: loai });
  // gốc không thỏa → không áp dụng, ngoại lệ "chua_xet"
  const ko = mot({ ...base, canh: [canh("gốc"), ngl("bb")], thuocTinh: { g: false, b: true } });
  assert.equal(ko.ly_do_khong_ap_dung, "dieu_kien_khong_thoa");
  assert.equal(ko.ngoai_le[0].ket_qua, "chua_xet");
  // bác bỏ thỏa → không áp dụng, kể cả khi có ngoại lệ khác chưa xác định
  const bac = mot({ ...base, canh: [canh("gốc"), ngl("c6"), ngl("bb")], thuocTinh: { g: true, b: true } });
  assert.equal(bac.ly_do_khong_ap_dung, "bi_ngoai_le_bac_bo");
  // bác bỏ không thỏa + ngoại lệ chưa xác định → cần bổ sung theo lý do của ngoại lệ đó
  const bs = mot({ ...base, canh: [canh("gốc"), ngl("c6"), ngl("bb")], thuocTinh: { g: true, b: false } });
  assert.deepEqual(bs.ly_do, ["can_chuyen_mon"]);
  // trường của ngoại lệ trống → ho_so_thieu + tên trường (hỏi bổ sung cần biết trường nào)
  const thieu = mot({ ...base, canh: [canh("gốc"), ngl("bb")], thuocTinh: { g: true } });
  assert.deepEqual([thieu.ly_do, thieu.thuoc_tinh_thieu], [["ho_so_thieu"], ["b"]]);
  // thay thế bởi nghĩa vụ khác đang áp dụng → không áp dụng, ghi nghĩa vụ thay
  const thay = mot({
    nghiaVu: [nv(), nv({ id: "hv2", phamVi: "chung" })], entities: [thoa], canh: [canh("gốc"), ngl("hv2", "ngoai_le_thay_the")], thuocTinh: { g: true },
  });
  assert.deepEqual([thay.ly_do_khong_ap_dung, thay.thay_bang], ["bi_thay_the", "hv2"]);
  // vòng: hv thay hv2, hv2 thay hv → cả hai thu_vien_chua_du
  const vong = quetKhachHang({
    nghiaVu: [nv({ phamVi: "chung" }), nv({ id: "hv2", phamVi: "chung" })],
    canh: [canh("hv2", { loai_canh: "ngoai_le_thay_the" }), canh("hv", { hanh_vi_id: "hv2", loai_canh: "ngoai_le_thay_the" })],
    entities: [], customerDomains: ["thue"], thuocTinh: {}, ngayDanhGia: NGAY,
  });
  for (const id of ["hv", "hv2"]) assert.deepEqual(vong.get(id)!.ly_do, ["thu_vien_chua_du"], id);
});

test("#8b ngoại lệ một phần không bác bỏ gốc; nghĩa vụ ngoại lệ có kết luận riêng", () => {
  const r = quetKhachHang({
    nghiaVu: [nv({ phamVi: "chung" }), nv({ id: "x", phamVi: "chung" })],
    canh: [canh("x", { loai_canh: "ngoai_le_bac_bo", chi_mot_phan: true })], entities: [], customerDomains: ["thue"], thuocTinh: {}, ngayDanhGia: NGAY,
  });
  assert.equal(r.get("hv")!.trang_thai_ap_dung, "ap_dung");
  assert.equal(r.get("hv")!.ngoai_le[0].ket_qua, "bo_qua_mot_phan");
  assert.equal(r.get("x")!.trang_thai_ap_dung, "ap_dung");
});

test("#9 hết hiệu lực: ngày hết hiệu lực trước ngày đánh giá → không áp dụng; đổi ngày đánh giá đổi kết quả; sắp áp dụng", () => {
  const n = [nv({ phamVi: "chung", ngayHetHieuLuc: "2026-12-31" })];
  assert.equal(mot({ nghiaVu: n }).trang_thai_ap_dung, "ap_dung");
  assert.equal(mot({ nghiaVu: n, ngay: "2027-01-01" }).ly_do_khong_ap_dung, "het_hieu_luc");
  assert.equal(mot({ nghiaVu: [nv({ phamVi: "chung", ngayHieuLuc: "2027-01-01" })] }).trang_thai_ap_dung, "sap_ap_dung");
  assert.equal(mot({ nghiaVu: [nv({ phamVi: "chung" })], domains: ["ke_toan"] }).ly_do_khong_ap_dung, "ngoai_linh_vuc");
});

test("#10 khoảng doanh thu với in; kiểu ngày so được", () => {
  const dt = md("khoang_doanh_thu_ky_truoc", "in", ["den_3_ty", "tren_3_den_50_ty"]);
  assert.equal(evaluateCondition(dt, "den_3_ty"), true);
  assert.equal(evaluateCondition(dt, "tren_50_ty"), false);
  assert.equal(evaluateCondition(md("ngay", "lt", "2026-07-01"), "2026-06-30"), true);
  assert.equal(evaluateCondition(md("ngay", "gte", "2026-07-01"), "2026-06-30"), false);
  assert.equal(evaluateCondition(md("x", "gt", "abc"), "abd"), null); // chuỗi không phải ngày → không so
});

test("#12 trạng thái duyệt: cạnh / entity chờ duyệt → thu_vien_chua_du; bị từ chối → bỏ qua; đã duyệt → dùng", () => {
  const e = ent("a", { dieu_kien_may_doc: md("x", "eq", true) });
  assert.deepEqual(mot({ entities: [e], canh: [canh("a", { canh_trang_thai_duyet: "cho_duyet" })], thuocTinh: { x: true } }).ly_do, ["thu_vien_chua_du"]);
  assert.deepEqual(mot({ entities: [{ ...e, trang_thai_duyet: "cho_duyet" }], canh: [canh("a")], thuocTinh: { x: true } }).ly_do, ["thu_vien_chua_du"]);
  // cạnh bị từ chối → bỏ qua → nghĩa vụ còn lại không điều kiện → theo pham_vi nghĩa vụ
  assert.equal(mot({ nghiaVu: [nv({ phamVi: "chung" })], entities: [e], canh: [canh("a", { canh_trang_thai_duyet: "tu_choi" })], thuocTinh: { x: false } }).trang_thai_ap_dung, "ap_dung");
  assert.equal(mot({ entities: [e], canh: [canh("a")], thuocTinh: { x: true } }).trang_thai_ap_dung, "ap_dung");
  // cạnh ngoại lệ chờ duyệt → cần bổ sung
  assert.deepEqual(mot({ nghiaVu: [nv({ phamVi: "chung" })], entities: [e], canh: [canh("a", { loai_canh: "ngoai_le_bac_bo", canh_trang_thai_duyet: "cho_duyet" })] }).ly_do, ["thu_vien_chua_du"]);
});

test("thời hạn không phải điều kiện", () => {
  const d = mot({ nghiaVu: [nv({ phamVi: "chung" })], entities: [ent("th", { loai_entity: "thoi_han" })], canh: [canh("th", { loai_canh: "ap_dung_cho" })] });
  assert.equal(d.trang_thai_ap_dung, "ap_dung");
  assert.equal(d.dieu_kien.length, 0);
});

test("toán tử", () => {
  const c = (toan_tu: DieuKienMayDoc["toan_tu"], gia_tri: DieuKienMayDoc["gia_tri"]) => ({ thuoc_tinh: "x", toan_tu, gia_tri });
  assert.equal(evaluateCondition(c("lte", 200000000), 200000000), true);
  assert.equal(evaluateCondition(c("in", ["quy", "thang"]), "quy"), true);
  assert.equal(evaluateCondition(c("not_in", [1, 2]), 3), true);
  assert.equal(evaluateCondition(c("contains", "san_thuong_mai_dien_tu"), ["cua_hang"]), false);
  assert.equal(evaluateCondition(c("contains_any", ["a", "b"]), ["b"]), true);
  assert.equal(evaluateCondition(c("neq", false), true), true);
  assert.equal(evaluateCondition(c("eq", true), false), false);
  assert.equal(evaluateCondition(c("eq", true), null), null);
});

test("ngày theo giờ Việt Nam", () => {
  assert.equal(todayInVietnam(new Date("2026-10-18T18:30:00Z")), "2026-10-19");
});

test("generate: bắt con số không có trong văn bản", () => {
  const item = { ma: "n1", tieu_de: "Nộp thuế đã khấu trừ", cac_buoc: ["Nộp trước ngày 20", "Khấu trừ 10% với HĐ dưới 3 tháng"], thoi_han: null, luu_y: null };
  const nguon = "Chậm nhất ngày thứ 20 ... mức 10% ... dưới 03 tháng";
  assert.deepEqual(numbersNotInSource(item, nguon), []);
  assert.deepEqual(numbersNotInSource({ ...item, luu_y: "Phạt 5 triệu" }, nguon), ["5"]);
});

test("cột customers thắng bản sao cũ trong thuoc_tinh; quy_mo đọc từ cột", () => {
  const t = thuocTinhRuleEngine({ nganh: "y_te", quy_mo: "vua", thuoc_tinh: { nganh: "chung_khoan" } });
  assert.equal(t.nganh, "y_te");
  assert.equal(t.quy_mo, "vua");
});

test("phân bổ phòng: dòng cũ phòng không còn khớp được chuyển, thừa → khong_ap_dung, dòng khóa giữ nguyên", () => {
  const row = (id: string, department_id: string, trang_thai_duyet = "cho_duyet") => ({ id, department_id, trang_thai_duyet });
  assert.deepEqual(phanBoDiagnostic([row("d1", "bgd")], ["kd"]), { capNhat: [{ id: "d1", department_id: "kd" }], taoMoi: [], thua: [] });
  assert.deepEqual(phanBoDiagnostic([row("d1", "bgd"), row("d2", "kd")], ["kd"]), { capNhat: [{ id: "d2", department_id: "kd" }], taoMoi: [], thua: ["d1"] });
  assert.deepEqual(phanBoDiagnostic([row("d1", "bgd", "da_duyet")], ["kd"]), { capNhat: [], taoMoi: ["kd"], thua: [] });
  assert.deepEqual(phanBoDiagnostic([], ["kt", "bgd"]), { capNhat: [], taoMoi: ["kt", "bgd"], thua: [] });
});
