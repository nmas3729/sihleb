import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { createWebsiteAuditHandler, type WebsiteAuditDependencies } from '../app/api/website-audit/route.ts'
import type { AuditScores, LeadRecord } from '../lib/lead-store.ts'
import type { EmailPayload, EnquiryDependencies } from '../lib/enquiry-services.ts'
import { trackEvent } from '../lib/analytics.ts'
import { validateAuditUrl, type AuditResult } from '../lib/website-audit.ts'
import { createTurnstileVerifier } from '../lib/turnstile.ts'

const auditResult: AuditResult = {
  performance: 72,
  accessibility: 91,
  bestPractices: 84,
  seo: 88,
  opportunities: [
    { title: 'Reduce unused JavaScript', estimatedSavingsMs: 1400 },
    { title: 'Properly size images', estimatedSavingsMs: 900 },
    { title: 'Eliminate render-blocking resources', estimatedSavingsMs: 500 },
  ],
  lcpMs: 3100,
  cls: 0.08,
  totalBlockingTimeMs: 240,
}

const validAudit = {
  url: 'https://example.com/?campaign=summer&source=website',
  email: 'visitor@example.test',
  name: 'Visitor',
  website: '',
  website_url: '',
  requestId: 'audit-test-001',
  turnstileToken: 'test-turnstile-token',
}

function createRequest(payload: unknown) {
  return new Request('http://localhost/api/website-audit', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

function createTestHandler(options: {
  limited?: boolean
  pageSpeed?: (url: string, apiKey?: string) => Promise<AuditResult>
  saveLead?: (lead: LeadRecord) => Promise<void>
  verifyTurnstile?: WebsiteAuditDependencies['verifyTurnstile']
  sendEmail?: EnquiryDependencies['sendEmail']
} = {}) {
  const leads = new Map<string, LeadRecord>()
  const sentEmails: Array<{ payload: EmailPayload; idempotencyKey: string }> = []
  const events: string[] = []
  const claims = new Map<string, string>()
  let claimNumber = 0

  const dependencies: WebsiteAuditDependencies = {
    getClientIp: () => '203.0.113.10',
    protection: {
      async checkRateLimit(scope) {
        events.push(`rate:${scope}`)
        return { limited: options.limited ?? false, retryAfterSeconds: 3600 }
      },
      async claimRequestId(scope, requestId) {
        const key = `${scope}:${requestId}`
        if (claims.has(key)) return null
        const token = `claim-${++claimNumber}`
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
    leadStore: {
      async save(lead) {
        events.push('lead-save')
        if (options.saveLead) await options.saveLead(lead)
        leads.set(lead.id, lead)
      },
      async updateStatus(id, status) {
        const lead = leads.get(id)
        if (lead) leads.set(id, { ...lead, status })
      },
      async updateAuditResult(id, auditUrl, auditScores) {
        const lead = leads.get(id)
        if (lead) leads.set(id, { ...lead, auditUrl, auditScores: auditScores as AuditScores })
      },
      async get(id) {
        return leads.get(id) ?? null
      },
      async listIds() {
        return [...leads.keys()]
      },
      async listEntries() {
        return [...leads.values()].map(lead => ({ id: lead.id, score: Date.parse(lead.createdAt) }))
      },
      async delete(id) {
        leads.delete(id)
      },
    },
    async validateUrl(value) {
      return value === validAudit.url ? validAudit.url : null
    },
    verifyTurnstile: options.verifyTurnstile ?? (async () => ({ status: 'verified' })),
    async fetchPageSpeed(url, apiKey) {
      events.push('pagespeed')
      if (options.pageSpeed) return options.pageSpeed(url, apiKey)
      return auditResult
    },
    async sendEmail(apiKey, payload, idempotencyKey) {
      sentEmails.push({ payload, idempotencyKey })
      if (options.sendEmail) return options.sendEmail(apiKey, payload, idempotencyKey)
      return { data: { id: 'test-email-id' }, error: null, headers: {} }
    },
  }

  return { POST: createWebsiteAuditHandler(dependencies), leads, sentEmails, events }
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

test('audit URL validation rejects unsafe URLs and accepts public hostnames', async () => {
  const publicResolver = async () => ['93.184.216.34']
  const privateResolver = async () => ['10.0.0.8']

  assert.equal(await validateAuditUrl('http://localhost', publicResolver), null)
  assert.equal(await validateAuditUrl('https://127.0.0.1', publicResolver), null)
  assert.equal(await validateAuditUrl('ftp://example.com', publicResolver), null)
  assert.equal(await validateAuditUrl('https://example.com:8443', publicResolver), null)
  assert.equal(await validateAuditUrl('https://user:pass@example.com', publicResolver), null)
  assert.equal(await validateAuditUrl('https://example.com', privateResolver), null)
  assert.equal(await validateAuditUrl('https://example.com', publicResolver), 'https://example.com/')
})

test('audit API applies the audit rate limit and rejects a limited request', async () => {
  const handler = createTestHandler({ limited: true })
  const response = await handler.POST(createRequest(validAudit))

  assert.equal(response.status, 429)
  assert.equal(response.headers.get('retry-after'), '3600')
  assert.deepEqual(handler.events, ['rate:audit'])
})

test('honeypot submissions are not stored or sent to PageSpeed', async () => {
  const handler = createTestHandler()
  const response = await handler.POST(createRequest({ ...validAudit, website: 'spam.example' }))

  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true, status: 'ignored_honeypot' })
  assert.equal(handler.leads.size, 0)
  assert.equal(handler.events.includes('pagespeed'), false)
})

test('audit lead is saved before PageSpeed and email URLs are escaped', async () => {
  await withResendConfiguration(async () => {
    const handler = createTestHandler()
    const response = await handler.POST(createRequest(validAudit))

    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true, result: auditResult })
    assert.deepEqual(handler.events.slice(0, 3), ['rate:audit', 'lead-save', 'pagespeed'])
    assert.equal(handler.leads.get(validAudit.requestId)?.status, 'notified')
    assert.equal(handler.leads.get(validAudit.requestId)?.auditScores?.performance, 72)
    assert.equal(handler.sentEmails.length, 2)
    assert.match(String(handler.sentEmails[0].payload.html), /campaign=summer&amp;source=website/)
  })
})

test('PageSpeed failure saves the lead and returns a friendly pending report', async () => {
  await withResendConfiguration(async () => {
    const handler = createTestHandler({
      async pageSpeed() {
        throw new Error('PageSpeed unavailable')
      },
    })
    const response = await handler.POST(createRequest(validAudit))

    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), {
      ok: true,
      status: 'report_pending',
      message: 'We could not complete the automated check. We will send your report by email.',
    })
    assert.equal(handler.leads.get(validAudit.requestId)?.status, 'notified')
    assert.equal(handler.leads.get(validAudit.requestId)?.auditScores, undefined)
  })
})

