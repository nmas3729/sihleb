import assert from 'node:assert/strict'
import test from 'node:test'

import {
  EnquiryProtectionUnavailableError,
  enquiryProtection,
  getTrustedClientIp,
} from '../lib/rate-limit.ts'

test('forwarded IP headers are ignored unless the Cloudflare proxy is explicitly trusted', () => {
  const previousTrustSetting = process.env.TRUST_CLOUDFLARE_PROXY
  delete process.env.TRUST_CLOUDFLARE_PROXY

  try {
    const request = new Request('https://sihleb.co.za/api/project-enquiry', {
      headers: {
        'cf-connecting-ip': '198.51.100.10',
        'x-forwarded-for': '203.0.113.20',
      },
    })
    assert.equal(getTrustedClientIp(request), null)

    process.env.TRUST_CLOUDFLARE_PROXY = 'true'
    assert.equal(getTrustedClientIp(request), '198.51.100.10')
  } finally {
    if (previousTrustSetting === undefined) delete process.env.TRUST_CLOUDFLARE_PROXY
    else process.env.TRUST_CLOUDFLARE_PROXY = previousTrustSetting
  }
})

test('invalid Cloudflare client IP is not replaced with an untrusted forwarded header', () => {
  const previousTrustSetting = process.env.TRUST_CLOUDFLARE_PROXY
  process.env.TRUST_CLOUDFLARE_PROXY = 'true'

  try {
    const request = new Request('https://sihleb.co.za/api/project-enquiry', {
      headers: {
        'cf-connecting-ip': 'not-an-ip',
        'x-forwarded-for': '203.0.113.20',
      },
    })
    assert.equal(getTrustedClientIp(request), null)
  } finally {
    if (previousTrustSetting === undefined) delete process.env.TRUST_CLOUDFLARE_PROXY
    else process.env.TRUST_CLOUDFLARE_PROXY = previousTrustSetting
  }
})

test('distributed rate limiting fails closed when Upstash is not configured', async () => {
  const previousUrl = process.env.UPSTASH_REDIS_REST_URL
  const previousToken = process.env.UPSTASH_REDIS_REST_TOKEN
  delete process.env.UPSTASH_REDIS_REST_URL
  delete process.env.UPSTASH_REDIS_REST_TOKEN

  try {
    await assert.rejects(
      enquiryProtection.checkRateLimit('project', '198.51.100.10'),
      EnquiryProtectionUnavailableError,
    )
  } finally {
    if (previousUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL
    else process.env.UPSTASH_REDIS_REST_URL = previousUrl
    if (previousToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN
    else process.env.UPSTASH_REDIS_REST_TOKEN = previousToken
  }
})
