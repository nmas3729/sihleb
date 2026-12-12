import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Header } from '@/components/home/Header'
import { Footer } from '@/components/home/Footer'
import { WebsiteAuditForm } from '@/components/home/WebsiteAuditForm'
import { HeroShowcase } from '@/components/HeroShowcase'

export const metadata: Metadata = {
  title: 'Free Website Speed and SEO Check | SihleB',
  description: 'Get a free mobile speed, accessibility, best-practice and SEO check for your website.',
  alternates: { canonical: 'https://sihleb.co.za/free-website-audit' },
  openGraph: {
    title: 'Free Website Speed and SEO Check | SihleB',
    description: 'Get a free mobile speed, accessibility, best-practice and SEO check for your website.',
    url: 'https://sihleb.co.za/free-website-audit',
    type: 'website',
  },
}

export default async function FreeWebsiteAuditPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <>
      <Header contactHref="/#contact" workHref="/work" />
      <main id="top" tabIndex={-1} className="audit-page dark-section">
        <section className="audit-hero">
          <p className="section-kicker">[ FREE WEBSITE CHECK ]</p>
          <h1>Free website speed and SEO check</h1>
          <p>See how your website performs on mobile, including accessibility, best practices, SEO, loading speed and the biggest improvement opportunities.</p>
          <HeroShowcase variant="compact" />
          <WebsiteAuditForm nonce={nonce} />
        </section>
      </main>
      <Footer />
    </>
  )
}
