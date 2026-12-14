import Image from "next/image";
import Link from "next/link";
import type { Person } from "@/content/types";
import { Icon } from "@/components/ui/Icon";

export function PersonCard({ person, href, size = "lg", tone = "light" }: { person: Person; href?: string; size?: "lg" | "sm"; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden rounded-lg bg-bone ${size === "lg" ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
        <Image
          src={person.image}
          alt={`${person.name}, ${person.role} at Navident Clinic`}
          fill
          sizes={size === "lg" ? "(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw" : "(min-width: 1024px) 16vw, 45vw"}
          className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        {href ? (
          <span className="absolute right-3 bottom-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-petrol opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Icon name="arrowUpRight" className="size-4" />
          </span>
        ) : null}
      </div>
      <h3 className={`mt-4 ${size === "lg" ? "text-lg font-semibold" : "text-[0.9375rem] font-semibold"} ${dark ? "text-white" : "text-ink"}`}>
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {person.name}
          </Link>
        ) : (
          person.name
        )}
      </h3>
      <p className={`mt-0.5 text-sm ${dark ? "text-white/60" : "text-muted"}`}>{person.role}</p>
    </article>
  );
}
