// export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
//   return (
//     <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
//       <rect x="1" y="1" width="30" height="30" rx="5" className="fill-primary" />
//       <path d="M9 23V9h8a4.5 4.5 0 0 1 0 9h-3l6 5" fill="none" className="stroke-primary-foreground" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
//       <circle cx="23.5" cy="9" r="1.8" className="fill-accent" />
//     </svg>
//   );
// }

// export function Logo({ light = true }: { light?: boolean }) {
//   return (
//     <span className="flex items-center gap-2.5">
//       <LogoMark />
//       <span className="leading-none">
//         <span className={`block font-display text-lg font-semibold tracking-tight ${light ? "text-ink-foreground" : "text-foreground"}`}>
//           Rudra Automation
//         </span>
//         <span className={`block font-mono text-[10px] uppercase tracking-[0.18em] ${light ? "text-ink-muted" : "text-muted-foreground"}`}>
//           Surat · India
//         </span>
//       </span>
//     </span>
//   );
// }
export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center">
      <img
        src="/rudra-logo.png"
        alt="Rudra Automation"
        // className="h-14 w-auto object-contain sm:h-16"
        className="h-16 w-auto object-contain sm:h-[72px]"
      />
    </span>
  );
}