import 'server-only'

import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const insightsDirectory = path.join(process.cwd(), 'content/insights')
const publicDirectory = path.join(process.cwd(), 'public')
const wordsPerMinute = 200 // Deterministic editorial estimate.

export const INSIGHT_CATEGORIES = [
  'Web Design',
  'SEO',
  'Conversion',
  'Website Care',
  'Digital Strategy',
] as const

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number]

export type Insight = {
  slug: string
  title: string
  description: string
  date: string
  excerpt: string
  updated: string
  category?: InsightCategory
  tags: string[]
  featuredImage?: string
  featuredImageAlt?: string
  author: string
  draft: boolean
  readingTimeMinutes: number
  body: string
}

function isInsightCategory(value: string): value is InsightCategory {
  return INSIGHT_CATEGORIES.some(category => category === value)
}

function isNonEmptyStringArray(value: unknown): value is string[] {
  return Array.isArray(value) &&
    value.every(item => typeof item === 'string' && item.trim() !== '')
}

function articleError(filename: string, message: string): Error {
  return new Error(`Invalid insight article "${filename}": ${message}`)
}

function requiredString(
  data: Record<string, unknown>,
  field: string,
  filename: string,
): string {
  const value = data[field]
  if (typeof value !== 'string' || value.trim() === '') {
    throw articleError(filename, `"${field}" must be a non-empty string`)
  }
  return value.trim()
}

function optionalString(
  data: Record<string, unknown>,
  field: string,
  filename: string,
): string | undefined {
  const value = data[field]
  if (value === undefined) return undefined
  if (typeof value !== 'string' || value.trim() === '') {
    throw articleError(filename, `"${field}" must be a non-empty string when provided`)
  }
  return value.trim()
}

function validatedIsoDate(value: string, field: string, filename: string): string {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value)
  const validDate = dateOnly && !Number.isNaN(Date.parse(`${value}T00:00:00.000Z`))
  if (!validDate || new Date(`${value}T00:00:00.000Z`).toISOString().slice(0, 10) !== value) {
    throw articleError(filename, `"${field}" must be a valid ISO date in YYYY-MM-DD format`)
  }
  return value
}

function dateField(data: Record<string, unknown>, field: string, filename: string): string {
  const value = data[field]
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  if (typeof value !== 'string' || value.trim() === '') {
    throw articleError(filename, `"${field}" must be a valid ISO date in YYYY-MM-DD format`)
  }
  return validatedIsoDate(value.trim(), field, filename)
}

function validateSlug(slug: string, filename: string): string {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw articleError(filename, 'filename must use a lowercase, hyphen-separated slug')
  }
  return slug
}

