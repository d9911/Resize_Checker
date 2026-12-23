import assert from 'node:assert/strict';
import test from 'node:test';
import { parseSource } from './source.ts';

test('tells a web address from HTML', () => {
  assert.deepEqual(parseSource(' https://example.com/a '), { kind: 'url', content: 'https://example.com/a' });
  assert.deepEqual(parseSource('<h1>Hi: there</h1>'), { kind: 'html', content: '<h1>Hi: there</h1>' });
});

test('refuses empty text and other protocols', () => {
  assert.equal(parseSource('  ').kind, 'empty');
  for (const url of ['javascript:alert(1)', 'file:///etc/hosts', 'data:text/html,hi'])
    assert.equal(parseSource(url).kind, 'unsupported-url');
});
