import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/types";
import { formatDate } from "@/lib/format";

export function PostCard({ post, href, featured }: { post: Post; href: string; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col ${featured ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-8" : ""}`}>
      <div className={`relative overflow-hidden bg-bone ${featured ? "aspect-[4/3] lg:col-span-7" : "aspect-[3/2]"}`}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "pt-8 lg:col-span-5 lg:pt-0" : "pt-5"}`}>
        <p className="flex flex-wrap gap-x-3 font-mono text-[0.6875rem] tracking-[0.04em] text-subtle uppercase">
          <span className="text-ink">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readTime} min</span>
        </p>
        <h3 className={`${featured ? "display-md" : "text-[1.3125rem] leading-snug font-light tracking-[-0.02em]"} mt-3 text-balance text-ink`}>
          <Link href={href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px] after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-3 text-[0.9375rem] leading-relaxed text-muted ${featured ? "" : "line-clamp-2"}`}>{post.excerpt}</p>
        {post.author ? <p className="mt-auto pt-4 font-mono text-[0.6875rem] text-subtle uppercase">{post.author}</p> : null}
      </div>
    </article>
  );
}
