import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handleUnsubscribe } from './handle-unsubscribe.ts'
import { readUnsubscribeToken, unsubscribeToken } from './unsubscribe-link.ts'

const env = { UNSUBSCRIBE_SECRET: 'synthetic-secret-of-at-least-32-characters', RESEND_API_KEY: 'k', ENQUIRY_INBOX: 'inbox@example.test', ENQUIRY_TRACKER_URL: 'https://script.google.com/macros/s/x/exec', ENQUIRY_TRACKER_SECRET: 's' }
const token = unsubscribeToken('Zoe@Example.test', env)!

function service({ sheet = true, mail = true } = {}) {
  const emails: Record<string, unknown>[] = []
  const events: unknown[] = []
  const send: typeof fetch = async (url, init) => {
    const body = JSON.parse(String(init?.body))
    if (String(url).startsWith('https://script.google.com')) return Response.json({ ok: sheet })
    emails.push(body)
    return mail ? Response.json({ id: 'id' }) : new Response('', { status: 500 })
  }
  return { emails, events, run: (body: string, query = '', settings: Record<string, string | undefined> = env) => handleUnsubscribe(new Request(`https://amaea.co.uk/api/unsubscribe${query}`, { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' } }), { env: settings, send, log: event => events.push(event) }) }
}

test('a link hides the address, is the same each time, and cannot be forged', () => {
  assert.equal(token, unsubscribeToken('zoe@example.test', env))
  assert.equal(readUnsubscribeToken(token, env), 'zoe@example.test')
  assert.doesNotMatch(Buffer.from(token, 'base64url').toString('latin1'), /zoe|example/i)
  const changed = (token[30] === 'A' ? 'B' : 'A')
  for (const bad of [token.slice(0, 30) + changed + token.slice(31), token.slice(0, -4), '', 'zoe@example.test', undefined, ['x']]) assert.equal(readUnsubscribeToken(bad, env), null)
  assert.equal(readUnsubscribeToken(token, { UNSUBSCRIBE_SECRET: 'another-secret-of-at-least-32-characters' }), null)
  assert.equal(unsubscribeToken('zoe@example.test', {}), null)
})

test('the button records it, tells the team, confirms to the person and shows the page', async () => {
  const { emails, events, run } = service()
  const response = await run(`t=${token}`)
  assert.equal(response.status, 303)
  assert.equal(response.headers.get('location'), '/unsubscribe?done=1')
  assert.deepEqual(emails.map(email => email.to), [['inbox@example.test'], ['zoe@example.test']])
  assert.match(String(emails[0].text), /nothing else to do/)
  assert.match(String(emails[1].text), /confirm that you’ve unsubscribed/)
  assert.deepEqual(events, [])
})

test('an email app can unsubscribe in one click', async () => {
  const { emails, run } = service()
  assert.equal((await run('List-Unsubscribe=One-Click', `?t=${token}`)).status, 200)
  assert.equal(emails.length, 2)
  assert.equal((await run('List-Unsubscribe=One-Click', '?t=bad')).status, 400)
})

test('one record is enough, and the team is told when the sheet needs changing by hand', async () => {
  const { emails, events, run } = service({ sheet: false })
  assert.equal((await run(`t=${token}`)).headers.get('location'), '/unsubscribe?done=1')
  assert.match(String(emails[0].text), /please change “Marketing consent”/)
  assert.doesNotMatch(JSON.stringify(events), /zoe/)
  assert.equal((await service({ mail: false }).run(`t=${token}`)).headers.get('location'), '/unsubscribe?done=1')
})

test('it never says it worked when nothing was recorded', async () => {
  const { emails, run } = service({ sheet: false, mail: false })
  assert.equal((await run(`t=${token}`)).headers.get('location'), `/unsubscribe?t=${token}&problem=1`)
  assert.equal(emails.length, 1)
})

test('a bad link contacts nobody', async () => {
  const { emails, run } = service()
  assert.equal((await run('t=bad')).headers.get('location'), '/unsubscribe')
  assert.equal(emails.length, 0)
})
