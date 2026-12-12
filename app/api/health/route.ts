import { getEnquiryRedis } from '../../../lib/rate-limit.ts'

type HealthDependencies = {
  pingRedis(): Promise<boolean>
  resendConfigured(): boolean
  turnstileConfigured(): boolean
  pagespeedKeyConfigured(): boolean
  trustProxy(): boolean
  production?: boolean
  missingEnv?: string[]
}

export function createHealthHandler(dependencies: HealthDependencies) {
  return async function GET() {
    let redis = false
    try {
      redis = await dependencies.pingRedis()
    } catch {
      redis = false
    }

    const resend = dependencies.resendConfigured() ? 'configured' : 'missing'
    const turnstile = dependencies.turnstileConfigured() ? 'configured' : 'missing'
    const pagespeedKey = dependencies.pagespeedKeyConfigured() ? 'configured' : 'missing'
    const production = dependencies.production ?? process.env.NODE_ENV === 'production'
    const missing = dependencies.missingEnv ?? getMissingEnvNames()
    const ok = !production || (
      redis &&
      resend === 'configured' &&
      turnstile === 'configured' &&
      dependencies.trustProxy()
    )
    return Response.json(
      { ok, redis, resend, turnstile, pagespeedKey, trustProxy: dependencies.trustProxy(), missing },
      { status: ok ? 200 : 503 },
    )
  }
}

export const GET = createHealthHandler({
  async pingRedis() {
    return (await getEnquiryRedis().ping()) === 'PONG'
  },
  resendConfigured() {
    const apiKey = process.env.RESEND_API_KEY?.trim()
    const from = process.env.RESEND_FROM_EMAIL?.trim()
    return Boolean(apiKey && from)
  },
  turnstileConfigured() {
    const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
    return Boolean(secret && siteKey)
  },
  pagespeedKeyConfigured() {
    return Boolean(process.env.PAGESPEED_API_KEY?.trim())
  },
  trustProxy() {
    return process.env.TRUST_CLOUDFLARE_PROXY === 'true'
  },
})

function getMissingEnvNames() {
  const names = [
    'RESEND_API_KEY',
    'RESEND_FROM_EMAIL',
    'UPSTASH_REDIS_REST_URL',
    'UPSTASH_REDIS_REST_TOKEN',
    'TRUST_CLOUDFLARE_PROXY',
    'TURNSTILE_SECRET_KEY',
    'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
  ]
  return names.filter(name => !process.env[name]?.trim())
}
