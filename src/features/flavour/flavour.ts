import { find } from '../../shared/dom.ts';
import { flavourAt, toCss, toHex, type Flavour } from './domain/flavour.ts';

/** Paints the whole interface in the flavour of the width. */
export function createFlavour() {
  const page = document.documentElement;
  const themeColor = find('meta[name="theme-color"]');

  return {
    apply(px: number, isDark: boolean): Flavour {
      const flavour = flavourAt(px);
      page.style.setProperty('--candy', toCss(flavour.candy));
      page.style.setProperty('--deep', toCss(flavour.deep));
      themeColor.setAttribute('content', toHex(isDark ? flavour.deep : flavour.candy));
      return flavour;
    },
  };
}
