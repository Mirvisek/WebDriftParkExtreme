'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Trophy, ShieldAlert, Key, Loader2, ArrowRight } from 'lucide-react'

export default function StaffLoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/staff/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      const data = await response.json()

      if (response.ok) {
        // Redirect to scanner page
        router.push('/staff/scan')
      } else {
        setError(data.error || 'Błąd logowania.')
        setIsLoading(false)
      }
    } catch (err) {
      setError('Błąd połączenia z serwerem.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col justify-center items-center px-4 relative">
      <div className="absolute inset-0 racing-stripes-subtle opacity-10 pointer-events-none"></div>

      <div className="max-w-md w-full glass-card p-8 rounded-sm space-y-8 relative z-10 border-t-4 border-t-brand-gold">
        {/* Logo */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 group justify-center">
            <div className="bg-brand-gold text-brand-black p-2 rounded-sm transform -skew-x-12">
              <Trophy className="h-6 w-6" />
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase text-white">
              Drift Park <span className="text-brand-gold">Staff</span>
            </span>
          </Link>
          <h2 className="text-sm uppercase tracking-widest text-brand-gray">Panel Weryfikacji Voucherów</h2>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-sm text-sm flex items-start gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider block"> Hasło Dostępu Pracownika </label>
            <div className="relative">
              <Key className="absolute left-3 top-3 h-5 w-5 text-brand-gray-dark" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wpisz hasło dostępu (np. drift2026)"
                disabled={isLoading}
                className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-brand-gold hover:bg-brand-gold/90 disabled:bg-brand-gray-dark disabled:text-brand-gray text-brand-black font-display font-black uppercase py-4 rounded-sm transform -skew-x-6 hover:scale-105 active:scale-95 transition-all shadow-glow-gold flex items-center justify-center gap-2 cursor-pointer disabled:scale-100 disabled:shadow-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" /> Logowanie...
              </>
            ) : (
              <>
                Zaloguj Panel <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
      </div>

      <Link href="/" className="text-xs text-brand-gray hover:text-brand-gold mt-8 transition-colors">
        &laquo; Powrót do strony głównej
      </Link>
    </div>
  )
}
