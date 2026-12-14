import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import { getContent, getPostsBySlugs, getTeardownItems, getTreatment, resolveFaqs, storiesForCaseStudies } from "@/content";
import { Teardown } from "@/components/teardown/Teardown";
import { site, treatmentWhatsappText, whatsappHref } from "@/content/site";
import { resolveLocale } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { formatEuro } from "@/lib/format";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceList } from "@/components/sections/PriceList";
import { Faq } from "@/components/sections/Faq";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { PostCard } from "@/components/sections/PostCard";
import { TreatmentCard } from "@/components/sections/TreatmentCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Treatments with a 3D teardown. */
const TEARDOWN_FOR = { "dental-implants": "implant", veneers: "veneers", "crowns-bridges": "bridge", "all-on-4": "all-on-4" } as const;

export function generateStaticParams() {
  return locales.flatMap((locale) => getContent(locale).treatments.map((t) => ({ locale, slug: t.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = getTreatment(locale, slug);
  if (!t) return {};
  return pageMetadata({
    locale,
    path: routes.treatment(t.slug),
    title: t.seoTitle,
    description: t.seoDescription,
    image: t.image,
    absoluteTitle: true,
  });
}

function SectionBlock({ id, eyebrow, title, children }: { id: string; eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" aria-labelledby={`${id}-h`} className="border-t border-line pt-12 first:border-t-0 first:pt-0">
      <div id={id} className="scroll-mt-28">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={`${id}-h`} className="display-md mt-4 text-ink">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </div>
    </Reveal>
  );
}

const Paragraphs = ({ items }: { items: string[] }) => (
  <div className="space-y-5 text-[1.0625rem] leading-[1.8] text-muted">
    {items.map((p) => (
      <p key={p.slice(0, 40)}>{p}</p>
    ))}
  </div>
);

export default async function TreatmentPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = getTreatment(locale, slug);
  if (!t) notFound();

  const { treatments } = getContent(locale);
  const contact = `${lp(locale, routes.contact)}?treatment=${t.slug}`;
  const wa = whatsappHref(treatmentWhatsappText(t.name));
  const faqs = resolveFaqs(locale, t.faqs).map((f) => ({ ...f, sourceHref: lp(locale, routes.post(f.post)) }));
  const stories = storiesForCaseStudies(locale, t.caseStudies);
  const related = getPostsBySlugs(locale, t.relatedPosts);
  const others = treatments.filter((o) => o.slug !== t.slug).slice(0, 3);

  const toc = [
    { id: "overview", label: "Overview" },
    { id: "benefits", label: "Benefits" },
    ...(t.steps ? [{ id: "procedure", label: "Procedure" }] : []),
    { id: "pricing", label: "Pricing" },
    { id: "recovery", label: "Recovery" },
    ...(stories.length ? [{ id: "results", label: "Patient results" }] : []),
    ...(faqs.length ? [{ id: "faq", label: "FAQ" }] : []),
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-paper pt-28 lg:pt-32">
        <div className="container-x grid gap-12 pb-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pb-24">
          <div className="lg:col-span-6">
            <Breadcrumbs
              items={[
                { name: "Home", href: lp(locale) },
                { name: "Treatments", href: lp(locale, routes.treatments) },
                { name: t.name, href: lp(locale, routes.treatment(t.slug)) },
              ]}
            />
            <Reveal className="mt-10">
              <p className="eyebrow">Dental treatment in Tirana</p>
              {/* Non-breaking hyphens keep names like "All-on-4" on one line. */}
              <h1 className="display-xl mt-6 text-balance text-ink">{t.name.replace(/-/g, "\u2011")}</h1>
              <p className="lead mt-7 max-w-xl text-pretty">{t.summary}</p>
              <p className="mt-8 flex items-baseline gap-3">
                <span className="text-xs tracking-[0.18em] text-subtle">From</span>
                <span className="text-4xl text-ink">{formatEuro(t.startingPrice)}</span>
                {t.priceUnit ? <span className="text-sm text-subtle">{t.priceUnit}</span> : null}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={contact} arrow>
                  Request a Quote
                </ButtonLink>
                <ButtonLink href={wa} variant="outline" icon="whatsapp">
                  Ask on WhatsApp
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <Reveal variant="image" delay={150} className="relative aspect-[4/5] overflow-hidden lg:col-span-6 lg:aspect-[5/6]">
            <Image src={t.image} alt={t.imageAlt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      {t.slug in TEARDOWN_FOR ? (
        <div className="bg-paper">
          <Teardown items={getTeardownItems(locale, [TEARDOWN_FOR[t.slug as keyof typeof TEARDOWN_FOR]])} />
        </div>
      ) : null}

      {/* Body */}
      <div className="container-x section-y grid gap-16 lg:grid-cols-12 lg:gap-20">
        <aside className="order-last lg:order-none lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-28">
            <nav aria-label="On this page" className="hidden lg:block">
              <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-subtle">On this page</p>
              <ul className="mt-4 space-y-1 border-l border-line">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-line hover:text-ink">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="rounded-sm bg-petrol p-8 text-white">
              <p className="text-[0.6875rem] tracking-[0.2em] text-white/55">Free consultation</p>
              <p className="mt-3 text-2xl leading-snug">Get your personalised {t.shortName} plan</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Send us your photos or X-ray and receive a fixed, written quote before you travel.
              </p>
              <div className="mt-6 grid gap-3">
                <ButtonLink href={contact} variant="light" arrow>
                  Request a Quote
                </ButtonLink>
                <ButtonLink href={wa} variant="outline-light" icon="whatsapp">
                  WhatsApp
                </ButtonLink>
              </div>
              <a href={site.phone.href} className="mt-5 flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </div>
          </div>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          <SectionBlock id="overview" eyebrow="Overview" title={t.intro.heading}>
            <Paragraphs items={t.intro.paragraphs} />
          </SectionBlock>

          {t.costSection ? (
            <SectionBlock id="cost" title={t.costSection.heading}>
              <Paragraphs items={t.costSection.paragraphs} />
            </SectionBlock>
          ) : null}

          <SectionBlock id="benefits" eyebrow="Why choose it" title="Benefits">
            <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {t.benefits.map((b) => (
                <li key={b} className="flex items-start gap-4 border-b border-line py-4">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span className="text-[0.9375rem] text-ink">{b}</span>
                </li>
              ))}
            </ul>
          </SectionBlock>

          {t.steps ? (
            <SectionBlock id="procedure" eyebrow="Procedure" title="How it works: the procedure step by step">
              <ol className="space-y-0">
                {t.steps.map((s, i) => (
                  <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-10 last:pb-0">
                    {i < t.steps!.length - 1 ? <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-px bg-line" /> : null}
                    <span className="flex size-12 items-center justify-center border border-line bg-white text-lg text-ink">
                      {i + 1}
                    </span>
                    <div className="pt-2.5">
                      <h3 className="text-lg font-medium text-ink">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </SectionBlock>
          ) : null}

          {t.options ? (
            <SectionBlock id="options" eyebrow="Options" title={t.options.heading}>
              <Paragraphs items={t.options.paragraphs} />
            </SectionBlock>
          ) : null}

          {t.extraSections?.map((s) => (
            <SectionBlock key={s.heading} id={s.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")} title={s.heading}>
              <Paragraphs items={s.paragraphs} />
            </SectionBlock>
          ))}

          <SectionBlock id="pricing" eyebrow="Pricing" title="Transparent pricing in EUR">
            <PriceList items={t.prices} />
            <p className="mt-5 text-sm text-subtle">
              Final pricing is confirmed in your written treatment plan after an individual consultation.
            </p>
          </SectionBlock>

          <SectionBlock id="recovery" eyebrow="Aftercare" title="Recovery information">
            <Paragraphs items={t.recovery} />
          </SectionBlock>

          {stories.length ? (
            <SectionBlock id="results" eyebrow="Patient results" title={`${t.shortName} patient stories`}>
              <div className="grid gap-6 md:grid-cols-2">
                {stories.map((s) => (
                  <TestimonialCard key={s.name} testimonial={s} clamp caseStudyHref={lp(locale, routes.post(s.caseStudy!))} />
                ))}
              </div>
            </SectionBlock>
          ) : null}

          {faqs.length ? (
            <SectionBlock id="faq" eyebrow="FAQ" title="Frequently asked questions">
              <Faq items={faqs} />
            </SectionBlock>
          ) : null}
        </div>
      </div>

      {related.length ? (
        <section className="section-y border-t border-line bg-paper">
          <div className="container-x">
            <SectionHeading
              size="md"
              eyebrow="Further reading"
              title={`Learn more about ${t.shortName}`}
              action={
                <ButtonLink href={lp(locale, routes.blog)} variant="outline" arrow>
                  All articles
                </ButtonLink>
              }
            />
            <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} href={lp(locale, routes.post(p.slug))} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-y">
        <div className="container-x">
          <SectionHeading size="md" eyebrow="Other treatments" title="Explore more treatments" />
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <TreatmentCard key={o.slug} treatment={o} variant="compact" href={lp(locale, routes.treatment(o.slug))} />
            ))}
          </div>
          <p className="mt-12 text-center">
            <Link href={lp(locale, routes.treatments)} className="link-underline text-sm font-medium text-ink">
              View all treatments
            </Link>
          </p>
        </div>
      </section>

      <CtaBanner
        title="Ready to start your treatment journey?"
        text="Get a personalized treatment plan and cost estimate from our specialists."
        contactHref={contact}
        whatsappText={treatmentWhatsappText(t.name)}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Dental treatment",
          name: t.name,
          description: t.summary,
          url: `${site.url}${lp(locale, routes.treatment(t.slug))}`,
          image: `${site.url}${t.image}`,
          provider: { "@id": `${site.url}/#clinic` },
          areaServed: "Europe",
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: t.startingPrice,
            offerCount: t.prices.length,
          },
        }}
      />
    </>
  );
}
