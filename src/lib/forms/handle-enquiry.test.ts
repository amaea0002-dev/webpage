import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handleEnquiry } from './handle-enquiry.ts'
import { MARKETING_CONSENT } from './validate.ts'
import { APPROVED_BOOKING_URL } from '../booking.ts'
import { readLimitedBody, MAX_BODY_BYTES, BodyTooLarge } from './read-body.ts'

const env = { RESEND_API_KEY: 'test-key', ENQUIRY_FROM: 'test@example.test', ENQUIRY_INBOX: 'inbox@example.test' }
const data = { kind: 'application', source: 'waitlist', name: 'Test Person', firm: 'Example & Partners', email: 'test@example.test' }
const base = { env, limited: async () => false, log: () => {}, now: () => Date.UTC(2026, 8, 25) }
function request(body: unknown = data, native = false) {
  return new Request('https://amaea.co.uk/api/enquiries', { method: 'POST', headers: { 'content-type': native ? 'application/x-www-form-urlencoded' : 'application/json', origin: 'https://amaea.co.uk' }, body: native ? new URLSearchParams(body as Record<string, string>) : JSON.stringify(body) })
}

test('registration needs only a name, firm and email, and infers nothing', async () => {
  const response = await handleEnquiry(request(), { ...base, send: async (_url, init) => {
    const payload = JSON.parse(String(init?.body))
    assert.equal(payload.reply_to, data.email)
    assert.match(payload.text, /Number of clients: Not given/)
    assert.doesNotMatch(payload.text, /advisers|user agent|x-forwarded/i)
    return Response.json({ id: 'provider-id' })
  } })
  assert.equal(response.status, 200)
  assert.match((await response.json()).reference, /^AM-[A-F0-9]{12}$/)
})

test('retrying the same enquiry reuses provider idempotency; changes get a new key', async () => {
  const keys: string[] = []
  const payloads: string[] = []
  const send: typeof fetch = async (_url, init) => {
    keys.push(new Headers(init?.headers).get('idempotency-key')!)
    payloads.push(String(init?.body))
    return Response.json({ id: 'provider-id' })
  }
  await handleEnquiry(request(), { ...base, send })
  await handleEnquiry(request(), { ...base, send, now: () => Date.UTC(2026, 8, 26) })
  await handleEnquiry(request({ ...data, message: 'Different message' }), { ...base, send })
  assert.equal(keys[0], keys[1])
  assert.equal(payloads[0], payloads[1])
  assert.notEqual(keys[1], keys[2])
})

test('native POST returns accessible HTML, preserves and escapes input on failure', async () => {
  const response = await handleEnquiry(request({ ...data, firm: '<script>alert(1)</script>', email: 'wrong', message: '</textarea><script>x</script>' }, true), { ...base, send: async () => { throw new Error('must not send') } })
  assert.equal(response.status, 400)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.match(response.headers.get('content-type')!, /text\/html/)
  const html = await response.text()
  assert.match(html, /method="post" action="\/api\/enquiries"/)
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/)
  assert.match(html, /&lt;\/textarea&gt;/)
  assert.doesNotMatch(html, /<script>/)
  assert.match(html, /name="email"[^>]*autofocus/)
})

test('native success shows a reference with no personal data in a redirect URL', async () => {
  const response = await handleEnquiry(request(data, true), { ...base, send: async () => Response.json({ id: 'id' }) })
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('location'), null)
  const html = await response.text()
  assert.match(html, /Thank you for registering your interest/)
  assert.match(html, /AM-[A-F0-9]{12}/)
  assert.doesNotMatch(html, /test@example.test/)
})

test('provider rejection, timeout and malformed success never become confirmation', async () => {
  const responses: Array<typeof fetch> = [async () => new Response('private provider detail', { status: 403 }), async () => { throw new Error('timeout') }, async () => Response.json({})]
  for (const send of responses) {
    const response = await handleEnquiry(request(), { ...base, send })
    assert.equal(response.status, 502)
    const body = await response.text()
    assert.doesNotMatch(body, /private provider detail|"ok":true/)
  }
})

test('inactive forms, honeypots, rate limits and cross-site requests never send mail', async () => {
  const send: typeof fetch = async () => { throw new Error('unexpected provider call') }
  const unavailable = await handleEnquiry(request({ kind: 'newsletter', email: data.email }), { ...base, send })
  assert.equal(unavailable.status, 400)
  const trapped = await handleEnquiry(request({ ...data, company: 'spam' }), { ...base, send })
  assert.equal(trapped.status, 200)
  const limited = await handleEnquiry(request(), { ...base, send, limited: async () => true })
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '600')
  const crossSite = request()
  crossSite.headers.set('origin', 'https://another.example')
  assert.equal((await handleEnquiry(crossSite, { ...base, send })).status, 403)
})

