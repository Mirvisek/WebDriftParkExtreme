import { db } from '@/db'
import { vouchers, news, messages } from '@/db/schema'
import { getSetting } from '@/db/settings'
import { desc } from 'drizzle-orm'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import AdminDashboard from '@/components/AdminDashboard'

export const dynamic = 'force-dynamic'

async function checkAdminAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin_session')
  const expectedPassword = process.env.ADMIN_PASSWORD || 'admin2026'
  return session?.value === expectedPassword
}

export default async function AdminPage() {
  // 1. Enforce admin authentication
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    redirect('/admin/login')
  }

  // 2. Fetch all data from MariaDB
  let allVouchers: any[] = []
  let allNews: any[] = []
  let allMessages: any[] = []
  let aboutTitle = ''
  let aboutDesc = ''
  let openingHours: any[] = []
  let pricingPackages: any[] = []

  try {
    // Vouchers (sorted by newest purchases)
    allVouchers = await db.select().from(vouchers).orderBy(desc(vouchers.purchaseDate))
    
    // News (sorted by publish date)
    allNews = await db.select().from(news).orderBy(desc(news.publishDate))

    // Messages (sorted by creation date)
    allMessages = await db.select().from(messages).orderBy(desc(messages.createdAt))

    // Settings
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

    aboutTitle = await getSetting('about_title', 'Poczuj adrenalinę w kontrolowanym poślizgu!')
    aboutDesc = await getSetting('about_description', 'Drift Park Extreme to unikalne miejsce na mapie dla każdego fana motoryzacji i sportów ekstremalnych. Nasz tor został zaprojektowany tak, aby zaoferować maksymalną dawkę emocji przy zachowaniu pełnego bezpieczeństwa. Niezależnie od tego, czy stawiasz pierwsze kroki w drifcie, czy chcesz podszkolić swoje umiejętności pod okiem doświadczonych instruktorów – jesteś we właściwym miejscu.')
    
    const hoursJson = await getSetting('opening_hours_json', JSON.stringify(defaultHours))
    openingHours = JSON.parse(hoursJson)

    const packagesJson = await getSetting('pricing_packages_json', JSON.stringify(defaultPackages))
    pricingPackages = JSON.parse(packagesJson)

    const heroBadge = await getSetting('hero_badge', 'Sezon 2026 w Pełni')
    const heroHeadline = await getSetting('hero_headline', 'OPANUJCIE KONTROLOWANY POŚLIZG')
    const heroSubheadline = await getSetting('hero_subheadline', 'Profesjonalny tor driftowy, sportowe auta o mocy 400+ KM i szkolenia z najlepszymi kierowcami w Polsce. Kup voucher online w 60 sekund i zarezerwuj swój przejazd!')
    
    const contactPhone = await getSetting('contact_phone', '+48 123 456 789')
    const contactEmail = await getSetting('contact_email', 'kontakt@driftparkextreme.pl')
    const contactAddress = await getSetting('contact_address', 'ul. Wyścigowa 99, 00-001 Warszawa')
    
    const socialFacebook = await getSetting('social_facebook', 'https://facebook.com')
    const socialInstagram = await getSetting('social_instagram', 'https://instagram.com')
    const socialTikTok = await getSetting('social_tiktok', 'https://tiktok.com')
    
    const voucherExpiryMonths = await getSetting('voucher_expiry_months', '12')
    const voucherEmailSubject = await getSetting('voucher_email_subject', 'Twój Voucher Drift Park Extreme')
    const voucherEmailBody = await getSetting('voucher_email_body', 'Dziękujemy za zakup, {buyerName}!\n\nPłatność za voucher została pomyślnie zaksięgowana.\nW załączniku tej wiadomości znajdziesz Twój gotowy do wydruku voucher w formacie PDF na usługę: {packageName}.\n\nDane Twojego Vouchera:\n- Usługa: {packageName}\n- Kod: {code}\n- Ważność do: {expiryDate}\n\nAby zrealizować voucher, prosimy o kontakt telefoniczny pod numerem {phone} w celu rezerwacji wolnego terminu jazdy na torze.')

    const heroBgMode = await getSetting('hero_bg_mode', 'gradient')
    const heroBgImages = await getSetting('hero_bg_images', '/images/hero1.jpg, /images/hero2.jpg')
    const heroBgVideo = await getSetting('hero_bg_video', '/videos/hero-bg.mp4')

    const aboutPageHeroTitle = await getSetting('about_page_hero_title', 'POZNAJ DRIFT PARK EXTREME')
    const aboutPageHeroDesc = await getSetting('about_page_hero_desc', 'Nasza historia, pasja do motorsportu i strefa, w której rządzisz Ty i setki koni mechanicznych.')
    
    const groupPageHeroTitle = await getSetting('group_page_hero_title', 'EVENTY FIRMOWE I GRUPOWE')
    const groupPageHeroDesc = await getSetting('group_page_hero_desc', 'Zaplanuj niezapomniane przeżycia dla firm, grup zorganizowanych i wieczorów kawalerskich na najlepszym torze w Polsce.')
    
    const birthdayPageHeroTitle = await getSetting('birthday_page_hero_title', 'URODZINY EXTREME')
    const birthdayPageHeroDesc = await getSetting('birthday_page_hero_desc', 'Spędź swoje urodziny za kółkiem sportowej maszyny i podaruj sobie oraz znajomym potężną dawkę kontrolowanego poślizgu.')
    
    const defaultGalleryImages = [
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605558202133-36ff326e3c09?auto=format&fit=crop&w=800&q=80'
    ]
    const galleryImages = await getSetting('gallery_images_json', JSON.stringify(defaultGalleryImages))

    return (
      <AdminDashboard
        initialVouchers={allVouchers}
        initialNews={allNews}
        initialMessages={allMessages}
        initialAboutTitle={aboutTitle}
        initialAboutDesc={aboutDesc}
        initialOpeningHours={openingHours}
        initialPricingPackages={pricingPackages}
        
        initialHeroBadge={heroBadge}
        initialHeroHeadline={heroHeadline}
        initialHeroSubheadline={heroSubheadline}
        initialContactPhone={contactPhone}
        initialContactEmail={contactEmail}
        initialContactAddress={contactAddress}
        initialSocialFacebook={socialFacebook}
        initialSocialInstagram={socialInstagram}
        initialSocialTikTok={socialTikTok}
        initialVoucherExpiryMonths={voucherExpiryMonths}
        initialVoucherEmailSubject={voucherEmailSubject}
        initialVoucherEmailBody={voucherEmailBody}
        initialHeroBgMode={heroBgMode}
        initialHeroBgImages={heroBgImages}
        initialHeroBgVideo={heroBgVideo}
        
        initialAboutPageHeroTitle={aboutPageHeroTitle}
        initialAboutPageHeroDesc={aboutPageHeroDesc}
        initialGroupPageHeroTitle={groupPageHeroTitle}
        initialGroupPageHeroDesc={groupPageHeroDesc}
        initialBirthdayPageHeroTitle={birthdayPageHeroTitle}
        initialBirthdayPageHeroDesc={birthdayPageHeroDesc}
        initialGalleryImages={galleryImages}
      />
    )
  } catch (err) {
    console.error('Błąd pobierania danych w admin panelu:', err)
    return <div className="text-white text-center p-12">Błąd ładowania danych administratora.</div>
  }
}
