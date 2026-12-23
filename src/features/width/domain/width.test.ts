import assert from 'node:assert/strict';
import test from 'node:test';
import { clampWidth, isValidWidth, MAX_WIDTH, MIN_WIDTH, PRESET_WIDTHS, shareToWidth, stickToPreset, widthToShare } from './width.ts';

test('accepts only whole widths inside the range', () => {
  assert.ok(isValidWidth(MIN_WIDTH) && isValidWidth(MAX_WIDTH));
  for (const px of [99, 3001, 500.5, NaN]) assert.equal(isValidWidth(px), false);
});

test('the track covers the range and returns the same width back', () => {
  assert.equal(widthToShare(MIN_WIDTH), 0);
  assert.equal(widthToShare(MAX_WIDTH), 1);
  for (const px of [...PRESET_WIDTHS, 101, 2999]) assert.equal(shareToWidth(widthToShare(px)), px);
  assert.equal(shareToWidth(-1), MIN_WIDTH);
  assert.equal(shareToWidth(2), MAX_WIDTH);
  assert.equal(clampWidth(500.4), 500);
});

test('a pulled edge sticks to a close preset only', () => {
  assert.equal(stickToPreset(770), 768);
  assert.equal(stickToPreset(700), 700);
});