test('missing mail configuration fails visibly and logs no contact details', async () => {
  const events: unknown[] = []
  const response = await handleEnquiry(request(), { ...base, env: {}, log: event => events.push(event) })
  assert.equal(response.status, 503)
  assert.doesNotMatch(JSON.stringify(events), /test@example|Example & Partners/)
})

test('actual byte limit rejects a chunked oversized body even with a false header', async () => {
  for (const headers of [{}, { 'content-length': '1' }]) {
    const body = new ReadableStream<Uint8Array>({ start(controller) { controller.enqueue(new Uint8Array(MAX_BODY_BYTES)); controller.enqueue(new Uint8Array(1)); controller.close() } })
    const req = new Request('https://example.test', { method: 'POST', headers, body, duplex: 'half' } as RequestInit)
    await assert.rejects(readLimitedBody(req), BodyTooLarge)
  }
  const response = await handleEnquiry(new Request('https://amaea.co.uk/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://amaea.co.uk' }, body: 'x'.repeat(MAX_BODY_BYTES + 1) }), base)
  assert.equal(response.status, 413)
})

test('missing JSON Origin is rejected before rate limiting or sending mail', async () => {
  const req = request()
  req.headers.delete('origin')
  const response = await handleEnquiry(req, { ...base, limited: async () => { throw new Error('must not consume a bucket') }, send: async () => { throw new Error('must not send') } })
  assert.equal(response.status, 403)
})

test('rotating untrusted IP headers does not reset the actual fallback limiter', async () => {
  let sent = 0
  const send: typeof fetch = async () => { sent++; return Response.json({ id: 'synthetic-id' }) }
  for (let i = 0; i < 7; i++) {
    const req = request({ ...data, firm: 'Synthetic abuse regression ' + i })
    req.headers.set('x-forwarded-for', '198.51.100.' + (i + 1))
    const res = await handleEnquiry(req, { env, send, log: () => {}, now: () => Date.UTC(2026, 9, 6) })
    assert.equal(res.status, i < 5 ? 200 : 429)
  }
  assert.equal(sent, 5)
})

