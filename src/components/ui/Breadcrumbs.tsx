import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export interface Crumb {
  name: string;
  href: string;
}

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-2 text-xs tracking-wide ${light ? "text-white/60" : "text-subtle"}`}>
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={light ? "text-white" : "text-ink"}>
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className={light ? "hover:text-white" : "hover:text-brand-800"}>
                      {item.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items.map((i) => ({ name: i.name, path: i.href })))} />
    </>
  );
}
