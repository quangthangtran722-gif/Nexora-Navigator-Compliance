"use client";

import { ApDungBadge } from "@/components/nexora/status-badges";
import { LANDING } from "@/lib/copy-landing";

/*
 * Nửa phải phần đầu landing: kết quả đối chiếu mẫu — các phòng ban nhận nghĩa vụ + số nghĩa vụ mỗi phòng + 1 dòng
 * "cần bổ sung thông tin". SỐ LÀ VÍ DỤ (ghi rõ ở chân thẻ), không lấy từ doanh nghiệp thật (quyết định 15/12, F7).
 * Dựng bằng HTML (không phải ảnh chụp) để đọc rõ ở mọi bề rộng và theo đúng giao diện sáng/tối.
 * start = chuyển động mở đầu đã xong → vạch vàng mọc lần lượt (tắt khi giảm chuyển động).
 * Tên thẻ, tên phòng: lib/copy-landing.ts; chữ mới của F7 đặt trong file này (không thêm khoá copy dùng chung).
 */

const SO_VI_DU = [6, 2, 1]; // theo thứ tự LANDING.hero.minhHoa.phong — số minh hoạ
const CAN_BO_SUNG_VI_DU = 2;
const CHU = {
  nghiaVu: (n: number) => `${n} nghĩa vụ`,
  chuThich: "Số liệu ví dụ, không phải của doanh nghiệp thật.",
  moTa: "Ví dụ kết quả đối chiếu: Phòng Kế toán 6 nghĩa vụ, Ban Giám đốc 2, Phòng Kinh doanh 1; 2 nghĩa vụ cần bổ sung thông tin. Số liệu ví dụ.",
};

export function HeroMinhHoa({ start }: { start: boolean }) {
  const M = LANDING.hero.minhHoa;
  const max = Math.max(...SO_VI_DU);

  return (
    <figure className="border border-gold-edge/50 bg-card text-card-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)]" aria-label={CHU.moTa}>
      <div className="flex items-baseline justify-between gap-3 border-b px-5 py-3">
        <span className="eyebrow">{M.nhan}</span>
        <span className="truncate text-xs text-muted-foreground">{M.congTy}</span>
      </div>

      <div className="space-y-5 px-5 py-5" aria-hidden>
        <p className="text-sm text-muted-foreground">{M.phongNhan}</p>

        {/* Làn phòng ban: tên + số nghĩa vụ; vạch vàng dài theo số (ví dụ) */}
        <ul className="space-y-3">
          {M.phong.map((ten, i) => (
            <li key={ten} className="space-y-1.5">
              <span className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium">{ten}</span>
                <span className="text-muted-foreground tabular-nums">{CHU.nghiaVu(SO_VI_DU[i])}</span>
              </span>
              <div className="h-0.5 bg-muted">
                <div
                  className={start ? "h-full animate-grow-x bg-gold-metal-flat" : "h-full"}
                  style={{ width: `${(SO_VI_DU[i] / max) * 100}%`, "--d": `${300 + i * 80}ms` } as React.CSSProperties}
                />
              </div>
            </li>
          ))}
        </ul>

        {/* Một nhãn kết luận: mục chưa đủ căn cứ không chia phòng, đứng riêng */}
        <div className="flex items-center justify-between gap-3 border-t pt-4 text-sm">
          <ApDungBadge status="chua_du_thong_tin" />
          <span className="text-muted-foreground tabular-nums">{CHU.nghiaVu(CAN_BO_SUNG_VI_DU)}</span>
        </div>
      </div>

      <figcaption className="border-t bg-muted/60 px-5 py-2 text-xs text-muted-foreground">{CHU.chuThich}</figcaption>
    </figure>
  );
}
