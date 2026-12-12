import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import SocialSidebar from '@/components/SocialSidebar'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Nicolás Palavecino — Director de TI',
    template: '%s · Nicolás Palavecino',
  },
  description:
    'Construyendo plataformas confiables, equipos de alto rendimiento y el futuro del liderazgo tecnológico.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://nmpalavecinov.com',
    siteName: 'Nicolás Palavecino',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nmpalavecino',
  },
  alternates: {
    types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Nicolás Palavecino — RSS' }] },
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://nmpalavecinov.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased`}>
        <SocialSidebar />
        {children}
      </body>
    </html>
  )
}
