import { Suspense } from "react";
import type { Metadata } from "next";
import { blogCategories, getContent } from "@/content";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { lp, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: routes.blog,
    title: "Journal — Dental Tourism, Treatments & Patient Stories",
    description: "Expert insights on dental tourism, treatments, patient stories, and traveling to Albania for dental care.",
    image: "/images/tirana/skanderbeg.jpg",
  });
}

export default async function BlogPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { posts } = getContent(locale);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);
  const base = lp(locale, routes.blog);

  return (
    <>
      <PageHero
        eyebrow="Insights & Stories"
        title="The Navident Journal"
        lead="Expert insights on dental tourism, treatments, patient stories, and traveling to Albania for dental care."
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: "Journal", href: base },
        ]}
      />
      <section className="pt-16 md:pt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-8">Featured</p>
            <PostCard post={featured} href={`${base}/${featured.slug}`} featured />
          </Reveal>
        </div>
      </section>
      <section className="section-y">
        <div className="container-x border-t border-line pt-16">
          {/* The fallback is server-rendered so every article link is in the static HTML. */}
          <Suspense
            fallback={
              <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <PostCard key={p.slug} post={p} href={`${base}/${p.slug}`} />
                ))}
              </div>
            }
          >
            <BlogIndex posts={rest} categories={blogCategories} postHrefBase={base} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
