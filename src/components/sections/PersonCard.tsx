import Image from "next/image";
import Link from "next/link";
import type { Person } from "@/content/types";
import { Icon } from "@/components/ui/Icon";

export function PersonCard({ person, href, size = "lg" }: { person: Person; href?: string; size?: "lg" | "sm" }) {
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden rounded-sm bg-sand ${size === "lg" ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
        <Image
          src={person.image}
          alt={`${person.name}, ${person.role} at Navident Clinic`}
          fill
          sizes={size === "lg" ? "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" : "(min-width: 1024px) 16vw, 45vw"}
          className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <h3 className={size === "lg" ? "display-sm text-ink" : "text-base font-medium text-ink"}>
            {href ? (
              <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                {person.name}
              </Link>
            ) : (
              person.name
            )}
          </h3>
          <p className={`mt-1 text-subtle ${size === "lg" ? "text-sm" : "text-xs"}`}>{person.role}</p>
          {person.focus && size === "lg" ? <p className="mt-2 text-xs tracking-wide text-brand-700">{person.focus.join(" · ")}</p> : null}
        </div>
        {href ? (
          <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:border-brand-800 group-hover:bg-brand-800 group-hover:text-white">
            <Icon name="arrowUpRight" className="size-4" />
          </span>
        ) : null}
      </div>
    </article>
  );
}
