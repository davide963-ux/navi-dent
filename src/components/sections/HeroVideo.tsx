"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

const VIDEO_ID = "hero-video";

/**
 * Background video for the homepage hero (asset from the original site).
 * Skipped under reduced motion and Save-Data; the poster image stays visible.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setEnabled(!reduce && !saveData);
  }, []);

  if (!enabled) return null;
  return (
    <video
      id={VIDEO_ID}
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
  );
}

/** Pause/play control for the hero video (WCAG 2.2.2). Renders nothing when the video is not shown. */
export function HeroVideoToggle({ className = "" }: { className?: string }) {
  const [present, setPresent] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    // The video mounts after its own effect runs; check on the next frame.
    const id = requestAnimationFrame(() => setPresent(Boolean(document.getElementById(VIDEO_ID))));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!present) return null;
  const toggle = () => {
    const v = document.getElementById(VIDEO_ID) as HTMLVideoElement | null;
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
    <button
      type="button"
      onClick={toggle}
      className={`flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 ${className}`}
      aria-label={playing ? "Pause background video" : "Play background video"}
    >
      <Icon name={playing ? "pause" : "play"} className="size-4" />
    </button>
  );
}
