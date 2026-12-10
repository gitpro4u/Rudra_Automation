import { useState } from "react";
import { SectionHead } from "./SectionHead";

const CAPS = [
  ["PLC", "Programming, upgrades, migration and commissioning of PLCs."],
  ["HMI", "Operator interfaces configured for clear plant visibility."],
  ["SCADA", "Supervisory control and data acquisition systems."],
  ["INSTR", "Transmitters, flow, level, pressure, temperature and weighing instruments."],
  ["VALVES", "Gate, globe, ball, butterfly, control and safety / relief valves."],
  ["WQMS", "Water Quality Monitoring Systems."],
  ["CEMS", "Continuous Emission Monitoring Systems."],
  ["AQMS", "Ambient Air Quality Monitoring Systems."],
  ["IoT", "Remote monitoring, dashboards, analytics and predictive maintenance."],
  ["LOGGER", "Universal analog input data loggers — 4, 8, 16 and 24 channel."],
] as const;

export function Capabilities() {
  const [sel, setSel] = useState(0);
  const cur = CAPS[sel] ?? CAPS[0];
  return (
    <section id="capabilities" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead eyebrow="Capabilities" title="Featured Capabilities" intro="Select a module to see what we cover." />
        <div className="mt-10 overflow-hidden rounded-lg border border-ink-line bg-ink text-ink-foreground shadow-2xl">
          <div className="flex items-center justify-between border-b border-ink-line px-5 py-3 font-mono text-[11px] text-ink-muted">
            <span>RUDRA // CONTROL OVERVIEW</span>
            <span className="flex items-center gap-1.5 text-success"><span className="blink h-1.5 w-1.5 rounded-full bg-success" />ONLINE</span>
          </div>
          <div className="grid lg:grid-cols-[1fr_360px]">
            <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-5">
              {CAPS.map(([k], i) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={sel === i}
                  onClick={() => setSel(i)}
                  className={`flex h-20 flex-col justify-between rounded-md border p-3 text-left font-mono text-sm transition ${sel === i ? "border-accent bg-primary/20 text-ink-foreground" : "border-ink-line bg-ink-2 text-ink-muted hover:border-accent/60 hover:text-ink-foreground"}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${sel === i ? "blink bg-accent" : "bg-success"}`} />
                  {k}
                </button>
              ))}
            </div>
            <div className="border-t border-ink-line p-6 lg:border-l lg:border-t-0">
              <p className="font-mono text-[11px] text-accent">MODULE / {String(sel + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{cur[0]}</h3>
              <p className="mt-3 text-sm text-ink-muted">{cur[1]}</p>
              <div className="mt-6 flex h-16 items-end gap-1" aria-hidden="true">
                {[40, 65, 50, 80, 60, 90, 70, 55, 85, 75, 62, 88].map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm bg-primary/60" style={{ height: `${((h + sel * 7) % 60) + 30}%` }} />
                ))}
              </div>
              <a href="#contact" className="mt-6 inline-flex text-sm font-medium text-accent">Enquire about {cur[0]} →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
