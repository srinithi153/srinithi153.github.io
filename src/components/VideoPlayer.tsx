import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ratioOf, type Project } from '../data/portfolio';
import { formatTime } from '../lib/env';

type IOSVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

// Remembered between videos while the visitor browses.
let savedVolume = 0.9;
let savedMuted = false;

const iconButton = 'grid size-11 shrink-0 place-items-center text-paper hover:bg-accent focus-visible:outline-offset-[-3px]';

/** Plays one project. Mount with key={project.id} so each video starts clean. */
export function VideoPlayer({ project }: { project: Project }) {
  const shell = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(savedVolume);
  const [muted, setMuted] = useState(savedMuted);
  const [fullscreen, setFullscreen] = useState(false);

  const play = useCallback(() => {
    // Browsers may refuse to start with sound. The big play button stays up in that case.
    video.current?.play().catch(() => setWaiting(false));
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.src = project.videoUrl;
    el.volume = savedVolume;
    el.muted = savedMuted;
    play();
    // Keep keyboard shortcuts working as videos change, without pulling focus off a button in use.
    if (document.activeElement?.tagName !== 'BUTTON') shell.current?.focus({ preventScroll: true });
    // Stop the download as well as the playback when the viewer closes.
    return () => {
      el.pause();
      el.removeAttribute('src');
      el.load();
    };
  }, [play, project.videoUrl]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === shell.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggle = () => (video.current?.paused ? play() : video.current?.pause());

  const seek = (to: number) => {
    const el = video.current;
    if (!el || !Number.isFinite(el.duration)) return;
    el.currentTime = Math.min(el.duration, Math.max(0, to));
    setTime(el.currentTime);
  };

  const changeVolume = (next: number) => {
    const el = video.current;
    if (!el) return;
    el.volume = next;
    el.muted = next === 0;
  };

  const toggleMute = () => {
    const el = video.current;
    if (!el) return;
    if (el.muted && el.volume === 0) el.volume = 0.6;
    el.muted = !el.muted;
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (shell.current?.requestFullscreen) void shell.current.requestFullscreen().catch(() => {});
    else (video.current as IOSVideo | null)?.webkitEnterFullscreen?.(); // iPhone
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const onButton = (e.target as HTMLElement).tagName === 'BUTTON';
    if ((e.key === ' ' && !onButton) || e.key === 'k') toggle();
    else if (e.key === 'm' && !project.silent) toggleMute();
    else if (e.key === 'f') toggleFullscreen();
    else return;
    e.preventDefault();
  };

  const percent = duration ? (time / duration) * 100 : 0;
  const level = muted ? 0 : volume;

  return (
    <div
      ref={shell}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className={`player flex flex-col bg-suite-dark outline-none ${fullscreen ? 'is-full' : ''}`}
      style={{ '--r': ratioOf(project.aspectRatio) } as CSSProperties}
    >
      <div className="player-picture relative bg-black">
        <video
          ref={video}
          poster={project.thumbnailUrl}
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-contain"
          onClick={toggle}
          onDoubleClick={toggleFullscreen}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setWaiting(false)}
          onPause={() => setPlaying(false)}
          onWaiting={() => setWaiting(true)}
          onCanPlay={() => setWaiting(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onVolumeChange={(e) => {
            savedVolume = e.currentTarget.volume;
            savedMuted = e.currentTarget.muted;
            setVolume(savedVolume);
            setMuted(savedMuted);
          }}
          onError={(e) => e.currentTarget.getAttribute('src') && setFailed(true)}
        />
        {failed ? (
          <div role="alert" className="absolute inset-0 grid place-content-center gap-4 bg-black/80 p-6 text-center text-paper">
            <p>This video didn’t load. Check your connection and try again.</p>
            <button
              type="button"
              className="justify-self-center bg-paper px-5 py-2.5 font-semibold text-ink hover:bg-white"
              onClick={() => {
                setFailed(false);
                setWaiting(true);
                video.current?.load();
                play();
              }}
            >
              Try again
            </button>
          </div>
        ) : waiting ? (
          <div className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden" role="status" aria-label="Loading video">
            <span className="player-loading block h-full w-1/4 bg-paper" />
          </div>
        ) : (
          !playing && (
            <button
              type="button"
              aria-label={`Play ${project.title}`}
              onClick={toggle}
              className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center bg-accent text-paper hover:bg-accent-deep"
            >
              <Play className="size-8 fill-current" aria-hidden />
            </button>
          )
        )}
      </div>

      <div className="flex items-center text-paper">
        <button type="button" className={iconButton} onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause className="size-5 fill-current" aria-hidden /> : <Play className="size-5 fill-current" aria-hidden />}
        </button>
        <input
          type="range"
          className="range mx-2 min-w-0 flex-1"
          aria-label="Seek"
          aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
          min={0}
          max={duration || 1}
          step={0.05}
          value={time}
          style={{ '--fill': `${percent}%` } as CSSProperties}
          onChange={(e) => seek(Number(e.target.value))}
        />
        <span className="px-1 text-sm whitespace-nowrap tabular-nums">
          {formatTime(time)} / {formatTime(duration)}
        </span>
        {project.silent ? (
          <span className="px-2 text-sm whitespace-nowrap text-suite-soft">No sound</span>
        ) : (
          <>
            <button type="button" className={iconButton} onClick={toggleMute} aria-label={level === 0 ? 'Unmute' : 'Mute'}>
              {level === 0 ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
            </button>
            {/* Phones use their hardware buttons; iOS ignores volume set by a page. */}
            <input
              type="range"
              className="range mr-2 w-20 pointer-coarse:hidden"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.05}
              value={level}
              style={{ '--fill': `${level * 100}%` } as CSSProperties}
              onChange={(e) => changeVolume(Number(e.target.value))}
            />
          </>
        )}
        <button
          type="button"
          className={iconButton}
          onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}
        >
          {fullscreen ? <Minimize className="size-5" aria-hidden /> : <Maximize className="size-5" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
