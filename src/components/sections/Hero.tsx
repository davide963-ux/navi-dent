import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroVideo, HeroVideoToggle } from "./HeroVideo";

interface Props {
  lines: string[];
  text: string;
  contactHref: string;
  whatsappHref: string;
  facts: { label: string; value: string }[];
}

/** Homepage hero. Motion is pure CSS (see globals.css "Hero") so it runs before hydration. */
export function Hero({ lines, text, contactHref, whatsappHref, facts }: Props) {
  return (
    <section className="p-2 sm:p-3">
      <div className="hero-frame relative isolate flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-xl bg-petrol-deep text-white sm:min-h-[calc(100svh-1.5rem)]">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <div className="hero-parallax absolute inset-0">
            <div className="hero-media absolute inset-0">
              <Image src="/images/hero-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
              <HeroVideo src="/media/hero.mp4" poster="/images/hero-poster.jpg" />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-petrol-deep via-petrol-deep/45 to-petrol-deep/25" />
        <HeroVideoToggle className="hero-fade absolute top-24 right-4 z-10 sm:right-6 lg:top-28" />

        <div className="container-x flex flex-1 flex-col justify-end pt-32 pb-8 lg:pb-12">
          <h1 className="display-xl max-w-[13ch]">
            {lines.map((line, i) => (
              <span key={line} className="hero-line">
                <span style={{ ["--i" as string]: i }}>{line}</span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="hero-fade lg:col-span-5" style={{ ["--d" as string]: "850ms" }}>
              <p className="max-w-md text-lg leading-relaxed text-white/80">{text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={contactHref} variant="light" arrow>
                  Book a free consultation
                </ButtonLink>
                <ButtonLink href={whatsappHref} variant="outline-light" icon="whatsapp">
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
            <dl
              className="hero-fade grid grid-cols-2 gap-x-6 gap-y-5 rounded-lg bg-white/10 p-5 backdrop-blur-md sm:grid-cols-3 lg:col-span-6 lg:col-start-7"
              style={{ ["--d" as string]: "1050ms" }}
            >
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs text-white/60">{f.label}</dt>
                  <dd className="mt-1 text-[0.9375rem] font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
