import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';

export interface RollHandle {
  /** Move the cut: 0 is hard left, 1 is hard right. */
  set: (x: number) => void;
}

interface Props {
  lines: [string, string][];
  as: 'h1' | 'h2';
  ref?: Ref<RollHandle>;
}

const STOPS = [62, 70, 80, 90, 100, 112.5, 125]; // Archivo's width axis, in percent
const GAP = 0.17; // em between the two words
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Find the font-stretch at which a word is `em` wide, from its measured widths. */
const stretchFor = (widths: number[], em: number) => {
  if (em <= widths[0]) return STOPS[0];
  for (let i = 1; i < widths.length; i++) {
    if (em <= widths[i]) {
      return lerp(STOPS[i - 1], STOPS[i], (em - widths[i - 1]) / (widths[i] - widths[i - 1] || 1));
    }
  }
  return STOPS[STOPS.length - 1];
};

/**
 * A headline set as a roll edit. Each line is two words sharing a fixed length:
 * as the cut between them moves, one widens by exactly what the other gives up.
 * The type is drawn with the font's real width axis, never scaled or distorted.
 */
export function RollHeadline({ lines, as: Tag, ref }: Props) {
  const root = useRef<HTMLHeadingElement>(null);
  const apply = useRef<(x: number) => void>(() => {});
  const last = useRef(0);

  useImperativeHandle(ref, () => ({
    set: (x) => {
      last.current = x;
      apply.current(x);
    },
  }));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let observer: ResizeObserver | undefined;

    const setup = () => {
      if (cancelled) return;
      const rows = [...el.querySelectorAll<HTMLElement>('.roll-line')].map((row) => [...row.children] as HTMLElement[]);

      // Measure every word once per width stop, at 100px, in a hidden copy.
      const probe = document.createElement('div');
      probe.className = 'roll-line';
      Object.assign(probe.style, { position: 'absolute', visibility: 'hidden', fontSize: '100px', display: 'block', top: '0' });
      el.append(probe);
      const measure = (text: string) =>
        STOPS.map((stop) => {
          const span = document.createElement('span');
          span.style.cssText = `display:inline-block;font-stretch:${stop}%`;
          span.textContent = text;
          probe.replaceChildren(span);
          return span.getBoundingClientRect().width / 100;
        });
      const table = lines.map((line) => line.map(measure));
      probe.remove();

      const sum = (row: number[][], i: number) => row[0][i] + row[1][i];
      const tightest = Math.max(...table.map((row) => sum(row, 0)));
      const widest = Math.min(...table.map((row) => sum(row, STOPS.length - 1)));
      let length = lerp(tightest, widest, 0.5);

      apply.current = (x) => {
        rows.forEach(([first, second], i) => {
          const [a, b] = table[i];
          const end = STOPS.length - 1;
          const min = Math.max(a[0], length - b[end]);
          const max = Math.min(a[end], length - b[0]);
          // The cut sits exactly at x, until a word runs out of width to give.
          const width = Math.min(max, Math.max(min, x * (length + GAP) - GAP / 2));
          first.style.fontStretch = `${stretchFor(a, width).toFixed(2)}%`;
          second.style.fontStretch = `${stretchFor(b, length - width).toFixed(2)}%`;
        });
      };

      observer = new ResizeObserver(() => {
        const available = el.clientWidth;
        const narrow = available < 700;
        // Phones get taller, tighter type. Short wide windows get wider type so the hero still fits.
        length = lerp(tightest, widest, narrow ? 0.22 : 0.42);
        const cap = window.innerHeight * 0.235;
        if (available / (length + GAP) > cap) length = Math.min(available / cap - GAP, lerp(tightest, widest, 0.85));
        el.style.setProperty('--roll-size', `${(available / (length + GAP)).toFixed(2)}px`);
        apply.current(last.current);
        el.dataset.ready = '';
      });
      observer.observe(el);
    };

    document.fonts.load("800 100px 'Archivo Variable'").then(setup, setup);
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [lines]);

  return (
    <Tag ref={root} aria-label={lines.flat().join(' ')} className="roll relative grid">
      {lines.map(([first, second]) => (
        <span key={first + second} aria-hidden className="roll-line" style={{ fontSize: 'var(--roll-size, 13.6vw)' }}>
          <span>{first}</span>
          <span>{second}</span>
        </span>
      ))}
    </Tag>
  );
}
