import Image from "next/image";
import Link from "next/link";
import type { Testimonial } from "@/content/types";
import { GoogleIcon, Icon } from "@/components/ui/Icon";

interface Props {
  testimonial: Testimonial;
  caseStudyHref?: string;
  clamp?: boolean;
  tone?: "light" | "dark";
}

export function TestimonialCard({ testimonial: t, caseStudyHref, clamp, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <figure className={`flex h-full flex-col rounded-lg p-7 ${dark ? "bg-white/[0.06] text-white" : "bg-white text-ink shadow-soft"}`}>
      <div className={`flex items-center justify-between text-sm ${dark ? "text-white/60" : "text-muted"}`}>
        <span className="text-[#e3a72f]" role="img" aria-label="Rated 5 out of 5">
          ★★★★★
        </span>
        {t.source === "google" ? (
          <span className="inline-flex items-center gap-1.5">
            <GoogleIcon className="size-3.5" /> Google review
          </span>
        ) : t.treatment ? (
          <span>{t.treatment}</span>
        ) : null}
      </div>
      <blockquote className={`mt-5 flex-1 ${clamp ? "line-clamp-6" : ""}`}>
        <p className={`text-[1.0625rem] leading-relaxed ${dark ? "text-white/90" : "text-ink"}`}>“{t.quote}”</p>
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3">
        {t.image ? <Image src={t.image} alt="" width={44} height={44} className="size-11 rounded-full object-cover object-top" /> : null}
        <div className="min-w-0 flex-1">
          <p className="text-[0.9375rem] font-semibold">{t.name}</p>
          <p className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>
            {t.country}
            {t.date ? `, ${t.date}` : ""}
          </p>
        </div>
        {caseStudyHref ? (
          <Link href={caseStudyHref} className={`inline-flex items-center gap-1 text-sm font-medium ${dark ? "text-white" : "text-accent hover:text-petrol"}`}>
            Read story <Icon name="arrow" className="size-4" />
          </Link>
        ) : null}
      </figcaption>
    </figure>
  );
}
