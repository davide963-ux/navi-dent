/**
 * Typographic wordmark. The original logo files referenced by
 * navidentclinic.com (navident-logo-header.png / navident-logo-white.png)
 * return 404 on the live server; replace this component's contents with the
 * official SVG when the clinic supplies it.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span className={`inline-flex items-baseline gap-3 leading-none ${light ? "text-white" : "text-ink"} ${className}`}>
      <span className="text-[1.0625rem] font-medium tracking-[0.28em] uppercase">Navident</span>
      <span className={`hidden font-mono text-[0.625rem] tracking-[0.08em] uppercase sm:inline ${light ? "text-white/50" : "text-subtle"}`}>
        Tirana
      </span>
    </span>
  );
}
