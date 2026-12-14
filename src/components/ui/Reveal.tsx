"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode, type CSSProperties } from "react";

interface RevealProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  children: ReactNode;
  as?: ElementType;
  variant?: "up" | "fade" | "image";
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Reveals its content when scrolled into view. Without JS (no `.js` class on
 * <html>) the content is fully visible; reduced-motion users see no animation.
 */
export function Reveal({ children, as: Tag = "div", variant = "up", delay = 0, className, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // No observer support, or already scrolled past (deep link / restored scroll): show immediately.
    if (!("IntersectionObserver" in window) || el.getBoundingClientRect().bottom < 0) {
      el.dataset.visible = "true";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      {...rest}
      ref={ref}
      data-reveal={variant === "up" ? "" : variant}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
