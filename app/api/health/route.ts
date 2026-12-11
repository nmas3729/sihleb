import { getEnquiryRedis } from '../../../lib/rate-limit.ts'

type HealthDependencies = {
  pingRedis(): Promise<boolean>
  resendConfigured(): boolean
  trustProxy(): boolean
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
    const ok = redis && resend === 'configured'
    return Response.json(
      { ok, redis, resend, trustProxy: dependencies.trustProxy() },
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
  trustProxy() {
    return process.env.TRUST_CLOUDFLARE_PROXY === 'true'
  },
})
