import assert from 'node:assert/strict';
import test from 'node:test';
import { stretchLetters, type LetterWidths } from './stretch.ts';

const letters: LetterWidths[] = [
  [0.4, 0.7, 1.1],
  [0.3, 0.6, 1],
  [0.3, 0.6, 1],
];

test('letters always fill the whole word', () => {
  for (const width of [60, 200, 900]) {
    const result = stretchLetters(letters, width, 100, 0.5);
    assert.ok(Math.abs(result.reduce((sum, letter) => sum + letter.width, 0) - width) < 1e-9);
    for (const { axis } of result) assert.ok(axis >= 50 && axis <= 150);
  }
});

test('the font stretches first, scaling only covers the rest', () => {
  assert.ok(stretchLetters(letters, 190, 100, 0).every(({ scale }) => Math.abs(scale - 1) < 1e-9));
  assert.ok(stretchLetters(letters, 900, 100, 0).every(({ axis, scale }) => axis === 150 && scale > 1));
  assert.ok(stretchLetters(letters, 60, 100, 0).every(({ axis, scale }) => axis === 50 && scale < 1));
});

test('the pulled end gives more than the held one', () => {
  const [, middle, last] = stretchLetters(letters, 300, 100, 1);
  assert.ok(middle && last && last.width > middle.width);
});
