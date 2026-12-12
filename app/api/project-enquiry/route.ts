import { createHash } from 'node:crypto'
import {
  defaultEnquiryDependencies,
  isValidResendSender,
  type EnquiryDependencies,
  type EmailPayload,
} from '../../../lib/enquiry-services.ts'
import type { LeadRecord } from '../../../lib/lead-store.ts'
import { readJsonRequestBody } from '../../../lib/request-body.ts'
import {
  EXPRESS_LAYOUT_OPTIONS,
  EXPRESS_PAYMENT_OPTIONS,
  EXPRESS_SERVICE_LABEL,
  EXPRESS_SUBMISSION_TYPE,
  PROJECT_BUDGET_OPTIONS,
  whatsappUrl,
} from '../../../lib/site-data.ts'

const destination = 'hello@sihleb.co.za'
export const runtime = 'nodejs'
const maxRequestBodyBytes = 10 * 1024
const maxMessageLength = 5000
const services = new Set(['Web Design', 'Web Development', 'E-commerce', 'Custom software', 'SEO Foundations', 'Hosting', 'Website Care', EXPRESS_SERVICE_LABEL, 'Not sure yet — I’d like guidance.'])
const budgets = new Set(PROJECT_BUDGET_OPTIONS)
const expressPaymentOptions = new Set<string>(EXPRESS_PAYMENT_OPTIONS.map(option => option.value))
const expressPaymentLabels = new Map<string, string>(EXPRESS_PAYMENT_OPTIONS.map(option => [option.value, option.label]))
const expressLayouts = new Set<string>(EXPRESS_LAYOUT_OPTIONS)

type Enquiry = {
  name: string
  business: string
  email: string
  service: string
  budget: string
  message: string
  phone: string
  currentWebsite: string
  timeframe: string
  website: string
  website_url: string
  requestId: string
  submissionType: string
  paymentOption: string
  layout: string
  detailsReady: string
  turnstileToken: string
}

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function escapeHtml(value: string) {
  return value.replace(/[&<>\"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '\"': '&quot;',
    "'": '&#39;',
  })[character] || character)
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '')
  return /^\+?[0-9][0-9\s().-]*$/.test(value) && digits.length >= 7 && digits.length <= 15
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? value as Record<string, unknown>
    : {}
}

function safeLogText(value: unknown, enquiry: Enquiry, apiKey: string) {
  if (typeof value !== 'string') return undefined

  let message = value
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[redacted-email]')
    .replace(/\bre_[A-Za-z0-9_-]+\b/g, '[redacted-key]')
    .replaceAll(apiKey, '[redacted-key]')

  for (const customerValue of [
    enquiry.name,
    enquiry.business,
    enquiry.email,
    enquiry.phone,
    enquiry.currentWebsite,
    enquiry.timeframe,
    enquiry.message,
  ]) {
    if (customerValue) message = message.replaceAll(customerValue, '[redacted-customer-data]')
  }

  return message.slice(0, 1000)
}

function providerErrorDetails(error: unknown, enquiry: Enquiry, apiKey: string) {
  const source = asRecord(error)
  const cause = asRecord(source.cause)
  const response = asRecord(source.response)

  return {
    name: safeLogText(source.name, enquiry, apiKey),
    message: safeLogText(source.message, enquiry, apiKey),
    statusCode: typeof source.statusCode === 'number' ? source.statusCode : null,
    code: safeLogText(source.code ?? cause.code, enquiry, apiKey),
    cause: Object.keys(cause).length
      ? {
          name: safeLogText(cause.name, enquiry, apiKey),
          message: safeLogText(cause.message, enquiry, apiKey),
          code: safeLogText(cause.code, enquiry, apiKey),
        }
      : undefined,
    response: Object.keys(response).length
      ? {
          status: typeof response.status === 'number' ? response.status : undefined,
          statusText: safeLogText(response.statusText, enquiry, apiKey),
          code: safeLogText(response.code, enquiry, apiKey),
          message: safeLogText(response.message, enquiry, apiKey),
          requestId: safeLogText(response.requestId, enquiry, apiKey),
        }
      : undefined,
  }
}

