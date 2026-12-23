import './gum-scrollbar.css';
import { find } from '../../shared/dom.ts';
import { createSpring } from '../../shared/motion.ts';
import { makePullable } from '../../shared/pull.ts';

const EDGE = 16;
const BLOB_RADIUS = 9;
const CENTER = 13;

/** Page scrollbar made of gum: it sticks to the top and stretches after the blob as the page scrolls. */
export function createGumScrollbar(): void {
  const root = find<HTMLElement>('[data-gum-scrollbar]');
  const strand = find<SVGPathElement>('path', root);
  const blob = find<HTMLElement>('[data-gum-blob]', root);
  const page = document.documentElement;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');

  const range = (): number => page.scrollHeight - innerHeight;
  const track = (): number => innerHeight - EDGE * 2 - BLOB_RADIUS * 2;

  const bend = createSpring({ value: 0, stiffness: 90, damping: 7, onChange: value => draw(value) });

  function draw(sway = 0): void {
    const top = EDGE;
    const length = (Math.min(1, Math.max(0, scrollY / Math.max(1, range()))) || 0) * track();
    const y = top + BLOB_RADIUS + length;
    const thin = Math.max(1.5, 7 / (1 + length / 160));
    const side = CENTER + Math.max(-7, Math.min(7, sway));
    const middle = (top + y) / 2;
    strand.setAttribute(
      'd',
      `M${CENTER - 9} 0 L${CENTER + 9} 0 C${CENTER + 8} ${top + 6} ${side + thin} ${top + length * 0.2} ${side + thin} ${middle}` +
        ` S${CENTER + 7} ${y - 6} ${CENTER + 7} ${y} L${CENTER - 7} ${y}` +
        ` C${CENTER - 7} ${y - 6} ${side - thin} ${y - length * 0.2} ${side - thin} ${middle} S${CENTER - 8} ${top + 6} ${CENTER - 9} 0Z`
    );
    blob.style.transform = `translateY(${y - BLOB_RADIUS}px)`;
  }

  function update(): void {
    const isActive = mouse.matches && range() > 0;
    page.classList.toggle('has-gum-scrollbar', isActive);
    root.hidden = !isActive;
    if (isActive) draw();
  }

  let previousY = scrollY;
  addEventListener(
    'scroll',
    () => {
      if (root.hidden) return;
      const step = scrollY - previousY;
      previousY = scrollY;
      draw();
      bend.kick(Math.max(-1, Math.min(1, step / 40)) * 30);
    },
    { passive: true }
  );

  makePullable({
    handle: blob,
    axis: 'y',
    onStart() {
      const start = scrollY;
      return distance => scrollTo({ top: start + (distance / track()) * range(), behavior: 'instant' });
    },
  });
  root.addEventListener('pointerdown', event => {
    if (event.target === blob) return;
    const isBelow = event.clientY > blob.getBoundingClientRect().top;
    scrollBy({ top: innerHeight * (isBelow ? 0.9 : -0.9), behavior: 'smooth' });
  });

  new ResizeObserver(update).observe(document.body);
  addEventListener('resize', update);
  mouse.addEventListener('change', update);
  update();
}
