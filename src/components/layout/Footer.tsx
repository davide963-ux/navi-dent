import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/content";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { lp, routes } from "@/lib/routes";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";

export function Footer({ locale }: { locale: Locale }) {
  const { treatments } = getContent(locale);
  const year = new Date().getFullYear();
  const explore = [
    { label: "About Navident", href: routes.about },
    { label: "Our Clinic", href: routes.clinic },
    { label: "Our Team", href: routes.doctors },
    { label: "Patient Gallery", href: routes.gallery },
    { label: "Patient Stories", href: routes.testimonials },
    { label: "Journal", href: routes.blog },
    { label: "Contact", href: routes.contact },
  ];

  return (
    <footer className="bg-brand-950 text-white/70">
      <div className="container-x grid gap-14 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappHref(whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp min-h-11">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a href={site.phone.href} className="btn btn-outline-light min-h-11">
              <Icon name="phone" /> Call us
            </a>
          </div>
        </div>

        <nav aria-label="Treatments" className="lg:col-span-3">
          <h2 className="text-[0.6875rem] font-medium tracking-[0.22em] text-brand-300 uppercase">Treatments</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {treatments.map((t) => (
              <li key={t.slug}>
                <Link href={lp(locale, routes.treatment(t.slug))} className="link-underline hover:text-white">
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={lp(locale, routes.post("full-mouth-restoration-albania"))} className="link-underline hover:text-white">
                Full Mouth Rehabilitation
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Explore" className="lg:col-span-2">
          <h2 className="text-[0.6875rem] font-medium tracking-[0.22em] text-brand-300 uppercase">Explore</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={lp(locale, l.href)} className="link-underline hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-[0.6875rem] font-medium tracking-[0.22em] text-brand-300 uppercase">Visit</h2>
          <address className="mt-6 space-y-4 text-sm not-italic">
            <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
              <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-brand-300" />
              <span>
                {site.address.street}, {site.address.postalCode}
                <br />
                {site.address.city}, {site.address.country}
              </span>
            </a>
            <a href={site.phone.href} className="flex gap-3 hover:text-white">
              <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-brand-300" />
              {site.phone.display}
            </a>
            <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-white">
              <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-brand-300" />
              {site.email}
            </a>
            <p className="flex gap-3">
              <Icon name="clock" className="mt-0.5 size-4 shrink-0 text-brand-300" />
              <span>
                Mon – Fri 08:00 – 19:00
                <br />
                Sat 08:00 – 12:00 · Sun closed
              </span>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Navident. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href={lp(locale, routes.privacy)} className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link href={lp(locale, routes.terms)} className="hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
