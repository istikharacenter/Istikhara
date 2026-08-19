"use client";

import { useState } from "react";
import { HERO_WA_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

const quickTopics = [
  {
    q: "Istikhara ka sahi tareeqa kya hai?",
    a: "Wudu kar ke do rakat nafl namaz parhein, phir masnoon Istikhara ki dua padhein aur Allah taala se behtareen faisle ki dua karein. Mukammal tareeqa scholar se WhatsApp par bhi seekha ja sakta hai.",
  },
  {
    q: "Istikhara mein khwab dekhna zaroori hai?",
    a: "Nahi, khwab aana zaroori nahi. Dil ka mail-jol, halaat ka aasan hona ya mushkil hona bhi rehnumai ka zariya ban sakta hai.",
  },
  {
    q: "Marriage Istikhara kitni baar karni chahiye?",
    a: "Aam tor par 3 se 7 din, dil ke itminan tak. Har case mukhtalif hota hai, is liye personal rehnumai behtar rehti hai.",
  },
  {
    q: "Kya Istikhara ka natija guarantee hota hai?",
    a: "Istikhara sirf Allah taala se behtareen rasta maangne ka zariya hai — yeh ghaib ki khabar nahi deta, balke dil ko itminan aur sahi simt ki taraf rehnumai deta hai.",
  },
];

export default function AIAssistant() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="ai-assistant" className="relative bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 pattern-emerald opacity-[0.5]" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            AI Istikhara Assistant
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-emerald-deep">
            Pehle Rehnumai Yahan Se Lein
          </h2>
          <p className="mt-4 text-charcoal/70 max-w-xl mx-auto">
            Aam sawalat ka jawab foran yahan mil jayega. Agar maamla
            mukhtalif ya pechida ho, seedha scholar se WhatsApp par baat
            karein.
          </p>
        </div>

        <div className="mt-12 gold-frame rounded-2xl bg-emerald-deep text-ivory p-5 sm:p-8 shadow-gold-lg">
          <div className="flex flex-wrap gap-2.5">
            {quickTopics.map((t, i) => (
              <button
                key={t.q}
                onClick={() => setActive(active === i ? null : i)}
                className={`rounded-full border px-4 py-2 text-xs sm:text-sm transition-colors ${
                  active === i
                    ? "border-gold bg-gold text-emerald-deep font-medium"
                    : "border-gold/30 text-ivory/85 hover:border-gold/60"
                }`}
              >
                {t.q}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-[96px] rounded-xl bg-ivory/[0.06] border border-gold/20 p-5">
            {active === null ? (
              <p className="text-sm text-ivory/60">
                Uper diye gaye sawalat mein se koi ek chunein taake jawab
                yahan nazar aaye.
              </p>
            ) : (
              <p className="text-sm sm:text-base text-ivory/90 leading-relaxed">
                {quickTopics[active].a}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl bg-gold/10 px-5 py-4">
            <span className="text-xs sm:text-sm text-gold-light text-center sm:text-left">
              Aapka maamla is se mukhtalif ya pechida hai?
            </span>
            <a
              href={HERO_WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs sm:text-sm font-semibold text-emerald-deep hover:bg-gold-light transition-colors whitespace-nowrap"
            >
              Connect with Scholar on WhatsApp ({PHONE_DISPLAY})
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
