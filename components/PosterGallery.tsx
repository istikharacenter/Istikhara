import { posterWaLink, PHONE_DISPLAY } from "@/lib/whatsapp";

type Poster = {
  title: string;
  desc: string;
  image?: string; // TODO: add real poster image URL here when available
  icon: "star" | "ring" | "scale" | "shield";
};

const posters: Poster[] = [
  {
    title: "Istikhara Guidance",
    desc: "Kisi bhi zindagi ke aham faislay mein Shar'i tareeqe se Istikhara aur uska sahi tareeqa samjhna.",
    icon: "star",
  },
  {
    title: "Shadi Istikhara",
    desc: "Rishty ki qabooliyat, nikah ke sahi waqt aur family razamandi jaise maamlon mein rehnumai.",
    icon: "ring",
  },
  {
    title: "Talaq / Divorce Guidance",
    desc: "Mushkil rishty ke faislon mein sabar, soch-samajh aur Shar'i usoolon ke mutabiq sahi rasta chunne mein madad.",
    icon: "scale",
  },
  {
    title: "Ruqyah & Hifazat (Kaala Jaadu)",
    desc: "Waham, bechaini ya kaale jaadu ke shak jaisi kaifiyat mein Qur'an-o-Sunnat se sabit Ruqyah Shariah aur duaon ki rehnumai — sabar aur tawakkul ke saath.",
    icon: "shield",
  },
];

function Icon({ name }: { name: Poster["icon"] }) {
  const common = "h-8 w-8";
  switch (name) {
    case "star":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 3 L14.2 9.2 L21 9.9 L15.8 14.2 L17.4 21 L12 17.3 L6.6 21 L8.2 14.2 L3 9.9 L9.8 9.2 Z" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="9" cy="15" r="4" />
          <circle cx="16" cy="15" r="4" />
          <path d="M12 5 L14 9 H10 Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "scale":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 3v18M7 21h10" />
          <path d="M4 7h6M14 7h6" />
          <path d="M4 7 1.5 12a2.5 2.5 0 0 0 5 0L4 7ZM20 7l-2.5 5a2.5 2.5 0 0 0 5 0L20 7Z" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 3 4 6v6c0 4.5 3.2 7.6 8 9 4.8-1.4 8-4.5 8-9V6l-8-3Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

export default function PosterGallery() {
  return (
    <section id="posters" className="relative bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 pattern-emerald opacity-[0.5]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Hamari Khidmaat</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-emerald-deep">
            Roohani Rehnmai, Har Maslay Ke Liye
          </h2>
          <p className="mt-4 text-charcoal/70">
            Amil Baba ki nigrani mein Shar&rsquo;i Istikhara khidmaat — apni
            zaroorat chunein aur seedha rabta karein.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map((p) => (
            <div
              key={p.title}
              className="gold-frame group relative flex flex-col rounded-2xl bg-white shadow-gold overflow-hidden transition-transform hover:-translate-y-1"
            >
              <div className="relative flex h-44 items-center justify-center bg-emerald-deep pattern-gold">
                <div className="absolute inset-0 bg-emerald-glow" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold-light ring-1 ring-gold/40">
                  <Icon name={p.icon} />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl text-emerald-deep">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed flex-1">
                  {p.desc}
                </p>

                <a
                  href={posterWaLink(p.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-emerald"
                >
                  Inquire via WhatsApp
                </a>
              </div>

              <div className="border-t border-gold/25 bg-emerald-deep/[0.04] px-6 py-3 text-center text-xs font-medium text-emerald-deep">
                Direct Consultation: {PHONE_DISPLAY}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
