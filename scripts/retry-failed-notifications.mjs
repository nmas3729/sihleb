import { Resend } from 'resend'
import { leadStore } from '../lib/lead-store.ts'
import { isValidResendSender } from '../lib/enquiry-services.ts'

const destination = 'hello@sihleb.co.za'

function escapeHtml(value) {
  return value.replace(/[&<>\"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] || character)
}

function auditSummary(scores) {
  if (!scores) return 'Report pending'
  return [
    `Performance: ${scores.performance}/100`,
    `Accessibility: ${scores.accessibility}/100`,
    `Best practices: ${scores.bestPractices}/100`,
    `SEO: ${scores.seo}/100`,
  ].join('\n')
}

async function main() {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.RESEND_FROM_EMAIL?.trim()
  if (!apiKey || !from || !isValidResendSender(from)) {
    throw new Error('Resend is not configured')
  }

  const ids = await leadStore.listIds()
  const leads = (await Promise.all(ids.map(id => leadStore.get(id)))).filter(
    lead => lead?.status === 'notify_failed',
  )
  const resend = new Resend(apiKey)
  let retried = 0
  let failed = 0

  for (const lead of leads) {
    const isAudit = lead.submissionType === 'audit'
    const payloads = isAudit
      ? [{
          from,
          to: destination,
          replyTo: lead.email,
          subject: `Retry: Website audit — ${lead.auditUrl || lead.id}`,
          html: `<p><strong>Website:</strong> ${escapeHtml(lead.auditUrl || 'Not provided')}</p><p><strong>Scores:</strong> ${escapeHtml(auditSummary(lead.auditScores))}</p>`,
          text: `SIHLEB\nRETRY: WEBSITE AUDIT\n\nWebsite: ${lead.auditUrl || 'Not provided'}\nVisitor email: ${lead.email}\n\n${auditSummary(lead.auditScores)}`,
        }, {
          from,
          to: lead.email,
          replyTo: destination,
          subject: lead.auditScores ? 'Your website audit results — SihleB' : 'Your website audit report is pending — SihleB',
          text: lead.auditScores
            ? `Your website audit results:\n\n${auditSummary(lead.auditScores)}\n\nWant these fixed? Talk to SihleB: https://sihleb.co.za/#contact\nWhatsApp: https://wa.me/27714664935`
            : 'We could not complete the automated website check. We will send your report by email.\n\nTalk to SihleB: https://sihleb.co.za/#contact',
        }]
      : [{
          from,
          to: destination,
          replyTo: lead.email,
          subject: `Retry: Project enquiry — ${(lead.name || lead.id).slice(0, 120)}`,
          html: `<p><strong>Name:</strong> ${escapeHtml(lead.name)}</p><p><strong>Email:</strong> ${escapeHtml(lead.email)}</p><p><strong>Service:</strong> ${escapeHtml(lead.service)}</p><p><strong>Message:</strong><br />${escapeHtml(lead.message).replace(/\n/g, '<br />')}</p>`,
          text: `SIHLEB\nRETRY: PROJECT ENQUIRY\n\nName: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || 'Not provided'}\nService: ${lead.service}\nWebsite: ${lead.website || 'Not provided'}\nBudget/package: ${lead.budget || lead.package || 'Not provided'}\n\nMessage:\n${lead.message}`,
        }]
    let deliveryFailed = false
    for (const [index, payload] of payloads.entries()) {
      const result = await resend.emails.send(payload, {
        idempotencyKey: `sihleb-lead-${lead.id}-retry-${index}`,
      })
      if (result.error) deliveryFailed = true
    }

    if (deliveryFailed) {
      failed += 1
      continue
    }

    await leadStore.updateStatus(lead.id, 'notified')
    retried += 1
  }

  console.log(`Retry complete: ${retried} notified, ${failed} failed`)
}

main().catch(error => {
  console.error(JSON.stringify({
    event: 'lead_notification_retry_failed',
    error: error instanceof Error ? error.name : 'UnknownError',
  }))
  process.exitCode = 1
})
