/**
 * Typographic wordmark. The original logo files referenced by
 * navidentclinic.com (navident-logo-header.png / navident-logo-white.png)
 * return 404 on the live server; replace this component's contents with the
 * official SVG when the clinic supplies it.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`text-[1.5rem] font-semibold tracking-[-0.03em] ${light ? "text-white" : "text-petrol"}`}
        style={{ fontVariationSettings: '"wdth" 80' }}
      >
        Navident
      </span>
      <span className={`mt-1 text-[0.6875rem] font-medium tracking-[0.01em] ${light ? "text-white/60" : "text-accent"}`}>Dental Clinic, Tirana</span>
    </span>
  );
}
