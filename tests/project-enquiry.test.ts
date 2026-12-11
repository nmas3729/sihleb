import assert from 'node:assert/strict'
import test from 'node:test'

import { createPostHandler } from '../app/api/project-enquiry/route.ts'
import type { EnquiryDependencies, EmailPayload } from '../lib/enquiry-services.ts'

const validProjectEnquiry = {
  name: 'Jane Doe',
  business: 'Northline Studio',
  email: 'jane@northline.example',
  service: 'Web Design',
  budget: '',
  message: 'We need a new site for our studio.',
  phone: '',
  currentWebsite: '',
  timeframe: '',
  website: '',
  website_url: '',
  requestId: 'project-test-001',
}

function createRequest(payload: unknown) {
  return new Request('http://localhost/api/project-enquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

function createTestHandler(options: {
  limited?: boolean
  sendEmail?: EnquiryDependencies['sendEmail']
  claimRequestId?: EnquiryDependencies['protection']['claimRequestId']
  checkRateLimit?: EnquiryDependencies['protection']['checkRateLimit']
} = {}) {
  const sentEmails: Array<{ payload: EmailPayload; idempotencyKey: string }> = []
  const claims = new Map<string, string>()
  let nextClaimToken = 0
  const dependencies: EnquiryDependencies = {
    getClientIp: () => '203.0.113.10',
    protection: {
      async checkRateLimit(scope, clientIp) {
        return options.checkRateLimit
          ? options.checkRateLimit(scope, clientIp)
          : { limited: options.limited ?? false, retryAfterSeconds: 600 }
      },
      async claimRequestId(scope, requestId) {
        if (options.claimRequestId) return options.claimRequestId(scope, requestId)
        const key = `${scope}:${requestId}`
        if (claims.has(key)) return null
        const token = `claim-${++nextClaimToken}`
        claims.set(key, token)
        return token
      },
      async completeRequestId(scope, requestId, claimToken) {
        const key = `${scope}:${requestId}`
        if (claims.get(key) !== claimToken) return false
        claims.set(key, 'completed')
        return true
      },
      async releaseRequestId(scope, requestId, claimToken) {
        const key = `${scope}:${requestId}`
        if (claims.get(key) === claimToken) claims.delete(key)
      },
    },
    async sendEmail(apiKey, payload, idempotencyKey) {
      sentEmails.push({ payload, idempotencyKey })
      if (options.sendEmail) return options.sendEmail(apiKey, payload, idempotencyKey)
      return { data: { id: 'test-email-id' }, error: null, headers: {} }
    },
  }

  return { POST: createPostHandler(dependencies), sentEmails }
}

async function withResendConfiguration<T>(callback: () => Promise<T>) {
  const previousApiKey = process.env.RESEND_API_KEY
  const previousFrom = process.env.RESEND_FROM_EMAIL
  process.env.RESEND_API_KEY = 'test-key-not-a-secret'
  process.env.RESEND_FROM_EMAIL = 'SihleB Website <website@mail.sihleb.co.za>'

  try {
    return await callback()
  } finally {
    if (previousApiKey === undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY = previousApiKey
    if (previousFrom === undefined) delete process.env.RESEND_FROM_EMAIL
    else process.env.RESEND_FROM_EMAIL = previousFrom
  }
}

test('valid project enquiry sends internal and confirmation messages with distinct idempotency keys', async () => {
  await withResendConfiguration(async () => {
    const handler = createTestHandler()
    const response = await handler.POST(createRequest(validProjectEnquiry))

    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true, status: 'enquiry_received' })
    assert.equal(handler.sentEmails.length, 2)
    assert.notEqual(handler.sentEmails[0].idempotencyKey, handler.sentEmails[1].idempotencyKey)
    assert.equal(handler.sentEmails[0].payload.to, 'hello@sihleb.co.za')
    assert.equal(handler.sentEmails[1].payload.to, validProjectEnquiry.email)
  })
})

test('valid Express enquiry is tagged and includes its payment and layout choices', async () => {
  await withResendConfiguration(async () => {
    const handler = createTestHandler()
    const response = await handler.POST(createRequest({
      name: 'Alex Example',
      business: 'Example Studio',
      phone: '27821234567',
      email: 'alex@example.test',
      service: 'SihleB Express',
      submissionType: 'express',
      paymentOption: 'monthly_12m',
      layout: 'Layout 02 — Split feature',
      detailsReady: 'on',
      website: '',
      website_url: '',
      requestId: 'express-test-001',
    }))

    assert.equal(response.status, 200)
    assert.equal(handler.sentEmails.length, 2)
    assert.match(String(handler.sentEmails[0].payload.text), /Submission type: SihleB Express/)
    assert.match(String(handler.sentEmails[0].payload.text), /Payment option: R450\/month · 12-month plan/)
    assert.match(String(handler.sentEmails[0].payload.text), /Layout: Layout 02 — Split feature/)
  })
})

test('Express enquiries require a supported option, layout, and readiness confirmation', async () => {
  const handler = createTestHandler()
  const response = await handler.POST(createRequest({
    name: 'Alex Example',
    business: 'Example Studio',
    phone: '27821234567',
    email: 'alex@example.test',
    service: 'SihleB Express',
    submissionType: 'express',
    paymentOption: 'unknown',
    layout: 'unknown',
    detailsReady: '',
    website: '',
    website_url: '',
    requestId: 'express-invalid-001',
  }))

  assert.equal(response.status, 400)
  assert.deepEqual(await response.json(), { error: 'invalid_fields' })
  assert.equal(handler.sentEmails.length, 0)
})

test('project endpoint rejects oversized and malformed JSON requests', async () => {
  const handler = createTestHandler()
  const oversized = await handler.POST(createRequest({ message: 'x'.repeat(11 * 1024) }))
  const wrongContentType = await handler.POST(new Request('http://localhost/api/project-enquiry', {
    method: 'POST',
    headers: { 'content-type': 'text/plain' },
    body: JSON.stringify(validProjectEnquiry),
  }))

  assert.equal(oversized.status, 413)
  assert.equal((await oversized.json()).error, 'request_too_large')
  assert.equal(wrongContentType.status, 400)
})

test('project endpoint rejects rate-limited and duplicate submissions', async () => {
  const limitedHandler = createTestHandler({ limited: true })
  const limited = await limitedHandler.POST(createRequest(validProjectEnquiry))
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '600')
  assert.equal(limitedHandler.sentEmails.length, 0)

  await withResendConfiguration(async () => {
    const handler = createTestHandler()
    const first = await handler.POST(createRequest(validProjectEnquiry))
    const second = await handler.POST(createRequest(validProjectEnquiry))

    assert.equal(first.status, 200)
    assert.equal(second.status, 409)
    assert.equal((await second.json()).error, 'duplicate_request')
  })
})