const respond = (id = 'id'): typeof fetch => async () => Response.json({ id })
const hosts = (calls: string[]) => calls.map(url => new URL(url).host)
/** Answers each service in turn and records what it was asked. */
function services(overrides: Record<string, () => Response | Promise<Response>> = {}) {
  const calls: { host: string; body: Record<string, unknown> }[] = []
  const send: typeof fetch = async (url, init) => {
    const { host } = new URL(String(url))
    calls.push({ host, body: init?.body ? JSON.parse(String(init.body)) : {} })
    if (overrides[host]) return overrides[host]()
    if (host === 'challenges.cloudflare.com') return Response.json({ success: true, hostname: 'amaea.co.uk', action: 'register-interest' })
    return host === 'script.google.com' ? Response.json({ ok: true }) : Response.json({ id: 'id' })
  }
  return { calls, send, emails: () => calls.filter(call => call.host === 'api.resend.com').map(call => call.body) }
}
const turnstile = { NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site', TURNSTILE_SECRET_KEY: 'synthetic' }
const everything = { ...env, ...turnstile, WELCOME_EMAIL_ENABLED: 'true', ENQUIRY_TRACKER_URL: 'https://script.google.com/macros/s/x/exec', ENQUIRY_TRACKER_SECRET: 'synthetic', UNSUBSCRIBE_SECRET: 'synthetic-secret-of-at-least-32-characters' }
const signed = { ...data, 'cf-turnstile-response': 'token' }
const agreed = { ...signed, marketing: 'yes' }

test('the source is validated, shown in the subject and separates references', async () => {
  const { send, emails } = services()
  const first = await (await handleEnquiry(request(), { ...base, send })).json()
  const second = await (await handleEnquiry(request({ ...data, source: 'invite-only' }), { ...base, send })).json()
  assert.equal(emails()[0].subject, 'Waitlist interest: Example & Partners')
  assert.equal(emails()[1].subject, 'Invite-only interest: Example & Partners')
  assert.notEqual(first.reference, second.reference)
  for (const source of [undefined, 'founders', ['waitlist']]) assert.equal((await handleEnquiry(request({ ...data, source }), { ...base, send })).status, 400)
  assert.equal(emails().length, 2)
})

test('the team email holds every answer and the consent wording with its time', async () => {
  const { send, emails } = services()
  await handleEnquiry(request({ ...data, role: 'Adviser', clients: '250–499', crm: 'Other', crmOther: 'In-house', start: 'As soon as possible', heard: 'LinkedIn', needs: ['RMAR reporting', 'Missing client documents'], message: 'One\nTwo', marketing: 'yes' }), { ...base, send })
  const text = String(emails()[0].text)
  for (const line of ['Your name: Test Person', 'Your role: Adviser', 'Firm name: Example & Partners', 'Work email: test@example.test', 'Number of clients: 250–499', 'Your CRM: Other', 'If other, which CRM do you use: In-house', 'When are you looking to start: As soon as possible', 'Where did you hear about us: LinkedIn', 'What would help you most: Missing client documents, RMAR reporting', 'Anything else: One\nTwo', 'Marketing emails: Yes, agreed at 2026-09-25T00:00:00.000Z', `Wording shown: “${MARKETING_CONSENT}”`]) assert.ok(text.includes(line), line)
  await handleEnquiry(request(), { ...base, send })
  assert.match(String(emails()[1].text), /Marketing emails: No\n/)
  await handleEnquiry(request({ ...data, source: 'invite-only', marketing: 'yes' }), { ...base, send })
  assert.match(String(emails()[2].text), /Marketing emails: Not asked/)
})

test('a consent retry that Resend already sent still succeeds; other conflicts do not', async () => {
  const conflict = (name: string): typeof fetch => async () => Response.json({ name }, { status: 409 })
  assert.equal((await handleEnquiry(request({ ...data, marketing: 'yes' }), { ...base, send: conflict('invalid_idempotent_request') })).status, 200)
  assert.equal((await handleEnquiry(request({ ...data, marketing: 'yes' }), { ...base, send: conflict('concurrent_idempotent_requests') })).status, 502)
})

test('with Turnstile on, nothing is sent until it passes', async () => {
  for (const [body, override] of [[data, undefined], [signed, () => Response.json({ success: false, 'error-codes': ['timeout-or-duplicate'] })], [signed, () => { throw new Error('down') }], [signed, () => Response.json({ success: true, hostname: 'evil.test', action: 'register-interest' })]] as const) {
    const service = services(override ? { 'challenges.cloudflare.com': override } : {})
    const response = await handleEnquiry(request(body), { ...base, env: everything, send: service.send })
    assert.equal(response.status, 403)
    assert.match((await response.json()).error, /hello@amaea\.co\.uk/)
    assert.equal(service.emails().length, 0)
  }
})

test('without JavaScript the Turnstile refusal keeps every answer on the page', async () => {
  const service = services()
  const form = new URLSearchParams({ ...data, message: 'My long answer', marketing: 'yes', crm: 'Curo' })
  form.append('needs', 'RMAR reporting'); form.append('needs', 'Overdue suitability reviews')
  const post = new Request('https://amaea.co.uk/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', origin: 'https://amaea.co.uk' }, body: form })
  const response = await handleEnquiry(post, { ...base, env: everything, send: service.send })
  const html = await response.text()
  assert.equal(response.status, 403)
  assert.equal(service.calls.length, 0)
  for (const kept of [/value="Test Person"/, /My long answer/, /value="RMAR reporting" checked/, /value="Overdue suitability reviews" checked/, /value="Missing client documents">/, /name="marketing" value="yes" checked/, /<option selected>Curo/, /<noscript>.*needs JavaScript.*hello@amaea/, /data-action="register-interest"/, /name="source" value="waitlist"/]) assert.match(html, kept)
})

test('a native post records every ticked box', async () => {
  const { send, emails } = services()
  const form = new URLSearchParams(data)
  form.append('needs', 'RMAR reporting'); form.append('needs', 'Overdue suitability reviews')
  await handleEnquiry(new Request('https://amaea.co.uk/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', origin: 'https://amaea.co.uk' }, body: form }), { ...base, send })
  assert.match(String(emails()[0].text), /help you most: Overdue suitability reviews, RMAR reporting/)
})

test('the welcome email follows only a verified waitlist registration that ticked the box, after the team email', async () => {
  const on = services()
  const body = await (await handleEnquiry(request(agreed), { ...base, env: everything, send: on.send })).json()
  assert.equal(body.welcome, true)
  assert.deepEqual(hosts(on.calls.map(call => `https://${call.host}`)), ['challenges.cloudflare.com', 'api.resend.com', 'script.google.com', 'api.resend.com'])
  assert.deepEqual(on.emails()[0].to, ['inbox@example.test'])
  assert.deepEqual(on.emails()[1].to, ['test@example.test'])
  for (const [fields, settings] of [[signed, everything], [agreed, { ...everything, WELCOME_EMAIL_ENABLED: undefined }], [{ ...data, marketing: 'yes' }, { ...everything, NEXT_PUBLIC_TURNSTILE_SITE_KEY: undefined }], [{ ...agreed, source: 'invite-only' }, everything]] as const) {
    const off = services()
    const reply = await (await handleEnquiry(request(fields), { ...base, env: settings, send: off.send })).json()
    assert.equal(reply.ok, true)
    assert.equal(reply.welcome, false)
    assert.equal(off.emails().length, 1)
  }
})

