import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

export type CaseStudy = {
  title: string
  slug: string
  client: string
  problem: string
  solution: string
  result: string
  consent: true
}

const caseStudiesDirectory = path.join(process.cwd(), 'content/case-studies')
const textFields = ['title', 'client', 'problem', 'solution', 'result'] as const

export function isPublishedCaseStudy(value: unknown): value is CaseStudy {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false

  const study = value as Record<string, unknown>
  if (study.consent !== true || typeof study.slug !== 'string') return false
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(study.slug)) return false

  return textFields.every(field =>
    typeof study[field] === 'string' &&
    study[field].trim().length > 0 &&
    !study[field].trim().startsWith('PENDING:'),
  )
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
