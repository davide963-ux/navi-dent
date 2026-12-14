"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import type { NavItem } from "./navigation";

interface HeaderProps {
  nav: NavItem[];
  homeHref: string;
  contactHref: string;
  phoneHref: string;
  phoneDisplay: string;
  whatsappHref: string;
  labels: { consultation: string; menu: string; close: string };
}

export function Header({ nav, homeHref, contactHref, phoneHref, phoneDisplay, whatsappHref, labels }: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === homeHref;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Lock scroll + Escape for the mobile menu.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const transparent = isHome && !scrolled && !open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        transparent ? "border-b border-white/15 bg-transparent text-white" : "border-b border-line bg-white text-ink"
      }`}
    >
      <div className="container-x flex h-[4.25rem] items-center justify-between gap-6 lg:h-[4.75rem]">
        <Link href={homeHref} aria-label="Navident Clinic — home" className="relative z-10 shrink-0">
          <Logo tone={transparent ? "light" : "dark"} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative flex items-center gap-1.5 py-2 text-[0.8125rem] transition-opacity after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    isActive(item.href) ? "after:scale-x-100" : transparent ? "opacity-85 hover:opacity-100" : "text-muted hover:text-ink"
                  }`}
                  onFocus={() => item.children && setOpenDropdown(item.label)}
                >
                  {item.label}
                  {item.children ? <Icon name="chevronDown" className="size-3 opacity-50" /> : null}
                </Link>
                {item.children ? (
                  <div
                    className={`absolute top-full left-1/2 pt-5 transition-all duration-300 ${
                      openDropdown === item.label ? "visible -translate-x-1/2 opacity-100" : "invisible -translate-x-1/2 translate-y-1 opacity-0"
                    }`}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenDropdown(null);
                    }}
                  >
                    <ul
                      className={`overflow-hidden border border-line bg-white text-ink shadow-lift ${
                        item.children.length > 4 ? "w-[26rem]" : "w-72"
                      } divide-y divide-line`}
                    >
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="group flex items-baseline justify-between gap-6 px-5 py-3.5 transition-colors hover:bg-paper"
                            aria-current={pathname === child.href ? "page" : undefined}
                          >
                            <span className="text-sm">{child.label}</span>
                            {child.description ? (
                              <span className="shrink-0 font-mono text-[0.6875rem] text-subtle uppercase group-hover:text-ink">{child.description}</span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={phoneHref}
            className={`hidden items-center gap-2 px-3 font-mono text-[0.75rem] xl:inline-flex ${transparent ? "text-white/90 hover:text-white" : "text-muted hover:text-ink"}`}
          >
            <Icon name="phone" className="size-4" />
            {phoneDisplay}
          </a>
          <Link href={contactHref} className={`btn hidden min-h-10 px-5 text-[0.8125rem] sm:inline-flex ${transparent ? "btn-light" : "btn-primary"}`}>
            {labels.consultation}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="relative z-10 -mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.close : labels.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[4.25rem] bottom-0 overflow-y-auto bg-white text-ink transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        hidden={!open}
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pt-4 pb-8">
          <ul className="divide-y divide-line border-b border-line">
            {nav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-2xl font-light tracking-tight [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <Icon name="plus" className="size-5 transition-transform group-open:rotate-45" />
                    </summary>
                    <ul className="pb-4">
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link href={child.href} className="flex items-baseline justify-between py-2.5 text-[0.95rem] text-muted hover:text-ink">
                            {child.label}
                            {child.description?.startsWith("From") ? <span className="font-mono text-[0.6875rem] text-subtle uppercase">{child.description}</span> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} className="block py-4 text-2xl font-light tracking-tight">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href={contactHref} className="btn btn-primary w-full">
              {labels.consultation}
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              <a href={phoneHref} className="btn btn-outline">
                <Icon name="phone" /> Call
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
