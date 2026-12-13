// Nhãn lựa chọn hồ sơ (lib/nhanLuaChon.ts) — lỗi "Doanh nghiep" không dấu ở /tong-quan (Ngọc 13/12, cùng họ A1).
import assert from "node:assert/strict";
import { test } from "node:test";

import { NHAN_LUA_CHON_NGOAI_TU_DIEN, nhanLuaChonCode, nhanTuMoTa } from "../lib/nhanLuaChon.ts";
import { TU_DIEN_HO_SO_V1 } from "../lib/tuDienHoSo.ts";

// thuoc_tinh_ho_so.mo_ta của loai_hinh_kinh_doanh trên MIS, chép nguyên văn 13/12 (dòng seed 18/10). Đổi trên DB thì đổi ở đây.
const MO_TA_MIS_LOAI_HINH = "Nhãn hiển thị: doanh_nghiep = Doanh nghiệp; ho_kinh_doanh = Hộ kinh doanh; ca_nhan_kinh_doanh = Cá nhân kinh doanh.";
const LUA_CHON_MIS_LOAI_HINH = ["doanh_nghiep", "ho_kinh_doanh", "ca_nhan_kinh_doanh"];

test("loại hình: nhãn có dấu dù câu hỏi đến từ RPC cau_hoi_ho_so (không có mo_ta)", () => {
  assert.equal(nhanLuaChonCode("loai_hinh_kinh_doanh", "doanh_nghiep"), "Doanh nghiệp");
  assert.equal(nhanLuaChonCode("loai_hinh_kinh_doanh", "ho_kinh_doanh"), "Hộ kinh doanh");
  assert.equal(nhanLuaChonCode("loai_hinh_kinh_doanh", "ca_nhan_kinh_doanh"), "Cá nhân kinh doanh");
});

test("nhãn trong code chép đúng nguyên chữ mo_ta trên MIS, đủ mọi lựa chọn", () => {
  assert.deepEqual(NHAN_LUA_CHON_NGOAI_TU_DIEN.loai_hinh_kinh_doanh, nhanTuMoTa(MO_TA_MIS_LOAI_HINH));
  assert.deepEqual(Object.keys(NHAN_LUA_CHON_NGOAI_TU_DIEN.loai_hinh_kinh_doanh).sort(), [...LUA_CHON_MIS_LOAI_HINH].sort());
});

test("trường từ điển v1 vẫn lấy nhãn từ tuDienHoSo; mọi lựa chọn v1 có nhãn", () => {
  assert.equal(nhanLuaChonCode("khoang_doanh_thu_ky_truoc", "tren_3_den_50_ty"), "Từ trên 03 tỷ đồng đến không quá 50 tỷ đồng");
  for (const t of TU_DIEN_HO_SO_V1)
    for (const l of t.lua_chon ?? []) assert.ok(nhanLuaChonCode(t.ma, l.gia_tri), `${t.ma}.${l.gia_tri} thiếu nhãn`);
});

test("không có nhãn trong code → undefined (người gọi tự dự phòng); mo_ta không có bảng nhãn → rỗng", () => {
  assert.equal(nhanLuaChonCode("loai_hinh_kinh_doanh", "khac"), undefined);
  assert.equal(nhanLuaChonCode(undefined, "doanh_nghiep"), undefined);
  assert.equal(nhanLuaChonCode("truong_la", "x"), undefined);
  assert.deepEqual(nhanTuMoTa("Từ điển v1 (#19). T1, hỏi khoảng không hỏi số"), {});
  assert.deepEqual(nhanTuMoTa(null), {});
});
