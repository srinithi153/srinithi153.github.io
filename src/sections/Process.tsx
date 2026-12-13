import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, type CSSProperties } from 'react';
import { TrimHeading } from '../components/TrimHeading';
import { process } from '../data/site';
import { prefersReducedMotion } from '../lib/env';

/** The workflow as clips on an editing timeline. Scrolling moves the playhead and fills each clip as it passes. */
export function Process() {
  const timeline = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timeline.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty('--at', '100');
      return;
    }
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 75%',
      end: 'bottom 65%',
      onUpdate: ({ progress }) => el.style.setProperty('--at', (progress * 100).toFixed(2)),
      onRefresh: ({ progress }) => el.style.setProperty('--at', (progress * 100).toFixed(2)),
    });
    return () => trigger.kill();
  }, []);

  return (
    <section id="process" data-tone="suite" className="gutter relative z-10 bg-suite py-20 text-paper sm:py-28 lg:py-36">
      <TrimHeading className="text-[clamp(2.75rem,8.4vw,8.5rem)]">How it comes together</TrimHeading>

      <div ref={timeline} className="timeline relative mt-12 sm:mt-20" style={{ '--at': 0 } as CSSProperties}>
        <ol className="grid gap-7 lg:gap-3">
          {process.map((step, i) => {
            const late = step.start > 60;
            return (
              <li key={step.name} style={{ '--from': step.start, '--to': step.end } as CSSProperties}>
                <div className="timeline-clip relative h-12 overflow-hidden bg-[#4a4c4c]">
                  <span aria-hidden className="timeline-fill absolute inset-0 origin-left bg-accent-lit" />
                  <span aria-hidden className="relative block px-3 text-2xl leading-[3rem] font-extrabold tabular-nums">
                    {i + 1}
                  </span>
                </div>
                <div className={`timeline-text relative z-10 mt-2.5 w-fit max-w-[24rem] bg-suite ${late ? 'lg:ml-auto lg:text-right' : 'timeline-text-early'}`}>
                  <h3 className="text-xl font-bold [font-stretch:108%]">{step.name}</h3>
                  <p className="text-suite-soft">{step.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <span aria-hidden className="timeline-needle pointer-events-none absolute inset-y-0 w-0.5 bg-paper max-lg:hidden motion-reduce:hidden" />
      </div>
    </section>
  );
}
