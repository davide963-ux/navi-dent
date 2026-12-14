import type { Locale } from "@/i18n/config";
import type { FaqRef, Post, Testimonial, Treatment } from "./types";
import * as enPages from "./en/pages";
import { treatments as enTreatments } from "./en/treatments";
import { doctors as enDoctors, staff as enStaff } from "./en/team";
import { googleReviews as enGoogle, patientStories as enStories } from "./en/testimonials";
import { galleryCategories as enGallery, clinicCategories as enClinic } from "./en/gallery";
import enPosts from "./en/posts.json";

/** All locale-specific content. Add a new locale by adding a key here. */
const content = {
  en: {
    pages: enPages,
    treatments: enTreatments,
    doctors: enDoctors,
    staff: enStaff,
    googleReviews: enGoogle,
    patientStories: enStories,
    gallery: enGallery,
    clinicGallery: enClinic,
    posts: enPosts as unknown as Post[],
  },
} satisfies Record<Locale, unknown>;

export function getContent(locale: Locale) {
  return content[locale];
}

export function getTreatment(locale: Locale, slug: string): Treatment | undefined {
  return content[locale].treatments.find((t) => t.slug === slug);
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return content[locale].posts.find((p) => p.slug === slug);
}

export function getPostsBySlugs(locale: Locale, slugs: string[]): Post[] {
  return slugs.map((s) => getPost(locale, s)).filter((p): p is Post => Boolean(p));
}

export function resolveFaqs(locale: Locale, refs: FaqRef[]) {
  return refs.flatMap(({ post, index }) => {
    const p = getPost(locale, post);
    const faq = p?.blocks.find((b) => b.type === "faq");
    const item = faq && faq.type === "faq" ? faq.items[index] : undefined;
    return item ? [{ ...item, post }] : [];
  });
}

export function storiesForCaseStudies(locale: Locale, slugs: string[]): Testimonial[] {
  return content[locale].patientStories.filter((s) => s.caseStudy && slugs.includes(s.caseStudy));
}

export const blogCategories = [
  { id: "dental-tourism", label: "Dental Tourism" },
  { id: "treatments", label: "Treatments" },
  { id: "patient-stories", label: "Patient Stories" },
  { id: "albania-travel", label: "Albania Travel" },
] as const;

export function categoryId(label: string): string {
  return blogCategories.find((c) => c.label === label)?.id ?? label.toLowerCase().replace(/\s+/g, "-");
}

/** Builds 3D teardown items (copy + links) for the given models. */
export function getTeardownItems(locale: Locale, models: (keyof typeof enPages.teardowns)[]) {
  const { teardowns } = content[locale].pages;
  return models.map((key) => {
    const t = teardowns[key];
    const treatment = getTreatment(locale, t.treatment)!;
    const price = `from €${treatment.startingPrice.toLocaleString("en-IE")}${treatment.priceUnit ? ` ${treatment.priceUnit}` : ""}`;
    return {
      model: key,
      tab: t.tab,
      eyebrow: t.eyebrow,
      title: t.title,
      intro: t.intro,
      parts: t.parts.map((p) => ({ name: p.name, text: p.text })),
      sceneLabel: t.sceneLabel,
      ctaHref: `/${locale}/treatments/${treatment.slug}`,
      ctaLabel: `${treatment.name}, ${price}`,
      contactHref: `/${locale}/contact?treatment=${treatment.slug}`,
    };
  });
}
