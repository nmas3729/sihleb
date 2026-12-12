import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { createTurnstileVerifier } from '../lib/turnstile.ts'

async function withTurnstileSecret<T>(callback: () => Promise<T>) {
  const previous = process.env.TURNSTILE_SECRET_KEY
  process.env.TURNSTILE_SECRET_KEY = 'test-turnstile-secret'
  try {
    return await callback()
  } finally {
    if (previous === undefined) delete process.env.TURNSTILE_SECRET_KEY
    else process.env.TURNSTILE_SECRET_KEY = previous
  }
}

test('Turnstile verifier accepts valid tokens and rejects invalid tokens', async () => {
  await withTurnstileSecret(async () => {
    const valid = createTurnstileVerifier(async () => new Response(JSON.stringify({ success: true }), { status: 200 }))
    const invalid = createTurnstileVerifier(async () => new Response(JSON.stringify({ success: false }), { status: 200 }))

    assert.deepEqual(await valid('valid-token', '203.0.113.10'), { status: 'verified' })
    assert.deepEqual(await invalid('invalid-token', '203.0.113.10'), { status: 'invalid' })
  })
})

test('missing tokens and verification timeout return unavailable without logging token data', async () => {
  await withTurnstileSecret(async () => {
    const missing = createTurnstileVerifier(async () => {
      throw new Error('should not fetch')
    })
    assert.deepEqual(await missing('', '203.0.113.10'), { status: 'unavailable' })

    const timeout = createTurnstileVerifier(async (_url, init) => {
      assert.ok(init?.signal instanceof AbortSignal)
      throw new DOMException('The operation was aborted', 'AbortError')
    })
    assert.deepEqual(await timeout('private-token', '203.0.113.10'), { status: 'unavailable' })
  })
})

test('Turnstile secret is server-only and tokens are not rendered into client code', () => {
  const widget = readFileSync('components/TurnstileWidget.tsx', 'utf8')
  const verifier = readFileSync('lib/turnstile.ts', 'utf8')
  assert.doesNotMatch(widget, /TURNSTILE_SECRET_KEY/)
  assert.match(widget, /NEXT_PUBLIC_TURNSTILE_SITE_KEY/)
  assert.match(verifier, /TURNSTILE_SECRET_KEY/)
  assert.doesNotMatch(verifier, /console\./)
})