function calculateReadingTime(body: string): number {
  const readableText = body
    .replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, ' $1 ')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/^\s{0,3}(?:#{1,6}\s+|>\s?|[-*+]\s+|\d+\.\s+)/gm, '')
    .replace(/[`*_~|]/g, ' ')

  const words = readableText.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? []
  return Math.max(1, Math.ceil(words.length / wordsPerMinute))
}

function validateFeaturedImage(
  value: string | undefined,
  altText: string | undefined,
  filename: string,
): void {
  if (!value) return

  const prefix = '/images/insights/'
  const segments = value.slice(prefix.length).split('/')
  const validPath =
    value.startsWith(prefix) &&
    !value.startsWith('//') &&
    !/[?#\\]/.test(value) &&
    segments.every(segment => segment && segment !== '.' && segment !== '..') &&
    /\.(?:avif|gif|jpe?g|png|webp)$/i.test(value)

  if (!validPath) {
    throw articleError(filename, '"featuredImage" must be a local image path under /images/insights/')
  }

  const imagePath = path.resolve(publicDirectory, `.${value}`)
  if (!imagePath.startsWith(`${publicDirectory}${path.sep}`) || !fs.existsSync(imagePath)) {
    throw articleError(filename, `"featuredImage" does not resolve to a file in public: ${value}`)
  }
  try {
    if (!fs.statSync(imagePath).isFile()) {
      throw articleError(filename, `"featuredImage" does not resolve to a file in public: ${value}`)
    }
  } catch (error) {
    if (error instanceof Error && error.message.startsWith(`Invalid insight article "${filename}"`)) {
      throw error
    }
    throw articleError(filename, `"featuredImage" does not resolve to a file in public: ${value}`)
  }

  if (!altText) {
    throw articleError(filename, '"featuredImageAlt" is required when "featuredImage" is set')
  }
}

function parseInsight(filename: string): Insight {
  const filePath = path.join(insightsDirectory, filename)
  let parsed: ReturnType<typeof matter>

  try {
    parsed = matter(fs.readFileSync(filePath, 'utf8'))
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'frontmatter could not be parsed'
    throw articleError(filename, detail)
  }

  const data = parsed.data as Record<string, unknown>
  const slug = validateSlug(filename.slice(0, -'.mdx'.length), filename)
  const title = requiredString(data, 'title', filename)
  const description = requiredString(data, 'description', filename)
  const date = dateField(data, 'date', filename)
  const updated = data.updated === undefined
    ? date
    : dateField(data, 'updated', filename)
  const excerpt = optionalString(data, 'excerpt', filename) ?? description
  const author = optionalString(data, 'author', filename) ?? 'SihleB Digital Studio'
  const featuredImage = optionalString(data, 'featuredImage', filename)
  const featuredImageAlt = optionalString(data, 'featuredImageAlt', filename)
  const categoryValue = optionalString(data, 'category', filename)

  if (categoryValue !== undefined && !isInsightCategory(categoryValue)) {
    throw articleError(
      filename,
      `"category" must be one of: ${INSIGHT_CATEGORIES.join(', ')}`,
    )
  }

  const tagsValue = data.tags ?? []
  if (!isNonEmptyStringArray(tagsValue)) {
    throw articleError(filename, '"tags" must be an array of non-empty strings')
  }

  const draftValue = data.draft
  if (draftValue !== undefined && typeof draftValue !== 'boolean') {
    throw articleError(filename, '"draft" must be a boolean when provided')
  }

  validateFeaturedImage(featuredImage, featuredImageAlt, filename)

  return {
    slug,
    title,
    description,
    date,
    excerpt,
    updated,
    category: categoryValue,
    tags: [...new Set(tagsValue.map(tag => tag.trim()))],
    featuredImage,
    featuredImageAlt,
    author,
    draft: draftValue === undefined ? true : draftValue,
    readingTimeMinutes: calculateReadingTime(parsed.content),
    body: parsed.content.trim(),
  }
}

function getValidatedInsights(): Insight[] {
  let filenames: string[]
  try {
    filenames = fs.readdirSync(insightsDirectory)
      .filter(filename => filename.endsWith('.mdx'))
      .sort()
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'directory could not be read'
    throw new Error(`Unable to read insights directory "${insightsDirectory}": ${detail}`)
  }

  const slugs = new Set<string>()
  const insights = filenames.map(filename => {
    const insight = parseInsight(filename)
    if (slugs.has(insight.slug)) {
      throw articleError(filename, `duplicate slug "${insight.slug}"`)
    }
    slugs.add(insight.slug)
    return insight
  })

  return insights.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

export function getPublishedInsights(): Insight[] {
  return getValidatedInsights().filter(insight => !insight.draft)
}

export function getPublishedInsightBySlug(slug: string): Insight | undefined {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined
  return getPublishedInsights().find(insight => insight.slug === slug)
}

export function getInsightCategories(): InsightCategory[] {
  return [...new Set(
    getPublishedInsights()
      .flatMap(insight => insight.category ? [insight.category] : []),
  )].sort((a, b) => a.localeCompare(b))
}

export function getInsightTags(): string[] {
  return [...new Set(getPublishedInsights().flatMap(insight => insight.tags))]
    .sort((a, b) => a.localeCompare(b))
}

export function getRelatedInsights(slug: string, limit = 3): Insight[] {
  if (!Number.isInteger(limit) || limit <= 0) return []

  const insights = getPublishedInsights()
  const current = insights.find(insight => insight.slug === slug)
  if (!current) return []

  const related = insights
    .filter(insight => insight.slug !== slug)
    .map(insight => ({
      insight,
      score:
        (current.category && insight.category === current.category ? 3 : 0) +
        insight.tags.filter(tag => current.tags.includes(tag)).length * 2,
    }))
    .sort((a, b) =>
      b.score - a.score ||
      b.insight.date.localeCompare(a.insight.date) ||
      a.insight.slug.localeCompare(b.insight.slug),
    )

  return related.slice(0, limit).map(entry => entry.insight)
}
