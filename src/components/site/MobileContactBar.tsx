import { ArrowUpRight, Phone } from "lucide-react";
import whatsappIcon from "../../assets/whatsapp-icon.svg";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

export function MobileContactBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="
        fixed
        left-2
        right-2
        bottom-3
        z-50
        lg:hidden
      "
    >
      {/* Main floating island */}
      <div
        className="
          relative
          mx-auto
          grid
          w-full
          grid-cols-3
          items-center
          rounded-[28px]
          border
          border-white/15
          bg-ink/90
          p-1.5
          text-ink-foreground
          shadow-[0_12px_40px_rgba(0,0,0,0.45)]
          backdrop-blur-xl
          supports-[backdrop-filter]:bg-ink/75
        "
      >
        {/* Subtle blue top highlight */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-[8%]
            right-[8%]
            top-0
            h-px
            rounded-full
            bg-gradient-to-r
            from-transparent
            via-blue-400
            to-transparent
            opacity-80
          "
        />

        {/* CALL */}
        <a
          href={PHONE_TEL}
          aria-label="Call Rudra Automation"
          className="
            group
            relative
            z-10
            flex
            h-14
            flex-col
            items-center
            justify-center
            gap-1
            rounded-[22px]
            text-[11px]
            font-medium
            tracking-wide
            text-white/75
            transition-all
            duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            hover:-translate-y-4
            hover:border-blue-400/70
            hover:bg-[#071a2e]
            hover:shadow-[0_0_30px_rgba(37,140,255,0.38)]
            active:-translate-y-4
            active:border-blue-400/70
            active:bg-[#071a2e]
            active:shadow-[0_0_30px_rgba(37,140,255,0.38)]
            focus-visible:-translate-y-4
            focus-visible:border-blue-400/70
            focus-visible:bg-[#071a2e]
            focus-visible:outline-none
            focus-visible:shadow-[0_0_30px_rgba(37,140,255,0.38)]
          "
        >
          <Phone
            aria-hidden="true"
            className="
              h-5
              w-5
              transition-transform
              duration-300
              group-hover:scale-110
            "
            strokeWidth={1.8}
          />

          <span>Call</span>
        </a>

        {/* WHATSAPP */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Rudra Automation on WhatsApp"
          className="
            group
            relative
            z-20
            flex
            h-14
            flex-col
            items-center
            justify-center
            gap-1
            rounded-[22px]
            text-[11px]
            font-semibold
            tracking-wide
            text-white
            transition-all
            duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            hover:-translate-y-4
            hover:border-blue-400/70
            hover:bg-[#071a2e]
            hover:shadow-[0_0_30px_rgba(37,140,255,0.38)]
            active:-translate-y-4
            active:border-blue-400/70
            active:bg-[#071a2e]
            active:shadow-[0_0_30px_rgba(37,140,255,0.38)]
            focus-visible:-translate-y-4
            focus-visible:border-blue-400/70
            focus-visible:bg-[#071a2e]
            focus-visible:outline-none
            focus-visible:shadow-[0_0_30px_rgba(37,140,255,0.38)]
          "
        >
          <img
            src={whatsappIcon}
            alt=""
            aria-hidden="true"
            className="
              h-5
              w-5
              shrink-0
              transition-transform
              duration-300
              group-hover:scale-110
              group-active:scale-110
            "
          />

          <span>WhatsApp</span>
        </a>

        {/* ENQUIRY */}
        <a
          href="#contact"
          aria-label="Send Rudra Automation an enquiry"
          className="
          group
          relative
          z-10
          flex
          h-14
          flex-col
          items-center
          justify-center
          gap-1
          rounded-[22px]
          text-[11px]
          font-medium
          tracking-wide
          text-white/75
          transition-all
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          hover:-translate-y-4
          hover:border-blue-400/70
          hover:bg-[#071a2e]
          hover:shadow-[0_0_30px_rgba(37,140,255,0.38)]
          active:-translate-y-4
          active:border-blue-400/70
          active:bg-[#071a2e]
          active:shadow-[0_0_30px_rgba(37,140,255,0.38)]
          focus-visible:-translate-y-4
          focus-visible:border-blue-400/70
          focus-visible:bg-[#071a2e]
          focus-visible:outline-none
          focus-visible:shadow-[0_0_30px_rgba(37,140,255,0.38)]
        "
        >
          <ArrowUpRight
            aria-hidden="true"
            className="
              h-5
              w-5
              transition-transform
              duration-300
              group-hover:scale-110
            "
            strokeWidth={1.8}
          />

          <span>Enquiry</span>
        </a>
      </div>
    </nav>
  );
}
