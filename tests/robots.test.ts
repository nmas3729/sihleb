import assert from 'node:assert/strict'
import test from 'node:test'

import robots from '../app/robots.ts'

test('robots output allows AI crawlers while retaining private-path rules and sitemap', () => {
  const output = robots()
  const rules = Array.isArray(output.rules) ? output.rules : [output.rules]
  const blockedAgents = ['GPTBot', 'ClaudeBot', 'Google-Extended']

  for (const agent of blockedAgents) {
    assert.equal(
      rules.some(rule => {
        const userAgents = Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent]
        return userAgents.includes(agent)
      }),
      false,
      `${agent} should not have a dedicated robots rule`,
    )
  }

  const wildcardRule = rules.find(rule => rule.userAgent === '*')
  assert.ok(wildcardRule)
  assert.ok(wildcardRule.allow?.includes('/api/health'))
  assert.deepEqual(wildcardRule.disallow, ['/admin/', '/api/', '/dashboard/', '/private/', '/auth/', '/login/', '/account/'])
  assert.equal(output.sitemap, 'https://sihleb.co.za/sitemap.xml')
})
