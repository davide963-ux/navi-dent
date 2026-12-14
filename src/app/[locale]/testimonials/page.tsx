import type { Metadata } from "next";
import { getContent } from "@/content";
import { site, whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GoogleIcon } from "@/components/ui/Icon";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.testimonials,
    title: "Patient Stories & Reviews",
    description: "Hear from international patients who chose Navident in Tirana for dental implants, veneers, crowns and bridges.",
    image: "/images/patients/giulia-m.jpg",
  });
}

export default async function TestimonialsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { patientStories, googleReviews } = getContent(locale);
  const [featured, ...rest] = patientStories;

  return (
    <>
      <PageHero
        eyebrow="Patient Stories"
        title="Hear from patients who chose Navident"
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "Patient Stories", href: lp(locale, routes.testimonials) },
        ]}
        actions={
          <ButtonLink href={site.maps.place} variant="outline" arrow>
            <span className="inline-flex items-center gap-2">
              <GoogleIcon className="size-4" /> Read all reviews on Google
            </span>
          </ButtonLink>
        }
      />

      <section className="section-y">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow justify-center">{featured.treatment} · {featured.country}</p>
            <blockquote className="mt-8">
              <p className="font-display text-2xl leading-[1.5] text-ink md:text-[2rem]">“{featured.quote}”</p>
            </blockquote>
            <p className="mt-8 text-sm font-medium text-ink">
              {featured.name} <span className="font-normal text-subtle">· {featured.date}</span>
            </p>
          </Reveal>

          <div className="mt-24 columns-1 gap-6 md:columns-2 lg:columns-3">
            {rest.map((t, i) => (
              <Reveal key={t.name + t.date} delay={(i % 3) * 80} className="mb-6 break-inside-avoid">
                <TestimonialCard testimonial={t} caseStudyHref={t.caseStudy ? lp(locale, routes.post(t.caseStudy)) : undefined} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-brand-900 text-white">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow="Google Reviews" title="What Our Patients Say on Google" text="Verified reviews from international patients" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {googleReviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <TestimonialCard testimonial={r} tone="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Begin your journey to a perfect smile."
        text="Receive a comprehensive treatment plan and cost estimate from our medical team based on global clinical standards."
        contactHref={lp(locale, routes.contact)}
        whatsappText={whatsappMessages.general}
      />
    </>
  );
}
