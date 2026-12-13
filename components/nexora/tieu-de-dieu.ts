import { COPY } from "@/lib/copy";
import type { Entity, VanBanChunk } from "@/lib/types";

/*
 * Tiêu đề Điều cạnh căn cứ (BAN_GIAO_UI_NGOC mục d): entity.chunk_id → van_ban_chunks.tieu_de, ghép qua COPY.term.tieuDeDieu
 * (không ghép chuỗi tay). Giữ nguyên văn tiêu đề, không thêm câu diễn giải.
 * Chunk gộp nhiều Điều (dieu_khoan_range có "–", tieu_de nối bằng " · "): lấy dòng bắt đầu bằng "Điều {so_dieu}." trong noi_dung.
 * Không đọc được chunk (RLS: văn bản chưa active) hoặc không có tiêu đề → null, nơi gọi giữ như cũ.
 */
export function tieuDeDieuCua(entity: Entity | undefined, chunks: VanBanChunk[]): string | null {
  if (!entity) return null;
  const chunk = chunks.find((c) => c.id === entity.chunk_id);
  if (!chunk) return null;
  let tieuDe = chunk.tieu_de?.trim() || null;
  if (chunk.dieu_khoan_range?.includes("–")) {
    const dau = `Điều ${entity.so_dieu}.`;
    const dong = chunk.noi_dung.split("\n").find((l) => l.trim().startsWith(dau));
    tieuDe = dong ? dong.trim().slice(dau.length).trim() || null : null;
  }
  return tieuDe ? COPY.term.tieuDeDieu(entity.so_dieu, tieuDe) : null;
}
