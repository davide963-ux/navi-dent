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

/** Closing call to action: a petrol panel with a photograph, inset from the page edges. */
export function CtaBanner({ title, text, contactHref, whatsappText, primaryLabel = "Request a quote" }: Props) {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative isolate overflow-hidden rounded-xl bg-petrol text-white">
        <div className="grid lg:grid-cols-2">
          <Reveal className="flex flex-col justify-between gap-12 p-8 sm:p-12 lg:p-16">
            <div>
              <h2 className="display-lg max-w-xl text-balance">{title}</h2>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-white/70">{text}</p>
            </div>
            <div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={contactHref} variant="light" arrow>
                  {primaryLabel}
                </ButtonLink>
                <ButtonLink href={whatsappHref(whatsappText)} variant="outline-light" icon="whatsapp">
                  WhatsApp us
                </ButtonLink>
              </div>
              <a href={site.phone.href} className="mt-5 inline-block text-sm text-white/60 hover:text-white">
                Prefer to talk? Call {site.phone.display}
              </a>
            </div>
          </Reveal>
          <div className="relative min-h-72 lg:min-h-[32rem]">
            <Image src="/images/treatments/smile.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_30%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
