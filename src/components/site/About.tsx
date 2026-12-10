import { ArrowRight, Check } from "lucide-react";
import plant from "@/assets/plant.jpg.asset.json";
import { Reveal } from "./Reveal";

const CAPS = ["Engineering", "Field service", "System integration", "Automation upgrades", "Instrumentation", "Industrial valves", "Monitoring systems", "IoT solutions", "Data logging"];

export function About() {
  return (
    <section id="about" className="tech-grid-light py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-lg border border-border shadow-xl">
            <img src={plant.url} alt="Process plant piping with control valves and pressure transmitters" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 rounded-md border border-ink-line bg-ink p-4 font-mono text-xs text-ink-muted shadow-lg sm:left-auto sm:w-72">
            <div className="flex items-center justify-between"><span>SYSTEM STATUS</span><span className="flex items-center gap-1.5 text-success"><span className="blink h-1.5 w-1.5 rounded-full bg-success" />RUNNING</span></div>
            <div className="mt-2 grid grid-cols-2 gap-1 text-ink-foreground"><span>Existing plants</span><span className="text-right text-accent">SUPPORTED</span><span>New projects</span><span className="text-right text-accent">SUPPORTED</span></div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">About Rudra Automation</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Engineering Solutions Built Around Your Plant</h2>
          <p className="mt-5 text-muted-foreground sm:text-lg">
            Rudra Automation provides industrial automation and instrumentation solutions for manufacturing and process plants. We support both <strong className="text-foreground">existing plant systems</strong> and <strong className="text-foreground">new industrial projects</strong>.
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
            {CAPS.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{c}</li>
            ))}
          </ul>
          <a href="#contact" className="group mt-8 inline-flex items-center gap-2 font-medium text-primary">
            Discuss Your Requirement <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
