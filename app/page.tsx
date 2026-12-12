import Link from 'next/link'
import { headers } from 'next/headers'
import { ArrowDownRight, ArrowUpRight, Star } from 'lucide-react'
import { Schema } from '@/components/Schema'
import { Header } from '@/components/home/Header'
import { MobileStickyContactBar } from '@/components/home/MobileStickyContactBar'
import { ProjectEnquiryForm } from '@/components/home/ProjectEnquiryForm'
import { ClientProjectList } from '@/components/home/ClientProjectList'
import { Footer } from '@/components/home/Footer'
import { InsightsPreviewSection } from '@/components/home/InsightsPreviewSection'
import { AudienceSection, HomepageFaqSection, HostingValueSection, PricingSignUpBonus } from '@/components/home/HomepageSections'
import {
  CUSTOM_BUILD_PRICING_COPY,
  EXPRESS_TEASER_LINK_COPY,
  HOME_FAQS,
  PRICING_TIERS,
  VAT_STATUS_COPY,
  WEBSITE_DELIVERY_TIMELINE_COPY,
} from '@/lib/site-data'
import { faqPageSchema, organizationSchema, serviceSchema, websiteSchema } from '@/lib/seo'
import { locationPages, type LocationSlug } from '@/lib/location-pages'

const services = [
  {
    number: '01',
    title: 'Website Design & Redesign',
    description: 'Need a new website or want to replace an outdated one? We design websites that present your business properly and help visitors understand what you offer.',
    href: '/web-design-south-africa',
    action: 'View website design',
  },
  {
    number: '02',
    title: 'Web Development',
    description: 'For businesses that need more than a standard website. We develop custom functionality, enquiry forms and integrations to suit your requirements.',
    href: '/web-development-johannesburg',
    action: 'View web development',
  },
  {
    number: '03',
    title: 'E-commerce websites',
    description: 'Looking to sell online? We build online stores that make it easier for customers to browse products, place orders and complete their purchases.',
    href: '/ecommerce-website-design-south-africa',
    action: 'View e-commerce',
  },
  {
    number: '04',
    title: 'Hosting, maintenance & business email',
    description: 'We look after the technical side of your website, including hosting, security, backups, updates and business email.',
    href: '/website-hosting-south-africa',
    action: 'View website care',
  },
  {
    number: '05',
    title: 'SEO & website optimisation',
    description: 'We set up websites with search engines in mind. This includes page structure, metadata, technical SEO and other important foundations. Ongoing SEO campaigns can be arranged separately.',
    href: '/seo-web-design',
    action: 'View SEO services',
  },
  {
    number: '06',
    title: 'Custom software & web apps',
    description: 'If your business relies on spreadsheets or repetitive manual tasks, we can help develop a suitable web-based solution. Each project is assessed according to your requirements.',
    href: '/custom-software-south-africa',
    action: 'View custom development',
  },
]

const serviceAreaGroups: { name: string; slugs: LocationSlug[] }[] = [
  {
    name: 'Gauteng metros',
    slugs: ['web-design-ekurhuleni', 'web-design-johannesburg', 'web-design-pretoria'],
  },
  {
    name: 'Other South African metros',
    slugs: ['web-design-cape-town', 'web-design-durban', 'web-design-gqeberha', 'web-design-bloemfontein'],
  },
]

const process = [
  { title: 'Discovery', description: 'We discuss your business, what you offer, who your customers are and what you need your website to achieve.' },
  { title: 'Design', description: 'We prepare the website design based on your requirements and branding. You’ll have an opportunity to review the direction before development continues.' },
  { title: 'Development', description: 'We build the website, add the agreed functionality and test it across desktop, tablet and mobile devices.' },
  { title: 'Launch', description: 'Once you’ve approved the completed website, we carry out the final checks and publish it online.' },
]

