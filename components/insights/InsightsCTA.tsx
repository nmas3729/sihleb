import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function InsightsCTA() {
  return (
    <footer className="insights-cta dark-section">
      <div className="insights-container insights-cta-inner">
        <div>
          <div className="section-kicker">[ READY WHEN YOU ARE ]</div>
          <h2>Make your next move<br /><em>with clarity.</em></h2>
          <p>Tell us what your business needs from its website. We’ll help you plan a practical next step.</p>
        </div>
        <Link className="button button-blue" href="/#contact">
          START A PROJECT <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}
