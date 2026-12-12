'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { WhatsAppLink } from '@/components/home/Header'
import { TurnstileWidget } from '@/components/TurnstileWidget'

type AuditResult = {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
  opportunities: Array<{ title: string; estimatedSavingsMs: number }>
  lcpMs: number
  cls: number
  totalBlockingTimeMs: number
}

type AuditResponse =
  | { ok: true; result: AuditResult }
  | { ok: true; status: 'report_pending'; message: string }
  | { ok: false; error: string }

function formatMilliseconds(value: number) {
  return value >= 1000 ? `${(value / 1000).toFixed(1)} s` : `${Math.round(value)} ms`
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div className="audit-score">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function AuditResults({ result }: { result: AuditResult }) {
  return (
    <section className="audit-results" aria-labelledby="audit-results-heading">
      <h2 id="audit-results-heading">Your mobile website check</h2>
      <p>These scores come from Google PageSpeed Insights. They describe this check; they are not a guarantee of search rankings or business results.</p>
      <div className="audit-score-grid">
        <Score label="Performance" value={result.performance} />
        <Score label="Accessibility" value={result.accessibility} />
        <Score label="Best practices" value={result.bestPractices} />
        <Score label="SEO" value={result.seo} />
      </div>
      <div className="audit-metrics">
        <p><strong>Largest contentful paint:</strong> {formatMilliseconds(result.lcpMs)}. This is how long the largest main page content took to appear.</p>
        <p><strong>Cumulative layout shift:</strong> {result.cls.toFixed(3)}. This measures visible content moving during loading.</p>
        <p><strong>Total blocking time:</strong> {formatMilliseconds(result.totalBlockingTimeMs)}. This measures time when the page could not respond promptly to interaction.</p>
      </div>
      {result.opportunities.length > 0 && (
        <div className="audit-opportunities">
          <h3>Three biggest opportunities</h3>
          <ol>
            {result.opportunities.map(opportunity => (
              <li key={opportunity.title}>
                <strong>{opportunity.title}</strong>
                <span>{formatMilliseconds(opportunity.estimatedSavingsMs)} estimated savings</span>
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="audit-cta">
        <Link className="button button-blue" href="/#contact">Want these fixed? Talk to SihleB <ArrowUpRight size={16} /></Link>
        <WhatsAppLink className="button whatsapp-button" ariaLabel="Talk to SihleB on WhatsApp">WHATSAPP</WhatsAppLink>
      </div>
    </section>
  )
}

export function WebsiteAuditForm({ nonce }: { nonce?: string }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'pending' | 'error'>('idle')
  const [result, setResult] = useState<AuditResult | null>(null)
  const [pendingMessage, setPendingMessage] = useState('')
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
    setStatus('loading')
    setResult(null)
    setPendingMessage('')
    trackEvent('audit_started')

    try {
      const response = await fetch('/api/website-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, requestId: crypto.randomUUID(), turnstileToken }),
      })
      const payload = await response.json() as AuditResponse
      if (!response.ok || !payload.ok) throw new Error('Audit request failed')

      if ('result' in payload) {
        setResult(payload.result)
        setStatus('success')
        trackEvent('audit_completed')
      } else {
        setPendingMessage(payload.message)
        setStatus('pending')
        trackEvent('audit_failed')
      }
      form.reset()
      setTurnstileToken('')
      setTurnstileResetKey(key => key + 1)
    } catch {
      setStatus('error')
      trackEvent('audit_failed')
    }
  }

  return (
    <>
      <form className="project-form audit-form" onSubmit={handleSubmit} aria-busy={status === 'loading'}>
        <div className="form-grid">
          <label className="audit-url-field">
            <span>WEBSITE URL</span>
            <input name="url" type="url" inputMode="url" placeholder="https://example.co.za" required />
          </label>
          <label>
            <span>EMAIL</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>NAME (OPTIONAL)</span>
            <input name="name" type="text" autoComplete="name" />
          </label>
          <div className="form-trap" aria-hidden="true">
            <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
            <label>Website URL<input name="website_url" type="text" tabIndex={-1} autoComplete="off" /></label>
          </div>
        </div>
        <TurnstileWidget nonce={nonce} resetKey={turnstileResetKey} onTokenChange={setTurnstileToken} />
        <button className="button button-blue audit-submit" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'CHECKING YOUR WEBSITE…' : 'GET MY FREE CHECK'} <ArrowUpRight size={16} />
        </button>
        <p className="form-privacy-notice">
          We use your details only to respond to your enquiry. Read our <Link href="/privacy-policy">privacy policy</Link>.
        </p>
        {status === 'pending' && (
          <div className="form-status form-status-success" role="status" aria-live="polite">
            <strong>REPORT PENDING.</strong>
            <span>{pendingMessage}</span>
          </div>
        )}
        {status === 'error' && (
          <div className="form-status form-status-error" role="alert">
            <strong>CHECK UNAVAILABLE.</strong>
            <span>
              {turnstileToken
                ? <>We could not complete the request. Please try again or <Link href="/#contact">contact SihleB</Link>.</>
                : 'Please complete the security check and try again.'}
            </span>
          </div>
        )}
      </form>
      {result && <AuditResults result={result} />}
    </>
  )
}
