import type { Metadata } from "next";
import { getContent } from "@/content";
import { whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { formatEuro } from "@/lib/format";
import { PageHero } from "@/components/sections/PageHero";
import { TreatmentCard } from "@/components/sections/TreatmentCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.treatments,
    title: "Dental Treatments & Prices in Tirana, Albania",
    description:
      "Dental implants, veneers, crowns & bridges, All-on-4, Hollywood Smile and general dentistry in Tirana. Comprehensive dental solutions with transparent pricing in EUR.",
    image: "/images/treatments/dental-implants.jpg",
  });
}

export default async function TreatmentsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { treatments, pages } = getContent(locale);
  const contact = lp(locale, routes.contact);

  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title={
          <>
            Our <em className="text-brand-700">Treatments</em>
          </>
        }
        lead="Comprehensive dental solutions with transparent pricing. Every treatment is planned in advance and quoted in writing — in EUR, before you travel."
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "Treatments", href: lp(locale, routes.treatments) },
        ]}
        actions={
          <>
            <ButtonLink href={contact} arrow>
              Request a Quote
            </ButtonLink>
          </>
        }
      />

      {/* Quick price index */}
      <section className="border-b border-line bg-white">
        <div className="container-x">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {treatments.map((t, i) => (
              <li key={t.slug} className={`border-line py-6 ${i % 2 ? "border-l pl-5" : "pr-5"} md:border-l md:px-5 md:first:border-l-0 md:first:pl-0 ${i > 1 ? "border-t md:border-t-0" : ""} ${i > 2 ? "md:border-t lg:border-t-0" : ""}`}>
                <a href={`#${t.slug}`} className="group block">
                  <span className="block text-xs text-subtle">{t.shortName}</span>
                  <span className="mt-1 block font-display text-xl text-brand-800 group-hover:text-brand-700">
                    From {formatEuro(t.startingPrice)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 100} className="scroll-mt-28" >
              <div id={t.slug}>
                <TreatmentCard
                  treatment={t}
                  priority={i < 3}
                  href={lp(locale, routes.treatment(t.slug))}
                  contactHref={`${contact}?treatment=${t.slug}`}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-ivory">
        <div className="container-x grid gap-10 py-16 md:grid-cols-3">
          {pages.journey.slice(0, 3).map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <p className="font-display text-sm text-brand-700">0{i + 1}</p>
              <h2 className="display-sm mt-3 text-ink">{s.title}</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Not sure which treatment is right for you?"
        text="Send us your photos or panoramic X-ray. Our specialists will recommend the best option and send a personalised plan and cost estimate."
        contactHref={contact}
        whatsappText={whatsappMessages.general}
      />
    </>
  );
}
