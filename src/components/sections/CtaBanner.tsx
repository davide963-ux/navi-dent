import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappHref } from "@/content/site";

interface Props {
  title: string;
  text: string;
  contactHref: string;
  whatsappText: string;
  primaryLabel?: string;
}

export function CtaBanner({ title, text, contactHref, whatsappText, primaryLabel = "Request a Quote" }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 text-white">
      <Image src="/images/treatments/smile.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_30%] opacity-25 mix-blend-luminosity" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-900/95 to-brand-900/60" />
      <div className="container-x section-y grid gap-12 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow !text-brand-300">Free Consultation</p>
          <h2 className="display-lg mt-6 text-balance">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{text}</p>
        </Reveal>
        <Reveal delay={150} className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={contactHref} variant="light" arrow>
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href={whatsappHref(whatsappText)} variant="whatsapp" icon="whatsapp">
              WhatsApp Now
            </ButtonLink>
          </div>
          <a href={site.phone.href} className="text-sm text-white/60 hover:text-white">
            or call {site.phone.display}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
