import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import { categoryId, getContent, getPost } from "@/content";
import type { PostBlock } from "@/content/types";
import { site, whatsappHref, whatsappMessages } from "@/content/site";
import { resolveLocale } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Faq } from "@/components/sections/Faq";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getContent(locale).posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};
  return pageMetadata({
    locale,
    path: routes.post(slug),
    title: post.title,
    description: post.description,
    image: post.image,
    type: "article",
    publishedTime: post.date,
  });
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return (
        <h2 id={block.id} className="scroll-mt-28">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 id={block.id} className="scroll-mt-28">
          {block.text}
        </h3>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </List>
      );
    }
    case "faq":
      return (
        <section className="!mt-16" aria-label={block.title}>
          <p className="eyebrow">FAQ</p>
          <h2 className="!mt-4">{block.title}</h2>
          <div className="mt-8">
            <Faq items={block.items} />
          </div>
        </section>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const post = getPost(locale, slug);
  if (!post) notFound();

  const { posts } = getContent(locale);
  const toc = post.blocks.filter((b): b is Extract<PostBlock, { id: string }> => b.type === "h2");
  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const base = lp(locale, routes.blog);
  const url = `${site.url}${lp(locale, routes.post(slug))}`;

  return (
    <>
      <article>
        <header className="bg-ivory pt-28 lg:pt-36">
          <div className="container-x">
            <div className="mx-auto max-w-4xl pb-14">
              <Breadcrumbs
                items={[
                  { name: "Home", href: lp(locale) },
                  { name: "Journal", href: base },
                  { name: post.title, href: lp(locale, routes.post(slug)) },
                ]}
              />
              <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] tracking-[0.18em] text-subtle uppercase">
                <Link href={`${base}?category=${categoryId(post.category)}`} className="text-brand-700 hover:text-brand-900">
                  {post.category}
                </Link>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime} min read</span>
              </p>
              <h1 className="display-lg mt-6 text-balance text-ink">{post.title}</h1>
              <p className="lead mt-6 max-w-3xl">{post.description}</p>
              {post.author ? <p className="mt-6 text-sm text-ink">By {post.author}</p> : null}
            </div>
          </div>
          <div className="container-x">
            <div className="relative mx-auto aspect-[16/9] max-w-6xl overflow-hidden rounded-sm md:aspect-[21/9]">
              <Image src={post.image} alt="" fill priority sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
            </div>
          </div>
        </header>

        <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            {toc.length > 1 ? (
              <nav aria-label="Table of contents" className="sticky top-28">
                <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-subtle uppercase">In this article</p>
                <ol className="mt-4 space-y-1 border-l border-line">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm leading-snug text-muted hover:border-brand-800 hover:text-brand-800">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
          </aside>

          <div className="prose-article min-w-0 lg:col-span-6">
            {post.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>

          <aside className="lg:col-span-3">
            <div className="rounded-sm border border-line p-6 lg:sticky lg:top-28">
              <p className="font-display text-lg leading-snug text-ink">Questions about your case?</p>
              <p className="mt-2 text-sm text-muted">Get a free consultation and written quote.</p>
              <div className="mt-5 grid gap-2">
                <ButtonLink href={lp(locale, routes.contact)} className="min-h-11 !px-4">
                  Free Consultation
                </ButtonLink>
                <ButtonLink href={whatsappHref(whatsappMessages.general)} variant="whatsapp" icon="whatsapp" className="min-h-11 !px-4">
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length ? (
        <section className="section-y border-t border-line bg-ivory">
          <div className="container-x">
            <h2 className="display-md text-ink">More in {post.category}</h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} href={`${base}/${p.slug}`} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title="Begin your journey to a perfect smile."
        text="Receive a comprehensive treatment plan and cost estimate from our medical team based on global clinical standards."
        contactHref={lp(locale, routes.contact)}
        whatsappText={whatsappMessages.general}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: `${site.url}${post.image}`,
          datePublished: post.date,
          url,
          mainEntityOfPage: url,
          author: post.author ? { "@type": post.author.startsWith("Dr.") ? "Person" : "Organization", name: post.author } : { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name, "@id": `${site.url}/#clinic` },
        }}
      />
    </>
  );
}
