import { createHash } from 'node:crypto'
import {
  defaultEnquiryDependencies,
  isValidResendSender,
  type EmailPayload,
  type EnquiryDependencies,
} from '../../../lib/enquiry-services.ts'
import type { AuditScores, LeadRecord } from '../../../lib/lead-store.ts'
import { readJsonRequestBody } from '../../../lib/request-body.ts'
import {
  escapeHtml,
  parsePageSpeedResponse,
  validateAuditUrl,
  type AuditResult,
} from '../../../lib/website-audit.ts'

export const runtime = 'nodejs'

const destination = 'hello@sihleb.co.za'
const maxRequestBodyBytes = 10 * 1024
const pageSpeedTimeoutMs = 25_000

type AuditRequest = {
  url: string
  email: string
  name: string
  website: string
  website_url: string
  requestId: string
  turnstileToken: string
}

export type WebsiteAuditDependencies = EnquiryDependencies & {
  validateUrl(value: string): Promise<string | null>
  fetchPageSpeed(url: string, apiKey?: string): Promise<AuditResult>
}

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function logFailure(event: string, error?: unknown) {
  const source = error && typeof error === 'object'
    ? error as { name?: unknown; code?: unknown }
    : {}
  console.error(JSON.stringify({
    event,
    error: {
      name: typeof source.name === 'string' ? source.name : 'UnknownError',
      code: typeof source.code === 'string' ? source.code : undefined,
    },
  }))
}

function formatMilliseconds(value: number) {
  return value >= 1000 ? `${(value / 1000).toFixed(1)} s` : `${Math.round(value)} ms`
}

function auditSummary(result: AuditResult) {
  return [
    `Performance: ${result.performance}/100`,
    `Accessibility: ${result.accessibility}/100`,
    `Best practices: ${result.bestPractices}/100`,
    `SEO: ${result.seo}/100`,
    `Largest contentful paint: ${formatMilliseconds(result.lcpMs)}`,
    `Cumulative layout shift: ${result.cls.toFixed(3)}`,
    `Total blocking time: ${formatMilliseconds(result.totalBlockingTimeMs)}`,
    ...result.opportunities.map(opportunity =>
      `Opportunity: ${opportunity.title} (${formatMilliseconds(opportunity.estimatedSavingsMs)} estimated savings)`),
  ].join('\n')
}

function auditNotificationHtml(url: string, result: AuditResult) {
  const safeUrl = escapeHtml(url)
  return `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#080a0d;">
  <h1>New website audit request</h1>
  <p><strong>Website:</strong> ${safeUrl}</p>
  <p><strong>Scores:</strong> Performance ${result.performance}/100; Accessibility ${result.accessibility}/100; Best practices ${result.bestPractices}/100; SEO ${result.seo}/100.</p>
  <p><strong>Core metrics:</strong> LCP ${formatMilliseconds(result.lcpMs)}; CLS ${result.cls.toFixed(3)}; TBT ${formatMilliseconds(result.totalBlockingTimeMs)}.</p>
  <p><strong>Largest opportunities:</strong></p>
  <ul>${result.opportunities.map(opportunity =>
    `<li>${escapeHtml(opportunity.title)} — ${formatMilliseconds(opportunity.estimatedSavingsMs)} estimated savings</li>`).join('')}</ul>
</body></html>`
}

