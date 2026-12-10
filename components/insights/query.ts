export type InsightsHrefOptions = {
  query?: string
  category?: string
  page?: number
}

export function normalizeInsightValue(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

export function buildInsightsHref({ query, category, page }: InsightsHrefOptions): string {
  const params = new URLSearchParams()
  const normalizedQuery = query?.trim()

  if (normalizedQuery) params.set('q', normalizedQuery)
  if (category) params.set('category', category)
  if (page && page > 1) params.set('page', String(page))

  const search = params.toString()
  return search ? `/insights?${search}` : '/insights'
}
