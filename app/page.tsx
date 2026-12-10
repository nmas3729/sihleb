import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Schema } from '@/components/Schema'
import { Header } from '@/components/home/Header'
import { MobileStickyContactBar } from '@/components/home/MobileStickyContactBar'
import { ProjectEnquiryForm } from '@/components/home/ProjectEnquiryForm'
import { ClientProjectList } from '@/components/home/ClientProjectList'
import { Footer } from '@/components/home/Footer'
import { InsightsPreviewSection } from '@/components/home/InsightsPreviewSection'
import { AudienceSection, HomepageFaqSection, HostingValueSection, PricingSignUpBonus } from '@/components/home/HomepageSections'
import { CUSTOM_BUILD_PRICING_COPY, EXPRESS_TEASER_LINK_COPY, HOME_FAQS, PRICING_TIERS, VAT_STATUS_COPY } from '@/lib/site-data'
import { faqPageSchema, organizationSchema, serviceSchema, websiteSchema } from '@/lib/seo'

const services = [
  {
    number: '01',
    title: 'Web Design',
    description: 'A considered structure, visual direction and user experience built around how your customers decide.',
    href: '/web-design-south-africa',
  },
  {
    number: '02',
    title: 'Web Development',
    description: 'A fast, maintainable build that works across devices and gives your business room to grow.',
    href: '/web-development-johannesburg',
  },
  {
    number: '03',
    title: 'E-commerce',
    description: 'A clearer path from product discovery to purchase, with the content and functionality customers need.',
    href: '/ecommerce-website-design-south-africa',
  },
  {
    number: '04',
    title: 'Engineering',
    description: 'Tools built around how your business works, so routine tasks stop eating your time.',
    href: '/custom-software-south-africa',
  },
  {
    number: '05',
    title: 'Ongoing Support',
    description: 'Hosting, maintenance and optimisation, without you having to think about it.',
    href: '/website-hosting-south-africa',
  },
]

const process = [
  { title: 'A good conversation', description: 'We learn about your business, goals and what your website needs to do.' },
  { title: 'A clear direction', description: 'We shape the content, experience and first impression around your customers.' },
  { title: 'The build', description: 'From design and development to handover and a long-term home for your website.' },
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
          description: 'Web design, development, hosting and support for South African businesses.',
          path: '/',
        }),
      ]} />
      <Header />

      <section id="top" className="hero dark-section">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="hero-eyebrow-main">WEB DESIGN, DEVELOPMENT + SUPPORT / SOUTH AFRICA</span>
            <span className="hero-eyebrow-secondary">DESIGN / BUILD / SUPPORT</span>
            <span className="available"><i /> AVAILABLE FOR NEW PROJECTS</span>
          </div>
          <h1 className="hero-title">YOUR BUSINESS.<br /><span>BUILT FOR THE WEB.</span></h1>
          <div className="hero-rule"><i /><i /><i /></div>
          <p className="hero-lede">Beautiful websites, reliable hosting and ongoing support — without the technical headache.</p>
          <div className="hero-actions">
            <a className="button button-blue" href="#contact">GET A QUOTE <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#work">VIEW OUR WORK <ArrowDownRight size={16} /></a>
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
          <p>One team for the parts of your online presence that matter most.</p>
        </div>
        <div className="service-cards">
          {services.map(service => (
            <Link className="service-card" href={service.href} key={service.number}>
              <span className="service-num">{service.number}</span>
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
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
        <p className="client-portfolio-intro">A selection of genuine client relationships and the public-facing businesses behind them. These are real client work, not concept directions.</p>
        <ClientProjectList />
      </section>

      <section id="pricing-preview" className="pricing-preview section-light">
        <div className="section-heading">
          <div><div className="section-kicker">[ WEBSITE INVESTMENT ]</div><h2>BUILT FOR<br /><em>WHAT&apos;S NEXT.</em></h2></div>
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
        <h2>READY TO GET<br /><em>ONLINE?</em></h2>
        <p>Tell us where you’re going. We’ll help you build the way there.</p>
        <ProjectEnquiryForm />
      </section>

      <Footer />
      <MobileStickyContactBar />
    </main>
  )
}
