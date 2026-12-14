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
}

export function TreatmentCard({ treatment: t, href, contactHref, priority, variant = "default" }: Props) {
  const compact = variant === "compact";
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
        <Image
          src={t.image}
          alt={t.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent" />
        <span className="absolute right-5 bottom-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-brand-900 backdrop-blur">
          From {formatEuro(t.startingPrice)}
          {t.priceUnit ? <span className="text-subtle"> {t.priceUnit}</span> : null}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <h3 className="display-sm text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {t.name}
          </Link>
        </h3>
        {!compact ? <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{t.summary}</p> : null}
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-800">
            Learn more
            <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          {contactHref ? (
            <Link
              href={contactHref}
              className="relative z-10 text-xs font-medium tracking-wide text-subtle underline-offset-4 hover:text-brand-800 hover:underline"
            >
              Request consultation
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
