interface PullOptions {
  handle: HTMLElement;
  axis?: 'x' | 'y';
  /** Called when the pull starts; the result gets the distance along the axis in pixels. */
  onStart: () => (distance: number) => void;
  onEnd?: () => void;
}

/** Lets a mouse, finger or pen pull a handle. */
export function makePullable({ handle, axis = 'x', onStart, onEnd }: PullOptions): void {
  handle.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    event.preventDefault();
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    const position = ({ clientX, clientY }: PointerEvent): number => (axis === 'x' ? clientX : clientY);
    const from = position(event);
    const move = onStart();
    const onMove = (next: PointerEvent): void => move(position(next) - from);
    handle.addEventListener('pointermove', onMove);
    handle.addEventListener(
      'lostpointercapture',
      () => {
        handle.removeEventListener('pointermove', onMove);
        onEnd?.();
      },
      { once: true }
    );
  });
}
