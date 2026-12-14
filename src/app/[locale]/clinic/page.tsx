import type { Metadata } from "next";
import { getContent } from "@/content";
import { site, whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.clinic,
    title: "Our Clinic in Tirana",
    description: "Explore Navident's state-of-the-art dental clinic in Tirana, Albania. View our treatment rooms, waiting area, and modern equipment.",
    image: "/images/clinic/reception-handshake.jpg",
  });
}

export default async function ClinicPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { clinicGallery } = getContent(locale);

  return (
    <>
      <PageHero
        eyebrow="Our Clinic"
        title="Our Clinic"
        lead="Take a virtual tour of our modern dental facility in Tirana — reception, treatment rooms, equipment and the in-house laboratory."
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "Our Clinic", href: lp(locale, routes.clinic) },
        ]}
        image={{ src: "/images/clinic/reception-handshake.jpg", alt: "Patient and staff member shaking hands at Navident reception", position: "50% 40%" }}
        actions={
          <ButtonLink href={site.maps.directions} variant="outline" icon="pin">
            Get directions
          </ButtonLink>
        }
        aside={<p className="mt-6 text-sm text-subtle">{site.address.full}</p>}
      />

      {clinicGallery.map((cat, i) => (
        <section key={cat.id} id={cat.id} className={`section-y scroll-mt-20 ${i % 2 ? "bg-ivory" : ""}`}>
          <div className="container-x">
            <SectionHeading size="md" eyebrow={`0${i + 1}`} title={cat.label} text={cat.description} />
            <div className="mt-12">
              <GalleryGrid images={cat.images} layout="grid" columns="grid-cols-2 md:grid-cols-3" />
            </div>
          </div>
        </section>
      ))}

      <CtaBanner
        title="See it for yourself."
        text="Book a free consultation online — or visit us at Rruga Don Bosco, Tirana."
        contactHref={lp(locale, routes.contact)}
        whatsappText={whatsappMessages.general}
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
