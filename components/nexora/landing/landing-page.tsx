"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, ShieldCheck } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { INTRO_KEY, LandingIntro } from "@/components/nexora/landing/landing-intro";
import { HeroMinhHoa } from "@/components/nexora/landing/hero-minh-hoa";
import { LogoLockup } from "@/components/nexora/landing/logo-lockup";
import { SanPhamO } from "@/components/nexora/landing/san-pham-minh-hoa";
import { LANDING, LIEN_HE_DOI_TAC } from "@/lib/copy-landing";
import { cn } from "@/lib/utils";

/*
 * Landing page — "/" khi chưa đăng nhập (HomeGate). Bố cục theo template SaaS đã duyệt, phần nhìn theo palette v4:
 * khối nổi bật = bg-group-solid (sáng: espresso đặc; tối: nền ánh vàng + viền vàng + chữ sâm panh, mục 3.3),
 * nút chính bg-gold-metal (variant mặc định), góc vuông, không sóng / bo tròn / kính mờ / bóng đổ.
 * Chữ ở lib/copy-landing.ts (skill nexora-content).
 */

const L = LANDING;
const KHUNG = "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8";
// Khoảng cách trên/dưới MỌI mục: một giá trị cố định — 64px điện thoại, 96px màn rộng
const MUC = "py-16 lg:py-24";
const NUT_PHU_TOI = "border-group-edge/60 bg-transparent text-group-title hover:bg-white/5 hover:text-group-title";

// nhe = bản mở đầu nhẹ khi máy bật giảm chuyển động: 0,6s, CHỈ đổi độ mờ (logo + phần đầu), không phóng, không trượt
type Intro = "playing" | "nhe" | "entering" | "static";
const NHE_MS = 600;

// Chạy mở đầu nào? Đã chạy trong phiên này → không chạy. Máy bật giảm chuyển động → bản nhẹ thay cho bản đầy đủ.
// Chỉ ĐỌC cờ ở đây — LandingIntro / hiệu ứng bản nhẹ ghi cờ lúc bắt đầu chạy. sessionStorage bị chặn → coi như chưa chạy.
function cheDoIntro(): Intro {
  if (typeof window === "undefined") return "static";
  try {
    if (window.sessionStorage.getItem(INTRO_KEY)) return "static";
  } catch {
    /* bị chặn → chạy */
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "nhe" : "playing";
}

// Hiện dần khi cuộn tới: gắn data-shown cho [data-reveal] khi vào khung nhìn, chỉ 1 lần
function useReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
}

