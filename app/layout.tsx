import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { ConsentBanner } from '@/components/ConsentBanner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Web Design South Africa | Custom Website Development – SihleB',
  description: 'Professional website design, custom web development, hosting and maintenance for South African businesses. Based in Gauteng, serving clients nationwide.',
  metadataBase: new URL('https://sihleb.co.za'),
  alternates: { canonical: 'https://sihleb.co.za' },
  keywords: ['web design South Africa', 'website design', 'web development', 'e-commerce websites', 'website hosting', 'website maintenance', 'website support'],
  openGraph: {
    title: 'Web Design South Africa | Custom Website Development – SihleB',
    description: 'Professional website design, custom web development, hosting and maintenance for South African businesses. Based in Gauteng, serving clients nationwide.',
    type: 'website',
    url: 'https://sihleb.co.za',
    siteName: 'SihleB Digital Studio',
    locale: 'en_ZA',
    images: [{ url: 'https://sihleb.co.za/opengraph-image', alt: 'SihleB Digital Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design South Africa | Custom Website Development – SihleB',
    description: 'Professional website design, custom web development, hosting and maintenance for South African businesses. Based in Gauteng, serving clients nationwide.',
    images: ['https://sihleb.co.za/opengraph-image'],
  },
  publisher: 'NMAS INNOVATIONS (Pty) Ltd',
  other: {
    'organization': 'SihleB Digital Studio, a division of NMAS INNOVATIONS (Pty) Ltd',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#071A24',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get('x-nonce') ?? undefined

  return (
    <html
      lang="en-ZA"
      className={`bg-background ${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <ConsentBanner nonce={nonce} />
      </body>
    </html>
  )
}
