'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Trophy, LogOut, CheckCircle2, AlertTriangle, ShieldX, Key, ClipboardList, Loader2, ArrowRight } from 'lucide-react'

// Import QrScanner dynamically to bypass SSR issues (browser mediaDevices only)
const QrScanner = dynamic(() => import('@/components/QrScanner'), { ssr: false })

function ScanPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [realizeLoading, setRealizeLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  
  // Scanned voucher details
  const [voucher, setVoucher] = useState<{
    code: string
    serviceType: string
    amount: number
    buyerName: string
    buyerEmail: string
    recipientName?: string
    message?: string
    isRealized: boolean
    realizedAt?: string
    purchaseDate: string
    expiryDate: string
  } | null>(null)

  // Verify code from input or scanner
  const handleVerify = async (codeToVerify: string) => {
    if (!codeToVerify) return
    
    setLoading(true)
    setError('')
    setSuccessMsg('')
    setVoucher(null)

    try {
      const response = await fetch(`/api/vouchers/${codeToVerify.trim().toUpperCase()}`)
      const data = await response.json()

      if (response.ok) {
        setVoucher(data)
        setCode(data.code)
      } else if (response.status === 401) {
        // Auth failed, redirect to login
        router.push('/staff/login')
      } else {
        setError(data.error || 'Błąd podczas weryfikacji kodu.')
      }
    } catch (err) {
      setError('Błąd połączenia z bazą danych.')
    } finally {
      setLoading(false)
    }
  }

  // Mark voucher as realized
  const handleRealize = async () => {
    if (!voucher) return
    
    setRealizeLoading(true)
    setError('')
    
    try {
      const response = await fetch(`/api/vouchers/${voucher.code}/realize`, {
        method: 'POST',
      })
      const data = await response.json()

      if (response.ok) {
        setVoucher((prev) => prev ? { ...prev, isRealized: true, realizedAt: data.realizedAt } : null)
        setSuccessMsg('Voucher został pomyślnie oznaczony jako ZREALIZOWANY!')
      } else {
        setError(data.error || 'Nie udało się zrealizować vouchera.')
      }
    } catch (err) {
      setError('Błąd serwera podczas realizacji.')
    } finally {
      setRealizeLoading(false)
    }
  }

  // Logout staff session
  const handleLogout = async () => {
    try {
      await fetch('/api/staff/logout', { method: 'POST' })
      router.push('/staff/login')
    } catch (e) {
      router.push('/staff/login')
    }
  }

  // Trigger verify on load if "code" exists in URL search params
  useEffect(() => {
    const urlCode = searchParams.get('code')
    if (urlCode) {
      setCode(urlCode)
      handleVerify(urlCode)
    }
  }, [searchParams])

  return (
    <div className="max-w-md w-full mx-auto space-y-6">
      {/* Header Info */}
      <div className="flex justify-between items-center bg-brand-black p-4 border border-brand-gold/10 rounded-sm">
        <div className="flex items-center gap-2">
          <div className="bg-brand-gold text-brand-black p-1.5 rounded-sm transform -skew-x-12">
            <Trophy className="h-4 w-4" />
          </div>
          <span className="font-display font-black text-sm uppercase text-white">
            Drift Park <span className="text-brand-gold">Staff</span>
          </span>
        </div>
        
        <button 
          onClick={handleLogout}
          className="text-xs text-brand-gray hover:text-brand-gold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <LogOut className="h-4 w-4" /> Wyloguj
        </button>
      </div>

      {/* QR Scanner Component */}
      <div className="glass-card p-6 rounded-sm space-y-4">
        <h3 className="font-display font-black text-sm uppercase text-white tracking-wider border-b border-brand-gray-dark pb-2">
          Skanuj Kod QR Vouchera
        </h3>
        <QrScanner onScanSuccess={(scannedText) => handleVerify(scannedText)} />
      </div>

      {/* Manual Input Block */}
      <div className="glass-card p-6 rounded-sm space-y-4">
        <h3 className="font-display font-black text-sm uppercase text-white tracking-wider border-b border-brand-gray-dark pb-2">
          Weryfikacja Ręczna
        </h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Wpisz kod (np. DPE-XXXX-XXXX)"
            className="flex-grow bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
          />
          <button
            onClick={() => handleVerify(code)}
            disabled={loading}
            className="bg-brand-gold hover:bg-brand-gold/90 disabled:bg-brand-gray-dark disabled:text-brand-gray text-brand-black font-display font-black uppercase text-xs tracking-wider px-4 py-2.5 rounded-sm transform -skew-x-12 transition-all cursor-pointer shrink-0"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sprawdź'}
          </button>
        </div>
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="glass-card p-8 rounded-sm text-center text-brand-gray flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-brand-gold" />
          <p className="text-sm">Pobieranie szczegółów z bazy danych...</p>
        </div>
      )}

      {/* Error alert */}
      {error && !loading && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-sm text-sm flex items-start gap-2.5">
          <ShieldX className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Success realization alert */}
      {successMsg && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-sm text-sm flex items-start gap-2.5 font-bold">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Voucher Status Display */}
      {voucher && !loading && (
        <div 
          className={`glass-card p-6 rounded-sm space-y-6 border-l-4 ${
            voucher.isRealized 
              ? 'border-l-red-500 border-red-500/20' 
              : 'border-l-green-500 border-green-500/20'
          }`}
        >
          {/* Status Header */}
          <div className="flex justify-between items-center border-b border-brand-gray-dark/50 pb-4">
            <div>
              <span className="text-[10px] uppercase text-brand-gray tracking-widest block">Status vouchera:</span>
              <h4 className={`font-display font-black text-lg uppercase tracking-tight ${
                voucher.isRealized ? 'text-red-500' : 'text-green-400'
              }`}>
                {voucher.isRealized ? 'Zrealizowany' : 'Aktywny'}
              </h4>
            </div>
            
            <div className="text-right">
              <span className="text-[10px] uppercase text-brand-gray tracking-widest block">Kod:</span>
              <span className="font-display font-black text-brand-gold text-sm">{voucher.code}</span>
            </div>
          </div>

          {/* Details list */}
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-brand-gray-dark/20">
              <span className="text-brand-gray">Pakiet / Usługa:</span>
              <span className="font-bold text-white text-right">{voucher.serviceType.replace(/_/g, ' ').toUpperCase()}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-brand-gray-dark/20">
              <span className="text-brand-gray">Wartość:</span>
              <span className="font-bold text-brand-gold text-right">{voucher.amount} PLN</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-brand-gray-dark/20">
              <span className="text-brand-gray">Nabywca:</span>
              <span className="font-bold text-white text-right">{voucher.buyerName}</span>
            </div>
            {voucher.recipientName && (
              <div className="grid grid-cols-2 gap-2 pb-2 border-b border-brand-gray-dark/20">
                <span className="text-brand-gray">Obdarowany:</span>
                <span className="font-bold text-white text-right">{voucher.recipientName}</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-brand-gray-dark/20">
              <span className="text-brand-gray">Ważność do:</span>
              <span className="font-bold text-white text-right">{new Date(voucher.expiryDate).toLocaleDateString('pl-PL')}</span>
            </div>

            {/* If message exists */}
            {voucher.message && (
              <div className="bg-brand-black/40 p-3 border border-brand-gold/10 rounded-sm text-xs text-brand-gray italic">
                "{voucher.message}"
              </div>
            )}

            {/* If realized: show details */}
            {voucher.isRealized && voucher.realizedAt && (
              <div className="bg-red-500/5 border border-red-500/20 p-4 rounded-sm text-xs text-red-400 space-y-1">
                <div className="font-bold uppercase flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> Wykorzystany
                </div>
                <p>Data realizacji: {new Date(voucher.realizedAt).toLocaleString('pl-PL')}</p>
              </div>
            )}
          </div>

          {/* Action button if active */}
          {!voucher.isRealized && (
            <button
              onClick={handleRealize}
              disabled={realizeLoading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-brand-gray-dark disabled:text-brand-gray text-brand-black font-display font-black uppercase py-4 rounded-sm transform -skew-x-6 hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(74,222,128,0.2)] flex items-center justify-center gap-2 cursor-pointer"
            >
              {realizeLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Zapisywanie...
                </>
              ) : (
                <>
                  Zrealizuj Voucher (Oznacz w bazie) <CheckCircle2 className="h-5 w-5" />
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function ScanPage() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col justify-center py-12 px-4 relative">
      <div className="absolute inset-0 racing-stripes-subtle opacity-5 pointer-events-none"></div>
      
      <Suspense fallback={<div className="text-white text-center">Ładowanie...</div>}>
        <ScanPageContent />
      </Suspense>

      <div className="text-center mt-8">
        <Link href="/" className="text-xs text-brand-gray hover:text-brand-gold transition-colors">
          &laquo; Powrót do strony głównej
        </Link>
      </div>
    </div>
  )
}
