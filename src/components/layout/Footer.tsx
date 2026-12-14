import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/content";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { lp, routes } from "@/lib/routes";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";

const heading = "text-sm font-semibold text-petrol";
const link = "text-[0.9375rem] text-muted transition-colors hover:text-petrol";

export function Footer({ locale }: { locale: Locale }) {
  const { treatments } = getContent(locale);
  const year = new Date().getFullYear();
  const clinic = [
    { label: "About us", href: routes.about },
    { label: "Our clinic", href: routes.clinic },
    { label: "Our team", href: routes.doctors },
    { label: "Patient gallery", href: routes.gallery },
    { label: "Patient stories", href: routes.testimonials },
    { label: "Journal", href: routes.blog },
    { label: "Contact", href: routes.contact },
  ];

  return (
    <footer className="bg-paper">
      <div className="container-x grid gap-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappHref(whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp min-h-11 px-5">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a href={site.phone.href} className="btn btn-primary min-h-11 px-5">
              <Icon name="phone" /> {site.phone.display}
            </a>
          </div>
        </div>

        <nav aria-label="Treatments" className="lg:col-span-3">
          <h2 className={heading}>Treatments</h2>
          <ul className="mt-5 space-y-3">
            {treatments.map((t) => (
              <li key={t.slug}>
                <Link href={lp(locale, routes.treatment(t.slug))} className={link}>
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={lp(locale, routes.post("full-mouth-restoration-albania"))} className={link}>
                Full mouth rehabilitation
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Clinic" className="lg:col-span-2">
          <h2 className={heading}>Clinic</h2>
          <ul className="mt-5 space-y-3">
            {clinic.map((l) => (
              <li key={l.href}>
                <Link href={lp(locale, l.href)} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={heading}>Visit us</h2>
          <address className="mt-5 text-[0.9375rem] leading-relaxed text-muted not-italic">
            {site.address.street}, {site.address.postalCode}
            <br />
            {site.address.city}, {site.address.country}
          </address>
          <a href={site.maps.directions} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-petrol">
            <Icon name="pin" className="size-4" /> Get directions
          </a>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.9375rem]">
            <dt className="text-muted">Mon–Fri</dt>
            <dd className="text-ink tabular-nums">08:00–19:00</dd>
            <dt className="text-muted">Saturday</dt>
            <dd className="text-ink tabular-nums">08:00–12:00</dd>
            <dt className="text-muted">Sunday</dt>
            <dd className="text-subtle">Closed</dd>
          </dl>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-[0.9375rem] text-ink hover:text-accent">
            {site.email}
          </a>
        </div>
      </div>

      <div className="container-x">
        <div className="flex flex-col gap-3 border-t border-line py-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Navident. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href={lp(locale, routes.privacy)} className="hover:text-petrol">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href={lp(locale, routes.terms)} className="hover:text-petrol">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
