import assert from 'node:assert/strict';
import { test } from 'node:test';
import { metaViewSessionKey, readMetaViewSessionForContact } from '../lib/tracking/clientStorage';

test('only the first contact for the paid visit can claim its ViewContent, including retries', t => {
  const items = new Map<string, string>();
  const key = metaViewSessionKey('landing-A');
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {
    sessionStorage: { getItem: (k: string) => items.get(k), setItem: (k: string, v: string) => items.set(k, v) },
  } });
  t.after(() => {
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow);
    else Reflect.deleteProperty(globalThis, 'window');
  });
  items.set(key, 'visit');
  items.set(key + ':source', 'click-A');
  assert.equal(readMetaViewSessionForContact('landing-B', 'click-A', 'cta1'), undefined);
  assert.equal(readMetaViewSessionForContact('landing-A', 'click-B', 'cta1'), undefined);
  assert.equal(readMetaViewSessionForContact('landing-A', '', 'cta1'), undefined);
  assert.equal(readMetaViewSessionForContact('landing-A', 'click-A', 'cta1'), 'visit');
  assert.equal(readMetaViewSessionForContact('landing-A', 'click-A', 'cta1'), 'visit');
  assert.equal(readMetaViewSessionForContact('landing-A', 'click-A', 'cta2'), undefined);
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {
    get sessionStorage() { throw new Error('Storage disabled'); },
  } });
  assert.equal(readMetaViewSessionForContact('landing-A', 'click-A', 'cta1'), undefined);
});
