import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Schema } from '@/components/Schema'
import { Footer } from '@/components/home/Footer'
import { Header } from '@/components/home/Header'
import { ExpressEnquiryForm } from '@/components/home/ExpressEnquiryForm'
import { HeroShowcase } from '@/components/HeroShowcase'
import {
  EXPRESS_CONTENT,
  EXPRESS_PAYMENT_OPTIONS,
  EXPRESS_YEAR_2_COPY,
} from '@/lib/site-data'
import { expressPageMetadata, serviceSchema } from '@/lib/seo'

export const metadata: Metadata = expressPageMetadata

export default async function ExpressPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <>
      <Header contactHref="#express-intake" workHref="/work" />
      <main id="top" tabIndex={-1} className="landing-page express-page">
        <Schema data={serviceSchema({
          name: 'SihleB Express one-page website',
          description: EXPRESS_CONTENT.description,
          path: '/express',
        })} />

      <section className="landing-hero express-hero">
        <div className="section-kicker">{EXPRESS_CONTENT.eyebrow}</div>
        <h1>{EXPRESS_CONTENT.heading[0]}<br />{EXPRESS_CONTENT.heading[1]}</h1>
        <p>{EXPRESS_CONTENT.intro}</p>
        <p className="express-template-note">{EXPRESS_CONTENT.template}</p>
        <div className="landing-actions">
          <a className="button button-blue" href="#express-pricing">{EXPRESS_CONTENT.continueLabel} <ArrowDownRight size={16} /></a>
          <a className="landing-text-link" href="#express-intake">{EXPRESS_CONTENT.startLabel} <ArrowUpRight size={15} /></a>
        </div>
        <HeroShowcase variant="compact" />
      </section>

      <section className="express-personalization section-light" aria-labelledby="express-personalization-heading">
        <div className="express-section-heading">
          <div>
            <div className="section-kicker">{EXPRESS_CONTENT.personalizationEyebrow}</div>
            <h2 id="express-personalization-heading">{EXPRESS_CONTENT.personalizationHeading[0]}<br /><em>{EXPRESS_CONTENT.personalizationHeading[1]}</em></h2>
          </div>
        </div>
        <div className="express-compare-grid">
          <article>
            <h3>{EXPRESS_CONTENT.personalizedHeading}</h3>
            <ul>{EXPRESS_CONTENT.personalized.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
          <article>
            <h3>{EXPRESS_CONTENT.fixedHeading}</h3>
            <ul>{EXPRESS_CONTENT.fixed.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>
      </section>

      <section id="express-pricing" className="express-pricing section-white" aria-labelledby="express-pricing-heading">
        <div className="section-kicker">{EXPRESS_CONTENT.pricingEyebrow}</div>
        <div className="express-section-heading">
          <h2 id="express-pricing-heading">{EXPRESS_CONTENT.pricingHeading}</h2>
          <p>{EXPRESS_CONTENT.pricingIntro}</p>
        </div>
        <div className="express-price-grid">
          {EXPRESS_PAYMENT_OPTIONS.map(option => (
            <article className="express-price-card" key={option.value}>
              <span>{option.title}</span>
              <strong>{option.price}</strong>
              <p>{option.includes}</p>
            </article>
          ))}
        </div>
        <p className="express-tax-note">{EXPRESS_CONTENT.vatNote}</p>
        <p className="express-year-two"><strong>{EXPRESS_CONTENT.yearTwoHeading}</strong> — {EXPRESS_YEAR_2_COPY}</p>
        <div className="express-plan-guardrails">
          <h3>{EXPRESS_CONTENT.guardrailsHeading}</h3>
          <ul>
            <li>{EXPRESS_CONTENT.startClock}</li>
            <li>{EXPRESS_CONTENT.automatedBilling}</li>
            <li>{EXPRESS_CONTENT.handover}</li>
            <li>{EXPRESS_CONTENT.nonPayment}</li>
          </ul>
        </div>
        <Link className="express-back-link" href="/pricing">{EXPRESS_CONTENT.backToStudio}</Link>
      </section>

      <section className="express-scope section-light" aria-labelledby="express-included-heading">
        <div className="express-scope-column">
          <div className="section-kicker">{EXPRESS_CONTENT.includedEyebrow}</div>
          <h2 id="express-included-heading">{EXPRESS_CONTENT.includedHeading}</h2>
          <ul>{EXPRESS_CONTENT.included.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="express-scope-column express-excluded">
          <div className="section-kicker">{EXPRESS_CONTENT.excludedEyebrow}</div>
          <h2>{EXPRESS_CONTENT.excludedHeading}</h2>
          <ul>{EXPRESS_CONTENT.excluded.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section id="express-intake" className="final-cta dark-section express-intake">
        <div className="cta-lines" />
        <div className="section-kicker">{EXPRESS_CONTENT.intakeEyebrow}</div>
        <h2>{EXPRESS_CONTENT.intakeHeading[0]}<br /><em>{EXPRESS_CONTENT.intakeHeading[1]}</em></h2>
        <p>{EXPRESS_CONTENT.intakeIntro}</p>
        <ExpressEnquiryForm nonce={nonce} />
      </section>

      </main>
      <Footer />
    </>
  )
}
