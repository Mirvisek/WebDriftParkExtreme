import Link from 'next/link'
import { Trophy, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react'

// Custom TikTok icon since Lucide doesn't have it by default
const TikTokIcon = () => (
  <svg 
    className="h-5 w-5 fill-current" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.5-4.09-1.31-.07 3.51-.03 7.02-.05 10.53-.06 1.78-.63 3.63-1.92 4.88-1.46 1.48-3.69 2.11-5.74 1.83-2.73-.34-5.1-2.45-5.63-5.15-.65-3.08 1.05-6.49 4.14-7.23.86-.21 1.77-.2 2.64-.04V17.1c-.69-.14-1.45-.11-2.11.13-1.12.38-1.85 1.54-1.74 2.73.1 1.17.98 2.16 2.13 2.37 1.34.25 2.8-.57 3.19-1.88.16-.54.14-1.12.14-1.68V.02h-3.67z"/>
  </svg>
)

interface FooterProps {
  phone?: string
  email?: string
  address?: string
  facebook?: string
  instagram?: string
  tiktok?: string
}

export default function Footer({
  phone = '+48 123 456 789',
  email = 'kontakt@driftparkextreme.pl',
  address = 'ul. Wyścigowa 99, 00-001 Warszawa',
  facebook = 'https://facebook.com',
  instagram = 'https://instagram.com',
  tiktok = 'https://tiktok.com',
}: FooterProps) {
  // Split address by newline or comma to render with a line break
  const addressLines = address.includes('\n')
    ? address.split('\n')
    : address.includes(', ')
    ? address.split(', ')
    : [address]

  return (
    <footer className="bg-brand-black border-t border-brand-gold/10 mt-auto">
      {/* Dynamic top divider stripe */}
      <div className="h-1 racing-stripes w-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand & Desc */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-brand-gold text-brand-black p-2 rounded-sm transform -skew-x-12">
                <Trophy className="h-5 w-5" />
              </div>
              <span className="font-display font-black text-lg tracking-tighter uppercase">
                Drift Park <span className="text-brand-gold">Extreme</span>
              </span>
            </Link>
            <p className="text-sm text-brand-gray">
              Najlepszy halowy tor driftowy w Polsce. Poczuj prędkość, adrenalinę i pełną jazdę bokiem w bezpiecznych warunkach.
            </p>
            {/* Social icons */}
            <div className="flex gap-4 pt-2">
              {facebook && (
                <a 
                  href={facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brand-gray hover:text-brand-gold transition-colors bg-brand-dark p-2 rounded-sm"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {instagram && (
                <a 
                  href={instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brand-gray hover:text-brand-gold transition-colors bg-brand-dark p-2 rounded-sm"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {tiktok && (
                <a 
                  href={tiktok} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brand-gray hover:text-brand-gold transition-colors bg-brand-dark p-2 rounded-sm flex items-center justify-center"
                >
                  <TikTokIcon />
                </a>
              )}
            </div>
          </div>
 
          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-black uppercase text-brand-gold text-sm tracking-wider mb-4">
              Nawigacja
            </h4>
            <ul className="space-y-2 text-sm text-brand-gray">
              <li>
                <Link href="/#about-us" className="hover:text-white transition-colors">O nas</Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">Cennik i Godziny</Link>
              </li>
              <li>
                <Link href="/#news" className="hover:text-white transition-colors">Aktualności</Link>
              </li>
              <li>
                <Link href="/kup-voucher" className="hover:text-white transition-colors font-semibold text-brand-gold">Kup Voucher Online</Link>
              </li>
            </ul>
          </div>
 
          {/* Column 3: Contact */}
          <div>
            <h4 className="font-display font-black uppercase text-brand-gold text-sm tracking-wider mb-4">
              Kontakt
            </h4>
            <ul className="space-y-3 text-sm text-brand-gray">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-brand-gold shrink-0" />
                <span>
                  {addressLines.map((line, idx) => (
                    <span key={idx}>
                      {line}
                      {idx < addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-brand-gold shrink-0" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-brand-gold shrink-0" />
                <span>{email}</span>
              </li>
            </ul>
          </div>
 
          {/* Column 4: Hours */}
          <div>
            <h4 className="font-display font-black uppercase text-brand-gold text-sm tracking-wider mb-4">
              Godziny Otwarcia
            </h4>
            <ul className="space-y-2 text-sm text-brand-gray">
              <li className="flex justify-between border-b border-brand-gray-dark pb-1">
                <span>Pon - Czw:</span>
                <span>14:00 - 21:00</span>
              </li>
              <li className="flex justify-between border-b border-brand-gray-dark pb-1">
                <span>Piątek:</span>
                <span>14:00 - 23:00</span>
              </li>
              <li className="flex justify-between border-b border-brand-gray-dark pb-1">
                <span>Sobota:</span>
                <span>11:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Niedziela:</span>
                <span>11:00 - 21:00</span>
              </li>
            </ul>
          </div>
        </div>
 
        <div className="border-t border-brand-gray-dark mt-12 pt-6 text-center text-xs text-brand-gray">
          <p>&copy; {new Date().getFullYear()} Drift Park Extreme. Wszelkie prawa zastrzeżone. Strona stworzona na MariaDB/Postgres & Next.js.</p>
        </div>
      </div>
    </footer>
  )
}
