import test from 'node:test'
import assert from 'node:assert/strict'
import { COMPARISONS } from './comparisons.ts'
import { LISTED_ROUTES } from './site-mode.ts'

test('every comparison page is published and every published one exists', () => {
  const published = LISTED_ROUTES.filter(route => route.startsWith('/compare/'))
  assert.deepEqual([...published].sort(), COMPARISONS.map(({ slug }) => `/compare/${slug}`).sort())
})

test('every comparison names its sources and the day they were read', () => {
  for (const { slug, sources, checked } of COMPARISONS) {
    assert.ok(sources.length > 0, slug)
    for (const { url } of sources) assert.match(url, /^https:\/\//, slug)
    assert.match(checked, /^\d{1,2} \w+ \d{4}$/, slug)
  }
})
