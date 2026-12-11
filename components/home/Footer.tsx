import Link from 'next/link'
import { ProtectedEmailLink } from '@/components/ProtectedEmailLink'
import { WhatsAppLink } from '@/components/home/Header'
import { BUSINESS, LEGAL_FOOTER_COPY } from '@/lib/site-data'
import { CookieSettingsButton } from '@/components/ConsentBanner'

export function Footer() {
  return (
    <footer className="footer dark-section site-footer">
      <div className="footer-grid">
        <div className="footer-studio">
          <p className="footer-wordmark">SIHLEB DIGITAL STUDIO</p>
          <p>Website design, development, hosting and support for South African businesses.</p>
          <p className="footer-division">SihleB Digital Studio, a division of {BUSINESS.legalName} (Reg. No. {BUSINESS.registrationNumber})</p>
          <span className="footer-availability"><i /> AVAILABLE FOR NEW PROJECTS</span>
        </div>
        <div className="footer-column">
          <h2>Navigation</h2>
          <nav aria-label="Main footer navigation">
            <Link href="/web-design-south-africa">Services</Link>
            <Link href="/work">Work</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
        <div className="footer-column">
          <h2>Resources &amp; Support</h2>
          <nav aria-label="Resources and support">
            <Link href="/insights">Insights</Link>
            <Link href="/website-hosting-south-africa">Website hosting and care</Link>
            <Link href="/custom-software-south-africa">Custom Software</Link>
            <Link href="/concept-work">Concept Work</Link>
            <Link href="/pricing#faq">FAQ</Link>
            <Link href="/free-website-audit">Free website check</Link>
          </nav>
        </div>
        <div className="footer-column">
          <h2>Legal</h2>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
            <CookieSettingsButton />
          </nav>
        </div>
        <div className="footer-column footer-contact">
          <h2>Direct Contact &amp; Coverage</h2>
          <ProtectedEmailLink variant="inline" />
          <WhatsAppLink
            className="footer-whatsapp-button"
            ariaLabel="Chat with SihleB on WhatsApp"
          >
            WHATSAPP
          </WhatsAppLink>
          <p>Based in Gauteng · Serving South Africa remotely</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{LEGAL_FOOTER_COPY}</p>
        <span>DAILY BACKUPS · SSL INCLUDED</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
