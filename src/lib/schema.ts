import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { lp } from "./routes";

export function clinicSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${site.url}/#clinic`,
    name: site.name,
    url: `${site.url}${lp(locale)}`,
    image: `${site.url}/images/team/clinical-team.jpg`,
    telephone: site.phone.display.replace(/\s/g, ""),
    email: site.email,
    foundingDate: String(site.foundedYear),
    priceRange: "€€",
    currenciesAccepted: "EUR",
    knowsLanguage: site.languages,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.maps.place,
    areaServed: ["Albania", "Italy", "United Kingdom", "Germany", "France", "Switzerland"],
    openingHoursSpecification: site.hours
      .filter((h) => h.open)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.open, closes: h.close })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
