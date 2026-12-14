import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  size?: "lg" | "md";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
  as: H = "h2",
  size = "lg",
  action,
  className = "",
}: Props) {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div
      className={`flex flex-col gap-8 ${action ? "md:flex-row md:items-end md:justify-between" : ""} ${center ? "items-center text-center" : ""} ${className}`}
    >
      <Reveal className={`max-w-3xl ${center ? "mx-auto" : ""}`}>
        {eyebrow ? <p className={`eyebrow ${light ? "!text-brand-300" : ""}`}>{eyebrow}</p> : null}
        <H className={`${size === "lg" ? "display-lg" : "display-md"} mt-5 text-balance ${light ? "text-white" : "text-ink"}`}>{title}</H>
        {text ? (
          <div className={`mt-6 max-w-2xl text-pretty ${center ? "mx-auto" : ""} ${light ? "text-[1.0625rem] leading-relaxed text-white/70 md:text-lg" : "lead"}`}>
            {text}
          </div>
        ) : null}
      </Reveal>
      {action ? <Reveal delay={120} className="shrink-0">{action}</Reveal> : null}
    </div>
  );
}
