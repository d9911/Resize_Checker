import assert from 'node:assert/strict';
import test from 'node:test';
import { flavourAt, toHex, type Rgb } from './flavour.ts';

const luminance = (color: Rgb): number => {
  const [r, g, b] = color.map(channel => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

test('a preset has its own colour and the ends of the range keep the nearest one', () => {
  assert.equal(toHex(flavourAt(768).candy), '#5fe3a8');
  assert.deepEqual(flavourAt(100), flavourAt(320));
  assert.deepEqual(flavourAt(3000), flavourAt(1440));
});

test('text stays readable at every width', () => {
  for (let px = 100; px <= 3000; px += 1) {
    const { candy, deep } = flavourAt(px);
    const contrast = (luminance(candy) + 0.05) / (luminance(deep) + 0.05);
    assert.ok(contrast >= 6, `${px}px: ${contrast.toFixed(2)}`);
  }
});
