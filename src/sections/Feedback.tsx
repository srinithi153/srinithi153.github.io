import { ArrowUpRight } from 'lucide-react';
import { TrimHeading } from '../components/TrimHeading';
import { feedback, feedbackMailto, testimonials } from '../data/site';

/** Real client quotes, plus an invitation to leave one. With no quotes yet, only the invitation shows. */
export function Feedback() {
  const hasQuotes = testimonials.length > 0;
  return (
    <section id="feedback" data-tone="paper" className="gutter relative z-10 bg-paper py-20 sm:py-28 lg:py-36">
      <TrimHeading className="text-[clamp(2.75rem,8.4vw,8.5rem)]">{hasQuotes ? feedback.headingWithQuotes : feedback.heading}</TrimHeading>

      {hasQuotes && (
        <ul className="mt-12 grid gap-x-12 gap-y-12 lg:mt-20 lg:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name + t.quote}>
              <figure className="border-t-2 border-ink pt-5">
                <blockquote className="text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.3] font-medium">“{t.quote}”</blockquote>
                <figcaption className="mt-4">
                  <span className="font-semibold">{t.name}</span>
                  <span className="block text-ink-soft">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 lg:mt-16">
        <p className="max-w-[34ch] text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.3] font-medium">{feedback.text}</p>
        <a
          href={feedbackMailto}
          className="group inline-flex items-center gap-6 bg-ink py-5 pr-5 pl-6 text-xl font-bold text-paper [font-stretch:108%] hover:bg-tally"
        >
          Send feedback
          <ArrowUpRight className="size-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
      </div>
    </section>
  );
}
