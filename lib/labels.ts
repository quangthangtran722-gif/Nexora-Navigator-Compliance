/*
 * Nhãn tiếng Việt cho enum. Chữ trạng thái lấy từ lib/copy.ts (nexora-wording-v1) — sửa chữ ở đó.
 * Chỉ dùng hiển thị UI, không gửi lên DB. Nhãn phòng ban: PHONG_BAN_LABEL (lib/department-codes.ts).
 */

import { COPY } from "@/lib/copy";
import { PHONG_BAN_LABEL, type SlugPhongBan } from "@/lib/department-codes";
import type {
  LoaiEntity,
  LoaiRelationship,
  LoaiVanBan,
  PipelineName,
  QuyMo,
  TrangThaiApDung,
  TrangThaiChunk,
  TrangThaiDuyet,
  TrangThaiVanBan,
} from "@/lib/types";

// Phía doanh nghiệp (xác nhận nghĩa vụ). Phía chuyên viên kiểm duyệt: TRANG_THAI_KIEM_DUYET_LABEL
export const TRANG_THAI_DUYET_LABEL: Record<TrangThaiDuyet, string> = COPY.status.xacNhan;
export const TRANG_THAI_KIEM_DUYET_LABEL: Record<TrangThaiDuyet, string> = COPY.status.kiemDuyet;

export const TRANG_THAI_AP_DUNG_LABEL: Record<TrangThaiApDung, string> = COPY.status.apDung;

export const LOAI_ENTITY_LABEL: Record<LoaiEntity, string> = {
  chu_the: "Chủ thể", doi_tuong: "Đối tượng", hanh_vi: "Hành vi", che_tai: "Chế tài", dieu_kien: "Điều kiện",
  muc_thue: "Mức thuế", thoi_han: "Thời hạn", mien_giam: "Miễn giảm", nguong: "Ngưỡng",
};

export const LOAI_RELATIONSHIP_LABEL: Record<LoaiRelationship, string> = {
  bao_ham: "Bao hàm", tham_chieu: "Tham chiếu", thay_the: "Thay thế",
  dieu_kien: "Là điều kiện của", che_tai_cua: "Là chế tài của", ap_dung_cho: "Áp dụng cho",
  ngoai_le_bac_bo: "Là ngoại lệ bác bỏ", ngoai_le_thay_the: "Là ngoại lệ thay thế",
};

export const LOAI_VAN_BAN_LABEL: Record<LoaiVanBan, string> = {
  luat: "Luật", nghi_dinh: "Nghị định", thong_tu: "Thông tư", nghi_quyet: "Nghị quyết", quyet_dinh: "Quyết định", huong_dan: "Hướng dẫn", khac: "Khác",
};

export const TRANG_THAI_VAN_BAN_LABEL: Record<TrangThaiVanBan, string> = COPY.status.vanBan;

export const TRANG_THAI_CHUNK_LABEL: Record<TrangThaiChunk, string> = COPY.status.phan;

export const QUY_MO_LABEL: Record<QuyMo, string> = { nho: "Nhỏ", vua: "Vừa", lon: "Lớn" };

export const PIPELINE_NAME_LABEL: Record<PipelineName, string> = COPY.status.buocXuLy;

/* ---------- Bổ sung phía UI (không có trong CONTRACT) ---------- */

// domain là text slug tự do (CONTRACT §2). Nhãn cho các giá trị đang dùng; slug lạ hiển thị nguyên văn.
// Lĩnh vực có nhãn sẵn; onboarding còn lấy thêm từ danh mục thuoc_tinh_ho_so.domain
export const KNOWN_DOMAINS = ["thue", "ke_toan", "chung_khoan"] as const;
// doanh_nghiep: lĩnh vực Luật Doanh nghiệp (thư viện chưa có văn bản). Chỉ thêm nhãn; KNOWN_DOMAINS và logic ẩn/hiện giữ nguyên tới đóng băng
const DOMAIN_LABEL: Record<string, string> = { thue: "Thuế", ke_toan: "Kế toán", chung_khoan: "Chứng khoán", doanh_nghiep: "Doanh nghiệp" };
export function domainLabel(slug: string) {
  return DOMAIN_LABEL[slug] ?? slug;
}

export function deptLabel(slug: SlugPhongBan) {
  return PHONG_BAN_LABEL[slug];
}

export function formatDate(iso: string | null) {
  if (!iso) return "Chưa xác định";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}

// Ngày giờ theo giờ Việt Nam, dạng "dd/MM/yyyy HH:mm" (hoặc kèm giây cho nhật ký).
// Cố định timezone + tự ghép chuỗi để server và client render giống hệt nhau.
export function formatDateTime(iso: string, withSeconds = false) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date(iso))
      .map((part) => [part.type, part.value]),
  );
  const time = withSeconds ? `${p.hour}:${p.minute}:${p.second}` : `${p.hour}:${p.minute}`;
  return `${p.day}/${p.month}/${p.year} ${time}`;
}

// Bỏ dấu tiếng Việt → slug a-z/_ (ràng buộc DB cho domain/nganh)
export function toSlug(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/[0-9]/g, "")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
}

// Nhóm từ chối entity (nhật ký #18, #23) — chọn từ danh sách; DB ép giá trị (migration 010). Câu chuẩn của #18.
export const NHOM_TU_CHOI = [
  { ma: "NN-CT", nhan: "Chủ thể là cơ quan nhà nước hoặc công chức" },
  { ma: "NN-NV", nhan: "Nghĩa vụ do cơ quan nhà nước hoặc công chức mang" },
  { ma: "GQ", nhan: "Điều khoản giao Chính phủ hoặc Bộ trưởng quy định" },
  { ma: "DV", nhan: "Entity điều kiện không còn nghĩa vụ nguồn" },
  { ma: "TX", nhan: "Lỗi trích xuất" },
] as const;
export type MaNhomTuChoi = (typeof NHOM_TU_CHOI)[number]["ma"];
