import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { middleware } from '../middleware';
import { renderClassicPublicLandingHtml } from '../lib/template7/shared.cjs';

for (const method of ['GET', 'HEAD']) test(`${method}: public delivery rewrites without losing campaign or override`, () => {
  const url = 'https://landing.example/gast?landing=diana&fbclid=click&utm_source=facebook&extra=one&extra=two';
  const response = middleware(new NextRequest(url, { method }));
  const destination = new URL(response.headers.get('x-middleware-rewrite')!);
  assert.equal(destination.pathname, '/api/landing-html/diana');
  assert.equal(destination.search, new URL(url).search);
  assert.equal(response.status, 200);
});

test('root keeps fallback selection; reserved URLs and non-GET requests are not rewritten', () => {
  for (const path of ['/', '/api', '/favicon.ico', '/robots.txt', '/_next']) {
    assert.equal(middleware(new NextRequest('https://landing.example'+path)).headers.get('x-middleware-rewrite'), null);
  }
  assert.equal(middleware(new NextRequest('https://landing.example/a', {method:'POST'})).headers.get('x-middleware-rewrite'), null);
});

test('ambiguous or unsafe override fails closed without selecting another landing', () => {
  for (const query of ['landing=a&landing=b', 'landing=../a', 'landing=api', 'landing=%00', 'landing=a%2Fb']) {
    assert.equal(middleware(new NextRequest('https://landing.example/a?'+query)).status, 404);
  }
});

test('ordinary and RSC-marked reads resolve the same immutable public document', () => {
  const regular = middleware(new NextRequest('https://landing.example/diana'));
  const marked = middleware(new NextRequest('https://landing.example/diana', {headers:{rsc:'1'}}));
  assert.equal(marked.headers.get('x-middleware-rewrite'), regular.headers.get('x-middleware-rewrite'));
});

test('the Classic Template 9 form opts out of name autofill and keeps WhatsApp optional', () => {
  const html = renderClassicPublicLandingHtml({
    slug: 'fixture',
    config: {
      schemaVersion: 1, updatedAt: '2026-12-05T00:00:00Z', id: 'fixture', name: 'fixture', comment: '',
      tracking: { pixelId: '', postUrl: '', landingTag: '', ctaDestination: 'atrio', target_provider: 'ganamos_net' },
      layout: { template: 9, ctaPosition: 'bottom' },
      template7Capture: { whatsapp: true },
    },
  }, '');
  assert.match(html, /<form data-template7-form autocomplete="off">/);
  assert.match(html, /<input[^>]+data-template7-name[^>]+autocomplete="off"[^>]+enterkeyhint="go"[^>]+required/);
  const phoneField = html.match(/<input[^>]+data-template7-whatsapp[^>]+>/)?.[0];
  assert.ok(phoneField);
  assert.match(phoneField, /type="tel"[^>]+autocomplete="tel-national"/);
  assert.doesNotMatch(phoneField, /\brequired\b/);
});
