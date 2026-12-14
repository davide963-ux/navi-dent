import type { PriceItem } from "@/content/types";

export function PriceList({ items }: { items: PriceItem[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div key={item.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <dt>
            <span className="text-base font-medium text-ink">{item.name}</span>
            {item.note ? <span className="mt-0.5 block text-xs text-subtle">{item.note}</span> : null}
          </dt>
          <dd className="font-display text-2xl whitespace-nowrap text-brand-800 tabular-nums">{item.range}</dd>
        </div>
      ))}
    </dl>
  );
}
