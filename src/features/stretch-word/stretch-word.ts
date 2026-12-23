import './stretch-word.css';
import { find } from '../../shared/dom.ts';
import { makePullable } from '../../shared/pull.ts';
import { stretchLetters, type LetterWidths } from './domain/stretch.ts';

const MEASURE_SIZE = 100;
const KEY_STEP = 1;
const PAGE_STEP = 50;
/** Part of the free width the word takes at the smallest screen. */
const SHORTEST = 0.2;

interface StretchWordOptions {
  min: number;
  max: number;
  /** Turns a place on the track (0–1) into a width in pixels. */
  shareToWidth: (share: number) => number;
  onPull: (px: number) => void;
  onStep: (px: number) => void;
}

/** The giant word of the first screen. Pulling its end sets the preview width. */
export function createStretchWord({ min, max, shareToWidth, onPull, onStep }: StretchWordOptions) {
  const root = find<HTMLElement>('[data-stretch]');
  const word = find<HTMLElement>('[data-stretch-word]', root);
  const knob = find<HTMLElement>('[data-stretch-knob]', root);
  const value = find<HTMLElement>('[data-stretch-value]', knob);
  const letters = Array.from(word.children) as HTMLElement[];
  let widths: LetterWidths[] = [];
  let share = 0;
  let velocity = 0;
  let current = min;
  let track = { from: 0, length: 0, fontSize: 0 };

  function measureLetters(): void {
    const probe = word.cloneNode(true) as HTMLElement;
    probe.className = 'stretch__probe';
    probe.removeAttribute('style');
    probe.querySelectorAll('span').forEach(letter => letter.removeAttribute('style'));
    probe.style.fontSize = `${MEASURE_SIZE}px`;
    root.append(probe);
    const at = (axis: number): number[] => {
      probe.style.fontStretch = `${axis}%`;
      return Array.from(probe.children, letter => letter.getBoundingClientRect().width / MEASURE_SIZE);
    };
    const [narrow, normal, wide] = [at(50), at(100), at(150)];
    widths = letters.map((_, index) => [narrow[index] ?? 0, normal[index] ?? 0, wide[index] ?? 0]);
    probe.remove();
  }

  function measureTrack(): void {
    const free = root.clientWidth - knob.offsetWidth;
    track = { from: free * SHORTEST, length: free * (1 - SHORTEST), fontSize: parseFloat(getComputedStyle(word).fontSize) };
  }

  function draw(): void {
    // The spring may overshoot, but the word never leaves the page.
    const place = Math.min(1, Math.max(0, share));
    const wordWidth = track.from + track.length * place;
    stretchLetters(widths, wordWidth, track.fontSize, place).forEach(({ width, axis, scale }, index) => {
      const letter = letters[index];
      if (!letter) return;
      letter.style.width = `${width}px`;
      letter.style.fontStretch = `${axis}%`;
      letter.style.setProperty('--scale', String(scale));
    });
    // The longer the gum, the thinner it gets; a fast pull thins it a little more.
    const thin = 1 - 0.22 * place - Math.min(0.12, Math.abs(velocity) * 0.05);
    word.style.transform = `scaleY(${thin}) skewX(${Math.max(-8, Math.min(8, velocity * -5))}deg)`;
    knob.style.transform = `translateX(${wordWidth}px) rotate(${Math.max(-14, Math.min(14, velocity * 9))}deg)`;
  }

  function refresh(): void {
    measureLetters();
    measureTrack();
    draw();
  }

  makePullable({
    handle: knob,
    onStart() {
      const start = share;
      root.classList.add('stretch--pulled');
      return distance => onPull(shareToWidth(Math.min(1, Math.max(0, start + distance / track.length))));
    },
    onEnd: () => root.classList.remove('stretch--pulled'),
  });

  knob.addEventListener('keydown', event => {
    const next = {
      ArrowRight: current + KEY_STEP,
      ArrowUp: current + KEY_STEP,
      ArrowLeft: current - KEY_STEP,
      ArrowDown: current - KEY_STEP,
      PageUp: current + PAGE_STEP,
      PageDown: current - PAGE_STEP,
      Home: min,
      End: max,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onStep(next);
  });

  new ResizeObserver(() => {
    measureTrack();
    draw();
  }).observe(root);
  refresh();
  // The first measure may use a fallback font.
  document.fonts.load(`800 ${MEASURE_SIZE}px Anybody`, 'RESIZE').then(refresh, console.error);

  return {
    /** Draws the word stretched to a place on the track. */
    stretch(nextShare: number, nextVelocity: number): void {
      share = nextShare;
      velocity = nextVelocity;
      draw();
    },
    /** Shows the chosen width on the knob. */
    show(px: number): void {
      current = px;
      value.textContent = String(px);
      knob.setAttribute('aria-valuenow', String(px));
      knob.setAttribute('aria-valuetext', `${px} px`);
    },
  };
}
