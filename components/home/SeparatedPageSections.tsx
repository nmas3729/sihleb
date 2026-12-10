import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { ClientProjectList } from '@/components/home/ClientProjectList'
import { PricingSignUpBonus } from '@/components/home/HomepageSections'
import {
  CUSTOM_BUILD_PRICING_COPY,
  EXPRESS_PRICING_LINK_COPY,
  EXPRESS_PROMO_CONTENT,
  HOME_FAQS,
  HOSTING_OFFER_COPY,
  HOSTING_RENEWAL_COPY,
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
            <h2>BUILT FOR<br /><em>WHAT&apos;S NEXT.</em></h2>
          </div>
          <div className="pricing-section-intro">
            <p>{CUSTOM_BUILD_PRICING_COPY}</p>
            <p className="delivery-timeline-note">{WEBSITE_DELIVERY_TIMELINE_COPY}</p>
          </div>
        </div>
        <div className="plan-list editorial-plans">
          {PRICING_TIERS.map((plan, index) => (
            <article className={`plan editorial-plan ${'featured' in plan && plan.featured ? 'featured' : ''}`} key={plan.name}>
              <div className="plan-top">
                <span>{String(index).padStart(2, '0')} / {plan.name}</span>
                {'featured' in plan && plan.featured && <span className="plan-badge">MOST POPULAR</span>}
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
          <span>Every project is individually scoped. Request a tailored quotation based on your business requirements, content and functionality.</span>
          <Link className="button button-blue" href="/#contact">DISCUSS YOUR PROJECT <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="hosting dark-section" id="hosting">
        <div className="hosting-copy">
          <div className="section-kicker">[ HOSTING + SUPPORT ]</div>
          <h2>A BETTER HOME<br /><em>FOR YOUR WEBSITE.</em></h2>
          <p className="large-copy">Launch day is not the finish line. We keep your site fast, secure and cared for, so you don’t have to think about what’s happening behind the scenes.</p>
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
          {['Reliable hosting', 'SSL included', 'Daily backups', 'Fast delivery', 'Active security', 'Human support'].map((item, index) => (
            <span key={item}><b>0{index + 1}</b>{item}</span>
          ))}
        </div>
        <p className="hosting-plan-note">{HOSTING_OFFER_COPY} {HOSTING_RENEWAL_COPY} Website Care plans start from R450/month. A real person for updates, questions and practical help after launch. <Link href="/website-hosting-south-africa">See hosting and care details.</Link></p>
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
            <p>Bespoke design and development, custom user experience, advanced functionality and custom integrations, with individually scoped quotations.</p>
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
  return (
    <section className="client-portfolio dark-section">
      <div className="portfolio-head">
        <div><div className="section-kicker">[ CLIENT WORK ]</div><h2>BUILT FOR REAL<br /><em>BUSINESSES.</em></h2></div>
        <Link className="text-link light-link" href="/#contact">START A PROJECT <ArrowUpRight size={15} /></Link>
      </div>
      <p className="client-portfolio-intro">A selection of genuine client relationships and the public-facing businesses behind them. These are real client work, not concept directions.</p>
      <ClientProjectList />
    </section>
  )
}

export function AboutSections() {
  return (
    <>
      <section className="statement section-light">
        <div className="section-kicker">[ A DIFFERENT KIND OF DIGITAL STUDIO ]</div>
        <div className="statement-layout">
          <h2>YOUR WEBSITE<br /><em>SHOULD DO MORE.</em></h2>
          <div>
            <p className="large-copy">It should explain what you do, build confidence quickly and give the right people a clear next step.</p>
            <p className="muted-copy">SihleB brings strategy, design, development, <Link href="/seo-web-design">SEO foundations</Link>, <Link href="/website-hosting-south-africa">hosting</Link> and <Link href="/website-maintenance">ongoing support</Link> together under one roof, so your website works as part of the business rather than becoming another task to manage.</p>
            <p className="statement-support">CREDIBILITY + VISIBILITY + BETTER ENQUIRIES</p>
          </div>
        </div>
        <div className="blue-dash" />
      </section>

      <section className="credibility section-light">
        <div><div className="section-kicker">[ BUILT FOR ]</div><h2>BUSINESSES<br /><em>THAT MEAN BUSINESS.</em></h2></div>
        <div className="credibility-copy">
          <p className="large-copy">We work with South African businesses that have something worth saying and want their online presence to reflect it.</p>
          <div className="audience-list">
            {['Professional services', 'Hospitality', 'Creative businesses', 'Growing companies', 'Founders', 'Established brands'].map(item => <span key={item}>{item}</span>)}
          </div>
        </div>
        <div className="proof-note"><span>THE SIHLEB APPROACH</span><strong>Direct communication, premium design and dependable support from first conversation to long-term website care.</strong></div>
      </section>

      <section className="why section-light">
        <div className="why-visual">
          <div className="role role-a">DESIGN</div><div className="role role-b">BUILD</div><div className="role role-c">HOST</div>
          <div className="signal-path"><span className="signal-dot stage-0" /></div>
          <div className="why-s">S<span>B</span></div><div className="online-lockup"><i /> ONLINE</div>
        </div>
        <div className="why-copy">
          <div className="section-kicker">[ WHY SIHLEB ]</div>
          <h2>ONE TEAM.<br /><em>NO TECHNICAL<br />HEADACHE.</em></h2>
          <p className="large-copy">Your website shouldn’t feel like a puzzle you’re responsible for solving. We bring the creative, practical and technical pieces together — so you can get on with your business.</p>
          <p className="why-detail">DESIGN <span>→</span> BUILD <span>→</span> HOST <span>→</span> SUPPORT<br /><strong>ONE TEAM. ONE POINT OF CONTACT.</strong></p>
          <Link className="text-link dark-link" href="/about">MEET SIHLEB <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="performance section-white">
        <div className="section-heading">
          <div><div className="section-kicker">[ THE SIHLEB STANDARD ]</div><h2>A BETTER<br /><em>FIRST IMPRESSION.</em></h2></div>
          <p>Everything we build is designed to feel good and work hard.</p>
        </div>
        <div className="performance-grid">
          {[
            ['01', 'FAST', 'No waiting around.'],
            ['02', 'RESPONSIVE', 'Looks right everywhere.'],
            ['03', 'SEARCH READY', 'SEO foundations included.'],
            ['04', 'SECURE', 'Peace of mind included.'],
            ['05', 'RELIABLE', 'Ready when you are.'],
            ['06', 'SUPPORTED', 'A real person when you need one.'],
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
          <h2>DESIGN.<br />BUILD.<br /><em>HOST.</em></h2>
          <p className="large-copy">SihleB Digital Studio is a small South African studio providing web design, development, hosting and ongoing support to businesses.</p>
          <p className="large-copy">We work directly with clients to bring thoughtful design and dependable technology together, from the first conversation through long-term website care.</p>
          <Link className="text-link dark-link" href="/#contact">MORE ABOUT SIHLEB <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </>
  )
}

export function ConceptWorkSection() {
  return (
    <section id="concept-work" className="portfolio dark-section">
      <div className="portfolio-head">
        <div><div className="section-kicker">[ CONCEPT WORK ]</div><h2>DAILY BACKUPS<br /><em>AND SSL INCLUDED.</em></h2></div>
        <Link className="text-link light-link" href="/#contact">START A PROJECT <ArrowUpRight size={15} /></Link>
      </div>
      <p className="portfolio-note">These concept directions are included for exploration and presentation only. They are not presented as commissioned client work or as business outcomes.</p>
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
