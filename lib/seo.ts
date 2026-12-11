import type { Metadata } from 'next'
import { ESSENTIAL_PRICE, EXPRESS_CONTENT } from './site-data'

export const siteUrl = 'https://sihleb.co.za'
export const siteName = 'SihleB Digital Studio'
export const logoUrl = `${siteUrl}/sihleb-navbar-logo.png`

export const expressPageMetadata: Metadata = {
  title: EXPRESS_CONTENT.title,
  description: EXPRESS_CONTENT.description,
  alternates: { canonical: '/express' },
  openGraph: {
    title: EXPRESS_CONTENT.title,
    description: EXPRESS_CONTENT.description,
    type: 'website',
    url: `${siteUrl}/express`,
    siteName,
    locale: 'en_ZA',
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: EXPRESS_CONTENT.title,
    description: EXPRESS_CONTENT.description,
    images: [`${siteUrl}/opengraph-image`],
  },
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  legalName: 'NMAS INNOVATIONS (Pty) Ltd',
  identifier: '2023/727067/07',
  url: siteUrl,
  logo: logoUrl,
  makesOffer: {
    '@type': 'Offer',
    name: 'Essential website package',
    price: ESSENTIAL_PRICE.amount,
    priceCurrency: 'ZAR',
    url: `${siteUrl}/pricing`,
  },
  description: 'Web design, development, hosting and support for South African businesses.',
  areaServed: [
    'South Africa',
    'Southern African Development Community (SADC)',
    'Gauteng',
    'Johannesburg',
    'Ekurhuleni',
    'Benoni',
    'Boksburg',
    'Kempton Park',
    'Germiston',
    'Springs',
    'Brakpan',
    'Edenvale',
    'Bedfordview',
    'Cape Town',
    'Pretoria',
    'Tshwane',
    'Western Cape',
    'Durban',
    'eThekwini',
    'KwaZulu-Natal',
    'Gqeberha',
    'Nelson Mandela Bay',
    'Eastern Cape',
    'East London',
    'Buffalo City',
    'Bloemfontein',
    'Mangaung',
    'Free State',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@sihleb.co.za',
    availableLanguage: 'English',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'NMAS INNOVATIONS (Pty) Ltd',
  },
}

export function faqPageSchema(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  inLanguage: 'en-ZA',
  publisher: { '@id': `${siteUrl}/#organization` },
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  }
}

export function serviceSchema({
  name,
  description,
  path,
  areaServed,
}: {
  name: string
  description: string
  path: string
  areaServed?: string | string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: `${siteUrl}${path}`,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: areaServed ?? ['South Africa', 'Southern African Development Community (SADC)', 'Johannesburg', 'Gauteng'],
  }
}
