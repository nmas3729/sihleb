import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: 'SihleB Digital Studio',
  description: 'Professional website design and development in South Africa. We build custom business websites with hosting, technical SEO and ongoing support.',
  metadataBase: new URL('https://sihleb.co.za'),
  alternates: { canonical: 'https://sihleb.co.za' },
  keywords: ['web design South Africa', 'website design', 'web development', 'e-commerce websites', 'website hosting', 'website maintenance', 'website support'],
  openGraph: {
    title: 'SihleB Digital Studio',
    description: 'Professional website design and development in South Africa. We build custom business websites with hosting, technical SEO and ongoing support.',
    type: 'website',
    url: 'https://sihleb.co.za',
    siteName: 'SihleB Digital Studio',
    locale: 'en_ZA',
    images: [{ url: 'https://sihleb.co.za/sihleb-navbar-logo.png', alt: 'SihleB Digital Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SihleB Digital Studio',
    description: 'Professional website design and development in South Africa. We build custom business websites with hosting, technical SEO and ongoing support.',
    images: ['https://sihleb.co.za/sihleb-navbar-logo.png'],
  },
  publisher: 'NMAS INNOVATIONS (Pty) Ltd',
  other: {
    'organization': 'SihleB Digital Studio, a division of NMAS INNOVATIONS (Pty) Ltd',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080A0D',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get('x-nonce') ?? undefined

  return (
    <html lang="en-ZA" className="bg-[#f4f3ee]" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <Script
          src="/analytics-init.js"
          strategy="afterInteractive"
          nonce={nonce}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6FX0L2L9GN"
          strategy="afterInteractive"
          nonce={nonce}
        />
      </body>
    </html>
  )
}
