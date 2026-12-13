import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { RollHeadline, type RollHandle } from '../components/RollHeadline';
import { contact, mailto, site, whatsappUrl } from '../data/site';
import { usePlayhead } from '../hooks/usePlayhead';

const textLink = 'underline decoration-2 underline-offset-[6px] hover:no-underline';

/** Social links, or plain labelled text while an address is still missing. */
function Socials({ className }: { className: string }) {
  return (
    <ul className={className}>
      {site.socials.map((s) => (
        <li key={s.label}>
          {s.href ? (
            <a href={s.href} target="_blank" rel="noreferrer" className={textLink}>
              {s.label}
            </a>
          ) : (
            <span title="Placeholder: add this link in src/data/site.ts">[{s.label}]</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Contact() {
  const section = useRef<HTMLElement>(null);
  const headline = useRef<RollHandle>(null);
  usePlayhead(section, (x) => headline.current?.set(x));

  return (
    <section ref={section} id="contact" data-tone="accent" className="gutter relative z-10 flex min-h-svh flex-col bg-accent pt-28 text-paper">
      <div className="my-auto">
        <RollHeadline ref={headline} as="h2" lines={contact.headline} />

        <div className="mt-12 grid gap-x-12 gap-y-10 lg:mt-16 lg:grid-cols-[minmax(0,26rem)_1fr]">
          <p className="text-xl leading-snug">{contact.text}</p>
          <div className="flex flex-col gap-y-8 lg:items-end">
            <a
              href={mailto}
              className="group inline-flex items-center justify-between gap-6 self-start bg-paper py-5 pr-5 pl-6 text-xl font-bold text-ink [font-stretch:108%] hover:bg-white sm:text-2xl lg:self-end"
            >
              Let’s work together
              <ArrowUpRight
                className="size-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium">
              <a href={mailto} className={`break-all ${textLink}`}>
                {site.email}
              </a>
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className={textLink}>
                  WhatsApp
                </a>
              )}
              <Socials className="flex flex-wrap gap-x-8 gap-y-3" />
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-2 border-t-2 border-paper py-5">
        <p className="mr-auto">
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href="#top" className="group flex items-center gap-2 py-2 font-semibold">
          Back to top
          <ArrowUp className="size-5 transition-transform duration-300 group-hover:-translate-y-1" aria-hidden />
        </a>
      </footer>
    </section>
  );
}
