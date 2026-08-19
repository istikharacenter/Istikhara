export default function TermsPage() {
    return (
      <main className="relative bg-ivory py-20 sm:py-28">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Qawaneen &amp; Shara&rsquo;it
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl text-emerald-deep">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-charcoal/60">
            Last Updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
  
          <div className="mt-10 space-y-8 text-charcoal/80 leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-emerald-deep">1. Tam&rsquo;aruf</h2>
              <p className="mt-2">
                Is website (Istikhara Center) ko istemal karke ya humari khidmaat
                (Istikhara Guidance, Shadi Istikhara, Talaq/Divorce Guidance, Ruqyah
                &amp; Hifazat) hasil karke, aap in Terms &amp; Conditions se ittefaq
                karte hain. Agar aap in shara&rsquo;it se muttafiq nahi hain, to
                braah-e-meherbani hamari khidmaat istemal na karein.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">2. Khidmaat Ki Nauiyat</h2>
              <p className="mt-2">
                Hamari khidmaat Shar&rsquo;i usoolon par mabni roohani rehnumai aur
                mashware par mushtamil hain. Ye khidmaat kisi bhi tarah ki legal,
                medical, ya psychological professional advice ka mutabadil nahi
                hain. Har faisla, ba-khususs shadi, talaq ya doosre aham
                mu&rsquo;amlaat mein, aap apni sooch-samajh aur zimmedari par
                karte hain.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">3. Natayej Ki Zamanat Nahi</h2>
              <p className="mt-2">
                Istikhara aur roohani mashware ka maqsad Shar&rsquo;i tareeqe se
                rehnumai faraham karna hai. Kisi khaas natije, waqt, ya kaamyabi ki
                zamanat nahi di jati. Poster ya promotional material mein di gayi
                koi bhi timeline (jaise &ldquo;1 din mein hal&rdquo;) sirf marketing
                ke tor par hai aur har case ki nauiyat mukhtalif hoti hai.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">4. Consultation Aur Payment</h2>
              <p className="mt-2">
                WhatsApp ya call ke zariye rabta karne se pehle koi bhi payment
                lazmi nahi. Agar koi paid consultation ya khidmaat di jati hai to
                uski tafseelaat rabta ke waqt clear ki jayengi. Fees wapas
                (refund) sirf hamari sarahi policy ke mutabiq honge, jo har case
                mein alag ho sakti hai.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">5. Users Ki Zimmedari</h2>
              <p className="mt-2">
                Aap zimmedar hain ke jo bhi maloomat aap humein dete hain wo sahi
                aur mukammal ho. Ghalat maloomat ki wajah se agar rehnumai
                mutasir hoti hai to iski zimmedari user par hogi.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">6. Website Ka Istemal</h2>
              <p className="mt-2">
                Is website ka content (text, images, design) Istikhara Center ki
                milkiyat hai. Bagair ijazat is content ko copy, reproduce ya
                commercial maqasid ke liye istemal karna mana hai.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">7. Shara&rsquo;it Mein Tabdeeli</h2>
              <p className="mt-2">
                Hum in Terms &amp; Conditions ko kisi bhi waqt update karne ka
                haq mehfooz rakhte hain. Tabdeeli ke baad website ka istemal
                jaari rakhna naye shara&rsquo;it se ittefaq tasawwur hoga.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">8. Rabta</h2>
              <p className="mt-2">
                In shara&rsquo;it ke mutalliq kisi bhi sawal ke liye humein
                WhatsApp ya call ke zariye rabta karein — footer mein diye gaye
                number par.
              </p>
            </section>
          </div>
        </div>
      </main>
    );
  }