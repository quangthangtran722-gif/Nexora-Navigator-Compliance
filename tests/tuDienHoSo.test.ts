// Từ điển hồ sơ: lib/tuDienHoSo.ts (nguồn sự thật) phải khớp đúng các dòng migration 010 nạp — và S9 đọc được thư viện như
// nhau dù người gọi là chuyên viên hay khách hàng (PLAN S9 test #5). Chạy: npm test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { dungThuVien, LOAI_KET_LUAN, quetKhachHang, type DongCanhView, type EntityThuVien } from "../lib/pipeline/ruleEngine.ts";
import { TRUONG_NGAY_V1, TRUONG_TAM_NGUNG_HOI, TU_DIEN_HO_SO_V1 } from "../lib/tuDienHoSo.ts";

const SQL = readFileSync("supabase/migrations/010_tu_dien_luong_duyet.sql", "utf8");
const SQL_011 = readFileSync("supabase/migrations/011_ket_luan_muc_thue.sql", "utf8");

test("từ điển v1: đúng 9 trường (+3 trường ngày), mỗi trường có trong migration 010 với cùng kiểu, phần, tầng, lựa chọn", () => {
  assert.equal(TU_DIEN_HO_SO_V1.length, 9);
  assert.equal(TRUONG_NGAY_V1.length, 3);
  for (const t of TU_DIEN_HO_SO_V1) {
    const m = SQL.match(new RegExp(String.raw`\('${t.ma}', '[^']*', '(\w+)', '\w+',\s*(null|'\{[^}]*\}'), '[^']*', (\d), '(T\d)'`));
    assert.ok(m, `${t.ma} không có trong migration 010`);
    assert.equal(m[1], t.kieu, `${t.ma} kiểu`);
    assert.equal(+m[3], t.phan, `${t.ma} phần`);
    assert.equal(m[4], t.tang, `${t.ma} tầng`);
    // 011 ghi đè lua_chon của câu doanh thu
    const ghiDe = SQL_011.match(new RegExp(String.raw`set lua_chon = '\{([^}]*)\}'\s+where ma = '${t.ma}'`));
    const luaChon = ghiDe ? ghiDe[1].split(",") : m[2] === "null" ? null : m[2].slice(2, -2).split(",");
    assert.deepEqual(luaChon, t.lua_chon?.map((x) => x.gia_tri) ?? null, `${t.ma} lựa chọn`);
  }
  for (const ma of TRUONG_NGAY_V1) assert.match(SQL, new RegExp(String.raw`\('${ma}', '[^']*', 'date'`), ma);
});

test("nhãn câu nhóm thu nhập và doanh thu là nguyên văn VBHN 113 (nhật ký #27: không diễn giải luật trong câu hỏi)", () => {
  const luat = readFileSync("research/van-ban/vbhn-113-tndn.txt", "utf8").replace(/\s+/g, " ").toLowerCase();
  const nhan = (ma: string) => TU_DIEN_HO_SO_V1.find((t) => t.ma === ma)!.lua_chon!;
  for (const l of nhan("nhom_thu_nhap_tndn_d18k3").filter((l) => l.gia_tri !== "khong_co")) assert.ok(luat.includes(l.nhan.toLowerCase()), l.gia_tri);
  for (const l of nhan("khoang_doanh_thu_ky_truoc").filter((l) => l.gia_tri !== "tren_50_ty")) assert.ok(luat.includes(l.nhan.toLowerCase()), l.gia_tri);
});

