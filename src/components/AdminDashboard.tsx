'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Trophy, LogOut, LayoutDashboard, CreditCard, FileText, Megaphone, 
  TrendingUp, CircleDollarSign, ShieldCheck, ShieldAlert, Plus, 
  Trash2, User, Mail, MessageSquare, Clipboard, Loader2, Sparkles, X 
} from 'lucide-react'

// Available packages to select in manual generation
const PACKAGES = [
  { id: 'drift_taxi_150', name: 'Drift Taxi (3 okrążenia)', price: 150 },
  { id: 'co_drive_250', name: 'Co-Drive (5 okrążeń)', price: 250 },
  { id: 'individual_1h_500', name: 'Szkolenie Indywidualne (1h)', price: 500 },
  { id: 'extreme_800', name: 'Pakiet Extreme (Cały dzień)', price: 800 },
  { id: 'value_100', name: 'Voucher Kwotowy 100 zł', price: 100 },
  { id: 'value_200', name: 'Voucher Kwotowy 200 zł', price: 200 },
  { id: 'value_500', name: 'Voucher Kwotowy 500 zł', price: 500 },
]

interface AdminDashboardProps {
  initialVouchers: any[]
  initialNews: any[]
  initialMessages: any[]
  initialAboutTitle: string
  initialAboutDesc: string
  initialOpeningHours: any[]
  initialPricingPackages: any[]

  initialHeroBadge: string
  initialHeroHeadline: string
  initialHeroSubheadline: string
  initialContactPhone: string
  initialContactEmail: string
  initialContactAddress: string
  initialSocialFacebook: string
  initialSocialInstagram: string
  initialSocialTikTok: string
  initialVoucherExpiryMonths: string
  initialVoucherEmailSubject: string
  initialVoucherEmailBody: string
  initialHeroBgMode: string
  initialHeroBgImages: string
  initialHeroBgVideo: string

  initialAboutPageHeroTitle: string
  initialAboutPageHeroDesc: string
  initialGroupPageHeroTitle: string
  initialGroupPageHeroDesc: string
  initialBirthdayPageHeroTitle: string
  initialBirthdayPageHeroDesc: string
  initialGalleryImages: string
}

