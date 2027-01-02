import { test } from 'node:test'
import assert from 'node:assert/strict'
import { firstName, sendWelcomeEmail, welcomeEmail } from './welcome-email.ts'

const env = { RESEND_API_KEY: 'test-key', WELCOME_EMAIL_ENABLED: 'true', UNSUBSCRIBE_SECRET: 'synthetic-secret-of-at-least-32-characters' }
const link = 'https://amaea.co.uk/unsubscribe?t=x'
const contact = { name: 'Zoë Example', email: 'zoe@example.test' }

test('only a plain first name is used in the greeting', () => {
  for (const [name, expected] of [['David Sterling', 'David'], ['  Zoë  X', 'Zoë'], ['Anne-Marie Smith', 'Anne-Marie'], ['O’Neil', 'O’Neil'], ["D'Arcy", "D'Arcy"], ['李 小龙', '李']] as const) assert.equal(firstName(name), expected)
  for (const name of ['', 'https://evil.test click', 'evil.test', 'www.evil.test now', '<b>x</b>', 'a@b.co', 'Win£100', 'x'.repeat(31), 'Dr Smith', 'mr jones', 'Dave1', 'a/b', '-', "'"]) assert.equal(firstName(name), null, name)
  const { html, text } = welcomeEmail('<img src=x> evil.test', link)
  assert.match(text, /^Hi there,/)
  assert.doesNotMatch(html, /<img|evil/)
  assert.match(welcomeEmail("D'Arcy", link).html, /Hi D&#39;Arcy,/)
})

test('both versions carry the agreed wording', () => {
  const { subject, html, text } = welcomeEmail('David Sterling', link)
  assert.equal(subject, 'Thank you for registering your interest in Amaea')
  const words = html.replace(/<title>.*?<\/title>/, '').replace(/<br>|<\/p>|<\/h1>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  assert.equal(words, text.replace(' (https://amaea.co.uk/features)', '').replace(` (${link})`, '').replace(/\s+/g, ' ').trim())
  assert.match(text, /^Hi David,\n\nThank you for registering your interest in Amaea\. It’s lovely to hear from you\.\n\nMy name is Hasna/)
  assert.match(text, /our features page \(https:\/\/amaea\.co\.uk\/features\) shows exactly what it looks like, using an example firm\./)
  assert.match(text, /Kind regards,\nHasna\n\nYou’re getting this email because you ticked the box .* Unsubscribe \(https:\/\/amaea\.co\.uk\/unsubscribe\?t=x\)$/)
  assert.ok(html.includes(`<a href="${link}"`))
  assert.equal((html.match(/<strong>[1-5]\. /g) ?? []).length, 5)
  assert.match(html, /<h1 style="[^"]*Georgia[^"]*font-size:22px[^"]*#371936/)
  assert.doesNotMatch(text + html, /—/)
})

test('it is off by default', async () => {
  const never: typeof fetch = async () => { throw new Error('must not send') }
  for (const off of [{}, { RESEND_API_KEY: 'k' }, { ...env, WELCOME_EMAIL_ENABLED: '1' }, { WELCOME_EMAIL_ENABLED: 'true' }]) assert.equal(await sendWelcomeEmail(contact, off, never), 'off')
  assert.equal(await sendWelcomeEmail(contact, { ...env, UNSUBSCRIBE_SECRET: undefined }, never), 'failed')
  assert.equal(await sendWelcomeEmail(contact, { ...env, UNSUBSCRIBE_SECRET: 'short' }, never), 'failed')
  for (const email of ['Win <a@example.test>', 'a@example.test,b.test', 'x']) assert.equal(await sendWelcomeEmail({ ...contact, email }, env, never), 'failed')
})

test('it goes once per address, from Hasna, with replies to hello@', async () => {
  const keys: string[] = []
  let body: Record<string, unknown> = {}
  const send: typeof fetch = async (_url, init) => { keys.push(new Headers(init?.headers).get('idempotency-key')!); body = JSON.parse(String(init?.body)); return Response.json({ id: 'id' }) }
  assert.equal(await sendWelcomeEmail(contact, env, send), 'sent')
  await sendWelcomeEmail({ ...contact, email: 'ZOE@example.test' }, env, send)
  assert.equal(keys[0], keys[1])
  assert.doesNotMatch(keys[0], /zoe/i)
  assert.equal(body.from, 'Hasna at Amaea <hello@amaea.co.uk>')
  assert.equal(body.reply_to, 'hello@amaea.co.uk')
  const headers = body.headers as Record<string, string>
  assert.match(headers['List-Unsubscribe'], /^<https:\/\/amaea\.co\.uk\/api\/unsubscribe\?t=[\w-]+>$/)
  assert.equal(headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click')
  await sendWelcomeEmail(contact, { ...env, WELCOME_EMAIL_FROM: 'Test <t@example.test>' }, send)
  assert.equal(body.from, 'Test <t@example.test>')
})

test('a provider problem is reported as not sent', async () => {
  for (const send of [async () => { throw new Error('timeout') }, async () => new Response('', { status: 422 }), async () => Response.json({}), async () => Response.json({ name: 'invalid_idempotent_request' }, { status: 409 })] as Array<typeof fetch>)
    assert.equal(await sendWelcomeEmail(contact, env, send), 'failed')
})
