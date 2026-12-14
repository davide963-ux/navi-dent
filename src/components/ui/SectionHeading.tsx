import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  /** Section label, rendered as a mono index ("01 — Treatments"). */
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  size?: "lg" | "md";
  action?: ReactNode;
  className?: string;
  /** "rail" puts the label in a left column; "stacked" (for nested/narrow columns) puts it above. */
  layout?: "rail" | "stacked";
}

/**
 * Swiss-grid section header: label in the left rail (3 cols), heading and
 * intro in the remaining 9. Collapses to a single column on small screens.
 */
export function SectionHeading({
  eyebrow,
  index,
  title,
  text,
  align = "left",
  tone = "dark",
  as: H = "h2",
  size = "lg",
  action,
  className = "",
  layout = "rail",
}: Props) {
  const light = tone === "light";
  const label = eyebrow ? (
    <p className={`eyebrow ${light ? "!text-white/50" : ""}`}>
      {index ? <span className={light ? "text-white" : "text-ink"}>{index}</span> : null}
      {index ? <span aria-hidden="true"> — </span> : null}
      {eyebrow}
    </p>
  ) : null;

  if (layout === "stacked" && align !== "center") {
    return (
      <Reveal className={className}>
        {label}
        <H className={`${size === "lg" ? "display-lg" : "display-md"} mt-6 text-balance ${light ? "text-white" : "text-ink"}`}>{title}</H>
        {text ? <div className={`mt-6 max-w-2xl text-pretty ${light ? "text-[1.0625rem] leading-relaxed text-white/60" : "lead"}`}>{text}</div> : null}
        {action ? <div className="mt-8">{action}</div> : null}
      </Reveal>
    );
  }

  if (align === "center") {
    return (
      <Reveal className={`mx-auto max-w-3xl text-center ${className}`}>
        {label}
        <H className={`${size === "lg" ? "display-lg" : "display-md"} mt-6 text-balance ${light ? "text-white" : "text-ink"}`}>{title}</H>
        {text ? <div className={`mx-auto mt-6 max-w-xl ${light ? "text-white/60" : "lead"}`}>{text}</div> : null}
      </Reveal>
    );
  }

  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:gap-8 ${className}`}>
      <Reveal className="lg:col-span-3 lg:pt-3">{label}</Reveal>
      <Reveal delay={80} className="lg:col-span-9">
        <div className={`flex flex-col gap-8 ${action ? "md:flex-row md:items-end md:justify-between" : ""}`}>
          <div className="max-w-4xl">
            <H className={`${size === "lg" ? "display-lg" : "display-md"} text-balance ${light ? "text-white" : "text-ink"}`}>{title}</H>
            {text ? (
              <div className={`mt-6 max-w-2xl text-pretty ${light ? "text-[1.0625rem] leading-relaxed text-white/60" : "lead"}`}>{text}</div>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </Reveal>
    </div>
  );
}