// Độ trễ hiện dần lần lượt (ms)
const tre = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function LandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [logoEl, setLogoEl] = useState<HTMLAnchorElement | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [intro, setIntro] = useState<Intro>(cheDoIntro);
  const [cuon, setCuon] = useState(false);
  useReveal(rootRef);

  // Thanh menu: khi đã cuộn khỏi đầu trang thì hiện vạch kim loại dưới chân
  useEffect(() => {
    const onScroll = () => setCuon(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const xongIntro = useCallback(() => setIntro("entering"), []);

  // Bản nhẹ (giảm chuyển động): logo trên menu và phần đầu trang hiện dần tại chỗ trong 0,6s, chỉ opacity.
  // useLayoutEffect: đặt opacity 0 trước lần vẽ đầu, không nháy. Không động vào [data-hero] (CSS giảm chuyển động
  // ép opacity 1 !important cho chúng) — làm mờ cả <section> phần đầu thay vào đó.
  useLayoutEffect(() => {
    if (intro !== "nhe") return;
    try {
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* bị chặn → có thể chạy lại, không sao */
    }
    const anims = [logoEl, heroRef.current]
      .filter((el): el is HTMLElement => !!el)
      .map((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: NHE_MS, easing: "ease-out" }));
    return () => anims.forEach((a) => a.cancel());
  }, [intro, logoEl]);

  return (
    <div ref={rootRef} className="landing flex min-h-svh flex-1 flex-col bg-background text-foreground" data-intro={intro}>
      {intro === "playing" && <LandingIntro target={logoEl} onDone={xongIntro} />}

      {/* 1. Thanh menu */}
      {/* position: sticky; top: 0 — nền bg-topbar đặc, KHÔNG backdrop-blur; vạch vàng 2px dưới khi đã cuộn */}
      <header className="sticky top-0 z-40 bg-topbar">
        <div className={cn(KHUNG, "flex h-16 items-center justify-between gap-4")}>
          <Link
            ref={setLogoEl}
            href="/"
            aria-label={L.brand.tenDayDu}
            className={cn("outline-none focus-visible:ring-3 focus-visible:ring-ring/50", intro === "playing" && "invisible")}
          >
            <LogoLockup />
          </Link>
          {/* Menu ngang chỉ hiện từ 1280px; nhỏ hơn dùng ngăn kéo */}
          <nav aria-label="Các phần của trang" className="hidden items-center gap-6 xl:flex">
            {L.nav.items.map((i) => (
              <a key={i.href} href={i.href} className="text-sm whitespace-nowrap text-group-sub transition-colors hover:text-group-title">
                {i.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden px-2 text-sm font-medium whitespace-nowrap text-group-title hover:underline sm:inline-flex">
              {L.nav.dangNhap}
            </Link>
            <Link href="/dang-ky" className={buttonVariants({ size: "lg" })}>
              <span className="hidden sm:inline">{L.nav.dangKy}</span>
              <span className="sm:hidden">{L.nav.dangKyNgan}</span>
            </Link>
            <Sheet>
              <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="text-group-title hover:bg-white/5 hover:text-group-title xl:hidden" aria-label={L.nav.moMenu} />}>
                <Menu />
              </SheetTrigger>
              <SheetContent side="right" className="gap-0 p-0" overlayClassName="supports-backdrop-filter:backdrop-blur-none">
                <SheetTitle className="border-b px-5 py-4 text-base">{L.brand.tenDayDu}</SheetTitle>
                <nav aria-label="Các phần của trang" className="flex flex-col py-2">
                  {/* Bấm mục → cuộn tới phần đó và đóng ngăn kéo */}
                  {L.nav.items.map((i) => (
                    <SheetClose key={i.href} render={<a href={i.href} />} className="px-5 py-3 text-left text-sm hover:bg-accent">
                      {i.label}
                    </SheetClose>
                  ))}
                  <Link href="/login" className="border-t px-5 py-3 text-sm font-medium hover:bg-accent">
                    {L.nav.dangNhap}
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        <div className={cn("h-0.5 bg-gold-metal-flat transition-opacity duration-200", cuon ? "opacity-100" : "opacity-0")} aria-hidden />
      </header>

      <main className="flex-1">
        {/* 2. Phần đầu — LUÔN dùng bộ màu tối (lớp "dark" trên section, phương án A 16/12): demo trên máy nào cũng cùng màu.
            Nền khối nổi bật + 1 lớp radial-gradient vàng rất mờ góc trên phải (ngoại lệ có chủ đích, chỉ phần đầu).
            Chữ trái | kết quả đối chiếu theo phòng ban (HTML, đọc được) phải; dưới 1024px xếp dọc */}
        <section ref={heroRef} className="landing-hero dark border-b border-group-border" aria-labelledby="hero-title">
          <div className={cn(KHUNG, MUC, "grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:gap-16")}>
            <div className="max-w-3xl space-y-5">
              <h1 id="hero-title" data-hero style={tre(0)} className="text-[28px] leading-tight font-extrabold text-balance text-group-title sm:text-4xl lg:text-[44px]">
                {L.hero.tieuDe}
              </h1>
              <p data-hero style={tre(100)} className="max-w-2xl text-base text-group-sub sm:text-lg">
                {L.hero.dan}
              </p>
              <div data-hero style={tre(200)} className="flex flex-wrap gap-3 pt-1">
                <Link href="/dang-ky" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-[15px]")}>
                  {L.hero.nutChinh} <ArrowRight />
                </Link>
                <a href="#cach-hoat-dong" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5 text-[15px]", NUT_PHU_TOI)}>
                  {L.hero.nutPhu}
                </a>
              </div>
              <p data-hero style={tre(250)} className="flex items-start gap-2 text-xs text-group-sub">
                <ShieldCheck className="mt-px size-4 shrink-0 text-group-edge" aria-hidden />
                {L.hero.vanBan}
              </p>
            </div>
            <div data-hero style={tre(320)}>
              <HeroMinhHoa start={intro !== "playing"} />
            </div>
          </div>
        </section>

        {/* 4. Sản phẩm làm gì: tiêu đề + 3 ý xếp thành 3 ô ngang (cùng kiểu khung mục Cách hoạt động), điện thoại xếp dọc.
            Ảnh màn Xác nhận nghĩa vụ đã gỡ (dữ liệu cũ, Điều 8). Khi chủ repo đưa ảnh mới (BAN_GIAO mục i, A3): đổi lại
            hai cột — chữ + danh sách dọc lg:col-span-5, ảnh lg:col-span-7. */}
        <section id="san-pham" className={cn("scroll-mt-20 border-b bg-card", MUC)} aria-labelledby="san-pham-title">
          <div className={cn(KHUNG, "space-y-8")}>
            <div className="max-w-2xl space-y-3" data-reveal>
              <h2 id="san-pham-title" className="text-2xl font-bold text-balance sm:text-3xl">
                {L.sanPham.tieuDe}
              </h2>
              <p className="text-muted-foreground sm:text-lg">{L.sanPham.dan}</p>
            </div>
            <ul className="grid gap-px border bg-border md:grid-cols-3">
              {L.sanPham.nhan.map((ten, i) => (
                <SanPhamO key={ten} thuTu={i} ten={ten} style={tre(i * 60)} />
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Cách hoạt động — 5 bước nối bằng đường 1px, bước Người duyệt viền vàng */}
        <section id="cach-hoat-dong" className={cn("scroll-mt-20", MUC)} aria-labelledby="cach-title">
          <div className={cn(KHUNG, "space-y-10")}>
            <div className="max-w-2xl space-y-4" data-reveal>
              <h2 id="cach-title" className="text-2xl font-bold text-balance sm:text-3xl">
                {L.cachHoatDong.tieuDe}
              </h2>
            </div>
            <ol className="grid gap-px border bg-border lg:grid-cols-5">
              {L.cachHoatDong.buoc.map((b, i) => {
                const nhan = i === L.cachHoatDong.buocNhan;
                return (
                  <li key={b.ten} data-reveal style={tre(i * 60)} className={cn("space-y-2 bg-card p-5", nhan && "bg-accent ring-2 ring-primary ring-inset")}>
                    <span className="block text-sm font-semibold text-gold-text tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="block font-semibold">{b.ten}</span>
                    <span className="block text-sm text-muted-foreground">{b.mo}</span>
                  </li>
                );
              })}
            </ol>
            <blockquote className="max-w-3xl border-l-[3px] border-primary bg-card px-5 py-4" data-reveal>
              <p className="font-semibold">{L.cachHoatDong.nhanManh.tieuDe}</p>
              <p className="mt-1 text-muted-foreground">{L.cachHoatDong.nhanManh.than}</p>
            </blockquote>
          </div>
        </section>

        {/* 6. Kêu gọi cuối trang */}
        <section className={cn("border-t bg-card", MUC)} aria-labelledby="cuoi-title">
          <div className={cn(KHUNG, "flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between")} data-reveal>
            <h2 id="cuoi-title" className="max-w-2xl text-2xl font-bold text-balance sm:text-3xl">
              {L.cuoi.tieuDe}
            </h2>
            <Link href="/dang-ky" className={cn(buttonVariants({ size: "lg" }), "h-11 shrink-0 px-5 text-[15px]")}>
              {L.cuoi.nut} <ArrowRight />
            </Link>
          </div>
        </section>
      </main>

      {/* 7. Chân trang — tối giản; email liên hệ chỉ hiện khi team đã có (TODO trong lib/copy-landing.ts) */}
      <footer className="border-t bg-background">
        <div className={cn(KHUNG, "flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between")}>
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground">{L.chan.ten}</span> · {L.chan.team}
          </p>
          <nav aria-label="Tài khoản và liên hệ" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/login" className="hover:underline">
              {L.chan.dangNhap}
            </Link>
            <Link href="/dang-ky" className="font-medium text-gold-text hover:underline">
              {L.chan.dangKy}
            </Link>
            {LIEN_HE_DOI_TAC && (
              <a href={`mailto:${LIEN_HE_DOI_TAC}`} className="hover:underline">
                {LIEN_HE_DOI_TAC}
              </a>
            )}
          </nav>
        </div>
      </footer>
    </div>
  );
}
