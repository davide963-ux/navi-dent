import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import { getContent } from "@/content";
import { site, whatsappHref } from "@/content/site";
import { resolveLocale } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { PersonCard } from "@/components/sections/PersonCard";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getContent(locale).doctors.map((d) => ({ locale, slug: d.slug! })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const d = getContent(locale).doctors.find((x) => x.slug === slug);
  if (!d) return {};
  return pageMetadata({
    locale,
    path: routes.doctor(slug),
    title: `${d.name} — ${d.role}`,
    description: d.bio?.[0]?.slice(0, 155) ?? `${d.name}, ${d.role} at Navident Clinic, Tirana.`,
    image: d.image,
  });
}

export default async function DoctorPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const { doctors } = getContent(locale);
  const d = doctors.find((x) => x.slug === slug);
  if (!d) notFound();
  const others = doctors.filter((x) => x.slug !== slug);
  const contact = lp(locale, routes.contact);

  return (
    <>
      <section className="bg-ivory pt-28 lg:pt-32">
        <div className="container-x pb-16 lg:pb-24">
          <Breadcrumbs
            items={[
              { name: "Home", href: lp(locale) },
              { name: "Our Team", href: lp(locale, routes.doctors) },
              { name: d.name, href: lp(locale, routes.doctor(slug)) },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden rounded-sm lg:col-span-5">
              <Image src={d.image} alt={`${d.name}, ${d.role} at Navident Clinic`} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow">{d.role}</p>
                <h1 className="display-xl mt-6 text-ink">{d.name}</h1>
                {d.specialisations ? (
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {d.specialisations.map((s) => (
                      <li key={s.href}>
                        <Link href={lp(locale, s.href)} className="inline-block rounded-full border border-brand-800/20 bg-white px-4 py-1.5 text-sm text-brand-900 hover:border-brand-800">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : d.focus ? (
                  <p className="mt-6 text-sm tracking-wide text-brand-700">{d.focus.join(" · ")}</p>
                ) : null}
              </Reveal>

              {d.bio ? (
                <Reveal delay={100} className="mt-10 space-y-5 text-[1.0625rem] leading-[1.8] text-muted">
                  {d.bio.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </Reveal>
              ) : null}

              {d.education || d.certifications ? (
                <Reveal delay={150} className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-2">
                  {d.education ? (
                    <div>
                      <h2 className="text-[0.6875rem] font-medium tracking-[0.2em] text-subtle uppercase">Education</h2>
                      <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink">
                        {d.education.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {d.certifications ? (
                    <div>
                      <h2 className="text-[0.6875rem] font-medium tracking-[0.2em] text-subtle uppercase">Certifications</h2>
                      <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink">
                        {d.certifications.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </Reveal>
              ) : null}

              <Reveal delay={200} className="mt-12 flex flex-wrap gap-3">
                <ButtonLink href={contact} arrow>
                  Book a Consultation
                </ButtonLink>
                <ButtonLink href={whatsappHref(`Hi, I'd like to book a consultation with ${d.name} at Navident`)} variant="outline" icon="whatsapp">
                  WhatsApp
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <h2 className="display-md text-ink">Also on our team</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <PersonCard key={o.slug} person={o} href={lp(locale, routes.doctor(o.slug!))} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: d.name,
          jobTitle: d.role,
          image: `${site.url}${d.image}`,
          worksFor: { "@id": `${site.url}/#clinic` },
          ...(d.education ? { hasCredential: [...d.education, ...(d.certifications ?? [])] } : {}),
        }}
      />
    </>
  );
}
