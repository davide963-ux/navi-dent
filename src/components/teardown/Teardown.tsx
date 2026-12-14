"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { ModelKey } from "./models";

const TeardownScene = dynamic(() => import("./TeardownScene"), { ssr: false });

export interface TeardownPart {
  name: string;
  text: string;
}

export interface TeardownItem {
  model: ModelKey;
  /** Short label for the tab (homepage). */
  tab: string;
  eyebrow: string;
  title: string;
  intro: string;
  parts: TeardownPart[];
  sceneLabel: string;
  ctaHref: string;
  ctaLabel: string;
  contactHref: string;
}

/** Scroll range (0–1) over which each part is described while the model is exploded. */
const HOLD_START = 0.34;
const HOLD_END = 0.84;

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Scroll-driven 3D teardown. The track is ~3 screens tall; a sticky viewport
 * holds the model while scroll progress explodes it, walks through each part,
 * and reassembles it. With several items, tabs switch the model.
 */
export function Teardown({ items, headingId = "teardown-title" }: { items: TeardownItem[]; headingId?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(-1);
  const [done, setDone] = useState(false);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const item = items[index];
  const parts = item.parts;

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setWebgl(supportsWebGL());
  }, []);

  // Load the 3D bundle only when the section approaches the viewport.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (still) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      progress.current = p;
      const idx = p < HOLD_START || p > HOLD_END ? -1 : Math.min(parts.length - 1, Math.floor(((p - HOLD_START) / (HOLD_END - HOLD_START)) * parts.length));
      setActive((prev) => (prev === idx ? prev : idx));
      setDone(p > HOLD_END);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [still, parts.length, index]); // re-evaluate the highlighted part when the tab changes

  const listItems = parts.map((part, i) => {
    const on = still || active === i;
    return (
      <li key={part.name} className={`rounded-md border px-4 py-3 transition-all duration-500 ${on ? "border-accent/40 bg-white shadow-soft" : "border-transparent"}`}>
        <p className={`flex items-center gap-3 font-semibold transition-colors ${on ? "text-petrol" : "text-subtle"}`}>
          <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs transition-colors ${on ? "bg-petrol text-white" : "bg-white text-subtle"}`}>{i + 1}</span>
          {part.name}
        </p>
        <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <p className="overflow-hidden pl-10 text-[0.9375rem] leading-relaxed text-muted">
            <span className="block pt-1.5">{part.text}</span>
          </p>
        </div>
      </li>
    );
  });

  const tabs =
    items.length > 1 ? (
      <div role="tablist" aria-label="Choose a treatment" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {items.map((it, i) => (
          <button
            key={it.model}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={`shrink-0 rounded-sm px-3.5 py-2 text-sm font-medium transition-colors ${
              i === index ? "bg-petrol text-white" : "bg-white text-petrol hover:bg-white/70"
            }`}
          >
            {it.tab}
          </button>
        ))}
      </div>
    ) : null;

  const cta = (
    <>
      <Link href={item.ctaHref} className="btn btn-primary min-h-11 px-5">
        {item.ctaLabel}
        <Icon name="arrow" className="arrow" />
      </Link>
      <Link href={item.contactHref} className="text-sm font-medium text-accent hover:text-petrol">
        Ask about your case
      </Link>
    </>
  );

  return (
    <section aria-labelledby={headingId} className="relative">
      <div ref={track} className={still ? "" : "h-[320vh]"}>
        <div className={still ? "" : "sticky top-0 h-[100svh] overflow-hidden"}>
          <div className="container-x grid h-full grid-rows-[auto_1fr_auto] gap-4 pt-24 pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:grid-cols-12 lg:grid-rows-1 lg:gap-8 lg:pt-28 lg:pb-10">
            <div className="flex flex-col lg:col-span-4">
              {tabs ? <div className="mb-6">{tabs}</div> : null}
              <p className="eyebrow">{item.eyebrow}</p>
              <h2 id={headingId} className="display-md mt-4 text-balance text-ink">
                {item.title}
              </h2>
              <p className="mt-4 hidden max-w-sm text-[0.9375rem] leading-relaxed text-muted lg:block">{item.intro}</p>
              <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-3 lg:flex">{cta}</div>
              {!still ? (
                <p className="mt-auto hidden items-center gap-2 text-sm text-subtle lg:flex" aria-hidden="true">
                  <span className="relative flex h-6 w-4 justify-center rounded-full border border-subtle/60">
                    <span className="mt-1 h-1.5 w-0.5 animate-bounce rounded-full bg-subtle" />
                  </span>
                  Scroll to take it apart
                </p>
              ) : null}
            </div>

            <div className={`relative min-h-0 lg:col-span-5 ${still ? "h-[70vh]" : "h-full"}`}>
              <div className="absolute inset-0 rounded-xl bg-[radial-gradient(60%_55%_at_50%_45%,#ffffff_0%,var(--color-bone)_70%,transparent_100%)]" aria-hidden="true" />
              {near && webgl ? <TeardownScene model={item.model} progress={progress} active={active} still={still} label={item.sceneLabel} /> : null}
              {!webgl ? <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-sm text-muted">The 3D model needs WebGL, which this browser does not support.</p> : null}
            </div>

            {/* Desktop: full list. Mobile: only the part being described. */}
            <ol className="hidden content-center gap-1 lg:col-span-3 lg:grid">{listItems}</ol>
            <div className="lg:hidden" aria-live="polite">
              {still ? (
                <ol className="grid gap-2">{listItems}</ol>
              ) : active >= 0 ? (
                <div key={`${index}-${active}`} className="animate-[fade-up_.5s_var(--ease-out-expo)_both] rounded-md bg-white p-4 shadow-soft">
                  <p className="font-semibold text-petrol">
                    {active + 1}. {parts[active].name}
                  </p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{parts[active].text}</p>
                </div>
              ) : (
                <p className="text-sm text-subtle">{done ? "Back together, working as one." : "Keep scrolling to see each part."}</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center gap-x-5 gap-y-3 pb-12 lg:hidden">{cta}</div>
    </section>
  );
}
