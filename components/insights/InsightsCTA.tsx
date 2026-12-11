import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function InsightsCTA() {
  return (
    <footer className="insights-cta dark-section">
      <div className="insights-container insights-cta-inner">
        <div>
          <div className="section-kicker">[ DISCUSS YOUR WEBSITE ]</div>
          <h2>Planning a<br /><em>new website?</em></h2>
          <p>Tell us what you need, when you plan to launch and what you have ready. We’ll discuss a suitable scope and quote.</p>
        </div>
        <Link className="button button-blue" href="/#contact">
          START A PROJECT <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}
