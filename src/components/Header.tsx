import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { mailto, site } from '../data/site';

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

const tones = {
  accent: 'bg-accent text-paper',
  paper: 'bg-paper text-ink',
  suite: 'bg-suite text-paper',
} as const;

/** The bar takes the color of whichever section is under it, and marks that section's link. */
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [tone, setTone] = useState<keyof typeof tones>('accent');
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-tone]')];
    const read = () => {
      const under = sections.filter((s) => s.getBoundingClientRect().top <= 33).at(-1) ?? sections[0];
      setTone(under.dataset.tone as keyof typeof tones);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setCurrent(atEnd ? '#contact' : `#${under.id}`);
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, []);

  return (
    <header className={`gutter fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between transition-colors duration-300 ${tones[tone]}`}>
      <a href="#top" className="text-lg font-bold [font-stretch:112%]">
        {site.name}
      </a>

      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex gap-8 font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={current === l.href ? 'true' : undefined}
                className="block border-b-2 border-transparent py-1 transition-colors hover:border-current aria-[current]:border-current"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="-mr-2.5 grid size-11 place-items-center md:hidden"
        aria-label="Open menu"
        onClick={() => menu.current?.showModal()}
      >
        <Menu className="size-6" aria-hidden />
      </button>

      <dialog ref={menu} aria-label="Menu" className="screen bg-accent text-paper">
        <div className="gutter flex min-h-full flex-col">
          <div className="flex h-16 items-center justify-between">
            <span className="text-lg font-bold [font-stretch:112%]">{site.name}</span>
            <button type="button" className="-mr-2.5 grid size-11 place-items-center" aria-label="Close menu" onClick={() => menu.current?.close()}>
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <ul className="my-auto py-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block py-1.5 text-[clamp(2.75rem,15vw,5rem)] leading-none font-extrabold [font-stretch:75%]"
                  onClick={() => menu.current?.close()}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={mailto} className="pb-8 font-medium break-all underline underline-offset-4">
            {site.email}
          </a>
        </div>
      </dialog>
    </header>
  );
}
