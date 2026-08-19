import Link from "next/link";
import { HERO_WA_LINK, TEL_LINK, PHONE_DISPLAY } from "@/lib/whatsapp";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@IstikharaCenter-i2n",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.5V8.5L15.8 12Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61593357296645&sk=about_details",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/istikharacenter1212/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2 .25 2.5.42a5 5 0 0 1 1.8 1.2 5 5 0 0 1 1.2 1.8c.17.5.36 1.3.42 2.5.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 2-.42 2.5a5 5 0 0 1-1.2 1.8 5 5 0 0 1-1.8 1.2c-.5.17-1.3.36-2.5.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2-.25-2.5-.42a5 5 0 0 1-1.8-1.2 5 5 0 0 1-1.2-1.8c-.17-.5-.36-1.3-.42-2.5C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-2 .42-2.5a5 5 0 0 1 1.2-1.8 5 5 0 0 1 1.8-1.2c.5-.17 1.3-.36 2.5-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52 0-4.76.07-1 .05-1.5.2-1.86.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.36-.3.87-.34 1.86C3.02 8.4 3 8.77 3 11.92s0 3.52.07 4.76c.05 1 .2 1.5.34 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.36.14.87.3 1.86.34C8.4 20.98 8.77 21 12 21s3.52 0 4.76-.07c1-.05 1.5-.2 1.86-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.36.3-.87.34-1.86.06-1.24.07-1.61.07-4.76s0-3.52-.07-4.76c-.05-1-.2-1.5-.34-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.36-.14-.87-.3-1.86-.34C15.6 4 15.23 4 12 4Zm0 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.8a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Zm4.7-2a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z" />
      </svg>
    ),
  },
];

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

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-gold-light">
              Social Media
            </h4>
            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory/80 ring-1 ring-gold/25 transition-colors hover:bg-gold hover:text-emerald-deep"
                >
                  {s.icon}
                </a>
              ))}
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
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-gold-light transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-ivory/30">|</span>
            <Link href="/privacy" className="hover:text-gold-light transition-colors">
              Privacy Policy
            </Link>
          </div>
          <p>Amil Baba &middot; Online Istikhara &middot; Roohani Rehnmai</p>
        </div>
      </div>
    </footer>
  );
}