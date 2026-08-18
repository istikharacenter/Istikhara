import { HERO_WA_LINK, TEL_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="relative bg-emerald-deep text-ivory pt-16 pb-8">
      <div className="pointer-events-none absolute inset-0 pattern-gold opacity-[0.1]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <span className="font-display text-2xl text-gold-light">
              Istikhara Center
            </span>
            <p className="mt-4 text-sm text-ivory/70 leading-relaxed max-w-xs">
              Amil Baba ki nigrani mein, Shar&rsquo;i usoolon ke tehat
              Online Istikhara aur Roohani Rehnmai. Aapki tafseelaat
              hamesha khufya (confidential) rakhi jati hain.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gold-light">
              Rabta Karein
            </h4>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={TEL_LINK}
                className="block text-ivory/80 hover:text-gold-light transition-colors"
              >
                Call: {PHONE_DISPLAY}
              </a>
              <a
                href={HERO_WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-ivory/80 hover:text-gold-light transition-colors"
              >
                WhatsApp: {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gold-light">
              Razdaari Ka Waada
            </h4>
            <p className="mt-4 text-sm text-ivory/70 leading-relaxed">
              Har consultation mukammal privacy ke saath ki jati hai. Aapki
              maloomat kisi teesre fareeq se share nahi ki jati.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gold/20 pt-6 text-xs text-ivory/50">
          <p>&copy; {new Date().getFullYear()} Istikhara Center. All rights reserved.</p>
          <p>Amil Baba &middot; Online Istikhara &middot; Roohani Rehnmai</p>
        </div>
      </div>
    </footer>
  );
}