export default function AdminDashboard({
  initialVouchers,
  initialNews,
  initialMessages,
  initialAboutTitle,
  initialAboutDesc,
  initialOpeningHours,
  initialPricingPackages,

  initialHeroBadge,
  initialHeroHeadline,
  initialHeroSubheadline,
  initialContactPhone,
  initialContactEmail,
  initialContactAddress,
  initialSocialFacebook,
  initialSocialInstagram,
  initialSocialTikTok,
  initialVoucherExpiryMonths,
  initialVoucherEmailSubject,
  initialVoucherEmailBody,
  initialHeroBgMode,
  initialHeroBgImages,
  initialHeroBgVideo,

  initialAboutPageHeroTitle,
  initialAboutPageHeroDesc,
  initialGroupPageHeroTitle,
  initialGroupPageHeroDesc,
  initialBirthdayPageHeroTitle,
  initialBirthdayPageHeroDesc,
  initialGalleryImages,
}: AdminDashboardProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'vouchers' | 'content' | 'news' | 'messages'>('dashboard')
  
  // Data lists
  const [vouchersList, setVouchersList] = useState(initialVouchers)
  const [newsList, setNewsList] = useState(initialNews)
  const [messagesList, setMessagesList] = useState(initialMessages)
  
  // Modal states
  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false)
  const [modalLoading, setModalLoading] = useState(false)
  
  // Manual voucher form
  const [selectedPkgId, setSelectedPkgId] = useState(PACKAGES[0].id)
  const [buyerName, setBuyerName] = useState('')
  const [buyerEmail, setBuyerEmail] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [message, setMessage] = useState('')
  const [createdCode, setCreatedCode] = useState('')

  // Edit settings form
  const [aboutTitle, setAboutTitle] = useState(initialAboutTitle)
  const [aboutDesc, setAboutDesc] = useState(initialAboutDesc)
  const [openingHours, setOpeningHours] = useState(initialOpeningHours)
  const [pricingPackages, setPricingPackages] = useState(initialPricingPackages)

  const [heroBadge, setHeroBadge] = useState(initialHeroBadge)
  const [heroHeadline, setHeroHeadline] = useState(initialHeroHeadline)
  const [heroSubheadline, setHeroSubheadline] = useState(initialHeroSubheadline)
  const [contactPhone, setContactPhone] = useState(initialContactPhone)
  const [contactEmail, setContactEmail] = useState(initialContactEmail)
  const [contactAddress, setContactAddress] = useState(initialContactAddress)
  const [socialFacebook, setSocialFacebook] = useState(initialSocialFacebook)
  const [socialInstagram, setSocialInstagram] = useState(initialSocialInstagram)
  const [socialTikTok, setSocialTikTok] = useState(initialSocialTikTok)
  const [voucherExpiryMonths, setVoucherExpiryMonths] = useState(initialVoucherExpiryMonths)
  const [voucherEmailSubject, setVoucherEmailSubject] = useState(initialVoucherEmailSubject)
  const [voucherEmailBody, setVoucherEmailBody] = useState(initialVoucherEmailBody)
  const [heroBgMode, setHeroBgMode] = useState(initialHeroBgMode)
  const [heroBgImages, setHeroBgImages] = useState(initialHeroBgImages)
  const [heroBgVideo, setHeroBgVideo] = useState(initialHeroBgVideo)

  const [aboutPageHeroTitle, setAboutPageHeroTitle] = useState(initialAboutPageHeroTitle)
  const [aboutPageHeroDesc, setAboutPageHeroDesc] = useState(initialAboutPageHeroDesc)
  const [groupPageHeroTitle, setGroupPageHeroTitle] = useState(initialGroupPageHeroTitle)
  const [groupPageHeroDesc, setGroupPageHeroDesc] = useState(initialGroupPageHeroDesc)
  const [birthdayPageHeroTitle, setBirthdayPageHeroTitle] = useState(initialBirthdayPageHeroTitle)
  const [birthdayPageHeroDesc, setBirthdayPageHeroDesc] = useState(initialBirthdayPageHeroDesc)
  const [galleryImages, setGalleryImages] = useState(initialGalleryImages)

  const [settingsLoading, setSettingsLoading] = useState(false)

  // News form
  const [newsTitle, setNewsTitle] = useState('')
  const [newsContent, setNewsContent] = useState('')
  const [newsLoading, setNewsLoading] = useState(false)

  // Vouchers search/filter
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'realized' | 'expired'>('all')

  // Stats calculation
  const totalSales = vouchersList.reduce((acc, v) => acc + parseFloat(v.amount), 0)
  const totalVouchersCount = vouchersList.length
  const realizedVouchersCount = vouchersList.filter(v => v.isRealized).length
  const activeVouchersCount = vouchersList.filter(v => !v.isRealized && new Date(v.expiryDate) > new Date()).length
  const expiredVouchersCount = vouchersList.filter(v => !v.isRealized && new Date(v.expiryDate) <= new Date()).length

  // Handlers
  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const handleManualVoucherSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setModalLoading(true)
    setCreatedCode('')
    
    const selectedPkg = PACKAGES.find(p => p.id === selectedPkgId)
    if (!selectedPkg) return

    try {
      const response = await fetch('/api/admin/vouchers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId: selectedPkg.id,
          packageName: selectedPkg.name,
          price: selectedPkg.price,
          buyerName,
          buyerEmail,
          recipientName,
          message,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setCreatedCode(data.code)
        // Refresh local data list
        router.refresh()
        // Wait and close
        setTimeout(() => {
          setIsVoucherModalOpen(false)
          setBuyerName('')
          setBuyerEmail('')
          setRecipientName('')
          setMessage('')
          setCreatedCode('')
          window.location.reload() // reload to fetch updated database items
        }, 3000)
      } else {
        alert(data.error || 'Błąd generowania vouchera.')
      }
    } catch (e) {
      alert('Błąd połączenia z serwerem.')
    } finally {
      setModalLoading(false)
    }
  }

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSettingsLoading(true)

    try {
      const response = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          aboutTitle,
          aboutDescription: aboutDesc,
          openingHours,
          pricingList: pricingPackages,

          heroBadge,
          heroHeadline,
          heroSubheadline,
          contactPhone,
          contactEmail,
          contactAddress,
          socialFacebook,
          socialInstagram,
          socialTikTok,
          voucherExpiryMonths,
          voucherEmailSubject,
          voucherEmailBody,
          heroBgMode,
          heroBgImages,
          heroBgVideo,

          aboutPageHeroTitle,
          aboutPageHeroDesc,
          groupPageHeroTitle,
          groupPageHeroDesc,
          birthdayPageHeroTitle,
          birthdayPageHeroDesc,
          galleryImages
        }),
      })

      if (response.ok) {
        alert('Konfiguracja strony została zapisana pomyślnie w bazie MariaDB!')
        router.refresh()
      } else {
        alert('Nie udało się zapisać ustawień.')
      }
    } catch (err) {
      alert('Błąd zapisu.')
    } finally {
      setSettingsLoading(false)
    }
  }

  const handleNewsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsTitle || !newsContent) return
    setNewsLoading(true)

    try {
      const response = await fetch('/api/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newsTitle,
          content: newsContent,
          isActive: true,
        }),
      })

      if (response.ok) {
        setNewsTitle('')
        setNewsContent('')
        alert('Promocja została pomyślnie opublikowana!')
        window.location.reload()
      } else {
        alert('Błąd zapisu promocji.')
      }
    } catch (err) {
      alert('Błąd połączenia.')
    } finally {
      setNewsLoading(false)
    }
  }

  const handleNewsDelete = async (id: number) => {
    if (!confirm('Czy na pewno chcesz usunąć tę aktualność?')) return

    try {
      const response = await fetch(`/api/admin/news?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        alert('Ogłoszenie usunięte!')
        window.location.reload()
      } else {
        alert('Błąd podczas usuwania.')
      }
    } catch (err) {
      alert('Błąd połączenia.')
    }
  }

  // Filter vouchers
  const filteredVouchers = vouchersList.filter(v => {
    const matchesSearch = v.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.buyerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.buyerEmail.toLowerCase().includes(searchQuery.toLowerCase())

    const isExpired = new Date(v.expiryDate) <= new Date()

    if (statusFilter === 'active') return matchesSearch && !v.isRealized && !isExpired
    if (statusFilter === 'realized') return matchesSearch && v.isRealized
    if (statusFilter === 'expired') return matchesSearch && !v.isRealized && isExpired
    return matchesSearch
  })

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      {/* Top Header */}
      <header className="bg-brand-black border-b border-brand-gold/15 py-5 px-6 sm:px-12 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="bg-brand-gold text-brand-black p-2 rounded-sm transform -skew-x-12">
            <Trophy className="h-6 w-6" />
          </div>
          <span className="font-display font-black text-xl tracking-tighter uppercase text-white">
            Drift Park <span className="text-brand-gold">Admin</span>
          </span>
        </div>
        <button 
          onClick={handleLogout}
          className="bg-brand-black border border-brand-gold/30 hover:border-brand-gold hover:bg-brand-gold/10 text-brand-gold font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-sm transform -skew-x-12 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="h-4 w-4" /> Wyloguj
        </button>
      </header>

      {/* Main Body */}
      <div className="flex-grow flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-brand-black border-r border-brand-gold/5 p-6 space-y-2 shrink-0 md:min-h-[calc(100vh-80px)]">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              activeTab === 'dashboard' ? 'bg-brand-gold text-brand-black shadow-glow-gold' : 'text-brand-gray hover:bg-white/5 hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-5 w-5" /> Pulpit (Statystyki)
          </button>
          <button
            onClick={() => setActiveTab('vouchers')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              activeTab === 'vouchers' ? 'bg-brand-gold text-brand-black shadow-glow-gold' : 'text-brand-gray hover:bg-white/5 hover:text-white'
            }`}
          >
            <CreditCard className="h-5 w-5" /> Vouchery
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              activeTab === 'content' ? 'bg-brand-gold text-brand-black shadow-glow-gold' : 'text-brand-gray hover:bg-white/5 hover:text-white'
            }`}
          >
            <FileText className="h-5 w-5" /> Edytor Strony (Cennik)
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              activeTab === 'news' ? 'bg-brand-gold text-brand-black shadow-glow-gold' : 'text-brand-gray hover:bg-white/5 hover:text-white'
            }`}
          >
            <Megaphone className="h-5 w-5" /> Promocje i Aktualności
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              activeTab === 'messages' ? 'bg-brand-gold text-brand-black shadow-glow-gold' : 'text-brand-gray hover:bg-white/5 hover:text-white'
            }`}
          >
            <MessageSquare className="h-5 w-5" /> Wiadomości
          </button>
        </aside>

        {/* Content Pane */}
        <main className="flex-grow p-6 sm:p-12 overflow-y-auto max-w-7xl">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <h2 className="font-display font-black text-3xl uppercase text-white">Status Telemetrii Witryny</h2>
              
              {/* Stats Widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card p-6 rounded-sm border-l-4 border-l-brand-gold">
                  <div className="flex justify-between items-start">
                    <span className="text-xs uppercase text-brand-gray tracking-wider">Przychód Całkowity</span>
                    <CircleDollarSign className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div className="text-3xl font-display font-black mt-4 text-white">
                    {totalSales.toLocaleString('pl-PL')} <span className="text-sm text-brand-gold">PLN</span>
                  </div>
                </div>
                <div className="glass-card p-6 rounded-sm border-l-4 border-l-brand-gold">
                  <div className="flex justify-between items-start">
                    <span className="text-xs uppercase text-brand-gray tracking-wider">Sprzedane Vouchery</span>
                    <CreditCard className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div className="text-3xl font-display font-black mt-4 text-white">
                    {totalVouchersCount} <span className="text-sm text-brand-gray">szt.</span>
                  </div>
                </div>
                <div className="glass-card p-6 rounded-sm border-l-4 border-l-green-500">
                  <div className="flex justify-between items-start">
                    <span className="text-xs uppercase text-brand-gray tracking-wider">Aktywne Vouchery</span>
                    <ShieldCheck className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="text-3xl font-display font-black mt-4 text-green-400">
                    {activeVouchersCount} <span className="text-sm text-brand-gray">szt.</span>
                  </div>
                </div>
                <div className="glass-card p-6 rounded-sm border-l-4 border-l-blue-500">
                  <div className="flex justify-between items-start">
                    <span className="text-xs uppercase text-brand-gray tracking-wider">Wykorzystane (Zrealizowane)</span>
                    <Trophy className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="text-3xl font-display font-black mt-4 text-blue-400">
                    {realizedVouchersCount} <span className="text-sm text-brand-gray">szt.</span>
                  </div>
                </div>
              </div>

              {/* Progress and lists */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Realization speed */}
                <div className="glass-card p-6 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-white border-b border-brand-gray-dark/50 pb-2">
                    Wykorzystanie Floty (Realizacje)
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-gray">Wskaźnik zrealizowanych voucherów:</span>
                      <span className="font-bold text-white">
                        {totalVouchersCount > 0 ? Math.round((realizedVouchersCount / totalVouchersCount) * 100) : 0}%
                      </span>
                    </div>
                    <div className="w-full bg-brand-black h-3 rounded-full overflow-hidden border border-brand-gold/10">
                      <div 
                        className="bg-brand-gold h-full rounded-full shadow-glow-gold"
                        style={{ width: `${totalVouchersCount > 0 ? (realizedVouchersCount / totalVouchersCount) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-2 text-center text-xs text-brand-gray">
                    <div className="bg-brand-black/50 p-3 rounded-sm">
                      <div className="text-white font-bold">{activeVouchersCount}</div>
                      <div>Aktywne</div>
                    </div>
                    <div className="bg-brand-black/50 p-3 rounded-sm">
                      <div className="text-white font-bold">{realizedVouchersCount}</div>
                      <div>Zużyte</div>
                    </div>
                    <div className="bg-brand-black/50 p-3 rounded-sm">
                      <div className="text-red-500 font-bold">{expiredVouchersCount}</div>
                      <div>Przeterminowane</div>
                    </div>
                  </div>
                </div>

                {/* Recent Purchases */}
                <div className="glass-card p-6 rounded-sm space-y-4">
                  <h3 className="font-display font-black text-lg uppercase text-white border-b border-brand-gray-dark/50 pb-2">
                    Ostatnie Zakupy
                  </h3>
                  <div className="space-y-3">
                    {vouchersList.slice(0, 5).map((v) => (
                      <div key={v.id} className="flex justify-between items-center bg-brand-black/40 p-3 rounded-sm border border-brand-gold/5">
                        <div>
                          <div className="text-sm font-bold text-white">{v.buyerName}</div>
                          <div className="text-[10px] text-brand-gray uppercase">{v.serviceType.replace(/_/g, ' ')}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-display font-black text-brand-gold">{v.amount} PLN</div>
                          <div className="text-[9px] text-brand-gray">{new Date(v.purchaseDate).toLocaleDateString('pl-PL')}</div>
                        </div>
                      </div>
                    ))}
                    {vouchersList.length === 0 && (
                      <div className="text-center text-sm text-brand-gray py-6">Brak transakcji w bazie.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VOUCHERS */}
          {activeTab === 'vouchers' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="font-display font-black text-3xl uppercase text-white">Rejestr Voucherów</h2>
                <button
                  onClick={() => setIsVoucherModalOpen(true)}
                  className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-display font-black uppercase text-xs tracking-wider px-5 py-3.5 rounded-sm transform -skew-x-12 transition-all shadow-glow-gold flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Generuj Voucher Ręcznie
                </button>
              </div>

              {/* Filters Box */}
              <div className="glass-card p-6 rounded-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
                <input
                  type="text"
                  placeholder="Szukaj po kodzie lub kupującym..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:max-w-md bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2 text-white text-sm outline-none transition-colors"
                />
                
                <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-end">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2 text-white text-sm outline-none transition-colors"
                  >
                    <option value="all">Wszystkie statusy</option>
                    <option value="active">Tylko Aktywne</option>
                    <option value="realized">Tylko Zrealizowane</option>
                    <option value="expired">Przeterminowane</option>
                  </select>
                </div>
              </div>

              {/* Vouchers Table */}
              <div className="glass-card rounded-sm overflow-hidden border border-brand-gold/5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-brand-black text-brand-gray uppercase text-xs font-bold border-b border-brand-gold/10">
                      <tr>
                        <th className="px-6 py-4">Kod</th>
                        <th className="px-6 py-4">Usługa</th>
                        <th className="px-6 py-4">Nabywca</th>
                        <th className="px-6 py-4">Kwota</th>
                        <th className="px-6 py-4">Ważność</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-gray-dark/20">
                      {filteredVouchers.map((v) => {
                        const isExpired = new Date(v.expiryDate) <= new Date()
                        return (
                          <tr key={v.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4 font-mono font-bold text-brand-gold select-all">{v.code}</td>
                            <td className="px-6 py-4 uppercase text-xs font-bold text-white">{v.serviceType.replace(/_/g, ' ')}</td>
                            <td className="px-6 py-4">
                              <div className="text-white font-bold">{v.buyerName}</div>
                              <div className="text-[10px] text-brand-gray">{v.buyerEmail}</div>
                            </td>
                            <td className="px-6 py-4 font-bold text-white">{v.amount} PLN</td>
                            <td className="px-6 py-4 text-xs text-brand-gray">{new Date(v.expiryDate).toLocaleDateString('pl-PL')}</td>
                            <td className="px-6 py-4">
                              {v.isRealized ? (
                                <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/30 px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase">
                                  Zrealizowany
                                </span>
                              ) : isExpired ? (
                                <span className="inline-block bg-red-500/10 text-red-400 border border-red-500/30 px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase">
                                  Wygasł
                                </span>
                              ) : (
                                <span className="inline-block bg-green-500/10 text-green-400 border border-green-500/30 px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase">
                                  Aktywny
                                </span>
                              )}
                            </td>
                          </tr>
                        )
                      })}
                      {filteredVouchers.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-brand-gray">
                            Nie znaleziono żadnych voucherów spełniających kryteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CONTENT */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <h2 className="font-display font-black text-3xl uppercase text-white">Edytor Godzin & Cenników</h2>
              
              <form onSubmit={handleSettingsSubmit} className="space-y-8">
                {/* O Nas form card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    1. Treści "O Nas"
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Nagłówek sekcji</label>
                      <input
                        type="text"
                        value={aboutTitle}
                        onChange={(e) => setAboutTitle(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2.5 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Opis sekcji</label>
                      <textarea
                        rows={4}
                        value={aboutDesc}
                        onChange={(e) => setAboutDesc(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2.5 text-white text-sm outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Opening Hours list edit card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    2. Godziny Otwarcia
                  </h3>
                  <div className="space-y-4">
                    {openingHours.map((item, idx) => (
                      <div key={idx} className="flex gap-4 items-center">
                        <div className="flex-1 space-y-1">
                          <label className="text-[10px] text-brand-gray uppercase">Zakres dni</label>
                          <input
                            type="text"
                            value={item.dayRange}
                            onChange={(e) => {
                              const copy = [...openingHours]
                              copy[idx].dayRange = e.target.value
                              setOpeningHours(copy)
                            }}
                            className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                          />
                        </div>
                        <div className="flex-1 space-y-1">
                          <label className="text-[10px] text-brand-gray uppercase">Godziny</label>
                          <input
                            type="text"
                            value={item.hours}
                            onChange={(e) => {
                              const copy = [...openingHours]
                              copy[idx].hours = e.target.value
                              setOpeningHours(copy)
                            }}
                            className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing Packages list edit card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    3. Pakiety i Ceny (W katalogu kupna)
                  </h3>
                  <div className="space-y-6">
                    {pricingPackages.map((pkg, idx) => (
                      <div key={idx} className="bg-brand-black/35 p-5 border border-brand-gold/10 rounded-sm space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] text-brand-gray uppercase">Nazwa pakietu</label>
                            <input
                              type="text"
                              value={pkg.name}
                              onChange={(e) => {
                                const copy = [...pricingPackages]
                                copy[idx].name = e.target.value
                                setPricingPackages(copy)
                              }}
                              className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-brand-gray uppercase">Cena (PLN)</label>
                            <input
                              type="number"
                              value={pkg.price}
                              onChange={(e) => {
                                const copy = [...pricingPackages]
                                copy[idx].price = parseFloat(e.target.value) || 0
                                setPricingPackages(copy)
                              }}
                              className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-brand-gray uppercase">Czas / Okrążenia</label>
                            <input
                              type="text"
                              value={pkg.duration}
                              onChange={(e) => {
                                const copy = [...pricingPackages]
                                copy[idx].duration = e.target.value
                                setPricingPackages(copy)
                              }}
                              className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-brand-gray uppercase">Krótki opis pakietu</label>
                          <textarea
                            rows={2}
                            value={pkg.description}
                            onChange={(e) => {
                              const copy = [...pricingPackages]
                              copy[idx].description = e.target.value
                              setPricingPackages(copy)
                            }}
                            className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors resize-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hero section customization card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    4. Konfiguracja Sekcji Hero & Tła
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Napis nad hasłem (Badge)</label>
                        <input
                          type="text"
                          value={heroBadge}
                          onChange={(e) => setHeroBadge(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Typ tła (Background Mode)</label>
                        <select
                          value={heroBgMode}
                          onChange={(e) => setHeroBgMode(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        >
                          <option value="gradient">Głęboki Gradient (Standardowy)</option>
                          <option value="carousel">Karuzela Zdjęć (Crossfade)</option>
                          <option value="video">Wideo w Tle (Looping MP4)</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Główny Nagłówek Hero</label>
                      <input
                        type="text"
                        value={heroHeadline}
                        onChange={(e) => setHeroHeadline(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Podnagłówek Hero (Opis pod hasłem)</label>
                      <textarea
                        rows={3}
                        value={heroSubheadline}
                        onChange={(e) => setHeroSubheadline(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2 text-white text-sm outline-none transition-colors resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Zdjęcia do karuzeli (Adresy URL rozdzielone przecinkiem)</label>
                      <input
                        type="text"
                        value={heroBgImages}
                        onChange={(e) => setHeroBgImages(e.target.value)}
                        placeholder="/images/hero1.jpg, /images/hero2.jpg"
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Ścieżka pliku wideo (Adres URL/Plik MP4)</label>
                      <input
                        type="text"
                        value={heroBgVideo}
                        onChange={(e) => setHeroBgVideo(e.target.value)}
                        placeholder="/videos/hero-bg.mp4"
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Contacts & Social Media card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    5. Dane Kontaktowe & Social Media
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Telefon Infolinii</label>
                        <input
                          type="text"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">E-mail Biura</label>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Adres stacjonarny toru</label>
                      <input
                        type="text"
                        value={contactAddress}
                        onChange={(e) => setContactAddress(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Facebook URL</label>
                        <input
                          type="text"
                          value={socialFacebook}
                          onChange={(e) => setSocialFacebook(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Instagram URL</label>
                        <input
                          type="text"
                          value={socialInstagram}
                          onChange={(e) => setSocialInstagram(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">TikTok URL</label>
                        <input
                          type="text"
                          value={socialTikTok}
                          onChange={(e) => setSocialTikTok(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vouchers & Email Template customization card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    6. Konfiguracja Voucherów & E-maili
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Ważność Vouchera (w miesiącach)</label>
                        <input
                          type="number"
                          value={voucherExpiryMonths}
                          onChange={(e) => setVoucherExpiryMonths(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Temat E-maila z Voucherem</label>
                        <input
                          type="text"
                          value={voucherEmailSubject}
                          onChange={(e) => setVoucherEmailSubject(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Treść E-maila (Szablon tekstowy wiadomości)</label>
                      <div className="text-[10px] text-brand-gray pb-1">
                        Dostępne tagi dynamiczne: <code className="text-brand-gold">{`{buyerName}`}</code>, <code className="text-brand-gold">{`{packageName}`}</code>, <code className="text-brand-gold">{`{code}`}</code>, <code className="text-brand-gold">{`{expiryDate}`}</code>, <code className="text-brand-gold">{`{phone}`}</code>
                      </div>
                      <textarea
                        rows={6}
                        value={voucherEmailBody}
                        onChange={(e) => setVoucherEmailBody(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2.5 text-white text-sm font-mono outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Subpages & Gallery customization card */}
                <div className="glass-card p-8 rounded-sm space-y-6">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    7. Konfiguracja Podstron & Galerii Zdjęć
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Nagłówek strony "O nas"</label>
                        <input
                          type="text"
                          value={aboutPageHeroTitle}
                          onChange={(e) => setAboutPageHeroTitle(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Nagłówek strony "Oferta grupowa"</label>
                        <input
                          type="text"
                          value={groupPageHeroTitle}
                          onChange={(e) => setGroupPageHeroTitle(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Opis strony "O nas"</label>
                        <textarea
                          rows={2}
                          value={aboutPageHeroDesc}
                          onChange={(e) => setAboutPageHeroDesc(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors resize-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Opis strony "Oferta grupowa"</label>
                        <textarea
                          rows={2}
                          value={groupPageHeroDesc}
                          onChange={(e) => setGroupPageHeroDesc(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors resize-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Nagłówek strony "Urodziny"</label>
                        <input
                          type="text"
                          value={birthdayPageHeroTitle}
                          onChange={(e) => setBirthdayPageHeroTitle(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-gray uppercase">Opis strony "Urodziny"</label>
                        <input
                          type="text"
                          value={birthdayPageHeroDesc}
                          onChange={(e) => setBirthdayPageHeroDesc(e.target.value)}
                          className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Galeria Zdjęć (JSON - tablica adresów URL zdjęć w cudzysłowach rozdzielona przecinkami)</label>
                      <textarea
                        rows={3}
                        value={galleryImages}
                        onChange={(e) => setGalleryImages(e.target.value)}
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-4 py-2.5 text-white text-sm font-mono outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Save button */}
                <button
                  type="submit"
                  disabled={settingsLoading}
                  className="bg-brand-gold hover:bg-brand-gold/90 disabled:bg-brand-gray-dark disabled:text-brand-gray text-brand-black font-display font-black uppercase tracking-wider px-8 py-4 rounded-sm transform -skew-x-12 transition-all shadow-glow-gold flex items-center justify-center gap-2 cursor-pointer disabled:scale-100 disabled:shadow-none"
                >
                  {settingsLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Zapisywanie...
                    </>
                  ) : (
                    <>
                      Zapisz Zmiany w Bazie MariaDB <Sparkles className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: NEWS */}
          {activeTab === 'news' && (
            <div className="space-y-8">
              <h2 className="font-display font-black text-3xl uppercase text-white">Promocje i Aktualności</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Add form */}
                <div className="glass-card p-6 rounded-sm space-y-6 h-fit">
                  <h3 className="font-display font-black text-lg uppercase text-brand-gold border-b border-brand-gray-dark/50 pb-2">
                    Dodaj Ogłoszenie
                  </h3>
                  <form onSubmit={handleNewsSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Tytuł ogłoszenia</label>
                      <input
                        type="text"
                        required
                        value={newsTitle}
                        onChange={(e) => setNewsTitle(e.target.value)}
                        placeholder="np. Weekendowe zniżki na Drift Taxi!"
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-gray uppercase">Krótki opis</label>
                      <textarea
                        rows={4}
                        required
                        value={newsContent}
                        onChange={(e) => setNewsContent(e.target.value)}
                        placeholder="Wpisz treść promocji dla odwiedzających..."
                        className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={newsLoading}
                      className="w-full bg-brand-gold hover:bg-brand-gold/90 disabled:bg-brand-gray-dark text-brand-black font-display font-black uppercase text-xs tracking-wider py-3 rounded-sm transform -skew-x-6 hover:scale-105 active:scale-95 transition-all shadow-glow-gold flex items-center justify-center gap-1 cursor-pointer disabled:scale-100 disabled:shadow-none"
                    >
                      {newsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Opublikuj Ogłoszenie'}
                    </button>
                  </form>
                </div>

                {/* Right: List of news */}
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="font-display font-black text-lg uppercase text-white border-b border-brand-gray-dark/50 pb-2">
                    Aktywne Ogłoszenia
                  </h3>
                  <div className="space-y-4">
                    {newsList.map((item) => (
                      <div key={item.id} className="glass-card p-6 rounded-sm flex justify-between items-start gap-4">
                        <div className="space-y-2">
                          <span className="text-[10px] text-brand-gold font-bold uppercase">
                            {new Date(item.publishDate).toLocaleDateString('pl-PL')}
                          </span>
                          <h4 className="font-display font-black text-lg uppercase text-white">
                            {item.title}
                          </h4>
                          <p className="text-sm text-brand-gray leading-relaxed">{item.content}</p>
                        </div>
                        <button
                          onClick={() => handleNewsDelete(item.id)}
                          className="text-brand-gray hover:text-brand-gold p-2 bg-brand-black/45 rounded-sm hover:scale-110 active:scale-95 transition-all shrink-0 cursor-pointer"
                          title="Usuń wpis"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ))}
                    {newsList.length === 0 && (
                      <div className="text-center text-sm text-brand-gray py-12 glass-card rounded-sm">
                        Brak opublikowanych ogłoszeń. Witryna wyświetli domyślny baner promocyjny.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <h2 className="font-display font-black text-3xl uppercase text-white">Zgłoszenia i Wiadomości</h2>
              
              <div className="space-y-4">
                {messagesList.map((msg) => (
                  <div key={msg.id} className="glass-card p-6 rounded-sm space-y-4 border-l-4 border-l-brand-gold bg-brand-black/20">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-2 border-b border-brand-gray-dark/50">
                      <div>
                        <span className="text-sm font-bold text-white">{msg.name}</span>
                        <span className="ml-2 text-xs bg-brand-gold/10 border border-brand-gold/30 px-2 py-0.5 rounded-sm text-brand-gold uppercase tracking-wider font-bold">
                          {msg.eventType === 'urodziny' ? 'Urodziny' : msg.eventType === 'grupowa' ? 'Oferta Grupowa' : 'Kontakt'}
                        </span>
                      </div>
                      <span className="text-[10px] text-brand-gray uppercase">
                        {new Date(msg.createdAt).toLocaleString('pl-PL')}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-brand-gray">
                      <div>
                        <span className="font-bold text-white uppercase block text-[9px] tracking-wider mb-0.5">E-mail</span>
                        <a href={`mailto:${msg.email}`} className="hover:text-brand-gold transition-colors">{msg.email}</a>
                      </div>
                      {msg.phone && (
                        <div>
                          <span className="font-bold text-white uppercase block text-[9px] tracking-wider mb-0.5">Telefon</span>
                          <a href={`tel:${msg.phone}`} className="hover:text-brand-gold transition-colors">{msg.phone}</a>
                        </div>
                      )}
                      {msg.eventDate && (
                        <div>
                          <span className="font-bold text-white uppercase block text-[9px] tracking-wider mb-0.5">Planowana Data</span>
                          <span className="text-white font-bold">{msg.eventDate}</span>
                        </div>
                      )}
                      {msg.guestsCount !== null && msg.guestsCount !== undefined && (
                        <div>
                          <span className="font-bold text-white uppercase block text-[9px] tracking-wider mb-0.5">Liczba Gości</span>
                          <span className="text-white font-bold">{msg.guestsCount} osób</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-brand-black/60 p-4 border border-brand-gold/5 rounded-sm">
                      <span className="font-bold text-brand-gold uppercase block text-[9px] tracking-wider mb-2">Treść wiadomości:</span>
                      <p className="text-sm text-white leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                    </div>
                  </div>
                ))}

                {messagesList.length === 0 && (
                  <div className="text-center text-sm text-brand-gray py-12 glass-card rounded-sm">
                    Brak nowych wiadomości w bazie.
                  </div>
                )}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Manual Voucher Generation Modal */}
      {isVoucherModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-brand-black/70 backdrop-blur-sm" onClick={() => !modalLoading && setIsVoucherModalOpen(false)}></div>
          
          {/* Modal Panel */}
          <div className="relative bg-brand-black border border-brand-gold/15 p-6 rounded-sm w-full max-w-md mx-4 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-brand-gray-dark pb-3">
              <h3 className="font-display font-black text-lg uppercase text-white flex items-center gap-1.5">
                <Plus className="h-5 w-5 text-brand-gold" /> Generuj Voucher
              </h3>
              <button onClick={() => !modalLoading && setIsVoucherModalOpen(false)} className="text-brand-gray hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            {createdCode ? (
              <div className="text-center p-6 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 p-3 rounded-full text-green-400 w-fit mx-auto animate-pulse">
                  <ShieldCheck className="h-12 w-12" />
                </div>
                <h4 className="font-display font-black text-xl text-green-400 uppercase">Wygenerowano!</h4>
                <p className="text-xs text-brand-gray">
                  Rekord został zapisany w bazie, a voucher PDF wysłano do klienta.
                </p>
                <div className="font-mono text-2xl font-black text-brand-gold bg-brand-dark p-3 border border-brand-gold/15 rounded-sm">
                  {createdCode}
                </div>
              </div>
            ) : (
              <form onSubmit={handleManualVoucherSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-brand-gray uppercase">Pakiet / Usługa</label>
                  <select
                    value={selectedPkgId}
                    onChange={(e) => setSelectedPkgId(e.target.value)}
                    className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                  >
                    {PACKAGES.map(p => (
                      <option key={p.id} value={p.id}>{p.name} - {p.price} PLN</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-brand-gray uppercase">Nabywca (Imię i Nazwisko)</label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="np. Jan Kowalski"
                    className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-brand-gray uppercase">E-mail nabywcy (Wyślemy tam PDF)</label>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="np. jan@poczta.com"
                    className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-brand-gray uppercase">Obdarowany (Opcjonalnie)</label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="np. Anna Kowalska"
                    className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-brand-gray uppercase">Dedykacja (Opcjonalnie)</label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Życzenia na voucherze..."
                    className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={modalLoading}
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-display font-black uppercase text-xs tracking-wider py-3.5 rounded-sm transform -skew-x-6 hover:scale-105 active:scale-95 transition-all shadow-glow-gold flex items-center justify-center gap-1 cursor-pointer disabled:bg-brand-gray-dark"
                >
                  {modalLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Generuj i Wyślij Voucher'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
