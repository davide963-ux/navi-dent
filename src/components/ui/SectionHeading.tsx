import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  /** Optional short context line, sentence case. Use only when it adds information. */
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  size?: "lg" | "md";
  action?: ReactNode;
  className?: string;
  /** Kept for API compatibility; both layouts now stack. */
  layout?: "rail" | "stacked";
  /** Deprecated: section numbering was removed. */
  index?: string;
}

export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", as: H = "h2", size = "lg", action, className = "" }: Props) {
  const light = tone === "light";
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-8 ${action && !center ? "md:flex-row md:items-end md:justify-between" : ""} ${center ? "items-center text-center" : ""} ${className}`}>
      <Reveal className={`max-w-3xl ${center ? "mx-auto" : ""}`}>
        {eyebrow ? <p className={`eyebrow mb-5 ${light ? "!text-adriatic" : ""}`}>{eyebrow}</p> : null}
        <H className={`${size === "lg" ? "display-lg" : "display-md"} text-balance ${light ? "text-white" : "text-ink"}`}>{title}</H>
        {text ? (
          <div className={`mt-6 max-w-2xl text-pretty ${center ? "mx-auto" : ""} ${light ? "text-[1.0625rem] leading-relaxed text-white/70" : "lead"}`}>{text}</div>
        ) : null}
      </Reveal>
      {action ? (
        <Reveal delay={100} className="shrink-0">
          {action}
        </Reveal>
      ) : null}
    </div>
  );
}
