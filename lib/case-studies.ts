import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

export type CaseStudy = {
  title: string
  slug: string
  industry: string
  summary: string
  overview: string
  delivered: string[]
  liveUrl: string
  hostedBySihleB?: boolean
  problem?: string
  solution?: string
  results?: CaseStudyResult[]
  testimonial?: CaseStudyTestimonial
  consent: boolean
  consentNote?: string
}

export type CaseStudyResult = {
  label: string
  value: string
  period: string
  source: string
}

export type CaseStudyTestimonial = {
  quote: string
  name: string
  role: string
  approved: boolean
}

const caseStudiesDirectory = path.join(process.cwd(), 'content/case-studies')
const requiredTextFields = ['title', 'industry', 'summary', 'overview', 'liveUrl'] as const

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidUrl(value: unknown) {
  if (!hasText(value)) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function isValidResult(value: unknown): value is CaseStudyResult {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const result = value as Record<string, unknown>
  return ['label', 'value', 'period', 'source'].every(field => hasText(result[field]))
}

function isValidTestimonial(value: unknown): value is CaseStudyTestimonial {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const testimonial = value as Record<string, unknown>
  return typeof testimonial.approved === 'boolean' &&
    ['quote', 'name', 'role'].every(field => hasText(testimonial[field]))
}

export function isPublishedCaseStudy(value: unknown): value is CaseStudy {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false

  const study = value as Record<string, unknown>
  if (study.consent !== true || !hasText(study.slug)) return false
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(study.slug)) return false
  if (!requiredTextFields.every(field => hasText(study[field])) || !isValidUrl(study.liveUrl)) return false
  if (!Array.isArray(study.delivered) || study.delivered.length === 0 || !study.delivered.every(hasText)) return false
  if (study.problem !== undefined && !hasText(study.problem)) return false
  if (study.solution !== undefined && !hasText(study.solution)) return false
  if (study.results !== undefined && (!Array.isArray(study.results) || !study.results.every(isValidResult))) return false
  if (study.testimonial !== undefined && !isValidTestimonial(study.testimonial)) return false
  if (study.hostedBySihleB !== undefined && typeof study.hostedBySihleB !== 'boolean') return false
  return true
}

export function getPublishedCaseStudies(): CaseStudy[] {
  return readdirSync(caseStudiesDirectory)
    .filter(file => file.endsWith('.json'))
    .map(file => JSON.parse(readFileSync(path.join(caseStudiesDirectory, file), 'utf8')) as unknown)
    .filter(isPublishedCaseStudy)
    .sort((left, right) => left.slug.localeCompare(right.slug))
}

export function getPublishedCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getPublishedCaseStudies().find(study => study.slug === slug)
}
