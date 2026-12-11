import { createHash, randomUUID } from 'node:crypto'
import { isIP } from 'node:net'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export type EnquiryScope = 'project' | 'audit'

export type RateLimitResult = {
  limited: boolean
  retryAfterSeconds: number
}

export interface EnquiryProtection {
  checkRateLimit(scope: EnquiryScope, clientIp: string): Promise<RateLimitResult>
  claimRequestId(scope: EnquiryScope, requestId: string): Promise<string | null>
  completeRequestId(scope: EnquiryScope, requestId: string, claimToken: string): Promise<boolean>
  releaseRequestId(scope: EnquiryScope, requestId: string, claimToken: string): Promise<void>
}

export class EnquiryProtectionUnavailableError extends Error {
  constructor() {
    super('Enquiry protection is not configured or available.')
    this.name = 'EnquiryProtectionUnavailableError'
  }
}

let redis: Redis | undefined
const limiters = new Map<EnquiryScope, Ratelimit>()
const requestClaimTtlSeconds = 10 * 60
const requestCompletionTtlSeconds = 24 * 60 * 60
const completeRequestScript = `
if redis.call('GET', KEYS[1]) ~= ARGV[1] then
  return 0
end
redis.call('SET', KEYS[1], 'completed', 'EX', ARGV[2])
return 1
`
const releaseRequestScript = `
if redis.call('GET', KEYS[1]) ~= ARGV[1] then
  return 0
end
return redis.call('DEL', KEYS[1])
`

export function getEnquiryRedis() {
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
    redis: getEnquiryRedis(),
    limiter: scope === 'audit'
      ? Ratelimit.slidingWindow(3, '1 h')
      : Ratelimit.slidingWindow(5, '10 m'),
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
    const claimToken = randomUUID()
    const result = await getEnquiryRedis().set(
      `sihleb:${scope}:request:${requestHash}`,
      claimToken,
      { nx: true, ex: requestClaimTtlSeconds },
    )
    return result === 'OK' ? claimToken : null
  },
  async completeRequestId(scope, requestId, claimToken) {
    const requestHash = createHash('sha256').update(requestId).digest('hex')
    const result = await getEnquiryRedis()
      .createScript<number>(completeRequestScript)
      .exec(
        [`sihleb:${scope}:request:${requestHash}`],
        [claimToken, String(requestCompletionTtlSeconds)],
      )
    return result === 1
  },
  async releaseRequestId(scope, requestId, claimToken) {
    const requestHash = createHash('sha256').update(requestId).digest('hex')
    await getEnquiryRedis()
      .createScript<number>(releaseRequestScript)
      .exec([`sihleb:${scope}:request:${requestHash}`], [claimToken])
  },
}
