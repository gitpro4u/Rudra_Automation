import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Capabilities } from "@/components/site/Capabilities";
import { Contact } from "@/components/site/Contact";
import { ConsultationCta } from "@/components/site/ConsultationCta";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Industries } from "@/components/site/Industries";
import { MobileContactBar } from "@/components/site/MobileContactBar";
import { Process } from "@/components/site/Process";
import { Services } from "@/components/site/Services";
import { Why } from "@/components/site/Why";
import type { Service } from "@/lib/site";

const PAGE_TITLE = "Rudra Automation | Industrial Automation & Instrumentation Solutions";
const PAGE_DESCRIPTION =
  "Rudra Automation provides industrial automation, instrumentation, PLC, HMI, SCADA, process valves, monitoring systems, IoT and data logger solutions in Surat, Gujarat.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://curious-work-in-progress.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: PAGE_TITLE,
      },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://curious-work-in-progress.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Rudra Automation",
          description: PAGE_DESCRIPTION,
          telephone: "+91 78018 84223",
          url: "https://curious-work-in-progress.lovable.app/",
          address: {
            "@type": "PostalAddress",
            streetAddress: "101, Snehvatika Society, Navagam, Kamrej",
            addressLocality: "Surat",
            addressRegion: "Gujarat",
            postalCode: "394185",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
});

function Index() {
  const [preferredService, setPreferredService] = useState<Service["option"] | "">("");

  function requestConsultation(service: Service) {
    setPreferredService(service.option);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="pb-16 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <About />
        <Services onRequest={requestConsultation} />
        <Industries />
        <Why />
        <Process />
        <Capabilities />
        <ConsultationCta />
        <Contact preferredService={preferredService} />
      </main>
      <Footer />
      <MobileContactBar />
    </div>
  );
}