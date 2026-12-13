import { ArrowUpRight, Play } from 'lucide-react';
import { TrimHeading } from '../components/TrimHeading';
import type { Project } from '../data/portfolio';
import { feedback, feedbackMailto } from '../data/site';
import { testimonials } from '../data/testimonials';

/** Turns *this* into highlighted text. */
const highlight = (text: string) =>
  text.split('*').map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-accent">{part}</strong> : part));

/** Client testimonials, then an invitation to leave one. With no testimonials yet, only the invitation shows. */
export function Feedback({ onOpen }: { onOpen: (project: Project, playlist: Project[]) => void }) {
  const any = testimonials.length > 0;
  return (
    <section id="feedback" data-tone="paper" className="gutter relative z-10 bg-paper py-20 sm:py-28 lg:py-36">
      <TrimHeading className="text-[clamp(2.75rem,8.4vw,8.5rem)]">{any ? feedback.headingWithTestimonials : feedback.heading}</TrimHeading>

      {any && (
        <ul className="mt-10 grid gap-y-16 lg:mt-16">
          {testimonials.map(({ name, company, context, quote, video }) => (
            <li key={name + company} className={video ? 'grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-6 md:grid-cols-[auto_1fr] md:items-start lg:items-end' : ''}>
              {video && (
                <button
                  type="button"
                  aria-label={`Play ${name}’s testimonial, ${video.length}`}
                  onClick={() => onOpen(video.project, [video.project])}
                  className="group relative block w-full max-w-[25rem] md:w-[min(40vw,25rem)]"
                >
                  <img src={video.cover} alt={`${name} speaking to the camera`} width={720} height={1280} loading="lazy" className="w-full" />
                  <span className="absolute bottom-0 left-0 inline-flex items-center gap-3 bg-ink py-4 pr-5 pl-4 font-semibold text-paper transition-colors group-hover:bg-accent">
                    <Play className="size-5 fill-current" aria-hidden />
                    Play
                    <span className="tabular-nums">{video.length}</span>
                  </span>
                </button>
              )}
              <div>
                {quote && (
                  <blockquote className="mb-10 grid max-w-[44ch] gap-y-4 text-[clamp(1.1875rem,1.75vw,1.625rem)] leading-[1.4]">
                    {quote.map((paragraph, i) => (
                      <p key={paragraph}>
                        {i === 0 && '“'}
                        {highlight(paragraph)}
                        {i === quote.length - 1 && '”'}
                      </p>
                    ))}
                  </blockquote>
                )}
                <h3 className={`leading-[0.95] font-extrabold tracking-[-0.015em] [font-stretch:80%] ${quote ? 'text-[clamp(2rem,3.4vw,3.5rem)]' : 'text-[clamp(2.25rem,5.5vw,5.5rem)]'}`}>{name}</h3>
                <p className="mt-3 text-xl font-semibold">{company}</p>
                <p className="mt-2 max-w-[30rem] text-lg leading-normal text-ink-soft">{context}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className={`flex flex-wrap items-end justify-between gap-x-12 gap-y-8 ${any ? 'mt-16 border-t-2 border-ink pt-8 lg:mt-24' : 'mt-10 lg:mt-16'}`}>
        <div>
          {any && <h3 className="mb-2 text-xl font-semibold">{feedback.heading}</h3>}
          <p className="max-w-[34ch] text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.3] font-medium">{feedback.text}</p>
        </div>
        <a
          href={feedbackMailto}
          className="group inline-flex items-center gap-6 bg-ink py-5 pr-5 pl-6 text-xl font-bold text-paper [font-stretch:108%] hover:bg-accent"
        >
          Send feedback
          <ArrowUpRight className="size-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
      </div>
    </section>
  );
}
