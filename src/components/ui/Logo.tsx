/**
 * Typographic wordmark. The original logo files referenced by
 * navidentclinic.com (navident-logo-header.png / navident-logo-white.png)
 * return 404 on the live server; replace this component's contents with the
 * official SVG when the clinic supplies it.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const color = tone === "light" ? "text-white" : "text-brand-900";
  return (
    <span className={`inline-flex flex-col leading-none ${color} ${className}`}>
      <span className="font-display text-[1.65rem] font-normal tracking-[0.06em]">
        Navi<span className="font-medium">Dent</span>
      </span>
      <span className={`mt-1 text-[0.55rem] font-medium tracking-[0.42em] uppercase ${tone === "light" ? "text-white/60" : "text-brand-700"}`}>
        Dental Clinic
      </span>
    </span>
  );
}
