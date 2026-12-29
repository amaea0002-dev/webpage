import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../../next.config.ts';
import { contentSecurityPolicy } from './content-policy.ts';

const parse = (policy: string) => new Map(policy.split(';').map(value => { const [name, ...tokens] = value.trim().split(/\s+/); return [name, tokens]; }));
const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

test('every initial document receives the one site policy', async () => {
 assert.equal(typeof config.headers, 'function');
 // Every effective policy must permit the same widgets; a page-only exception
 // leaves the homepage document blocking the script after client-side navigation.
 const policies = (await config.headers!()).flatMap(rule => rule.headers.filter(header => header.key.toLowerCase() === 'content-security-policy').map(header => ({ source: rule.source, value: header.value })));
 assert.deepEqual(policies, [{ source: '/:path*', value: contentSecurityPolicy() }]);
});

test('without a Turnstile key only the calendar is allowed', () => {
 const directives = parse(contentSecurityPolicy({ NODE_ENV: 'production' }));
 assert.deepEqual(directives.get('script-src'), ["'self'", CALENDLY_SCRIPT, "'unsafe-inline'"]);
 assert.deepEqual(directives.get('frame-src'), ['https://calendly.com']);
 assert.doesNotMatch(contentSecurityPolicy({}), /cloudflare/);
});

test('a Turnstile key adds exactly its script folder and frame', () => {
 const directives = parse(contentSecurityPolicy({ NODE_ENV: 'production', NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site-key' }));
 assert.deepEqual(directives.get('script-src'), ["'self'", CALENDLY_SCRIPT, 'https://challenges.cloudflare.com/turnstile/v0/', "'unsafe-inline'"]);
 assert.deepEqual(directives.get('frame-src'), ['https://calendly.com', 'https://challenges.cloudflare.com']);
});

test('the existing security restrictions hold with and without Turnstile', () => {
 for (const key of [undefined, 'site-key']) {
  const directives = parse(contentSecurityPolicy({ NODE_ENV: 'production', NEXT_PUBLIC_TURNSTILE_SITE_KEY: key }));
  assert.deepEqual(directives.get('default-src'), ["'self'"]);
  assert.deepEqual(directives.get('connect-src'), ["'self'"]);
  assert.deepEqual(directives.get('form-action'), ["'self'"]);
  assert.deepEqual(directives.get('frame-ancestors'), ["'none'"]);
  assert.deepEqual(directives.get('object-src'), ["'none'"]);
  assert.deepEqual(directives.get('base-uri'), ["'self'"]);
  assert.equal(directives.get('script-src')?.includes('*'), false);
  assert.equal(directives.get('script-src')?.includes("'unsafe-eval'"), false);
 }
 assert.ok(parse(contentSecurityPolicy({ NODE_ENV: 'development' })).get('script-src')?.includes("'unsafe-eval'"));
});
