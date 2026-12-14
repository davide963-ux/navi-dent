import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import { lp, routes } from "@/lib/routes";

export default function NotFound() {
  const locale = defaultLocale;
  return (
    <section className="flex min-h-[80vh] items-center bg-paper pt-24">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-xl mt-6 text-ink">This page could not be found.</h1>
        <p className="lead mt-6">The page may have moved. These links will take you where you need to go.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={lp(locale)} className="btn btn-primary">
            Back to home
          </Link>
          <Link href={lp(locale, routes.treatments)} className="btn btn-outline">
            Treatments
          </Link>
          <Link href={lp(locale, routes.contact)} className="btn btn-outline">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
