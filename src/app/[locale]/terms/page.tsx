import type { Metadata } from "next";
import { getContent } from "@/content";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const doc = getContent(locale).pages.legal.terms;
  return pageMetadata({ locale, path: routes.terms, title: doc.title, description: doc.description });
}

export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  return <LegalPage locale={locale} doc={getContent(locale).pages.legal.terms} path={routes.terms} />;
}
