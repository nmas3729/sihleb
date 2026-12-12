import assert from 'node:assert/strict'
import test from 'node:test'

import { createHealthHandler } from '../app/api/health/route.ts'

test('health route exposes only status fields and no secrets or PII', async () => {
  const handler = createHealthHandler({
    async pingRedis() {
      return true
    },
    resendConfigured() {
      return true
    },
    turnstileConfigured() {
      return true
    },
    pagespeedKeyConfigured() {
      return false
    },
    trustProxy() {
      return true
    },
    production: true,
    missingEnv: [],
  })

  const response = await handler()
  assert.equal(response.status, 200)
  const body = await response.json() as Record<string, unknown>
  assert.deepEqual(body, {
    ok: true,
    redis: true,
    resend: 'configured',
    turnstile: 'configured',
    pagespeedKey: 'missing',
    trustProxy: true,
    missing: [],
  })

  const serialized = JSON.stringify(body)
  assert.doesNotMatch(serialized, /test-secret/)
  assert.doesNotMatch(serialized, /test-site-key/)
})

test('production health is unhealthy when Turnstile is missing', async () => {
  const handler = createHealthHandler({
    async pingRedis() {
      return true
    },
    resendConfigured() {
      return true
    },
    turnstileConfigured() {
      return false
    },
    pagespeedKeyConfigured() {
      return true
    },
    trustProxy() {
      return false
    },
    production: true,
    missingEnv: ['TURNSTILE_SECRET_KEY', 'NEXT_PUBLIC_TURNSTILE_SITE_KEY'],
  })

  const response = await handler()
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), {
    ok: false,
    redis: true,
    resend: 'configured',
    turnstile: 'missing',
    pagespeedKey: 'configured',
    trustProxy: false,
    missing: ['TURNSTILE_SECRET_KEY', 'NEXT_PUBLIC_TURNSTILE_SITE_KEY'],
  })
})

test('production health is unhealthy when trusted proxy is false', async () => {
  const handler = createHealthHandler({
    async pingRedis() {
      return true
    },
    resendConfigured() {
      return true
    },
    turnstileConfigured() {
      return true
    },
    pagespeedKeyConfigured() {
      return true
    },
    trustProxy() {
      return false
    },
    production: true,
    missingEnv: ['TRUST_CLOUDFLARE_PROXY'],
  })

  const response = await handler()
  assert.equal(response.status, 503)
  const body = await response.json() as Record<string, unknown>
  assert.equal(body.ok, false)
  assert.deepEqual(body.missing, ['TRUST_CLOUDFLARE_PROXY'])
  assert.doesNotMatch(JSON.stringify(body), /test-secret|test-site-key|[0-9]{8,}/)
})
