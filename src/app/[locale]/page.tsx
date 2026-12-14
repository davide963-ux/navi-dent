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
import { GoogleIcon, Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { TreatmentIndex } from "@/components/sections/TreatmentIndex";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { PersonCard } from "@/components/sections/PersonCard";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBanner } from "@/components/sections/CtaBanner";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { home } = getContent(locale).pages;
  return pageMetadata({ locale, path: "/", title: home.seo.title, description: home.seo.description, absoluteTitle: true });
}

const meta = "font-mono text-[0.6875rem] tracking-[0.06em] uppercase";

export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const c = getContent(locale);
  const { home, reasons, stats, journey, about } = c.pages;
  const contact = lp(locale, routes.contact);
  const stories = c.patientStories.filter((s) => s.image);
  const latest = getPostsBySlugs(locale, c.posts.filter((p) => p.category !== "Patient Stories").slice(0, 3).map((p) => p.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
        <Image src="/images/hero-poster.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover grayscale-[35%]" />
        <div className="absolute inset-0 -z-10 grayscale-[35%]">
          <HeroVideo src="/media/hero.mp4" poster="/images/hero-poster.jpg" />
        </div>
        <div className="absolute inset-0 -z-10 bg-ink/55" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

        <div className="container-x flex flex-1 flex-col justify-end pt-32 pb-10 lg:pb-14">
          <Reveal>
            <p className={`${meta} text-white/60`}>{home.hero.eyebrow}</p>
            <h1 className="display-xl mt-6 max-w-[14ch] text-balance">{home.hero.title}</h1>
          </Reveal>

          <Reveal delay={200} className="mt-12 grid gap-10 border-t border-white/20 pt-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="max-w-md text-[1.0625rem] leading-relaxed text-white/75">{home.hero.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={contact} variant="light" arrow>
                  Book Consultation
                </ButtonLink>
                <ButtonLink href={whatsappHref(whatsappMessages.general)} variant="outline-light" icon="whatsapp">
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
            <dl className={`grid grid-cols-2 gap-6 self-end sm:grid-cols-3 lg:col-span-6 lg:col-start-7 ${meta}`}>
              <div>
                <dt className="text-white/45">Average savings</dt>
                <dd className="mt-2 text-white">70% vs US/EU</dd>
              </div>
              <div>
                <dt className="text-white/45">Location</dt>
                <dd className="mt-2 text-white">Rruga Don Bosco, Tirana</dd>
              </div>
              <div>
                <dt className="text-white/45">Open</dt>
                <dd className="mt-2 text-white">Mon–Fri 08–19 · Sat 08–12</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Facts */}
      <section aria-labelledby="facts-heading" className="border-b border-line">
        <h2 id="facts-heading" className="sr-only">
          Navident in figures
        </h2>
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 60}
              className={`border-line py-10 lg:py-14 ${i % 2 ? "border-l pl-5 lg:pl-8" : "pr-5"} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <p className="text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-light tracking-[-0.05em] text-ink tabular-nums">
                {s.prefix}
                {s.value}
                {s.suffix}
              </p>
              <p className={`${meta} mt-4 text-subtle`}>{s.label}</p>
            </Reveal>
          ))}
        </div>
        <div className="border-t border-line">
          <div className={`container-x flex flex-col gap-3 py-5 text-subtle md:flex-row md:justify-between ${meta}`}>
            <p>
              Patients from <span className="text-ink">{about.countries.join(" / ")}</span>
            </p>
            <p>
              Materials <span className="text-ink">{about.brands.join(" / ")}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 01 Treatments */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Treatments"
            title="Comprehensive dental care with transparent pricing."
            text="From a single implant to a complete smile makeover — every treatment is planned in advance and quoted in writing in EUR."
          />
          <div className="mt-16 lg:mt-20">
            <TreatmentIndex
              items={c.treatments.map((t) => ({
                slug: t.slug,
                name: t.name,
                summary: t.summary,
                image: t.image,
                imageAlt: t.imageAlt,
                price: `From ${formatEuro(t.startingPrice)}`,
                href: lp(locale, routes.treatment(t.slug)),
              }))}
            />
          </div>
          <div className="mt-10 flex justify-end">
            <ButtonLink href={lp(locale, routes.treatments)} variant="outline" arrow>
              All treatments &amp; prices
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 02 Patient transformations */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-x">
          <SectionHeading
            index="02"
            eyebrow="Patient Transformations"
            title="Case study results from international clientele."
            action={
              <ButtonLink href={lp(locale, routes.gallery)} variant="outline" arrow>
                View Gallery
              </ButtonLink>
            }
          />
          <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {stories.map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <Link href={lp(locale, routes.post(s.caseStudy!))} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-bone">
                    <Image
                      src={s.image!}
                      alt={`${s.name}, Navident patient from ${s.country}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-ink pt-4">
                    <div>
                      <p className="text-[1.375rem] font-light tracking-[-0.02em] text-ink">{s.name}</p>
                      <p className={`${meta} mt-1 text-subtle`}>
                        {s.treatment} · {s.country}
                      </p>
                    </div>
                    <Icon name="arrowUpRight" className="mt-1 size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">“{s.quote}”</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Why Navident */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading index="03" eyebrow="Why Navident" title="One team, one standard, under one roof." />
          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal variant="image" className="relative aspect-[4/5] overflow-hidden bg-bone lg:col-span-3 lg:aspect-auto">
              <Image
                src="/images/clinic/lab-technician.jpg"
                alt="Dental technician hand-finishing a crown and bridge under a magnifier"
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <ol className="grid gap-x-8 sm:grid-cols-2 lg:col-span-9">
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={(i % 2) * 80} className="border-t border-ink py-8">
                  <div className="flex gap-6">
                    <span className={`${meta} pt-1.5 text-subtle`}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-[1.375rem] font-light tracking-[-0.02em] text-ink">{r.title}</h3>
                      <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted">{r.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 04 Team */}
      <section className="border-t border-line">
        <Reveal variant="image" className="relative aspect-[16/10] w-full overflow-hidden bg-bone md:aspect-[21/8]">
          <Image src="/images/team/clinical-team.jpg" alt="The Navident clinical team in the clinic hallway" fill sizes="100vw" className="object-cover object-[50%_35%]" />
        </Reveal>
        <div className="container-x section-y">
          <SectionHeading
            index="04"
            eyebrow={home.team.eyebrow}
            title={home.team.title}
            text={home.team.text}
            action={
              <ButtonLink href={lp(locale, routes.doctors)} variant="outline" arrow>
                Meet The Team
              </ButtonLink>
            }
          />
          <div className="mt-16 grid gap-8 sm:grid-cols-3 lg:ml-[25%]">
            {c.doctors.map((d, i) => (
              <Reveal key={d.slug} delay={i * 80}>
                <PersonCard person={d} href={lp(locale, routes.doctor(d.slug!))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 Reviews */}
      <section className="section-y bg-ink text-white">
        <div className="container-x">
          <SectionHeading
            tone="light"
            index="05"
            eyebrow="Patient Reviews"
            title="What our patients say on Google."
            text="Verified reviews from international patients."
            action={
              <ButtonLink href={site.maps.place} variant="outline-light" arrow>
                <span className="inline-flex items-center gap-2">
                  <GoogleIcon className="size-4" /> All reviews
                </span>
              </ButtonLink>
            }
          />
          <div className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {c.googleReviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <TestimonialCard testimonial={r} tone="dark" />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 border-t border-white/15 pt-6">
            <Link href={lp(locale, routes.testimonials)} className={`${meta} text-white/70 hover:text-white`}>
              Read detailed patient stories →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 06 Journey */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading index="06" eyebrow="How it works" title="Your treatment journey." text="A clear plan, a fixed price, and a team that coordinates every step." />
          <ol className="mt-16 grid gap-x-8 sm:grid-cols-2 lg:ml-[25%] lg:grid-cols-4">
            {journey.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 80} className="border-t border-ink py-6">
                <span className={`${meta} text-subtle`}>Step {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[1.25rem] leading-snug font-light tracking-[-0.02em] text-ink">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12 lg:ml-[25%]">
            <ButtonLink href={contact} arrow>
              Start with a free consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* 07 Tirana */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-x">
          <SectionHeading index="07" eyebrow={home.tirana.eyebrow} title={home.tirana.title} text={home.tirana.text} />
          <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {home.tirana.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="relative aspect-[4/5] overflow-hidden bg-bone">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 border-t border-ink pt-4 text-[1.25rem] font-light tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>

          {/* Italy consultations */}
          <Reveal className="mt-20 grid gap-10 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-8">
            <p className="eyebrow lg:col-span-3">{home.italy.eyebrow}</p>
            <div className="lg:col-span-5">
              <h3 className="display-md text-ink">{home.italy.title}</h3>
              <p className="mt-5 leading-relaxed text-muted">{home.italy.text}</p>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-4">
              <div>
                <p className={`${meta} text-subtle`}>Recent stops</p>
                <p className="mt-2 text-lg text-ink">{home.italy.stops.join(" · ")}</p>
                <p className="mt-2 text-sm text-muted">{home.italy.stopsNote}</p>
              </div>
              <p className="text-sm text-muted">{home.italy.datesText}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={contact} arrow>
                  Request Visit Dates
                </ButtonLink>
                <ButtonLink href={whatsappHref(whatsappMessages.italyVisits)} variant="whatsapp" icon="whatsapp">
                  Ask on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 Journal */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            index="08"
            eyebrow="Journal"
            title="Insights & stories."
            size="md"
            action={
              <ButtonLink href={lp(locale, routes.blog)} variant="outline" arrow>
                All articles
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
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
