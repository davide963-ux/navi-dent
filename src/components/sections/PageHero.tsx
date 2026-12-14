import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  image?: { src: string; alt: string; position?: string };
  actions?: ReactNode;
  aside?: ReactNode;
}

/** Inner-page hero: editorial split layout with optional image. */
export function PageHero({ eyebrow, title, lead, crumbs, image, actions, aside }: Props) {
  return (
    <section className="relative overflow-hidden bg-ivory pt-28 lg:pt-36">
      <div className={`container-x grid gap-12 pb-16 lg:pb-24 ${image ? "lg:grid-cols-12 lg:items-end" : ""}`}>
        <div className={image ? "lg:col-span-7" : "max-w-4xl"}>
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="display-xl mt-6 text-balance text-ink">{title}</h1>
            {lead ? <div className="lead mt-8 max-w-2xl text-pretty">{lead}</div> : null}
            {actions ? <div className="mt-10 flex flex-wrap gap-3">{actions}</div> : null}
            {aside}
          </Reveal>
        </div>
        {image ? (
          <Reveal variant="image" delay={150} className="relative aspect-[4/5] overflow-hidden rounded-sm lg:col-span-5 lg:aspect-[4/5]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "center" }}
            />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
