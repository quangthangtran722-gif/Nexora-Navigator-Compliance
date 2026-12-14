import { ChevronDown } from "lucide-react";

import { COPY } from "@/lib/copy";
import type { Entity, VanBanChunk } from "@/lib/types";
import { cn } from "@/lib/utils";

/*
 * "Xem nguyên văn Điều N (khoản …)" (phản hồi kế toán DN thử nghiệm 13/12: căn cứ quá vắn tắt, muốn đọc luật luôn).
 * Không gọi là "toàn văn": VBHN 113 mỗi Điều chỉ nạp một số khoản → nhãn nêu các khoản có trong chunk (dieu_khoan_range).
 * Mở/đóng NGUYÊN VĂN van_ban_chunks.noi_dung của chunk chứa mục (entity.chunk_id) — getChunks() đã nạp ở màn cha.
 * Không viết lại, không rút gọn; giữ xuống dòng theo khoản (whitespace-pre-line).
 * Tô đậm đoạn câu trích nếu tìm thấy NGUYÊN CHUỖI trong toàn văn; không thấy thì không tô (không đoán vị trí).
 * Không đọc được chunk (RLS: văn bản chưa active) → không hiện nút.
 */
export function ToanVanDieu({
  entity,
  chunks,
  trich,
  className,
}: {
  entity: Entity | undefined;
  chunks: VanBanChunk[];
  trich?: string | null; // câu đang hiện trong khung trích dẫn
  className?: string;
}) {
  const chunk = entity ? chunks.find((c) => c.id === entity.chunk_id) : undefined;
  if (!entity || !chunk?.noi_dung) return null;

  const toanVan = chunk.noi_dung;
  // "Điều 10 (khoản 1; 2; 3; 4)" → "khoản 1; 2; 3; 4"; "Điều 8" (cả Điều) → null. Giữ nguyên chữ trong dữ liệu.
  const khoan = /\((khoản[^)]*)\)/u.exec(chunk.dieu_khoan_range?.normalize("NFC") ?? "")?.[1]?.trim() || null;
  const cau = trich?.trim();
  const viTri = cau ? toanVan.indexOf(cau) : -1;

  return (
    <details className={cn("group text-sm", className)}>
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-medium text-gold-text underline-offset-2 hover:underline [&::-webkit-details-marker]:hidden">
        {COPY.term.xemNguyenVanDieu(entity.so_dieu, khoan)}
        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-2 max-h-[60vh] overflow-y-auto border bg-card px-3 py-2.5 text-[13px] leading-relaxed whitespace-pre-line">
        {viTri < 0 ? (
          toanVan
        ) : (
          <>
            {toanVan.slice(0, viTri)}
            <mark className="bg-accent font-semibold text-foreground">{toanVan.slice(viTri, viTri + cau!.length)}</mark>
            {toanVan.slice(viTri + cau!.length)}
          </>
        )}
      </div>
    </details>
  );
}
