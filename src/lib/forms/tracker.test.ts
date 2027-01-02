import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'
import { recordInTracker, trackerUrl, unsubscribeInTracker, type TrackerRow } from './tracker.ts'

const URL_OK = 'https://script.google.com/macros/s/synthetic/exec'
const env = { ENQUIRY_TRACKER_URL: URL_OK, ENQUIRY_TRACKER_SECRET: 'synthetic-secret' }
const row: TrackerRow = { date: '2026-12-29T12:00:00.000Z', source: 'Waitlist', name: 'Test Person', role: '', firm: 'Example', email: 'a@example.test', clients: '', crm: '', start: '', heard: '', needs: '', message: '', consent: 'No', reference: 'AM-0123456789AB', status: 'New' }
const never: typeof fetch = async () => { throw new Error('must not call') }

test('only a Google Apps Script web app can be the tracker', () => {
  assert.equal(trackerUrl(URL_OK), URL_OK)
  for (const bad of ['http://script.google.com/macros/s/x/exec', 'https://script.google.com.evil.test/macros/s/x/exec', 'https://evil.test/macros/s/x/exec', 'https://user:pass@script.google.com/macros/s/x/exec', 'https://script.google.com:444/macros/s/x/exec', 'https://script.google.com/other', 'nonsense', '', undefined]) assert.equal(trackerUrl(bad), null, String(bad))
})

test('it is off when not configured and calls nobody when half configured', async () => {
  assert.equal(await recordInTracker(row, {}, never), 'off')
  assert.equal(await recordInTracker(row, { ENQUIRY_TRACKER_URL: URL_OK }, never), 'misconfigured')
  assert.equal(await recordInTracker(row, { ...env, ENQUIRY_TRACKER_URL: 'https://evil.test/x' }, never), 'misconfigured')
})

test('the secret and row go only to Google, and the follow-up request carries neither', async () => {
  const calls: { url: string; init?: RequestInit }[] = []
  const send: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), init })
    return calls.length === 1 ? new Response(null, { status: 302, headers: { location: 'https://script.googleusercontent.com/macros/echo?x=1' } }) : Response.json({ ok: true })
  }
  assert.equal(await recordInTracker(row, env, send), 'recorded')
  assert.equal(calls[0].url, URL_OK)
  assert.equal(calls[0].init?.redirect, 'manual')
  assert.deepEqual(JSON.parse(String(calls[0].init?.body)), { secret: 'synthetic-secret', row })
  assert.equal(new URL(calls[1].url).host, 'script.googleusercontent.com')
  assert.equal(calls[1].init?.body, undefined)
})

test('every kind of failure is reported, never thrown', async () => {
  const replies: Array<typeof fetch> = [
    async () => { throw new Error('timeout') }, async () => new Response('', { status: 500 }), async () => new Response('<html>sign in</html>'),
    async () => Response.json({ ok: false, error: 'refused' }), async () => new Response(null, { status: 302, headers: { location: 'https://accounts.google.com/signin' } }), async () => new Response(null, { status: 302 }),
  ]
  for (const send of replies) assert.equal(await recordInTracker(row, env, send), 'failed')
})

// The script lives in the setup guide; run that exact text against a stand-in sheet.
async function script() {
  const guide = await readFile(new URL('../../../docs/ENQUIRY-TRACKER.md', import.meta.url), 'utf8')
  const code = guide.match(/```javascript\n([\s\S]*?)```/)![1]
  const rows: string[][] = []
  const sheet = {
    getLastRow: () => rows.length, setFrozenRows() {}, appendRow: (cells: string[]) => { rows.push([...cells]) },
    getRange: (top: number, column: number, count: number) => ({
      getValues: () => rows.slice(top - 1, top - 1 + count).map(cells => [cells[column - 1]]),
      setValue: (value: string) => { rows[top - 1][column - 1] = value },
    }),
  }
  const context = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'synthetic-secret' }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheets: () => [sheet] }), flush() {} },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (text: string) => ({ setMimeType: () => text }) },
  })
  vm.runInContext(code, context)
  const post = (body: unknown) => JSON.parse((context as { doPost: (event: unknown) => string }).doPost({ postData: { contents: typeof body === 'string' ? body : JSON.stringify(body) } }))
  return { rows, post }
}

test('the sheet script writes one row per reference under the agreed headings', async () => {
  const { rows, post } = await script()
  assert.deepEqual(post({ secret: 'synthetic-secret', row }), { ok: true })
  assert.deepEqual(post({ secret: 'synthetic-secret', row }), { ok: true, repeated: true })
  assert.deepEqual(rows[0], ['Date', 'Source', 'Name', 'Role', 'Firm', 'Email', 'Clients', 'CRM', 'Start', 'Heard from', 'Needs', 'Message', 'Marketing consent', 'Reference', 'Status'])
  assert.equal(rows.length, 2)
  assert.equal(rows[1].length, rows[0].length)
  assert.deepEqual([rows[1][2], rows[1][12], rows[1][13], rows[1][14]], ['Test Person', 'No', 'AM-0123456789AB', 'New'])
})

test('the sheet script refuses a wrong secret or unreadable body and writes nothing', async () => {
  const { rows, post } = await script()
  for (const body of [{ row }, { secret: 'wrong', row }, 'null', 'not json', { secret: 'synthetic-secret', row: { ...row, reference: '=1' } }]) assert.equal(post(body).ok, false)
  assert.equal(rows.length, 0)
})

test('the sheet script stores formula-like answers as plain text', async () => {
  const { rows, post } = await script()
  post({ secret: 'synthetic-secret', row: { ...row, name: '=HYPERLINK("https://evil.test")', role: '+1', firm: '-1', email: '@x', message: ' \t=1+1', clients: '100–249' } })
  assert.deepEqual(rows[1].slice(2, 7), ['\'=HYPERLINK("https://evil.test")', "'+1", "'-1", "'@x", '100–249'])
  assert.equal(rows[1][11], "' \t=1+1")
})

test('unsubscribing marks every row for that address and no other', async () => {
  const { rows, post } = await script()
  const people = [['a@example.test', 'AM-000000000001'], ['A@Example.test', 'AM-000000000002'], ['b@example.test', 'AM-000000000003']]
  for (const [email, reference] of people) post({ secret: 'synthetic-secret', row: { ...row, consent: 'Yes', email, reference } })
  assert.equal(post({ secret: 'wrong', unsubscribe: 'a@example.test' }).ok, false)
  let sent: unknown
  await unsubscribeInTracker('a@example.test', env, async (_url, init) => { sent = JSON.parse(String(init?.body)); return Response.json({ ok: true }) })
  assert.deepEqual(post(sent), { ok: true, found: 2 })
  assert.deepEqual(rows.slice(1).map(cells => cells[12]), ['Unsubscribed', 'Unsubscribed', 'Yes'])
  assert.equal(post({ secret: 'synthetic-secret', unsubscribe: 'nobody@example.test' }).ok, false)
})
