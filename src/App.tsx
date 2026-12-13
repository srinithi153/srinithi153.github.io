import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useState } from 'react';
import { Header } from './components/Header';
import { Lightbox } from './components/Lightbox';
import { portfolio, type Project } from './data/portfolio';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Feedback } from './sections/Feedback';
import { Hero } from './sections/Hero';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { Work } from './sections/Work';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [playlist, setPlaylist] = useState<Project[]>(portfolio);
  const [current, setCurrent] = useState<Project | null>(null);

  const open = (project: Project, list: Project[] = portfolio) => {
    setPlaylist(list);
    setCurrent(project);
  };

  return (
    <>
      <a href="#work" className="fixed top-3 left-3 z-50 -translate-y-24 bg-paper px-4 py-2 font-semibold text-ink focus:translate-y-0">
        Skip to the work
      </a>
      <Header />
      <main>
        <Hero onOpen={open} />
        <About />
        <Work onOpen={open} />
        <Experience />
        <Services />
        <Process />
        <Feedback onOpen={open} />
        <Contact />
      </main>
      <Lightbox playlist={playlist} project={current} onChange={setCurrent} onClose={() => setCurrent(null)} />
    </>
  );
}
