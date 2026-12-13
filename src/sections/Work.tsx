import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { PlaceholderTag } from '../components/PlaceholderTag';
import { PreviewFrame } from '../components/PreviewFrame';
import { TrimHeading } from '../components/TrimHeading';
import { categories, portfolio, ratioOf, type Project } from '../data/portfolio';
import { prefersReducedMotion } from '../lib/env';

type Open = (project: Project, playlist: Project[]) => void;

const ALL = 'All';
const lead = portfolio.find((p) => p.featured && ratioOf(p.aspectRatio) > 1.5);

export function Work({ onOpen }: { onOpen: Open }) {
  const [filter, setFilter] = useState(ALL);
  const list = filter === ALL ? portfolio : portfolio.filter((p) => p.category === filter);
  const showLead = filter === ALL && lead;
  const sheet = showLead ? list.filter((p) => p !== lead) : list;

  const choose = (next: string) => {
    if (next === filter) return;
    if (!document.startViewTransition || prefersReducedMotion()) setFilter(next);
    else document.startViewTransition(() => flushSync(() => setFilter(next)));
  };

  // The page below moves when the list changes length.
  useEffect(() => ScrollTrigger.refresh(), [filter]);

  return (
    <section id="work" data-tone="suite" className="gutter relative z-10 bg-suite pt-20 pb-24 text-paper sm:pt-28 lg:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <TrimHeading className="text-[clamp(2.75rem,8.4vw,8.5rem)]">Selected work</TrimHeading>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-x-6 gap-y-1 pb-1">
          {[ALL, ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => choose(name)}
              className="border-b-2 border-transparent py-2 font-medium text-suite-soft transition-colors hover:text-paper aria-pressed:border-tally aria-pressed:text-paper"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {showLead && <Lead project={lead} onOpen={() => onOpen(lead, list)} />}

      <ul className="sheet mt-10 sm:mt-14" data-filtered={filter !== ALL}>
        {sheet.map((project) => (
          <li key={project.id} data-wide={ratioOf(project.aspectRatio) >= 1} style={{ '--r': ratioOf(project.aspectRatio), viewTransitionName: `clip-${project.id}` } as CSSProperties}>
            <Clip project={project} onOpen={() => onOpen(project, list)} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function usePreview() {
  const [active, setActive] = useState(false);
  return {
    active,
    handlers: {
      onPointerEnter: (e: React.PointerEvent) => e.pointerType === 'mouse' && setActive(true),
      onPointerLeave: () => setActive(false),
      onFocus: (e: React.FocusEvent) => e.currentTarget.matches(':focus-visible') && setActive(true),
      onBlur: () => setActive(false),
    },
  };
}

function Clip({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { active, handlers } = usePreview();
  return (
    <button type="button" className="group block w-full text-left" aria-label={`Play ${project.title}, ${project.category}`} onClick={onOpen} {...handlers}>
      <PreviewFrame project={project} active={active} />
      <span className="mt-3 flex items-start gap-2.5">
        <Play className="mt-1.5 size-3.5 shrink-0 fill-current transition-colors group-hover:text-[#ff5a48]" aria-hidden />
        <span className="min-w-0">
          <span className="block text-lg leading-snug font-bold [font-stretch:108%]">{project.title}</span>
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-suite-soft">
            {project.category}
            {project.placeholder && <PlaceholderTag />}
          </span>
        </span>
      </span>
    </button>
  );
}

/** The opening piece. It starts behind heavy letterbox bars that draw back as you scroll to it. */
function Lead({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { active, handlers } = usePreview();
  const frame = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      frame.current,
      { clipPath: 'inset(24% 0% 24% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: frame.current, start: 'top 85%', end: 'center 55%', scrub: 0.4 } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <button
      type="button"
      className="group mt-10 block w-full text-left sm:mt-14"
      style={{ viewTransitionName: `clip-${project.id}` }}
      aria-label={`Play ${project.title}, ${project.category}`}
      onClick={onOpen}
      {...handlers}
    >
      <span ref={frame} className="block">
        <PreviewFrame project={project} active={active} className="max-sm:!aspect-[4/3]" />
      </span>
      <span className="mt-4 grid gap-x-10 gap-y-2 sm:grid-cols-[1fr_minmax(0,26rem)] sm:items-start">
        <span className="flex items-start gap-3">
          <Play className="mt-[0.45em] size-5 shrink-0 fill-current text-xl transition-colors group-hover:text-[#ff5a48]" aria-hidden />
          <span>
            <span className="block text-3xl leading-tight font-bold [font-stretch:112%]">{project.title}</span>
            <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-suite-soft">
              {project.category}
              {project.placeholder && <PlaceholderTag />}
            </span>
          </span>
        </span>
        <span className="block text-suite-soft sm:pt-1.5">{project.description}</span>
      </span>
    </button>
  );
}
