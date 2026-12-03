import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Schema } from '@/components/Schema'
import { Header, WhatsAppLink } from '@/components/home/Header'
import { MobileStickyContactBar } from '@/components/home/MobileStickyContactBar'
import { ProjectEnquiryForm } from '@/components/home/ProjectEnquiryForm'
import { BUSINESS, ESSENTIAL_PRICE, HOSTING_OFFER_COPY, HOSTING_RENEWAL_COPY, WEBSITE_PAGE_LIMITS } from '@/lib/site-data'
import { organizationSchema, serviceSchema, websiteSchema } from '@/lib/seo'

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

const clientProjects = [
  { name: 'Travel Class SA', industry: 'Travel management', url: 'https://travelclasssa.com', detail: 'A South African travel-management company coordinating complete journeys.' },
  { name: 'Siko Mining Services', industry: 'Mining services', url: 'https://sikomining.co.za', detail: 'A mining-services business supporting the junior mining sector.' },
  { name: 'Eclipse Power Energy', industry: 'Solar and energy', url: 'https://eclipsepower.co.za', detail: 'A South African solar and battery systems business.' },
]

const pricingPreview = [
  { name: 'ESSENTIAL', price: ESSENTIAL_PRICE.label, pageLimit: WEBSITE_PAGE_LIMITS.essential },
  { name: 'LAUNCH', price: 'R13,700', pageLimit: WEBSITE_PAGE_LIMITS.launch },
  { name: 'GROWTH', price: 'R18,500', pageLimit: WEBSITE_PAGE_LIMITS.growth },
  { name: 'SIGNATURE', price: 'R32,000+', pageLimit: WEBSITE_PAGE_LIMITS.signature },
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
        <div className="client-project-list">
          {clientProjects.map((project, index) => (
            <a className="client-project" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
              <span className="service-num">0{index + 1}</span>
              <div><h3>{project.name}</h3><p>{project.industry}</p><small>{project.detail}</small></div>
              <ArrowUpRight className="row-arrow" size={22} />
            </a>
          ))}
        </div>
      </section>

      <section id="pricing-preview" className="pricing-preview section-light">
        <div className="section-heading">
          <div><div className="section-kicker">[ WEBSITE INVESTMENT ]</div><h2>BUILT FOR<br /><em>WHAT&apos;S NEXT.</em></h2></div>
          <p>Website projects start from {ESSENTIAL_PRICE.label}. Choose a starting point, then scope the right fit for your business.</p>
        </div>
        <div className="pricing-preview-grid">
          {pricingPreview.map(plan => (
            <div className="pricing-preview-item" key={plan.name}>
              <span>{plan.name}</span><strong>{plan.price}</strong><small>{plan.pageLimit}</small>
            </div>
          ))}
        </div>
        <p className="express-teaser">Need a straightforward small-business website? <Link href="/pricing#express">Explore SihleB Express.</Link></p>
        <p className="express-teaser">{HOSTING_OFFER_COPY} {HOSTING_RENEWAL_COPY}</p>
        <Link className="button button-blue" href="/pricing">See full pricing <ArrowUpRight size={15} /></Link>
      </section>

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

      <section id="contact" className="final-cta dark-section">
        <div className="cta-lines" />
        <div className="section-kicker">[ LET’S MAKE SOMETHING GOOD ]</div>
        <h2>READY TO GET<br /><em>ONLINE?</em></h2>
        <p>Tell us where you’re going. We’ll help you build the way there.</p>
        <ProjectEnquiryForm />
      </section>

      <footer className="footer dark-section site-footer">
        <div className="footer-top">
          <div>
            <Image className="footer-logo" src="/SihleB-Logo.jpeg" alt="SihleB Digital Studio logo" width={56} height={56} loading="lazy" />
            <p className="footer-division">{BUSINESS.legalName}</p>
            {!BUSINESS.registrationNumber.startsWith('TODO') && <p className="footer-division">Registration number: {BUSINESS.registrationNumber}</p>}
            {!BUSINESS.address.startsWith('TODO') && <p className="footer-division">{BUSINESS.address}</p>}
            <p className="footer-division">Serving South African businesses remotely across South Africa.</p>
          </div>
          <div className="footer-tag">
            WEB DESIGN + HOSTING<br /><span>DAILY BACKUPS.<br />SSL INCLUDED.</span>
            <nav className="footer-nav" aria-label="Footer navigation">
              <Link href="/web-design-south-africa">Services</Link>
              <Link href="#work">Client work</Link>
              <Link href="/website-hosting-south-africa">Ongoing Support</Link>
              <Link href="/custom-software-south-africa">Engineering</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/about">About</Link>
              <Link href="/concept-work">Concept work</Link>
              <Link href="/pricing#faq">FAQ</Link>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <div><span>© 2026 {BUSINESS.legalName}. All rights reserved.</span><span>WEB DESIGN + HOSTING</span></div>
          <div>
            <WhatsAppLink ariaLabel="Chat with SihleB on WhatsApp">WHATSAPP</WhatsAppLink>
            <a href="mailto:hello@sihleb.co.za">HELLO@SIHLEB.CO.ZA</a>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
      <MobileStickyContactBar />
    </main>
  )
}
