import Link from 'next/link'
import type { InsightCategory } from '@/lib/insights'
import { buildInsightsHref } from './query'

type CategoryFilterProps = {
  categories: InsightCategory[]
  selectedCategory?: InsightCategory
  query?: string
  allArticlesSelected: boolean
}

export function CategoryFilter({
  categories,
  selectedCategory,
  query,
  allArticlesSelected,
}: CategoryFilterProps) {
  return (
    <nav className="insights-category-nav" aria-label="Insight categories">
      <Link
        className={`insights-category-link${allArticlesSelected ? ' is-active' : ''}`}
        href={buildInsightsHref({ query })}
        aria-current={allArticlesSelected ? 'page' : undefined}
      >
        ALL ARTICLES
      </Link>
      {categories.map(category => {
        const isActive = selectedCategory === category
        return (
          <Link
            className={`insights-category-link${isActive ? ' is-active' : ''}`}
            href={buildInsightsHref({ query, category })}
            aria-current={isActive ? 'page' : undefined}
            key={category}
          >
            {category.toUpperCase()}
          </Link>
        )
      })}
    </nav>
  )
}
