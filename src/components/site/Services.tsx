import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SERVICES, type Service } from "@/lib/site";
import { ServiceIcon } from "./ServiceIcon";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">{title}</h3>
      <ul className="mt-2 space-y-1.5 text-sm">
        {items.map((i) => (
          <li key={i} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />{i}</li>
        ))}
      </ul>
    </div>
  );
}

export function Services({ onRequest }: { onRequest: (s: Service) => void }) {
  const [active, setActive] = useState<Service | null>(null);
  return (
    <section id="services" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead eyebrow="Services" title="Our Industrial Solutions" intro="From control systems and field instruments to valves, environmental monitoring and data — one engineering partner across your plant." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 60}>
              <button
                type="button"
                onClick={() => setActive(s)}
                className="group flex h-full w-full flex-col rounded-lg border border-border bg-card p-6 text-left transition hover:-translate-y-1 hover:border-primary hover:shadow-lg focus-visible:outline-2 focus-visible:outline-ring"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-ink text-accent transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <ServiceIcon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{s.no}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
                {s.tags && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => <span key={t} className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{t}</span>)}
                  </div>
                )}
                {s.note && <p className="mt-4 text-xs font-medium text-primary">{s.note}</p>}
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-foreground group-hover:text-primary">
                  Explore Service <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {[
            ["Need PLC / SCADA Support?", "Talk to Us"],
            ["Need Instrumentation Service?", "Send Enquiry"],
            ["Planning a Plant Automation Project?", "Discuss Your Project"],
            ["Need Valve Maintenance?", "Contact Our Team"],
          ].map(([q, a]) => (
            <a key={q} href="#contact" className="group flex items-center justify-between gap-4 rounded-md border border-border bg-card px-5 py-4 transition hover:border-primary">
              <span className="min-w-0 text-sm font-medium">{q}</span>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm text-primary">{a} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
            </a>
          ))}
        </div>
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => { if (!o) setActive(null); }}>
        {active && (
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <p className="font-mono text-xs text-primary">SERVICE {active.no}</p>
              <DialogTitle className="font-display text-2xl">{active.title}</DialogTitle>
              <DialogDescription>{active.summary}</DialogDescription>
            </DialogHeader>
            {active.note && <p className="rounded-md bg-secondary px-3 py-2 text-sm font-medium text-primary">{active.note}</p>}
            <div className="grid gap-6 sm:grid-cols-3">
              <DetailList title="What We Provide" items={active.provide} />
              <DetailList title="Applications" items={active.applications} />
              <DetailList title="Key Benefits" items={active.benefits} />
            </div>
            <div className="rounded-md border border-border p-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">How We Can Help</h3>
              <p className="mt-2 text-sm">{active.help}</p>
            </div>
            <button
              type="button"
              onClick={() => { onRequest(active); setActive(null); }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary font-medium text-primary-foreground hover:brightness-110"
            >
              Request a Consultation <ArrowRight className="h-4 w-4" />
            </button>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
