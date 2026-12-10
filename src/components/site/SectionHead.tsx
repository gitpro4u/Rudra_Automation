import type { ReactNode } from "react";

export function SectionHead({ eyebrow, title, intro, dark = false }: { eyebrow: string; title: string; intro?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h2 className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${dark ? "text-ink-foreground" : "text-foreground"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base sm:text-lg ${dark ? "text-ink-muted" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  );
}
