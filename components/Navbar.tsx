import { HERO_WA_LINK } from "@/lib/whatsapp";

const links = [
  { href: "#posters", label: "Khidmaat" },
  { href: "#faq", label: "Rehnumai" },
  { href: "#testimonials", label: "Tajurbaat" },
  { href: "#ai-assistant", label: "AI Assistant" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ivory/85 border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald text-gold-light shadow-gold">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="M12 2 L14 8 L20 8 L15 12 L17 18 L12 14.5 L7 18 L9 12 L4 8 L10 8 Z"
                stroke="currentColor"
                strokeWidth="1"
                fill="currentColor"
                fillOpacity="0.25"
              />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg text-emerald-deep tracking-wide">
              Istikhara Center
            </span>
            <span className="block text-[11px] text-gold uppercase tracking-[0.2em]">
              Roohani Rehnmai
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-charcoal/80">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-emerald transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={HERO_WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-ivory shadow-gold transition-transform hover:scale-[1.03] hover:bg-gold-light"
        >
          WhatsApp Karein
        </a>
      </div>
    </header>
  );
}
