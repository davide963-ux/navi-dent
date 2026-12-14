import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

interface FaqItem {
  q: string;
  a: string;
  sourceHref?: string;
}

/** Accessible accordion built on <details>; works without JavaScript. */
export function Faq({ items, withSchema = true }: { items: FaqItem[]; withSchema?: boolean }) {
  if (!items.length) return null;
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
              <span className="font-display text-xl leading-snug text-ink transition-colors group-hover:text-brand-800 md:text-[1.375rem]">
                {item.q}
              </span>
              <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-brand-800 transition-all group-open:rotate-45 group-open:border-brand-800 group-open:bg-brand-800 group-open:text-white">
                <Icon name="plus" className="size-4" />
              </span>
            </summary>
            <div className="max-w-3xl pr-14 pb-7 text-[0.9375rem] leading-relaxed text-muted">
              <p>{item.a}</p>
              {item.sourceHref ? (
                <Link href={item.sourceHref} className="mt-3 inline-block text-xs font-medium text-brand-800 underline-offset-4 hover:underline">
                  Read the full article
                </Link>
              ) : null}
            </div>
          </details>
        ))}
      </div>
      {withSchema ? <JsonLd data={faqSchema(items)} /> : null}
    </>
  );
}
