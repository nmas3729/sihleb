// Legal text: must be reviewed by a qualified South African legal professional before being relied on.

import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Cookie Policy | SihleB Digital Studio',
  description: 'How SihleB Digital Studio uses essential storage and consent-based Google Analytics cookies.',
  alternates: { canonical: 'https://sihleb.co.za/cookie-policy' },
  openGraph: {
    title: 'Cookie Policy | SihleB Digital Studio',
    description: 'How SihleB Digital Studio uses essential storage and consent-based Google Analytics cookies.',
    url: 'https://sihleb.co.za/cookie-policy',
    type: 'website',
  },
}

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy">
      <section>
        <h2>Essential storage</h2>
        <p>We store your analytics consent choice in local storage under the name <code>sihleb-consent</code>. This remembers whether you accepted or declined analytics and is not used to identify you.</p>
      </section>

      <section>
        <h2>Google Analytics</h2>
        <p>Google Analytics cookies and measurement are disabled until you accept analytics. If you accept, Google Analytics may use cookies or similar technologies to measure visits and interactions.</p>
        <p>We do not send names, email addresses, phone numbers or message text from enquiry forms to Google Analytics.</p>
      </section>

      <section>
        <h2>Security checks</h2>
        <p>Cloudflare Turnstile is used as a security measure on enquiry and website audit forms. It may process technical information needed to assess automated abuse. <strong>[PENDING: confirm wording with legal adviser]</strong></p>
      </section>

      <section>
        <h2>Changing your choice</h2>
        <p>Use the Cookie settings button in the footer to reopen the consent banner. Declining keeps analytics off. If you change your choice, the new setting applies on the next page load.</p>
      </section>
    </LegalPage>
  )
}
