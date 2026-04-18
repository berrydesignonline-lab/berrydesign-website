import type { Metadata } from 'next'
import { Manrope, Bodoni_Moda } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-satoshi',
  display: 'swap',
})

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  variable: '--font-clash',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://berrydesign.online'),
  title: {
    default: 'BerryDesign | Web Design Agency',
    template: '%s | BerryDesign',
  },
  description:
    'Professional web design and development agency specializing in Next.js, React, and modern web technologies.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://berrydesign.online',
    siteName: 'BerryDesign',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${bodoni.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased">
        {/* Page Loader */}
        <div id="page-loader" aria-hidden="true">
          <div className="loader"></div>
        </div>

        {children}
        <Analytics />
      </body>
    </html>
  )
}
