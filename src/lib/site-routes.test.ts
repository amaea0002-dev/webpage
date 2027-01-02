import test from 'node:test'
import assert from 'node:assert/strict'
import config from '../../next.config.ts'
import sitemap from '../app/sitemap.ts'
import { isPublishedRoute } from './site-mode.ts'

test('the old waitlist and founders addresses go to registration, temporarily', async () => {
  const redirects = await config.redirects!()
  for (const source of ['/waitlist', '/founders']) {
    const rule = redirects.find(redirect => redirect.source === source)
    assert.equal(rule?.destination, '/register-interest', source)
    assert.equal(rule && 'permanent' in rule && rule.permanent, false, source)
  }
  assert.equal(isPublishedRoute('/waitlist'), false)
})

test('the invite and unsubscribe pages are public but absent from the sitemap', () => {
  assert.equal(isPublishedRoute('/invite-only'), true)
  assert.equal(isPublishedRoute('/unsubscribe'), true)
  const urls = sitemap().map(entry => entry.url)
  assert.ok(urls.includes('https://amaea.co.uk/register-interest'))
  for (const hidden of ['invite-only', 'unsubscribe', 'waitlist', 'founders']) assert.ok(!urls.some(url => url.includes(hidden)), hidden)
})
