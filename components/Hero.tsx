import { HERO_WA_LINK, TEL_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-emerald-deep text-ivory"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-emerald-glow" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-gold-glow" />
      <div className="pointer-events-none absolute inset-0 pattern-gold opacity-[0.15]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold-light">
            Amil Baba &middot; Online Istikhara &middot; Roohani Rehnmai
          </p>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.15] text-ivory">
            Authentic &amp; Confidential{" "}
            <span className="gold-shimmer">Online Istikhara</span> Guidance
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ivory/80 max-w-xl leading-relaxed">
            Seek clarity and peace through genuine Islamic consultation.
            Marriage, business, ya family ke faislon mein uljhan ho to
            Shar&rsquo;i tareeqe se Istikhara karwayein — mukammal razdaari
            (confidentiality) ke saath.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={HERO_WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-emerald-deep shadow-gold-lg transition-transform hover:scale-[1.03] hover:bg-gold-light"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12.01 2C6.48 2 2 6.48 2 12c0 1.87.5 3.62 1.38 5.12L2 22l4.99-1.35A9.96 9.96 0 0 0 12.01 22C17.53 22 22 17.52 22 12S17.53 2 12.01 2Zm5.78 14.3c-.24.68-1.4 1.32-1.93 1.38-.5.06-1.02.29-3.42-.71-2.9-1.2-4.77-4.1-4.92-4.3-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.2 0 .4 0 .57.01.19.01.44-.07.68.53.24.6.83 2.06.9 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.31.31-.13.6.17.29.77 1.28 1.66 2.08 1.14 1.03 2.1 1.35 2.4 1.5.3.15.47.13.65-.08.17-.2.73-.85.93-1.14.2-.29.4-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.21.55.33.07.12.07.7-.17 1.38Z" />
              </svg>
              WhatsApp par Rabta Karein
            </a>
            <a
              href={TEL_LINK}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 text-sm sm:text-base text-ivory/90 transition-colors hover:border-gold hover:text-gold-light"
            >
              Call: {PHONE_DISPLAY}
            </a>
          </div>

          <p className="mt-6 text-xs text-ivory/50">
            Har guidance Qur&rsquo;an-o-Sunnah ki roshni mein di jati hai.
          </p>
        </div>

        {/* Signature: mihrab-arch frame */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            <div
              className="relative mx-auto animate-float"
              style={{ animationDuration: "7s" }}
            >
              <svg
                viewBox="0 0 320 400"
                className="w-full h-auto drop-shadow-[0_20px_45px_rgba(0,0,0,0.35)]"
              >
                <defs>
                  <linearGradient id="archFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E7C5A" />
                    <stop offset="100%" stopColor="#043327" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 400 V160 A140 140 0 0 1 300 160 V400 Z"
                  fill="url(#archFill)"
                  stroke="#D97706"
                  strokeWidth="3"
                />
                <path
                  d="M40 400 V162 A120 120 0 0 1 280 162 V400 Z"
                  fill="none"
                  stroke="#F2C14E"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                <g opacity="0.9">
                  <path
                    d="M160 90 L172 118 L202 118 L178 136 L188 164 L160 146 L132 164 L142 136 L118 118 L148 118 Z"
                    fill="#F2C14E"
                  />
                </g>
                <text
                  x="160"
                  y="230"
                  textAnchor="middle"
                  fill="#FDFBF7"
                  fontFamily="var(--font-amiri)"
                  fontSize="26"
                >
                  Istikhara
                </text>
                <text
                  x="160"
                  y="260"
                  textAnchor="middle"
                  fill="#F2C14E"
                  fontFamily="var(--font-poppins)"
                  fontSize="12"
                  letterSpacing="3"
                >
                  ROOHANI REHNMAI
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
