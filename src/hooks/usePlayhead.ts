import { gsap } from 'gsap';
import { useLayoutEffect, useRef, type RefObject } from 'react';
import { prefersReducedMotion } from '../lib/env';

/** Where the playhead sits when nobody is touching it: a point both headline lines can cut at. */
const REST = 0.592;
/** Where the opening move starts. Close enough to REST that the page never appears to jump. */
const START = 0.44;

/**
 * A playhead from 0 (left) to 1 (right) that eases toward the pointer inside `area`.
 * On touch screens it follows scroll instead. The ticker stops once it has settled
 * or the area is off screen, so an idle page does no work.
 */
export function usePlayhead(area: RefObject<HTMLElement | null>, onUpdate: (x: number) => void) {
  const callback = useRef(onUpdate);
  callback.current = onUpdate;
  const moveTo = useRef<(x: number) => void>(() => {});

  // Layout effect: the starting position is set before the first paint.
  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      callback.current(REST);
      moveTo.current = (x) => callback.current(x);
      return;
    }

    let current = START;
    let target = REST;
    let visible = false;
    let running = false;
    let ease = 0.035; // slow first sweep, then quicker to follow the hand

    const tick = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
        gsap.ticker.remove(tick);
      }
      callback.current(current);
    };
    const start = () => {
      if (running || !visible) return;
      running = true;
      gsap.ticker.add(tick);
    };
    const go = (x: number) => {
      target = Math.min(1, Math.max(0, x));
      ease = 0.09;
      start();
    };
    moveTo.current = go;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const box = el.getBoundingClientRect();
      const gutter = parseFloat(getComputedStyle(el).paddingLeft);
      go((e.clientX - box.left - gutter) / (box.width - gutter * 2));
    };
    const onLeave = () => go(REST);
    const onScroll = () => {
      const box = el.getBoundingClientRect();
      const travelled = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      // The hero is pinned, so its own position barely moves: read the page scroll there.
      const pinned = getComputedStyle(el).position === 'sticky';
      go(pinned ? REST - window.scrollY / window.innerHeight : travelled * 1.4 - 0.2);
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else if (running) {
        running = false;
        gsap.ticker.remove(tick);
      }
    });

    let cancelled = false;
    callback.current(START);
    document.fonts.ready.then(() => !cancelled && watcher.observe(el));

    const touch = window.matchMedia('(hover: none)').matches;
    if (touch) window.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelled = true;
      watcher.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [area]);

  return moveTo;
}
