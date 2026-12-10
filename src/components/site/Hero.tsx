import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";

const VALUES = [
  ["End-to-End Engineering", "Design → Supply → Installation → Commissioning → Maintenance"],
  ["Industrial Expertise", "Automation • Instrumentation • Valves • Monitoring Systems"],
  ["Plant-Focused Solutions", "Reliability • Safety • Optimization • Reduced Downtime"],
] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-ink-foreground">
      <img src={hero.url} alt="Industrial control cabinet with PLC modules and wiring" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/40" />
      <div className="tech-grid grid-drift absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:pt-40 lg:px-8 lg:pb-24 lg:pt-48">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-line bg-ink-2/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          <span className="blink h-1.5 w-1.5 rounded-full bg-success" /> Surat, Gujarat · Engineering Partner
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          Industrial Automation &amp; Instrumentation Solutions That Keep Your Plant Running
        </h1>
        <p className="mt-6 max-w-2xl text-base text-ink-muted sm:text-lg">
          End-to-end automation, instrumentation, process control and industrial engineering solutions designed to improve reliability, efficiency, safety and plant performance.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition hover:brightness-110">
            Talk to Our Engineering Team <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a href="#services" className="inline-flex h-12 items-center justify-center rounded-md border border-ink-line bg-ink-2/50 px-6 font-medium text-ink-foreground transition hover:border-accent">
            Explore Our Services
          </a>
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          Automation • Instrumentation • Process Control • Industrial Safety
        </p>
      </div>
      <div className="relative border-t border-ink-line bg-ink-2/80 backdrop-blur">
        <div className="mx-auto grid max-w-7xl divide-y divide-ink-line px-5 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {VALUES.map(([t, d], i) => (
            <div key={t} className="py-6 md:px-6 md:first:pl-0">
              <p className="font-mono text-[11px] text-accent">0{i + 1}</p>
              <h2 className="mt-1 font-display text-lg font-semibold">{t}</h2>
              <p className="mt-1 text-sm text-ink-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
