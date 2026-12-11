import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { InsightGrid } from '@/components/insights'
import { getPublishedInsights } from '@/lib/insights'

export function InsightsPreviewSection() {
  const insights = getPublishedInsights().slice(0, 3)
  if (insights.length === 0) return null

  return (
    <section className="insights-listing section-light" aria-labelledby="homepage-insights-title">
      <div className="insights-container">
        <div className="insights-listing-heading">
          <div>
            <div className="section-kicker">[ INSIGHTS & RESOURCES ]</div>
            <h2 id="homepage-insights-title">USEFUL INFORMATION FOR<br />BUSINESS OWNERS.</h2>
          </div>
          <Link className="button button-outline" href="/insights">
            ALL INSIGHTS <ArrowUpRight size={15} />
          </Link>
        </div>
        <InsightGrid insights={insights} />
      </div>
    </section>
  )
}
