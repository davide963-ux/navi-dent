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
  /** Unused; kept for API compatibility. */
  index?: number;
}

export function TreatmentCard({ treatment: t, href, contactHref, priority, variant = "default" }: Props) {
  const compact = variant === "compact";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-soft transition-shadow duration-500 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-bone">
        <Image
          src={t.image}
          alt={t.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-petrol backdrop-blur">
          From {formatEuro(t.startingPrice)}
          {t.priceUnit ? ` ${t.priceUnit}` : ""}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="flex items-start justify-between gap-4 text-xl font-semibold text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {t.name}
          </Link>
          <Icon name="arrowUpRight" className="mt-1 size-5 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </h3>
        {!compact ? <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{t.summary}</p> : null}
        {contactHref ? (
          <div className="mt-auto pt-6">
            <Link href={contactHref} className="relative z-10 text-sm font-medium text-accent hover:text-petrol">
              Request a consultation
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
