"use client";

import { HERO_WA_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={HERO_WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-gold pl-4 pr-5 py-3 text-emerald-deep shadow-gold-lg transition-transform hover:scale-105"
      aria-label={`WhatsApp: ${PHONE_DISPLAY}`}
    >
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-deep/20 animate-pulse-ring" />
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
          <path d="M12.01 2C6.48 2 2 6.48 2 12c0 1.87.5 3.62 1.38 5.12L2 22l4.99-1.35A9.96 9.96 0 0 0 12.01 22C17.53 22 22 17.52 22 12S17.53 2 12.01 2Zm5.78 14.3c-.24.68-1.4 1.32-1.93 1.38-.5.06-1.02.29-3.42-.71-2.9-1.2-4.77-4.1-4.92-4.3-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.2 0 .4 0 .57.01.19.01.44-.07.68.53.24.6.83 2.06.9 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.31.31-.13.6.17.29.77 1.28 1.66 2.08 1.14 1.03 2.1 1.35 2.4 1.5.3.15.47.13.65-.08.17-.2.73-.85.93-1.14.2-.29.4-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.21.55.33.07.12.07.7-.17 1.38Z" />
        </svg>
      </span>
      <span className="hidden sm:inline text-sm font-semibold">
        WhatsApp: {PHONE_DISPLAY}
      </span>
    </a>
  );
}
