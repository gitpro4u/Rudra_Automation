import { useEffect, useState, type FormEvent } from "react";
import { MapPin, Phone } from "lucide-react";
import whatsappIcon from "../../assets/whatsapp-icon.svg";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { ADDRESS_LINES, PHONE_DISPLAY, PHONE_TEL, SERVICE_OPTIONS, WHATSAPP_URL } from "@/lib/site";
import { SectionHead } from "./SectionHead";

type FormValues = {
  full_name: string;
  company_name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  website: string;
};

type ContactProps = {
  preferredService: EnquiryInput["service"] | "";
};

const INITIAL_VALUES: FormValues = {
  full_name: "",
  company_name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
  website: "",
};

const FIELD_LABELS = {
  full_name: "Full Name",
  company_name: "Company Name",
  phone: "Phone Number",
  email: "Email Address",
  service: "Service Required",
  message: "Message",
} as const;

export function Contact({ preferredService }: ContactProps) {
  const sendEnquiry = useServerFn(submitEnquiry);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  type FormErrors = {
  full_name?: string;
  company_name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  website?: string;
};
const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    if (preferredService) {
      setValues((current) => ({ ...current, service: preferredService }));
    }
  }, [preferredService]);

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    const validation = enquirySchema.safeParse(values);

    if (!validation.success) {
      const nextErrors = validation.error.issues.reduce<Record<string, string>>((result, issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && !result[field]) result[field] = issue.message;
        return result;
      }, {});
      setErrors(nextErrors);
      setStatus({ kind: "error", message: "Please review the highlighted fields." });
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const result = await sendEnquiry({ data: validation.data });
      if (!result.ok) {
        setStatus({ kind: "error", message: "We couldn’t save your enquiry. Please call us instead." });
        return;
      }

      setValues({ ...INITIAL_VALUES, service: validation.data.service });
      setStatus({ kind: "success", message: "Your enquiry has been received." });
    } catch {
      setStatus({ kind: "error", message: "We couldn’t save your enquiry. Please call us instead." });
    } finally {
      setSubmitting(false);
    }
  }

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent("101, Snehvatika Society, Navagam, Kamrej, Surat, Gujarat 394185")}&z=14&output=embed`;

  return (
    <section id="contact" className="tech-grid-light scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          eyebrow="Contact"
          title="Let’s Discuss Your Requirement"
          intro="Share your plant requirement with Rudra Automation."
        />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:gap-14">
          <form onSubmit={handleSubmit} noValidate className="rounded-md border border-border bg-card p-5 shadow-sm sm:p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="full_name">{FIELD_LABELS.full_name} <span aria-hidden="true">*</span></Label>
                <Input
                  id="full_name"
                  name="full_name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={values.full_name}
                  onChange={(event) => updateField("full_name", event.target.value)}
                  aria-invalid={Boolean(errors.full_name)}
                  aria-describedby={errors.full_name ? "full_name-error" : undefined}
                />
                {errors.full_name && <p id="full_name-error" className="text-sm text-destructive">{errors.full_name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="company_name">{FIELD_LABELS.company_name}</Label>
                <Input
                  id="company_name"
                  name="company_name"
                  autoComplete="organization"
                  maxLength={160}
                  value={values.company_name}
                  onChange={(event) => updateField("company_name", event.target.value)}
                  aria-invalid={Boolean(errors.company_name)}
                  aria-describedby={errors.company_name ? "company_name-error" : undefined}
                />
                {errors.company_name && <p id="company_name-error" className="text-sm text-destructive">{errors.company_name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{FIELD_LABELS.phone} <span aria-hidden="true">*</span></Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={20}
                  value={values.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                {errors.phone && <p id="phone-error" className="text-sm text-destructive">{errors.phone}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{FIELD_LABELS.email}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={200}
                  value={values.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <p id="email-error" className="text-sm text-destructive">{errors.email}</p>}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="service">{FIELD_LABELS.service} <span aria-hidden="true">*</span></Label>
                <select
                  id="service"
                  name="service"
                  required
                  value={values.service}
                  onChange={(event) => updateField("service", event.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="">Choose a service</option>
                  {SERVICE_OPTIONS.map((service) => <option key={service} value={service}>{service}</option>)}
                </select>
                {errors.service && <p id="service-error" className="text-sm text-destructive">{errors.service}</p>}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="message">{FIELD_LABELS.message} <span aria-hidden="true">*</span></Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  minLength={5}
                  maxLength={3000}
                  rows={5}
                  value={values.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <p id="message-error" className="text-sm text-destructive">{errors.message}</p>}
              </div>
            </div>

            <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => updateField("website", event.target.value)}
              />
            </div>

            <div className="mt-6 flex flex-col items-start gap-3">
              <Button type="submit" size="lg" disabled={submitting} className="h-12 w-full sm:w-auto">
                {submitting ? "Sending…" : "Send Enquiry"}
              </Button>
              {status && (
                <p
                  role={status.kind === "success" ? "status" : "alert"}
                  className={status.kind === "success" ? "text-sm text-success" : "text-sm text-destructive"}
                >
                  {status.message}
                </p>
              )}
            </div>
          </form>

          <div className="space-y-8">
            <div>
              <p className="font-display text-xl font-semibold">Rudra Automation</p>
              <div className="mt-5 space-y-4">
                <a href={PHONE_TEL} className="inline-flex items-center gap-3 text-foreground transition-colors hover:text-primary">
                  <Phone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <address className="not-italic">
                    {ADDRESS_LINES.map((line) => <span key={line} className="block">{line}</span>)}
                  </address>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="h-11">
                  <a href={PHONE_TEL}><Phone aria-hidden="true" /> Call</a>
                </Button>
               <Button asChild variant="outline" className="h-11 group">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <img src={whatsappIcon} alt="" aria-hidden="true" 
                      className="h-5 w-5 shrink-0 transition 
                      group-hover:brightness-110"
                    />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-md border border-border">
              <iframe
                title="Map showing Rudra Automation near Navagam, Kamrej, Surat"
                src={mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts"
                className="aspect-[4/3] w-full border-0 sm:aspect-[16/9]"
              />
              <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3">
                <p className="text-sm text-muted-foreground">Navagam, Kamrej, Surat, Gujarat</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("101, Snehvatika Society, Navagam, Kamrej, Surat, Gujarat 394185")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-medium text-primary"
                >
                  Open map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}