test('duplicate request IDs are rejected after the first audit', async () => {
  await withResendConfiguration(async () => {
    const handler = createTestHandler()
    assert.equal((await handler.POST(createRequest(validAudit))).status, 200)
    const duplicate = await handler.POST(createRequest(validAudit))
    assert.equal(duplicate.status, 409)
    assert.equal(handler.leads.size, 1)
  })
})

test('analytics audit events are no-ops without consent', () => {
  const dataLayer: unknown[] = []
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: { getItem: () => null },
      dispatchEvent: () => true,
      dataLayer,
    },
  })

  trackEvent('audit_started')
  trackEvent('audit_completed')
  trackEvent('audit_failed')
  assert.equal(dataLayer.length, 0)
})

test('audit route and sitemap entry exist', () => {
  assert.match(readFileSync('app/api/website-audit/route.ts', 'utf8'), /export const runtime = 'nodejs'/)
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /'free-website-audit'/)
  assert.match(readFileSync('app/free-website-audit/page.tsx', 'utf8'), /Free website speed and SEO check/)
})

test('invalid and missing Turnstile tokens reject audit requests without storage or email', async () => {
  await withResendConfiguration(async () => {
    const invalidHandler = createTestHandler({
      verifyTurnstile: async () => ({ status: 'invalid' }),
    })
    const invalid = await invalidHandler.POST(createRequest(validAudit))
    assert.equal(invalid.status, 400)
    assert.equal(invalidHandler.leads.size, 0)
    assert.equal(invalidHandler.sentEmails.length, 0)

    const missingHandler = createTestHandler()
    const missing = await missingHandler.POST(createRequest({
      ...validAudit,
      turnstileToken: '',
    }))
    assert.equal(missing.status, 400)
    assert.equal(missingHandler.leads.size, 0)
    assert.equal(missingHandler.sentEmails.length, 0)
  })
})

test('Turnstile timeout rejects audit requests without saving or emailing', async () => {
  await withResendConfiguration(async () => {
    const previousSecret = process.env.TURNSTILE_SECRET_KEY
    process.env.TURNSTILE_SECRET_KEY = 'test-turnstile-secret'
    const verifyTurnstile = createTurnstileVerifier(async () => {
      throw new DOMException('The operation was aborted', 'AbortError')
    })
    const handler = createTestHandler({
      verifyTurnstile,
    })
    try {
      const response = await handler.POST(createRequest(validAudit))

      assert.equal(response.status, 503)
      assert.deepEqual(await response.json(), {
        ok: false,
        error: 'verification_failed',
        message: 'Please complete the security check and try again.',
      })
      assert.equal(handler.leads.size, 0)
      assert.equal(handler.sentEmails.length, 0)
    } finally {
      if (previousSecret === undefined) delete process.env.TURNSTILE_SECRET_KEY
      else process.env.TURNSTILE_SECRET_KEY = previousSecret
    }
  })
})
