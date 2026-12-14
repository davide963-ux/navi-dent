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
      <div className="divide-y divide-line border-y border-ink">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
              <span className="text-lg leading-snug font-light tracking-[-0.01em] text-ink md:text-[1.3125rem]">
                {item.q}
              </span>
              <span className="mt-1 flex size-6 shrink-0 items-center justify-center text-ink transition-transform duration-300 group-open:rotate-45">
                <Icon name="plus" className="size-4" />
              </span>
            </summary>
            <div className="max-w-3xl pr-14 pb-7 text-[0.9375rem] leading-relaxed text-muted">
              <p>{item.a}</p>
              {item.sourceHref ? (
                <Link href={item.sourceHref} className="mt-3 inline-block font-mono text-[0.6875rem] text-ink uppercase underline-offset-4 hover:underline">
                  Source article →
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
