import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { CaseStudyContent } from '../components/CaseStudyContent.tsx'
import { getPublishedCaseStudies, isPublishedCaseStudy } from '../lib/case-studies.ts'

const approvedStudy = {
  title: 'Example business website',
  slug: 'example-business',
  industry: 'Professional services',
  summary: 'A website for an example professional services business.',
  overview: 'We designed and built a responsive website for the example business.',
  delivered: ['Custom website design and build', 'Mobile-ready layout'],
  liveUrl: 'https://example.test',
  consent: true,
}

test('only consented case studies with all required fields are publishable', () => {
  assert.equal(isPublishedCaseStudy(approvedStudy), true)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, consent: false }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, summary: '   ' }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, delivered: [] }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, liveUrl: '' }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, slug: '../example-business' }), false)
})

test('the unapproved Siko case study remains outside the published set', () => {
  assert.equal(
    getPublishedCaseStudies().some(study => study.slug === 'siko-mining-services'),
    false,
  )
})

test('the two new case-study files load with consent false', () => {
  for (const slug of ['eclipse-power-energy', 'lollys-nail-bar']) {
    const study = JSON.parse(readFileSync(`content/case-studies/${slug}.json`, 'utf8')) as Record<string, unknown>
    assert.equal(study.consent, false)
    assert.equal(study.hostedBySihleB, true)
    assert.deepEqual(study.results, [])
    assert.equal(isPublishedCaseStudy(study), false)
  }
})

test('a consented case study renders delivered items and live link without results', () => {
  const html = renderToStaticMarkup(createElement(CaseStudyContent, {
    caseStudy: approvedStudy,
  }))

  assert.match(html, /Custom website design and build/)
  assert.match(html, /Mobile-ready layout/)
  assert.match(html, /href="https:\/\/example\.test"/)
  assert.match(html, /rel="noopener noreferrer"/)
  assert.doesNotMatch(html, /<section[^>]*>[\s\S]*<h2>Results<\/h2>/)
  assert.doesNotMatch(html, /\b(?:uptime|response time|ranking guarantee)\b/i)
})

test('results render only when present and testimonial renders only when approved', () => {
  const withEvidence = {
    ...approvedStudy,
    results: [{
      label: 'WhatsApp bookings',
      value: '24',
      period: 'November 2026',
      source: 'client WhatsApp Business statistics',
    }],
    testimonial: {
      quote: 'Approved testimonial text.',
      name: 'Example contact',
      role: 'Example role',
      approved: true,
    },
  }
  const withEvidenceHtml = renderToStaticMarkup(createElement(CaseStudyContent, {
    caseStudy: withEvidence,
  }))
  assert.match(withEvidenceHtml, /<h2>Results<\/h2>/)
  assert.match(withEvidenceHtml, /WhatsApp bookings/)
  assert.match(withEvidenceHtml, /Approved testimonial text/)

  const unapprovedHtml = renderToStaticMarkup(createElement(CaseStudyContent, {
    caseStudy: {
      ...approvedStudy,
      testimonial: {
        quote: 'Not approved.',
        name: 'Example contact',
        role: 'Example role',
        approved: false,
      },
    },
  }))
  assert.doesNotMatch(unapprovedHtml, /Not approved/)
})

test('consent-false case studies are absent from the published set and sitemap source', () => {
  const publishedSlugs = getPublishedCaseStudies().map(study => study.slug)
  assert.doesNotMatch(publishedSlugs.join(','), /siko-mining-services|eclipse-power-energy|lollys-nail-bar/)

  const sitemapSource = readFileSync('app/sitemap.ts', 'utf8')
  assert.doesNotMatch(sitemapSource, /eclipse-power-energy|lollys-nail-bar/)
})

test('case-study page does not emit review schema', () => {
  const source = readFileSync('app/work/[slug]/page.tsx', 'utf8')
  assert.doesNotMatch(source, /Review|AggregateRating/)
})
