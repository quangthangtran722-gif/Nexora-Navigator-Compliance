// Phép thử đối xứng (BE-8, mentor 19/10): "văn bản + profile ra 15 thì profile + văn bản cũng phải ra 15". Viết lại 23/11
// cho S9 mới (có ngoại lệ). Chiều thuận = từng văn bản được duyệt → quét các doanh nghiệp đang có, tập quét = nghĩa vụ của văn
// bản đó + bao đóng (baoDongQuet); chiều ngược = doanh nghiệp mới → quét toàn bộ. Một trong ba điều kiện "sẵn sàng bật".
// Fixture: thư viện §10.2 chia thành 3 văn bản, có NGOẠI LỆ CẮT NGANG VĂN BẢN (N2, N3 thay thế N1 nằm ở văn bản khác).
// Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { baoDongQuet, quetKhachHang, type DanhGia } from "../lib/pipeline/ruleEngine.ts";
import { MA_NGAY_THEO_TRUONG } from "../lib/tuDienHoSo.ts";
import { CANH, ENTITIES, HO_SO, NGAY_DANH_GIA, NGHIA_VU, THOI_HAN } from "./fixtures/baDoanhNghiep.ts";

const VAN_BAN: Record<string, string[]> = {
  LDN: ["L1", "L2", "L3"],
  "TNDN-a": ["T1", "N1"],
  "TNDN-b": ["N2", "N3", "X3"],
};

const tom = (d: DanhGia) => `${d.trang_thai_ap_dung}|${d.ly_do.join(",")}|${d.ly_do_khong_ap_dung ?? ""}|${d.phu_thuoc.join(",")}`;

// Giống filterDomain: nạp nghĩa vụ ĐÃ CÓ trong kho (văn bản đã duyệt) thuộc tập `tinh`, cạnh có đầu nghĩa vụ trong tập đó
function quet(hs: (typeof HO_SO)[number], daCo: Set<string>, can: Iterable<string>): Map<string, string> {
  const canhKho = CANH.filter((c) => daCo.has(c.hanh_vi_id));
  const { ghi, tinh } = baoDongQuet(can, canhKho);
  const nap = NGHIA_VU.filter((n) => tinh.has(n.id) && daCo.has(n.id));
  const kq = quetKhachHang({
    nghiaVu: nap, canh: canhKho.filter((c) => tinh.has(c.hanh_vi_id)), entities: ENTITIES, thoiHan: THOI_HAN,
    maNgayTheoTruong: MA_NGAY_THEO_TRUONG, customerDomains: ["thue", "doanh_nghiep"], thuocTinh: hs.thuocTinh, ngayDanhGia: NGAY_DANH_GIA,
  });
  return new Map([...kq].filter(([id]) => ghi.has(id) && daCo.has(id)).map(([id, d]) => [id, tom(d)]));
}

function chieuThuan(thuTu: string[]) {
  const daCo = new Set<string>();
  const ket = new Map(HO_SO.map((h) => [h.id, new Map<string, string>()]));
  for (const vb of thuTu) {
    for (const id of VAN_BAN[vb]) daCo.add(id);
    for (const hs of HO_SO) for (const [id, v] of quet(hs, daCo, VAN_BAN[vb])) ket.get(hs.id)!.set(id, v);
  }
  return ket;
}

function chieuNguoc() {
  const tatCa = new Set(Object.values(VAN_BAN).flat());
  return new Map(HO_SO.map((hs) => [hs.id, quet(hs, tatCa, tatCa)]));
}

const sx = (m: Map<string, string>) => Object.fromEntries([...m].sort());

test("đối xứng: mọi kết luận (trạng thái, lý do, phụ thuộc) của hai chiều giống hệt nhau, với mọi thứ tự duyệt văn bản", () => {
  const nguoc = chieuNguoc();
  for (const thuTu of [["LDN", "TNDN-a", "TNDN-b"], ["TNDN-b", "TNDN-a", "LDN"], ["TNDN-a", "LDN", "TNDN-b"]]) {
    const thuan = chieuThuan(thuTu);
    for (const hs of HO_SO) assert.deepEqual(sx(thuan.get(hs.id)!), sx(nguoc.get(hs.id)!), `${hs.id} — ${thuTu.join(" → ")}`);
  }
});

test("đối xứng: quét một nghĩa vụ (hỏi bổ sung) ra cùng kết luận như quét toàn bộ", () => {
  const tatCa = new Set(Object.values(VAN_BAN).flat());
  for (const hs of HO_SO) {
    const full = chieuNguoc().get(hs.id)!;
    for (const id of tatCa) assert.equal(quet(hs, tatCa, [id]).get(id), full.get(id), `${hs.id} × ${id}`);
  }
});

test("bao đóng: duyệt văn bản chứa N2, N3 phải quét lại N1 (văn bản khác) — thiếu bước này chiều thuận lệch", () => {
  const { ghi, tinh } = baoDongQuet(VAN_BAN["TNDN-b"], CANH);
  assert.ok(ghi.has("N1"));
  assert.ok(tinh.has("X3") && tinh.has("N2"));
  // Không có bao đóng: N1 giữ kết luận cũ lúc chưa có N2 / N3 → khác chiều ngược
  const daCo = new Set(["T1", "N1"]);
  const hsC = HO_SO.find((h) => h.id === "A")!;
  const truoc = quet(hsC, daCo, ["N1"]).get("N1");
  const sau = chieuNguoc().get("A")!.get("N1");
  assert.notEqual(truoc, sau);
});

test("fixture không tầm thường: ba doanh nghiệp ra ba tập kết luận khác nhau", () => {
  const nguoc = chieuNguoc();
  const a = sx(nguoc.get("A")!), b = sx(nguoc.get("B")!), c = sx(nguoc.get("C")!);
  assert.notDeepEqual(a, b);
  assert.notDeepEqual(b, c);
  assert.notDeepEqual(a, c);
});
