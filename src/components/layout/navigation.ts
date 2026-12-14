import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getContent } from "@/content";
import { lp, routes } from "@/lib/routes";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
export interface NavItem extends NavLink {
  children?: NavLink[];
}

export function getNavigation(locale: Locale): NavItem[] {
  const t = getDictionary(locale).nav;
  const { treatments } = getContent(locale);
  return [
    {
      label: t.treatments,
      href: lp(locale, routes.treatments),
      children: treatments.map((tr) => ({
        label: tr.name,
        href: lp(locale, routes.treatment(tr.slug)),
        description: `From €${tr.startingPrice.toLocaleString("en-IE")}${tr.priceUnit ? ` ${tr.priceUnit}` : ""}`,
      })),
    },
    {
      label: t.about,
      href: lp(locale, routes.about),
      children: [
        { label: "About Navident", href: lp(locale, routes.about), description: "Our story, mission and approach" },
        { label: t.clinic, href: lp(locale, routes.clinic), description: "A tour of our Tirana clinic" },
        { label: t.team, href: lp(locale, routes.doctors), description: "Doctors and clinical team" },
      ],
    },
    {
      label: t.results,
      href: lp(locale, routes.gallery),
      children: [
        { label: "Patient Gallery", href: lp(locale, routes.gallery), description: "Real patients, real smiles" },
        { label: t.stories, href: lp(locale, routes.testimonials), description: "In their own words" },
      ],
    },
    { label: t.blog, href: lp(locale, routes.blog) },
    { label: t.contact, href: lp(locale, routes.contact) },
  ];
}
