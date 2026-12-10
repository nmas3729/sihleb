import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { buildInsightsHref } from './query'

type InsightsSearchProps = {
  query?: string
  category?: string
  hasFilters: boolean
}

export function InsightsSearch({ query, category, hasFilters }: InsightsSearchProps) {
  return (
    <div className="insights-search-area">
      <form className="insights-search-form" action="/insights" method="get" role="search">
        {category && <input type="hidden" name="category" value={category} />}
        <label className="sr-only" htmlFor="insights-search">Search published insights</label>
        <input
          id="insights-search"
          name="q"
          type="search"
          placeholder="Search articles, topics and tags"
          defaultValue={query}
        />
        <button className="button button-blue" type="submit">
          SEARCH <ArrowRight size={15} aria-hidden="true" />
        </button>
      </form>
      {hasFilters && (
        <Link className="insights-clear-filters" href="/insights">
          <X size={14} aria-hidden="true" /> CLEAR FILTERS
        </Link>
      )}
      {query && category && (
        <Link className="insights-clear-search" href={buildInsightsHref({ category })}>
          Clear search
        </Link>
      )}
    </div>
  )
}
