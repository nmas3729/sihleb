import Link from 'next/link'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { HOME_FAQS, PRICING_PAYMENT_NOTE, SIGN_UP_BONUS_COPY } from '@/lib/site-data'

const audiences = [
  'Professional service providers',
  'Hospitality businesses',
  'Creative businesses',
  'Growing businesses',
  'Entrepreneurs and founders',
  'Established businesses',
] as const

export function AudienceSection() {
  return (
    <section className="credibility section-light" aria-labelledby="built-for-heading">
      <div>
        <div className="section-kicker">[ BUILT FOR ]</div>
        <h2 id="built-for-heading">A WEBSITE THAT EXPLAINS<br /><em>YOUR BUSINESS.</em></h2>
      </div>
      <div className="credibility-copy">
        <p className="large-copy">We work with business owners who need a professional website to explain their services, answer common questions and make it easy for customers to get in touch.</p>
        <div className="audience-list">
          {audiences.map(audience => <span key={audience}>{audience}</span>)}
        </div>
      </div>
      <div className="proof-note">
        <span>WORKING ACROSS SOUTH AFRICA</span>
        <strong>We work remotely with clients throughout South Africa and the SADC region. You’ll deal directly with our team throughout your project.</strong>
      </div>
    </section>
  )
}

export function HostingValueSection() {
  return (
    <section className="hosting-value section-light" aria-labelledby="hosting-value-heading">
      <div className="hosting-value-copy">
        <div className="section-kicker">[ HOSTING + SUPPORT ]</div>
        <h2 id="hosting-value-heading">WE ALSO LOOK AFTER YOUR WEBSITE<br /><em>AFTER LAUNCH.</em></h2>
        <p>A website needs attention even after it goes live. We provide managed hosting and ongoing technical support to help keep your website running properly.</p>
      </div>
      <div className="hosting-value-details">
        <dl className="hosting-value-grid">
          <div><dt>12 MONTHS</dt><dd>Managed hosting with qualifying packages</dd></div>
          <div><dt>.CO.ZA DOMAIN</dt><dd>First-year registration with qualifying packages</dd></div>
          <div><dt>SSL INCLUDED</dt><dd>Secure HTTPS</dd></div>
          <div><dt>DAILY BACKUPS</dt><dd>Regular recovery points</dd></div>
          <div><dt>HUMAN SUPPORT</dt><dd>A real person when needed</dd></div>
        </dl>
        <p>For renewal rates and hosting terms, see the website hosting details.</p>
        <Link className="text-link dark-link" href="/website-hosting-south-africa">
          VIEW HOSTING DETAILS <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  )
}

export function PricingSignUpBonus() {
  return (
    <aside className="sign-up-bonus" aria-label="Sign-up bonus">
      <strong>INCLUDED WITH A WEBSITE PACKAGE:</strong>
      <div>
        <p>{SIGN_UP_BONUS_COPY}</p>
        <p className="pricing-payment-note">{PRICING_PAYMENT_NOTE}</p>
      </div>
    </aside>
  )
}

export function HomepageFaqSection() {
  return (
    <section className="faq section-light" id="faq" aria-labelledby="homepage-faq-heading">
      <div className="section-kicker">[ COMMON QUESTIONS ]</div>
      <div className="section-heading">
        <div><h2 id="homepage-faq-heading">GOOD TO<br /><em>KNOW.</em></h2></div>
        <p>Clear answers before we start, so you know what to expect from the project and the relationship after launch.</p>
      </div>
      <div className="faq-list">
        {HOME_FAQS.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
