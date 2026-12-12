import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'

export type AuditOpportunity = {
  title: string
  estimatedSavingsMs: number
}

export type AuditResult = {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
  opportunities: AuditOpportunity[]
  lcpMs: number
  cls: number
  totalBlockingTimeMs: number
}

type PageSpeedResponse = {
  lighthouseResult?: {
    categories?: Record<string, { score?: number }>
    audits?: Record<string, {
      title?: string
      numericValue?: number
      details?: {
        type?: string
        overallSavingsMs?: number
      }
    }>
  }
}

function isPrivateAddress(address: string) {
  const normalized = address.toLowerCase().replace(/^::ffff:/, '')
  const version = isIP(normalized)
  if (version === 4) {
    const [a, b] = normalized.split('.').map(Number)
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    )
  }

  if (version === 6) {
    return (
      normalized === '::' ||
      normalized === '::1' ||
      normalized.startsWith('fc') ||
      normalized.startsWith('fd') ||
      normalized.startsWith('fe8') ||
      normalized.startsWith('fe9') ||
      normalized.startsWith('fea') ||
      normalized.startsWith('feb')
    )
  }

  return true
}

export function isPublicIpAddress(address: string) {
  return isIP(address) !== 0 && !isPrivateAddress(address)
}

export async function resolvePublicAddresses(hostname: string) {
  const addresses = await lookup(hostname, { all: true, verbatim: true })
  return addresses.map(address => address.address)
}

export async function validateAuditUrl(
  value: string,
  resolveAddresses: (hostname: string) => Promise<string[]> = resolvePublicAddresses,
) {
  if (!value || value.length > 2048) return null

  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    return null
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
  if (parsed.username || parsed.password) return null
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') return null

  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    isIP(hostname)
  ) return null

  let addresses: string[]
  try {
    addresses = await resolveAddresses(hostname)
  } catch {
    return null
  }
  if (!addresses.length || addresses.some(address => !isPublicIpAddress(address))) return null

  parsed.hash = ''
  return parsed.toString()
}

function score(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.round(Math.max(0, Math.min(1, value)) * 100)
    : 0
}

function metricValue(audits: Record<string, { numericValue?: number }>, key: string) {
  return typeof audits[key]?.numericValue === 'number'
    ? Math.max(0, audits[key].numericValue ?? 0)
    : 0
}

export function parsePageSpeedResponse(payload: PageSpeedResponse): AuditResult {
  const categories = payload.lighthouseResult?.categories ?? {}
  const audits = payload.lighthouseResult?.audits ?? {}
  const opportunities = Object.values(audits)
    .filter(audit => audit.details?.type === 'opportunity' && audit.title)
    .map(audit => ({
      title: audit.title ?? '',
      estimatedSavingsMs: Math.max(0, audit.details?.overallSavingsMs ?? 0),
    }))
    .sort((a, b) => b.estimatedSavingsMs - a.estimatedSavingsMs)
    .slice(0, 3)

  return {
    performance: score(categories.performance?.score),
    accessibility: score(categories.accessibility?.score),
    bestPractices: score(categories['best-practices']?.score),
    seo: score(categories.seo?.score),
    opportunities,
    lcpMs: metricValue(audits, 'largest-contentful-paint'),
    cls: metricValue(audits, 'cumulative-layout-shift'),
    totalBlockingTimeMs: metricValue(audits, 'total-blocking-time'),
  }
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>\"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] || character)
}
