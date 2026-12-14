"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export interface TreatmentIndexItem {
  slug: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  price: string;
  href: string;
}

/**
 * Editorial treatment index: numbered rows on the left, a sticky preview
 * image on the right that follows hover/focus (desktop). On small screens
 * each row carries its own thumbnail.
 */
export function TreatmentIndex({ items }: { items: TreatmentIndexItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <ol className="border-t border-line lg:col-span-7">
        {items.map((t, i) => (
          <li key={t.slug} className="border-b border-line">
            <Link
              href={t.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 py-6 md:grid-cols-[3.5rem_1fr_auto] md:py-8"
            >
              <span className={`pt-1.5 font-mono text-xs transition-colors ${active === i ? "text-ink" : "text-subtle"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-[1.625rem] leading-tight font-light tracking-[-0.03em] transition-colors md:text-[2.25rem] ${
                    active === i ? "text-ink" : "text-ink lg:text-ink/40 lg:group-hover:text-ink"
                  }`}
                >
                  {t.name}
                </span>
                <span className="mt-2 block max-w-lg text-sm leading-relaxed text-muted lg:hidden">{t.summary}</span>
                <span
                  className={`mt-3 hidden max-w-lg overflow-hidden text-sm leading-relaxed text-muted transition-all duration-500 lg:block ${
                    active === i ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {t.summary}
                </span>
              </span>
              <span className="flex flex-col items-end gap-3 pt-1.5">
                <span className="font-mono text-[0.75rem] whitespace-nowrap text-ink uppercase">{t.price}</span>
                <Icon
                  name="arrowUpRight"
                  className={`size-5 transition-all duration-300 ${active === i ? "text-ink" : "text-subtle"} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
                />
              </span>
              <span className="relative col-span-3 mt-5 block aspect-[16/10] overflow-hidden bg-bone lg:hidden">
                <Image src={t.image} alt={t.imageAlt} fill sizes="100vw" className="object-cover" />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-bone">
          {items.map((t, i) => (
            <Image
              key={t.slug}
              src={t.image}
              alt={i === active ? t.imageAlt : ""}
              aria-hidden={i !== active}
              fill
              sizes="40vw"
              className={`object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] ${
                i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
              }`}
            />
          ))}
          <span className="absolute bottom-4 left-4 bg-white px-3 py-1.5 font-mono text-[0.6875rem] text-ink uppercase">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
