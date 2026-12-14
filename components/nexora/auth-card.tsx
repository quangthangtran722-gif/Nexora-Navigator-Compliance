import Image from "next/image";

import { AUTH } from "@/lib/copy";
import { LANDING } from "@/lib/copy-landing";

/*
 * Khung chung trang Đăng nhập / Đăng ký (brief mục 5.10, palette v4 mục 9): nền background, thẻ vuông (radius 0)
 * ở giữa, logo đầy đủ ~240px + câu giới thiệu, rồi tiêu đề + form. Bản tối: thẻ nền card, viền vàng mảnh trên cùng.
 */
export function AuthCard({ title, description, children, footer }: { title: string; description?: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="w-full max-w-[400px]">
      <div className="border border-border bg-card text-card-foreground shadow-sm">
        {/* Vạch kim loại mảnh trên đầu thẻ — cùng ngôn ngữ với vạch dưới top bar */}
        <div className="h-0.5 bg-gold-metal-flat" aria-hidden />
        <div className="space-y-6 px-6 pt-8 pb-6 sm:px-8">
          <div className="space-y-3 text-center">
            {/* Biểu tượng (logo-mark-v2.png, cùng asset thanh bên) + chữ VERITAX gõ bằng code — không dùng logo-nexora-v2.png
                vì chữ NEXORA nằm trong ảnh (đổi tên 14/12). Chữ wordmark aria-hidden: alt của biểu tượng đã đọc tên. */}
            <span className="mx-auto flex w-fit items-center gap-3">
              <Image src="/logo-mark-v2.png" alt={LANDING.brand.ten} width={48} height={48} priority className="size-12 shrink-0" />
              <span className="text-left leading-[1.15] whitespace-nowrap" aria-hidden>
                <span className="block text-2xl font-bold tracking-[0.06em] text-gold-text">{LANDING.brand.ten}</span>
                <span className="block text-xs font-semibold tracking-[0.08em] text-logo-sub">{LANDING.brand.phu}</span>
              </span>
            </span>
            <p className="mx-auto max-w-[30ch] text-sm text-muted-foreground">{AUTH.tagline}</p>
          </div>
          <div className="space-y-1 border-t border-border pt-6">
            <h1 className="text-xl font-semibold">{title}</h1>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
          {children}
        </div>
        {footer && <div className="border-t border-border bg-muted/40 px-6 py-4 text-center text-sm sm:px-8">{footer}</div>}
      </div>
    </div>
  );
}