function logProviderFailure(
  event: string,
  error: unknown,
  enquiry: Enquiry,
  apiKey: string,
  headers?: Record<string, string> | null,
) {
  console.error(JSON.stringify({
    event,
    provider: 'resend',
    error: providerErrorDetails(error, enquiry, apiKey),
    response: headers ? {
      requestId: safeLogText(headers['x-resend-id'] ?? headers['x-request-id'], enquiry, apiKey),
      retryAfter: safeLogText(headers['retry-after'], enquiry, apiKey),
      rateLimitRemaining: safeLogText(headers['ratelimit-remaining'], enquiry, apiKey),
    } : undefined,
  }))
}

function logLeadStoreFailure(error: unknown) {
  const source = asRecord(error)
  console.error(JSON.stringify({
    event: 'project_enquiry_lead_store_failed',
    error: {
      name: typeof source.name === 'string' ? source.name : 'UnknownError',
      code: typeof source.code === 'string' ? source.code : undefined,
    },
  }))
}

function enquiryEmail(enquiry: Enquiry) {
  const name = escapeHtml(enquiry.name)
  const business = escapeHtml(enquiry.business)
  const email = escapeHtml(enquiry.email)
  const service = escapeHtml(enquiry.service)
  const budget = escapeHtml(enquiry.budget)
  const message = escapeHtml(enquiry.message).replace(/\n/g, '<br />')
  const submissionType = enquiry.submissionType === EXPRESS_SUBMISSION_TYPE ? EXPRESS_SERVICE_LABEL : 'Studio enquiry'
  const paymentLabel = expressPaymentLabels.get(enquiry.paymentOption) ?? enquiry.paymentOption

  return `<!doctype html>
<html><body style="margin:0;background:#f4f3ee;color:#080a0d;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:640px;margin:0 auto;padding:40px 28px;background:#f4f3ee;">
    <div style="border-top:4px solid #c7ff3d;padding-top:18px;">
      <p style="margin:0;color:#626970;font-size:11px;font-weight:700;letter-spacing:2px;">SIHLEB</p>
      <h1 style="margin:14px 0 34px;font-size:30px;line-height:1;color:#080a0d;">NEW PROJECT ENQUIRY</h1>
      <p style="margin:0 0 10px;color:#626970;font-size:11px;font-weight:700;letter-spacing:2px;">CONTACT</p>
      <div style="padding:18px;background:#ffffff;border:1px solid #d8d6cf;line-height:1.7;font-size:14px;">
        <strong>Name:</strong> ${name}<br />
        <strong>Business:</strong> ${business}<br />
        <strong>Email:</strong> ${email}
          <br /><strong>Telephone Number:</strong> ${escapeHtml(enquiry.phone)}
          <br /><strong>Current website:</strong> ${escapeHtml(enquiry.currentWebsite) || 'Not provided'}
      </div>
      <p style="margin:28px 0 10px;color:#626970;font-size:11px;font-weight:700;letter-spacing:2px;">PROJECT</p>
      <div style="padding:18px;background:#ffffff;border:1px solid #d8d6cf;line-height:1.7;font-size:14px;">
        <strong>Service:</strong> ${service}<br />
        <strong>Budget:</strong> ${budget}
        <br /><strong>Submission type:</strong> ${submissionType}
        <br /><strong>Payment option:</strong> ${escapeHtml(paymentLabel) || 'Not specified'}
        <br /><strong>Layout:</strong> ${escapeHtml(enquiry.layout) || 'Not specified'}
        <br /><strong>Final details ready:</strong> ${enquiry.detailsReady === 'on' ? 'Yes' : 'No'}
        <br /><strong>Timeframe:</strong> ${escapeHtml(enquiry.timeframe) || 'Not sure yet'}
        <p style="margin:18px 0 0;padding-top:18px;border-top:1px solid #d8d6cf;"><strong>Message:</strong><br />${message || 'Express intake submission.'}</p>
      </div>
      <p style="margin:28px 0 0;color:#626970;font-size:12px;">Submitted via: sihleb.co.za</p>
    </div>
  </div>
</body></html>`
}