test('ambiguous Redis claim timeout fails closed and blocks the same ID until its lease expires', async () => {
  await withResendConfiguration(async () => {
    let redisAppliedClaim = false
    const handler = createTestHandler({
      async claimRequestId() {
        if (!redisAppliedClaim) {
          redisAppliedClaim = true
          throw new Error('Redis timed out after applying the reservation')
        }
        return null
      },
    })

    const timedOut = await handler.POST(createRequest(validProjectEnquiry))
    const retried = await handler.POST(createRequest(validProjectEnquiry))

    assert.equal(timedOut.status, 503)
    assert.equal(retried.status, 409)
    assert.equal(handler.sentEmails.length, 0)
  })
})

test('failed internal delivery releases its claim so the same request can retry', async () => {
  await withResendConfiguration(async () => {
    let sendCount = 0
    const handler = createTestHandler({
      async sendEmail() {
        sendCount += 1
        if (sendCount === 1) throw new Error('temporary provider failure')
        return { data: { id: 'test-email-id' }, error: null, headers: {} }
      },
    })

    const failed = await handler.POST(createRequest(validProjectEnquiry))
    const retried = await handler.POST(createRequest(validProjectEnquiry))

    assert.equal(failed.status, 503)
    assert.equal(retried.status, 200)
    assert.equal(sendCount, 3)
    assert.equal(handler.sentEmails[0].idempotencyKey, handler.sentEmails[1].idempotencyKey)
  })
})

test('concurrent requests with the same request ID cannot both send the enquiry', async () => {
  await withResendConfiguration(async () => {
    let markDeliveryStarted!: () => void
    let finishDelivery!: () => void
    const deliveryStarted = new Promise<void>(resolve => { markDeliveryStarted = resolve })
    const deliveryGate = new Promise<void>(resolve => { finishDelivery = resolve })
    let sendCount = 0
    const handler = createTestHandler({
      async sendEmail() {
        sendCount += 1
        if (sendCount === 1) {
          markDeliveryStarted()
          await deliveryGate
        }
        return { data: { id: 'test-email-id' }, error: null, headers: {} }
      },
    })

    const firstRequest = handler.POST(createRequest(validProjectEnquiry))
    await deliveryStarted
    const concurrentResponse = await handler.POST(createRequest(validProjectEnquiry))
    finishDelivery()
    const firstResponse = await firstRequest

    assert.equal(concurrentResponse.status, 409)
    assert.equal((await concurrentResponse.json()).error, 'duplicate_request')
    assert.equal(firstResponse.status, 200)
    assert.equal(sendCount, 2)
  })
})

test('confirmation provider failure reports accepted enquiry without false delivery claim', async () => {
  await withResendConfiguration(async () => {
    let sendCount = 0
    const handler = createTestHandler({
      async sendEmail() {
        sendCount += 1
        if (sendCount === 2) throw new Error('test provider failure')
        return { data: { id: 'test-email-id' }, error: null, headers: {} }
      },
    })
    const response = await handler.POST(createRequest(validProjectEnquiry))

    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true, status: 'enquiry_received_confirmation_failed' })
  })
})

test('invalid sender configuration fails closed without sending email', async () => {
  const previousApiKey = process.env.RESEND_API_KEY
  const previousFrom = process.env.RESEND_FROM_EMAIL
  process.env.RESEND_API_KEY = 'test-key-not-a-secret'
  process.env.RESEND_FROM_EMAIL = 'invalid sender\r\nBcc: attacker@example.com'

  try {
    const handler = createTestHandler()
    const response = await handler.POST(createRequest(validProjectEnquiry))

    assert.equal(response.status, 503)
    assert.equal((await response.json()).error, 'email_not_configured')
    assert.equal(handler.sentEmails.length, 0)
  } finally {
    if (previousApiKey === undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY = previousApiKey
    if (previousFrom === undefined) delete process.env.RESEND_FROM_EMAIL
    else process.env.RESEND_FROM_EMAIL = previousFrom
  }
})
