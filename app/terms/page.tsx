// Legal text: must be reviewed by a qualified South African legal professional before being relied on.

import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { BUSINESS_EMAIL_RENEWAL_COPY } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Terms of Service | SihleB Digital Studio',
  description: 'Terms for website design, development, hosting and support services supplied by SihleB Digital Studio.',
  alternates: { canonical: 'https://sihleb.co.za/terms' },
  openGraph: {
    title: 'Terms of Service | SihleB Digital Studio',
    description: 'Terms for website design, development, hosting and support services supplied by SihleB Digital Studio.',
    url: 'https://sihleb.co.za/terms',
    type: 'website',
  },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <section>
        <h2>Scope and quotations</h2>
        <p>Services are supplied according to the agreed project scope and quotation. Eligible website projects may be completed within 7–14 days once scope, initial payment and required content are confirmed.</p>
        <p>Changes requested after launch are quoted before work begins unless they are already covered by an agreed support plan.</p>
      </section>

      <section>
        <h2>Pricing and payment</h2>
        <p>Prices are stated in South African rand (ZAR). SihleB Digital Studio is not VAT registered.</p>
        <p>A 50% deposit is required to start a project. The balance is confirmed in each written quote.</p>
        <p>Cancellation, refund and change terms for each project are set out in the written quote or agreement for that project.</p>
      </section>

      <section>
        <h2>Hosting, domain and email</h2>
        <p>Eligible website packages include 12 months of managed hosting, one .co.za domain registration for the first year, and three business email accounts for the first 12 months.</p>
        <p>After the first year, hosting renews at R149.99 per month. {BUSINESS_EMAIL_RENEWAL_COPY} The client pays the domain renewal fee.</p>
      </section>

      <section>
        <h2>Content and hosting access</h2>
        <p>The client owns their website content and may move their hosting to another provider at any time.</p>
      </section>

      <section>
        <h2>Liability and governing law</h2>
        <p>Our liability is governed by the written agreement for each project and applicable South African law.</p>
        <p>These terms are governed by the laws of the Republic of South Africa.</p>
      </section>
    </LegalPage>
  )
}
