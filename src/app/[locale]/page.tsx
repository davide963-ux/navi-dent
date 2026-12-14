import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { getContent, getPostsBySlugs } from "@/content";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { formatEuro } from "@/lib/format";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Hero } from "@/components/sections/Hero";
import { TreatmentStack } from "@/components/sections/TreatmentStack";
import { ReviewCarousel } from "@/components/sections/ReviewCarousel";
import { PersonCard } from "@/components/sections/PersonCard";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ImplantTeardown } from "@/components/implant/ImplantTeardown";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { home } = getContent(locale).pages;
  return pageMetadata({ locale, path: "/", title: home.seo.title, description: home.seo.description, absoluteTitle: true });
}

export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const c = getContent(locale);
  const { home, reasons, stats, journey, about } = c.pages;
  const contact = lp(locale, routes.contact);
  const stories = c.patientStories.filter((s) => s.image);
  const latest = getPostsBySlugs(locale, c.posts.filter((p) => p.category !== "Patient Stories").slice(0, 3).map((p) => p.slug));

  return (
    <>
      <Hero
        lines={["Premium dental", "care in Albania"]}
        text={home.hero.text}
        contactHref={contact}
        whatsappHref={whatsappHref(whatsappMessages.general)}
        facts={[
          { label: "Average savings", value: "70% vs US/EU" },
          { label: "Where", value: "Rruga Don Bosco, Tirana" },
          { label: "Open", value: "Mon–Sat from 08:00" },
        ]}
      />

      {/* Introduction & facts */}
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="display-md max-w-3xl text-balance text-ink">
              European-level dentistry in the heart of Tirana since {site.foundedYear}, with our own laboratory and a team that speaks English and Italian.
            </p>
            <p className="lead mt-8 max-w-xl">
              Each year we welcome hundreds of patients from {about.countries.slice(0, -1).join(", ")} and {about.countries.at(-1)}.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="mt-1 text-[2.25rem] leading-none font-medium tracking-[-0.03em] text-petrol" style={{ fontVariationSettings: '"wdth" 82' }}>
                    {s.prefix === "Est. " ? s.value : `${s.prefix}${s.value}${s.suffix}`}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-muted">Materials from {about.brands.join(", ")}.</p>
          </Reveal>
        </div>
      </section>

      {/* Treatments */}
      <section className="bg-paper pt-[clamp(4.5rem,9vw,8rem)] pb-[clamp(3rem,6vw,5rem)]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Treatments and prices"
            title="Every treatment planned in advance and quoted in writing."
            action={
              <ButtonLink href={lp(locale, routes.treatments)} variant="outline" arrow>
                Compare all treatments
              </ButtonLink>
            }
          />
          <div className="mt-14">
            <TreatmentStack
              items={c.treatments.map((t) => ({
                slug: t.slug,
                name: t.name,
                summary: t.summary,
                highlights: t.benefits.slice(0, 3),
                image: t.image,
                imageAlt: t.imageAlt,
                price: `From ${formatEuro(t.startingPrice)}${t.priceUnit ? ` ${t.priceUnit}` : ""}`,
                href: lp(locale, routes.treatment(t.slug)),
                contactHref: `${contact}?treatment=${t.slug}`,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Implant teardown (3D, scroll-driven) */}
      <div className="bg-paper">
        <ImplantTeardown
          parts={home.teardown.parts}
          title={home.teardown.title}
          intro={home.teardown.intro}
          treatmentHref={lp(locale, routes.treatment("dental-implants"))}
          priceLabel={`from ${formatEuro(c.treatments.find((t) => t.slug === "dental-implants")!.startingPrice)}`}
          contactHref={`${contact}?treatment=dental-implants`}
        />
      </div>

      {/* Patient stories */}
      <section className="section-y overflow-hidden">
        <div className="container-x">
          <SectionHeading
            eyebrow="Patient transformations"
            title="Patients who travelled to us, in their own words."
            action={
              <ButtonLink href={lp(locale, routes.gallery)} variant="outline" arrow>
                See the gallery
              </ButtonLink>
            }
          />
        </div>
        <div className="container-x mt-14">
          <ul className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {stories.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 90} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
                <Link href={lp(locale, routes.post(s.caseStudy!))} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-bone">
                    <Image
                      src={s.image!}
                      alt={`${s.name}, Navident patient from ${s.country}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, 80vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-petrol backdrop-blur">{s.treatment}</span>
                  </div>
                  <p className="mt-5 text-lg font-semibold text-ink">
                    {s.name} <span className="font-normal text-muted">from {s.country}</span>
                  </p>
                  <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">“{s.quote}”</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:text-petrol">
                    Read {s.name.split(" ")[0]}’s story <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Navident */}
      <section className="px-3 sm:px-5">
        <div className="overflow-hidden rounded-xl bg-bone">
          <div className="grid lg:grid-cols-2">
            <Reveal variant="image" className="relative min-h-80 lg:min-h-full">
              <Image
                src="/images/clinic/lab-technician.jpg"
                alt="Dental technician hand-finishing a crown and bridge under a magnifier"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <div className="p-8 sm:p-12 lg:p-16">
              <SectionHeading eyebrow="Why Navident" title="One team, one standard, under one roof." size="md" />
              <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {reasons.map((r, i) => (
                  <Reveal as="li" key={r.title} delay={(i % 2) * 80}>
                    <h3 className="text-lg font-semibold text-petrol">{r.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{r.text}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={home.team.eyebrow}
            title={home.team.title}
            text={home.team.text}
            action={
              <ButtonLink href={lp(locale, routes.doctors)} variant="outline" arrow>
                Meet the whole team
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-6 lg:aspect-auto">
              <Image src="/images/team/clinical-team.jpg" alt="The Navident clinical team in the clinic hallway" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_30%]" />
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-6">
              {c.doctors.map((d, i) => (
                <Reveal key={d.slug} delay={i * 90}>
                  <PersonCard person={d} href={lp(locale, routes.doctor(d.slug!))} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-3 sm:px-5">
        <div className="rounded-xl bg-petrol py-[clamp(4rem,8vw,7rem)]">
          <div className="container-x">
            <p className="eyebrow !text-adriatic">What our patients say on Google</p>
            <div className="mt-8">
              <ReviewCarousel reviews={c.googleReviews} allReviewsHref={site.maps.place} />
            </div>
          </div>
        </div>
      </section>

      {/* Journey — a real sequence, so it is numbered */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Your treatment journey." text="A clear plan, a fixed price, and a team that coordinates every step." />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span aria-hidden="true" className="absolute top-6 right-[12%] left-[3rem] hidden h-px bg-line lg:block" />
            {journey.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 110} className="relative">
                <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-petrol text-base font-semibold text-white">{i + 1}</span>
                <h3 className="mt-6 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14">
            <ButtonLink href={contact} arrow>
              Start with a free consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Tirana */}
      <section className="bg-paper section-y">
        <div className="container-x">
          <SectionHeading eyebrow={home.tirana.eyebrow} title={home.tirana.title} text={home.tirana.text} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.tirana.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-bone">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 grid gap-8 rounded-xl bg-white p-8 shadow-soft sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">{home.italy.eyebrow}</p>
              <h3 className="display-md mt-4 text-ink">{home.italy.title}</h3>
              <p className="mt-5 max-w-xl leading-relaxed text-muted">{home.italy.text}</p>
              <p className="mt-5 text-[0.9375rem] text-ink">
                Recently in <strong className="font-semibold">{home.italy.stops.join(" and ")}</strong>. {home.italy.stopsNote}
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
              <p className="text-[0.9375rem] text-muted">{home.italy.datesText}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={contact} arrow>
                  Request visit dates
                </ButtonLink>
                <ButtonLink href={whatsappHref(whatsappMessages.italyVisits)} variant="whatsapp" icon="whatsapp">
                  Ask on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Journal"
            title="Guides for planning treatment in Albania."
            size="md"
            action={
              <ButtonLink href={lp(locale, routes.blog)} variant="outline" arrow>
                Read the journal
              </ButtonLink>
            }
          />
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <PostCard post={p} href={lp(locale, routes.post(p.slug))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title={home.finalCta.title} text={home.finalCta.text} contactHref={contact} whatsappText={whatsappMessages.general} />
    </>
  );
}
