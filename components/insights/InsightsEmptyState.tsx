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
        <h3>More articles coming soon.</h3>
        <p>The latest article is featured above. New articles will be listed here when published.</p>
      </div>
    )
  }

  return (
    <div className="insights-empty-state" role="status">
      <h3>{hasFilters ? 'No articles match those filters.' : 'No articles published yet.'}</h3>
      <p>
        {hasFilters
          ? 'Try another search or clear the filters to view all published articles.'
          : 'Published articles will appear here.'}
      </p>
      {hasFilters && (
        <Link className="insights-empty-link" href="/insights">
          CLEAR FILTERS <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
