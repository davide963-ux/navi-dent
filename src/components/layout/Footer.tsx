import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/content";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { lp, routes } from "@/lib/routes";
import { Logo } from "@/components/ui/Logo";

const colTitle = "font-mono text-[0.6875rem] tracking-[0.08em] text-white/40 uppercase";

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
    <footer className="bg-ink text-white">
      <div className="container-x">
        {/* Contact strip */}
        <div className="grid gap-10 border-b border-white/12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-6">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">{site.tagline}</p>
          </div>
          <div className="grid gap-px self-end bg-white/12 sm:grid-cols-3 lg:col-span-6">
            {[
              { label: "WhatsApp", value: site.whatsapp.display, href: whatsappHref(whatsappMessages.general), ext: true },
              { label: "Call", value: site.phone.display, href: site.phone.href },
              { label: "Email", value: site.email, href: `mailto:${site.email}` },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group bg-ink p-5 transition-colors hover:bg-graphite"
              >
                <span className={colTitle}>{c.label}</span>
                <span className="mt-3 block truncate text-sm text-white/85 group-hover:text-white">{c.value}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Treatments" className="lg:col-span-3 lg:col-start-1">
            <h2 className={colTitle}>Treatments</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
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
          <nav aria-label="Explore" className="lg:col-span-3">
            <h2 className={colTitle}>Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={lp(locale, l.href)} className="link-underline hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 md:col-span-2 lg:col-span-6">
            <h2 className={colTitle}>Visit</h2>
            <address className="mt-5 space-y-5 text-sm text-white/70 not-italic">
              <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
                {site.address.street}, {site.address.postalCode}
                <br />
                {site.address.city}, {site.address.country}
              </a>
              <dl className="grid max-w-xs grid-cols-[1fr_auto] gap-x-6 gap-y-1 font-mono text-[0.75rem]">
                <dt>Mon – Fri</dt>
                <dd>08:00 – 19:00</dd>
                <dt>Saturday</dt>
                <dd>08:00 – 12:00</dd>
                <dt>Sunday</dt>
                <dd className="text-white/40">Closed</dd>
              </dl>
            </address>
          </div>
        </div>

        {/* Wordmark */}
        <p
          aria-hidden="true"
          className="-mb-[0.18em] overflow-hidden text-[min(48vw,44rem)] leading-none font-light tracking-[-0.06em] text-white/[0.07] select-none"
        >
          Navident
        </p>
      </div>

      <div className="border-t border-white/12">
        <div className="container-x flex flex-col gap-4 py-6 font-mono text-[0.6875rem] tracking-[0.04em] text-white/45 uppercase sm:flex-row sm:items-center sm:justify-between">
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
