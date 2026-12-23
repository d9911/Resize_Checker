/** Advance of one letter, in em, at the 50, 100 and 150 marks of the font's width axis. */
export type LetterWidths = readonly [narrow: number, normal: number, wide: number];

export interface StretchedLetter {
  width: number;
  /** Position on the font's width axis, 50–150. */
  axis: number;
  /** What the font cannot stretch itself. */
  scale: number;
}

/** How much more the pulled end stretches than the held one. */
const END_PULL = 1.1;

/** Shares the width of the word between its letters: like gum, it gives most near the pulled end. */
export function stretchLetters(letters: readonly LetterWidths[], wordWidth: number, fontSize: number, share: number): StretchedLetter[] {
  const wanted = letters.map(([, normal], index) => {
    const place = letters.length > 1 ? index / (letters.length - 1) : 0;
    return normal * (1 + END_PULL * share * place ** 2);
  });
  const total = wanted.reduce((sum, width) => sum + width, 0);

  return letters.map(([narrow, normal, wide], index) => {
    const width = ((wanted[index] ?? 0) / total) * wordWidth;
    const em = width / fontSize;
    const axis =
      em < normal
        ? 50 + (50 * Math.max(0, em - narrow)) / (normal - narrow)
        : 100 + (50 * Math.min(wide - normal, em - normal)) / (wide - normal);
    const natural = Math.min(wide, Math.max(narrow, em));
    return { width, axis, scale: em / natural };
  });
}
