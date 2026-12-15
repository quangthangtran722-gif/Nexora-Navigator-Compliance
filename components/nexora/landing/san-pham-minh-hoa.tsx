import { ArrowRight, Building2, CheckSquare, CircleHelp, ListChecks } from "lucide-react";

import { ApDungBadge, DuyetBadge } from "@/components/nexora/status-badges";
import { cn } from "@/lib/utils";

/*
 * Mục "Nghĩa vụ của riêng công ty bạn" trên landing: mỗi ô = tên (lib/copy-landing.ts, sanPham.nhan) + 1 câu mô tả
 * + mẩu minh hoạ dựng bằng code (không phải ảnh chụp, không dữ liệu doanh nghiệp thật, không số Điều/khoản cụ thể).
 * Trích dẫn luật vẽ bằng vạch xám thay chữ — minh hoạ bố cục, không bịa nội dung văn bản.
 * Chữ mới của mục này đặt ngay trong file (quyết định 15/12: không thêm khoá vào phần copy dùng chung).
 */

const O = [
  {
    icon: CircleHelp,
    mo: "Mỗi kết luận kèm điều kiện đã xét và giá trị lấy từ hồ sơ của bạn.",
  },
  {
    icon: ListChecks,
    mo: "Việc cần làm đi cùng trích dẫn nguyên văn điều khoản; mở nguyên văn cả Điều ngay tại chỗ.",
  },
  {
    icon: Building2,
    mo: "Người phụ trách tuân thủ xác nhận từng nghĩa vụ trước khi việc được chuyển tới phòng ban.",
  },
] as const;

// Nhãn kết quả điều kiện — cùng chữ với khối "Vì sao áp dụng" trong app
const DIEU_KIEN = [
  { ten: "Loại hình doanh nghiệp", kq: "Đáp ứng" },
  { ten: "Doanh thu kỳ trước", kq: "Đáp ứng" },
  { ten: "Phương pháp nộp thuế TNDN", kq: "Đáp ứng" },
] as const;

export function SanPhamO({ thuTu, ten, style }: { thuTu: number; ten: string; style?: React.CSSProperties }) {
  const { icon: Icon, mo } = O[thuTu];
  return (
    <li className="flex flex-col gap-5 bg-card p-5" style={style} data-reveal>
      <div className="flex gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center bg-accent" aria-hidden>
          <Icon className="size-[18px] text-gold-text" />
        </span>
        <span>
          <span className="block font-semibold">{ten}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{mo}</span>
        </span>
      </div>
      {/* Minh hoạ: trang trí, nội dung đã nói ở câu mô tả → ẩn với trình đọc màn hình */}
      <div className="mt-auto border bg-background p-3.5" aria-hidden>
        {thuTu === 0 && <MinhHoaViSao />}
        {thuTu === 1 && <MinhHoaViec />}
        {thuTu === 2 && <MinhHoaGiao />}
      </div>
    </li>
  );
}

function MinhHoaViSao() {
  return (
    <ul className="space-y-2 text-xs">
      {DIEU_KIEN.map((d) => (
        <li key={d.ten} className="flex items-center justify-between gap-3 border-b border-border/70 pb-2 last:border-0 last:pb-0">
          <span className="text-muted-foreground">{d.ten}</span>
          <span className="font-medium whitespace-nowrap text-gold-text">{d.kq}</span>
        </li>
      ))}
    </ul>
  );
}

function Vach({ className }: { className?: string }) {
  return <span className={cn("block h-1.5 bg-muted-foreground/25", className)} />;
}

function MinhHoaViec() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <CheckSquare className="size-3.5 shrink-0 text-gold-text" />
        <Vach className="w-3/4 bg-foreground/30" />
      </div>
      {/* Trích dẫn: viền trái vàng như InsetBlock; một dòng tô như khi mở nguyên văn */}
      <div className="space-y-1.5 border-l-[3px] border-gold-edge bg-accent px-3 py-2.5">
        <Vach className="w-full" />
        <Vach className="w-11/12 bg-gold-edge/70" />
        <Vach className="w-2/3" />
      </div>
      <span className="block text-xs font-medium text-gold-text">Xem nguyên văn Điều</span>
    </div>
  );
}

// Hai luồng song song: nghĩa vụ áp dụng → xác nhận → phòng ban; cần bổ sung → người phụ trách tuân thủ, kèm lý do
function MinhHoaGiao() {
  return (
    // Mỗi luồng một hàng tự xuống dòng; "→ đích" luôn đi liền nhau, nên ô hẹp (375 px, hay lưới 3 cột ở 768 px)
    // đẩy cả cụm đích xuống dòng dưới; chỉ khi vẫn không đủ chỗ thì chữ trong ô đích mới xuống dòng theo từ
    <div className="flex flex-col gap-2.5 text-xs">
      <Luong nhan={<DuyetBadge status="cho_duyet" />} dich="Phòng Kế toán" />
      <Luong nhan={<ApDungBadge status="chua_du_thong_tin" />} dich="Người phụ trách tuân thủ" />
    </div>
  );
}

function Luong({ nhan, dich }: { nhan: React.ReactNode; dich: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
      {nhan}
      <span className="inline-flex max-w-full items-center gap-2">
        <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="min-w-0 border border-gold-edge/60 bg-card px-2 py-0.5 font-medium">{dich}</span>
      </span>
    </div>
  );
}
