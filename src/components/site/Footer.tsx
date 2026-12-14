import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { ADDRESS_LINES, PHONE_DISPLAY, PHONE_TEL, SERVICE_OPTIONS } from "@/lib/site";

const NAVIGATION = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Industries", "#industries"],
  ["Contact", "#contact"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_0.8fr_1fr] lg:px-8 lg:py-14">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-6 text-ink-muted">
            Industrial Automation • Instrumentation • Process Control • Engineering Solutions
          </p>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase text-accent">Explore</h2>
          <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {NAVIGATION.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase text-accent">Contact</h2>
          <a
            href={PHONE_TEL}
            className="mt-4 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink-foreground"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
          <p className="mt-3 flex items-start gap-2 text-sm text-ink-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{ADDRESS_LINES.join(" ")}</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {SERVICE_OPTIONS.filter((service) => service !== "Other").map((service) => (
              <a
                key={service}
                href="#services"
                className="text-xs text-ink-muted transition-colors hover:text-ink-foreground"
              >
                {service === "Industrial Automation" ? "Automation" : service}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent"
          >
            Discuss a requirement <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 Rudra Automation. All Rights Reserved.</p>
          <p>Surat, Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
