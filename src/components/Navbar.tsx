'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Trophy, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-brand-black/90 backdrop-blur-md border-b border-brand-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-brand-gold text-brand-black p-2 rounded-sm transform -skew-x-12 group-hover:bg-brand-gold/90 transition-colors">
              <Trophy className="h-6 w-6" />
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase text-white">
              Drift Park <span className="text-brand-gold group-hover:text-brand-gold/90 transition-colors">Extreme</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors">
              Start
            </Link>
            <Link href="/o-nas" className="text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors">
              O nas
            </Link>
            
            {/* Dropdown Cennik */}
            <div 
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors outline-none cursor-pointer">
                Cennik <ChevronDown className="h-4 w-4" />
              </button>
              
              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-sm bg-brand-dark border border-brand-gold/15 shadow-2xl py-2 z-50 glass-card">
                  <Link 
                    href="/#cennik-indywidualne"
                    className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold hover:bg-brand-black/40 transition-colors"
                  >
                    Przejazdy indywidualne
                  </Link>
                  <Link 
                    href="/#cennik-grupy-male"
                    className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold hover:bg-brand-black/40 transition-colors"
                  >
                    Grupy do 5 osób
                  </Link>
                  <Link 
                    href="/oferta-grupowa"
                    className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold hover:bg-brand-black/40 transition-colors"
                  >
                    Grupy pow. 10 osób
                  </Link>
                </div>
              )}
            </div>

            <Link href="/urodziny" className="text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors">
              Urodziny
            </Link>
            <Link href="/#galeria" className="text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors">
              Galeria
            </Link>
            <Link href="/#contact" className="text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors">
              Kontakt
            </Link>
            <Link 
              href="/kup-voucher" 
              className="bg-brand-red text-white hover:bg-brand-red/90 font-display font-black uppercase px-6 py-3 rounded-sm transform -skew-x-12 hover:scale-105 active:scale-95 transition-all shadow-glow-red text-sm tracking-wider"
            >
              Kup Voucher
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-gray hover:text-brand-gold focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-brand-black border-b border-white/5">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-md text-base font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
            >
              Start
            </Link>
            <Link
              href="/o-nas"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-md text-base font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
            >
              O nas
            </Link>
            
            {/* Mobile Dropdown expand */}
            <div className="px-3 py-1 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Cennik</span>
              <div className="pl-3 flex flex-col gap-1 border-l border-brand-gold/20">
                <Link
                  href="/#cennik-indywidualne"
                  onClick={() => setIsOpen(false)}
                  className="py-1.5 text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
                >
                  Przejazdy indywidualne
                </Link>
                <Link
                  href="/#cennik-grupy-male"
                  onClick={() => setIsOpen(false)}
                  className="py-1.5 text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
                >
                  Grupy do 5 osób
                </Link>
                <Link
                  href="/oferta-grupowa"
                  onClick={() => setIsOpen(false)}
                  className="py-1.5 text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
                >
                  Grupy pow. 10 osób
                </Link>
              </div>
            </div>

            <Link
              href="/urodziny"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-md text-base font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
            >
              Urodziny
            </Link>
            <Link
              href="/#galeria"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-md text-base font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
            >
              Galeria
            </Link>
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-md text-base font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-gold transition-colors"
            >
              Kontakt
            </Link>
            <Link
              href="/kup-voucher"
              onClick={() => setIsOpen(false)}
              className="bg-brand-red text-white hover:bg-brand-red/95 text-center font-display font-black uppercase py-3 rounded-sm mx-3 transform -skew-x-12 shadow-glow-red"
            >
              Kup Voucher
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
