const en = {
  nav: {
    home: "Home",
    treatments: "Treatments",
    about: "About",
    clinic: "Our Clinic",
    team: "Our Team",
    results: "Results",
    stories: "Patient Stories",
    blog: "Journal",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
  },
  cta: {
    consultation: "Book a Consultation",
    freeConsultation: "Free Consultation",
    quote: "Request a Quote",
    whatsapp: "WhatsApp",
    whatsappNow: "Chat on WhatsApp",
    call: "Call",
    learnMore: "Learn more",
    viewAll: "View all",
    readMore: "Read article",
  },
  common: {
    from: "From",
    perArch: "per arch",
    minRead: "min read",
    by: "By",
  },
} as const;

export default en;
export type Dictionary = typeof en;
