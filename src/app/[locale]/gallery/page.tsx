import type { Metadata } from "next";
import { getContent } from "@/content";
import { whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryTabs } from "@/components/sections/GalleryTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.gallery,
    title: "Patient Results & Gallery",
    description: "Real transformations from our patients — international patients photographed at Navident Clinic in Tirana, plus a tour of our clinic.",
    image: "/images/patients/klient-1.jpg",
  });
}

export default async function GalleryPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { gallery } = getContent(locale);

  return (
    <>
      <PageHero
        eyebrow="Patient Results"
        title={
          <>
            Real patients. <em className="text-brand-700">Real smiles.</em>
          </>
        }
        lead="Real transformations from our patients — the people behind the smiles, photographed at our clinic in Tirana."
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "Gallery", href: lp(locale, routes.gallery) },
        ]}
        actions={
          <ButtonLink href={lp(locale, routes.testimonials)} variant="outline" arrow>
            Read their stories
          </ButtonLink>
        }
      />
      <section className="section-y">
        <div className="container-x">
          <GalleryTabs categories={gallery} />
          <p className="mt-16 max-w-2xl text-xs leading-relaxed text-subtle">
            Images of treatments and results are representative and individual results may vary. Photos are published with the patients’ consent.
          </p>
        </div>
      </section>
      <CtaBanner
        title="Your smile could be next."
        text="Send us your photos for a free assessment and a written treatment plan."
        contactHref={lp(locale, routes.contact)}
        whatsappText={whatsappMessages.general}
      />
    </>
  );
}
