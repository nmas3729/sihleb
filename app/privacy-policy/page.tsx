// Legal text: must be reviewed by a qualified South African legal professional before being relied on.

import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | SihleB Digital Studio',
  description: 'How SihleB Digital Studio collects, uses, stores and protects personal information.',
  alternates: { canonical: 'https://sihleb.co.za/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | SihleB Digital Studio',
    description: 'How SihleB Digital Studio collects, uses, stores and protects personal information.',
    url: 'https://sihleb.co.za/privacy-policy',
    type: 'website',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>Who we are</h2>
        <p>SihleB Digital Studio is a division of NMAS INNOVATIONS (Pty) Ltd, registration number 2023/727067/07. You can contact us at <a href="mailto:hello@sihleb.co.za">hello@sihleb.co.za</a>.</p>
        <p>Our Information Officer is Mzoxolo Beqezi, appointed on 10 May 2023 and registered with the Information Regulator of South Africa (registration number 2026-069307) for NMAS Innovations (Pty) Ltd, of which SihleB Digital Studio is a division. You can contact the Information Officer at mzoxolo@sihleb.co.za.</p>
        <p>Registered address: 1601 Senzo Crescent, Etwatwa Ext 2, Daveyton.</p>
      </section>

      <section>
        <h2>Information we collect</h2>
        <p>When you submit an enquiry, we may collect your name, email address, phone number, website URL, service interest, message, budget or package selection, and the request details needed to handle your submission.</p>
        <p>When analytics is enabled after your consent, we may collect technical data about your visit and interactions with the website. We do not use enquiry form fields in analytics events.</p>
      </section>

      <section>
        <h2>How we use information</h2>
        <p>We use personal information to respond to enquiries, prepare quotations, deliver and support websites, and measure website performance. We do not sell personal information.</p>
      </section>

      <section>
        <h2>Service providers</h2>
        <p>We use Resend to deliver emails, Upstash to apply rate limits and securely store enquiries, Google Analytics when you accept analytics cookies, Cloudflare for security, delivery and Turnstile security checks, our hosting provider, and Google PageSpeed Insights when you submit a website for a free audit. When you use our free website check, the web address you enter is sent to Google&apos;s PageSpeed Insights service to generate your report. We use Cloudflare Turnstile on our forms to help prevent spam and abuse; Cloudflare may process technical information from your browser for this purpose.</p>
        <p>Some of our service providers may process information outside South Africa; we take reasonable steps to ensure it is protected.</p>
      </section>

      <section>
        <h2>Retention</h2>
        <p>Enquiries that do not become projects are deleted after 24 months. Client and billing records are kept for as long as the law requires.</p>
      </section>

      <section>
        <h2>Your rights under POPIA</h2>
        <p>You may request access to your personal information, request correction or deletion, or object to its processing. You may also lodge a complaint with the Information Regulator of South Africa.</p>
        <p>To exercise these rights, email <a href="mailto:hello@sihleb.co.za">hello@sihleb.co.za</a>.</p>
      </section>

      <section>
        <h2>Cookies and analytics</h2>
        <p>See our <Link href="/cookie-policy">Cookie Policy</Link> for details about essential storage and Google Analytics consent.</p>
      </section>
    </LegalPage>
  )
}
