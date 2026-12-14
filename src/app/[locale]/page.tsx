import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { getContent, getPostsBySlugs } from "@/content";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon, GoogleIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { TreatmentCard } from "@/components/sections/TreatmentCard";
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

const reasonIcons = ["lab", "shield", "document", "target", "check", "chat"] as const;

export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const c = getContent(locale);
  const { home, reasons, stats, journey, about } = c.pages;
  const contact = lp(locale, routes.contact);
  const stories = c.patientStories.filter((s) => s.image);
  const latest = getPostsBySlugs(locale, c.posts.filter((p) => p.category !== "Patient Stories").slice(0, 3).map((p) => p.slug));

  return (
    <>
      {/* 1 · Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-brand-950 text-white">
        <Image src="/images/hero-poster.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10">
          <HeroVideo src="/media/hero.mp4" poster="/images/hero-poster.jpg" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-950/70 via-brand-950/40 to-brand-950/90" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/70 to-transparent" />

        <div className="container-x flex flex-1 flex-col justify-end pt-32 pb-14 lg:pb-20">
          <Reveal className="max-w-4xl">
            <p className="eyebrow !text-white/80">{home.hero.eyebrow}</p>
            <h1 className="display-xl mt-7 text-balance">
              Premium Dental Care <em className="font-light text-brand-300">in Albania</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">{home.hero.text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={contact} variant="light" arrow>
                Book Consultation
              </ButtonLink>
              <ButtonLink href={whatsappHref(whatsappMessages.general)} variant="outline-light" icon="whatsapp">
                Chat on WhatsApp
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={250} className="mt-16 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-5xl font-light">70%</span>
              <span className="text-sm leading-snug text-white/70">
                Average Cost Savings
                <br />
                vs US/EU
              </span>
            </div>
            <p className="flex items-center gap-3 text-sm text-white/70">
              <Icon name="calendar" className="size-5 text-brand-300" /> Free consultation &amp; written quote before you travel
            </p>
            <p className="flex items-center gap-3 text-sm text-white/70">
              <Icon name="plane" className="size-5 text-brand-300" /> Under 2 hours from most European cities
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2 · Trust indicators */}
      <section aria-labelledby="trust-heading" className="border-b border-line bg-white">
        <h2 id="trust-heading" className="sr-only">
          Navident in numbers
        </h2>
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className={`py-10 lg:py-14 ${i % 2 ? "pl-6 lg:pl-10" : "pr-6"} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${
                i > 0 ? "lg:border-l lg:border-line lg:pl-10" : ""
              } ${i === 1 ? "border-l border-line" : ""} ${i === 3 ? "border-l border-line" : ""}`}
            >
              <p className="font-display text-4xl font-light text-brand-800 md:text-5xl">
                <StatCounter value={s.value} prefix={s.prefix} suffix={s.suffix} animate={s.value < 1000} />
              </p>
              <p className="mt-3 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <div className="border-t border-line bg-ivory">
          <div className="container-x flex flex-col gap-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
            <p>
              <span className="font-medium text-ink">Trusted by patients from</span> {about.countries.join(" · ")}
            </p>
            <p>
              <span className="font-medium text-ink">Materials by</span> {about.brands.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* 3 · Treatments */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Treatments"
            title={
              <>
                Comprehensive care, <em className="text-brand-700">transparent pricing</em>
              </>
            }
            text="From a single implant to a complete smile makeover — every treatment is planned in advance and quoted in writing in EUR."
            action={
              <ButtonLink href={lp(locale, routes.treatments)} variant="outline" arrow>
                All treatments
              </ButtonLink>
            }
          />
          <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {c.treatments.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 100}>
                <TreatmentCard
                  treatment={t}
                  href={lp(locale, routes.treatment(t.slug))}
                  contactHref={`${contact}?treatment=${t.slug}`}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · Patient transformations */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Patient Transformations"
            title="Case study results from international clientele"
            text="Real patients, photographed at our clinic — and the full story of each treatment."
            action={
              <ButtonLink href={lp(locale, routes.gallery)} variant="outline" arrow>
                View Gallery
              </ButtonLink>
            }
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stories.map((s, i) => (
              <Reveal key={s.name} delay={i * 100}>
                <Link href={lp(locale, routes.post(s.caseStudy!))} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-sand">
                    <Image
                      src={s.image!}
                      alt={`${s.name}, Navident patient from ${s.country}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-[0.6875rem] tracking-[0.18em] text-brand-300 uppercase">{s.treatment}</p>
                      <p className="mt-2 font-display text-2xl">{s.name}</p>
                      <p className="text-sm text-white/70">{s.country}</p>
                    </div>
                  </div>
                  <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-muted">“{s.quote}”</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-800">
                    Read the story <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Why Navident */}
      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Why Navident"
                title="One team, one standard, under one roof"
                text={about.lab}
              />
              <Reveal variant="image" delay={150} className="relative mt-12 aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src="/images/clinic/lab-technician.jpg"
                  alt="Dental technician hand-finishing a crown and bridge under a magnifier"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line lg:col-span-7 lg:self-center">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 60} className="grid grid-cols-[auto_1fr] gap-6 py-9 md:gap-10">
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-800">
                  <Icon name={reasonIcons[i]} className="size-5" />
                </span>
                <div>
                  <h3 className="display-sm text-ink">{r.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 · Team */}
      <section className="section-y bg-brand-950 text-white">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
            <SectionHeading className="lg:col-span-7" tone="light" eyebrow={home.team.eyebrow} title={home.team.title} text={home.team.text} />
            <Reveal delay={120} className="lg:col-span-5">
              <h3 className="font-display text-2xl">{home.team.subTitle}</h3>
              <p className="mt-4 leading-relaxed text-white/70">{home.team.subText}</p>
              <ButtonLink href={lp(locale, routes.doctors)} variant="outline-light" arrow className="mt-8">
                Meet The Team
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal variant="image" className="relative mt-16 aspect-[16/10] overflow-hidden rounded-sm md:aspect-[21/9]">
            <Image
              src="/images/team/clinical-team.jpg"
              alt="The Navident clinical team in the clinic hallway"
              fill
              sizes="100vw"
              className="object-cover object-[50%_35%]"
            />
          </Reveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-3 [&_h3]:text-white [&_p]:!text-white/60">
            {c.doctors.map((d, i) => (
              <Reveal key={d.slug} delay={i * 100}>
                <PersonCard person={d} href={lp(locale, routes.doctor(d.slug!))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Dental tourism */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow={home.tirana.eyebrow} title={home.tirana.title} text={home.tirana.text} />
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {home.tirana.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className={i % 2 ? "lg:mt-16" : ""}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-sand">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className="display-sm mt-6 text-ink">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>

          {/* Italy consultations */}
          <Reveal className="mt-24 grid overflow-hidden rounded-sm border border-line bg-ivory lg:grid-cols-12">
            <div className="p-8 md:p-12 lg:col-span-7">
              <p className="eyebrow">{home.italy.eyebrow}</p>
              <h3 className="display-md mt-5 text-ink">{home.italy.title}</h3>
              <p className="mt-5 max-w-xl leading-relaxed text-muted">{home.italy.text}</p>
              <div className="mt-8">
                <p className="text-[0.6875rem] font-medium tracking-[0.18em] text-subtle uppercase">Recent stops</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {home.italy.stops.map((s) => (
                    <li key={s} className="inline-flex items-center gap-1.5 rounded-full border border-brand-800/20 bg-white px-4 py-1.5 text-sm text-brand-900">
                      <Icon name="pin" className="size-3.5 text-brand-700" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-subtle">{home.italy.stopsNote}</p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-5 border-t border-line bg-white p-8 md:p-12 lg:col-span-5 lg:border-t-0 lg:border-l">
              <h4 className="font-display text-2xl text-ink">{home.italy.datesTitle}</h4>
              <p className="text-sm leading-relaxed text-muted">{home.italy.datesText}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={contact} variant="primary" icon="mail">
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

      {/* 8 · Testimonials */}
      <section className="section-y bg-brand-900 text-white">
        <div className="container-x">
          <SectionHeading
            tone="light"
            eyebrow="Patient Reviews"
            title="What Our Patients Say on Google"
            text="Verified reviews from international patients"
            action={
              <ButtonLink href={site.maps.place} variant="outline-light" arrow>
                <span className="inline-flex items-center gap-2">
                  <GoogleIcon className="size-4" /> Read all reviews on Google
                </span>
              </ButtonLink>
            }
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.googleReviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 100}>
                <TestimonialCard testimonial={r} tone="dark" />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href={lp(locale, routes.testimonials)} className="link-underline text-sm text-brand-300 hover:text-white">
              Read detailed patient stories
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 9 · Journey */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="How it works" title="Your treatment journey" text="A clear plan, a fixed price, and a team that coordinates every step." />
          <ol className="relative mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-line lg:block" />
            {journey.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 120} className="relative lg:text-center">
                <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-brand-800/20 bg-white font-display text-lg text-brand-800 lg:mx-auto">
                  {i + 1}
                </span>
                <h3 className="display-sm mt-6 text-ink">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted lg:mx-auto lg:max-w-[16rem]">{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-16 flex justify-center">
            <ButtonLink href={contact} arrow>
              Start with a free consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      <section className="section-y border-t border-line bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Journal"
            title="Insights & Stories"
            size="md"
            action={
              <ButtonLink href={lp(locale, routes.blog)} variant="outline" arrow>
                All articles
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <PostCard post={p} href={lp(locale, routes.post(p.slug))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · Final CTA */}
      <CtaBanner title={home.finalCta.title} text={home.finalCta.text} contactHref={contact} whatsappText={whatsappMessages.general} />
    </>
  );
}
