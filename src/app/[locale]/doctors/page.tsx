import type { Metadata } from "next";
import { getContent } from "@/content";
import { whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { PersonCard } from "@/components/sections/PersonCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.doctors,
    title: "Our Team — Dentists in Tirana",
    description: "Meet the professionals behind your care at Navident Clinic, Tirana: our doctors, coordinators, nurses and dental technicians.",
    image: "/images/team/clinical-team.jpg",
  });
}

export default async function DoctorsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { doctors, staff, pages } = getContent(locale);

  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Meet the professionals behind your care"
        lead={pages.home.team.text}
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "Our Team", href: lp(locale, routes.doctors) },
        ]}
        image={{ src: "/images/team/clinical-team.jpg", alt: "The Navident clinical team in the clinic hallway", position: "50% 30%" }}
      />

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Clinical Team" title="Our Doctors" />
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d, i) => (
              <Reveal key={d.slug} delay={i * 100}>
                <PersonCard person={d} href={lp(locale, routes.doctor(d.slug!))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeading eyebrow="Patient Care & Laboratory" title="Our Staff" text={pages.home.team.subText} />
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
            {staff.map((s, i) => (
              <Reveal key={s.name} delay={i * 60}>
                <PersonCard person={s} size="sm" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Meet our doctors — in Tirana or in Italy."
        text="Book a free consultation and discuss your case with our specialists. We also hold in-person consultations in Italian cities every month."
        contactHref={lp(locale, routes.contact)}
        whatsappText={whatsappMessages.general}
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
