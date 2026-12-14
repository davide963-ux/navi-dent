"use client";

import { useState } from "react";
import type { Testimonial } from "@/content/types";
import { GoogleIcon, Icon } from "@/components/ui/Icon";

/** One large review at a time. Advances only on user action. */
export function ReviewCarousel({ reviews, allReviewsHref }: { reviews: Testimonial[]; allReviewsHref: string }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length);
  const r = reviews[i];

  return (
    <div
      className="grid gap-10 lg:grid-cols-12 lg:gap-8"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <figure className="lg:col-span-9" aria-live="polite">
        <blockquote key={i} className="animate-[fade-up_.7s_var(--ease-out-expo)_both]">
          <p className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-white" style={{ fontVariationSettings: '"wdth" 88' }}>
            “{r.quote}”
          </p>
        </blockquote>
        <figcaption key={`c${i}`} className="mt-10 flex animate-[fade-up_.7s_var(--ease-out-expo)_.08s_both] items-center gap-4">
          <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-adriatic/20 text-lg font-semibold text-white">
            {r.name.charAt(0)}
          </span>
          <span>
            <span className="block font-medium text-white">{r.name}</span>
            <span className="block text-sm text-white/60">
              {r.country}, review on Google
            </span>
          </span>
        </figcaption>
      </figure>

      <div className="flex flex-col justify-between gap-8 lg:col-span-3 lg:items-end">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-petrol"
            aria-label="Previous review"
          >
            <Icon name="chevronLeft" className="size-5" />
          </button>
          <span className="min-w-14 text-center text-sm text-white/60 tabular-nums">
            {i + 1} of {reviews.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            className="flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-petrol"
            aria-label="Next review"
          >
            <Icon name="chevronRight" className="size-5" />
          </button>
        </div>
        <a href={allReviewsHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-adriatic">
          <GoogleIcon className="size-4" /> Read all reviews on Google
        </a>
      </div>
    </div>
  );
}
