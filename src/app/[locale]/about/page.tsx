import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getContent } from "@/content";
import { whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { about } = getContent(locale).pages;
  return pageMetadata({ locale, path: routes.about, title: about.seo.title, description: about.seo.description, absoluteTitle: true });
}

export default async function AboutPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { about, reasons } = getContent(locale).pages;

  const explore = [
    { icon: "target" as const, label: "Meet Our Doctors", href: routes.doctors },
    { icon: "expand" as const, label: "View Patient Results", href: routes.gallery },
    { icon: "quote" as const, label: "Read Patient Stories", href: routes.testimonials },
  ];

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={about.title}
        lead={about.lead}
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "About", href: lp(locale, routes.about) },
        ]}
        image={{ src: "/images/clinic/staff-team.jpg", alt: "Navident staff team at the clinic", position: "50% 30%" }}
      />

      {/* Mission */}
      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our Mission" title="European-level dental care in the heart of Tirana" />
            <Reveal delay={100} className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line">
              <div className="bg-white p-6">
                <p className="font-display text-4xl text-brand-800">2015</p>
                <p className="mt-2 text-sm text-muted">Founded in Tirana</p>
              </div>
              <div className="bg-white p-6">
                <p className="font-display text-4xl text-brand-800">
                  <span className="text-xl">up to </span>70%
                </p>
                <p className="mt-2 text-sm text-muted">Lower than Western European prices</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={150} className="space-y-6 text-lg leading-[1.8] text-muted lg:col-span-6 lg:col-start-7">
            {about.mission.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-2">
              {about.countries.map((c) => (
                <li key={c} className="rounded-full border border-line px-4 py-1.5 text-sm text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Approach & in-house lab */}
      <section className="section-y bg-ivory">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          <Reveal variant="image" className="relative aspect-[4/5] overflow-hidden rounded-sm lg:col-span-5">
            <Image src="/images/clinic/lab-technician.jpg" alt="Dental technician hand-finishing a crown and bridge under a magnifier" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="In-house Laboratory" title="Every stage, under one roof" text={about.lab} />
            <Reveal delay={100} className="mt-10">
              <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-subtle uppercase">Materials & brands</p>
              <ul className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-line bg-line">
                {about.brands.map((b) => (
                  <li key={b} className="bg-white px-4 py-6 text-center font-display text-lg text-ink">
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Technology & Equipment" title="Our approach to dentistry" text="Digital planning, guided precision and an in-house lab — so every treatment is predictable from the first consultation." />
          <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {about.technology.map((t, i) => (
              <Reveal key={t.title} delay={i * 80} className="bg-white p-8">
                <span className="font-display text-sm text-brand-700">0{i + 1}</span>
                <h3 className="display-sm mt-4 text-ink">{t.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{t.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {["equipment-1", "equipment-3", "equipment-4", "patient-care-2"].map((n, i) => (
              <Reveal key={n} variant="image" delay={i * 80} className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <Image src={`/images/clinic/${n}.jpg`} alt="State-of-the-art dental equipment and technology at Navident" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </Reveal>
            ))}
          </div>
          <p className="mt-8">
            <Link href={lp(locale, routes.clinic)} className="link-underline inline-flex items-center gap-2 text-sm font-medium text-brand-800">
              Take a virtual tour of the clinic <Icon name="arrow" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* International patients */}
      <section className="section-y bg-brand-950 text-white">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading tone="light" eyebrow="International Patients" title="Care designed around your trip" />
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 60} className="border-t border-white/15 pt-6">
                <h3 className="font-display text-xl">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Albania */}
      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={about.whyAlbania.lead} title={about.whyAlbania.title} />
            <Reveal delay={100} className="mt-8 space-y-5 text-[1.0625rem] leading-[1.8] text-muted">
              {about.whyAlbania.paragraphs.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={150} className="mt-10">
              <ButtonLink href={lp(locale, routes.post("dental-tourism-albania-complete-guide"))} variant="outline" arrow>
                Dental tourism in Albania: the guide
              </ButtonLink>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:col-start-8">
            <Reveal variant="image" className="relative col-span-2 aspect-[16/11] overflow-hidden rounded-sm">
              <Image src="/images/tirana/skanderbeg.jpg" alt="Skanderbeg Square in Tirana at dusk" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal variant="image" delay={100} className="relative aspect-square overflow-hidden rounded-sm">
              <Image src="/images/tirana/coast.jpg" alt="Turquoise water on the Albanian coast" fill sizes="20vw" className="object-cover" />
            </Reveal>
            <Reveal variant="image" delay={200} className="relative aspect-square overflow-hidden rounded-sm">
              <Image src="/images/tirana/food.jpg" alt="Mediterranean dishes on a table" fill sizes="20vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="border-y border-line">
        <ul className="container-x grid md:grid-cols-3">
          {explore.map((e, i) => (
            <li key={e.href} className={`border-line ${i ? "border-t md:border-t-0 md:border-l" : ""}`}>
              <Link href={lp(locale, e.href)} className="group flex items-center justify-between gap-4 px-0 py-10 md:px-10">
                <span className="font-display text-2xl text-ink group-hover:text-brand-800">{e.label}</span>
                <Icon name="arrow" className="size-5 text-brand-800 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner title="Begin your journey to a perfect smile." text="Receive a comprehensive treatment plan and cost estimate from our medical team based on global clinical standards." contactHref={lp(locale, routes.contact)} whatsappText={whatsappMessages.general} />
    </>
  );
}
