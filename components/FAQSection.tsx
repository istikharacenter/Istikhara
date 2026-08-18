"use client";

import { useState } from "react";
import { HERO_WA_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

const faqs = [
  {
    q: "Istikhara kis tarah kiya jata hai aur is ki shar'i haysiyat kya hai?",
    a: "Istikhara Rasoolullah (SAW) ki sunnat hai — do rakat nafl namaz ke baad mukhsoos dua padhi jati hai taake Allah taala kisi ameli faisle mein behtareen rasta dikhayein. Yeh mahaz ek dua hai, ghaib ka ilm nahi, is liye har amal Qur'an-o-Sunnat ke daairay mein rakha jata hai.",
  },
  {
    q: "Kya online Istikhara waqai mo'atbar hai?",
    a: "Ji haan — Istikhara ka asal amal dua aur namaz hai jo kahin se bhi ki ja sakti hai. Online consultation ka maqsad sirf rehnumai aur tareeqa samjhana hai, taake aap ghar baithe sahi tareeqe se apna Istikhara mukammal kar sakein.",
  },
  {
    q: "Istikhara ke natije ke liye kitna waqt darkar hota hai?",
    a: "Aam tor par Istikhara 3 se 7 din tak musalsal karne ki talqeen ki jati hai, lekin har shaks ka tajurba aur waqt mukhtalif ho sakta hai. Hum aap ko is puray arsay mein rehnumai dete hain.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-emerald-deep py-20 sm:py-28 text-ivory">
      <div className="pointer-events-none absolute inset-0 pattern-gold opacity-[0.12]" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-light">
            Sawal &amp; Jawab
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Aapke Zehan Mein Aane Wale Sawalat
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-gold/25 bg-ivory/[0.04] overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                >
                  <span className="font-medium text-sm sm:text-base text-ivory">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border border-gold/40 h-7 w-7 flex items-center justify-center text-gold-light transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-ivory/75 leading-relaxed">
                      {item.a}

                      <div className="mt-5 gold-frame rounded-lg bg-gold/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs sm:text-sm text-gold-light">
                          Have a specific question? Speak directly with us.
                        </span>
                        <a
                          href={HERO_WA_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-deep hover:bg-gold-light transition-colors"
                        >
                          {PHONE_DISPLAY}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
