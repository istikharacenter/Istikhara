export default function PrivacyPolicyPage() {
    return (
      <main className="relative bg-ivory py-20 sm:py-28">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Razdaari Ki Policy
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl text-emerald-deep">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-charcoal/60">
            Last Updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
  
          <div className="mt-10 space-y-8 text-charcoal/80 leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-emerald-deep">1. Tam&rsquo;aruf</h2>
              <p className="mt-2">
                Istikhara Center aapki privacy ki ahmiyat samajhta hai. Ye
                Privacy Policy batati hai ke hum kaunsi maloomat jama karte hain,
                unhein kaise istemal karte hain, aur unko kaise mehfooz rakhte
                hain jab aap hamari website ya WhatsApp/call khidmaat istemal
                karte hain.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">2. Kaunsi Maloomat Jama Hoti Hai</h2>
              <p className="mt-2">Hum aam tor par ye maloomat jama karte hain:</p>
              <ul className="mt-2 list-disc pl-6 space-y-1">
                <li>Naam aur rabta ka number (jab aap WhatsApp ya call karte hain)</li>
                <li>Aapka masla ya sawal, jo aap consultation ke doran hamare saath share karte hain</li>
                <li>Website istemal karte waqt aam technical maloomat (jaise browser type), agar analytics tools active hon</li>
              </ul>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">3. Maloomat Ka Istemal</h2>
              <p className="mt-2">Aapki maloomat sirf in maqasid ke liye istemal hoti hai:</p>
              <ul className="mt-2 list-disc pl-6 space-y-1">
                <li>Aapko Istikhara/roohani rehnumai faraham karne ke liye</li>
                <li>Aapse rabta rakhne aur consultation follow-up ke liye</li>
                <li>Khidmaat behtar banane ke liye</li>
              </ul>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">4. Razdaari Ka Waada</h2>
              <p className="mt-2">
                Har consultation aur us mein share ki gayi shakhsi maloomat
                mukammal khufya (confidential) rakhi jati hai. Aapki maloomat
                kisi teesre fareeq ko bagair ijazat farokht ya share nahi ki
                jati, siwaye is ke ke qanoon is ka taqaza kare.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">5. Maloomat Ki Hifazat</h2>
              <p className="mt-2">
                Hum mumkina hadd tak aapki maloomat ko mehfooz rakhne ki koshish
                karte hain. Taham, koi bhi online tareeqa 100% mehfooz nahi hota
                — is liye hum mukammal hifazat ki zamanat nahi de sakte.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">6. WhatsApp Aur Third-Party Links</h2>
              <p className="mt-2">
                Jab aap WhatsApp ke zariye rabta karte hain, wo conversation
                WhatsApp ki apni privacy policy ke tehat hoti hai. Hamari
                website par diye gaye social media links (YouTube, Facebook,
                Instagram) un platforms ki apni privacy policies rakhte hain,
                jin par hamara ikhtiyar nahi.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">7. Aapke Huqooq</h2>
              <p className="mt-2">
                Aap kisi bhi waqt hum se apni maloomat delete karwane ya
                consultation history ke baray mein poochne ka haq rakhte hain.
                Is ke liye humein WhatsApp ya call par rabta karein.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">8. Policy Mein Tabdeeli</h2>
              <p className="mt-2">
                Ye Privacy Policy waqtan fawqtan update ki ja sakti hai. Koi bhi
                tabdeeli is page par update ki tareekh ke saath dikhai jayegi.
              </p>
            </section>
  
            <section>
              <h2 className="font-display text-xl text-emerald-deep">9. Rabta</h2>
              <p className="mt-2">
                Is Privacy Policy ke mutalliq kisi bhi sawal ke liye footer mein
                diye gaye number par WhatsApp ya call karein.
              </p>
            </section>
          </div>
        </div>
      </main>
    );
  }