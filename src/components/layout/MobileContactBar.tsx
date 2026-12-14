import Link from "next/link";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";

interface Props {
  phoneHref: string;
  whatsappHref: string;
  contactHref: string;
}

/** Persistent contact actions on small screens. */
export function MobileContactBar({ phoneHref, whatsappHref, contactHref }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-3 divide-x divide-line font-mono text-[0.625rem] tracking-[0.06em] text-ink uppercase">
        <li>
          <a href={phoneHref} className="flex flex-col items-center gap-1 py-2.5">
            <Icon name="phone" className="size-[1.125rem]" />
            Call
          </a>
        </li>
        <li>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5">
            <WhatsAppIcon className="size-[1.125rem] text-[#1ea952]" />
            WhatsApp
          </a>
        </li>
        <li>
          <Link href={contactHref} className="flex flex-col items-center gap-1 bg-ink py-2.5 text-white">
            <Icon name="calendar" className="size-[1.125rem]" />
            Consultation
          </Link>
        </li>
      </ul>
    </div>
  );
}
