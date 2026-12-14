"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/content/types";
import { Icon } from "@/components/ui/Icon";

interface Props {
  images: GalleryImage[];
  /** "masonry" keeps natural aspect ratios; "grid" crops to a uniform ratio. */
  layout?: "masonry" | "grid";
  columns?: string;
}

export function GalleryGrid({ images, layout = "masonry", columns }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const open = (i: number, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) {
      d.close();
      lastTrigger.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  // Basic swipe support on touch devices.
  const touchX = useRef<number | null>(null);

  const current = index !== null ? images[index] : null;

  return (
    <>
      <ul className={layout === "masonry" ? `gap-4 [column-fill:_balance] ${columns ?? "columns-2 md:columns-3 lg:columns-4"}` : `grid gap-4 ${columns ?? "grid-cols-2 md:grid-cols-3"}`}>
        {images.map((img, i) => (
          <li key={img.src} className={layout === "masonry" ? "mb-4 break-inside-avoid" : ""}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block w-full overflow-hidden rounded-sm bg-sand"
              aria-label={`Enlarge image: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className={`w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] ${
                  layout === "grid" ? "aspect-[4/5] object-cover" : "h-auto"
                }`}
              />
              <span className="absolute inset-0 flex items-end justify-end bg-brand-950/0 p-3 transition-colors duration-500 group-hover:bg-brand-950/25">
                <span className="flex size-9 items-center justify-center rounded-full bg-white/90 text-brand-900 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="expand" className="size-4" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        aria-label="Image viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-brand-950/95 p-0 text-white backdrop:bg-brand-950/80"
      >
        {current ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 text-sm text-white/70">
              <span className="tabular-nums">
                {index! + 1} / {images.length}
              </span>
              <button type="button" onClick={close} className="flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label="Close viewer">
                <Icon name="close" className="size-6" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                className="max-h-full w-auto animate-[fadeIn_.4s_ease] object-contain"
                style={{ maxHeight: "calc(100dvh - 9rem)" }}
              />
              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute left-2 flex size-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 md:left-6"
                    aria-label="Previous image"
                  >
                    <Icon name="chevronLeft" className="size-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute right-2 flex size-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 md:right-6"
                    aria-label="Next image"
                  >
                    <Icon name="chevronRight" className="size-6" />
                  </button>
                </>
              ) : null}
            </div>
            <p className="px-5 py-5 text-center text-sm text-white/70">{current.alt}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
