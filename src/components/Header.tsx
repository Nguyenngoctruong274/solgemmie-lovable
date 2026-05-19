import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Trang chủ", href: "/" },
  { label: "Bộ sưu tập", href: "#collection" },
  { label: "Jade", href: "#jade" },
  { label: "Câu chuyện", href: "#story" },
  { label: "Thông tin", href: "#policy" },
  { label: "Liên hệ", href: "#footer" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-[0_1px_0_0_var(--border)]"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container-brand">
        <div className="flex items-center justify-between py-4 md:justify-center md:pt-5 md:pb-3">
          <button
            className="md:hidden text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a href="/" className="mx-auto md:mx-0">
            <div className="flex flex-col items-center text-center leading-none">
              <img
                src="/jade/logo.jpg"
                alt="Solgemmie Jewelry logo"
                width={44}
                height={44}
                className="mb-2 h-10 w-10 rounded-full object-cover ring-1 ring-border md:h-12 md:w-12"
              />
              <div className="font-serif text-2xl md:text-3xl text-foreground italic">
                Solgemmie
              </div>
              <div className="tracking-brand text-[10px] md:text-xs text-muted-foreground mt-1">
                JEWELRY · SAIGON
              </div>
            </div>
          </a>

          <div className="w-8 md:hidden" />
        </div>

        <nav className="hidden md:flex justify-center gap-8 lg:gap-10 pb-4">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] tracking-brand uppercase text-foreground/70 hover:text-accent transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {open && (
          <nav className="md:hidden flex flex-col gap-1 pb-6 border-t border-border pt-4">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm tracking-brand uppercase text-foreground/80 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
