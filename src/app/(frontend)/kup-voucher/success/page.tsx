'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Trophy, CheckCircle, Mail, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react'
import { Suspense } from 'react'

function SuccessPageContent() {
  const searchParams = useSearchParams()
  const code = searchParams.get('code') || 'DPE-MOCK-CODE'
  const email = searchParams.get('email') || 'twoj-email@domena.com'
  const previewUrl = searchParams.get('previewUrl') || ''

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-full text-green-400 animate-bounce">
          <CheckCircle className="h-16 w-16" />
        </div>
      </div>

      {/* Message */}
      <div className="space-y-3">
        <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight">
          Płatność <span className="text-brand-gold">Zatwierdzona!</span>
        </h1>
        <p className="text-brand-gray text-lg">
          Twój voucher został wygenerowany pomyślnie i wysłany na podany adres e-mail:
        </p>
        <div className="font-bold text-white text-lg flex items-center justify-center gap-2">
          <Mail className="h-5 w-5 text-brand-gold" /> {email}
        </div>
      </div>

      {/* Code Box */}
      <div className="bg-brand-black border border-brand-gold/20 p-6 rounded-sm space-y-2">
        <span className="text-xs uppercase text-brand-gray tracking-widest font-semibold block">Twój unikalny kod vouchera:</span>
        <div className="font-display font-black text-3xl md:text-4xl text-brand-gold tracking-wider select-all">
          {code}
        </div>
        <p className="text-xs text-brand-gray pt-1">
          Zapisz ten kod lub pobierz załącznik PDF ze swojej skrzynki e-mail.
        </p>
      </div>

      {/* Developer Mock Email Bypass Note */}
      {previewUrl && (
        <div className="bg-brand-gold/5 border-2 border-brand-gold/30 p-6 rounded-sm text-left space-y-4">
          <h4 className="font-display font-black text-sm uppercase text-brand-gold flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 shrink-0 text-brand-gold" /> Tryb Testowy Dewelopera
          </h4>
          <p className="text-xs text-brand-gray leading-relaxed">
            Wykryto brak konfiguracji Stripe. Płatność została zasymulowana, a wiadomość e-mail z voucherem PDF została wysłana na wirtualną skrzynkę **Ethereal Email**. Możesz zobaczyć dokładnie co zostało wysłane i pobrać PDF klikając w poniższy link:
          </p>
          <div>
            <a 
              href={previewUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-display font-black uppercase text-xs tracking-wider px-5 py-3 rounded-sm transform -skew-x-12 transition-all shadow-glow-gold"
            >
              Podgląd E-mail & PDF <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          href="/" 
          className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-display font-black uppercase px-6 py-4 rounded-sm transform -skew-x-12 transition-all shadow-glow-gold flex items-center justify-center gap-2"
        >
          Powrót na Tor <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      {/* Header */}
      <header className="bg-brand-black border-b border-brand-gold/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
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
      <main className="flex-grow flex items-center justify-center py-16 px-4">
        <Suspense fallback={<div className="text-white text-center">Ładowanie...</div>}>
          <SuccessPageContent />
        </Suspense>
      </main>
    </div>
  )
}
