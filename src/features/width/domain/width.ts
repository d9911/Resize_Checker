export const MIN_WIDTH = 100;
export const MAX_WIDTH = 3000;
export const DEFAULT_WIDTH = 768;
export const PRESET_WIDTHS = [320, 375, 425, 768, 1024, 1440] as const;

/** How close to a preset, as a part of the whole track, a pulled edge sticks to it. */
const STICK_DISTANCE = 0.008;

export const isValidWidth = (px: number): boolean => Number.isInteger(px) && px >= MIN_WIDTH && px <= MAX_WIDTH;

export const clampWidth = (px: number): number => Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(px)));

/** Place of a width on the track, 0–1. The scale is logarithmic: phones need as much room as desktops. */
export const widthToShare = (px: number): number => Math.log(px / MIN_WIDTH) / Math.log(MAX_WIDTH / MIN_WIDTH);

export const shareToWidth = (share: number): number => clampWidth(MIN_WIDTH * (MAX_WIDTH / MIN_WIDTH) ** share);

/** Returns the preset next to the width, or the width itself. */
export function stickToPreset(px: number): number {
  const share = widthToShare(px);
  return PRESET_WIDTHS.find(preset => Math.abs(widthToShare(preset) - share) < STICK_DISTANCE) ?? px;
}
