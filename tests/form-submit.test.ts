import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { MessageSentPanel } from '../components/MessageSentPanel.tsx'
import { ProjectEnquiryForm } from '../components/home/ProjectEnquiryForm.tsx'
import { createSubmissionGuard, isSubmitDisabled } from '../lib/form-submit.ts'

test('submit button is disabled without a token and enabled with one', () => {
  assert.equal(isSubmitDisabled('idle', ''), true)
  assert.equal(isSubmitDisabled('idle', 'turnstile-token'), false)
  assert.equal(isSubmitDisabled('sending', 'turnstile-token'), true)
  assert.equal(isSubmitDisabled('loading', 'turnstile-token'), true)
})

test('submission guard prevents double submission until it is released', () => {
  const guard = createSubmissionGuard()
  assert.equal(guard.tryStart(), true)
  assert.equal(guard.tryStart(), false)
  guard.finish()
  assert.equal(guard.tryStart(), true)
})

test('project form has one primary submit button and secondary contact options', () => {
  const html = renderToStaticMarkup(createElement(ProjectEnquiryForm))
  assert.equal((html.match(/class="button button-blue form-submit-button"/g) ?? []).length, 1)
  assert.match(html, /SEND MESSAGE/)
  assert.match(html, /Complete the security check, then press Send/)
  assert.match(html, /Or contact us directly/)
  assert.match(html, /class="button button-outline"/)
  assert.match(html, /disabled/)
})

test('success panel has status semantics, WhatsApp link and reset control', () => {
  const html = renderToStaticMarkup(createElement(MessageSentPanel, {
    onSendAnother: () => undefined,
  }))
  assert.match(html, /role="status"/)
  assert.match(html, /aria-live="polite"/)
  assert.match(html, /<h3[^>]*tabindex="-1">Message sent<\/h3>/)
  assert.match(html, /Thank you\. We&#x27;ve received your message and will be in touch\./)
  assert.match(html, /CHAT ON WHATSAPP/)
  assert.match(html, /SEND ANOTHER MESSAGE/)
})

test('form styles include reduced-motion and animated check mark', () => {
  const css = readFileSync('app/globals.css', 'utf8')
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(css, /\.message-sent-circle/)
  assert.match(css, /\.message-sent-check/)
  assert.match(css, /stroke-dashoffset/)
})

test('forms keep the send button in error state and reset from the success panel', () => {
  for (const file of [
    'components/home/ProjectEnquiryForm.tsx',
    'components/home/ExpressEnquiryForm.tsx',
    'components/home/WebsiteAuditForm.tsx',
  ]) {
    const source = readFileSync(file, 'utf8')
    assert.match(source, /form-submit-button/)
    assert.match(source, /status === 'error'/)
    assert.match(source, /onSendAnother=\{resetForm\}/)
    assert.match(source, /setTurnstileResetKey/)
  }
})
