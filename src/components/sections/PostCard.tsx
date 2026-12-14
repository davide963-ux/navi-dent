import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/types";
import { formatDate } from "@/lib/format";

export function PostCard({ post, href, featured }: { post: Post; href: string; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col ${featured ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-14" : ""}`}>
      <div className={`relative overflow-hidden rounded-sm bg-sand ${featured ? "aspect-[4/3]" : "aspect-[3/2]"}`}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "pt-8 lg:pt-0" : "pt-6"}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] tracking-[0.16em] text-subtle uppercase">
          <span className="text-brand-700">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readTime} min read</span>
        </p>
        <h3 className={`${featured ? "display-md" : "display-sm"} mt-4 text-balance text-ink transition-colors group-hover:text-brand-800`}>
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-4 text-[0.9375rem] leading-relaxed text-muted ${featured ? "" : "line-clamp-3"}`}>{post.excerpt}</p>
        {post.author ? <p className="mt-auto pt-5 text-xs text-subtle">By {post.author}</p> : null}
      </div>
    </article>
  );
}
