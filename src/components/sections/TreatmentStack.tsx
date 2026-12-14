import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";

export interface StackItem {
  slug: string;
  name: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  price: string;
  href: string;
  contactHref: string;
}

/**
 * Treatments as sticky panels that stack as the visitor scrolls. Pure CSS
 * (position: sticky); no scroll hijacking, and it degrades to a plain list.
 */
export function TreatmentStack({ items }: { items: StackItem[] }) {
  return (
    <ol className="relative">
      {items.map((t, i) => {
        const dark = i % 3 === 2;
        return (
          <li
            key={t.slug}
            className="mb-6 last:mb-0 md:sticky"
            style={{ top: `calc(5.5rem + ${i} * 1.25rem)` }}
          >
            <article
              className={`grid overflow-hidden rounded-xl shadow-lift md:min-h-[min(36rem,72vh)] md:grid-cols-2 ${
                dark ? "bg-petrol text-white" : i % 3 === 1 ? "bg-bone text-ink" : "bg-white text-ink"
              }`}
            >
              <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
                <div>
                  <p className={`text-sm font-medium ${dark ? "text-adriatic" : "text-accent"}`}>{t.price}</p>
                  <h3 className="display-md mt-3">
                    <Link href={t.href} className="hover:underline hover:decoration-2 hover:underline-offset-8">
                      {t.name}
                    </Link>
                  </h3>
                  <p className={`mt-5 max-w-md leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{t.summary}</p>
                  <ul className="mt-7 space-y-2.5">
                    {t.highlights.map((h) => (
                      <li key={h} className={`flex items-start gap-3 text-[0.9375rem] ${dark ? "text-white/90" : "text-ink"}`}>
                        <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${dark ? "text-adriatic" : "text-accent"}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href={t.href} variant={dark ? "light" : "primary"} arrow>
                    Explore {t.name}
                  </ButtonLink>
                  <ButtonLink href={t.contactHref} variant={dark ? "outline-light" : "outline"}>
                    Get a quote
                  </ButtonLink>
                </div>
              </div>
              <div className="relative order-first min-h-64 md:order-none md:m-3 md:ml-0 md:min-h-0 md:overflow-hidden md:rounded-lg">
                <Image src={t.image} alt={t.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
