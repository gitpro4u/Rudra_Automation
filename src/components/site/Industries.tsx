import { Building2, Factory, FlaskConical, Leaf, PackageOpen, Settings2, Zap } from "lucide-react";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const ITEMS = [
  [Factory, "Manufacturing", "Control, instrumentation and maintenance support for manufacturing units."],
  [FlaskConical, "Process Plants", "Process control, field instruments and valves for continuous operations."],
  [Building2, "Production Facilities", "Automation and upgrades for production lines and machines."],
  [Zap, "Industrial Utilities", "Monitoring and control of plant utility systems."],
  [Leaf, "Environmental Monitoring", "WQMS, CEMS and AQMS supply, installation and integration."],
  [PackageOpen, "Material Handling", "Automated solutions for moving and handling material."],
  [Settings2, "Plant Automation", "PLC, HMI and SCADA systems across the plant."],
] as const;

export function Industries() {
  return (
    <section id="industries" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead eyebrow="Industries" title="Solutions Across Industrial Operations" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 50} className="h-full">
              <div className="group h-full bg-card p-6 transition hover:bg-ink">
                <Icon className="h-6 w-6 text-primary transition group-hover:text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-display font-semibold transition group-hover:text-ink-foreground">{t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground transition group-hover:text-ink-muted">{d}</p>
              </div>
            </Reveal>
          ))}
          <a href="#contact" className="flex flex-col justify-between bg-primary p-6 text-primary-foreground">
            <span className="font-display font-semibold">Your plant not listed?</span>
            <span className="mt-4 text-sm">Tell us your requirement →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
