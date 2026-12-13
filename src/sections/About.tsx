import { TrimHeading } from '../components/TrimHeading';
import { about } from '../data/site';

export function About() {
  return (
    <section id="about" data-tone="paper" className="gutter relative z-10 bg-paper pt-24 pb-20 sm:pt-32 lg:pb-32">
      <TrimHeading className="text-[clamp(2.75rem,7.3vw,8rem)]">{about.heading}</TrimHeading>

      <div className="mt-14 grid gap-x-12 gap-y-12 lg:mt-24 lg:grid-cols-12">
        <figure className="lg:order-last lg:col-span-5">
          <img
            src={about.photo.src}
            alt={about.photo.alt}
            width={720}
            height={720}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full max-w-lg object-cover lg:ml-auto"
          />
          {about.photo.placeholderNote && <figcaption className="mt-2 max-w-lg text-sm text-ink-soft lg:ml-auto">{about.photo.placeholderNote}</figcaption>}
        </figure>

        <div className="lg:col-span-7">
          <p className="max-w-[34ch] text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.3] font-medium">{about.intro}</p>
          <div className="mt-10 grid max-w-3xl gap-x-10 gap-y-5 sm:grid-cols-2">
            <p>{about.philosophy}</p>
            <p>{about.approach}</p>
          </div>
          <p className="mt-10 max-w-3xl border-t-2 border-ink pt-4 font-semibold">
            Mostly: {about.specialties.join(', ')}.
          </p>
        </div>
      </div>
    </section>
  );
}
