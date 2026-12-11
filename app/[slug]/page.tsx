import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Schema } from '@/components/Schema'
import { Footer } from '@/components/home/Footer'
import { Header } from '@/components/home/Header'
import { AboutSections, ClientWorkSection, ConceptWorkSection, PricingSections } from '@/components/home/SeparatedPageSections'
import {
  ESSENTIAL_PRICE,
  HOSTING_OFFER_COPY,
  HOSTING_RENEWAL_COPY,
  WEBSITE_DELIVERY_TIMELINE_COPY,
} from '@/lib/site-data'
import { breadcrumbSchema, organizationSchema, serviceSchema, siteName, siteUrl } from '@/lib/seo'

const pages = {
  'web-design-south-africa': {
    title: 'Web Design South Africa | SihleB',
    description: 'Web design for South African businesses. Eligible websites can be completed within 7–14 days after scope, initial payment and content are confirmed.',
    eyebrow: 'WEB DESIGN / SOUTH AFRICA',
    heading: 'Web design for South African businesses.',
    intro: 'We plan and build websites that present your business clearly and give customers an obvious way to enquire. Hosting and support are available after launch.',
    deliveryNote: WEBSITE_DELIVERY_TIMELINE_COPY,
    points: ['Clear service information and page structure', 'Responsive, maintainable development', 'Technical SEO foundations', 'Hosting and support after launch'],
    related: ['web-design-johannesburg', 'pricing', 'website-maintenance'],
  },
  'web-design-johannesburg': {
    title: 'Web Design Johannesburg | SihleB',
    description: 'Web design for Johannesburg businesses. Eligible websites can be completed within 7–14 days after scope, initial payment and content are confirmed.',
    eyebrow: 'WEB DESIGN / JOHANNESBURG',
    heading: 'Website design for Johannesburg businesses.',
    intro: 'We work with Johannesburg and Gauteng businesses to replace outdated or unclear websites with useful service information, clear navigation and a straightforward enquiry process. One team handles planning, design, development, hosting and support.',
    deliveryNote: WEBSITE_DELIVERY_TIMELINE_COPY,
    points: ['Suitable for professional services and growing businesses', 'Layouts planned for mobile screens', 'Page structure for local search', 'One team from design to support'],
    related: ['web-design-south-africa', 'web-design-johannesburg', 'pricing'],
  },
  'web-development-johannesburg': {
    title: 'Web Development Johannesburg | SihleB',
    description: 'Maintainable web development for Johannesburg businesses that need working forms, integrations and custom website features.',
    eyebrow: 'WEB DEVELOPMENT / JOHANNESBURG',
    heading: 'Web development for business websites.',
    intro: 'We build the forms, integrations and features described in the agreed project scope. The technical requirements are confirmed before development, with hosting and support available after launch.',
    points: ['Responsive front-end development', 'Forms, analytics and integrations', 'Maintainable implementation', 'Hosting, maintenance and support'],
    related: ['web-design-johannesburg', 'ecommerce-website-design-south-africa', 'website-maintenance'],
  },
  'ecommerce-website-design-south-africa': {
    title: 'E-commerce Website Design South Africa | SihleB',
    description: 'E-commerce website design for South African retailers, covering product pages, checkout requirements and payment integrations.',
    eyebrow: 'E-COMMERCE / SOUTH AFRICA',
    heading: 'E-commerce websites for South African retailers.',
    intro: 'We plan product and category pages around your range and your customers’ needs. Checkout, payment and integration requirements are agreed before we quote.',
    points: ['Product and category pages', 'Layouts for mobile shopping', 'Checkout, payment and enquiry options', 'Support after launch'],
    related: ['web-development-johannesburg', 'seo-web-design', 'pricing'],
  },
  'website-hosting-south-africa': {
    title: 'Website Hosting South Africa | SihleB',
    description: `${HOSTING_OFFER_COPY} ${HOSTING_RENEWAL_COPY}`,
    eyebrow: 'HOSTING / SOUTH AFRICA',
    heading: 'Website hosting, security and support.',
    intro: 'We provide managed website hosting, SSL, daily backups and technical support after launch.',
    points: [
      '12 months of managed hosting with eligible website packages',
      'R149.99 per month after the included period',
      'SSL certificate and daily backups',
      'Technical support after launch',
      'Three business email accounts for the first 12 months',
      'Email renewal at R900 per year',
      'Free first-year .co.za domain registration',
      'Domain renewal paid by the client',
      'No hosting lock-in; move to another provider at any time',
    ],
    related: ['website-maintenance', 'pricing', 'web-design-south-africa'],
  },
  'website-maintenance': {
    title: 'Website Maintenance and Support | SihleB',
    description: 'Website maintenance, updates, monitoring and support for South African businesses that want their website looked after properly.',
    eyebrow: 'WEBSITE CARE / SOUTH AFRICA',
    heading: 'Website care after launch.',
    intro: 'After launch, websites need updates, monitoring and occasional content changes. We offer hosting and support plans to help keep your site secure and current.',
    points: ['Website Care from R450/month', 'Updates and minor content changes', 'Form and broken-link checks', 'Priority support on higher tiers'],
    related: ['website-hosting-south-africa', 'seo-web-design', 'pricing'],
  },
  'seo-web-design': {
    title: 'SEO Web Design South Africa | SihleB',
    description: 'SEO-focused website design for South African businesses, including page structure, metadata, internal links and technical SEO foundations.',
    eyebrow: 'SEO FOUNDATIONS / SOUTH AFRICA',
    heading: 'Page structure that visitors and search engines can understand.',
    intro: 'We set up headings, metadata and internal links so visitors and search engines can understand the site. Ongoing content and search optimisation are quoted separately.',
    points: ['Clear page structure', 'Technical SEO setup', 'Local and service-page structure', 'Analytics and lead tracking'],
    related: ['web-design-south-africa', 'web-design-johannesburg', 'website-maintenance'],
  },
  'custom-software-south-africa': {
    title: 'Custom Software and Web Applications South Africa | SihleB',
    description: 'Custom software and web applications built around how South African businesses work.',
    eyebrow: 'ENGINEERING / CUSTOM SOFTWARE',
    heading: 'Web applications built around the work you need to do.',
    intro: 'We scope web applications and automation around the tasks, data and tools your team uses.',
    points: [
      'Automating repetitive business tasks',
      'Enquiry capture and follow-up systems',
      'Lead tracking and management',
      'Online booking and request forms',
      'Dashboards and client portals',
      'Custom web applications',
      'Connecting your website to the tools you already use',
    ],
    related: ['web-development-johannesburg', 'website-hosting-south-africa', 'pricing'],
    ctaLabel: 'Get a quote',
  },
  pricing: {
    title: 'Website Design Pricing South Africa | SihleB',
    description: `Website design starts at ${ESSENTIAL_PRICE.label}. Eligible websites can be completed within 7–14 days after scope, initial payment and required content are confirmed. Larger projects may take longer.`,
    eyebrow: 'PRICING / SOUTH AFRICA',
    heading: 'Website pricing based on the work required.',
    intro: `Studio packages start from ${ESSENTIAL_PRICE.label} for a focused business website. Larger websites, e-commerce, integrations and project-specific planning are quoted according to scope.`,
    points: [`Essential from ${ESSENTIAL_PRICE.label}`, 'Launch from R13,700', 'Growth from R18,500', 'Signature from R32,000+'],
    related: ['web-design-south-africa', 'website-maintenance', 'web-development-johannesburg'],
  },
  work: {
    title: 'SihleB Website Design Work | South Africa',
    description: 'View selected websites developed by SihleB for South African businesses, including work for its parent company, NMAS Innovations.',
    eyebrow: 'SELECTED WORK / SIHLEB',
    heading: 'Selected SihleB projects.',
    intro: 'Our portfolio includes client projects and work for NMAS Innovations, SihleB’s parent company and technology partner. Concept work is labelled separately.',
    points: ['Strategy and content structure', 'Visual direction and UX', 'Development and launch', 'Hosting and ongoing support'],
    related: ['pricing', 'web-design-south-africa', 'website-maintenance'],
  },
  about: {
    title: 'About SihleB | Web Design and Hosting South Africa',
    description: 'SihleB Digital Studio is the web design and development division of NMAS INNOVATIONS (Pty) Ltd, serving South Africa and the SADC region.',
    eyebrow: 'ABOUT / SIHLEB',
    heading: 'About SihleB Digital Studio.',
    intro: 'SihleB Digital Studio is the web design and development division of NMAS INNOVATIONS (Pty) Ltd. We design and build business websites, online stores and web applications, and provide technical SEO, hosting and support. We work remotely with clients across South Africa and the SADC region.',
    points: ['Discuss requirements and agree the project scope', 'Design and develop websites and web applications', 'Set up hosting and technical SEO', 'Provide maintenance and support after launch'],
    related: ['web-design-south-africa', 'pricing', 'website-maintenance'],
  },
  'concept-work': {
    title: 'Concept Work | SihleB Digital Studio',
    description: 'Explore clearly labelled concept directions created by SihleB for hospitality, consulting and creative businesses.',
    eyebrow: 'CONCEPT WORK / SIHLEB',
    heading: 'Concept directions, clearly labelled.',
    intro: 'These exploratory directions show visual approaches SihleB can take for different kinds of businesses. They are concepts, not commissioned client work or claimed business outcomes.',
    points: ['Hospitality concept direction', 'Consulting concept direction', 'Creative studio concept direction'],
    related: ['work', 'pricing', 'about'],
  },
  insights: {
    title: 'Website, SEO and Conversion Insights | SihleB',
    description: 'Guides to website design, SEO foundations, website pricing and website care for South African businesses.',
    eyebrow: 'INSIGHTS / SIHLEB',
    heading: 'Guides to websites, SEO and website care.',
    intro: 'Read about website pricing, choosing a custom or fixed-layout build, technical SEO and planning a website launch.',
    points: ['Website cost and scope', 'Local SEO and search structure', 'Conversion-focused website planning', 'Hosting and maintenance decisions'],
    related: ['pricing', 'seo-web-design', 'website-maintenance'],
  },
} as const

