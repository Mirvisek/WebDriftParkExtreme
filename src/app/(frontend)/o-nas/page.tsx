import { getSetting } from '@/db/settings'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowRight, Trophy, ShieldCheck, Users, Zap } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AboutUsPage() {
  // Fetch settings or use defaults
  const heroTitle = await getSetting('about_page_hero_title', 'POZNAJ DRIFT PARK EXTREME')
  const heroDesc = await getSetting('about_page_hero_desc', 'Nasza historia, pasja do motorsportu i strefa, w której rządzisz Ty i setki koni mechanicznych.')
  
  const missionTitle = await getSetting('about_page_mission_title', 'Nasza Misja')
  const missionContent = await getSetting('about_page_mission_content', 'Stworzyliśmy Drift Park Extreme z prostej przyczyny: bezgranicznej miłości do jazdy bokiem. Naszym celem jest dostarczenie bezpiecznych i profesjonalnych warunków do nauki poślizgu kontrolowanego, zarówno dla początkujących pasjonatów, jak i doświadczonych kierowców pragnących szlifować swoje umiejętności.')

  const historyTitle = await getSetting('about_page_history_title', 'Jak to się zaczęło?')
  const historyContent = await getSetting('about_page_history_content', 'Zaczynaliśmy w 2018 roku jako projekt grupy pasjonatów z jednym autem treningowym. Dziś jesteśmy liderem w organizacji eventów motoryzacyjnych, dysponujemy flotą specjalnie przygotowanych maszyn o mocy 400+ KM oraz zgranym zespołem instruktorów z licencjami rajdowymi i wyścigowymi.')

  const contactPhone = await getSetting('contact_phone', '+48 123 456 789')
  const contactEmail = await getSetting('contact_email', 'kontakt@driftparkextreme.pl')
  const contactAddress = await getSetting('contact_address', 'ul. Wyścigowa 99, 00-001 Warszawa')
  const socialFacebook = await getSetting('social_facebook', 'https://facebook.com')
  const socialInstagram = await getSetting('social_instagram', 'https://instagram.com')
  const socialTikTok = await getSetting('social_tiktok', 'https://tiktok.com')

  // Sample fleet list
  const fleet = [
    { name: 'BMW E46 V8 Drift', power: '420 KM', desc: 'Klasyczna konstrukcja z potężnym silnikiem V8. Idealny balans i przewidywalne prowadzenie.' },
    { name: 'Nissan 350Z Supercharged', power: '450 KM', desc: 'Japońska legenda driftingu z kompresorem. Agresywna charakterystyka i niesamowity dźwięk.' },
    { name: 'Toyota GT86 Turbo', power: '380 KM', desc: 'Lekka, nowoczesna i niezwykle zwinna maszyna do precyzyjnej jazdy w poślizgu.' }
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/5 via-brand-dark to-brand-black border-b border-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 racing-stripes-subtle opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-black border border-brand-gold/30 px-4 py-2 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest">
            <Trophy className="h-4 w-4" /> Drift Park Extreme
          </div>
          <h1 className="font-display font-black text-4xl md:text-7xl uppercase leading-none max-w-4xl mx-auto">
            {heroTitle}
          </h1>
          <p className="text-base md:text-lg text-brand-gray max-w-2xl mx-auto font-medium">
            {heroDesc}
          </p>
        </div>
      </section>

      {/* Content Blocks */}
      <section className="py-20 bg-brand-black relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Block 1: Nasza Misja */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-xs">
                <Zap className="h-4 w-4" /> Pasja i Adrenalina
              </div>
              <h2 className="font-display font-black text-2xl md:text-4xl uppercase tracking-tight text-white">
                {missionTitle}
              </h2>
              <div className="h-1 bg-brand-gold w-16"></div>
              <p className="text-brand-gray leading-relaxed text-sm md:text-base">
                {missionContent}
              </p>
            </div>
            <div className="relative glass-card p-6 border-l-4 border-l-brand-gold rounded-sm bg-brand-dark">
              <div className="absolute top-0 right-0 racing-stripes w-12 h-1.5"></div>
              <h3 className="font-display font-black uppercase text-base text-brand-gold mb-3">Dlaczego My?</h3>
              <ul className="space-y-3 text-xs md:text-sm font-semibold">
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-brand-gold shrink-0" />
                  Najnowocześniejsza nawierzchnia do driftingu
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-brand-gold shrink-0" />
                  Instruktorzy z wieloletnim doświadczeniem w sporcie
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-brand-gold shrink-0" />
                  Flota profesjonalnie przygotowanych bolidów
                </li>
              </ul>
            </div>
          </div>

          {/* Block 2: Jak to się zaczęło */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
            <div className="md:order-2 space-y-6">
              <div className="flex items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-xs">
                <Users className="h-4 w-4" /> Nasza Droga
              </div>
              <h2 className="font-display font-black text-2xl md:text-4xl uppercase tracking-tight text-white">
                {historyTitle}
              </h2>
              <div className="h-1 bg-brand-gold w-16"></div>
              <p className="text-brand-gray leading-relaxed text-sm md:text-base">
                {historyContent}
              </p>
            </div>
            <div className="md:order-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-brand-gold/10 p-5 bg-brand-dark rounded-sm">
                <div className="text-3xl font-black font-display text-brand-gold">2018</div>
                <div className="text-xs text-brand-gray uppercase tracking-wider mt-1">Rok Założenia</div>
              </div>
              <div className="border border-brand-gold/10 p-5 bg-brand-dark rounded-sm">
                <div className="text-3xl font-black font-display text-brand-gold">10 000+</div>
                <div className="text-xs text-brand-gray uppercase tracking-wider mt-1">Przeszkolonych Kierowców</div>
              </div>
              <div className="border border-brand-gold/10 p-5 bg-brand-dark rounded-sm">
                <div className="text-3xl font-black font-display text-brand-gold">8 Bolidów</div>
                <div className="text-xs text-brand-gray uppercase tracking-wider mt-1">Flota Toru</div>
              </div>
              <div className="border border-brand-gold/10 p-5 bg-brand-dark rounded-sm">
                <div className="text-3xl font-black font-display text-brand-gold">100%</div>
                <div className="text-xs text-brand-gray uppercase tracking-wider mt-1">Adrenaliny</div>
              </div>
            </div>
          </div>

          {/* Fleet Image/Block section */}
          <div className="space-y-8 pt-8">
            <div className="text-center space-y-2">
              <h2 className="font-display font-black text-2xl md:text-3xl uppercase text-white">Nasza Flota Treningowa</h2>
              <p className="text-xs md:text-sm text-brand-gray max-w-xl mx-auto">
                Wszystkie nasze samochody są wyposażone w pełne klatki bezpieczeństwa, hydrauliczny hamulec ręczny oraz kubełkowe fotele z pasami szelkowymi.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fleet.map((car, idx) => (
                <div key={idx} className="glass-card p-6 rounded-sm space-y-4 border-t-2 border-t-brand-gold">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-display font-black text-lg uppercase text-white">{car.name}</h3>
                    <span className="bg-brand-gold/10 border border-brand-gold/30 px-2 py-0.5 rounded-sm text-[10px] font-bold text-brand-gold uppercase">{car.power}</span>
                  </div>
                  <p className="text-xs text-brand-gray leading-relaxed">{car.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Block */}
          <div className="glass-card p-8 rounded-sm text-center space-y-6 border-t-2 border-t-brand-gold bg-brand-dark max-w-3xl mx-auto">
            <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">CHCESZ POCZUĆ MOC NA WŁASNEJ SKÓRZE?</h3>
            <p className="text-xs md:text-sm text-brand-gray max-w-xl mx-auto">
              Wybierz jeden z naszych pakietów driftowych i zarezerwuj swój termin jazdy. Zamów voucher dla siebie lub jako niesamowity prezent!
            </p>
            <div className="pt-2">
              <Link 
                href="/kup-voucher" 
                className="bg-brand-red hover:bg-brand-red/90 text-white font-display font-black uppercase px-6 py-3 rounded-sm transform -skew-x-12 hover:scale-105 transition-all shadow-glow-red inline-flex items-center gap-2 text-xs tracking-wider"
              >
                Kup Voucher Online <ArrowRight className="h-4 w-4" />
              </Link>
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
