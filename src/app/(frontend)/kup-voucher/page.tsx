'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Trophy, ArrowLeft, X, Mail, User, MessageSquare, Zap, Loader2, Sparkles } from 'lucide-react'

// Same packages from CMS configurations
const PACKAGES = [
  {
    id: 'drift_taxi_150',
    name: 'Drift Taxi',
    price: 150,
    duration: '3 okrążenia',
    description: 'Przejazd na fotelu pasażera z licencjonowanym kierowcą driftowym.',
    benefits: ['Gwarancja ekstremalnych przeciążeń', 'Dostęp do strefy serwisowej', 'Pamiątkowa wlepka'],
  },
  {
    id: 'co_drive_250',
    name: 'Co-Drive',
    price: 250,
    duration: '5 okrążeń',
    description: 'Poczuj pełną kontrolę. 5 okrążeń na torze, w tym podstawowy instruktarz.',
    benefits: ['Szkolenie z inicjacji poślizgu', 'Kask i kominiarka w cenie', 'Certyfikat ukończenia'],
  },
  {
    id: 'individual_1h_500',
    name: 'Szkolenie Indywidualne',
    price: 500,
    duration: '1 godzina',
    description: 'Indywidualny trening 1-na-1 z licencjonowanym instruktorem.',
    benefits: ['Trening na wyłączność', 'Analiza telemetrii i toru jazdy', 'Dobór auta pod preferencje'],
  },
  {
    id: 'extreme_800',
    name: 'Pakiet Extreme',
    price: 800,
    duration: 'Cały dzień',
    description: 'Najbardziej ekstremalne przeżycie. Przejazdy różnymi samochodami.',
    benefits: ['Jazda wieloma autami driftowymi', 'Wstęp do strefy VIP', 'Pakiet wideo z kamer GoPro gratis'],
  },
  {
    id: 'value_100',
    name: 'Voucher Kwotowy 100 zł',
    price: 100,
    duration: 'Kwotowy',
    description: 'Do wykorzystania na dowolne usługi na torze Drift Park Extreme.',
    benefits: ['Ważność 12 miesięcy', 'Możliwość łączenia voucherów', 'Dowolny termin realizacji'],
    isCash: true,
  },
  {
    id: 'value_200',
    name: 'Voucher Kwotowy 200 zł',
    price: 200,
    duration: 'Kwotowy',
    description: 'Do wykorzystania na dowolne usługi na torze Drift Park Extreme.',
    benefits: ['Ważność 12 miesięcy', 'Możliwość łączenia voucherów', 'Dowolny termin realizacji'],
    isCash: true,
  },
  {
    id: 'value_500',
    name: 'Voucher Kwotowy 500 zł',
    price: 500,
    duration: 'Kwotowy',
    description: 'Do wykorzystania na dowolne usługi na torze Drift Park Extreme.',
    benefits: ['Ważność 12 miesięcy', 'Możliwość łączenia voucherów', 'Dowolny termin realizacji'],
    isCash: true,
  },
]

