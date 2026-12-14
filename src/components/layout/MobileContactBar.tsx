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
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <ul className="grid grid-cols-3 text-[0.6875rem] font-medium tracking-wide text-ink">
        <li>
          <a href={phoneHref} className="flex flex-col items-center gap-1 py-2.5">
            <Icon name="phone" className="size-5 text-brand-800" />
            Call
          </a>
        </li>
        <li>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5">
            <WhatsAppIcon className="size-5 text-whatsapp" />
            WhatsApp
          </a>
        </li>
        <li>
          <Link href={contactHref} className="flex flex-col items-center gap-1 bg-brand-800 py-2.5 text-white">
            <Icon name="calendar" className="size-5" />
            Consultation
          </Link>
        </li>
      </ul>
    </div>
  );
}
