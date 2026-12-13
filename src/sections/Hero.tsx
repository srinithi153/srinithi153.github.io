import { ArrowDown, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PreviewFrame } from '../components/PreviewFrame';
import { RollHeadline, type RollHandle } from '../components/RollHeadline';
import { portfolio, type Project } from '../data/portfolio';
import { hero, mailto } from '../data/site';
import { usePlayhead } from '../hooks/usePlayhead';
import { allowsAmbientVideo } from '../lib/env';

const clips = portfolio.filter((p) => p.featured).slice(0, 5);

/**
 * Three tracks under one playhead: type, footage, type. The cut in each headline line
 * follows the playhead, and the clip beneath it opens up and plays. Only that clip loads video.
 */
export function Hero({ onOpen }: { onOpen: (p: Project) => void }) {
  const section = useRef<HTMLElement>(null);
  const headline = useRef<RollHandle>(null);
  const strip = useRef<HTMLUListElement>(null);
  const needle = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);
  const [paused, setPaused] = useState(() => !allowsAmbientVideo());
  const [inView, setInView] = useState(true);

  const moveTo = usePlayhead(section, (x) => {
    headline.current?.set(x);
    const items = [...(strip.current?.children ?? [])] as HTMLElement[];
    const weights = items.map((_, i) => 1 + 3.4 * Math.exp(-(((x - (i + 0.5) / items.length) / 0.15) ** 2)));
    const total = weights.reduce((a, b) => a + b, 0);
    let edge = 0;
    let under = items.length - 1;
    items.forEach((item, i) => {
      item.style.flexGrow = weights[i].toFixed(3);
      if (x >= edge / total && x < (edge + weights[i]) / total) under = i;
      edge += weights[i];
    });
    if (needle.current) needle.current.style.left = `${x * 100}%`;
    setActive(under);
  });

  // The next section slides over the hero. Pin by the bottom edge when the hero is taller than the screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const pin = () => {
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    const sizes = new ResizeObserver(pin);
    sizes.observe(el);
    window.addEventListener('resize', pin);
    const onScroll = () => setInView(window.scrollY < window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      sizes.disconnect();
      window.removeEventListener('resize', pin);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      ref={section}
      id="top"
      data-tone="accent"
      className="gutter sticky grid min-h-svh grid-rows-[1fr_auto] bg-accent pt-16 pb-6 text-paper"
    >
      <div className="relative flex flex-col justify-center gap-[clamp(0.75rem,2.2svh,1.5rem)] py-3">
        <div className="hero-tracks">
          <RollHeadline ref={headline} as="h1" lines={hero.headline} />
          <ul ref={strip} className="flex h-(--strip) gap-1.5">
            {clips.map((clip, i) => (
              <li key={clip.id} className="min-w-0 basis-0" style={{ flexGrow: 1 }}>
                <button
                  type="button"
                  className="block size-full"
                  aria-label={`Play ${clip.title}`}
                  onClick={() => onOpen(clip)}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && moveTo.current((i + 0.5) / clips.length)}
                >
                  <PreviewFrame project={clip} active={i === active && !paused && inView} delay={600} eager className="size-full !aspect-auto" />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <span ref={needle} aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-paper ring-2 ring-accent" />
      </div>

      <div className="grid items-end gap-x-10 gap-y-5 pt-3 lg:grid-cols-[minmax(0,30rem)_1fr]">
        <p className="max-w-[30rem] text-lg leading-snug sm:text-xl">{hero.intro}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:justify-end">
          <button
            type="button"
            className="grid size-11 place-items-center hover:bg-accent-deep max-lg:order-3 max-sm:order-2"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play background clips' : 'Pause background clips'}
          >
            {paused ? <Play className="size-5 fill-current" aria-hidden /> : <Pause className="size-5 fill-current" aria-hidden />}
          </button>
          <a href={mailto} className="py-2 font-semibold underline max-lg:order-2 max-sm:order-3 decoration-2 underline-offset-[6px] hover:no-underline">
            Let’s collaborate
          </a>
          <a href="#work" className="group flex items-center gap-3 bg-paper py-3.5 pr-4 pl-5 whitespace-nowrap max-lg:order-1 font-semibold text-ink hover:bg-white">
            Explore my work
            <ArrowDown className="size-5 transition-transform duration-300 group-hover:translate-y-1" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
