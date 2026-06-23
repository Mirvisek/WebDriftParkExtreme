import { db } from '@/db'
import { news as newsTable } from '@/db/schema'
import { getSetting } from '@/db/settings'
import { desc, eq } from 'drizzle-orm'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroBackground from '@/components/HeroBackground'
import Link from 'next/link'
import { ArrowRight, Trophy, Zap, Clock, Calendar, ShieldCheck, Mail, MapPin, Phone, Users, ChevronDown } from 'lucide-react'

export const dynamic = 'force-dynamic'

async function getGoogleRating() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID || 'ChIJyX1vQz7HxkYR8q9jC9b7-6s' // default mock
  
  if (!apiKey) {
    return { rating: 4.9, reviewsCount: 238 }
  }
  
  try {
    const res = await fetch(`https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total&key=${apiKey}`, {
      next: { revalidate: 86400 } // cache for 24 hours
    })
    const data = await res.json()
    if (data.result) {
      return {
        rating: data.result.rating || 4.9,
        reviewsCount: data.result.user_ratings_total || 238
      }
    }
  } catch (err) {
    console.error('Error fetching Google Places rating:', err)
  }
  return { rating: 4.9, reviewsCount: 238 }
}

export default async function HomePage() {
  // Default values
  const defaultAboutTitle = 'Poczuj adrenalinę w kontrolowanym poślizgu!'
  const defaultAboutDescription = 'Drift Park Extreme to unikalne miejsce na mapie dla każdego fana motoryzacji i sportów ekstremalnych. Nasz tor został zaprojektowany tak, aby zaoferować maksymalną dawkę emocji przy zachowaniu pełnego bezpieczeństwa. Niezależnie od tego, czy stawiasz pierwsze kroki w drifcie, czy chcesz podszkolić swoje umiejętności pod okiem doświadczonych instruktorów – jesteś we właściwym miejscu.'
  
  const defaultHours = [
    { dayRange: 'Poniedziałek - Czwartek', hours: '14:00 - 21:00' },
    { dayRange: 'Piątek', hours: '14:00 - 23:00' },
    { dayRange: 'Sobota', hours: '11:00 - 23:00' },
    { dayRange: 'Niedziela', hours: '11:00 - 21:00' },
  ]
  
  const defaultPackages = [
    { name: 'Drift Taxi', price: 150, duration: '3 okrążenia', description: 'Przejazd na fotelu pasażera z licencjonowanym kierowcą driftowym. Niesamowite emocje bez stresu o opanowanie auta.' },
    { name: 'Co-Drive', price: 250, duration: '5 okrążeń', description: 'Poczuj pełną kontrolę. 5 okrążeń na torze, w tym instruktarz z techniki inicjacji poślizgu kontrolowanego.' },
    { name: 'Szkolenie Indywidualne', price: 500, duration: '1 godzina', description: 'Indywidualny trening 1-na-1 z instruktorem. Teoria, technika driftu, doskonalenie toru jazdy w wybranym aucie.' },
    { name: 'Pakiet Extreme', price: 800, duration: 'Cały dzień (dostęp do strefy)', description: 'Najbardziej ekstremalne przeżycie. Przejazdy różnymi samochodami, pełne szkolenie oraz wstęp do strefy VIP.' }
  ]

  let aboutTitle = defaultAboutTitle
  let aboutDescription = defaultAboutDescription
  let openingHours = defaultHours
  let pricingList = defaultPackages
  let activeNews: any[] = []

  const defaultGalleryImages = [
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1605558202133-36ff326e3c09?auto=format&fit=crop&w=800&q=80'
  ]
  let galleryImages = defaultGalleryImages
  let googleRating = { rating: 4.9, reviewsCount: 238 }

  let heroBadge = 'Sezon 2026 w Pełni'
  let heroHeadline = 'OPANUJCIE KONTROLOWANY POŚLIZG'
  let heroSubheadline = 'Profesjonalny tor driftowy, sportowe auta o mocy 400+ KM i szkolenia z najlepszymi kierowcami w Polsce. Kup voucher online w 60 sekund i zarezerwuj swój przejazd!'
  
  let contactPhone = '+48 123 456 789'
  let contactEmail = 'kontakt@driftparkextreme.pl'
  let contactAddress = 'ul. Wyścigowa 99, 00-001 Warszawa'
  
  let socialFacebook = 'https://facebook.com'
  let socialInstagram = 'https://instagram.com'
  let socialTikTok = 'https://tiktok.com'
  
  let heroBgMode = 'gradient'
  let heroBgImages = '/images/hero1.jpg, /images/hero2.jpg'
  let heroBgVideo = '/videos/hero-bg.mp4'
  let voucherExpiryMonths = '12'

  try {
    // 1. Fetch text settings
    aboutTitle = await getSetting('about_title', defaultAboutTitle)
    aboutDescription = await getSetting('about_description', defaultAboutDescription)

    // 2. Fetch JSON settings
    const hoursJson = await getSetting('opening_hours_json', JSON.stringify(defaultHours))
    openingHours = JSON.parse(hoursJson)

    const packagesJson = await getSetting('pricing_packages_json', JSON.stringify(defaultPackages))
    pricingList = JSON.parse(packagesJson)

    // 3. Fetch active news
    activeNews = await db.select()
      .from(newsTable)
      .where(eq(newsTable.isActive, true))
      .orderBy(desc(newsTable.publishDate))
      .limit(3)

    // 4. Fetch the new personalization settings
    heroBadge = await getSetting('hero_badge', 'Sezon 2026 w Pełni')
    heroHeadline = await getSetting('hero_headline', 'OPANUJCIE KONTROLOWANY POŚLIZG')
    heroSubheadline = await getSetting('hero_subheadline', 'Profesjonalny tor driftowy, sportowe auta o mocy 400+ KM i szkolenia z najlepszymi kierowcami w Polsce. Kup voucher online w 60 sekund i zarezerwuj swój przejazd!')
    
    contactPhone = await getSetting('contact_phone', '+48 123 456 789')
    contactEmail = await getSetting('contact_email', 'kontakt@driftparkextreme.pl')
    contactAddress = await getSetting('contact_address', 'ul. Wyścigowa 99, 00-001 Warszawa')
    
    socialFacebook = await getSetting('social_facebook', 'https://facebook.com')
    socialInstagram = await getSetting('social_instagram', 'https://instagram.com')
    socialTikTok = await getSetting('social_tiktok', 'https://tiktok.com')
    
    heroBgMode = await getSetting('hero_bg_mode', 'gradient')
    heroBgImages = await getSetting('hero_bg_images', '/images/hero1.jpg, /images/hero2.jpg')
    heroBgVideo = await getSetting('hero_bg_video', '/videos/hero-bg.mp4')
    voucherExpiryMonths = await getSetting('voucher_expiry_months', '12')
    
    // Fetch Google Place Rating
    googleRating = await getGoogleRating()

    // Fetch Gallery settings
    const galleryJson = await getSetting('gallery_images_json', JSON.stringify(defaultGalleryImages))
    galleryImages = JSON.parse(galleryJson)
  } catch (err) {
    console.error('Błąd podczas pobierania danych przez Drizzle:', err)
  }

  const highlightWord = 'KONTROLOWANY'
  const headlineParts = heroHeadline.split(new RegExp(`(${highlightWord})`, 'gi'))

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-brand-black py-24 overflow-hidden border-b border-brand-gold/5">
        <HeroBackground bgMode={heroBgMode} bgImagesStr={heroBgImages} bgVideoUrl={heroBgVideo} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="inline-flex items-center gap-2 bg-brand-black border border-brand-gold/30 px-4 py-2 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest animate-pulse">
              <Zap className="h-4 w-4" /> {heroBadge}
            </div>
            <div className="inline-flex items-center gap-1.5 bg-brand-black/80 border border-brand-gold/15 px-4 py-2 rounded-full text-white text-xs font-semibold tracking-wider">
              <span className="text-brand-gold">★</span> {googleRating.rating} / 5 ({googleRating.reviewsCount} opinii Google)
            </div>
          </div>
          <h1 className="font-display font-black text-5xl md:text-8xl tracking-tight uppercase leading-none max-w-5xl mx-auto">
            {headlineParts.map((part, index) => 
              part.toUpperCase() === highlightWord 
                ? <span key={index} className="text-brand-gold drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]">{part}</span> 
                : part
            )}
          </h1>
          <p className="text-lg md:text-xl text-brand-gray max-w-3xl mx-auto font-medium">
            {heroSubheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link 
              href="/kup-voucher" 
              className="w-full sm:w-auto bg-brand-red hover:bg-brand-red/90 text-white font-display font-black uppercase px-8 py-4 rounded-sm transform -skew-x-12 hover:scale-105 active:scale-95 transition-all shadow-glow-red tracking-wider flex items-center justify-center gap-2"
            >
              Kup Voucher Online <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="/#pricing" 
              className="w-full sm:w-auto border border-white/20 hover:border-brand-gold bg-transparent text-white font-semibold px-8 py-4 rounded-sm transform -skew-x-12 hover:bg-white/5 transition-all tracking-wide flex items-center justify-center"
            >
              Zobacz Cennik
            </Link>
          </div>
        </div>
      </section>

      {/* About Us (O nas) */}
      <section id="about-us" className="py-24 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-sm">
                <Trophy className="h-5 w-5" /> O nas
              </div>
              <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter">
                {aboutTitle}
              </h2>
              <div className="h-1 bg-brand-gold w-24"></div>
              <p className="text-brand-gray leading-relaxed text-lg">
                {aboutDescription}
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="border-l-4 border-brand-gold pl-4 space-y-1">
                  <div className="text-2xl font-black font-display text-white">400+ KM</div>
                  <div className="text-sm text-brand-gray uppercase tracking-wider">Mocy pod maską</div>
                </div>
                <div className="border-l-4 border-brand-gold pl-4 space-y-1">
                  <div className="text-2xl font-black font-display text-white">100%</div>
                  <div className="text-sm text-brand-gray uppercase tracking-wider">Bezpieczeństwa</div>
                </div>
              </div>
            </div>

            {/* Right: Graphic/Vibe Box */}
            <div className="relative border-2 border-brand-gold/20 p-8 bg-brand-dark transform rotate-1 hover:rotate-0 transition-transform">
              <div className="absolute top-0 right-0 racing-stripes w-16 h-2"></div>
              <h3 className="font-display font-black uppercase text-xl text-brand-gold mb-4">Gwarancja Satysfakcji</h3>
              <p className="text-sm text-brand-gray leading-relaxed mb-6">
                Nasza flota to specjalnie przygotowane bolidy z klatkami bezpieczeństwa, hydraulicznymi hamulcami ręcznymi i kubełkowymi fotelami. Poczujesz się jak na prawdziwych zawodach Drift Masters!
              </p>
              <ul className="space-y-3 text-sm font-semibold">
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-brand-gold" /> Doświadczeni instruktorzy motorsportu
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-brand-gold" /> Opcja nagrywania przejazdu z kamer GoPro
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-brand-gold" /> Automatyczny system voucherów ważnych {voucherExpiryMonths} miesięcy
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Hours */}
      <section id="pricing" className="py-24 bg-brand-dark border-t border-brand-gold/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="flex justify-center items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-sm">
              <Clock className="h-5 w-5" /> Cennik i Terminy
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter">
              Pakiety i Godziny Otwarcia
            </h2>
            <div className="h-1 bg-brand-gold w-24 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Opening Hours Column (Left 1/3) */}
            <div className="glass-card p-8 rounded-sm space-y-6 h-fit border-l-4 border-l-brand-gold">
              <h3 className="font-display font-black uppercase text-xl tracking-tight text-brand-gold">
                Kiedy Jeździmy?
              </h3>
              <div className="space-y-4">
                {openingHours.map((item, idx) => (
                  <div key={idx} className="border-b border-brand-gray-dark/50 pb-3 last:border-0 last:pb-0">
                    <div className="text-xs uppercase tracking-widest text-brand-gray mb-1">
                      {item.dayRange}
                    </div>
                    <div className="text-lg font-bold text-white flex items-center gap-2">
                      <Clock className="h-4 w-4 text-brand-gold" /> {item.hours}
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-brand-black/50 p-4 border border-brand-gold/10 rounded-sm text-xs text-brand-gray space-y-2">
                <span className="font-bold text-white uppercase block">Wskazówka:</span>
                Rezerwacja konkretnego terminu jazdy odbywa się telefonicznie lub online po zakupieniu vouchera. Voucher daje Ci pełną elastyczność!
              </div>
            </div>

            {/* Pricing Packages Grid (Right 2/3) */}
            <div id="cennik-indywidualne" className="scroll-mt-24 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {pricingList.map((pkg, idx) => (
                <div key={idx} className="glass-card p-6 rounded-sm flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <h4 className="font-display font-black text-xl uppercase tracking-tight text-white group-hover:text-brand-gold transition-colors">
                        {pkg.name}
                      </h4>
                      <div className="bg-brand-gold/10 border border-brand-gold/30 px-3 py-1 rounded-sm text-xs font-bold text-brand-gold uppercase shrink-0 transform -skew-x-6">
                        {pkg.duration}
                      </div>
                    </div>
                    <p className="text-sm text-brand-gray leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="flex items-end justify-between mt-8 pt-4 border-t border-brand-gray-dark/30">
                    <div className="space-y-1">
                      <span className="text-xs uppercase text-brand-gray tracking-wider">Cena od:</span>
                      <div className="text-3xl font-display font-black text-white">
                        {pkg.price} <span className="text-base font-bold text-brand-gold">PLN</span>
                      </div>
                    </div>
                    <Link 
                      href="/kup-voucher" 
                      className="bg-brand-red hover:bg-brand-red/90 text-white font-display font-black uppercase text-xs tracking-wider px-4 py-3 rounded-sm transform -skew-x-12 transition-all shadow-glow-red"
                    >
                      Kup Voucher
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-brand-gold/10 my-16"></div>

          {/* Groups to 5 persons section */}
          <div id="cennik-grupy-male" className="scroll-mt-24 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">
                Wynajem Kameralny (Grupy do 5 osób)
              </h3>
              <p className="text-xs text-brand-gray">
                Chcecie pojeździć w gronie znajomych lub zaplanować wyjątkowe spotkanie? Mamy idealne rozwiązanie.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto glass-card p-8 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-l-4 border-l-brand-gold bg-brand-black/30">
              <div className="md:col-span-2 space-y-4">
                <div className="bg-brand-gold/10 border border-brand-gold/30 px-3 py-1 rounded-sm text-xs font-bold text-brand-gold uppercase w-fit transform -skew-x-6">
                  Pakiet Kameralny Adrenalina
                </div>
                <h4 className="font-display font-black text-xl uppercase text-white">
                  Wyłączność toru dla Twojej ekipy
                </h4>
                <p className="text-xs text-brand-gray leading-relaxed">
                  Idealny pakiet dla małych grup szukających maksymalnej dawki jazdy bokiem bez obcych na torze. Obejmuje szkolenie teoretyczne, jazdę 3 różnymi samochodami driftowymi na zmianę, pełny instruktaż radiowy instruktora oraz nagranie wideo pamiątkowe z przejazdu dla każdego.
                </p>
                <div className="flex gap-6 text-[10px] uppercase font-bold text-brand-gray pt-2">
                  <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-brand-gold" /> Do 5 osób</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-brand-gold" /> 1.5 godziny</span>
                </div>
              </div>
              
              <div className="text-center md:text-right space-y-4 border-t md:border-t-0 md:border-l border-brand-gray-dark/50 pt-6 md:pt-0 md:pl-8 flex flex-col justify-center h-full">
                <div className="space-y-1">
                  <span className="text-xs uppercase text-brand-gray tracking-wider">Cena pakietu:</span>
                  <div className="text-4xl font-display font-black text-white">
                    1400 <span className="text-lg font-bold text-brand-gold">PLN</span>
                  </div>
                </div>
                <Link 
                  href="/oferta-grupowa" 
                  className="w-full bg-brand-gold text-brand-black hover:bg-brand-gold/90 font-display font-black uppercase text-xs tracking-wider py-3 rounded-sm transform -skew-x-12 transition-all shadow-glow-gold flex items-center justify-center gap-1.5"
                >
                  Zarezerwuj Pakiet <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Promotions */}
      <section id="news" className="py-24 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="flex justify-center items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-sm">
              <Zap className="h-5 w-5" /> Aktualności & Promocje
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter">
              Bieżące Promocje z Toru
            </h2>
            <div className="h-1 bg-brand-gold w-24 mx-auto"></div>
          </div>

          {activeNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {activeNews.map((newsItem) => (
                <div key={newsItem.id} className="glass-card rounded-sm overflow-hidden flex flex-col justify-between">
                  <div className="p-6 space-y-4">
                    <div className="text-xs text-brand-gold uppercase tracking-widest font-semibold">
                      {new Date(newsItem.publishDate).toLocaleDateString('pl-PL')}
                    </div>
                    <h3 className="font-display font-black text-lg uppercase text-white">
                      {newsItem.title}
                    </h3>
                    <p className="text-sm text-brand-gray leading-relaxed">
                      {newsItem.content}
                    </p>
                  </div>
                  <div className="p-6 border-t border-brand-gray-dark/30">
                    <Link href="/kup-voucher" className="text-brand-gold hover:text-brand-gold/80 text-xs uppercase tracking-widest font-bold flex items-center gap-2 group">
                      Złap promocję <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto glass-card p-8 rounded-sm text-center space-y-6 border-t-2 border-brand-gold">
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">
                PROMOCJA ONLINE: -10% NA WSZYSTKO!
              </h3>
              <p className="text-brand-gray max-w-xl mx-auto">
                Kup dowolny voucher prezentowy online, wpisz dane obdarowywanej osoby i otrzymaj natychmiastową wysyłkę na e-mail z kodem ważnym przez 12 miesięcy.
              </p>
              <div className="pt-2">
                <Link 
                  href="/kup-voucher" 
                  className="bg-brand-red hover:bg-brand-red/90 text-white font-display font-black uppercase px-6 py-3 rounded-sm transform -skew-x-12 transition-all shadow-glow-red inline-flex items-center gap-2"
                >
                  Odbierz Voucher <Zap className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-24 bg-brand-black border-t border-brand-gold/5 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="flex justify-center items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-sm">
              <Trophy className="h-5 w-5" /> Galeria Zdjęć
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter">
              Ekstremalne Emocje W Obiektywie
            </h2>
            <div className="h-1 bg-brand-gold w-24 mx-auto"></div>
          </div>

          {/* Pure CSS Masonry Gallery */}
          <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
            {galleryImages.map((url: string, index: number) => (
              <div key={index} className="break-inside-avoid overflow-hidden border border-brand-gold/15 hover:border-brand-gold rounded-sm glass-card group transition-all duration-300">
                <img 
                  src={url} 
                  alt={`Drift Park Extreme Galeria ${index + 1}`} 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Calendar Widget & Contact */}
      <section id="contact" className="py-24 bg-brand-dark border-t border-brand-gold/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact Info & Calendar Info */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand-gold font-display font-black uppercase tracking-widest text-sm">
                  <Mail className="h-5 w-5" /> Rezerwacja & Kontakt
                </div>
                <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter">
                  Zaplanuj Swoją Wizytę
                </h2>
                <div className="h-1 bg-brand-gold w-24"></div>
              </div>
              <p className="text-brand-gray text-lg">
                Masz już voucher? Chcesz zorganizować u nas event firmowy lub urodziny? Skorzystaj z poniższych danych kontaktowych lub sprawdź wolne terminy w naszym kalendarzu obok.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-gold/10 border border-brand-gold/30 p-3 rounded-sm text-brand-gold shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-1">Infolinia Toru</h4>
                    <p className="font-bold text-lg text-white">{contactPhone}</p>
                    <p className="text-xs text-brand-gray">Codziennie 10:00 - 20:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-brand-gold/10 border border-brand-gold/30 p-3 rounded-sm text-brand-gold shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-1">E-mail Biura</h4>
                    <p className="font-bold text-lg text-white">{contactEmail}</p>
                    <p className="text-xs text-brand-gray">Szybkie odpowiedzi w 2h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Embedded Interactive Mock Calendar / Scheduler Widget */}
            <div className="glass-card p-8 rounded-sm border-r-4 border-r-brand-gold space-y-6">
              <div className="flex justify-between items-center border-b border-brand-gray-dark pb-4">
                <h3 className="font-display font-black uppercase text-lg text-white flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-brand-gold" /> Terminarz Driftów
                </h3>
                <span className="text-xs uppercase bg-green-500/10 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-sm font-semibold">
                  Live
                </span>
              </div>
              <p className="text-sm text-brand-gray">
                Poniżej prezentujemy najbliższe dni szkoleniowe. Wybierz dogodny termin i zadzwoń, by zarezerwować jazdę za pomocą kodu vouchera.
              </p>
              
              {/* Calendar Days Visual Mockup */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                {[
                  { day: 'Śr', date: '24.06', status: 'Wolne miejsca', isAvailable: true },
                  { day: 'Cz', date: '25.06', status: 'Ostatnie 2 miejsca', isAvailable: true, warn: true },
                  { day: 'Pt', date: '26.06', status: 'Wyprzedane', isAvailable: false },
                  { day: 'So', date: '27.06', status: 'Wolne miejsca', isAvailable: true },
                ].map((slot, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-sm border transition-all ${
                      slot.isAvailable 
                        ? slot.warn 
                          ? 'bg-brand-gold/5 border-brand-gold/30 hover:border-brand-gold' 
                          : 'bg-brand-black/50 border-brand-gray-dark/50 hover:border-brand-gold'
                        : 'bg-brand-gray-dark/10 border-brand-gray-dark/20 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="text-xs font-semibold uppercase text-brand-gray">{slot.day}</div>
                    <div className="text-lg font-bold text-white my-1">{slot.date}</div>
                    <div className={`text-[9px] uppercase font-black tracking-tight ${
                      slot.isAvailable 
                        ? slot.warn ? 'text-brand-gold' : 'text-green-400'
                        : 'text-red-500'
                    }`}>
                      {slot.status}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-brand-black/50 p-4 border border-brand-gold/10 rounded-sm flex items-center justify-between text-xs">
                <span className="text-brand-gray">Chcesz zarezerwować cały tor na wyłączność?</span>
                <Link href="#contact" className="font-bold text-brand-gold hover:text-brand-gold/80 uppercase shrink-0">
                  Napisz do nas &raquo;
                </Link>
              </div>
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
