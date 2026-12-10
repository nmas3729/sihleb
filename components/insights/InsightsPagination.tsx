import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { buildInsightsHref } from './query'

type InsightsPaginationProps = {
  currentPage: number
  pageCount: number
  query?: string
  category?: string
}

function getVisiblePages(currentPage: number, pageCount: number): Array<number | 'ellipsis-start' | 'ellipsis-end'> {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1)

  const pages: Array<number | 'ellipsis-start' | 'ellipsis-end'> = [1]
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(pageCount - 1, currentPage + 1)

  if (start > 2) pages.push('ellipsis-start')
  for (let page = start; page <= end; page += 1) pages.push(page)
  if (end < pageCount - 1) pages.push('ellipsis-end')
  pages.push(pageCount)
  return pages
}

export function InsightsPagination({
  currentPage,
  pageCount,
  query,
  category,
}: InsightsPaginationProps) {
  if (pageCount <= 1) return null

  return (
    <nav className="insights-pagination" aria-label="Insights pages">
      {currentPage > 1 ? (
        <Link
          className="insights-page-direction"
          href={buildInsightsHref({ query, category, page: currentPage - 1 })}
          aria-label={`Go to page ${currentPage - 1}`}
        >
          <ArrowLeft size={15} aria-hidden="true" /> PREVIOUS
        </Link>
      ) : <span className="insights-page-direction is-disabled">PREVIOUS</span>}

      <div className="insights-page-numbers">
        {getVisiblePages(currentPage, pageCount).map((page, index) => {
          if (typeof page !== 'number') {
            return <span aria-hidden="true" className="insights-page-ellipsis" key={`${page}-${index}`}>…</span>
          }
          if (page === currentPage) {
            return <span aria-current="page" className="insights-page-number is-current" key={page}>{page}</span>
          }
          return (
            <Link
              aria-label={`Go to page ${page}`}
              className="insights-page-number"
              href={buildInsightsHref({ query, category, page })}
              key={page}
            >
              {page}
            </Link>
          )
        })}
      </div>

      {currentPage < pageCount ? (
        <Link
          className="insights-page-direction"
          href={buildInsightsHref({ query, category, page: currentPage + 1 })}
          aria-label={`Go to page ${currentPage + 1}`}
        >
          NEXT <ArrowRight size={15} aria-hidden="true" />
        </Link>
      ) : <span className="insights-page-direction is-disabled">NEXT</span>}
    </nav>
  )
}
