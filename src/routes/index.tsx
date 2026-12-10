// import { createFileRoute } from "@tanstack/react-router";

// // The home route ships no og:image, so serve-time hosting can inject the
// // project's social preview (explicit og:image or latest screenshot).
// export const Route = createFileRoute("/")({
//   component: Index,
// });

// // IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
// function Index() {
//   return (
//     <div
//       className="flex min-h-screen items-center justify-center"
//       style={{ backgroundColor: "#fcfbf8" }}
//     >
//       {/* <img
//         data-lovable-blank-page-placeholder="REMOVE_THIS"
//         src="https://cdn.gpteng.co/blank-app-v1.svg"
//         alt="Your app will live here!"
//       /> */}
//     </div>
//   );
// }
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Industries } from "@/components/site/Industries";
import { Why } from "@/components/site/Why";
import { Process } from "@/components/site/Process";
import { Capabilities } from "@/components/site/Capabilities";
import { Logo } from "@/components/site/Logo";
import {
  ADDRESS_LINES,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICE_OPTIONS,
  WHATSAPP_URL,
  type Service,
} from "@/lib/site";
import { enquirySchema } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        title:
          "Rudra Automation | Industrial Automation & Instrumentation | Surat",
      },
      {
        name: "description",
        content:
          "Rudra Automation provides industrial automation, instrumentation, PLC, HMI, SCADA, valves, environmental monitoring, IIoT and data logger solutions in Surat, Gujarat.",
      },
      {
        name: "keywords",
        content:
          "industrial automation Surat, instrumentation Surat, PLC HMI SCADA Gujarat, industrial valves, CEMS, AQMS, WQMS, industrial IoT",
      },
      {
        property: "og:title",
        content:
          "Rudra Automation | Industrial Automation & Instrumentation",
      },
      {
        property: "og:description",
        content:
          "End-to-end automation, instrumentation, process control and industrial engineering solutions for manufacturing and process plants.",
      },
      {
        property: "og:type",
        content: "website",
      },
    ],
  }),
});

function Index() {
  const [selectedService, setSelectedService] = useState<Service | null>(
    null,
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <Hero />

        <About />

        <Services
          onRequest={(service) => {
            setSelectedService(service);
            window.setTimeout(() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 50);
          }}
        />

        <Industries />

        <Why />

        <Process />

        <Capabilities />

        <ContactSection selectedService={selectedService} />

        <MobileActionBar />
      </main>

      <Footer />
    </div>
  );
}

