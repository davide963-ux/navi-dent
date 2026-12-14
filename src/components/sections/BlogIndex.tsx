"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import type { Post } from "@/content/types";
import { PostCard } from "./PostCard";

interface Props {
  posts: Post[];
  categories: readonly { id: string; label: string }[];
  postHrefBase: string;
}

const PAGE = 9;

export function BlogIndex({ posts, categories, postHrefBase }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("category") ?? "all";
  const [limit, setLimit] = useState(PAGE);

  const filtered = useMemo(() => {
    const label = categories.find((c) => c.id === active)?.label;
    return label ? posts.filter((p) => p.category === label) : posts;
  }, [active, posts, categories]);

  const select = (id: string) => {
    setLimit(PAGE);
    router.replace(id === "all" ? pathname : `${pathname}?category=${id}`, { scroll: false });
  };

  const tabs = [{ id: "all", label: "All" }, ...categories];

  return (
    <>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter articles by category">
        {tabs.map((t) => {
          const count = t.id === "all" ? posts.length : posts.filter((p) => p.category === t.label).length;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active === t.id}
              onClick={() => select(t.id)}
              className={`shrink-0 border px-4 py-2 font-mono text-[0.6875rem] tracking-[0.06em] uppercase transition-colors ${
                active === t.id ? "border-ink bg-ink text-white" : "border-line text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {t.label} <span className="ml-1 text-xs opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} articles
      </p>

      <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, limit).map((p) => (
          <PostCard key={p.slug} post={p} href={`${postHrefBase}/${p.slug}`} />
        ))}
      </div>

      {filtered.length > limit ? (
        <div className="mt-16 flex justify-center">
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn btn-outline">
            Load more articles
          </button>
        </div>
      ) : null}
    </>
  );
}
