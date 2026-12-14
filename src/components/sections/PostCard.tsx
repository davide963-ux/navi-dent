import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/types";
import { formatDate } from "@/lib/format";

export function PostCard({ post, href, featured }: { post: Post; href: string; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col ${featured ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10" : ""}`}>
      <div className={`relative overflow-hidden rounded-lg bg-bone ${featured ? "aspect-[4/3] lg:col-span-7" : "aspect-[3/2]"}`}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-petrol backdrop-blur">{post.category}</span>
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "pt-8 lg:col-span-5 lg:pt-0" : "pt-5"}`}>
        <h3 className={`${featured ? "display-md" : "text-xl leading-snug font-semibold tracking-[-0.01em]"} text-balance text-ink group-hover:text-accent`}>
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-3 text-[0.9375rem] leading-relaxed text-muted ${featured ? "" : "line-clamp-2"}`}>{post.excerpt}</p>
        <p className="mt-auto pt-4 text-sm text-subtle">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readTime} min read
        </p>
      </div>
    </article>
  );
}
