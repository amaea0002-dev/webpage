// Run with: pnpm test  (node --test, no test framework needed)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateEnquiry, looksAutomated, LIMITS } from './validate.ts'

const person = { name: 'Test Person', firm: 'Example IFA', email: 'person@example.co.uk' }

test('a complete application passes and comes back trimmed', () => {
  const result = validateEnquiry('application', {
    ...person, firm: '  Example IFA  ', email: ' person@example.co.uk ', role: 'Compliance Officer', clients: '100–249', crm: 'Other', crmOther: 'In-house',
    start: 'Just exploring for now', heard: 'An event', needs: ['RMAR reporting', 'Overdue suitability reviews'], message: 'Hello', marketing: 'yes',
  })
  assert.equal(result.ok, true)
  if (!result.ok) return
  assert.equal(result.fields.firm, 'Example IFA')
  assert.equal(result.fields.email, 'person@example.co.uk')
  assert.equal(result.fields.crmOther, 'In-house')
  assert.equal(result.fields.needs, 'Overdue suitability reviews, RMAR reporting')
  assert.equal(result.fields.marketing, 'yes')
})

test('only name, firm and email are required, in plain language', () => {
  const result = validateEnquiry('application', { role: 'Adviser' })
  assert.equal(result.ok, false)
  if (result.ok) return
  assert.deepEqual(result.errors, { name: 'Your name is required.', firm: 'Firm name is required.', email: 'Work email is required.' })
  assert.equal(validateEnquiry('application', person).ok, true)
})

test('marketing consent needs an explicit tick', () => {
  for (const marketing of [undefined, '', 'no', 'on', 'true', true, ['yes']]) {
    const result = validateEnquiry('application', { ...person, marketing })
    assert.ok(result.ok && !('marketing' in result.fields), String(marketing))
  }
})

test('help options must come from the list', () => {
  for (const needs of [['Something else'], ['RMAR reporting', 7], 'RMAR reporting, Overdue suitability reviews', [['RMAR reporting']]]) {
    const result = validateEnquiry('application', { ...person, needs })
    assert.equal(result.ok, false, JSON.stringify(needs))
  }
  const one = validateEnquiry('application', { ...person, needs: 'RMAR reporting' })
  assert.ok(one.ok && one.fields.needs === 'RMAR reporting')
  const none = validateEnquiry('application', { ...person, needs: [] })
  assert.ok(none.ok && !('needs' in none.fields))
})

test('"if other" text is kept unless a listed option was chosen', () => {
  for (const [crm, kept] of [['Other', true], ['', true], ['Curo', false]] as const) {
    const result = validateEnquiry('application', { ...person, crm, crmOther: 'My own system' })
    assert.ok(result.ok)
    assert.equal(result.ok && 'crmOther' in result.fields, kept, crm)
  }
})

test('the recommending firm is kept only beside that answer', () => {
  const heardFirm = 'Sterling Wealth'
  for (const heard of ['LinkedIn', 'An event', 'Search engine', 'Other', '', 'Recommended by another firm']) {
    const result = validateEnquiry('application', { ...person, heard, heardFirm })
    assert.ok(result.ok)
    assert.equal(result.ok && result.fields.heardFirm, heard === 'Recommended by another firm' ? heardFirm : undefined, heard)
  }
  const long = { ...person, heardFirm: 'A'.repeat(LIMITS.short + 1) }
  const refused = validateEnquiry('application', { ...long, heard: 'Recommended by another firm' })
  assert.ok(!refused.ok && /too long/.test(refused.errors.heardFirm))
  assert.ok(validateEnquiry('application', { ...long, heard: 'LinkedIn' }).ok)
  const invite = validateEnquiry('application', { ...person, heard: 'Recommended by another firm', heardFirm }, 'invite-only')
  assert.ok(invite.ok)
  if (invite.ok) assert.deepEqual(invite.fields, person)
})

test('the invite form drops the questions it does not ask', () => {
  const result = validateEnquiry('application', { ...person, start: 'nonsense', heard: 'An event', marketing: 'yes', crm: 'Curo' }, 'invite-only')
  assert.ok(result.ok)
  if (result.ok) assert.deepEqual(result.fields, { ...person, crm: 'Curo' })
})

test('a bad email is rejected, a real one is not', () => {
  for (const email of ['not-an-email', 'a@b', 'two words@example.com', 'a@b.c d']) {
    const r = validateEnquiry('newsletter', { email })
    assert.equal(r.ok, false, `${email} should be rejected`)
  }
  for (const email of ['a@b.co', "o'brien@example.co.uk", 'first.last+tag@sub.example.com']) {
    const r = validateEnquiry('newsletter', { email })
    assert.equal(r.ok, true, `${email} should be accepted`)
  }
})

test('over-long values are refused rather than truncated', () => {
  const long = validateEnquiry('contact', {
    name: 'A'.repeat(LIMITS.short + 1), email: 'a@b.co', subject: 'Press', message: 'hello',
  })
  assert.equal(long.ok, false)
  if (long.ok) return
  assert.match(long.errors.name, /too long/)

  const big = validateEnquiry('contact', {
    name: 'A', email: 'a@b.co', subject: 'Press', message: 'x'.repeat(LIMITS.message + 1),
  })
  assert.equal(big.ok, false)
})

test('a value outside the offered options is refused', () => {
  const r = validateEnquiry('application', {
    ...person, clients: 'one thousand',
  })
  assert.equal(r.ok, false)
  if (r.ok) return
  assert.match(r.errors.clients, /Choose one of/)
})

test('newlines are stripped from single-line fields but kept in the message', () => {
  const r = validateEnquiry('contact', {
    name: 'Real Name\nBcc: someone@example.com', email: 'a@b.co', subject: 'Press',
    message: 'line one\nline two',
  })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.equal(r.fields.name, 'Real Name Bcc: someone@example.com')
  assert.equal(r.fields.message, 'line one\nline two')
})

test('unknown fields are dropped, not passed through', () => {
  const r = validateEnquiry('newsletter', { email: 'a@b.co', isAdmin: 'true', extra: 'x' })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(Object.keys(r.fields), ['email'])
})

test('the honeypot catches a bot and nothing else', () => {
  assert.equal(looksAutomated({ company: 'Acme' }), true)
  assert.equal(looksAutomated({ company: '  ' }), false)
  assert.equal(looksAutomated({}), false)
  // A submission is never judged by how fast it arrived: a suspected bot is
  // answered with a plain success, so a false positive would silently drop a
  // real message.
  assert.equal(looksAutomated({ startedAt: Date.now() }), false)
})