export default async function Page() {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <div className="site-shell">
      <Schema data={[
        organizationSchema,
        websiteSchema,
        faqPageSchema(HOME_FAQS),
        serviceSchema({
          name: 'Web design, development, hosting and support',
          description: `Web design, development, hosting and support for South African businesses. ${WEBSITE_DELIVERY_TIMELINE_COPY}`,
          path: '/',
        }),
      ]} />
      <Header />
      <main>

      <section id="top" tabIndex={-1} className="hero dark-section">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="hero-eyebrow-main">WEB DESIGN, DEVELOPMENT + SUPPORT / SOUTH AFRICA</span>
            <span className="hero-eyebrow-secondary">DESIGN / BUILD / SUPPORT</span>
            <span className="available"><i /> AVAILABLE FOR NEW PROJECTS</span>
          </div>
          <h1 className="hero-title">Professional websites for <span>South African businesses.</span></h1>
          <p className="hero-positioning">Your Website Should Make You Money. Not Just Look Pretty.</p>
          <div className="hero-rule"><i /><i /><i /></div>
          <p className="hero-lede">Based in Gauteng, SihleB Digital Studio designs and builds custom websites, web applications and online stores for businesses across South Africa, with hosting and technical support available after launch.</p>
          <aside className="hero-delivery" aria-label="Website delivery timeframe">
            <strong>7–14</strong>
            <div>
              <span>day delivery for eligible websites.</span>
              <p>The timeline starts once the project scope, initial payment and required content are confirmed. Larger projects and custom integrations may take longer.</p>
            </div>
          </aside>
          <div className="hero-actions">
            <a className="button button-blue" href="#contact">GET YOUR WEBSITE <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#work">EXPLORE OUR WORK <ArrowDownRight size={16} /></a>
            <Link className="text-link" href="/free-website-audit">GET A FREE WEBSITE CHECK <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="hero-footer"><span>EST. 2023 / SOUTH AFRICA</span><span>SCROLL TO EXPLORE <ArrowDownRight size={15} /></span></div>
      </section>

      <section className="proof-strip section-light" aria-label="SihleB at a glance">
        <span>DESIGN</span><i /><span>DEVELOPMENT</span><i /><span>HOSTING</span><i /><span>SUPPORT</span>
        <strong>ONE TEAM. ONE POINT OF CONTACT.</strong>
      </section>

      <AudienceSection />

      <section id="work" className="client-portfolio dark-section">
        <div className="portfolio-head">
          <div><div className="section-kicker">[ CLIENT WORK ]</div><h2>OUR WORK AND<br /><em>CLIENT PROJECTS.</em></h2></div>
          <Link className="text-link light-link" href="/work">MORE ABOUT OUR WORK <ArrowUpRight size={15} /></Link>
        </div>
        <p className="client-portfolio-intro">Here are some of the projects we&apos;ve worked on, including selected work completed alongside our parent company and technology partner, NMAS Innovations. Concept projects are identified separately. Every website listed here is hosted and supported by SihleB Digital Studio.</p>
        <ClientProjectList />
        <Link className="button button-blue client-portfolio-cta" href="#contact">DISCUSS YOUR PROJECT <ArrowUpRight size={15} aria-hidden="true" /></Link>
        <Link className="client-portfolio-hosting-link" href="/website-hosting-south-africa">See how our hosting works <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </section>

      <section id="services" className="services section-light">
        <div className="section-heading">
          <div><div className="section-kicker">[ WHAT WE DO ]</div><h2>DESIGN, DEVELOPMENT<br /><em>AND WEBSITE CARE.</em></h2></div>
          <p>We design and build websites, set up technical SEO foundations, and provide hosting and support after launch.</p>
        </div>
        <div className="service-cards">
          {services.map(service => (
            <Link className="service-card" href={service.href} key={service.number}>
              <span className="service-num">{service.number}</span>
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card-link">{service.action} <ArrowUpRight size={14} aria-hidden="true" /></span>
              </div>
              <ArrowUpRight className="service-card-arrow" size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
        <div className="service-area-links">
          <div className="section-kicker">[ BASED IN GAUTENG / SERVING SOUTH AFRICA ]</div>
          <p>We work remotely with businesses nationwide. Explore website design services for your area.</p>
          <nav aria-label="Website design service areas">
            {serviceAreaGroups.map(group => (
              <div className="service-area-group" key={group.name}>
                <h3>{group.name}</h3>
                <ul>
                  {group.slugs.map(slug => (
                    <li key={slug}><Link href={`/${slug}`}>{locationPages[slug].location}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <Link className="service-area-national-link" href="/web-design-south-africa">
            View web design across South Africa <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="google-reviews dark-section" aria-labelledby="google-reviews-heading">
        <div className="google-reviews-heading">
          <div>
            <div className="section-kicker">[ GOOGLE REVIEWS ]</div>
            <h2 id="google-reviews-heading">WHAT OUR CLIENTS SAY.</h2>
          </div>
          <p>We value the relationships we build with our clients. Here&apos;s some feedback from people who have worked with us.</p>
        </div>
        <div className="google-review-list">
          <article className="google-review">
            <div className="google-review-meta">
              <div className="google-review-identity">
                <h3>
                  <a
                    className="google-review-profile-link"
                    href="https://www.google.com/maps/contrib/112822725102216966942/reviews?hl=en-GB"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cerato Kia
                  </a>
                </h3>
                <span className="google-review-source">Google review</span>
              </div>
              <div className="google-review-rating">
                <span className="google-review-stars google-review-stars-gold" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </span>
                <span>5/5</span>
              </div>
            </div>
            <blockquote>
              Big thanks to SihleB Digital Studio for building and hosting my website! The Next.js design makes everything super fast and smooth on mobile, which my customers love. Whenever I need help or have a quick question, their support team gets back to me right away. Great service from start to finish.
            </blockquote>
          </article>
          <article className="google-review">
            <div className="google-review-meta">
              <div className="google-review-identity">
                <h3>MR Brown</h3>
              </div>
              <div className="google-review-rating">
                <span className="google-review-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </span>
                <span>5/5</span>
              </div>
            </div>
            <blockquote>
              I highly recommend SihleB Digital Studio to anyone looking for affordable, reliable web design and hosting services. Excellent value for money and great customer service!
            </blockquote>
          </article>
          <article className="google-review">
            <div className="google-review-meta">
              <div className="google-review-identity">
                <h3>UsavedMe</h3>
              </div>
              <div className="google-review-rating">
                <span className="google-review-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </span>
                <span>5/5</span>
              </div>
            </div>
            <blockquote>My website is up and running at a reasonable price.</blockquote>
          </article>
        </div>
        <a
          className="google-reviews-link"
          href="https://www.google.com/search?q=SihleB+Digital+Studio"
          target="_blank"
          rel="noopener noreferrer"
        >
          READ OUR GOOGLE REVIEWS <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </section>

      <section id="pricing-preview" className="pricing-preview section-light">
        <div className="section-heading">
          <div><div className="section-kicker">[ WEBSITE INVESTMENT ]</div><h2>WEBSITE PACKAGES<br /><em>AND PRICING.</em></h2></div>
          <div className="pricing-intro-copy">
            <p>{CUSTOM_BUILD_PRICING_COPY}</p>
            <p className="express-tax-note">{VAT_STATUS_COPY}</p>
          </div>
        </div>
        <div className="pricing-preview-grid">
          {PRICING_TIERS.map(plan => (
            <div className="pricing-preview-item" key={plan.name}>
              <span>{plan.name}</span>
              <strong>{plan.price}</strong>
              {' '}
              <small>{plan.pageLimit}</small>
              <ul>
                {plan.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <PricingSignUpBonus />
        <p className="express-teaser">Your final quote depends on the agreed scope, content readiness, custom functionality (such as bookings, e-commerce or API integrations) and design complexity.</p>
        <p className="express-teaser"><Link href="/express">{EXPRESS_TEASER_LINK_COPY}</Link></p>
        <Link className="button button-blue" href="/pricing">See full pricing <ArrowUpRight size={15} /></Link>
      </section>

      <HostingValueSection />

      <section className="process process-short section-white">
        <div className="section-kicker">[ HOW IT WORKS ]</div>
        <div className="process-intro">
          <h2>FROM PLANNING<br /><em>TO LAUNCH.</em></h2>
          <p className="large-copy">A clear process keeps the project moving from the first discussion to launch.</p>
        </div>
        <div className="process-list">
          {process.map((step, index) => (
            <div className="process-step" key={step.title}>
              <span>0{index + 1}</span><i /><h3>{step.title}</h3><p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <InsightsPreviewSection />
      <HomepageFaqSection />

      <section id="contact" className="final-cta dark-section">
        <div className="cta-lines" />
        <div className="section-kicker">[ TELL US ABOUT YOUR WEBSITE ]</div>
        <h2>NEED A NEW WEBSITE?<br /><em>LET’S TALK.</em></h2>
        <p>Tell us a little about your business and what you need. We’ll review your requirements and get back to you with the next steps.</p>
        <ProjectEnquiryForm nonce={nonce} />
      </section>

      </main>
      <Footer />
      <MobileStickyContactBar />
    </div>
  )
}
