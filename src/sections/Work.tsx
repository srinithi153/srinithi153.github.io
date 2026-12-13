import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { PlaceholderTag } from '../components/PlaceholderTag';
import { PreviewFrame } from '../components/PreviewFrame';
import { TrimHeading } from '../components/TrimHeading';
import { categories, CINEMATIC, instagramReels, portfolio, ratioOf, type Project } from '../data/portfolio';
import { prefersReducedMotion } from '../lib/env';

type Open = (project: Project, playlist: Project[]) => void;

const ALL = 'All';

export function Work({ onOpen }: { onOpen: Open }) {
  const [filter, setFilter] = useState(ALL);
  const list = filter === ALL ? portfolio : portfolio.filter((p) => p.category === filter);
  const reels = list.filter((p) => p.category !== CINEMATIC);
  const cinematic = list.filter((p) => p.category === CINEMATIC);
  const sum = reels.reduce((total, p) => total + ratioOf(p.aspectRatio), 0);

  const choose = (next: string) => {
    if (next === filter) return;
    if (!document.startViewTransition || prefersReducedMotion()) setFilter(next);
    else document.startViewTransition(() => flushSync(() => setFilter(next))).ready.catch(() => {}); // a quick second click skips the first animation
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
              className="border-b-2 border-transparent py-2 font-medium text-suite-soft transition-colors hover:text-paper aria-pressed:border-accent-lit aria-pressed:text-paper"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {reels.length > 0 && (
        <ul
          className="sheet mt-10 sm:mt-14"
          data-filtered={filter !== ALL}
          data-single={sum < 3}
          style={{ '--sum': sum, '--gaps': reels.length - 1 } as CSSProperties}
        >
          {reels.map((project) => (
            <li key={project.id} data-wide={ratioOf(project.aspectRatio) >= 1} style={{ '--r': ratioOf(project.aspectRatio), viewTransitionName: `clip-${project.id}` } as CSSProperties}>
              <Clip project={project} onOpen={() => onOpen(project, list)} />
            </li>
          ))}
        </ul>
      )}

      {cinematic.length > 0 && (
        <div className={reels.length > 0 ? 'mt-20 lg:mt-28' : 'mt-10 sm:mt-14'}>
          <h3 className="text-xl font-semibold">Shot and edited by me</h3>
          <ul className="cinematic mt-5">
            {cinematic.map((project) => (
              <li key={project.id} data-tall={ratioOf(project.aspectRatio) < 1} style={{ viewTransitionName: `clip-${project.id}` } as CSSProperties}>
                <Clip project={project} onOpen={() => onOpen(project, list)} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {instagramReels.length > 0 && (
        <div className="mt-20 lg:mt-28">
          <h3 className="text-xl font-semibold">More edits on Instagram</h3>
          <ul className="mt-5 border-b-2 border-[#5b5e5e]">
            {instagramReels.map((reel) => (
              <li key={reel.url} className="border-t-2 border-[#5b5e5e]">
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-[6.5rem_1fr_auto] items-center gap-x-4 py-4 sm:grid-cols-[9rem_1fr_auto_auto] sm:gap-x-[clamp(1.5rem,4vw,4rem)]"
                >
                  <img src={reel.cover} alt="" width={480} height={854} loading="lazy" className="aspect-[9/16] w-full object-cover" />
                  <span className="min-w-0">
                    <span className="block text-[clamp(1.375rem,3.4vw,3rem)] leading-[1.05] font-bold [font-stretch:90%] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-[6px]">
                      {reel.title}
                    </span>
                    <span className="mt-2 block text-suite-soft">For {reel.account}</span>
                    {reel.views && <span className="mt-3 block text-lg font-bold sm:hidden">{reel.views} views</span>}
                  </span>
                  {reel.views && (
                    <span className="text-right max-sm:hidden">
                      <span className="block text-[clamp(2rem,4.6vw,4.25rem)] leading-none font-extrabold [font-stretch:80%]">{reel.views}</span>
                      <span className="mt-1 block text-suite-soft">views</span>
                    </span>
                  )}
                  <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-8" aria-hidden />
                  <span className="sr-only">(opens Instagram)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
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
        <Play className="mt-1.5 size-3.5 shrink-0 fill-current transition-colors group-hover:text-accent-lit" aria-hidden />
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