function ContactSection({
  selectedService,
}: {
  selectedService: Service | null;
}) {
  const [form, setForm] = useState({
    full_name: "",
    company_name: "",
    phone: "",
    email: "",
    service: selectedService?.option ?? "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });

    if (status !== "idle") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrors({});
    setStatus("idle");

    const parsed = enquirySchema.safeParse(form);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};

      for (const issue of parsed.error.issues) {
        const field = issue.path[0];

        if (typeof field === "string" && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }

      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");

    try {
      const result = await submitEnquiry({
        data: parsed.data,
      });

      if (!result.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");

      setForm({
        full_name: "",
        company_name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Enquiry submission failed", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink py-20 text-ink-foreground lg:py-28"
    >
      <div className="tech-grid absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Contact information */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Start a conversation
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Let's Discuss Your Plant Requirement
            </h2>

            <p className="mt-5 max-w-xl text-ink-muted sm:text-lg">
              Whether you need automation support, instrumentation, valves,
              monitoring systems or a complete industrial solution, tell us
              what you need and our engineering team will get in touch.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={PHONE_TEL}
                className="group flex items-start gap-4 rounded-lg border border-ink-line bg-ink-2/70 p-4 transition hover:border-accent"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Phone className="h-4 w-4" />
                </span>

                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Call us
                  </span>

                  <span className="mt-1 block font-medium text-ink-foreground">
                    {PHONE_DISPLAY}
                  </span>
                </span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 rounded-lg border border-ink-line bg-ink-2/70 p-4 transition hover:border-accent"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <MessageCircle className="h-4 w-4" />
                </span>

                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    WhatsApp
                  </span>

                  <span className="mt-1 block font-medium text-ink-foreground">
                    Chat with our team
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-lg border border-ink-line bg-ink-2/70 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <MapPin className="h-4 w-4" />
                </span>

                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Office
                  </span>

                  <span className="mt-1 block font-medium leading-relaxed text-ink-foreground">
                    {ADDRESS_LINES.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-ink-line bg-ink-2/70 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Clock3 className="h-4 w-4" />
                </span>

                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Response
                  </span>

                  <span className="mt-1 block font-medium text-ink-foreground">
                    Engineering enquiries welcome
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-accent/30 bg-accent/5 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                Engineering Partner
              </p>

              <p className="mt-2 text-sm text-ink-muted">
                Authorized Channel Partner of Renu Electronics Pvt. Ltd.,
                Pune, India.
              </p>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="rounded-xl border border-ink-line bg-background p-6 text-foreground shadow-2xl sm:p-8">
            <div className="mb-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                Enquiry
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold">
                Send Your Requirement
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Give us a few details and our team can understand your
                requirement before contacting you.
              </p>
            </div>

            {status === "success" && (
              <div className="mb-6 flex items-start gap-3 rounded-lg border border-success/30 bg-success/10 p-4 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />

                <div>
                  <p className="font-semibold">Enquiry received</p>
                  <p className="mt-1 text-muted-foreground">
                    Thank you. Your requirement has been submitted successfully.
                    Our team will contact you.
                  </p>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm">
                <p className="font-semibold">Unable to submit your enquiry.</p>
                <p className="mt-1 text-muted-foreground">
                  Please try again or contact us directly by phone or WhatsApp.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  required
                  value={form.full_name}
                  error={errors.full_name}
                  onChange={(value) => updateField("full_name", value)}
                  placeholder="Your name"
                />

                <Field
                  label="Company Name"
                  value={form.company_name}
                  error={errors.company_name}
                  onChange={(value) => updateField("company_name", value)}
                  placeholder="Company / plant"
                />

                <Field
                  label="Phone"
                  required
                  type="tel"
                  value={form.phone}
                  error={errors.phone}
                  onChange={(value) => updateField("phone", value)}
                  placeholder="+91 XXXXX XXXXX"
                />

                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  error={errors.email}
                  onChange={(value) => updateField("email", value)}
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium"
                >
                  Service <span className="text-primary">*</span>
                </label>

                <select
                  id="service"
                  value={form.service}
                  onChange={(event) =>
                    updateField("service", event.target.value)
                  }
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Select a service</option>

                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>

                {errors.service && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Requirement <span className="text-primary">*</span>
                </label>

                <textarea
                  id="message"
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Describe your plant, equipment, issue or project requirement..."
                  rows={6}
                  className="w-full resize-y rounded-md border border-input bg-background px-3 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                {errors.message && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary font-medium text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Enquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground">
                Your enquiry details are submitted securely for Rudra
                Automation to respond to your requirement.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  type = "text",
  value,
  error,
  placeholder,
  onChange,
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  error?: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label} {required && <span className="text-primary">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
      />

      {error && (
        <p className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-line bg-ink/95 p-2 backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={PHONE_TEL}
          className="flex h-11 items-center justify-center gap-1.5 rounded-md border border-ink-line text-xs font-medium text-ink-foreground"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="flex h-11 items-center justify-center gap-1.5 rounded-md border border-ink-line text-xs font-medium text-ink-foreground"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>

        <a
          href="#contact"
          className="flex h-11 items-center justify-center gap-1.5 rounded-md bg-primary text-xs font-medium text-primary-foreground"
        >
          Enquiry
        </a>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />

            <p className="mt-5 max-w-md text-sm leading-6 text-ink-muted">
              Industrial automation, instrumentation, process control and
              engineering solutions for manufacturing and process plants.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Automation",
                "Instrumentation",
                "Process Control",
                "Industrial Safety",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded border border-ink-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Navigation
            </p>

            <nav className="mt-4 space-y-2.5">
              {[
                ["About", "#about"],
                ["Services", "#services"],
                ["Industries", "#industries"],
                ["Capabilities", "#capabilities"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="block text-sm text-ink-muted transition hover:text-ink-foreground"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Contact
            </p>

            <div className="mt-4 space-y-3 text-sm text-ink-muted">
              <a
                href={PHONE_TEL}
                className="flex items-center gap-2 transition hover:text-ink-foreground"
              >
                <Phone className="h-4 w-4" />
                {PHONE_DISPLAY}
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 transition hover:text-ink-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />

                <span>
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rudra Automation. All rights
            reserved.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1 transition hover:text-ink-foreground"
          >
            Back to top
            <ArrowRight className="h-3.5 w-3.5 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}