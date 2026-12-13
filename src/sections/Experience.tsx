import type { CSSProperties } from 'react';
import { TrimHeading } from '../components/TrimHeading';
import { brands, certifications, experience } from '../data/site';

/** Where the experience comes from: the jobs, the brands behind the collaborations, then certificates. */
export function Experience() {
  return (
    <section id="experience" data-tone="paper" className="gutter relative z-10 bg-paper pt-20 pb-4 sm:pt-28 lg:pt-36">
      <TrimHeading className="text-[clamp(2.75rem,8.4vw,8.5rem)]">{experience.heading}</TrimHeading>

      <ol className="mt-12 border-b-2 border-ink lg:mt-20">
        {experience.jobs.map((job) => (
          <li key={job.company} className="grid gap-x-12 gap-y-5 border-t-2 border-ink py-8 lg:grid-cols-12 lg:py-10">
            <div className="lg:col-span-5">
              <h3 className="text-[clamp(1.625rem,2.6vw,2.5rem)] leading-[1.08] font-bold">{job.company}</h3>
              <p className="mt-2 font-semibold">{job.role}</p>
              <p className="text-ink-soft">{job.duration}</p>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-[38rem] text-lg leading-normal">{job.detail}</p>
              {job.accounts && (
                <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
                  {job.accounts.map((account) => (
                    <li key={account.handle}>
                      <a href={account.url} target="_blank" rel="noreferrer" className="font-semibold underline decoration-2 underline-offset-4 hover:text-accent">
                        {account.handle}
                        <span className="sr-only"> (opens Instagram)</span>
                      </a>
                      <span className="block text-ink-soft">{account.growth}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {job.photos && (
              <figure className="mt-4 lg:col-span-12 lg:mt-6">
                <ul className="grid grid-cols-2 gap-[clamp(0.75rem,1.2vw,1.25rem)] sm:flex">
                  {job.photos.items.map((photo) => (
                    <li key={photo.src} className="min-w-0 sm:basis-0" style={{ flexGrow: photo.ratio }}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={Math.round(880 * photo.ratio)}
                        height={880}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/4] w-full object-cover object-left sm:aspect-(--r)"
                        style={{ '--r': photo.ratio } as CSSProperties}
                      />
                    </li>
                  ))}
                </ul>
                <figcaption className="mt-3 text-ink-soft">{job.photos.caption}</figcaption>
              </figure>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-20 lg:mt-28">
        <h3 className="max-w-[24ch] text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.02] font-bold">{brands.heading}</h3>
        <p className="mt-3 max-w-[38rem] text-ink-soft">{brands.note}</p>
        <dl className="mt-8">
          {brands.groups.map((group) => (
            <div key={group.name} className="grid gap-x-12 gap-y-1 py-3 lg:grid-cols-12 lg:items-baseline">
              <dt className="text-ink-soft lg:col-span-3">{group.name}</dt>
              <dd className="lg:col-span-9">
                <ul className="flex flex-wrap gap-x-[0.9em] gap-y-1 text-[clamp(1.375rem,2.5vw,2.375rem)] leading-tight font-extrabold [font-stretch:88%]">
                  {group.names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-20 lg:mt-28">
        <h3 className="text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.02] font-bold">Certifications</h3>
        <ul className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {certifications.map((certificate) => (
            <li key={certificate.name} className="border-t-2 border-ink pt-4">
              <p className="max-w-[22ch] text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.15] font-bold text-balance">{certificate.name}</p>
              <p className="mt-2 text-ink-soft">{certificate.status}</p>
              {certificate.url && (
                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View certificate: ${certificate.name}`}
                  className="mt-3 inline-block py-1 font-semibold underline decoration-2 underline-offset-4 hover:text-accent"
                >
                  View certificate
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
