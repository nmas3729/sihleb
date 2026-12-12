import Image from 'next/image'
import Link from 'next/link'
import { HeroShowcase } from '@/components/HeroShowcase'
import { ArrowUpRight } from 'lucide-react'
import type { Insight } from '@/lib/insights'
import { formatInsightDate } from './format-date'

export function InsightsHero({ featuredInsight }: { featuredInsight?: Insight }) {
  return (
    <section className="insights-hero dark-section">
      <div className="insights-container">
        <div className="insights-hero-intro">
          <div>
            <div className="section-kicker">[ INSIGHTS / SIHLEB DIGITAL STUDIO ]</div>
            <h1>INSIGHTS<span>.</span></h1>
          </div>
          <p>
            Articles on website design, SEO, pricing and website care for South African
            businesses.
          </p>
        </div>
        <HeroShowcase variant="compact" />

        {featuredInsight && (
          <Link className="insights-featured" href={`/insights/${featuredInsight.slug}`}>
            <div className="insights-featured-copy">
              <span className="insights-featured-label">[ FEATURED INSIGHT ]</span>
              <div className="insight-meta insight-meta-light">
                {featuredInsight.category && <span>{featuredInsight.category}</span>}
                <time dateTime={featuredInsight.date}>{formatInsightDate(featuredInsight.date)}</time>
                <span>{featuredInsight.readingTimeMinutes} min read</span>
              </div>
              <h2>{featuredInsight.title}</h2>
              <p>{featuredInsight.excerpt}</p>
              <span className="insights-read-link">READ THE INSIGHT <ArrowUpRight size={16} aria-hidden="true" /></span>
            </div>
            {featuredInsight.featuredImage && (
              <div className="insights-featured-image">
                <Image
                  src={featuredInsight.featuredImage}
                  alt={featuredInsight.featuredImageAlt ?? ''}
                  width={1200}
                  height={675}
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 45vw, 560px"
                />
              </div>
            )}
          </Link>
        )}
      </div>
    </section>
  )
}
