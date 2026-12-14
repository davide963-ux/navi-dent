"use client";

import { useState } from "react";
import type { GalleryCategory } from "@/content/types";
import { GalleryGrid } from "./GalleryGrid";

export function GalleryTabs({ categories }: { categories: GalleryCategory[] }) {
  const [active, setActive] = useState<string>("all");
  const visible = active === "all" ? categories : categories.filter((c) => c.id === active);
  const tabs = [{ id: "all", label: "All" }, ...categories.map((c) => ({ id: c.id, label: c.label }))];

  return (
    <>
      <div role="tablist" aria-label="Gallery categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={active === t.id}
            aria-controls="gallery-panel"
            onClick={() => setActive(t.id)}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors ${
              active === t.id ? "border-brand-800 bg-brand-800 text-white" : "border-line text-muted hover:border-brand-800 hover:text-brand-800"
            }`}
          >
            {t.label}
            <span className="ml-2 text-xs opacity-60">
              {t.id === "all" ? categories.reduce((n, c) => n + c.images.length, 0) : categories.find((c) => c.id === t.id)?.images.length}
            </span>
          </button>
        ))}
      </div>
      <div id="gallery-panel" role="tabpanel" className="mt-12 space-y-20">
        {visible.map((c) => (
          <section key={c.id} aria-labelledby={`g-${c.id}`}>
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
              <h2 id={`g-${c.id}`} className="display-sm text-ink">
                {c.label}
              </h2>
              <p className="text-sm text-subtle">{c.description}</p>
            </div>
            <GalleryGrid images={c.images} />
          </section>
        ))}
      </div>
    </>
  );
}
