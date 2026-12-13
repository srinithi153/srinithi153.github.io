import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ratioOf, type Project } from '../data/portfolio';
import { allowsAmbientVideo } from '../lib/env';

interface Props {
  project: Project;
  /** Play the silent preview. The video element only exists while this is true. */
  active: boolean;
  ratio?: number;
  eager?: boolean;
  /** How long it must stay active before any video is downloaded, in ms. */
  delay?: number;
  className?: string;
}

/** A poster image that becomes a silent, looping preview while active, with a blue line tracking its progress. */
export function PreviewFrame({ project, active, ratio = ratioOf(project.aspectRatio), eager, delay = 140, className = '' }: Props) {
  const line = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);

  // A short wait means sweeping the mouse across the grid doesn't start nine downloads.
  useEffect(() => {
    if (!active || !allowsAmbientVideo()) {
      setMounted(false);
      setReady(false);
      return;
    }
    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [active, delay]);

  return (
    <span className={`frame block ${className}`} style={{ '--r': ratio, '--focus': project.focus ?? '50% 50%' } as CSSProperties}>
      <img src={project.thumbnailUrl} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {mounted && (
        <>
          <video
            src={project.previewUrl ?? project.videoUrl}
            muted
            loop
            autoPlay
            playsInline
            disablePictureInPicture
            aria-hidden
            tabIndex={-1}
            className={`transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
            onPlaying={() => setReady(true)}
            onTimeUpdate={(e) => {
              const { currentTime, duration } = e.currentTarget;
              if (line.current && duration) line.current.style.transform = `scaleX(${currentTime / duration})`;
            }}
          />
          <span
            ref={line}
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-10 h-1 origin-left bg-accent-lit transition-transform duration-300 ease-linear"
            style={{ transform: 'scaleX(0)' }}
          />
        </>
      )}
    </span>
  );
}