test("trường tạm ngừng hỏi: TS khớp migration 011, kéo theo đủ trường ngày; còn lại đúng 3 trường từ điển v1 trên form", () => {
  const m = SQL_011.match(/set phan = null\s+where ma in \(([^)]*)\)/)!;
  assert.deepEqual(m[1].split(",").map((x) => x.trim().replace(/'/g, "")).sort(), [...TRUONG_TAM_NGUNG_HOI, ...TRUONG_NGAY_V1].sort());
  assert.deepEqual(TU_DIEN_HO_SO_V1.map((t) => t.ma).filter((ma) => !TRUONG_TAM_NGUNG_HOI.includes(ma)),
    ["phuong_phap_tinh_thue_tndn", "ky_tinh_thue_tndn", "khoang_doanh_thu_ky_truoc"]);
});

test("LOAI_KET_LUAN (TS) = la_loai_ket_luan (SQL 011)", () => {
  const m = SQL_011.match(/select p_loai in \(([^)]*)\)/)!;
  assert.deepEqual(m[1].split(",").map((x) => x.trim().replace(/'/g, "")), [...LOAI_KET_LUAN]);
});

test("#5 cùng thư viện: chuyên viên (đọc được entity chờ duyệt) và khách hàng (RLS ẩn) ra cùng kết luận", () => {
  const rows: DongCanhView[] = [
    { hanh_vi_id: "hv", entity_id: "dk_da", loai_canh: "dieu_kien", entity_trang_thai_duyet: "da_duyet", canh_trang_thai_duyet: "da_duyet", chi_mot_phan: false, entity_loai: "dieu_kien" },
    { hanh_vi_id: "hv", entity_id: "th_cho", loai_canh: "ap_dung_cho", entity_trang_thai_duyet: "cho_duyet", canh_trang_thai_duyet: "cho_duyet", chi_mot_phan: false, entity_loai: "thoi_han" },
    { hanh_vi_id: "hv", entity_id: "ct_cho", loai_canh: "ap_dung_cho", entity_trang_thai_duyet: "cho_duyet", canh_trang_thai_duyet: "cho_duyet", chi_mot_phan: false, entity_loai: "chu_the" },
    { hanh_vi_id: "hv2", entity_id: "dk_da", loai_canh: "dieu_kien", entity_trang_thai_duyet: "da_duyet", canh_trang_thai_duyet: "da_duyet", chi_mot_phan: false, entity_loai: "dieu_kien" },
    { hanh_vi_id: "hv2", entity_id: "ct_bo", loai_canh: "ap_dung_cho", entity_trang_thai_duyet: "tu_choi", canh_trang_thai_duyet: "tu_choi", chi_mot_phan: false, entity_loai: "chu_the" },
  ];
  const e = (id: string, loai: string, tt: EntityThuVien["trang_thai_duyet"], x: Partial<EntityThuVien> = {}): EntityThuVien => ({
    id, ten_entity: id, loai_entity: loai, trang_thai_duyet: tt, pham_vi: null, ma_dieu_kien: null, dieu_kien_may_doc: null,
    khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null, ...x,
  });
  const dk = e("dk_da", "dieu_kien", "da_duyet", { ma_dieu_kien: "C1", dieu_kien_may_doc: { thuoc_tinh: "khoang_doanh_thu_ky_truoc", toan_tu: "eq", gia_tri: "den_3_ty" } });
  const chuyenVien = [dk, e("th_cho", "thoi_han", "cho_duyet"), e("ct_cho", "chu_the", "cho_duyet", { pham_vi: "chung" }), e("ct_bo", "chu_the", "tu_choi")];
  const khachHang = [dk]; // RLS: chỉ thấy entity đã duyệt
  const chay = (daDoc: EntityThuVien[]) => {
    const tv = dungThuVien(rows, daDoc);
    return quetKhachHang({
      nghiaVu: ["hv", "hv2"].map((id) => ({ id, domain: "thue", ngayHieuLuc: "2026-01-01", ngayHetHieuLuc: null, phamVi: null })),
      ...tv, customerDomains: ["thue"], thuocTinh: { khoang_doanh_thu_ky_truoc: "den_3_ty" }, ngayDanhGia: "2026-11-23",
    });
  };
  const a = chay(chuyenVien), b = chay(khachHang);
  for (const id of ["hv", "hv2"]) assert.deepEqual(a.get(id), b.get(id), id);
  // chủ thể chờ duyệt (dù chuyên viên đã điền pham_vi chung) → chưa xác nhận; thời hạn chờ duyệt không phải điều kiện
  assert.deepEqual(a.get("hv")!.ly_do, ["thu_vien_chua_du"]);
  assert.equal(a.get("hv2")!.trang_thai_ap_dung, "ap_dung"); // chủ thể bị từ chối bỏ qua; điều kiện máy đọc thỏa
});
