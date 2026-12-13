// Nhãn hiển thị của lựa chọn hồ sơ — module thuần (import tương đối) để test được bằng node --test.
// Thứ tự tra: từ điển v1 (lib/tuDienHoSo.ts) → bảng dưới (trường ngoài từ điển v1 mà thư viện đã duyệt vẫn dùng) → mo_ta của dòng
// thuoc_tinh_ho_so (nếu người gọi có) → không có nhãn.
//
// Vì sao cần bảng trong code: RPC cau_hoi_ho_so() (migration 010) KHÔNG trả mo_ta. Màn đọc câu hỏi từ RPC (/tong-quan "Xem hồ sơ
// doanh nghiệp", khối "Cần bổ sung") không thấy nhãn ở mo_ta → rơi về nhãn dự phòng bỏ dấu ("doanh_nghiep" → "Doanh nghiep").
// Phát hiện: Ngọc 13/12 (cùng họ lỗi A1). Chữ CHÉP NGUYÊN từ thuoc_tinh_ho_so.mo_ta trên MIS, đọc 13/12 — test kiểm khớp với chuỗi đó.

import { TU_DIEN_HO_SO_V1 } from "./tuDienHoSo.ts";

export const NHAN_LUA_CHON_NGOAI_TU_DIEN: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  loai_hinh_kinh_doanh: { doanh_nghiep: "Doanh nghiệp", ho_kinh_doanh: "Hộ kinh doanh", ca_nhan_kinh_doanh: "Cá nhân kinh doanh" },
};

// Bảng nhãn có thể đứng sau một câu mô tả: "Chọn nhiều. Nhãn: ..." hoặc "Nhãn hiển thị: ..." (dữ liệu backend seed)
const NHAN_RE = /Nhãn(?: hiển thị)?\s*:/i;
export function nhanTuMoTa(moTa: string | null | undefined): Record<string, string> {
  if (!moTa || !NHAN_RE.test(moTa)) return {};
  return Object.fromEntries(
    moTa
      .split(NHAN_RE)[1]
      .split(";")
      .map((p) => p.trim().replace(/\.$/, "").split("=").map((s) => s.trim()))
      .filter((kv) => kv.length === 2 && kv[0] && kv[1]),
  );
}

// Nhãn có trong code cho (trường, giá trị); undefined nếu code không có — người gọi tự dự phòng.
export function nhanLuaChonCode(maTruong: string | undefined, giaTri: string): string | undefined {
  if (!maTruong) return undefined;
  return (
    TU_DIEN_HO_SO_V1.find((t) => t.ma === maTruong)?.lua_chon?.find((l) => l.gia_tri === giaTri)?.nhan ??
    NHAN_LUA_CHON_NGOAI_TU_DIEN[maTruong]?.[giaTri]
  );
}
