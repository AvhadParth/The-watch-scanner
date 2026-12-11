"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** The boutique film: muted, looping while on screen, and always pausable. */
export function BoutiqueFilm({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().then(() => setPlaying(true)).catch(() => {});
      else {
        v.pause();
        setPlaying(false);
      }
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        className="size-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster="/images/brand/boutique-film-poster.webp"
        aria-label="A watch being presented on a tray at the boutique counter"
      >
        <source src="/images/brand/boutique-film.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => {
          const v = ref.current!;
          if (v.paused) v.play().then(() => setPlaying(true));
          else {
            v.pause();
            setPlaying(false);
          }
        }}
        className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-ivory/90 text-navy transition-colors hover:bg-ivory"
        aria-label={playing ? "Pause boutique film" : "Play boutique film"}
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
    </div>
  );
}
