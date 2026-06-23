import type { Metadata } from 'next'
import { Montserrat, Inter } from 'next/font/google'
import '../globals.css' // Import global CSS

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-montserrat',
  weight: ['400', '600', '700', '900'],
})

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Drift Park Extreme | Poczuj adrenalinę',
  description: 'Profesjonalny tor driftowy, szkolenia indywidualne i vouchery upominkowe online. Poczuj jazdę bokiem pod okiem mistrzów!',
  metadataBase: new URL('https://driftparkextreme.pl'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-brand-dark text-white">
        {children}
      </body>
    </html>
  )
}
