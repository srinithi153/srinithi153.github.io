import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { ratioOf, type Project } from '../data/portfolio';
import { PlaceholderTag } from './PlaceholderTag';
import { VideoPlayer } from './VideoPlayer';

interface Props {
  /** The list being browsed: the current filter, or the whole portfolio from the hero. */
  playlist: Project[];
  project: Project | null;
  onChange: (project: Project) => void;
  onClose: () => void;
}

const navButton = 'grid size-11 place-items-center hover:bg-accent';

export function Lightbox({ playlist, project, onChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  // Native modal dialog: focus trapping, Escape and returning focus come built in.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (project && !el.open) {
      el.showModal();
      el.querySelector<HTMLElement>('.player')?.focus(); // so Space plays and pauses straight away
    }
    if (!project && el.open) el.close();
  }, [project]);

  const index = project ? playlist.findIndex((p) => p.id === project.id) : -1;
  const step = (by: number) => onChange(playlist[(index + by + playlist.length) % playlist.length]);

  const tall = project?.aspectRatio === '9:16' || project?.aspectRatio === '4:5';

  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === 'INPUT' || playlist.length < 2) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={project ? `${project.title}, video` : 'Video'}
      className="screen bg-suite-dark text-paper"
      onClose={() => !dialog.current?.open && onClose()} // ignore a late event if another video has opened
      onKeyDown={onKeyDown}
    >
      {project && (
        <div className="flex min-h-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div className="flex items-center justify-between py-1.5 pr-1.5 pl-4 sm:pl-6">
            <p className="text-sm text-suite-soft tabular-nums">
              {playlist.length > 1 && `${index + 1} of ${playlist.length}`}
            </p>
            <div className="flex">
              {playlist.length > 1 && (
                <>
                  <button type="button" className={navButton} onClick={() => step(-1)} aria-label="Previous video">
                    <ChevronLeft className="size-6" aria-hidden />
                  </button>
                  <button type="button" className={navButton} onClick={() => step(1)} aria-label="Next video">
                    <ChevronRight className="size-6" aria-hidden />
                  </button>
                </>
              )}
              <button type="button" className={navButton} onClick={onClose} aria-label="Close video">
                <X className="size-6" aria-hidden />
              </button>
            </div>
          </div>

          <div
            className={`lightbox-body flex flex-1 flex-col items-center justify-center gap-5 px-4 pb-6 sm:px-6 ${
              tall ? 'is-tall lg:flex-row lg:items-end lg:gap-10' : ''
            }`}
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <VideoPlayer key={project.id} project={project} />
            <div
              style={{ '--r': ratioOf(project.aspectRatio) } as CSSProperties}
              className={`grid gap-x-10 gap-y-2 ${tall ? 'w-full max-w-[34rem] lg:max-w-[22rem]' : 'player-width sm:grid-cols-[auto_minmax(0,28rem)] sm:justify-between'}`}
              aria-live="polite"
            >
              <div>
                <h2 className="text-2xl leading-tight font-bold [font-stretch:112%]">{project.title}</h2>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-suite-soft">
                  {project.category}
                  {project.placeholder && <PlaceholderTag />}
                </p>
              </div>
              <p>{project.description}</p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
