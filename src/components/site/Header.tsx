import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { PHONE_TEL } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Industries", "#industries"],
  ["Capabilities", "#capabilities"],
  ["Contact", "#contact"],
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled || open ? "border-ink-line bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <div className={cn("mx-auto flex max-w-7xl items-center justify-between px-5 transition-all lg:px-8", scrolled ? "h-16" : "h-20")}>
        <a href="#top" aria-label="Rudra Automation home">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-ink-muted transition-colors hover:text-ink-foreground">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:brightness-110 sm:inline-flex"
          >
            Get a Consultation
          </a>
          <a href={PHONE_TEL} aria-label="Call Rudra Automation" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ink-line text-ink-foreground sm:hidden">
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ink-line text-ink-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-ink-line px-5 pb-6 pt-2 lg:hidden">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-ink-line py-3.5 text-base text-ink-foreground">
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-5 flex h-12 items-center justify-center rounded-md bg-primary font-medium text-primary-foreground">
            Get a Consultation
          </a>
        </nav>
      )}
    </header>
  );
}
