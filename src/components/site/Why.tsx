import { Cpu, Layers, LifeBuoy, ShieldCheck, Target, Workflow } from "lucide-react";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const ITEMS = [
  [Workflow, "End-to-End Support", "From engineering and supply to installation, commissioning and maintenance."],
  [Target, "Plant-Focused Engineering", "Solutions designed around actual plant requirements and operational challenges."],
  [Layers, "Automation & Instrumentation Expertise", "Integrated capability across automation systems, instrumentation, valves and monitoring."],
  [ShieldCheck, "Reliability & Safety", "Solutions focused on improving plant reliability, operational safety and reducing downtime."],
  [Cpu, "Modern Industrial Technology", "IoT, remote monitoring, dashboards, data logging and automation optimization."],
  [LifeBuoy, "Service & Support", "Field-oriented technical support for maintenance, troubleshooting and system upgrades."],
] as const;

export function Why() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground lg:py-28">
      <div className="tech-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead dark eyebrow="Why us" title="Why Choose Rudra Automation?" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 70}>
              <div className="h-full rounded-lg border border-ink-line bg-ink-2/70 p-6 transition hover:border-accent">
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-ink-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
