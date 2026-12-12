import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { GoogleReviews } from '../components/GoogleReviews.tsx'
import { approvedReviews, reviews } from '../lib/reviews.ts'

const ceratoText = 'Big thanks to SihleB Digital Studio for building and hosting my website! The Next.js design makes everything super fast and smooth on mobile, which my customers love. Whenever I need help or have a quick question, their support team gets back to me right away. Great service from start to finish.'

test('exactly five approved Google reviews render in the required order', () => {
  assert.deepEqual(
    approvedReviews.map(review => review.name),
    ['Cerato Kia', 'R350 Project', 'Napstar', 'Brown Dash', 'UsavedMe'],
  )
  assert.equal(reviews.length, 5)
  assert.ok(reviews.every(review => review.rating === 5 && review.source === 'google' && review.approved))

  const html = renderToStaticMarkup(createElement(GoogleReviews))
  assert.equal((html.match(/<article class="google-review glass-panel"/g) ?? []).length, 5)
  assert.ok(html.includes(ceratoText))
  assert.doesNotMatch(html, /Mpumelelo Bentley/)
  assert.doesNotMatch(html, /\b(?:week|weeks|day|days|month|months) ago\b/i)
  assert.match(html, /href="https:\/\/share\.google\/WSeFIY6yoeIxjz868"/)
  assert.match(html, /target="_blank"/)
  assert.match(html, /rel="noopener noreferrer"/)
})
