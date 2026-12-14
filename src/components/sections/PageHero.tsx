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

/** Inner-page hero: oversized title on the grid, optional full-bleed image band below. */
export function PageHero({ eyebrow, title, lead, crumbs, image, actions, aside }: Props) {
  return (
    <section className="bg-white pt-28 lg:pt-36">
      <div className="container-x">
        <div className="flex items-center justify-between gap-6 border-b border-line pb-5">
          <Breadcrumbs items={crumbs} />
          {eyebrow ? <p className="eyebrow hidden sm:block">{eyebrow}</p> : null}
        </div>
        <div className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <Reveal className="lg:col-span-8">
            <h1 className="display-xl text-balance text-ink">{title}</h1>
          </Reveal>
          {lead || actions || aside ? (
            <Reveal delay={120} className="flex flex-col justify-end gap-8 lg:col-span-4">
              {lead ? <div className="lead text-pretty">{lead}</div> : null}
              {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
              {aside}
            </Reveal>
          ) : null}
        </div>
      </div>
      {image ? (
        <Reveal variant="image" className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-bone md:aspect-[21/8]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: image.position ?? "center" }}
          />
        </Reveal>
      ) : null}
    </section>
  );
}
