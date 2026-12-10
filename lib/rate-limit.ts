import { createHash } from 'node:crypto'
import { isIP } from 'node:net'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export type EnquiryScope = 'project'

export type RateLimitResult = {
  limited: boolean
  retryAfterSeconds: number
}

export interface EnquiryProtection {
  checkRateLimit(scope: EnquiryScope, clientIp: string): Promise<RateLimitResult>
  claimRequestId(scope: EnquiryScope, requestId: string): Promise<boolean>
}

export class EnquiryProtectionUnavailableError extends Error {
  constructor() {
    super('Enquiry protection is not configured or available.')
    this.name = 'EnquiryProtectionUnavailableError'
  }
}

let redis: Redis | undefined
const limiters = new Map<EnquiryScope, Ratelimit>()

function getRedis() {
  if (redis) return redis

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()

  if (!url || !token) throw new EnquiryProtectionUnavailableError()

  try {
    const parsedUrl = new URL(url)
    if (parsedUrl.protocol !== 'https:') throw new EnquiryProtectionUnavailableError()
  } catch {
    throw new EnquiryProtectionUnavailableError()
  }

  redis = new Redis({ url, token })
  return redis
}

function getRateLimiter(scope: EnquiryScope) {
  const existing = limiters.get(scope)
  if (existing) return existing

  const limiter = new Ratelimit({
    redis: getRedis(),
    limiter: Ratelimit.slidingWindow(5, '10 m'),
    prefix: `sihleb:${scope}:rate`,
  })

  limiters.set(scope, limiter)
  return limiter
}

export function getTrustedClientIp(request: Request) {
  if (process.env.TRUST_CLOUDFLARE_PROXY !== 'true') return null

  const clientIp = request.headers.get('cf-connecting-ip')?.trim()
  return clientIp && isIP(clientIp) ? clientIp : null
}

export const enquiryProtection: EnquiryProtection = {
  async checkRateLimit(scope, clientIp) {
    const clientHash = createHash('sha256').update(clientIp).digest('hex')
    const result = await getRateLimiter(scope).limit(clientHash)
    return {
      limited: !result.success,
      retryAfterSeconds: Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
    }
  },
  async claimRequestId(scope, requestId) {
    const requestHash = createHash('sha256').update(requestId).digest('hex')
    const result = await getRedis().set(
      `sihleb:${scope}:request:${requestHash}`,
      '1',
      { nx: true, ex: 60 * 60 * 24 },
    )
    return result === 'OK'
  },
}
