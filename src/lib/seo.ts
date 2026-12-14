import type { Metadata } from "next";
import { site } from "@/content/site";
import { locales, type Locale } from "@/i18n/config";
import { lp } from "./routes";

interface PageMetaInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** When true the title is used verbatim (no " | Navident" suffix). */
  absoluteTitle?: boolean;
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/team/clinical-team.jpg",
  type = "website",
  publishedTime,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const url = lp(locale, path);
  const languages = Object.fromEntries(locales.map((l) => [l, lp(l, path)]));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": lp("en", path) } },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: "en_GB",
      images: [{ url: image, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
