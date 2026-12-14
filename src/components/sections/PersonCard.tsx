import Image from "next/image";
import Link from "next/link";
import type { Person } from "@/content/types";
import { Icon } from "@/components/ui/Icon";

export function PersonCard({ person, href, size = "lg", tone = "light" }: { person: Person; href?: string; size?: "lg" | "sm"; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden bg-bone ${size === "lg" ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
        <Image
          src={person.image}
          alt={`${person.name}, ${person.role} at Navident Clinic`}
          fill
          sizes={size === "lg" ? "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" : "(min-width: 1024px) 16vw, 45vw"}
          className="object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
        />
      </div>
      <div className={`mt-4 flex items-start justify-between gap-4 border-t pt-4 ${dark ? "border-white/20" : "border-ink"}`}>
        <div>
          <h3 className={`${size === "lg" ? "text-[1.375rem] font-light tracking-[-0.02em]" : "text-sm font-medium"} ${dark ? "text-white" : "text-ink"}`}>
            {href ? (
              <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                {person.name}
              </Link>
            ) : (
              person.name
            )}
          </h3>
          <p className={`mt-1 font-mono text-[0.6875rem] uppercase ${dark ? "text-white/50" : "text-subtle"}`}>{person.role}</p>
        </div>
        {href ? <Icon name="arrowUpRight" className={`mt-1 size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${dark ? "text-white" : "text-ink"}`} /> : null}
      </div>
    </article>
  );
}
