import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import "../globals.css";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { lp, routes } from "@/lib/routes";
import { clinicSchema } from "@/lib/schema";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { getNavigation } from "@/components/layout/navigation";
import { JsonLd } from "@/components/JsonLd";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Navident Clinic — Dental Clinic in Tirana, Albania", template: "%s | Navident" },
  applicationName: site.shortName,
  formatDetection: { telephone: false },
  icons: { icon: "/icon.svg" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0f4c5c",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const contactHref = lp(locale, routes.contact);
  const wa = whatsappHref(whatsappMessages.general);

  return (
    <html lang={locale} className={`${plex.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(3.75rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-800 focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          {t.nav.skip}
        </a>
        <Header
          nav={getNavigation(locale)}
          homeHref={lp(locale)}
          contactHref={contactHref}
          phoneHref={site.phone.href}
          phoneDisplay={site.phone.display}
          whatsappHref={wa}
          labels={{ consultation: t.cta.consultation, menu: t.nav.menu, close: t.nav.close }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <MobileContactBar phoneHref={site.phone.href} whatsappHref={wa} contactHref={contactHref} />
        <JsonLd data={clinicSchema(locale)} />
      </body>
    </html>
  );
}
