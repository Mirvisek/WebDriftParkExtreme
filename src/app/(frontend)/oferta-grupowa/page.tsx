import { getSetting } from '@/db/settings'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DynamicContactForm from '@/components/DynamicContactForm'
import { Trophy, ShieldCheck, Clock, Users, ArrowRight, Zap } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function GroupOfferPage() {
  const heroTitle = await getSetting('group_page_hero_title', 'EVENTY FIRMOWE I GRUPOWE')
  const heroDesc = await getSetting('group_page_hero_desc', 'Zaplanuj niezapomniane przeżycia dla firm, grup zorganizowanych i wieczorów kawalerskich na najlepszym torze w Polsce.')

  const contactPhone = await getSetting('contact_phone', '+48 123 456 789')
  const contactEmail = await getSetting('contact_email', 'kontakt@driftparkextreme.pl')
  const contactAddress = await getSetting('contact_address', 'ul. Wyścigowa 99, 00-001 Warszawa')
  const socialFacebook = await getSetting('social_facebook', 'https://facebook.com')
  const socialInstagram = await getSetting('social_instagram', 'https://instagram.com')
  const socialTikTok = await getSetting('social_tiktok', 'https://tiktok.com')

  const packages = [
    { title: 'Pakiet Integracyjny', guests: '10 - 20 osób', time: '2 godziny', features: ['Drift Taxi dla każdego uczestnika', 'Szkolenie teoretyczne i pakiety Co-Drive', 'Catering przekąskowy i napoje', 'Puchar dla najszybszego kierowcy'] },
    { title: 'Pakiet VIP Extreme', guests: '20 - 50 osób', time: 'Cały dzień', features: ['Tor na wyłączność na 4 lub 8 godzin', 'Jazdy za kierownicą wszystkich 8 aut driftowych', 'Full-catering obiadowy + strefa VIP Lounge', 'Profesjonalny fotoreportaż + nagrania GoPro'] }
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/5 via-brand-dark to-brand-black border-b border-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 racing-stripes-subtle opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-black border border-brand-gold/30 px-4 py-2 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest">
            <Users className="h-4 w-4" /> Grupy powyżej 10 osób
          </div>
          <h1 className="font-display font-black text-4xl md:text-7xl uppercase leading-none max-w-5xl mx-auto">
            {heroTitle}
          </h1>
          <p className="text-base md:text-lg text-brand-gray max-w-3xl mx-auto font-medium">
            {heroDesc}
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left 7 Columns: Info, stats, packages */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <h2 className="font-display font-black text-2xl md:text-4xl uppercase text-white">Adrenalina, która jednoczy zespół</h2>
                <p className="text-brand-gray leading-relaxed text-sm md:text-base">
                  Drift Park Extreme to unikalne miejsce na zorganizowanie eventu firmowego, integracji, spotkania biznesowego czy wieczoru kawalerskiego. Gwarantujemy pełne emocji przejazdy, rywalizację sportową w kontrolowanych warunkach pod okiem profesjonalnych trenerów motorsportu.
                </p>
              </div>

              {/* Standard Event Packages */}
              <div className="space-y-6">
                <h3 className="font-display font-black text-xl uppercase text-brand-gold">Dedykowane Pakiety Eventowe</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {packages.map((pkg, idx) => (
                    <div key={idx} className="glass-card p-6 rounded-sm flex flex-col justify-between border-t-2 border-t-brand-gold">
                      <div className="space-y-4">
                        <h4 className="font-display font-black text-lg uppercase text-white">{pkg.title}</h4>
                        <div className="flex gap-4 text-[10px] uppercase font-bold text-brand-gray">
                          <span className="flex items-center gap-1"><Users className="h-3 w-3 text-brand-gold" /> {pkg.guests}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-brand-gold" /> {pkg.time}</span>
                        </div>
                        <ul className="space-y-2 text-xs text-brand-gray">
                          {pkg.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-2">
                              <ShieldCheck className="h-4 w-4 text-brand-gold shrink-0" />
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="border border-brand-gold/10 p-4 bg-brand-dark rounded-sm">
                  <div className="text-2xl font-black font-display text-white">100%</div>
                  <div className="text-[9px] text-brand-gray uppercase tracking-widest mt-1">Rezerwacja Toru</div>
                </div>
                <div className="border border-brand-gold/10 p-4 bg-brand-dark rounded-sm">
                  <div className="text-2xl font-black font-display text-white">Catering</div>
                  <div className="text-[9px] text-brand-gray uppercase tracking-widest mt-1">Strefa VIP i Bufet</div>
                </div>
                <div className="border border-brand-gold/10 p-4 bg-brand-dark rounded-sm">
                  <div className="text-2xl font-black font-display text-white">400+ KM</div>
                  <div className="text-[9px] text-brand-gray uppercase tracking-widest mt-1">Profesjonalne Bolidy</div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Client form */}
            <div className="lg:col-span-5">
              <DynamicContactForm eventType="grupowa" />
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
