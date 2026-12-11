"use client";

import { LANDING } from "@/lib/copy-landing";

/*
 * Nửa phải phần đầu landing: kết quả đối chiếu mẫu — các phòng ban nhận nghĩa vụ.
 * Thẻ "Ví dụ một nghĩa vụ" đã gỡ (ví dụ cũ là Điều 8 Luật 108, hành vi bị nghiêm cấm); chờ ví dụ mới ở BAN_GIAO mục i (A3).
 * Dựng bằng HTML (không phải ảnh chụp) để đọc rõ ở mọi bề rộng và theo đúng giao diện sáng/tối. Không hiện số nghĩa vụ.
 * start = chuyển động mở đầu đã xong → vạch vàng mọc lần lượt (tắt khi giảm chuyển động). Chữ ở lib/copy-landing.ts.
 */
export function HeroMinhHoa({ start }: { start: boolean }) {
  const M = LANDING.hero.minhHoa;

  return (
    <figure className="border border-gold-edge/50 bg-card text-card-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)]" aria-label={M.moTa}>
      <div className="flex items-baseline justify-between gap-3 border-b px-5 py-3">
        <span className="eyebrow">{M.nhan}</span>
        <span className="truncate text-xs text-muted-foreground">{M.congTy}</span>
      </div>

      <div className="space-y-5 px-5 py-5">
        <p className="text-sm text-muted-foreground">{M.phongNhan}</p>

        {/* Làn phòng ban: tên phòng + vạch vàng cùng độ dài (không biểu diễn số lượng) */}
        <ul className="space-y-3">
          {M.phong.map((ten, i) => (
            <li key={ten} className="space-y-1.5">
              <span className="block text-sm font-medium">{ten}</span>
              <div className="h-0.5 bg-muted">
                {start && <div className="h-full animate-grow-x bg-gold-metal-flat" style={{ "--d": `${300 + i * 80}ms` } as React.CSSProperties} />}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Chừa chỗ: thẻ "Ví dụ một nghĩa vụ → phòng ban" đặt ở đây khi có ví dụ từ dữ liệu đóng băng (BAN_GIAO mục i, A3) */}
    </figure>
  );
}