type Slug = keyof typeof pages
const contactServiceBySlug: Partial<Record<Slug, string>> = {
  'web-design-south-africa': 'Web Design',
  'web-design-johannesburg': 'Web Design',
  'web-development-johannesburg': 'Web Development',
  'ecommerce-website-design-south-africa': 'E-commerce',
  'website-hosting-south-africa': 'Hosting',
  'website-maintenance': 'Website Care',
  'seo-web-design': 'SEO Foundations',
  'custom-software-south-africa': 'Custom software',
}
const serviceSlugs: Slug[] = [
  'web-design-south-africa',
  'web-design-johannesburg',
  'web-development-johannesburg',
  'ecommerce-website-design-south-africa',
  'website-hosting-south-africa',
  'website-maintenance',
  'seo-web-design',
  'custom-software-south-africa',
]

export function generateStaticParams() {
  return Object.keys(pages).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = pages[slug as Slug]
  if (!page) return {}

  const canonical = `/${slug}`
  const imageUrl = `${siteUrl}/opengraph-image`

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'website',
      url: `${siteUrl}${canonical}`,
      siteName,
      locale: 'en_ZA',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [imageUrl],
    },
  }
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = pages[slug as Slug]
  if (!page) notFound()
  const serviceContext = contactServiceBySlug[slug as Slug]
  const contactHref = serviceContext ? `/?service=${encodeURIComponent(serviceContext)}#contact` : '/#contact'

  const schema = [
    organizationSchema,
    breadcrumbSchema([{ name: 'SihleB', path: '/' }, { name: page.title, path: `/${slug}` }]),
    ...(serviceSlugs.includes(slug as Slug)
      ? [serviceSchema({ name: page.title, description: page.description, path: `/${slug}` })]
      : []),
  ]

  return <main id="top" tabIndex={-1} className="landing-page dark-section">
    <Schema data={schema} />
    <Header contactHref={contactHref} workHref="/work" />
    <section className="landing-hero"><div className="section-kicker">[ {page.eyebrow} ]</div><h1>{page.heading}</h1><p>{page.intro}</p>{'deliveryNote' in page && <aside className="delivery-note" aria-label="Website delivery timeframe"><strong>7–14 DAYS</strong><p>{page.deliveryNote}</p></aside>}<div className="landing-actions"><Link href={contactHref} className="button button-blue">{'ctaLabel' in page ? page.ctaLabel : 'GET YOUR WEBSITE'}</Link><Link href="/pricing" className="landing-text-link">VIEW PRICING</Link></div></section>
    <section className="landing-content"><div className="section-kicker">[ WHAT THIS INCLUDES ]</div><div className="landing-points">{page.points.map((point, index) => <div key={point}><span>0{index + 1}</span><h2>{point}</h2></div>)}</div><div className="landing-related"><strong>Explore related pages</strong>{page.related.map(related => <Link key={related} href={`/${related}`}>{pages[related as Slug].title}</Link>)}</div></section>
    {slug === 'pricing' && <PricingSections />}
    {slug === 'work' && <ClientWorkSection />}
    {slug === 'about' && <AboutSections />}
    {slug === 'concept-work' && <ConceptWorkSection />}
    <section className="landing-footer"><div><div className="section-kicker">[ DISCUSS YOUR WEBSITE ]</div><h2>Ready to discuss a project?</h2><p>Tell us what you need, your preferred timeframe and what content is ready. We’ll confirm the scope and quote if we can proceed.</p></div><Link href={contactHref} className="button button-blue">START A PROJECT</Link></section>
    <Footer />
  </main>
}
