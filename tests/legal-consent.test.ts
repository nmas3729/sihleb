import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { Footer } from '../components/home/Footer.tsx'
import { ExpressEnquiryForm } from '../components/home/ExpressEnquiryForm.tsx'
import { ProjectEnquiryForm } from '../components/home/ProjectEnquiryForm.tsx'
import {
  ANALYTICS_CONSENT_KEY,
  getAnalyticsConsent,
  setAnalyticsConsent,
} from '../lib/analytics-consent.ts'
import { trackEvent } from '../lib/analytics.ts'
import PrivacyPolicyPage from '../app/privacy-policy/page.tsx'
import TermsPage from '../app/terms/page.tsx'
import CookiePolicyPage from '../app/cookie-policy/page.tsx'

test('analytics is inert before consent and only sends after acceptance', () => {
  const values = new Map<string, string>()
  const dataLayer: unknown[] = []
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => values.set(key, value),
      },
      dispatchEvent: () => true,
      dataLayer,
    },
  })

  trackEvent('enquiry_started')
  assert.equal(dataLayer.length, 0)

  setAnalyticsConsent('accepted')
  assert.equal(getAnalyticsConsent(), 'accepted')
  assert.equal(values.get(ANALYTICS_CONSENT_KEY), 'accepted')
  trackEvent('enquiry_started')
  assert.equal(dataLayer.length, 1)

  setAnalyticsConsent('declined')
  const countAfterDecline = dataLayer.length
  trackEvent('whatsapp_click')
  assert.equal(dataLayer.length, countAfterDecline)
  assert.equal(getAnalyticsConsent(), 'declined')

  const analyticsInit = readFileSync('public/analytics-init.js', 'utf8')
  assert.match(analyticsInit, /window\.__sihlebAnalyticsConsent === 'accepted'/)
  assert.ok(
    analyticsInit.indexOf("window.__sihlebAnalyticsConsent === 'accepted'") <
      analyticsInit.indexOf('G-6FX0L2L9GN'),
  )

  Reflect.deleteProperty(globalThis, 'window')
})

test('consent banner renders no analytics script before a choice and exposes accept and decline', () => {
  const source = readFileSync('components/ConsentBanner.tsx', 'utf8')
  assert.match(source, /choice === 'accepted'/)
  assert.match(source, /analytics-init\.js/)
  assert.match(source, />Accept</)
  assert.match(source, />Decline</)
  assert.match(source, /Cookie policy/)
})

test('footer contains legal routes and cookie settings', () => {
  const html = renderToStaticMarkup(createElement(Footer))
  assert.match(html, /href="\/privacy-policy"/)
  assert.match(html, /href="\/terms"/)
  assert.match(html, /href="\/cookie-policy"/)
  assert.match(html, /Cookie settings/)
})

test('both enquiry forms contain a linked privacy notice', () => {
  for (const form of [ProjectEnquiryForm, ExpressEnquiryForm]) {
    const html = renderToStaticMarkup(createElement(form))
    assert.match(html, /We use your details only to respond to your enquiry/)
    assert.match(html, /href="\/privacy-policy"/)
  }
})

test('legal routes are in the sitemap and contain one H1 and a last-updated line', () => {
  const sitemapSource = readFileSync('app/sitemap.ts', 'utf8')
  assert.match(sitemapSource, /'privacy-policy'/)
  assert.match(sitemapSource, /'terms'/)
  assert.match(sitemapSource, /'cookie-policy'/)

  const sharedLayout = readFileSync('components/LegalPage.tsx', 'utf8')
  assert.equal((sharedLayout.match(/<h1(?:\s[^>]*)?>/g) ?? []).length, 1)
  assert.match(sharedLayout, /Last updated: 12 December 2026/)
  for (const route of ['privacy-policy', 'terms', 'cookie-policy']) {
    const source = readFileSync(`app/${route}/page.tsx`, 'utf8')
    assert.doesNotMatch(source, /<h1(?:\s[^>]*)?>/)
  }
})

test('legal pages render without unresolved markers and keep one H1 and a last-updated line', () => {
  for (const Page of [PrivacyPolicyPage, TermsPage, CookiePolicyPage]) {
    const html = renderToStaticMarkup(createElement(Page))
    assert.doesNotMatch(html, /\[PENDING/)
    assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) ?? []).length, 1)
    assert.match(html, /Last updated: 12 December 2026/)
  }
})

test('privacy policy contains the registered Information Officer details', () => {
  const html = renderToStaticMarkup(createElement(PrivacyPolicyPage))
  assert.match(html, /Mzoxolo Beqezi/)
  assert.match(html, /2026-069307/)
  assert.doesNotMatch(html, /\[PENDING/)
  assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) ?? []).length, 1)
  assert.match(html, /Last updated: 12 December 2026/)
})