export default function BuyVoucherPage() {
  const [selectedPkg, setSelectedPkg] = useState<typeof PACKAGES[0] | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  // Form State
  const [buyerName, setBuyerName] = useState('')
  const [buyerEmail, setBuyerEmail] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [message, setMessage] = useState('')

  const handleSelectPackage = (pkg: typeof PACKAGES[0]) => {
    setSelectedPkg(pkg)
    setIsDrawerOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPkg || !buyerName || !buyerEmail) return

    setIsLoading(true)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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

      if (data.url) {
        // Redirect to Stripe Checkout Session
        window.location.href = data.url
      } else {
        alert('Wystąpił błąd podczas tworzenia sesji płatności: ' + (data.error || 'Spróbuj ponownie.'))
        setIsLoading(false)
      }
    } catch (err) {
      console.error(err)
      alert('Nie udało się połączyć z bramką płatności. Spróbuj ponownie później.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      {/* Header */}
      <header className="bg-brand-black border-b border-brand-gold/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group text-brand-gray hover:text-white transition-colors">
            <ArrowLeft className="h-5 w-5" /> <span>Powrót do strony głównej</span>
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-brand-gold text-brand-black p-1.5 rounded-sm transform -skew-x-12">
              <Trophy className="h-5 w-5" />
            </div>
            <span className="font-display font-black text-lg tracking-tighter uppercase">
              Drift Park <span className="text-brand-gold">Extreme</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 px-4 py-2 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="h-4 w-4" /> Automatyczna dostawa PDF na e-mail w 60s
          </div>
          <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight">
            Wybierz Swój <span className="text-brand-gold">Voucher</span>
          </h1>
          <p className="text-brand-gray max-w-xl mx-auto">
            Wybierz pakiet przejazdowy lub voucher kwotowy, uzupełnij dedykację, opłać przez BLIK/kartę i otrzymaj gotowy plik PDF z kodem QR do wydruku.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`glass-card p-8 rounded-sm flex flex-col justify-between group relative overflow-hidden ${
                pkg.isCash ? 'border-dashed' : ''
              }`}
            >
              {!pkg.isCash && (
                <div className="absolute top-0 right-0 bg-brand-gold text-brand-black px-4 py-1 text-[10px] font-black uppercase tracking-wider transform translate-x-6 translate-y-3 rotate-45">
                  Best Seller
                </div>
              )}
              
              <div className="space-y-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-brand-gold font-bold mb-1">
                    {pkg.duration}
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase text-white group-hover:text-brand-gold transition-colors">
                    {pkg.name}
                  </h3>
                </div>
                <p className="text-sm text-brand-gray leading-relaxed">
                  {pkg.description}
                </p>
                <ul className="space-y-2.5 pt-2 text-xs font-semibold">
                  {pkg.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-white/90">
                      <Zap className="h-4 w-4 text-brand-gold shrink-0" /> {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-brand-gray-dark/30 flex items-end justify-between">
                <div>
                  <span className="text-[10px] uppercase text-brand-gray tracking-widest block">Wartość:</span>
                  <div className="text-3xl font-display font-black text-white">
                    {pkg.price} <span className="text-base font-bold text-brand-gold">PLN</span>
                  </div>
                </div>
                <button
                  onClick={() => handleSelectPackage(pkg)}
                  className="bg-brand-red hover:bg-brand-red/90 text-white font-display font-black uppercase text-xs tracking-wider px-5 py-3 rounded-sm transform -skew-x-12 transition-all hover:scale-105 shadow-glow-red cursor-pointer"
                >
                  Kup Teraz
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-brand-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => !isLoading && setIsDrawerOpen(false)}
          ></div>

          {/* Drawer Panel */}
          <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
            <div className="w-screen max-w-md bg-brand-black border-l border-brand-gold/15 flex flex-col justify-between shadow-2xl relative">
              
              {/* Header */}
              <div className="p-6 border-b border-brand-gold/10 flex items-center justify-between bg-brand-dark">
                <div>
                  <span className="text-xs uppercase text-brand-gold font-bold block mb-0.5">Konfigurator Vouchera</span>
                  <h3 className="font-display font-black text-lg uppercase text-white">
                    {selectedPkg?.name} ({selectedPkg?.price} PLN)
                  </h3>
                </div>
                <button 
                  onClick={() => !isLoading && setIsDrawerOpen(false)}
                  disabled={isLoading}
                  className="text-brand-gray hover:text-white disabled:opacity-50"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-6 space-y-6">
                
                {/* Section 1: Buyer Data */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider border-b border-brand-gray-dark pb-1">
                    1. Twoje Dane (Do wysyłki)
                  </h4>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-gray uppercase">Imię i Nazwisko</label>
                    <div className="relative">
                       <User className="absolute left-3 top-3 h-5 w-5 text-brand-gray-dark" />
                      <input 
                        type="text" 
                        required 
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="np. Jan Kowalski" 
                        disabled={isLoading}
                        className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-gray uppercase">Adres E-mail</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-brand-gray-dark" />
                      <input 
                        type="email" 
                        required 
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                        placeholder="np. jan.kowalski@email.com" 
                        disabled={isLoading}
                        className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Personalization (Optional) */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider border-b border-brand-gray-dark pb-1">
                    2. Personalizacja (Opcjonalnie)
                  </h4>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-gray uppercase">Dla kogo (Imię i Nazwisko obdarowanego)</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-brand-gray-dark" />
                      <input 
                        type="text" 
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="np. Anna Kowalska" 
                        disabled={isLoading}
                        className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-gray uppercase">Wiadomość / Dedykacja (Pojawi się na PDF)</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-brand-gray-dark" />
                      <textarea 
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="np. Wszystkiego najlepszego z okazji urodzin! Poczuj jazdę bokiem!" 
                        disabled={isLoading}
                        className="w-full bg-brand-dark border border-brand-gray-dark focus:border-brand-gold rounded-sm py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-brand-gold/5 border border-brand-gold/20 p-4 rounded-sm text-xs text-brand-gray space-y-1">
                  <span className="font-bold text-white uppercase block">Ważne info:</span>
                  Voucher zostanie wysłany w formie pliku PDF na podany adres e-mail natychmiast po udanej płatności. Będzie on zawierał unikalny kod QR upoważniający do wjazdu na tor.
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-brand-red hover:bg-brand-red/90 disabled:bg-brand-gray-dark disabled:text-brand-gray text-white font-display font-black uppercase py-4 rounded-sm transform -skew-x-6 hover:scale-105 active:scale-95 transition-all shadow-glow-red flex items-center justify-center gap-2 cursor-pointer disabled:scale-100 disabled:shadow-none"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Procesowanie...
                    </>
                  ) : (
                    <>
                      Opłać i Odbierz Voucher <Zap className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
