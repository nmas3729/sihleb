import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Schema } from '@/components/Schema'
import { Footer } from '@/components/home/Footer'
import { Header, WhatsAppLink } from '@/components/home/Header'
import { HeroShowcase } from '@/components/HeroShowcase'
import { clientProjects } from '@/lib/client-projects'
import type { LocationPage, LocationSlug } from '@/lib/location-pages'
import { getLocationPageRobots, locationPages } from '@/lib/location-pages'
import {
  CUSTOM_BUILD_PRICING_COPY,
  BUSINESS_EMAIL_RENEWAL_COPY,
  HOSTING_OFFER_COPY,
  HOSTING_RENEWAL_COPY,
  PRICING_TIERS,
  SIGN_UP_BONUS_COPY,
  VAT_STATUS_COPY,
  WEBSITE_DELIVERY_TIMELINE_COPY,
} from '@/lib/site-data'
import { breadcrumbSchema, faqPageSchema, organizationSchema, serviceSchema, siteName, siteUrl } from '@/lib/seo'

const serviceLinks = [
  { name: 'Custom web development', path: '/web-development-johannesburg' },
  { name: 'E-commerce website design', path: '/ecommerce-website-design-south-africa' },
  { name: 'Website hosting and maintenance', path: '/website-hosting-south-africa' },
  { name: 'Website packages and pricing', path: '/pricing' },
]

const projectProcess = [
  {
    name: 'Discovery',
    detail: 'We discuss your business, customers, service areas and what the website needs to help people do.',
  },
  {
    name: 'Design',
    detail: 'We shape the page structure and visual direction around your agreed requirements and supplied brand materials.',
  },
  {
    name: 'Development',
    detail: 'We build the agreed pages and functionality, then check key layouts, forms and links across screen sizes.',
  },
  {
    name: 'Launch and support',
    detail: 'After your review and approval, we complete launch checks and can continue providing hosting and technical support.',
  },
]

function getBreadcrumbs(slug: LocationSlug, page: LocationPage) {
  const breadcrumbs = [{ name: 'Home', path: '/' }]
  if (slug !== 'web-design-south-africa') {
    breadcrumbs.push({ name: 'South Africa', path: '/web-design-south-africa' })
  }
  if (page.parentSlug === 'web-design-ekurhuleni') {
    breadcrumbs.push({ name: 'Ekurhuleni', path: '/web-design-ekurhuleni' })
  }
  breadcrumbs.push({ name: page.location, path: `/${slug}` })
  return breadcrumbs
}

function getRelatedLocationSlugs(page: LocationPage): LocationSlug[] {
  return page.relatedSlugs.map(slug => {
    if (!(slug in locationPages)) {
      throw new Error(`Unknown related location page: ${slug}`)
    }
    return slug as LocationSlug
  })
}

