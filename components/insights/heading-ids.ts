import { isValidElement, type ReactNode } from 'react'

export type InsightHeading = {
  id: string
  level: 2 | 3
  text: string
}

export function slugifyHeading(value: string): string {
  const slug = value
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-|-$/g, '')

  return slug || 'section'
}

export function createHeadingIdGenerator(): (value: string) => string {
  const occurrences = new Map<string, number>()

  return value => {
    const base = slugifyHeading(value)
    const occurrence = occurrences.get(base) ?? 0
    occurrences.set(base, occurrence + 1)
    return occurrence === 0 ? base : `${base}-${occurrence + 1}`
  }
}

export function getHeadingTextFromNode(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint') {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(getHeadingTextFromNode).join('')
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getHeadingTextFromNode(node.props.children)
  }
  return ''
}

function getPlainHeadingText(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/(`+)(.*?)\1/g, '$2')
    .replace(/[*_~]/g, '')
    .replace(/\\([\\`*_{}\[\]()#+.!>~-])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getInsightHeadings(body: string): InsightHeading[] {
  const headings: InsightHeading[] = []
  const lines = body.split(/\r?\n/)
  const nextId = createHeadingIdGenerator()
  let fence: { character: string; length: number } | undefined

  const addHeading = (level: 2 | 3, source: string) => {
    const text = getPlainHeadingText(source) || 'Section'
    headings.push({ id: nextId(text), level, text })
  }

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index]
    const fenceMarker = line.match(/^ {0,3}(`{3,}|~{3,})/)

    if (fence) {
      if (fenceMarker?.[1][0] === fence.character && fenceMarker[1].length >= fence.length) {
        fence = undefined
      }
      continue
    }

    if (fenceMarker) {
      fence = { character: fenceMarker[1][0], length: fenceMarker[1].length }
      continue
    }

    const normalizedLine = line.replace(/^(?: {0,3}>\s?)+/, '').replace(/^ {0,3}/, '')
    const atxHeading = normalizedLine.match(/^(#{2,3})(?:[ \t]+|$)(.*)$/)

    if (atxHeading) {
      const source = atxHeading[2].replace(/[ \t]+#+[ \t]*$/, '').trim()
      addHeading(atxHeading[1].length === 2 ? 2 : 3, source)
      continue
    }

    const setextHeading = normalizedLine.trim() &&
      lines[index + 1]?.match(/^ {0,3}-{3,}[ \t]*$/)
    if (setextHeading) {
      addHeading(2, normalizedLine.trim())
      index += 1
    }
  }

  return headings
}
