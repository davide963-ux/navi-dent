"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * Background video for the homepage hero (asset from the original site).
 * Respects reduced motion and Save-Data; exposes a pause control (WCAG 2.2.2).
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setEnabled(!reduce && !saveData);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      {enabled ? (
        <video
          ref={ref}
          className="absolute inset-0 size-full object-cover"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : null}
      {enabled ? (
        <button
          type="button"
          onClick={toggle}
          className="absolute right-5 bottom-24 z-10 flex size-10 items-center justify-center rounded-full border border-white/30 text-white/80 backdrop-blur transition-colors hover:bg-white/10 hover:text-white lg:right-8 lg:bottom-8"
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          <Icon name={playing ? "pause" : "play"} className="size-4" />
        </button>
      ) : null}
    </>
  );
}
