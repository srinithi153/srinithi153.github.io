import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { PlaceholderTag } from '../components/PlaceholderTag';
import { PreviewFrame } from '../components/PreviewFrame';
import { TrimHeading } from '../components/TrimHeading';
import { categories, instagramReels, portfolio, ratioOf, type Project } from '../data/portfolio';
import { prefersReducedMotion } from '../lib/env';

type Open = (project: Project, playlist: Project[]) => void;

const ALL = 'All';
const lead = portfolio.find((p) => p.featured);
const leadIsTall = lead && ratioOf(lead.aspectRatio) < 1;

export function Work({ onOpen }: { onOpen: Open }) {
  const [filter, setFilter] = useState(ALL);
  const list = filter === ALL ? portfolio : portfolio.filter((p) => p.category === filter);
  const showLead = filter === ALL && lead;
  const sheet = showLead ? list.filter((p) => p !== lead) : list;

  const sum = sheet.reduce((total, p) => total + ratioOf(p.aspectRatio), 0);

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
              className="border-b-2 border-transparent py-2 font-medium text-suite-soft transition-colors hover:text-paper aria-pressed:border-tally aria-pressed:text-paper"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {showLead && <Lead project={lead} onOpen={() => onOpen(lead, list)} />}

      <ul
        className="sheet mt-10 sm:mt-14"
        data-filtered={filter !== ALL}
        data-single={sum < 3}
        style={{ '--sum': sum, '--gaps': sheet.length - 1 } as CSSProperties}
      >
        {sheet.map((project) => (
          <li key={project.id} data-wide={ratioOf(project.aspectRatio) >= 1} style={{ '--r': ratioOf(project.aspectRatio), viewTransitionName: `clip-${project.id}` } as CSSProperties}>
            <Clip project={project} onOpen={() => onOpen(project, list)} />
          </li>
        ))}
      </ul>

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
      className={`group mt-10 w-full text-left sm:mt-14 ${leadIsTall ? 'grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-5 md:grid-cols-[auto_1fr] md:items-end' : 'block'}`}
      style={{ viewTransitionName: `clip-${project.id}` }}
      aria-label={`Play ${project.title}, ${project.category}`}
      onClick={onOpen}
      {...handlers}
    >
      <span ref={frame} className={leadIsTall ? 'block md:w-[min(44vw,27rem)]' : 'block'}>
        <PreviewFrame project={project} active={active} className={leadIsTall ? '' : 'max-sm:!aspect-[4/3]'} />
      </span>
      <span className={leadIsTall ? 'block' : 'mt-4 grid gap-x-10 gap-y-2 sm:grid-cols-[1fr_minmax(0,26rem)] sm:items-start'}>
        <span className="block">
          <span className={`block font-extrabold ${leadIsTall ? 'text-[clamp(2.5rem,7vw,7rem)] leading-[0.92] tracking-[-0.015em] [font-stretch:80%]' : 'text-3xl leading-tight [font-stretch:112%]'}`}>
            {project.title}
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-suite-soft">
            {project.category}
            {project.placeholder && <PlaceholderTag />}
          </span>
        </span>
        <span className={`block max-w-[30rem] ${leadIsTall ? 'mt-3 text-lg leading-snug' : 'text-suite-soft sm:pt-1.5'}`}>{project.description}</span>
        {leadIsTall && (
          <span className="mt-6 inline-flex items-center gap-3 bg-paper py-3.5 pr-5 pl-4 font-semibold text-ink group-hover:bg-white">
            <Play className="size-4 fill-current" aria-hidden />
            Watch the reel
          </span>
        )}
      </span>
    </button>
  );
}
