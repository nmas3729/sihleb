import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Schema } from '@/components/Schema'
import { Footer } from '@/components/home/Footer'
import { Header } from '@/components/home/Header'
import { InsightGrid } from '@/components/insights/InsightGrid'
import { InsightTableOfContents } from '@/components/insights/InsightTableOfContents'
import { ReadingProgress } from '@/components/insights/ReadingProgress'
import { formatInsightDate } from '@/components/insights/format-date'
import { buildInsightsHref } from '@/components/insights/query'
import { getInsightHeadings } from '@/components/insights/heading-ids'
import { breadcrumbSchema, siteName, siteUrl } from '@/lib/seo'
import { getPublishedInsightBySlug, getPublishedInsights, getRelatedInsights } from '@/lib/insights'
import { createInsightHeadingComponents } from '@/mdx-components'

export function generateStaticParams() {
  return getPublishedInsights().map(insight => ({ slug: insight.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const insight = getPublishedInsightBySlug(slug)
  if (!insight) notFound()

  return {
    title: `${insight.title} | SihleB Insights`,
    description: insight.description,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      title: `${insight.title} | SihleB Insights`,
      description: insight.description,
      type: 'article',
      url: `${siteUrl}/insights/${slug}`,
      siteName,
      locale: 'en_ZA',
      publishedTime: insight.date,
      modifiedTime: insight.updated,
      images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: 'SihleB Digital Studio' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${insight.title} | SihleB Insights`,
      description: insight.description,
      images: [`${siteUrl}/opengraph-image`],
    },
  }
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const insight = getPublishedInsightBySlug(slug)
  if (!insight) notFound()
  const { default: Content } = await import(`@/content/insights/${slug}.mdx`)
  const headings = getInsightHeadings(insight.body)
  const relatedInsights = getRelatedInsights(slug)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: insight.title,
    description: insight.description,
    datePublished: insight.date,
    dateModified: insight.updated,
    author: insight.author === siteName
      ? { '@type': 'Organization', name: insight.author, url: siteUrl }
      : { '@type': 'Person', name: insight.author },
    publisher: { '@type': 'Organization', name: siteName, url: siteUrl },
    mainEntityOfPage: `${siteUrl}/insights/${slug}`,
  }

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
    ...(insight.category
      ? [{ name: insight.category, path: buildInsightsHref({ category: insight.category }) }]
      : []),
    { name: insight.title, path: `/insights/${slug}` },
  ]

  return (
    <main id="top" tabIndex={-1} className="landing-page insight-article-page">
      <Schema data={[breadcrumbSchema(breadcrumbItems), articleSchema]} />
      <ReadingProgress />
      <Header contactHref="/#contact" workHref="/work" />

      <article className="insight-article" id="insight-article">
        <header className="insight-article-header">
          <div className="insight-article-header-inner">
            <nav className="insight-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/insights">Insights</Link></li>
                {insight.category && (
                  <li><Link href={buildInsightsHref({ category: insight.category })}>{insight.category}</Link></li>
                )}
                <li aria-current="page">{insight.title}</li>
              </ol>
            </nav>

            <p className="insight-article-category">{insight.category ?? 'Insights'}</p>
            <h1 className="insight-article-title">{insight.title}</h1>
            <p className="insight-article-description">{insight.description}</p>

            <div className="insight-article-byline">
              <span>By <strong>{insight.author}</strong></span>
              <span>Published <time dateTime={insight.date}>{formatInsightDate(insight.date)}</time></span>
              {insight.updated !== insight.date && (
                <span>Updated <time dateTime={insight.updated}>{formatInsightDate(insight.updated)}</time></span>
              )}
              <span>{insight.readingTimeMinutes} min read</span>
            </div>

            {insight.featuredImage && (
              <div className="insight-article-featured-image">
                <Image
                  src={insight.featuredImage}
                  alt={insight.featuredImageAlt ?? ''}
                  width={1200}
                  height={675}
                  sizes="(max-width: 700px) 100vw, (max-width: 1200px) 92vw, 1200px"
                  preload
                />
              </div>
            )}
          </div>
        </header>

        <div className="insight-reading-layout">
          <InsightTableOfContents headings={headings} />
          <div className="landing-content insight-content" id="insight-article-content">
            <Content components={createInsightHeadingComponents()} />
            <div className="insight-article-back-link">
              <Link href="/insights">Back to all insights</Link>
            </div>
          </div>
        </div>
      </article>

      {relatedInsights.length > 0 && (
        <section className="insight-related section-light" aria-labelledby="insight-related-title">
          <div className="insight-related-inner">
            <div className="section-kicker">[ CONTINUE READING ]</div>
            <h2 id="insight-related-title">Related insights</h2>
            <InsightGrid insights={relatedInsights} />
          </div>
        </section>
      )}

      <footer className="landing-footer insight-article-footer">
        <div>
          <div className="section-kicker">[ PLAN YOUR NEXT STEP ]</div>
          <h2>Ready to make the website work harder?</h2>
          <p>Explore the available starting points or tell us what you are building.</p>
        </div>
        <div className="landing-actions">
          <Link href="/pricing" className="button button-blue">VIEW WEBSITE PRICING</Link>
          <Link href="/#contact" className="landing-text-link">START A PROJECT</Link>
        </div>
      </footer>
      <Footer />
    </main>
  )
}
