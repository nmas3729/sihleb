import { ESSENTIAL_PRICE } from './site-data'

export const siteUrl = 'https://sihleb.co.za'
export const siteName = 'SihleB Digital Studio'
export const logoUrl = `${siteUrl}/SihleB-Logo.jpeg`

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  legalName: 'NMAS INNOVATIONS (Pty) Ltd',
  url: siteUrl,
  logo: logoUrl,
  priceRange: `From ${ESSENTIAL_PRICE.label}`,
  makesOffer: {
    '@type': 'Offer',
    name: 'Essential website package',
    price: ESSENTIAL_PRICE.amount,
    priceCurrency: 'ZAR',
    url: `${siteUrl}/pricing`,
  },
  description: 'Web design, development, hosting and support for South African businesses.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Johannesburg',
    addressCountry: 'ZA',
  },
  areaServed: ['Johannesburg', 'Gauteng', 'South Africa'],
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

export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: `${siteUrl}${path}`,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: ['Johannesburg', 'Gauteng', 'South Africa'],
  }
}
