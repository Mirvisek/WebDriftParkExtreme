'use client'

import { useState } from 'react'
import { submitContactForm } from '@/app/actions/contact'
import { Send, Loader2, CheckCircle, AlertTriangle } from 'lucide-react'

interface DynamicContactFormProps {
  eventType: 'grupowa' | 'urodziny'
}

export default function DynamicContactForm({ eventType }: DynamicContactFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [guestsCount, setGuestsCount] = useState('')
  const [message, setMessage] = useState('')
  
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const res = await submitContactForm({
        name,
        email,
        phone,
        eventType,
        message,
        eventDate: eventDate || undefined,
        guestsCount: guestsCount ? parseInt(guestsCount, 10) : undefined,
      })

      if (res.success) {
        setSuccess(true)
        setName('')
        setEmail('')
        setPhone('')
        setEventDate('')
        setGuestsCount('')
        setMessage('')
      } else {
        setError(res.error || 'Wystąpił błąd podczas wysyłania formularza.')
      }
    } catch (err) {
      setError('Wystąpił nieoczekiwany błąd. Spróbuj ponownie później.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card p-6 md:p-8 rounded-sm relative border-r-4 border-r-brand-gold bg-brand-dark">
      <div className="absolute top-0 right-0 racing-stripes w-16 h-2"></div>
      
      {success ? (
        <div className="text-center py-8 space-y-4">
          <CheckCircle className="h-16 w-16 text-green-400 mx-auto animate-bounce" />
          <h3 className="font-display font-black text-xl text-white uppercase">Wiadomość Wysłana!</h3>
          <p className="text-sm text-brand-gray max-w-md mx-auto">
            Dziękujemy za kontakt. Zapisaliśmy Twoje zapytanie. Nasz zespół skontaktuje się z Tobą telefonicznie lub mailowo w ciągu 2 godzin w celu ustalenia szczegółów.
          </p>
          <button 
            type="button" 
            onClick={() => setSuccess(false)}
            className="mt-4 border border-brand-gold/50 hover:border-brand-gold text-brand-gold text-xs uppercase tracking-wider px-6 py-2 rounded-sm transition-all hover:bg-brand-gold/5"
          >
            Wyślij kolejną
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="font-display font-black text-xl uppercase tracking-tight text-white mb-2">
            {eventType === 'urodziny' ? 'Zaplanuj Urodziny Extreme' : 'Skonfiguruj Event Grupowy'}
          </h3>
          <p className="text-xs text-brand-gray">
            Wypełnij poniższe dane. Przygotujemy dla Ciebie indywidualną ofertę dostosowaną do budżetu i liczby uczestników.
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-sm text-xs text-red-400 flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold">Imię i nazwisko *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                placeholder="Jan Kowalski"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold">Adres e-mail *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                placeholder="twoj@email.pl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold">Numer telefonu</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                placeholder="+48 123 456 789"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold">Proponowana data</label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold">Szacowana liczba osób</label>
              <input
                type="number"
                min="1"
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
                className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors"
                placeholder="np. 15"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold">Szczegóły / Wymagania specjalne *</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-brand-black border border-brand-gray-dark focus:border-brand-gold rounded-sm px-3 py-2 text-white text-sm outline-none transition-colors resize-none"
              placeholder={eventType === 'urodziny' 
                ? 'Napisz ile lat kończy solenizant, czy potrzebujesz cateringu / tortu oraz jakie pakiety przejazdów Cię interesują...' 
                : 'Napisz jaki budżet planujesz na osobę, czy w grę wchodzą jazdy szkoleniowe, drift taxi dla każdego oraz catering w strefie VIP...'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-gold text-brand-black hover:bg-brand-gold/90 disabled:opacity-50 font-display font-black uppercase text-xs tracking-wider py-3.5 rounded-sm transform -skew-x-6 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-glow-gold cursor-pointer"
          >
            {loading ? (
              <>
                Wysyłanie... <Loader2 className="h-4 w-4 animate-spin" />
              </>
            ) : (
              <>
                Prześlij Zapytanie Rezerwacyjne <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}
