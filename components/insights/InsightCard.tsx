import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Insight } from '@/lib/insights'
import { formatInsightDate } from './format-date'

export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <article className="insight-card">
      <Link className="insight-card-link" href={`/insights/${insight.slug}`}>
        {insight.featuredImage && (
          <div className="insight-card-image">
            <Image
              src={insight.featuredImage}
              alt={insight.featuredImageAlt ?? ''}
              width={1200}
              height={675}
              sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
            />
          </div>
        )}
        <div className="insight-card-body">
          <div className="insight-card-category">{insight.category ?? 'INSIGHTS'}</div>
          <h3>{insight.title}</h3>
          <p>{insight.excerpt}</p>
          <div className="insight-card-footer">
            <div className="insight-meta">
              <time dateTime={insight.date}>{formatInsightDate(insight.date)}</time>
              <span>{insight.readingTimeMinutes} min read</span>
            </div>
            <span className="insight-card-read">READ <ArrowUpRight size={15} aria-hidden="true" /></span>
          </div>
        </div>
      </Link>
    </article>
  )
}
