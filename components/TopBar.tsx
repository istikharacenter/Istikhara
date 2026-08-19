import { HERO_WA_LINK, TEL_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

export default function TopBar() {
  return (
    <div className="w-full bg-emerald-deep text-ivory text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2 text-center flex-wrap">
        <span className="w-1.5 h-1.5 rounded-full bg-gold-light animate-pulse-ring" />
        <span className="opacity-90">
          24/7 Confidential Roohani Rehnmai
        </span>
        <span className="opacity-40">|</span>
        <a
          href={TEL_LINK}
          className="font-medium hover:text-gold-light transition-colors"
        >
          Call: {PHONE_DISPLAY}
        </a>
        <span className="opacity-40">/</span>
        <a
          href={HERO_WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium hover:text-gold-light transition-colors"
        >
          WhatsApp: {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}
