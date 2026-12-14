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
    <section className="bg-paper">
      <div className="container-x section-y">
        <div className="grid gap-12 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow">Free consultation</p>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-9">
            <h2 className="display-lg max-w-4xl text-balance text-ink">{title}</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-end">
              <p className="lead max-w-md">{text}</p>
              <div className="flex flex-col gap-4 md:items-end">
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href={contactHref} arrow>
                    {primaryLabel}
                  </ButtonLink>
                  <ButtonLink href={whatsappHref(whatsappText)} variant="whatsapp" icon="whatsapp">
                    WhatsApp
                  </ButtonLink>
                </div>
                <a href={site.phone.href} className="font-mono text-[0.75rem] text-muted uppercase hover:text-ink">
                  Or call {site.phone.display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
