import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Schema } from '@/components/Schema'
import { Header } from '@/components/home/Header'
import { Footer } from '@/components/home/Footer'
import {
  CategoryFilter,
  InsightGrid,
  InsightsCTA,
  InsightsEmptyState,
  InsightsHero,
  InsightsPagination,
  InsightsSearch,
} from '@/components/insights'
import { buildInsightsHref, normalizeInsightValue } from '@/components/insights/query'
import { getPublishedInsights } from '@/lib/insights'
import { breadcrumbSchema, siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Insights on Web Design, SEO and Digital Strategy | SihleB',
  description: 'Practical insights on web design, search visibility, conversion and website care for South African businesses.',
  alternates: { canonical: '/insights' },
  openGraph: {
    title: 'Insights on Web Design, SEO and Digital Strategy | SihleB',
    description: 'Practical insights on web design, search visibility, conversion and website care for South African businesses.',
    type: 'website',
    url: `${siteUrl}/insights`,
    siteName: 'SihleB Digital Studio',
    locale: 'en_ZA',
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: 'SihleB Digital Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights on Web Design, SEO and Digital Strategy | SihleB',
    description: 'Practical insights on web design, search visibility, conversion and website care for South African businesses.',
    images: [`${siteUrl}/opengraph-image`],
  },
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const pageSize = 9

function singleValue(value: string | string[] | undefined): string | undefined {
  return typeof value === 'string' ? value : undefined
}

function parsePage(value: string | undefined): number {
  if (!value || !isValidPage(value)) return 1
  return Number(value)
}

function isValidPage(value: string): boolean {
  if (!/^[1-9]\d*$/.test(value)) return false
  const parsed = Number(value)
  return Number.isSafeInteger(parsed)
}

export default async function InsightsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const publishedInsights = getPublishedInsights()
  const queryValue = singleValue(params.q)?.trim().replace(/\s+/g, ' ')
  const query = queryValue || undefined
  const categoryValue = singleValue(params.category)
  const categories = [...new Set(
    publishedInsights.flatMap(insight => insight.category ? [insight.category] : []),
  )].sort((a, b) => a.localeCompare(b))
  const selectedCategory = categoryValue
    ? categories.find(category => normalizeInsightValue(category) === normalizeInsightValue(categoryValue))
    : undefined
  const categoryIsInvalid = Boolean(categoryValue && !selectedCategory)
  const searchTerms = query ? normalizeInsightValue(query).split(' ') : []

  const filteredInsights = publishedInsights.filter(insight => {
    if (categoryIsInvalid) return false
    if (selectedCategory && normalizeInsightValue(insight.category ?? '') !== normalizeInsightValue(selectedCategory)) {
      return false
    }
    if (searchTerms.length === 0) return true

    const searchableText = normalizeInsightValue([
      insight.title,
      insight.description,
      insight.excerpt,
      insight.category ?? '',
      ...insight.tags,
    ].join(' '))

    return searchTerms.every(term => searchableText.includes(term))
  })

  const featuredInsight = !query && !selectedCategory && !categoryIsInvalid
    ? publishedInsights[0]
    : undefined
  const listInsights = filteredInsights.filter(insight => insight.slug !== featuredInsight?.slug)
  const pageCount = Math.max(1, Math.ceil(listInsights.length / pageSize))
  const pageValue = singleValue(params.page)

  if (params.page !== undefined && (pageValue === undefined || !isValidPage(pageValue))) {
    redirect(buildInsightsHref({ query, category: selectedCategory, page: 1 }))
  }

  const requestedPage = parsePage(pageValue)
  if (requestedPage > pageCount) {
    redirect(buildInsightsHref({ query, category: selectedCategory, page: pageCount }))
  }

  const currentPage = requestedPage
  const paginatedInsights = listInsights.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )
  const hasFilters = Boolean(query || selectedCategory || categoryIsInvalid)

  return (
    <main id="top" tabIndex={-1} className="landing-page insights-index">
      <Schema data={breadcrumbSchema([
        { name: 'SihleB', path: '/' },
        { name: 'Insights', path: '/insights' },
      ])} />
      <Header contactHref="/#contact" workHref="/work" />
      <InsightsHero featuredInsight={featuredInsight} />

      <section className="insights-discovery section-light" aria-label="Find insights">
        <div className="insights-container">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            query={query}
            allArticlesSelected={!selectedCategory && !categoryIsInvalid}
          />
          <InsightsSearch query={query} category={selectedCategory} hasFilters={hasFilters} />
        </div>
      </section>

      <section className="insights-listing section-light" aria-labelledby="insights-listing-title">
        <div className="insights-container">
          <div className="insights-listing-heading">
            <div>
              <div className="section-kicker">[ THE JOURNAL ]</div>
              <h2 id="insights-listing-title">
                {query ? 'SEARCH RESULTS' : selectedCategory ? selectedCategory.toUpperCase() : 'LATEST ARTICLES'}
              </h2>
            </div>
            {query && <p>Showing published insights matching “{query}”.</p>}
          </div>

          {paginatedInsights.length > 0 ? (
            <InsightGrid insights={paginatedInsights} />
          ) : (
            <InsightsEmptyState
              hasFilters={hasFilters}
              hasFeaturedInsight={Boolean(featuredInsight)}
            />
          )}

          <InsightsPagination
            currentPage={currentPage}
            pageCount={pageCount}
            query={query}
            category={selectedCategory}
          />
        </div>
      </section>

      <InsightsCTA />
      <Footer />
    </main>
  )
}
