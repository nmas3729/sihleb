import Link from 'next/link'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { HOME_FAQS, HOSTING_OFFER_COPY, HOSTING_RENEWAL_COPY, PRICING_PAYMENT_NOTE, SIGN_UP_BONUS_COPY } from '@/lib/site-data'

const audiences = [
  'Professional services',
  'Hospitality',
  'Creative businesses',
  'Growing companies',
  'Founders',
  'Established brands',
] as const

export function AudienceSection() {
  return (
    <section className="credibility section-light" aria-labelledby="built-for-heading">
      <div>
        <div className="section-kicker">[ BUILT FOR ]</div>
        <h2 id="built-for-heading">BUSINESSES<br /><em>THAT MEAN BUSINESS.</em></h2>
      </div>
      <div className="credibility-copy">
        <p className="large-copy">We work with South African businesses that have something worth saying and want their online presence to reflect it.</p>
        <div className="audience-list">
          {audiences.map(audience => <span key={audience}>{audience}</span>)}
        </div>
      </div>
      <div className="proof-note">
        <span>REMOTE DELIVERY</span>
        <strong>Remote delivery across South Africa and SADC, with direct communication and a single point of contact.</strong>
      </div>
    </section>
  )
}

export function HostingValueSection() {
  return (
    <section className="hosting-value section-light" aria-labelledby="hosting-value-heading">
      <div className="hosting-value-copy">
        <div className="section-kicker">[ HOSTING + SUPPORT ]</div>
        <h2 id="hosting-value-heading">YOUR WEBSITE.<br /><em>LOOKED AFTER.</em></h2>
        <p>Launch day is only the beginning. We keep the practical parts handled so your website stays secure, available and useful.</p>
      </div>
      <div className="hosting-value-details">
        <dl className="hosting-value-grid">
          <div><dt>12 MONTHS</dt><dd>Free hosting</dd></div>
          <div><dt>FREE</dt><dd>.co.za domain</dd></div>
          <div><dt>SSL INCLUDED</dt><dd>Secure HTTPS</dd></div>
          <div><dt>DAILY BACKUPS</dt><dd>Regular recovery points</dd></div>
          <div><dt>HUMAN SUPPORT</dt><dd>A real person when needed</dd></div>
        </dl>
        <p>{HOSTING_OFFER_COPY} {HOSTING_RENEWAL_COPY}</p>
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
      <strong>SIGN-UP BONUS:</strong>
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