export function LocationLandingPage({ slug, page }: { slug: LocationSlug; page: LocationPage }) {
  const breadcrumbs = getBreadcrumbs(slug, page)
  const projects = page.projectNames.map(name => {
    const project = clientProjects.find(candidate => candidate.name === name)
    if (!project) {
      throw new Error(`Unknown portfolio project: ${name}`)
    }
    return project
  })
  const locationLinks = getRelatedLocationSlugs(page)
  const schema = [
    organizationSchema,
    breadcrumbSchema(breadcrumbs),
    serviceSchema({
      name: `Web design and development in ${page.location}`,
      description: page.description,
      path: `/${slug}`,
      areaServed: page.areaServed,
    }),
    faqPageSchema(page.faqs),
  ]

  return (
    <>
      <Header contactHref="/#contact" workHref="/work" />
      <main id="top" tabIndex={-1} className="landing-page dark-section">
        <Schema data={schema} />
      <section className="landing-hero location-hero">
        <nav className="location-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            {breadcrumbs.map((item, index) => (
              <li key={item.path}>
                {index === breadcrumbs.length - 1
                  ? <span aria-current="page">{item.name}</span>
                  : <Link href={item.path}>{item.name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="section-kicker">[ WEB DESIGN / {page.location.toUpperCase()} ]</div>
        <h1>{page.heading}</h1>
        <p className="location-brand-line">Your Website Should Make You Money. Not Just Look Pretty.</p>
        <p>{page.intro}</p>
        <p className="location-base-note">Based in Gauteng · Serving businesses remotely across South Africa</p>
        <div className="landing-actions">
          <Link href="/#contact" className="button button-blue">
            REQUEST A WEBSITE QUOTE <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/pricing" className="landing-text-link">VIEW WEBSITE PACKAGES</Link>
          <WhatsAppLink className="location-whatsapp" ariaLabel={`Chat on WhatsApp with SihleB about a ${page.location} website project`}>
            CHAT ON WHATSAPP
          </WhatsAppLink>
        </div>
        <aside className="delivery-note" aria-label="Website delivery timeframe">
          <strong>7–14 DAYS</strong>
          <p>{WEBSITE_DELIVERY_TIMELINE_COPY}</p>
        </aside>
        <HeroShowcase variant="compact" locationDisclaimer={page.location} />
      </section>

      <section className="landing-content location-services" aria-labelledby="location-services-heading">
        <div className="section-kicker">[ WEBSITE SERVICES ]</div>
        <h2 id="location-services-heading">A website shaped around your business.</h2>
        <p className="location-section-intro">
          We scope each project to the business, its customers and the work the site needs to do in {page.location}.
          Services are delivered remotely by our Gauteng-based studio.
        </p>
        <div className="location-service-grid">
          <article>
            <h3>Custom business and lead-generation websites</h3>
            <p>Custom-designed pages, clear calls to action and enquiry routes planned around your services and customers.</p>
          </article>
          <article>
            <h3>Custom development</h3>
            <p>Forms, integrations, e-commerce and web application features scoped around your requirements and the agreed project.</p>
          </article>
          <article>
            <h3>Hosting and website care</h3>
            <p>Managed hosting, backups and technical support are available after your website launches.</p>
          </article>
        </div>
        <div className="location-related-links">
          <strong>Explore related services</strong>
          {serviceLinks.map(link => <Link key={link.path} href={link.path}>{link.name}</Link>)}
        </div>
      </section>

      <section className="landing-content location-planning" aria-labelledby="location-planning-heading">
        <div className="section-kicker">[ LOCAL WEBSITE PLANNING ]</div>
        <h2 id="location-planning-heading">Planning a useful website for {page.location}.</h2>
        <p className="location-section-intro">{page.localPlanning}</p>
        <ul className="location-planning-list">
          {page.planningPoints.map(point => <li key={point}>{point}</li>)}
        </ul>
      </section>

      <section className="landing-content location-benefits" aria-labelledby="location-benefits-heading">
        <div className="section-kicker">[ WHY A PROFESSIONAL WEBSITE ]</div>
        <h2 id="location-benefits-heading">Make the next step clear for customers.</h2>
        <p className="location-section-intro">
          We plan content, navigation and enquiry routes around your business goals. Results also depend on your offer and market; no sales volume or Google ranking is guaranteed.
        </p>
        <div className="location-benefit-grid">
          <article>
            <h3>Explain what you do</h3>
            <p>Give visitors clear service, product and business information in one place.</p>
          </article>
          <article>
            <h3>Build a stronger first impression</h3>
            <p>Present your business consistently across mobile, tablet and desktop layouts.</p>
          </article>
          <article>
            <h3>Support useful enquiries</h3>
            <p>Help customers choose the right contact, quote, booking or purchase route.</p>
          </article>
          <article>
            <h3>Establish search foundations</h3>
            <p>Use clear page structure, metadata and internal links as a technical starting point for search visibility.</p>
          </article>
        </div>
      </section>

      <section className="landing-content location-pricing" aria-labelledby="location-pricing-heading">
        <div className="section-kicker">[ WEBSITE PACKAGES / ZAR ]</div>
        <h2 id="location-pricing-heading">Clear starting points. Scope confirmed before work.</h2>
        <p className="location-section-intro">{CUSTOM_BUILD_PRICING_COPY}</p>
        <div className="location-package-grid">
          {PRICING_TIERS.map(packageTier => (
            <article key={packageTier.name}>
              <span>{packageTier.name}</span>
              <strong>{packageTier.price}</strong>
              <small>{packageTier.pageLimit}</small>
              <ul>
                {packageTier.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="location-sign-up-copy">{SIGN_UP_BONUS_COPY}</p>
        <p className="location-pricing-note">
          {VAT_STATUS_COPY} The final quote depends on agreed pages, content readiness, custom functionality and design complexity.
          <Link href="/pricing"> Read full package details and payment information.</Link>
        </p>
      </section>

      <section className="landing-content location-portfolio" aria-labelledby="location-portfolio-heading">
        <div className="section-kicker">[ SELECTED PORTFOLIO WORK ]</div>
        <h2 id="location-portfolio-heading">Examples from our wider portfolio.</h2>
        <p className="location-section-intro">
          These selected project examples from our wider portfolio illustrate different ways a website can present services, products and enquiries.
          They are not represented as clients based in {page.location}.
        </p>
        <p className="location-section-intro">Every website listed here is hosted and supported by SihleB Digital Studio.</p>
        <div className="location-project-grid">
          {projects.map(project => (
            <article key={project.name}>
              <span>{project.industry}</span>
              <h3>{project.name}</h3>
              {project.detail && <p>{project.detail}</p>}
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  VIEW LIVE WEBSITE <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
        <Link className="location-work-link" href="/work">View the full SihleB portfolio <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </section>

      <section className="landing-content location-process" aria-labelledby="location-process-heading">
        <div className="section-kicker">[ HOW IT WORKS ]</div>
        <h2 id="location-process-heading">From first discussion to launch.</h2>
        <div className="location-process-list">
          {projectProcess.map((step, index) => (
            <article key={step.name}>
              <span>0{index + 1}</span>
              <h3>{step.name}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
        <p className="location-process-note">{WEBSITE_DELIVERY_TIMELINE_COPY}</p>
      </section>

      <section className="landing-content location-hosting" aria-labelledby="location-hosting-heading">
        <div className="section-kicker">[ HOSTING + ONGOING SUPPORT ]</div>
        <h2 id="location-hosting-heading">Support after your website goes live.</h2>
        <p className="location-section-intro">
          {HOSTING_OFFER_COPY} {HOSTING_RENEWAL_COPY} Hosting terms apply as described on the hosting page.
        </p>
        <ul className="location-hosting-list">
          <li>SSL and daily backups are included with qualifying packages.</li>
          <li>Business email and first-year .co.za domain inclusions follow the package terms. {BUSINESS_EMAIL_RENEWAL_COPY}</li>
          <li>Ongoing maintenance and technical support can be discussed for your requirements.</li>
        </ul>
        <Link href="/website-hosting-south-africa">See hosting, renewals and maintenance details <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </section>

      <section className="landing-content location-faq" aria-labelledby="location-faq-heading">
        <div className="section-kicker">[ QUESTIONS ABOUT {page.location.toUpperCase()} ]</div>
        <h2 id="location-faq-heading">Frequently asked questions.</h2>
        <div className="faq-list">
          {page.faqs.map(faq => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="landing-content location-navigation" aria-labelledby="location-navigation-heading">
        <div className="section-kicker">[ SERVICE AREAS ]</div>
        <h2 id="location-navigation-heading">Explore website design in related areas.</h2>
        <div className="location-related-links">
          {locationLinks.map(relatedSlug => (
            <Link key={relatedSlug} href={`/${relatedSlug}`}>{locationPages[relatedSlug].location}</Link>
          ))}
        </div>
        <Link className="location-national-link" href="/web-design-south-africa">View web design services across South Africa</Link>
      </section>

      <section className="landing-footer">
        <div>
          <div className="section-kicker">[ DISCUSS YOUR WEBSITE ]</div>
          <h2>Ready to discuss a project?</h2>
          <p>Tell us what your business needs. We’ll review the requirements and confirm the next steps.</p>
        </div>
        <div className="location-final-actions">
          <Link href="/#contact" className="button button-blue">DISCUSS YOUR PROJECT <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <WhatsAppLink className="location-whatsapp" ariaLabel={`Chat on WhatsApp with SihleB about a ${page.location} website project`}>
            CHAT ON WHATSAPP
          </WhatsAppLink>
        </div>
      </section>

      </main>
      <Footer />
    </>
  )
}

export function getLocationPageMetadata(page: LocationPage, slug: LocationSlug) {
  const canonical = `${siteUrl}/${slug}`
  const imageUrl = `${siteUrl}/opengraph-image`

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    robots: getLocationPageRobots(slug),
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'website' as const,
      url: canonical,
      siteName,
      locale: 'en_ZA',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: page.title,
      description: page.description,
      images: [imageUrl],
    },
  }
}
