import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { SITE } from '@/lib/site'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: SITE.fullTitle,
  description: SITE.description,
  openGraph: {
    title: SITE.fullTitle,
    description: SITE.description,
    url: SITE.domain,
    siteName: `${SITE.name} — ${SITE.tagline}`,
    locale: 'es_DO',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-DO" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans antialiased selection:bg-forest/15 selection:text-forest">
        {children}
      </body>
    </html>
  )
}
