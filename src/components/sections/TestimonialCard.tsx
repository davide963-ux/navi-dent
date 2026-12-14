import Image from "next/image";
import Link from "next/link";
import type { Testimonial } from "@/content/types";
import { GoogleIcon } from "@/components/ui/Icon";

function Stars() {
  return (
    <div className="flex gap-0.5 text-[#c9a54c]" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-3.5" fill="currentColor" aria-hidden="true">
          <path d="m10 1.5 2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.7 17.7l1.2-5.9L1.4 7.7l6-.7L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

interface Props {
  testimonial: Testimonial;
  caseStudyHref?: string;
  clamp?: boolean;
  tone?: "light" | "dark";
}

export function TestimonialCard({ testimonial: t, caseStudyHref, clamp, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <figure
      className={`flex h-full flex-col rounded-sm border p-7 md:p-9 ${
        dark ? "border-white/10 bg-white/[0.04] text-white" : "border-line bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <Stars />
        {t.source === "google" ? (
          <span className={`inline-flex items-center gap-1.5 text-[0.6875rem] tracking-wide ${dark ? "text-white/60" : "text-subtle"}`}>
            <GoogleIcon className="size-3.5" /> Via Google
          </span>
        ) : t.treatment ? (
          <span className={`text-[0.6875rem] tracking-[0.16em] uppercase ${dark ? "text-brand-300" : "text-brand-700"}`}>{t.treatment}</span>
        ) : null}
      </div>
      <blockquote className={`mt-6 flex-1 ${clamp ? "line-clamp-6" : ""}`}>
        <p className={`font-display text-[1.1875rem] leading-[1.55] ${dark ? "text-white/90" : "text-ink"}`}>“{t.quote}”</p>
      </blockquote>
      <figcaption className={`mt-8 flex items-center gap-4 border-t pt-6 ${dark ? "border-white/10" : "border-line"}`}>
        {t.image ? (
          <Image src={t.image} alt="" width={48} height={48} className="size-12 rounded-full object-cover object-top" />
        ) : (
          <span
            aria-hidden="true"
            className={`flex size-12 items-center justify-center rounded-full font-display text-lg ${dark ? "bg-white/10 text-white" : "bg-brand-50 text-brand-800"}`}
          >
            {t.name.charAt(0)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{t.name}</p>
          <p className={`text-xs ${dark ? "text-white/60" : "text-subtle"}`}>
            {t.country}
            {t.date ? ` · ${t.date}` : ""}
          </p>
        </div>
        {caseStudyHref ? (
          <Link href={caseStudyHref} className={`text-xs font-medium underline-offset-4 hover:underline ${dark ? "text-brand-300" : "text-brand-800"}`}>
            Read story
          </Link>
        ) : null}
      </figcaption>
    </figure>
  );
}
