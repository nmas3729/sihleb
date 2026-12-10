import Link from 'next/link'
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

const services = [
  {
    number: '01',
    title: 'Website design, redesigns & landing pages',
    description: 'For South African businesses launching, refreshing, or promoting a service. Clarify what you offer and give the right visitors a clear next step.',
    href: '/web-design-south-africa',
    action: 'Explore web design',
  },
  {
    number: '02',
    title: 'Web Development',
    description: 'For teams that need reliable functionality, forms, or integrations. Maintainable development keeps the website useful beyond launch.',
    href: '/web-development-johannesburg',
    action: 'Explore development',
  },
  {
    number: '03',
    title: 'E-commerce websites',
    description: 'For retailers ready to make product discovery and purchase easier, with a store structured around their products and customer journey.',
    href: '/ecommerce-website-design-south-africa',
    action: 'Explore e-commerce',
  },
  {
    number: '04',
    title: 'Hosting, maintenance & business email',
    description: 'For businesses that want hosting, security, backups, updates, and business email looked after in one place.',
    href: '/website-hosting-south-africa',
    action: 'Explore website care',
  },
  {
    number: '05',
    title: 'SEO & website optimisation',
    description: 'For businesses that need a stronger technical base for search. We build clear structure and SEO foundations; ongoing search growth is separate.',
    href: '/seo-web-design',
    action: 'Explore SEO foundations',
  },
  {
    number: '06',
    title: 'Custom software & web apps',
    description: 'For businesses outgrowing spreadsheets or repetitive workflows. Practical applications and automation are scoped around how your team works.',
    href: '/custom-software-south-africa',
    action: 'Explore custom software',
  },
]

const process = [
  { title: 'Discovery', description: 'We understand your business, audience, services, and website requirements.' },
  { title: 'Design', description: 'We create a professional direction that reflects your brand and communicates your value.' },
  { title: 'Development', description: 'We build, optimise, and test the agreed experience across desktop, tablet, and mobile.' },
  { title: 'Launch', description: 'After final approval, we complete the technical checks and take your website live.' },
]

export default function Page() {
  return (
    <main className="site-shell">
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

      <section id="top" tabIndex={-1} className="hero dark-section">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="hero-eyebrow-main">WEB DESIGN, DEVELOPMENT + SUPPORT / SOUTH AFRICA</span>
            <span className="hero-eyebrow-secondary">DESIGN / BUILD / SUPPORT</span>
            <span className="available"><i /> AVAILABLE FOR NEW PROJECTS</span>
          </div>
          <h1 className="hero-title">Websites That Make Your Business <span>Impossible to Ignore.</span></h1>
          <div className="hero-rule"><i /><i /><i /></div>
          <p className="hero-lede">Professional websites for South African businesses — designed to build trust, attract customers, and turn visitors into enquiries.</p>
          <aside className="hero-delivery" aria-label="Website delivery timeframe">
            <strong>7–14</strong>
            <div>
              <span>DAY DELIVERY FOR ELIGIBLE WEBSITES</span>
              <p>The clock starts once scope, initial payment, and content are confirmed. Timely feedback keeps it on track; larger projects and custom integrations may take longer.</p>
            </div>
          </aside>
          <div className="hero-actions">
            <a className="button button-blue" href="#contact">GET YOUR WEBSITE <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#work">EXPLORE OUR WORK <ArrowDownRight size={16} /></a>
          </div>
        </div>
        <div className="hero-footer"><span>EST. 2023 / SOUTH AFRICA</span><span>SCROLL TO EXPLORE <ArrowDownRight size={15} /></span></div>
      </section>

      <section className="proof-strip section-light" aria-label="SihleB at a glance">
        <span>DESIGN</span><i /><span>DEVELOPMENT</span><i /><span>HOSTING</span><i /><span>SUPPORT</span>
        <strong>ONE TEAM. ONE POINT OF CONTACT.</strong>
      </section>

      <AudienceSection />

      <section id="services" className="services section-light">
        <div className="section-heading">
          <div><div className="section-kicker">[ WHAT WE DO ]</div><h2>THE RIGHT THINGS.<br /><em>DONE WELL.</em></h2></div>
          <p>Strategy, design, development, search foundations and ongoing care — scoped to your goals and delivered by one team.</p>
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
      </section>

      <section id="work" className="client-portfolio dark-section">
        <div className="portfolio-head">
          <div><div className="section-kicker">[ CLIENT WORK ]</div><h2>BUILT FOR REAL<br /><em>BUSINESSES.</em></h2></div>
          <Link className="text-link light-link" href="/work">MORE ABOUT OUR WORK <ArrowUpRight size={15} /></Link>
        </div>
        <p className="client-portfolio-intro">Selected client projects alongside our parent company and technology partner, NMAS Innovations. Concept work is labelled separately.</p>
        <ClientProjectList variant="rows" />
      </section>

      <section className="google-reviews dark-section" aria-labelledby="google-reviews-heading">
        <div className="google-reviews-heading">
          <div>
            <div className="section-kicker">[ GOOGLE REVIEWS ]</div>
            <h2 id="google-reviews-heading">TRUST BUILT THROUGH GOOD WORK.</h2>
          </div>
          <p>Good relationships. Practical solutions. Feedback from people who have experienced working with SihleB.</p>
        </div>
        <div className="google-review-list">
          <article className="google-review">
            <div className="google-review-meta">
              <div className="google-review-identity">
                <h3>Mpumelelo Bentley</h3>
                <span>1 week ago</span>
              </div>
              <div className="google-review-rating">
                <span className="google-review-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </span>
                <span>5/5</span>
              </div>
            </div>
          </article>
          <article className="google-review">
            <div className="google-review-meta">
              <div className="google-review-identity">
                <h3>UsavedMe</h3>
                <span>35 weeks ago</span>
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
          <div><div className="section-kicker">[ WEBSITE INVESTMENT ]</div><h2>BUILT FOR<br /><em>WHAT&apos;S NEXT.</em></h2></div>
          <div className="pricing-intro-copy">
            <p>{CUSTOM_BUILD_PRICING_COPY}</p>
            <p className="delivery-timeline-note">{WEBSITE_DELIVERY_TIMELINE_COPY}</p>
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
        <p className="express-teaser">Final quotes depend on content readiness, custom functionality (such as bookings, e-commerce, or API integrations), and design complexity.</p>
        <p className="express-teaser"><Link href="/express">{EXPRESS_TEASER_LINK_COPY}</Link></p>
        <Link className="button button-blue" href="/pricing">See full pricing <ArrowUpRight size={15} /></Link>
      </section>

      <HostingValueSection />

      <section className="process process-short section-white">
        <div className="section-kicker">[ HOW IT WORKS ]</div>
        <div className="process-intro">
          <h2>FROM “WE SHOULD”<br /><em>TO “WE’RE LIVE.”</em></h2>
          <p className="large-copy">No drawn-out process. No mystery. Just good work, in a straight line.</p>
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
        <div className="section-kicker">[ LET’S MAKE SOMETHING GOOD ]</div>
        <h2>READY FOR A<br /><em>BETTER WEBSITE?</em></h2>
        <p>Tell us what your website needs to do, when you want to launch, and what you have ready. We’ll recommend the right next step.</p>
        <ProjectEnquiryForm />
      </section>

      <Footer />
      <MobileStickyContactBar />
    </main>
  )
}
