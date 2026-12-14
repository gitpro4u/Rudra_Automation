import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

export function MobileContactBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink-line bg-ink/95 px-2 py-2 text-ink-foreground shadow-lg backdrop-blur-md lg:hidden"
    >
      <Button asChild variant="ghost" className="h-12 flex-col gap-0.5 px-1 py-1 text-xs text-ink-foreground hover:bg-ink-2 hover:text-ink-foreground">
        <a href={PHONE_TEL} aria-label="Call Rudra Automation">
          <Phone aria-hidden="true" /> Call
        </a>
      </Button>
      <Button asChild variant="ghost" className="h-12 flex-col gap-0.5 px-1 py-1 text-xs text-ink-foreground hover:bg-ink-2 hover:text-ink-foreground">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Message Rudra Automation on WhatsApp">
          <MessageCircle aria-hidden="true" /> WhatsApp
        </a>
      </Button>
      <Button asChild variant="ghost" className="h-12 flex-col gap-0.5 px-1 py-1 text-xs text-ink-foreground hover:bg-ink-2 hover:text-ink-foreground">
        <a href="#contact" aria-label="Send Rudra Automation an enquiry">
          <ArrowUpRight aria-hidden="true" /> Enquiry
        </a>
      </Button>
    </nav>
  );
}