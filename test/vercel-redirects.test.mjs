import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const { redirects, headers } = config;
const alias = 'wamover.vercel.app';
const canonical = 'https://wamover.gurubox.ai';

test('the temporary Windows installer redirect takes precedence on all hosts', () => {
  assert.deepEqual(redirects[0], {
    source: '/download/windows',
    destination: 'https://github.com/wuzesh-art/wamover/releases/latest/download/WaMover-Setup-x64.exe',
    permanent: false,
  });
});

test('the default domain has a permanent root redirect before its path wildcard', () => {
  assert.deepEqual(redirects.slice(1), [
    { source: '/', has: [{ type: 'host', value: alias }], destination: canonical + '/', permanent: true },
    { source: '/:path*', has: [{ type: 'host', value: alias }], destination: canonical + '/:path*', permanent: true },
  ]);
});

test('canonical, preview, deployment and local hosts are outside the configured host conditions', () => {
  const hosts = redirects.slice(1).map(rule => rule.has[0].value);
  for (const host of [
    new URL(canonical).hostname,
    'wamover-git-feature-example.vercel.app',
    'wamover-abc123-example.vercel.app',
    'localhost',
  ]) {
    assert.ok(!hosts.includes(host), host);
  }
});

test('clean URLs, security headers and cache policies are preserved', () => {
  assert.equal(config.cleanUrls, true);
  assert.equal(config.trailingSlash, false);
  assert.deepEqual(headers, [
    { source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
    ] },
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/(llms.txt|robots.txt|sitemap.xml)', headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }] },
  ]);
});
