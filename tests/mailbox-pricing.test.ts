import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { HomepageFaqSection, PricingSignUpBonus } from '../components/home/HomepageSections.tsx'
import {
  BUSINESS_EMAIL_RENEWAL_COPY,
  EXPRESS_BUSINESS_EMAIL_RENEWAL_COPY,
  EXPRESS_YEAR_2_COPY,
  HOME_FAQS,
  SIGN_UP_BONUS_COPY,
} from '../lib/site-data.ts'

const sourceRoots = ['app', 'components', 'content/insights', 'lib']

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return sourceFiles(path)
    return /\.(?:mdx|ts|tsx)$/.test(entry.name) ? [path] : []
  })
}

const STANDARD_RENEWAL_COPY =
  'After the first year, business email renews at R35.99 per mailbox per month (three mailboxes: R107.97 per month).'
const EXPRESS_RENEWAL_COPY = 'After the first year, business email renews at R35.99 per mailbox per month.'

test('mailbox renewal copy: standard package keeps three mailboxes, Express uses one mailbox', () => {
  // Standard-package copy stays as is (includes three mailboxes).
  assert.equal(BUSINESS_EMAIL_RENEWAL_COPY, STANDARD_RENEWAL_COPY)
  assert.ok(BUSINESS_EMAIL_RENEWAL_COPY.includes('three mailboxes: R107.97 per month'))
  assert.ok(SIGN_UP_BONUS_COPY.includes(BUSINESS_EMAIL_RENEWAL_COPY))
  assert.ok(HOME_FAQS.some(faq => faq.answer === BUSINESS_EMAIL_RENEWAL_COPY))

  // Express renewal copy: one mailbox, must not mention three mailboxes.
  assert.equal(EXPRESS_BUSINESS_EMAIL_RENEWAL_COPY, EXPRESS_RENEWAL_COPY)
  assert.doesNotMatch(EXPRESS_BUSINESS_EMAIL_RENEWAL_COPY, /three mailboxes/i)
  assert.doesNotMatch(EXPRESS_BUSINESS_EMAIL_RENEWAL_COPY, /R107\.97/)

  // Express page (Year 2) uses the Express copy, not the standard package copy.
  assert.ok(EXPRESS_YEAR_2_COPY.includes(EXPRESS_BUSINESS_EMAIL_RENEWAL_COPY))
  assert.doesNotMatch(EXPRESS_YEAR_2_COPY, /three mailboxes/i)
  assert.doesNotMatch(EXPRESS_YEAR_2_COPY, /R107\.97/)

  const renderedCopy = [
    renderToStaticMarkup(createElement(PricingSignUpBonus)),
    renderToStaticMarkup(createElement(HomepageFaqSection)),
    EXPRESS_YEAR_2_COPY,
  ].join('\n')
  assert.ok(renderedCopy.includes(STANDARD_RENEWAL_COPY))
  assert.ok(renderedCopy.includes(EXPRESS_RENEWAL_COPY))
  assert.doesNotMatch(renderedCopy, /\bR900\b|TO_BE_CONFIRMED/)

  const source = sourceRoots
    .flatMap(sourceFiles)
    .map(path => readFileSync(path, 'utf8'))
    .join('\n')

  assert.doesNotMatch(source, /\bR900\b|BUSINESS_EMAIL_MONTHLY_PRICE|TO_BE_CONFIRMED/)
  assert.doesNotMatch(
    source,
    /(?:business email|email accounts?|mailboxes?)[^\n.]{0,120}(?:renew|renewal)[^\n.]{0,80}\bR(?!35\.99\b)/i,
  )
})
