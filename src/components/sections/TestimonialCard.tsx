import Image from "next/image";
import Link from "next/link";
import type { Testimonial } from "@/content/types";
import { GoogleIcon } from "@/components/ui/Icon";

interface Props {
  testimonial: Testimonial;
  caseStudyHref?: string;
  clamp?: boolean;
  tone?: "light" | "dark";
}

export function TestimonialCard({ testimonial: t, caseStudyHref, clamp, tone = "light" }: Props) {
  const dark = tone === "dark";
  const meta = dark ? "text-white/45" : "text-subtle";
  return (
    <figure className={`flex h-full flex-col border-t pt-5 ${dark ? "border-white/20 text-white" : "border-ink text-ink"}`}>
      <div className={`flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.06em] uppercase ${meta}`}>
        <span aria-label="Rated 5 out of 5">★★★★★</span>
        {t.source === "google" ? (
          <span className="inline-flex items-center gap-1.5">
            <GoogleIcon className="size-3" /> Google review
          </span>
        ) : t.treatment ? (
          <span>{t.treatment}</span>
        ) : null}
      </div>
      <blockquote className={`mt-6 flex-1 ${clamp ? "line-clamp-6" : ""}`}>
        <p className={`text-[1.125rem] leading-[1.55] font-light tracking-[-0.01em] ${dark ? "text-white/90" : "text-ink"}`}>“{t.quote}”</p>
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4">
        {t.image ? <Image src={t.image} alt="" width={40} height={40} className="size-10 rounded-full object-cover object-top" /> : null}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{t.name}</p>
          <p className={`font-mono text-[0.6875rem] uppercase ${meta}`}>
            {t.country}
            {t.date ? ` · ${t.date}` : ""}
          </p>
        </div>
        {caseStudyHref ? (
          <Link href={caseStudyHref} className={`font-mono text-[0.6875rem] uppercase underline-offset-4 hover:underline ${dark ? "text-white" : "text-ink"}`}>
            Read story →
          </Link>
        ) : null}
      </figcaption>
    </figure>
  );
}
