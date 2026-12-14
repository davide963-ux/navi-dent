import Image from "next/image";
import Link from "next/link";
import type { Treatment } from "@/content/types";
import { formatEuro } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";

interface Props {
  treatment: Treatment;
  href: string;
  contactHref?: string;
  priority?: boolean;
  variant?: "default" | "compact";
  index?: number;
}

export function TreatmentCard({ treatment: t, href, contactHref, priority, variant = "default", index }: Props) {
  const compact = variant === "compact";
  return (
    <article className="group relative flex h-full flex-col border-t border-ink pt-4">
      <div className="mb-5 flex items-baseline justify-between font-mono text-[0.6875rem] uppercase">
        <span className="text-subtle">{typeof index === "number" ? String(index + 1).padStart(2, "0") : "Treatment"}</span>
        <span className="text-ink">
          From {formatEuro(t.startingPrice)}
          {t.priceUnit ? ` ${t.priceUnit}` : ""}
        </span>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden bg-bone">
        <Image
          src={t.image}
          alt={t.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover grayscale-[15%] transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <h3 className="flex items-start justify-between gap-4 text-[1.625rem] leading-tight font-light tracking-[-0.03em] text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {t.name}
          </Link>
          <Icon name="arrowUpRight" className="mt-1.5 size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </h3>
        {!compact ? <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{t.summary}</p> : null}
        {contactHref ? (
          <div className="mt-auto pt-6">
            <Link href={contactHref} className="relative z-10 font-mono text-[0.6875rem] tracking-[0.06em] text-muted uppercase underline-offset-4 hover:text-ink hover:underline">
              Request consultation →
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
