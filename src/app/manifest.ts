import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Navident — Dental Clinic in Tirana, Albania",
    short_name: "Navident",
    description:
      "Premium dental implants, veneers & All-on-4 in Tirana, Albania for European patients — same materials and standards at up to 70% lower cost.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f4c5c",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
