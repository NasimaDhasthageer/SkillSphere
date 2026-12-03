import { useEffect, useRef, useState } from 'react';
import { MonitorPlay, Play, RotateCcw } from 'lucide-react';

export function VideoPlayer({ lesson, onComplete }) {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    setVideoError(false);
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [lesson?.id, playbackRate]);

  const handleSpeedChange = (rate) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-navy-deep shadow-md dark:border-navy-light">
      <div className="relative aspect-video w-full bg-navy-dark">
        {!videoError && lesson?.videoUrl ? (
          <video
            key={lesson.id}
            ref={videoRef}
            src={lesson.videoUrl}
            controls
            playsInline
            onEnded={onComplete}
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-navy-dark p-6 text-center text-white">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-primary/25 text-teal-secondary ring-1 ring-teal-secondary/40">
              <MonitorPlay className="h-8 w-8" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-teal-secondary">
              Interactive Lesson View
            </p>
            <h3 className="mt-1 max-w-lg text-lg font-bold">{lesson?.title}</h3>
            <p className="mt-2 max-w-md text-xs text-slate-300">{lesson?.summary}</p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setVideoError(false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-light px-3.5 py-2 text-xs font-medium text-white hover:bg-navy-light/80"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry Video Stream
              </button>
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-primary px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-hover"
              >
                <Play className="h-3.5 w-3.5" />
                Mark Lesson Complete
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy-light bg-navy-dark px-4 py-2.5 text-xs text-slate-300">
        <span className="font-medium text-white">
          Now Playing: <span className="text-teal-secondary">{lesson?.title}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">Speed:</span>
          {[1, 1.25, 1.5, 2].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => handleSpeedChange(rate)}
              className={`rounded-md px-2 py-0.5 font-medium transition-colors ${
                playbackRate === rate
                  ? 'bg-teal-primary text-white'
                  : 'bg-navy-light text-slate-200 hover:bg-navy-light/80'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
