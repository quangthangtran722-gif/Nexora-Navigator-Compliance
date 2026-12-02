import { TU_DIEN_HO_SO_V1 } from "@/lib/tuDienHoSo";
import type { DieuKienMayDoc, ThuocTinhHoSo, ThuocTinhKhachHang } from "@/lib/types";

// Hiển thị giá trị thuộc tính / điều kiện áp dụng cho người đọc (tiếng Việt).
// Mã lựa chọn (lua_chon) không hiện ra giao diện (wording v1). Trường từ điển v1: nhãn ở lib/tuDienHoSo.ts. Trường cũ: mo_ta dạng
// "Nhãn: mã_1 = Tên 1; mã_2 = Tên 2." (dữ liệu backend seed) — frontend không tự đặt nhãn. Không có nhãn thì hiện mã.

export type GiaTriThuocTinh = ThuocTinhKhachHang[string];

// Bảng nhãn có thể đứng sau một câu mô tả: "Chọn nhiều. Nhãn: ..." hoặc "Nhãn hiển thị: ..."
const NHAN_RE = /Nhãn(?: hiển thị)?\s*:/i;
type CoLuaChon = { ma: string; lua_chon: string[] | null; mo_ta?: string | null };

function nhanLuaChon(tt: CoLuaChon | undefined): Record<string, string> {
  if (!tt?.mo_ta || !NHAN_RE.test(tt.mo_ta)) return {};
  return Object.fromEntries(
    tt.mo_ta
      .split(NHAN_RE)[1]
      .split(";")
      .map((p) => p.trim().replace(/\.$/, "").split("=").map((s) => s.trim()))
      .filter((kv) => kv.length === 2 && kv[0] && kv[1]),
  );
}

// Không có nhãn → dự phòng dễ đọc từ mã (cua_hang → "Cua hang") thay vì lộ mã gạch dưới
const nhanDuPhong = (ma: string) => {
  const s = ma.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};
export const tenLuaChon = (tt: CoLuaChon | undefined, ma: string) =>
  TU_DIEN_HO_SO_V1.find((t) => t.ma === tt?.ma)?.lua_chon?.find((l) => l.gia_tri === ma)?.nhan ??
  nhanLuaChon(tt)[ma] ?? (tt?.lua_chon?.includes(ma) ? nhanDuPhong(ma) : ma);

export function formatGiaTri(tt: (CoLuaChon & { don_vi?: string | null }) | undefined, v: GiaTriThuocTinh | undefined): string {
  if (v === undefined) return "Chưa trả lời";
  if (v === null) return "Chưa có thông tin";
  if (typeof v === "boolean") return v ? "Có" : "Không";
  if (typeof v === "number") return `${v.toLocaleString("vi-VN")}${tt?.don_vi ? ` ${tt.don_vi}` : ""}`;
  if (Array.isArray(v)) return v.length ? v.map((x) => tenLuaChon(tt, String(x))).join(", ") : "Không có";
  return tenLuaChon(tt, v);
}

export const TOAN_TU_LABEL: Record<DieuKienMayDoc["toan_tu"], string> = {
  eq: "=",
  neq: "≠",
  gt: ">",
  gte: "≥",
  lt: "<",
  lte: "≤",
  in: "thuộc",
  not_in: "không thuộc",
  contains: "có chứa",
  contains_any: "có ít nhất 1 trong",
};

// Toán tử hợp lệ theo kiểu thuộc tính (CONTRACT §3.4)
export const TOAN_TU_THEO_KIEU: Record<ThuocTinhHoSo["kieu"], DieuKienMayDoc["toan_tu"][]> = {
  boolean: ["eq", "neq"],
  number: ["eq", "neq", "gt", "gte", "lt", "lte", "in", "not_in"],
  text: ["eq", "neq", "in", "not_in"],
  text_array: ["contains", "contains_any"],
  date: ["eq", "neq", "gt", "gte", "lt", "lte"],
};

export function formatDieuKien(dk: DieuKienMayDoc, dict: ThuocTinhHoSo[]): string {
  const tt = dict.find((t) => t.ma === dk.thuoc_tinh);
  const ten = tt?.cau_hoi.replace(/\?$/, "") ?? dk.thuoc_tinh;
  const gt = Array.isArray(dk.gia_tri)
    ? dk.gia_tri.map((x) => (typeof x === "number" ? x.toLocaleString("vi-VN") : x)).join(", ")
    : formatGiaTri(tt, dk.gia_tri);
  return `${ten} ${TOAN_TU_LABEL[dk.toan_tu]} ${gt}`;
}
