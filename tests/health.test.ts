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
    trustProxy() {
      return true
    },
  })

  const response = await handler()
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), {
    ok: true,
    redis: true,
    resend: 'configured',
    trustProxy: true,
  })
})
