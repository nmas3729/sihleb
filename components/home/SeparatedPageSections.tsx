import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { ClientProjectList } from '@/components/home/ClientProjectList'
import { getPublishedCaseStudies } from '@/lib/case-studies'
import { PricingSignUpBonus } from '@/components/home/HomepageSections'
import {
  CUSTOM_BUILD_PRICING_COPY,
  EXPRESS_PRICING_LINK_COPY,
  EXPRESS_PROMO_CONTENT,
  HOME_FAQS,
  PRICING_TIERS,
  WEBSITE_DELIVERY_TIMELINE_COPY,
} from '@/lib/site-data'

function packageBudgetOption(plan: { name: string; price: string }) {
  const packageName = `${plan.name[0]}${plan.name.slice(1).toLowerCase()}`
  return `${plan.price} ${packageName}`
}

export function PricingSections() {
  return (
    <>
      <section id="plans" className="plans section-light">
        <div className="section-heading">
          <div>
            <div className="section-kicker">[ WEBSITE INVESTMENT ]</div>
            <h2>WEBSITE PRICING.<br /><em>BASED ON THE WORK.</em></h2>
          </div>
          <div className="pricing-section-intro">
            <p>{CUSTOM_BUILD_PRICING_COPY}</p>
            <p className="delivery-timeline-note">{WEBSITE_DELIVERY_TIMELINE_COPY}</p>
          </div>
        </div>
        <div className="plan-list editorial-plans">
          {PRICING_TIERS.map((plan, index) => (
            <article className={`plan editorial-plan glass-panel ${'featured' in plan && plan.featured ? 'featured' : ''}`} key={plan.name}>
              <div className="plan-top">
                <span>{String(index).padStart(2, '0')} / {plan.name}</span>
              </div>
              <strong className="plan-price">{plan.price}</strong>
              {' '}
              <div className="plan-page-summary">
                <strong>{plan.pageLimit}</strong>
              </div>
              <ul>
                {plan.deliverables.map(deliverable => <li key={deliverable}><Check size={14} />{deliverable}</li>)}
              </ul>
              <Link
                className={`button ${'featured' in plan && plan.featured ? 'button-blue' : 'button-outline'}`}
                href={`/?budget=${encodeURIComponent(packageBudgetOption(plan))}#contact`}
              >
                START YOUR PROJECT <ArrowUpRight size={15} />
              </Link>
            </article>
          ))}
        </div>
        <PricingSignUpBonus />
        <div className="pricing-footer">
          <span>Each project has an agreed scope. Your quote sets out the pages, content and functionality included.</span>
          <Link className="button button-blue" href="/#contact">DISCUSS YOUR PROJECT <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="hosting dark-section" id="hosting">
        <div className="hosting-copy">
          <div className="section-kicker">[ HOSTING + SUPPORT ]</div>
          <h2>HOSTING AND SUPPORT<br /><em>AFTER LAUNCH.</em></h2>
          <p className="large-copy">We host and maintain websites after launch, with SSL, daily backups and support from a real person.</p>
          <Link className="button button-blue" href="/website-hosting-south-africa">VIEW HOSTING DETAILS <ArrowUpRight size={16} /></Link>
        </div>
        <div className="infra">
          <div className="infra-node">DOMAIN</div><div className="infra-line"><i /></div>
          <div className="infra-node">DESIGN</div><div className="infra-line"><i /></div>
          <div className="infra-node">BUILD</div><div className="infra-line"><i /></div>
          <div className="infra-node active">HOST / SIHLEB</div><div className="infra-line"><i /></div>
          <div className="infra-node online-node">● ONLINE</div>
        </div>
        <div className="hosting-features">
          {['Managed hosting', 'SSL included', 'Daily backups', 'Clear delivery dates', 'Security updates', 'Human support'].map((item, index) => (
            <span key={item}><b>0{index + 1}</b>{item}</span>
          ))}
        </div>
        <p className="hosting-plan-note">Website Care plans start at R450/month and cover maintenance updates and support after launch. <Link href="/website-hosting-south-africa">See hosting and care details.</Link></p>
      </section>

      <section className="statement section-light" id="express">
        <div className="section-kicker">{EXPRESS_PROMO_CONTENT.eyebrow}</div>
        <div className="statement-layout">
          <h2>{EXPRESS_PROMO_CONTENT.heading[0]}<br /><em>{EXPRESS_PROMO_CONTENT.heading[1]}</em></h2>
          <div>
            <p className="large-copy">{EXPRESS_PROMO_CONTENT.intro}</p>
            <p className="muted-copy">{EXPRESS_PROMO_CONTENT.description}</p>
            <p className="statement-support">{EXPRESS_PROMO_CONTENT.support}</p>
            <Link className="button button-blue" href="/express">{EXPRESS_PRICING_LINK_COPY} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="investment-statement">
          <div>
            <strong>SihleB Express</strong>
            <p>{EXPRESS_PROMO_CONTENT.scopeSummary}</p>
          </div>
          <div>
            <strong>Custom Website Development</strong>
            <p>Custom design, development and integrations, scoped to your requirements and quoted for each project.</p>
          </div>
        </div>
      </section>

      <section className="faq section-light" id="faq">
        <div className="section-kicker">[ COMMON QUESTIONS ]</div>
        <div className="section-heading">
          <div><h2>GOOD TO<br /><em>KNOW.</em></h2></div>
          <p>Clear answers before we start, so you know what to expect from the project and the relationship after launch.</p>
        </div>
        <div className="faq-list">
          {HOME_FAQS.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={17} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

export function ClientWorkSection() {
  const publishedCaseStudies = getPublishedCaseStudies()
  return (
    <section className="client-portfolio dark-section">
      <div className="portfolio-head">
        <div><div className="section-kicker">[ CLIENT WORK ]</div><h2>OUR WORK AND<br /><em>CLIENT PROJECTS.</em></h2></div>
        <Link className="text-link light-link" href="/#contact">START A PROJECT <ArrowUpRight size={15} /></Link>
      </div>
      <p className="client-portfolio-intro">Our portfolio includes client projects and NMAS Innovations, SihleB’s parent company and technology partner. Concept work is labelled separately.</p>
      <ClientProjectList />
      {publishedCaseStudies.length > 0 && (
        <p className="portfolio-note">Published case studies are linked from the projects above.</p>
      )}
    </section>
  )
}

export function AboutSections() {
  return (
    <>
      <section className="statement section-light">
        <div className="section-kicker">[ ABOUT SIHLEB ]</div>
        <div className="statement-layout">
          <h2>ABOUT<br /><em>SIHLEB.</em></h2>
          <div>
            <p className="large-copy">SihleB Digital Studio is the web design and development division of NMAS INNOVATIONS (Pty) Ltd.</p>
            <p className="muted-copy">We design and build business websites, online stores and web applications. Our services also include <Link href="/seo-web-design">technical SEO</Link>, <Link href="/website-hosting-south-africa">managed hosting</Link> and <Link href="/website-maintenance">website maintenance</Link>.</p>
            <p className="statement-support">SERVING SOUTH AFRICA AND THE SADC REGION REMOTELY</p>
          </div>
        </div>
        <div className="blue-dash" />
      </section>

      <section className="credibility section-light">
        <div><div className="section-kicker">[ BUILT FOR ]</div><h2>BUSINESSES WE<br /><em>WORK WITH.</em></h2></div>
        <div className="credibility-copy">
          <p className="large-copy">We work with businesses that need a clear website to explain their services and give customers a straightforward way to enquire.</p>
          <div className="audience-list">
            {['Professional service providers', 'Hospitality businesses', 'Creative businesses', 'Growing businesses', 'Entrepreneurs and founders', 'Established businesses'].map(item => <span key={item}>{item}</span>)}
          </div>
        </div>
        <div className="proof-note"><span>THE SIHLEB APPROACH</span><strong>You work directly with the team planning, building and supporting your website.</strong></div>
      </section>

      <section className="why section-light">
        <div className="why-visual">
          <div className="role role-a">DESIGN</div><div className="role role-b">BUILD</div><div className="role role-c">HOST</div>
          <div className="signal-path"><span className="signal-dot stage-0" /></div>
          <div className="why-s">S<span>B</span></div><div className="online-lockup"><i /> ONLINE</div>
        </div>
        <div className="why-copy">
          <div className="section-kicker">[ WHY SIHLEB ]</div>
          <h2>HOW WE<br /><em>WORK.</em></h2>
          <p className="large-copy">We discuss your requirements, agree the pages and functionality, then design and build the website. You review the design before development continues.</p>
          <p className="why-detail">DISCUSS SCOPE <span>→</span> DESIGN <span>→</span> DEVELOP <span>→</span> TEST AND LAUNCH<br /><strong>YOU WORK DIRECTLY WITH OUR TEAM.</strong></p>
          <Link className="text-link dark-link" href="/about">MEET SIHLEB <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="performance section-white">
        <div className="section-heading">
          <div><div className="section-kicker">[ WEBSITE DELIVERY ]</div><h2>WEBSITE DESIGN<br /><em>AND SUPPORT.</em></h2></div>
          <p>Our work covers website design and development, technical SEO, security, hosting and support after launch.</p>
        </div>
        <div className="performance-grid">
          {[
            ['01', 'PERFORMANCE', 'Speed is considered during the build.'],
            ['02', 'RESPONSIVE', 'Layouts for desktop, tablet and mobile.'],
            ['03', 'SEARCH FOUNDATIONS', 'Technical SEO is included.'],
            ['04', 'SECURITY', 'SSL and security measures included.'],
            ['05', 'HOSTING', 'Managed hosting after launch.'],
            ['06', 'SUPPORT', 'Speak to a real person for help.'],
          ].map(([number, title, description]) => (
            <div className="performance-item" key={number}>
              <span>{number}</span><div className="meter"><i /></div><h3>{title}</h3><p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about section-light">
        <div className="about-mark"><Image src="/removebg.png" alt="SihleB brand mark" width={320} height={320} loading="lazy" /></div>
        <div>
          <div className="section-kicker">[ ABOUT SIHLEB ]</div>
          <h2>SUPPORT<br /><em>AFTER LAUNCH.</em></h2>
          <p className="large-copy">After launch, we can continue to manage hosting, SSL and daily backups, and help with maintenance and technical support.</p>
          <p className="large-copy">Managed hosting is included for the first 12 months with eligible website packages. You can move your website to another provider at any time.</p>
          <Link className="text-link dark-link" href="/website-hosting-south-africa">HOSTING AND MAINTENANCE DETAILS <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </>
  )
}

export function ConceptWorkSection() {
  return (
    <section id="concept-work" className="portfolio dark-section">
      <div className="portfolio-head">
        <div><div className="section-kicker">[ CONCEPT WORK ]</div><h2>DESIGN DIRECTIONS<br /><em>FOR DIFFERENT BUSINESSES.</em></h2></div>
        <Link className="text-link light-link" href="/#contact">START A PROJECT <ArrowUpRight size={15} /></Link>
      </div>
      <p className="portfolio-note">These are visual concepts created to show possible design directions. They are not client projects or claims of business results.</p>
      <div className="project-grid">
        <Link className="project project-main" href="/#contact" aria-label="Discuss an After Dark hospitality concept">
          <div className="project-art art-one"><span>AFTER<br />DARK</span><b>AD</b></div>
          <div className="project-meta"><span>CONCEPT DIRECTION / HOSPITALITY</span><ArrowUpRight size={19} /></div>
        </Link>
        <Link className="project project-side" href="/#contact" aria-label="Discuss a Field Notes consulting concept">
          <div className="project-art art-two"><span>FIELD<br />NOTES</span><div className="grid-mark">{'///'}</div></div>
          <div className="project-meta"><span>CONCEPT DIRECTION / CONSULTING</span><ArrowUpRight size={19} /></div>
        </Link>
        <Link className="project project-wide" href="/#contact" aria-label="Discuss a Good Work creative studio concept">
          <div className="project-art art-three"><span>THE<br />GOOD<br /><i>WORK</i></span><div className="circle-mark">TGW</div></div>
          <div className="project-meta"><span>CONCEPT DIRECTION / CREATIVE STUDIO</span><ArrowUpRight size={19} /></div>
        </Link>
      </div>
    </section>
  )
}
