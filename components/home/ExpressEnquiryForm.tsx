'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProtectedEmailLink } from '@/components/ProtectedEmailLink'
import { WhatsAppLink } from '@/components/home/Header'
import { TurnstileWidget } from '@/components/TurnstileWidget'
import {
  EXPRESS_CONTENT,
  EXPRESS_LAYOUT_OPTIONS,
  EXPRESS_PAYMENT_OPTIONS,
  EXPRESS_SERVICE_LABEL,
  EXPRESS_SUBMISSION_TYPE,
} from '@/lib/site-data'

export function ExpressEnquiryForm({ nonce }: { nonce?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [notificationFallbackUrl, setNotificationFallbackUrl] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetKey, setTurnstileResetKey] = useState(0)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (!turnstileToken) {
      setStatus('error')
      return
    }
    setStatus('sending')

    try {
      const response = await fetch('/api/project-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          service: EXPRESS_SERVICE_LABEL,
          submissionType: EXPRESS_SUBMISSION_TYPE,
          requestId: crypto.randomUUID(),
          turnstileToken,
        }),
      })

      if (!response.ok) throw new Error('Express enquiry failed')
      const result = await response.json() as { status?: string; whatsappUrl?: string }
      setStatus('success')
      setNotificationFallbackUrl(
        result.status === 'enquiry_received_notification_failed' && result.whatsappUrl
          ? result.whatsappUrl
          : null,
      )
      form.reset()
      setTurnstileToken('')
      setTurnstileResetKey(key => key + 1)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="project-form express-form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
      <div className="form-grid">
        <label>
          <span>{EXPRESS_CONTENT.nameLabel}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>{EXPRESS_CONTENT.businessLabel}</span>
          <input name="business" type="text" autoComplete="organization" required />
        </label>
        <label>
          <span>{EXPRESS_CONTENT.phoneLabel}</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label>
          <span>{EXPRESS_CONTENT.emailLabel}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>{EXPRESS_CONTENT.paymentOptionLabel}</span>
          <select name="paymentOption" defaultValue="" required>
            <option value="" disabled>{EXPRESS_CONTENT.selectPaymentLabel}</option>
            {EXPRESS_PAYMENT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span>{EXPRESS_CONTENT.layoutChoiceLabel}</span>
          <select name="layout" defaultValue="" required>
            <option value="" disabled>{EXPRESS_CONTENT.selectLayoutLabel}</option>
            {EXPRESS_LAYOUT_OPTIONS.map(layout => <option key={layout}>{layout}</option>)}
          </select>
        </label>
        <label className="express-ready-check">
          <input name="detailsReady" type="checkbox" required />
          <span>{EXPRESS_CONTENT.readinessLabel}</span>
        </label>
        <div className="form-trap" aria-hidden="true">
          <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
          <label>Website URL<input name="website_url" type="text" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>
      <TurnstileWidget nonce={nonce} resetKey={turnstileResetKey} onTokenChange={setTurnstileToken} />
      <div className="hero-actions">
        <button className="button button-blue" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? EXPRESS_CONTENT.sendingLabel : EXPRESS_CONTENT.submitLabel} <ArrowUpRight size={16} />
        </button>
        <WhatsAppLink ariaLabel={EXPRESS_CONTENT.whatsappLabel}>{EXPRESS_CONTENT.whatsappLabel}</WhatsAppLink>
      </div>
      <p className="form-privacy-notice">
        We use your details only to respond to your enquiry. Read our <Link href="/privacy-policy">privacy policy</Link>.
      </p>
      <p className="express-response">{EXPRESS_CONTENT.responseExpectation} <WhatsAppLink ariaLabel={EXPRESS_CONTENT.messageOnWhatsApp}>{EXPRESS_CONTENT.messageOnWhatsApp}</WhatsAppLink>.</p>
      {status === 'success' && (
        <div className="form-status form-status-success" role="status" aria-live="polite">
          <strong>{EXPRESS_CONTENT.successTitle}</strong>
          <span>{EXPRESS_CONTENT.successMessage}</span>
          {notificationFallbackUrl && (
            <span>Our email service is unavailable right now. Please <a href={notificationFallbackUrl} target="_blank" rel="noopener noreferrer">contact us on WhatsApp</a> so we can respond.</span>
          )}
        </div>
      )}
      {status === 'error' && (
        <div className="form-status form-status-error" role="alert">
          <strong>{EXPRESS_CONTENT.errorTitle}</strong>
          <span>
            {turnstileToken
              ? <>{EXPRESS_CONTENT.errorMessage} <ProtectedEmailLink variant="inline" />.</>
              : 'Please complete the security check and try again.'}
          </span>
        </div>
      )}
    </form>
  )
}
