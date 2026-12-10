import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type InsightsEmptyStateProps = {
  hasFilters: boolean
  hasFeaturedInsight: boolean
}

export function InsightsEmptyState({ hasFilters, hasFeaturedInsight }: InsightsEmptyStateProps) {
  if (hasFeaturedInsight && !hasFilters) {
    return (
      <div className="insights-empty-state" role="status">
        <h3>More ideas are on the way.</h3>
        <p>The latest insight is featured above. More articles will appear here as they are published.</p>
      </div>
    )
  }

  return (
    <div className="insights-empty-state" role="status">
      <h3>{hasFilters ? 'No matching insights.' : 'No insights published yet.'}</h3>
      <p>
        {hasFilters
          ? 'Try another search or clear the filters to see all published articles.'
          : 'Practical guidance and fresh perspectives will be published here.'}
      </p>
      {hasFilters && (
        <Link className="insights-empty-link" href="/insights">
          CLEAR FILTERS <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
