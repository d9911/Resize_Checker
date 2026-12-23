const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

export const isMotionReduced = (): boolean => reducedMotion.matches;

export function onMotionChange(listener: () => void): void {
  reducedMotion.addEventListener('change', listener);
}

interface SpringOptions {
  value: number;
  stiffness: number;
  damping: number;
  onChange: (value: number, velocity: number) => void;
}

export interface Spring {
  to: (target: number) => void;
  /** Pushes the resting spring, so it swings and comes back. */
  kick: (speed: number) => void;
}

const MAX_STEP_S = 1 / 60;
const REST = 0.0005;

/** Moves a number to its target like a rubber band. With reduced motion it jumps there. */
export function createSpring({ value, stiffness, damping, onChange }: SpringOptions): Spring {
  let target = value;
  let velocity = 0;
  let previous = 0;
  let frame = 0;

  const step = (now: number): void => {
    // Small equal steps keep the spring stable after a slow frame.
    let rest = Math.min((now - previous) / 1000, 0.1);
    previous = now;
    while (rest > 0) {
      const dt = Math.min(rest, MAX_STEP_S);
      velocity += ((target - value) * stiffness - velocity * damping) * dt;
      value += velocity * dt;
      rest -= dt;
    }
    if (Math.abs(target - value) < REST && Math.abs(velocity) < REST) {
      value = target;
      velocity = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(step);
    }
    onChange(value, velocity);
  };

  const start = (): void => {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(step);
  };

  return {
    kick(speed) {
      if (isMotionReduced()) return;
      velocity += speed;
      start();
    },
    to(next) {
      target = next;
      if (isMotionReduced()) {
        cancelAnimationFrame(frame);
        frame = 0;
        value = target;
        velocity = 0;
        onChange(value, 0);
      } else {
        start();
      }
    },
  };
}
