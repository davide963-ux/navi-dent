import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, WhatsAppIcon, type IconName } from "./Icon";

type Variant = "primary" | "light" | "outline" | "outline-light" | "whatsapp";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  light: "btn-light",
  outline: "btn-outline",
  "outline-light": "btn-outline-light",
  whatsapp: "btn-whatsapp",
};

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  icon?: "whatsapp" | IconName;
  className?: string;
  /** External links (wa.me, tel:, mailto:) render a plain anchor. */
  external?: boolean;
  ariaLabel?: string;
}

export function ButtonLink({ href, children, variant = "primary", arrow, icon, className = "", external, ariaLabel }: Props) {
  const cls = `btn ${variantClass[variant]} ${className}`;
  const content = (
    <>
      {icon === "whatsapp" ? <WhatsAppIcon className="size-[1.1rem]" /> : icon ? <Icon name={icon} /> : null}
      <span>{children}</span>
      {arrow ? <Icon name="arrow" className="arrow" /> : null}
    </>
  );
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
