import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkTurnstile, TURNSTILE_ACTION } from './turnstile.ts'

const env = { NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site', TURNSTILE_SECRET_KEY: 'synthetic-secret' }
const host = 'amaea.co.uk'
const says = (body: unknown, status = 200): typeof fetch => async () => Response.json(body, { status })
const never: typeof fetch = async () => { throw new Error('must not call') }

test('it is off unless both keys are set', async () => {
  for (const partial of [{}, { NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site' }, { TURNSTILE_SECRET_KEY: 'secret' }]) assert.equal(await checkTurnstile('token', host, partial, never), 'off')
})

test('a missing or oversized token is refused without asking Cloudflare', async () => {
  for (const token of [undefined, '', 7, ['a']]) assert.equal(await checkTurnstile(token, host, env, never), 'missing')
  assert.equal(await checkTurnstile('x'.repeat(2049), host, env, never), 'failed')
})

test('a pass needs this website and this form', async () => {
  let sent: { url: string; body: unknown } | undefined
  const send: typeof fetch = async (url, init) => { sent = { url: String(url), body: JSON.parse(String(init?.body)) }; return Response.json({ success: true, hostname: host, action: TURNSTILE_ACTION }) }
  assert.equal(await checkTurnstile('token', host, env, send), 'passed')
  assert.deepEqual(sent, { url: 'https://challenges.cloudflare.com/turnstile/v0/siteverify', body: { secret: 'synthetic-secret', response: 'token' } })
  assert.equal(await checkTurnstile('token', host, env, says({ success: true, hostname: 'evil.test', action: TURNSTILE_ACTION })), 'failed')
  assert.equal(await checkTurnstile('token', host, env, says({ success: true, hostname: host, action: 'login' })), 'failed')
  assert.equal(await checkTurnstile('token', host, env, says({ success: 'true', hostname: host, action: TURNSTILE_ACTION })), 'failed')
})

test('refusals and outages never pass', async () => {
  assert.equal(await checkTurnstile('token', host, env, says({ success: false, 'error-codes': ['timeout-or-duplicate'] })), 'failed')
  assert.equal(await checkTurnstile('token', host, env, says({ success: false, 'error-codes': ['invalid-input-secret'] })), 'unavailable')
  assert.equal(await checkTurnstile('token', host, env, async () => new Response('down', { status: 503 })), 'unavailable')
  assert.equal(await checkTurnstile('token', host, env, async () => { throw new Error('timeout') }), 'unavailable')
})

test('Cloudflare’s test secret works on previews but never in production', async () => {
  const test = { ...env, TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA' }
  const reply = says({ success: true, hostname: 'example.com' })
  assert.equal(await checkTurnstile('token', host, test, reply), 'passed')
  assert.equal(await checkTurnstile('token', host, { ...test, VERCEL_ENV: 'production' }, reply), 'failed')
})
