/**
 * Clinic facts. Source of truth: navidentclinic.com (contact page, footer,
 * about page). Do not edit values here without confirming with the clinic.
 */
export const site = {
  name: "Navident Clinic",
  shortName: "Navident",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://navidentclinic.com").replace(/\/$/, ""),
  tagline: "Elevating the standard of dental care with precision and expertise.",
  foundedYear: 2015,
  phone: {
    display: "+355 69 999 4333",
    href: "tel:+355699994333",
  },
  whatsapp: {
    number: "355699994333",
    display: "+355 69 999 4333",
  },
  email: "info@navidentclinic.com",
  address: {
    street: "Rruga Don Bosco",
    postalCode: "1001",
    city: "Tirana",
    country: "Albania",
    countryCode: "AL",
    full: "Rruga Don Bosco, 1001, Tirana, Albania",
  },
  geo: { lat: 41.3439092, lng: 19.8011965 },
  maps: {
    place:
      "https://www.google.com/maps/place/NaviDent+Clinic/@41.3439092,19.8011965,17z/data=!4m8!3m7!1s0x135031455e3fc4f5:0xa75bb918c5817d8f!8m2!3d41.3439092!4d19.8011965!9m1!1b1!16s%2Fg%2F11xkptgm1x",
    embed: "https://maps.google.com/maps?q=41.342611,19.800750&t=&z=17&ie=UTF8&iwloc=&output=embed",
    directions: "https://www.google.com/maps/dir/?api=1&destination=41.3439092,19.8011965",
  },
  hours: [
    { day: "Monday", short: "Mo", open: "08:00", close: "19:00" },
    { day: "Tuesday", short: "Tu", open: "08:00", close: "19:00" },
    { day: "Wednesday", short: "We", open: "08:00", close: "19:00" },
    { day: "Thursday", short: "Th", open: "08:00", close: "19:00" },
    { day: "Friday", short: "Fr", open: "08:00", close: "19:00" },
    { day: "Saturday", short: "Sa", open: "08:00", close: "12:00" },
    { day: "Sunday", short: "Su", open: null, close: null },
  ],
  languages: ["English", "Italian"],
} as const;

export const whatsappMessages = {
  general: "Hi, I'd like to learn more about dental treatments at Navident",
  italyVisits: "Hi, I'd like to know when you'll next be in Italy for in-person consultations.",
} as const;

export function whatsappHref(text?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function treatmentWhatsappText(treatmentName: string): string {
  return `Hi, I'd like to learn more about ${treatmentName} at Navident`;
}
