import type { Insight } from '@/lib/insights'
import { InsightCard } from './InsightCard'

export function InsightGrid({ insights }: { insights: Insight[] }) {
  return (
    <div className="insight-grid">
      {insights.map(insight => <InsightCard insight={insight} key={insight.slug} />)}
    </div>
  )
}
