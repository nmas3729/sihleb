import assert from 'node:assert/strict'
import test from 'node:test'

import { getPublishedCaseStudies, isPublishedCaseStudy } from '../lib/case-studies.ts'

const approvedStudy = {
  title: 'Example business website',
  slug: 'example-business',
  client: 'Example Business',
  problem: 'The existing site needed a clearer service structure.',
  solution: 'We reorganised the pages and built a responsive website.',
  result: 'The client approved the new website for publication.',
  consent: true,
}

test('only consented case studies with complete, non-placeholder content are publishable', () => {
  assert.equal(isPublishedCaseStudy(approvedStudy), true)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, consent: false }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, result: '   ' }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, problem: 'PENDING: client approval' }), false)
  assert.equal(isPublishedCaseStudy({ ...approvedStudy, slug: '../example-business' }), false)
})

test('the unapproved Siko case study remains outside the published set', () => {
  assert.equal(
    getPublishedCaseStudies().some(study => study.slug === 'siko-mining-services'),
    false,
  )
})
