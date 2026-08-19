"use client";

import { useRef } from "react";
import { HERO_WA_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

/**
 * TODO before launch: replace these sample reviews with real, consented
 * client testimonials. Do not publish the "Verified Consultation" badge
 * against reviews that haven't actually been verified.
 */
const reviews = [
  {
    name: "Client — Lahore",
    rating: 5,
    text: "Rishty ke maslay mein bohat pareshan thi, Istikhara ke baad sukoon mila aur sahi faisla lene mein madad hui.",
  },
  {
    name: "Client — Karachi",
    rating: 5,
    text: "Business decision ke liye rehnumai chahiye thi, tareeqa bohat sabar aur izzat se samjhaya gaya.",
  },
  {
    name: "Client — Islamabad",
    rating: 5,
    text: "Ghar ke halaat theek nahi thay, Masnoon duaon aur rehnumai se kaafi farq mehsoos hua.",
  },
  {
    name: "Client — Faisalabad",
    rating: 5,
    text: "Poora amal Shar'i tareeqe se samjhaya gaya, kisi jaldbaazi ke bagair.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.8L10 14.9l-5.2 2.62.99-5.8-4.21-4.1 5.82-.85L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scrollerRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="relative bg-ivory py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              Client Tajurbaat
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-emerald-deep">
              Un Logon Ki Baatein Jinhein Rehnumai Mili
            </h2>
          </div>
          <div className="hidden sm:flex gap-3">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Previous reviews"
              className="h-10 w-10 rounded-full border border-gold/40 text-emerald-deep hover:bg-gold/10 transition-colors"
            >
              ‹
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Next reviews"
              className="h-10 w-10 rounded-full border border-gold/40 text-emerald-deep hover:bg-gold/10 transition-colors"
            >
              ›
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-px-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {reviews.map((r) => (
            <div
              key={r.name}
              className="gold-frame snap-start shrink-0 w-[280px] sm:w-[320px] rounded-2xl bg-white p-6 shadow-gold"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-emerald">
                  Verified Consultation
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                <span className="font-display text-gold text-2xl leading-none align-top mr-1">
                  &ldquo;
                </span>
                {r.text}
              </p>
              <p className="mt-4 text-sm font-medium text-emerald-deep">
                {r.name}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={HERO_WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald px-7 py-3.5 text-sm sm:text-base font-medium text-ivory shadow-gold transition-transform hover:scale-[1.03] hover:bg-emerald-light"
          >
            Book Your Confidential Session Now — Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
