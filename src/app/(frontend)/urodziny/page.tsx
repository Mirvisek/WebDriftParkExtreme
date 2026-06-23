import { getSetting } from '@/db/settings'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DynamicContactForm from '@/components/DynamicContactForm'
import { Trophy, Gift, ShieldCheck, Clock, Award, Users } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function BirthdaysPage() {
  const heroTitle = await getSetting('birthday_page_hero_title', 'URODZINY EXTREME')
  const heroDesc = await getSetting('birthday_page_hero_desc', 'Spędź swoje urodziny za kółkiem sportowej maszyny i podaruj sobie oraz znajomym potężną dawkę kontrolowanego poślizgu.')

  const contactPhone = await getSetting('contact_phone', '+48 123 456 789')
  const contactEmail = await getSetting('contact_email', 'kontakt@driftparkextreme.pl')
  const contactAddress = await getSetting('contact_address', 'ul. Wyścigowa 99, 00-001 Warszawa')
  const socialFacebook = await getSetting('social_facebook', 'https://facebook.com')
  const socialInstagram = await getSetting('social_instagram', 'https://instagram.com')
  const socialTikTok = await getSetting('social_tiktok', 'https://tiktok.com')

  const benefits = [
    { title: 'Dla każdego solenizanta', desc: 'Indywidualne szkolenie i dodatkowy przejazd jako kierowca lub na fotelu pasażera w Drift Taxi.', icon: Gift },
    { title: 'Rywalizacja z czasem', desc: 'Organizujemy zawody driftowe z pomiarem kąta poślizgu i płynności jazdy – puchar dla zwycięzcy!', icon: Award },
    { title: 'Strefa imprezowa', desc: 'Dostęp do strefy lounge dla gości, możliwość wniesienia własnego tortu lub zamówienia pełnego cateringu.', icon: Users }
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/5 via-brand-dark to-brand-black border-b border-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 racing-stripes-subtle opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-black border border-brand-gold/30 px-4 py-2 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest animate-pulse">
            <Gift className="h-4 w-4" /> Imprezy Urodzinowe
          </div>
          <h1 className="font-display font-black text-4xl md:text-7xl uppercase leading-none max-w-5xl mx-auto">
            {heroTitle}
          </h1>
          <p className="text-base md:text-lg text-brand-gray max-w-3xl mx-auto font-medium">
            {heroDesc}
          </p>
        </div>
      </section>

      {/* Main Content & Form */}
      <section className="py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left 7 columns: details, options */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <h2 className="font-display font-black text-2xl md:text-4xl uppercase text-white">Najbardziej ekscytujące urodziny w Twoim życiu</h2>
                <p className="text-brand-gray leading-relaxed text-sm md:text-base">
                  Zastanawiasz się, jak spędzić najbliższe urodziny? Zapomnij o nudnych obiadach czy wyjściu do kina. Zaproś znajomych na profesjonalny tor driftowy! Przeszkolimy Was, damy Wam poszaleć na torze i zorganizujemy niezapomniane przejazdy Drift Taxi z licencjonowanymi kierowcami.
                </p>
              </div>

              {/* Benefits list */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {benefits.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div key={idx} className="border border-brand-gold/10 p-5 bg-brand-dark rounded-sm space-y-3">
                      <div className="bg-brand-gold/10 border border-brand-gold/30 p-2.5 rounded-sm text-brand-gold w-fit">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-black text-sm uppercase text-white">{item.title}</h3>
                      <p className="text-xs text-brand-gray leading-relaxed">{item.desc}</p>
                    </div>
                  )
                })}
              </div>

              {/* Safety banner */}
              <div className="glass-card p-6 border-l-4 border-l-brand-gold rounded-sm bg-brand-dark space-y-3">
                <h4 className="font-display font-black uppercase text-base text-brand-gold flex items-center gap-2">
                  <Trophy className="h-5 w-5" /> Pełne Bezpieczeństwo i Dobra Zabawa
                </h4>
                <p className="text-xs text-brand-gray leading-relaxed">
                  Każdy uczestnik imprezy przechodzi wstępny instruktarz bezpieczeństwa i zasad poruszania się na torze. Samochody są wyposażone w pełne klatki rajdowe, fotele kubełkowe oraz pasy szelkowe. Jazda odbywa się pojedynczo lub pod okiem instruktora zasiadającego na fotelu pasażera, co wyklucza ryzyko kolizji.
                </p>
              </div>
            </div>

            {/* Right 5 columns: dynamic form */}
            <div className="lg:col-span-5">
              <DynamicContactForm eventType="urodziny" />
            </div>

          </div>
        </div>
      </section>

      <Footer 
        phone={contactPhone} 
        email={contactEmail} 
        address={contactAddress}
        facebook={socialFacebook}
        instagram={socialInstagram}
        tiktok={socialTikTok}
      />
    </>
  )
}
