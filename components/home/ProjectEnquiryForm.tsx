'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { PROJECT_BUDGET_OPTIONS } from '@/lib/site-data'
import { TurnstileWidget } from '@/components/TurnstileWidget'
import { MessageSentPanel } from '@/components/MessageSentPanel'
import { FormContactOptions } from '@/components/FormContactOptions'
import { createSubmissionGuard, isSubmitDisabled } from '@/lib/form-submit'

const defaultService = 'Not sure yet — I’d like guidance.'
const services = [
  'Web Design',
  'Web Development',
  'E-commerce',
  'Custom software',
  'Hosting',
  'Website Care',
  'SEO Foundations',
  defaultService,
]
const budgets = PROJECT_BUDGET_OPTIONS

export function ProjectEnquiryForm({ nonce }: { nonce?: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [notificationFallbackUrl, setNotificationFallbackUrl] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetKey, setTurnstileResetKey] = useState(0)
  const submittingRef = useRef(createSubmissionGuard())

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requestedService = params.get('service')
    const requestedBudget = params.get('budget')
    const form = formRef.current
    const serviceField = form?.elements.namedItem('service')
    const budgetField = form?.elements.namedItem('budget')

    if (requestedService && services.includes(requestedService) && serviceField instanceof HTMLSelectElement) {
      serviceField.value = requestedService
    }
    if (requestedBudget && budgets.includes(requestedBudget) && budgetField instanceof HTMLInputElement) {
      budgetField.value = requestedBudget
    }
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (!turnstileToken) {
      setStatus('error')
      return
    }
    if (!submittingRef.current.tryStart()) return
    setStatus('sending')
    trackEvent('enquiry_started')

    try {
      const response = await fetch('/api/project-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, requestId: crypto.randomUUID(), turnstileToken }),
      })

      if (!response.ok) throw new Error('Project enquiry failed')
      const result = await response.json() as { status?: string; whatsappUrl?: string }
      setStatus('success')
      setNotificationFallbackUrl(
        result.status === 'enquiry_received_notification_failed' && result.whatsappUrl
          ? result.whatsappUrl
          : null,
      )
      trackEvent('enquiry_submitted', { service_name: String(data.service || 'Not specified') })
      form.reset()
      setTurnstileToken('')
      setTurnstileResetKey(key => key + 1)
    } catch {
      setStatus('error')
      trackEvent('enquiry_failed')
    } finally {
      submittingRef.current.finish()
    }
  }

  const resetForm = () => {
    formRef.current?.reset()
    submittingRef.current.finish()
    setStatus('idle')
    setNotificationFallbackUrl(null)
    setTurnstileToken('')
    setTurnstileResetKey(key => key + 1)
  }

  if (status === 'success') {
    return <MessageSentPanel onSendAnother={resetForm} />
  }

  return (
    <form ref={formRef} className="project-form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
      <div className="form-grid">
        <label>
          <span>NAME</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>EMAIL</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>WHAT DO YOU NEED?</span>
          <select
            name="service"
            defaultValue={defaultService}
            onChange={event => {
              if (event.currentTarget.value !== defaultService) {
                trackEvent('service_interest', { service_name: event.currentTarget.value })
              }
            }}
          >
            {services.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <input type="hidden" name="budget" defaultValue="" />
        <label className="form-message">
          <span>MESSAGE</span>
          <textarea name="message" rows={4} required />
        </label>
        <div className="form-trap" aria-hidden="true">
          <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
          <label>Website URL<input name="website_url" type="text" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>
      <TurnstileWidget nonce={nonce} resetKey={turnstileResetKey} onTokenChange={setTurnstileToken} />
      <p className="form-security-helper">Complete the security check, then press Send</p>
      <button className="button button-blue form-submit-button" type="submit" disabled={isSubmitDisabled(status, turnstileToken)}>
        {status === 'sending'
          ? <><span className="button-spinner" aria-hidden="true" /> SENDING…</>
          : <>SEND MESSAGE <ArrowUpRight size={16} /></>}
      </button>
      <p className="form-privacy-notice">
        We use your details only to respond to your enquiry. Read our <Link href="/privacy-policy">privacy policy</Link>.
      </p>
      <FormContactOptions />
      {status === 'error' && (
        <div className="form-status form-status-error" role="alert">
          <strong>SOMETHING WENT WRONG.</strong>
          <span>
            {turnstileToken
              ? <>We couldn&apos;t send your message right now. Please use WhatsApp or email below.</>
              : 'Please complete the security check and try again.'}
          </span>
        </div>
      )}
      {notificationFallbackUrl && (
        <p className="form-status">
          Our email service is unavailable right now. Please <a href={notificationFallbackUrl} target="_blank" rel="noopener noreferrer">contact us on WhatsApp</a>.
        </p>
      )}
      <p className="form-timeline-note">Eligible websites can be completed within 7–14 days, subject to project scope, payment and content readiness.</p>
    </form>
  )
}
