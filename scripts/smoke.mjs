import assert from 'node:assert/strict'
const base = new URL(process.argv[2] ?? 'https://amaea.co.uk')
if (!['https:', 'http:'].includes(base.protocol)) throw new Error('Use an HTTP(S) website URL')
const local = ['localhost', '127.0.0.1'].includes(base.hostname)
if (process.argv.includes('--wait')) {
  let ready = false
  for (let attempt = 0; attempt < 30; attempt++) {
    try { if ((await fetch(base, { signal: AbortSignal.timeout(2_000) })).ok) { ready = true; break } } catch {}
    await new Promise(resolve => setTimeout(resolve, 1_000))
  }
  assert.ok(ready, 'Website did not start within 30 seconds')
}
const results = []
for (const path of ['/', '/about', '/features', '/ask-amaea', '/pricing', '/contact', '/register-interest', '/invite-only', '/unsubscribe', '/privacy', '/cookies', '/terms', '/security', '/sub-processors', '/open-book-compliance', '/compare/amaea-vs-advisoryai', '/compare/amaea-vs-aveni', '/compare/amaea-vs-model-office', '/compare/amaea-vs-intelliflo-iq', '/compare/amaea-vs-fintel', '/integrations/intelliflo-office', '/integrations/sharepoint']) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(15_000) })
  assert.equal(response.status, 200, `${path} must be available`)
  assert.ok(response.headers.get('content-security-policy'), `${path} must have a CSP`)
  const html = await response.text()
  assert.match(html, /rel="canonical"/, `${path} canonical missing`)
  assert.match(html, /property="og:image"/, `${path} social image missing`)
  if (path === '/register-interest' || path === '/invite-only') {
    assert.match(html, /method="post"/, 'Registration must use POST without JavaScript')
    assert.match(html, /action="\/api\/enquiries"/, 'Native registration endpoint missing')
  }
  assert.equal(/<meta name="robots" content="[^"]*noindex/.test(html), ['/invite-only', '/unsubscribe'].includes(path), `${path} search visibility`)
  results.push({ path, status: response.status })
}
for (const path of ['/waitlist', '/founders']) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' })
  assert.equal(response.status, 307, `${path} must redirect temporarily`)
  assert.equal(new URL(response.headers.get('location'), base).pathname, '/register-interest', `${path} destination`)
}
const { RETIRED_PAGES } = await import('../src/lib/retired-pages.ts')
for (const [page, destination] of Object.entries(RETIRED_PAGES)) {
  for (const path of [`/${page}`, `/${page}.html`]) {
    const response = await fetch(new URL(path, base), { redirect: 'manual' })
    assert.equal(response.status, 307, `${path} must redirect temporarily`)
    const target = new URL(response.headers.get('location'), base)
    assert.equal(target.pathname + target.hash, destination, `${path} destination`)
    const landed = await fetch(target)
    assert.equal(landed.status, 200, `${path} must reach a published page`)
    if (target.hash) assert.ok((await landed.text()).includes(`id="${target.hash.slice(1)}"`), `${path} section missing`)
  }
}
const sitemap = await (await fetch(new URL('/sitemap.xml', base))).text()
assert.match(sitemap, /\/register-interest</)
assert.doesNotMatch(sitemap, /invite-only|unsubscribe|waitlist/, 'Unlisted pages must stay out of the sitemap')
const image = await fetch(new URL('/opengraph-image', base))
assert.equal(image.status, 200)
assert.match(image.headers.get('content-type') ?? '', /image\/png/)
const health = await fetch(new URL('/api/health', base))
assert.equal(health.status, local ? 503 : 200, 'Registration configuration readiness')
const unpublished = await fetch(new URL('/preview-original', base))
assert.equal(unpublished.status, 404, 'Unreleased pages must remain unpublished')
assert.doesNotMatch(await unpublished.text(), /rel="canonical"/, 'Not-found pages must not name a main address')
console.log(JSON.stringify({ base: base.origin, results, socialImage: 'ok', registrationConfigured: health.ok, unpublishedRoutes: 'ok' }, null, 2))
