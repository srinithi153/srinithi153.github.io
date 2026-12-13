import { useEffect, useRef, useState } from 'react';
import { services, tools } from '../data/site';

/** A type list. Hovering stretches a row; on touch screens, the row in the middle of the screen stretches. */
export function Services() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!list.current || !window.matchMedia('(hover: none)').matches) return;
    const rows = [...list.current.children];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(rows.indexOf(e.target))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" data-tone="paper" className="gutter relative z-10 bg-paper py-20 sm:py-28 lg:py-36">
      <h2 className="text-xl font-semibold">What I can do for you</h2>
      <ul ref={list} className="mt-8 border-b-2 border-ink">
        {services.map((service, i) => (
          <li
            key={service.name}
            data-active={i === active}
            data-long={service.name.length > 18}
            className="service-row grid items-center gap-x-10 gap-y-1.5 border-t-2 border-ink py-4 lg:grid-cols-[1fr_22rem] lg:py-3"
          >
            <h3 className="service-name text-[clamp(2.25rem,6.2vw,6rem)] whitespace-nowrap">{service.name}</h3>
            <p className="text-ink-soft lg:text-ink">{service.detail}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-20 text-xl font-semibold lg:mt-28">Tools I use</h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-10">
        {tools.map((tool) => (
          <li key={tool.name}>
            <img src={tool.logo} alt="" width={256} height={250} loading="lazy" className="aspect-[256/250] w-[clamp(4.5rem,7.5vw,7rem)] object-contain object-left" />
            <span className="mt-4 block text-[clamp(1.25rem,1.9vw,1.75rem)] leading-[1.1] font-bold text-balance">{tool.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
