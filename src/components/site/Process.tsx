import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const STEPS = [
  ["Understand", "Understand plant requirements and operational challenges."],
  ["Analyze", "Assess existing automation, instrumentation or process requirements."],
  ["Engineer", "Develop the appropriate technical solution."],
  ["Supply & Integrate", "Supply equipment and integrate the required systems."],
  ["Commission", "Configure, test and commission the solution."],
  ["Support", "Provide maintenance, troubleshooting and technical support."],
] as const;

export function Process() {
  return (
    <section className="tech-grid-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead eyebrow="How we work" title="Our Engineering Process" />
        <ol className="relative mt-14 grid gap-8 lg:grid-cols-6 lg:gap-4">
          <div aria-hidden="true" className="flow-line absolute left-5 top-0 h-full w-px lg:left-0 lg:top-5 lg:h-px lg:w-full" />
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <li className="relative flex gap-5 lg:block">
                <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary bg-background font-mono text-sm font-semibold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:mt-5">
                  <h3 className="font-display text-lg font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
