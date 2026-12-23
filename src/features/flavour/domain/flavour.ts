export type Rgb = readonly [number, number, number];

export interface Flavour {
  candy: Rgb;
  deep: Rgb;
}

const rgb = (hex: string): Rgb => {
  const value = parseInt(hex.slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
};

/** Every preset has its own flavour: a bright gum colour and a deep one of the same taste. */
const STOPS: readonly (Flavour & { width: number })[] = [
  { width: 320, candy: rgb('#ff8fb1'), deep: rgb('#4a0b27') }, // strawberry
  { width: 375, candy: rgb('#ff9d6e'), deep: rgb('#4a1606') }, // peach
  { width: 425, candy: rgb('#ffd23f'), deep: rgb('#3d2600') }, // lemon
  { width: 768, candy: rgb('#5fe3a8'), deep: rgb('#04331f') }, // mint
  { width: 1024, candy: rgb('#7cc4ff'), deep: rgb('#072a52') }, // blueberry
  { width: 1440, candy: rgb('#c6a4ff'), deep: rgb('#2b0d57') }, // grape
];

const mix = (from: Rgb, to: Rgb, part: number): Rgb => [
  Math.round(from[0] + (to[0] - from[0]) * part),
  Math.round(from[1] + (to[1] - from[1]) * part),
  Math.round(from[2] + (to[2] - from[2]) * part),
];

/** Flavour of any width: between two presets their colours are blended. */
export function flavourAt(px: number): Flavour {
  const next = STOPS.findIndex(stop => stop.width >= px);
  const right = STOPS.at(next);
  const left = next > 0 ? STOPS[next - 1] : right;
  if (!left || !right) throw new Error('No flavours');
  if (left === right || next === -1) return { candy: right.candy, deep: right.deep };
  const part = Math.log(px / left.width) / Math.log(right.width / left.width);
  return { candy: mix(left.candy, right.candy, part), deep: mix(left.deep, right.deep, part) };
}

export const toCss = (color: Rgb): string => `rgb(${color.join(' ')})`;

export const toHex = (color: Rgb): string => `#${color.map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
