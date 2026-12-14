import type { Locale } from "@/i18n/config";
import { lp } from "@/lib/routes";
import { PageHero } from "./PageHero";

interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export function LegalPage({ locale, doc, path }: { locale: Locale; doc: LegalDoc; path: string }) {
  return (
    <>
      <PageHero
        eyebrow={`Last updated: ${doc.updated}`}
        title={doc.title}
        lead={doc.intro}
        crumbs={[
          { name: "Home", href: lp(locale) },
          { name: doc.title, href: lp(locale, path) },
        ]}
      />
      <div className="container-x section-y">
        <div className="prose-article max-w-3xl">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 30)} className="mt-4">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
