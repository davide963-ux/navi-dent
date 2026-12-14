import type { Metadata } from "next";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.contact,
    title: "Contact Us — Free Consultation",
    description: "Get in touch for a free consultation. Contact Navident in Tirana via phone, WhatsApp, email or our contact form.",
    image: "/images/clinic/reception-handshake.jpg",
  });
}

export default async function ContactPage({ params }: Props) {
  const locale = await resolveLocale(params);

  const channels = [
    {
      icon: <WhatsAppIcon className="size-5" />,
      label: "WhatsApp",
      value: site.whatsapp.display,
      href: whatsappHref(whatsappMessages.general),
      note: "Chat with us",
      external: true,
    },
    { icon: <Icon name="phone" />, label: "Phone", value: site.phone.display, href: site.phone.href, note: "Mon–Sat" },
    { icon: <Icon name="mail" />, label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Send X-rays & photos" },
  ];

  return (
    <>
      <section className="bg-ivory pt-28 lg:pt-36">
        <div className="container-x pb-20 lg:pb-28">
          <Breadcrumbs
            items={[
              { name: "Home", href: lp(locale) },
              { name: "Contact", href: lp(locale, routes.contact) },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-x-20 lg:gap-y-10">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow">Free Consultation</p>
                <h1 className="display-xl mt-6 text-ink">Get in Touch</h1>
                <p className="lead mt-7">
                  Ready to transform your smile? Contact us for a free, no-obligation consultation. We&apos;ll help you plan your dental journey.
                </p>
              </Reveal>

              <Reveal delay={100} as="ul" className="mt-12 divide-y divide-line border-y border-line">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-5 py-5"
                    >
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-800 transition-colors group-hover:bg-brand-800 group-hover:text-white">
                        {c.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.6875rem] tracking-[0.18em] text-subtle uppercase">{c.label}</span>
                        <span className="block truncate text-lg text-ink">{c.value}</span>
                      </span>
                      <span className="hidden text-xs text-subtle sm:block">{c.note}</span>
                      <Icon name="arrowUpRight" className="size-4 text-brand-800 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </Reveal>
            </div>

            <Reveal delay={150} className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <div className="rounded-sm bg-white p-7 shadow-soft md:p-12">
                <h2 className="display-md text-ink">Send Us a Message</h2>
                <p className="mt-3 text-sm text-muted">
                  Tell us about your case. If you have a panoramic X-ray or photos, you can also send them to us via WhatsApp or email.
                </p>
                <div className="mt-10">
                  <ContactForm whatsappNumber={site.whatsapp.number} email={site.email} privacyHref={lp(locale, routes.privacy)} />
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-5 lg:row-start-2">
              <Reveal delay={150} className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h2 className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-subtle uppercase">
                    <Icon name="pin" className="size-4" /> Address
                  </h2>
                  <address className="mt-3 text-[0.9375rem] leading-relaxed text-ink not-italic">
                    {site.address.street}, {site.address.postalCode}
                    <br />
                    {site.address.city}, {site.address.country}
                  </address>
                  <a href={site.maps.directions} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-brand-800 underline-offset-4 hover:underline">
                    Get directions
                  </a>
                </div>
                <div>
                  <h2 className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-subtle uppercase">
                    <Icon name="clock" className="size-4" /> Working Hours
                  </h2>
                  <dl className="mt-3 space-y-1 text-[0.9375rem]">
                    {site.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-4">
                        <dt className="text-muted">{h.day}</dt>
                        <dd className={h.open ? "text-ink tabular-nums" : "text-subtle"}>{h.open ? `${h.open} – ${h.close}` : "Closed"}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-heading" className="relative">
        <h2 id="map-heading" className="sr-only">
          Find Us
        </h2>
        <div className="relative h-[60vh] min-h-[420px] w-full bg-sand">
          <iframe
            src={site.maps.embed}
            title="Map showing Navident Clinic, Rruga Don Bosco, Tirana"
            className="absolute inset-0 size-full grayscale-[0.6] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-10">
            <div className="container-x pointer-events-auto max-w-sm rounded-sm bg-white p-6 shadow-lift md:ml-[max(1.25rem,calc((100vw-1320px)/2+3rem))] md:mr-auto">
              <p className="font-display text-xl text-ink">Navident Clinic</p>
              <p className="mt-1 text-sm text-muted">{site.address.full}</p>
              <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 min-h-11 w-full">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