export function createPostHandler(dependencies: EnquiryDependencies = defaultEnquiryDependencies) {
  return async function POST(request: Request) {
    const clientIp = dependencies.getClientIp(request)
    if (!clientIp) {
      return Response.json({ error: 'rate_limit_unavailable' }, { status: 503 })
    }

    try {
      const rateLimit = await dependencies.protection.checkRateLimit('project', clientIp)
      if (rateLimit.limited) {
        return Response.json(
          { error: 'rate_limited' },
          { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
        )
      }
    } catch {
      console.error(JSON.stringify({ event: 'project_enquiry_protection_unavailable' }))
      return Response.json({ error: 'rate_limit_unavailable' }, { status: 503 })
    }

    const parsedBody = await readJsonRequestBody(request, maxRequestBodyBytes)
    if (!parsedBody.ok) {
      const status = parsedBody.reason === 'request_too_large' ? 413 : 400
      return Response.json({ error: parsedBody.reason }, { status })
    }

    if (typeof parsedBody.value !== 'object' || parsedBody.value === null || Array.isArray(parsedBody.value)) {
      return Response.json({ error: 'invalid_request' }, { status: 400 })
    }

    const fields = parsedBody.value as Partial<Enquiry>
    const enquiry: Enquiry = {
      name: clean(fields.name),
      business: clean(fields.business),
      email: clean(fields.email),
      service: clean(fields.service),
      budget: clean(fields.budget),
      message: clean(fields.message),
      phone: clean(fields.phone),
      currentWebsite: clean(fields.currentWebsite),
      timeframe: clean(fields.timeframe),
      website: clean(fields.website),
      website_url: clean(fields.website_url),
      requestId: clean(fields.requestId),
      submissionType: clean(fields.submissionType),
      paymentOption: clean(fields.paymentOption),
      layout: clean(fields.layout),
      detailsReady: clean(fields.detailsReady),
      turnstileToken: clean(fields.turnstileToken),
    }

    if (enquiry.website || enquiry.website_url) {
      return Response.json({ ok: true, status: 'ignored_honeypot' })
    }

    const isExpress = enquiry.submissionType === EXPRESS_SUBMISSION_TYPE
    const requiredMissing = !enquiry.name || !enquiry.email || (!isExpress && !enquiry.message) || !enquiry.requestId
    const emailInvalid = Boolean(enquiry.email) && !isValidEmail(enquiry.email)
    const serviceInvalid = Boolean(enquiry.service) && !services.has(enquiry.service)
    const budgetInvalid = Boolean(enquiry.budget) && !budgets.has(enquiry.budget)
    const phoneInvalid = (isExpress && !enquiry.phone) || (Boolean(enquiry.phone) && (!isValidPhone(enquiry.phone) || enquiry.phone.length > 40))
    const expressInvalid =
      (Boolean(enquiry.submissionType) && !isExpress) ||
      (isExpress && (
        enquiry.service !== EXPRESS_SERVICE_LABEL ||
        !enquiry.business ||
        !expressPaymentOptions.has(enquiry.paymentOption) ||
        !expressLayouts.has(enquiry.layout) ||
        enquiry.detailsReady !== 'on'
      ))
    const tooLong =
      enquiry.name.length > 120 ||
      enquiry.email.length > 254 ||
      enquiry.message.length > maxMessageLength ||
      enquiry.requestId.length > 100 ||
      (Boolean(enquiry.business) && enquiry.business.length > 160) ||
      enquiry.currentWebsite.length > 300 ||
      enquiry.timeframe.length > 80 ||
      enquiry.submissionType.length > 40 ||
      enquiry.paymentOption.length > 80 ||
      enquiry.layout.length > 120 ||
      enquiry.detailsReady.length > 10

    if (requiredMissing || emailInvalid || serviceInvalid || budgetInvalid || phoneInvalid || expressInvalid || tooLong) {
      return Response.json({ error: 'invalid_fields' }, { status: 400 })
    }

    if (!enquiry.turnstileToken) {
      return Response.json({ error: 'verification_failed' }, { status: 400 })
    }

    let turnstileVerification
    try {
      turnstileVerification = await dependencies.verifyTurnstile(
        enquiry.turnstileToken,
        clientIp,
      )
    } catch {
      turnstileVerification = { status: 'unavailable' as const }
    }
    if (turnstileVerification.status === 'invalid') {
      return Response.json({ error: 'verification_failed' }, { status: 400 })
    }
    const verificationUnavailable = turnstileVerification.status === 'unavailable'

    const apiKey = process.env.RESEND_API_KEY?.trim()
    const from = process.env.RESEND_FROM_EMAIL?.trim()
    if (!apiKey || !from || !isValidResendSender(from)) {
      console.error(JSON.stringify({
        event: 'project_enquiry_email_not_configured',
        missing: [
          ...(!apiKey ? ['RESEND_API_KEY'] : []),
          ...(!from ? ['RESEND_FROM_EMAIL'] : []),
        ],
        invalidSender: typeof from === 'string' && !isValidResendSender(from),
      }))
      return Response.json({ error: 'email_not_configured' }, { status: 503 })
    }

    const requestHash = createHash('sha256').update(enquiry.requestId).digest('hex')
    const safeSubject = (enquiry.business || enquiry.name).replace(/[\r\n\x00-\x1f\x7f]/g, ' ').slice(0, 120)
    const enquiryPayload: EmailPayload = {
      from,
      to: destination,
      replyTo: enquiry.email,
      subject: `New Project Enquiry — ${safeSubject}`,
      html: enquiryEmail(enquiry),
      text: `SIHLEB\nNEW PROJECT ENQUIRY\n\nCONTACT\nName: ${enquiry.name}\nBusiness: ${enquiry.business}\nEmail: ${enquiry.email}\nTelephone Number: ${enquiry.phone}\nCurrent website: ${enquiry.currentWebsite || 'Not provided'}\n\nPROJECT\nService: ${enquiry.service}\nSubmission type: ${isExpress ? EXPRESS_SERVICE_LABEL : 'Studio enquiry'}\nPayment option: ${expressPaymentLabels.get(enquiry.paymentOption) || enquiry.paymentOption || 'Not specified'}\nLayout: ${enquiry.layout || 'Not specified'}\nFinal details ready: ${enquiry.detailsReady === 'on' ? 'Yes' : 'No'}\nBudget: ${enquiry.budget}\nTimeframe: ${enquiry.timeframe || 'Not sure yet'}\n\nMessage:\n${enquiry.message || 'Express intake submission.'}\n\nSubmitted via: sihleb.co.za`,
    }

    let claimToken: string | null
    try {
      claimToken = await dependencies.protection.claimRequestId('project', enquiry.requestId)
      if (!claimToken) return Response.json({ error: 'duplicate_request' }, { status: 409 })
    } catch {
      console.error(JSON.stringify({ event: 'project_enquiry_idempotency_unavailable' }))
      return Response.json({ error: 'service_unavailable' }, { status: 503 })
    }

    const lead: LeadRecord = {
      id: enquiry.requestId,
      createdAt: new Date().toISOString(),
      submissionType: isExpress ? 'express' : 'standard',
      name: enquiry.name,
      email: enquiry.email,
      ...(enquiry.phone ? { phone: enquiry.phone } : {}),
      service: enquiry.service,
      message: enquiry.message,
      ...(enquiry.currentWebsite ? { website: enquiry.currentWebsite } : {}),
      ...(enquiry.budget ? { budget: enquiry.budget } : {}),
      ...(isExpress && enquiry.paymentOption ? { package: expressPaymentLabels.get(enquiry.paymentOption) ?? enquiry.paymentOption } : {}),
      verificationStatus: verificationUnavailable ? 'unverified' : 'verified',
      status: 'received',
    }

    try {
      await dependencies.leadStore.save(lead)
    } catch (error) {
      logLeadStoreFailure(error)
    }

    let delivery
    try {
      delivery = await dependencies.sendEmail(
        apiKey,
        enquiryPayload,
        `sihleb-project-${requestHash}-enquiry`,
      )
    } catch (error) {
      logProviderFailure('resend_project_enquiry_failed', error, enquiry, apiKey)
      try {
        await dependencies.leadStore.updateStatus(enquiry.requestId, 'notify_failed')
      } catch (storeError) {
        logLeadStoreFailure(storeError)
      }
      try {
        await dependencies.protection.releaseRequestId('project', enquiry.requestId, claimToken)
      } catch {
        console.error(JSON.stringify({ event: 'project_enquiry_idempotency_release_failed' }))
      }
      return Response.json({
        ok: true,
        status: 'enquiry_received_notification_failed',
        whatsappUrl,
      })
    }

    if (delivery.error) {
      logProviderFailure('resend_project_enquiry_failed', delivery.error, enquiry, apiKey, delivery.headers)
      try {
        await dependencies.leadStore.updateStatus(enquiry.requestId, 'notify_failed')
      } catch (storeError) {
        logLeadStoreFailure(storeError)
      }
      try {
        await dependencies.protection.releaseRequestId('project', enquiry.requestId, claimToken)
      } catch {
        console.error(JSON.stringify({ event: 'project_enquiry_idempotency_release_failed' }))
      }
      return Response.json({
        ok: true,
        status: 'enquiry_received_notification_failed',
        whatsappUrl,
      })
    }

    try {
      await dependencies.leadStore.updateStatus(enquiry.requestId, 'notified')
    } catch (storeError) {
      logLeadStoreFailure(storeError)
    }

    try {
      const completed = await dependencies.protection.completeRequestId(
        'project',
        enquiry.requestId,
        claimToken,
      )
      if (!completed) {
        console.error(JSON.stringify({ event: 'project_enquiry_idempotency_claim_lost' }))
        return Response.json({ error: 'service_unavailable' }, { status: 503 })
      }
    } catch {
      console.error(JSON.stringify({ event: 'project_enquiry_idempotency_unavailable' }))
      return Response.json({ error: 'service_unavailable' }, { status: 503 })
    }

    if (!verificationUnavailable) {
      try {
      const confirmation = await dependencies.sendEmail(
        apiKey,
        {
          from,
          to: enquiry.email,
          subject: 'We received your project enquiry — SihleB Digital Studio',
          html: `<div style="max-width:600px;padding:32px;background:#f4f3ee;color:#080a0d;font-family:Arial,Helvetica,sans-serif;"><div style="border-top:4px solid #c7ff3d;padding-top:18px;"><p style="font-size:11px;font-weight:700;letter-spacing:2px;">SIHLEB</p><h1 style="font-size:28px;">Thanks for your enquiry, ${escapeHtml(enquiry.name)}.</h1><p style="font-size:16px;line-height:1.6;">We’ve received your project details and will review your requirements.</p><p style="font-size:16px;line-height:1.6;">We’ll respond within one business day.</p><p style="margin-top:32px;font-size:13px;line-height:1.7;">SihleB Digital Studio<br /><strong>DESIGN. BUILD. HOST.</strong><br />hello@sihleb.co.za</p></div></div>`,
          text: `Hi ${enquiry.name},\n\nThanks for your enquiry.\n\nWe’ve received your project details and will review your requirements.\n\nWe’ll respond within one business day.\n\nSihleB Digital Studio\nDESIGN. BUILD. HOST.\nhello@sihleb.co.za`,
        },
        `sihleb-project-${requestHash}-confirmation`,
      )

      if (confirmation.error) {
        logProviderFailure('resend_confirmation_email_failed', confirmation.error, enquiry, apiKey, confirmation.headers)
        return Response.json({ ok: true, status: 'enquiry_received_confirmation_failed' })
      }
      } catch (error) {
        logProviderFailure('resend_confirmation_email_failed', error, enquiry, apiKey)
        return Response.json({ ok: true, status: 'enquiry_received_confirmation_failed' })
      }
    }

    return Response.json({
      ok: true,
      status: verificationUnavailable ? 'enquiry_received_unverified' : 'enquiry_received',
    })
  }
}

export const POST = createPostHandler()