async function fetchPageSpeed(url: string, apiKey?: string) {
  const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed')
  endpoint.searchParams.set('url', url)
  endpoint.searchParams.set('strategy', 'mobile')
  endpoint.searchParams.append('category', 'performance')
  endpoint.searchParams.append('category', 'accessibility')
  endpoint.searchParams.append('category', 'best-practices')
  endpoint.searchParams.append('category', 'seo')
  if (apiKey) endpoint.searchParams.set('key', apiKey)

  const response = await fetch(endpoint, {
    signal: AbortSignal.timeout(pageSpeedTimeoutMs),
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) throw new Error('PageSpeed request failed')
  return parsePageSpeedResponse(await response.json() as Parameters<typeof parsePageSpeedResponse>[0])
}

export function createWebsiteAuditHandler(
  dependencies: WebsiteAuditDependencies = {
    ...defaultEnquiryDependencies,
    validateUrl: validateAuditUrl,
    fetchPageSpeed,
  },
) {
  return async function POST(request: Request) {
    const clientIp = dependencies.getClientIp(request)
    if (!clientIp) {
      return Response.json({ error: 'rate_limit_unavailable' }, { status: 503 })
    }

    try {
      const rateLimit = await dependencies.protection.checkRateLimit('audit', clientIp)
      if (rateLimit.limited) {
        return Response.json(
          { error: 'rate_limited' },
          { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
        )
      }
    } catch {
      logFailure('website_audit_protection_unavailable')
      return Response.json({ error: 'rate_limit_unavailable' }, { status: 503 })
    }

    const parsedBody = await readJsonRequestBody(request, maxRequestBodyBytes)
    if (!parsedBody.ok) {
      return Response.json(
        { error: parsedBody.reason },
        { status: parsedBody.reason === 'request_too_large' ? 413 : 400 },
      )
    }

    if (typeof parsedBody.value !== 'object' || parsedBody.value === null || Array.isArray(parsedBody.value)) {
      return Response.json({ error: 'invalid_request' }, { status: 400 })
    }

    const fields = parsedBody.value as Partial<AuditRequest>
    const auditRequest: AuditRequest = {
      url: clean(fields.url),
      email: clean(fields.email),
      name: clean(fields.name),
      website: clean(fields.website),
      website_url: clean(fields.website_url),
      requestId: clean(fields.requestId),
      turnstileToken: clean(fields.turnstileToken),
    }

    if (auditRequest.website || auditRequest.website_url) {
      return Response.json({ ok: true, status: 'ignored_honeypot' })
    }

    const normalizedUrl = await dependencies.validateUrl(auditRequest.url)
    const invalid =
      !normalizedUrl ||
      !auditRequest.email ||
      !isValidEmail(auditRequest.email) ||
      !auditRequest.requestId ||
      auditRequest.email.length > 254 ||
      auditRequest.name.length > 120 ||
      auditRequest.requestId.length > 100

    if (invalid) return Response.json({ error: 'invalid_fields' }, { status: 400 })

    if (!auditRequest.turnstileToken) {
      return Response.json(
        {
          ok: false,
          error: 'verification_failed',
          message: 'Please complete the security check and try again.',
        },
        { status: 400 },
      )
    }

    let turnstileVerification
    try {
      turnstileVerification = await dependencies.verifyTurnstile(
        auditRequest.turnstileToken,
        clientIp,
      )
    } catch {
      turnstileVerification = { status: 'unavailable' as const }
    }
    if (turnstileVerification.status !== 'verified') {
      return Response.json(
        {
          ok: false,
          error: 'verification_failed',
          message: 'Please complete the security check and try again.',
        },
        { status: turnstileVerification.status === 'unavailable' ? 503 : 400 },
      )
    }

    const requestHash = createHash('sha256').update(auditRequest.requestId).digest('hex')
    let claimToken: string | null
    try {
      claimToken = await dependencies.protection.claimRequestId('audit', auditRequest.requestId)
      if (!claimToken) return Response.json({ error: 'duplicate_request' }, { status: 409 })
    } catch {
      logFailure('website_audit_idempotency_unavailable')
      return Response.json({ error: 'service_unavailable' }, { status: 503 })
    }

    const lead: LeadRecord = {
      id: auditRequest.requestId,
      createdAt: new Date().toISOString(),
      submissionType: 'audit',
      name: auditRequest.name,
      email: auditRequest.email,
      service: 'Free website audit',
      message: `Audit request for ${normalizedUrl}`,
      auditUrl: normalizedUrl,
      verificationStatus: 'verified',
      status: 'received',
    }

    try {
      await dependencies.leadStore.save(lead)
    } catch (error) {
      logFailure('website_audit_lead_store_failed', error)
    }

    let result: AuditResult | null = null
    try {
      result = await dependencies.fetchPageSpeed(
        normalizedUrl,
        process.env.PAGESPEED_API_KEY?.trim() || undefined,
      )
    } catch (error) {
      logFailure('website_audit_pagespeed_failed', error)
    }

    if (result) {
      try {
        await dependencies.leadStore.updateAuditResult(auditRequest.requestId, normalizedUrl, result as AuditScores)
      } catch (error) {
        logFailure('website_audit_lead_update_failed', error)
      }
    }

    try {
      const completed = await dependencies.protection.completeRequestId('audit', auditRequest.requestId, claimToken)
      if (!completed) {
        logFailure('website_audit_idempotency_claim_lost')
        return Response.json({ error: 'service_unavailable' }, { status: 503 })
      }
    } catch {
      logFailure('website_audit_idempotency_unavailable')
      return Response.json({ error: 'service_unavailable' }, { status: 503 })
    }

    const apiKey = process.env.RESEND_API_KEY?.trim()
    const from = process.env.RESEND_FROM_EMAIL?.trim()
    let emailFailed = false

    if (!apiKey || !from || !isValidResendSender(from)) {
      emailFailed = true
      logFailure('website_audit_email_not_configured')
    } else {
      const internalPayload: EmailPayload = {
        from,
        to: destination,
        replyTo: auditRequest.email,
        subject: `New website audit request — ${normalizedUrl}`,
        html: result
          ? auditNotificationHtml(normalizedUrl, result)
          : `<p><strong>Website:</strong> ${escapeHtml(normalizedUrl)}</p><p>PageSpeed could not complete. Please review the saved lead and follow up by email.</p>`,
        text: result
          ? `SIHLEB\nNEW WEBSITE AUDIT REQUEST\n\nWebsite: ${normalizedUrl}\nVisitor email: ${auditRequest.email}\n\n${auditSummary(result)}`
          : `SIHLEB\nNEW WEBSITE AUDIT REQUEST\n\nWebsite: ${normalizedUrl}\nVisitor email: ${auditRequest.email}\n\nPageSpeed could not complete. Please follow up by email.`,
      }
      const visitorPayload: EmailPayload = {
        from,
        to: auditRequest.email,
        subject: result ? 'Your website audit results — SihleB' : 'We received your website audit request — SihleB',
        text: result
          ? `Thanks for using the SihleB website audit.\n\n${auditSummary(result)}\n\nWant these fixed? Talk to SihleB: https://sihleb.co.za/#contact\nWhatsApp: https://wa.me/27714664935\n`
          : `Thanks for your website audit request.\n\nPageSpeed could not complete the check right now. We will review the saved request and send your report by email.\n\nWant help in the meantime? https://sihleb.co.za/#contact`,
      }

      for (const [payload, idempotencyKey] of [
        [internalPayload, `sihleb-audit-${requestHash}-notification`],
        [visitorPayload, `sihleb-audit-${requestHash}-visitor`],
      ] as const) {
        try {
          const delivery = await dependencies.sendEmail(apiKey, payload, idempotencyKey)
          if (delivery.error) {
            emailFailed = true
            logFailure('website_audit_email_failed', delivery.error)
          }
        } catch (error) {
          emailFailed = true
          logFailure('website_audit_email_failed', error)
        }
      }
    }

    try {
      await dependencies.leadStore.updateStatus(
        auditRequest.requestId,
        emailFailed ? 'notify_failed' : 'notified',
      )
    } catch (error) {
      logFailure('website_audit_lead_update_failed', error)
    }

    if (!result) {
      return Response.json({
        ok: true,
        status: 'report_pending',
        message: 'We could not complete the automated check. We will send your report by email.',
      })
    }

    return Response.json({ ok: true, result })
  }
}

export const POST = createWebsiteAuditHandler()