test('the invite form is accepted without Turnstile', async () => {
  const service = services()
  assert.equal((await handleEnquiry(request({ ...data, source: 'invite-only' }), { ...base, env: everything, send: service.send })).status, 200)
  assert.ok(!service.calls.some(call => call.host === 'challenges.cloudflare.com'))
})

test('the honeypot stops both forms before anything is contacted', async () => {
  for (const source of ['waitlist', 'invite-only']) {
    const service = services()
    assert.equal((await handleEnquiry(request({ ...data, source, company: 'spam' }), { ...base, env: everything, send: service.send })).status, 200)
    assert.equal(service.calls.length, 0)
  }
})

test('tracker and welcome failures never fail the visitor and log no personal data', async () => {
  const events: unknown[] = []
  let emails = 0
  const service = services({ 'script.google.com': () => { throw new Error('test@example.test') }, 'api.resend.com': () => ++emails === 1 ? Response.json({ id: 'id' }) : new Response('test@example.test', { status: 500 }) })
  const response = await handleEnquiry(request(agreed), { ...base, env: everything, send: service.send, log: event => events.push(event) })
  assert.equal(response.status, 200)
  assert.equal((await response.json()).welcome, false)
  assert.deepEqual(events.map(event => (event as { event: string }).event), ['enquiry.accepted', 'enquiry.tracker_failed', 'enquiry.welcome_failed'])
  assert.doesNotMatch(JSON.stringify(events), /example|Test Person|Partners/)
})

test('the tracker row is complete, and can run after the visitor has their answer', async () => {
  const service = services()
  const later: Array<() => Promise<void>> = []
  const response = await handleEnquiry(request({ ...signed, crm: 'Other', crmOther: 'In-house', marketing: 'yes' }), { ...base, env: everything, send: service.send, defer: task => later.push(task) })
  const { reference } = await response.json()
  assert.ok(!service.calls.some(call => call.host === 'script.google.com'))
  await later[0]()
  assert.deepEqual(service.calls.at(-1)?.body.row, { date: '2026-09-25T00:00:00.000Z', source: 'Waitlist', name: 'Test Person', role: '', firm: 'Example & Partners', email: 'test@example.test', clients: '', crm: 'Other: In-house', start: '', heard: '', needs: '', message: '', consent: 'Yes', reference, status: 'New' })
})

test('the recommending firm reaches the email and the existing sheet column', async () => {
  const heard = 'Recommended by another firm'
  for (const [answers, cell, line] of [
    [{ heard, heardFirm: 'Sterling Wealth' }, 'Recommended by another firm: Sterling Wealth', 'Which firm recommended us: Sterling Wealth'],
    [{ heard }, heard, 'Which firm recommended us: Not given'],
    [{ heard: 'LinkedIn', heardFirm: 'Sterling Wealth' }, 'LinkedIn', 'Which firm recommended us: Not given'],
    [{ heard: 'Other', heardOther: 'A podcast' }, 'Other: A podcast', 'If other, where did you hear about us: A podcast'],
  ] as const) {
    const service = services()
    await handleEnquiry(request({ ...signed, ...answers }), { ...base, env: everything, send: service.send })
    const { row } = service.calls.find(call => call.host === 'script.google.com')!.body as { row: Record<string, string> }
    assert.equal(row.heard, cell)
    assert.equal(Object.keys(row).length, 15)
    assert.ok(String(service.emails()[0].text).split('\n').includes(line), line)
  }
})

test('without JavaScript a refusal keeps the recommending firm on the page', async () => {
  const service = services()
  const form = new URLSearchParams({ ...data, heard: 'Recommended by another firm', heardFirm: 'Sterling Wealth' })
  const response = await handleEnquiry(new Request('https://amaea.co.uk/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', origin: 'https://amaea.co.uk' }, body: form }), { ...base, env: everything, send: service.send })
  assert.equal(response.status, 403)
  assert.match(await response.text(), /name="heardFirm"[^>]*value="Sterling Wealth"/)
})

test('a failed native invite still offers the calendar; a failed registration does not', async () => {
  const send: typeof fetch = async () => new Response('', { status: 500 })
  const invite = await (await handleEnquiry(request({ ...data, source: 'invite-only' }, true), { ...base, send })).text()
  assert.ok(invite.includes(`href="${APPROVED_BOOKING_URL}"`))
  assert.doesNotMatch(await (await handleEnquiry(request(data, true), { ...base, send })).text(), /calendly/)
  const success = await (await handleEnquiry(request({ ...data, source: 'invite-only' }, true), { ...base, send: respond() })).text()
  assert.match(success, /Pick a time that suits you/)
  assert.doesNotMatch(success, /calendly\.com[^"]*(name|email)=/)
})
