import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";
import { getContent } from "@/content";
import { lp, routes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => {
    const c = getContent(locale);
    const entry = (path: string, priority: number, lastModified?: string) => ({
      url: `${site.url}${lp(locale, path)}`,
      priority,
      ...(lastModified ? { lastModified } : {}),
    });
    return [
      entry(routes.home, 1),
      entry(routes.treatments, 0.9),
      ...c.treatments.map((t) => entry(routes.treatment(t.slug), 0.9)),
      entry(routes.about, 0.7),
      entry(routes.clinic, 0.6),
      entry(routes.doctors, 0.7),
      ...c.doctors.map((d) => entry(routes.doctor(d.slug!), 0.5)),
      entry(routes.gallery, 0.6),
      entry(routes.testimonials, 0.6),
      entry(routes.blog, 0.7),
      ...c.posts.map((p) => entry(routes.post(p.slug), 0.6, p.date)),
      entry(routes.contact, 0.8),
      entry(routes.privacy, 0.2),
      entry(routes.terms, 0.2),
    ];
  });
}
