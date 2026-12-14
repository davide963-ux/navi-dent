import type { Locale } from "@/i18n/config";

/** Builds a locale-prefixed internal path: lp("en", "/treatments") -> "/en/treatments". */
export function lp(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export const routes = {
  home: "/",
  treatments: "/treatments",
  treatment: (slug: string) => `/treatments/${slug}`,
  about: "/about",
  clinic: "/clinic",
  doctors: "/doctors",
  doctor: (slug: string) => `/doctors/${slug}`,
  gallery: "/gallery",
  testimonials: "/testimonials",
  blog: "/blog",
  post: (slug: string) => `/blog/${slug}`,
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;
