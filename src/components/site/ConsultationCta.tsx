import { ArrowRight, Phone } from "lucide-react";
import whatsappIcon from "../../assets/whatsapp-icon.svg";
import { Button } from "@/components/ui/button";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

export function ConsultationCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-ink-foreground lg:py-20">
      <div className="tech-grid grid-drift absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase text-accent">Start a conversation</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Have an Automation, Instrumentation or Plant Maintenance Requirement?
          </h2>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            Let’s discuss your requirement and identify the right engineering solution for your plant.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg" className="h-12">
            <a href="#contact">
              Request a Consultation <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-ink-line bg-ink-2 text-ink-foreground hover:bg-ink-2/80 hover:text-ink-foreground"
          >
            <a href={PHONE_TEL}>
              <Phone aria-hidden="true" /> Call Now
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-ink-line bg-ink-2 text-ink-foreground hover:bg-ink-2/80 hover:text-ink-foreground"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <img src={whatsappIcon} alt="" aria-hidden="true" className="h-5 w-5 shrink-0 transition group-hover:brightness-110" />
              WhatsApp Us
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}