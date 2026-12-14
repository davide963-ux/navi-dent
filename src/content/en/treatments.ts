import type { Treatment } from "../types";

/**
 * Treatment content and prices, transcribed from navidentclinic.com/en/treatments/*.
 * FAQ entries are pulled from the clinic's own published articles (see `faqs`).
 */
export const treatments: Treatment[] = [
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Implants",
    image: "/images/treatments/dental-implants.jpg",
    imageAlt: "Dental implant treatment at Navident Clinic, Tirana",
    seoTitle: "Dental Implants in Albania | Navident Tirana",
    seoDescription: "Premium dental implants in Albania. Save up to 70% with top surgeons. Free consultation.",
    summary:
      "Replace missing teeth with premium quality implants. We use cutting-edge technology for natural-looking, long-lasting results.",
    startingPrice: 500,
    intro: {
      heading: "What are dental implants?",
      paragraphs: [
        "Dental implants are artificial titanium roots placed into the jawbone to replace missing teeth. At Navident, we use premium-brand implants with a success rate exceeding 98%.",
        "The procedure is minimally invasive and performed under local anesthesia. Our surgeons have over 15 years of experience and use computer-guided navigation technology for maximum precision.",
      ],
    },
    benefits: [
      "Natural appearance and superior comfort",
      "Lasts over 25 years with proper care",
      "Preserves jawbone health",
      "No impact on adjacent teeth",
      "98%+ success rate",
      "Save up to 70% compared to European prices",
    ],
    prices: [
      { name: "Single implant", note: "Including abutment", range: "€500 – €800" },
      { name: "Implant + crown", range: "€800 – €1,200" },
      { name: "All-on-4 (per arch)", note: "Per arch, including temporary", range: "€4,000 – €6,000" },
      { name: "All-on-6 (per arch)", note: "Per arch, including temporary", range: "€5,500 – €7,500" },
    ],
    recovery: [
      "Recovery time ranges from 3 to 6 months for full osseointegration. Sutures are removed after 7-10 days. Most patients return to normal activities within 2-3 days of surgery.",
      "We provide detailed post-operative instructions and 24/7 phone support during recovery. Follow-up appointments can also be conducted via video consultation.",
    ],
    faqs: [
      { post: "single-tooth-implant-albania-cost", index: 0 },
      { post: "single-tooth-implant-albania-cost", index: 1 },
      { post: "single-tooth-implant-albania-cost", index: 2 },
      { post: "dental-implant-brands-compared", index: 2 },
      { post: "dental-implant-guarantee-albania", index: 1 },
      { post: "dental-implant-complications-aftercare", index: 0 },
    ],
    caseStudies: ["case-study-paolo-r-implants", "case-study-petra-s-implants"],
    relatedPosts: ["single-tooth-implant-albania-cost", "dental-implant-brands-compared", "bone-grafting-albania"],
    featured: true,
  },
  {
    slug: "veneers",
    name: "Veneers",
    shortName: "Veneers",
    image: "/images/treatments/veneers.jpg",
    imageAlt: "Porcelain veneers at Navident Clinic, Tirana",
    seoTitle: "Dental Veneers in Albania | Navident Tirana",
    seoDescription: "E-max porcelain dental veneers in Albania. Perfect smile at affordable prices. Free consultation.",
    summary:
      "Transform your smile with premium porcelain veneers. Exceptional aesthetic results with a minimally invasive procedure.",
    startingPrice: 250,
    intro: {
      heading: "Porcelain veneers",
      paragraphs: [
        "Dental veneers are thin porcelain shells bonded to the front surface of teeth to improve their appearance. They are ideal for correcting stained, chipped, uneven, or gapped teeth.",
        "At Navident, we use latest-generation E-max porcelain veneers, crafted in our in-house laboratory for total quality control and fast turnaround times.",
      ],
    },
    benefits: [
      "Perfect smile in just 2 appointments",
      "Completely natural appearance",
      "Stain-resistant",
      "15-20 year lifespan",
    ],
    prices: [
      { name: "Single veneer (E-max)", range: "€250 – €350" },
      { name: "Full set (8-10 veneers)", range: "€2,000 – €3,000" },
      { name: "Hollywood Smile (20 veneers)", range: "€4,000 – €5,500" },
    ],
    recovery: [
      "No significant recovery time. You may experience mild sensitivity for 1-2 weeks after placement. Avoid very hard foods for the first 48 hours.",
    ],
    faqs: [
      { post: "composite-vs-porcelain-veneers", index: 0 },
      { post: "hollywood-smile-makeover-albania", index: 1 },
      { post: "veneers-albania-vs-turkey", index: 1 },
      { post: "veneers-vs-crowns-comparison", index: 0 },
      { post: "composite-vs-porcelain-veneers", index: 2 },
    ],
    caseStudies: ["case-study-david-h-veneers"],
    relatedPosts: ["composite-vs-porcelain-veneers", "veneers-vs-crowns-comparison", "veneers-albania-vs-turkey"],
    featured: true,
  },
  {
    slug: "crowns-bridges",
    name: "Crowns & Bridges",
    shortName: "Crowns & Bridges",
    image: "/images/treatments/crowns-bridges.jpg",
    imageAlt: "Zirconia and E-max crowns and bridges at Navident Clinic",
    seoTitle: "Dental Crowns & Bridges in Albania | Navident Tirana",
    seoDescription:
      "Zirconia and E-max crowns and bridges crafted in our in-house laboratory in Tirana. Transparent pricing, free consultation.",
    summary:
      "Restore functionality and aesthetics of your teeth with premium crowns and bridges crafted in our in-house laboratory.",
    startingPrice: 200,
    intro: {
      heading: "Dental crowns and bridges",
      paragraphs: [
        "Dental crowns are caps that completely cover a damaged tooth, restoring its shape, size, and function. Dental bridges replace one or more missing teeth by anchoring to adjacent teeth.",
        "We use state-of-the-art materials like zirconia and lithium disilicate (E-max) to ensure strength and a natural appearance indistinguishable from real teeth.",
      ],
    },
    benefits: [
      "Full restoration of chewing function",
      "Premium biocompatible materials",
      "Completed in 3-5 business days",
      "5-year warranty",
    ],
    prices: [
      { name: "Zirconia crown", range: "€200 – €350" },
      { name: "E-max crown", range: "€250 – €400" },
      { name: "Bridge (3 units)", range: "€600 – €1,000" },
    ],
    recovery: [
      "After placement of the permanent crown or bridge, there may be slight sensitivity for a few days. It is recommended to avoid very hard or sticky foods for the first week.",
    ],
    faqs: [
      { post: "zirconia-vs-emax-crowns", index: 0 },
      { post: "zirconia-vs-emax-crowns", index: 1 },
      { post: "veneers-vs-crowns-comparison", index: 1 },
      { post: "full-mouth-restoration-albania", index: 1 },
    ],
    caseStudies: ["case-study-giulia-m-bridges"],
    relatedPosts: ["zirconia-vs-emax-crowns", "veneers-vs-crowns-comparison", "full-mouth-restoration-albania"],
    featured: true,
  },
  {
    slug: "all-on-4",
    name: "All-on-4 Implants",
    shortName: "All-on-4",
    image: "/images/treatments/all-on-4.jpg",
    imageAlt: "All-on-4 full-arch implant treatment at Navident Clinic",
    seoTitle: "All-on-4 Implants in Albania | Navident Tirana",
    seoDescription:
      "Replace a full arch with four implants and a fixed bridge. Temporary teeth in 24 hours, written guarantee, from €4,000 per arch in Tirana.",
    summary:
      "Replace a full arch of teeth with just four implants and a fixed bridge. Temporary teeth in 24 hours, certified implants, and a written guarantee — up to 70% less than the UK or Italy.",
    startingPrice: 4000,
    priceUnit: "per arch",
    intro: {
      heading: "What is All-on-4?",
      paragraphs: [
        "All-on-4 is an implant technique that restores a full dental arch with just four implants, supporting a fixed, non-removable bridge. It is the ideal solution for patients who have lost many teeth or wear dentures and want fixed, stable, natural-looking teeth.",
        "By placing two straight implants at the front and two angled implants at the back, All-on-4 makes the most of the available bone — avoiding bone grafting in most cases and reducing both treatment time and cost.",
      ],
    },
    costSection: {
      heading: "How much does All-on-4 cost in Albania?",
      paragraphs: [
        "At Navident, All-on-4 starts from €4,000 per arch, compared with the €12,000–€18,000 a private clinic in the UK or Italy typically charges — a saving of up to 70% on the same treatment, using the same international implant brands and the same clinical standards.",
        "The quote you receive before you travel is fixed and in writing: no surprises when you arrive. It covers the implants, the temporary prosthesis, the final prosthesis, and post-operative check-ups.",
      ],
    },
    steps: [
      {
        title: "Free online consultation",
        text: "We review your panoramic X-ray and medical history and prepare a personalised treatment plan before you arrive in Tirana.",
      },
      {
        title: "Implant placement",
        text: "Surgery is performed under local anaesthetic, with sedation on request. Computer-guided surgery ensures maximum precision.",
      },
      {
        title: "Fixed teeth in 24 hours",
        text: "You receive a fixed temporary bridge the very next day, so you are never left without teeth.",
      },
      {
        title: "Final prosthesis",
        text: "After about 2–3 months, once osseointegration is complete, we fit the permanent prosthesis on a second short trip.",
      },
    ],
    options: {
      heading: "All-on-4, All-on-6 or zygomatic implants?",
      paragraphs: [
        "All-on-4 is the most common and efficient solution for most patients. Where the bone allows or extra stability is preferred, All-on-6 spreads the load across six implants. In cases of severe bone loss in the upper jaw, zygomatic implants offer an alternative to bone grafting. At your consultation we recommend the option best suited to your case.",
      ],
    },
    extraSections: [
      {
        heading: "Implant brands and materials",
        paragraphs: [
          "We use only CE-certified implants from recognised international brands. With every treatment you receive an implant passport bearing the serial number and manufacturer warranty, confirming the authenticity of the materials used.",
        ],
      },
      {
        heading: "Guarantee and aftercare",
        paragraphs: [
          "Every All-on-4 treatment is covered by a written guarantee. We provide detailed post-operative instructions, support throughout recovery, and follow-ups that can be carried out via video consultation once you are back home. Our team speaks English and Italian, so there is never any misunderstanding about your care.",
        ],
      },
    ],
    benefits: [
      "Fixed temporary teeth in just 24 hours",
      "A full arch with just 4 implants",
      "Save up to 70% vs Italy and the UK",
      "CE-certified implants with implant passport",
      "Fixed written quote before you travel",
      "Italian- and English-speaking team",
      "Written guarantee and aftercare",
    ],
    prices: [
      { name: "All-on-4 (per arch)", note: "Including same-day temporary", range: "€4,000 – €6,000" },
      { name: "All-on-6 (per arch)", note: "More stability where there is bone loss", range: "€5,500 – €7,500" },
    ],
    recovery: [
      "You receive a fixed temporary bridge within 24 hours of surgery, so you are never without teeth. Sutures are removed after 7–10 days and a soft diet is recommended for the first 2–3 weeks.",
      "The permanent prosthesis is fitted after about 2–3 months — the time needed for full osseointegration — on a second short trip to Tirana. Follow-up appointments can also be conducted via video consultation.",
    ],
    faqs: [
      { post: "all-on-4-implants-complete-guide", index: 0 },
      { post: "all-on-4-implants-complete-guide", index: 1 },
      { post: "all-on-4-vs-all-on-6", index: 0 },
      { post: "all-on-4-vs-all-on-6", index: 1 },
      { post: "all-on-4-vs-all-on-6", index: 2 },
      { post: "how-many-days-dental-implants-albania", index: 1 },
    ],
    caseStudies: [],
    relatedPosts: ["all-on-4-implants-complete-guide", "all-on-4-vs-all-on-6", "same-day-dental-implants-albania"],
    featured: true,
  },
  {
    slug: "hollywood-smile",
    name: "Hollywood Smile",
    shortName: "Hollywood Smile",
    image: "/images/treatments/hollywood-smile.jpg",
    imageAlt: "Navident team member holding up a gloved hand with the word Smile written on it",
    seoTitle: "Hollywood Smile in Albania | Navident Tirana",
    seoDescription:
      "A complete smile makeover with custom E.max veneers and zirconia crowns, designed digitally and crafted in our in-house lab in Tirana.",
    summary:
      "A complete smile makeover with custom veneers and crowns for bright, symmetrical, natural-looking teeth. Designed digitally and crafted in our in-house lab — up to 70% less than the UK or Italy.",
    startingPrice: 150,
    intro: {
      heading: "What is a Hollywood Smile?",
      paragraphs: [
        "A Hollywood Smile is a cosmetic dentistry treatment that redesigns your entire smile by applying custom veneers and crowns to the visible teeth. The result is a bright, symmetrical and well-proportioned smile that still looks natural: shape, colour and alignment are all planned around your face and your expectations.",
        "It is the ideal solution for anyone who wants to correct chipped, stained, worn, slightly crooked or gapped teeth and achieve a complete transformation without long orthodontic treatment.",
      ],
    },
    costSection: {
      heading: "How much does a Hollywood Smile cost in Albania?",
      paragraphs: [
        "At Navident, E.max veneers start from €250 per tooth and zirconia crowns from €200 per tooth, compared with the €600–€1,200 typically charged in the UK or Italy — a saving of up to 70% on the same treatment, using the same materials and the same clinical standards.",
        "The quote you receive before you travel is fixed and in writing, and it covers the smile design, the temporaries and the final work.",
      ],
    },
    steps: [
      {
        title: "Free online consultation",
        text: "We review your photos and panoramic X-ray and prepare a personalised treatment plan before you arrive in Tirana.",
      },
      {
        title: "Digital Smile Design",
        text: "We design your new smile digitally, so you can preview the result before we start.",
      },
      {
        title: "Preparation and temporaries",
        text: "We prepare the teeth conservatively and fit aesthetic temporaries that you wear between trips.",
      },
      {
        title: "Final veneers and crowns",
        text: "Our in-house lab crafts your custom restorations, which are bonded on a second short trip.",
      },
    ],
    options: {
      heading: "Veneers, crowns or whitening — what is right for you?",
      paragraphs: [
        "E.max veneers are ideal for healthy front teeth you want to enhance cosmetically, while zirconia crowns suit more damaged or root-treated teeth. When the smile is already well aligned and only needs more brightness, professional whitening may be enough. At your consultation we recommend the combination best suited to your case.",
      ],
    },
    extraSections: [
      {
        heading: "Materials we use",
        paragraphs: [
          "We use high-quality E.max ceramic and zirconia — biocompatible materials that faithfully reproduce the translucency of natural enamel. Every restoration is made to measure in our in-house lab to ensure precision, aesthetics and fast turnaround.",
        ],
      },
      {
        heading: "Guarantee and aftercare",
        paragraphs: [
          "Every Hollywood Smile is covered by a written guarantee. We provide detailed instructions, support throughout your journey, and follow-ups that can be carried out via video consultation once you are back home. Our team speaks English and Italian, so there is never any misunderstanding about your treatment.",
        ],
      },
    ],
    benefits: [
      "A bright, symmetrical smile designed just for you",
      "Natural porcelain and zirconia, custom-shaded",
      "Digital Smile Design: preview your result before we start",
      "In-house lab for a precise fit and fast turnaround",
      "Most cases completed in two short trips to Tirana",
      "Save up to 70% vs Italy and the UK",
      "Written guarantee and aftercare",
    ],
    prices: [
      { name: "E.max veneer (per tooth)", note: "Made to measure in our in-house lab", range: "€250 – €350" },
      { name: "Zirconia crown (per tooth)", note: "Ideal for damaged or root-treated teeth", range: "€200 – €300" },
      { name: "Full Hollywood Smile", note: "Up to 20 units, full smile", range: "€4,000 – €6,000" },
      { name: "Professional whitening", note: "In-clinic, single session", range: "€150 – €250" },
    ],
    recovery: [
      "A Hollywood Smile is a minimally invasive treatment: it requires no surgery and recovery is quick. Between trips you wear aesthetic temporaries, so your smile always looks presentable.",
      "In the first few days after the final veneers or crowns are fitted, mild sensitivity is normal and settles on its own. With good oral hygiene and regular check-ups, the restorations keep their appearance for years.",
    ],
    faqs: [
      { post: "hollywood-smile-makeover-albania", index: 0 },
      { post: "hollywood-smile-makeover-albania", index: 1 },
      { post: "teeth-whitening-albania", index: 1 },
      { post: "veneers-albania-vs-turkey", index: 1 },
    ],
    caseStudies: ["case-study-david-h-veneers"],
    relatedPosts: ["hollywood-smile-makeover-albania", "teeth-whitening-albania", "maria-milan-tirana-new-smile"],
    featured: true,
  },
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    shortName: "General Dentistry",
    image: "/images/treatments/general-dentistry.jpg",
    imageAlt: "General dentistry and professional cleaning at Navident Clinic",
    seoTitle: "General Dentistry in Tirana | Navident Clinic",
    seoDescription:
      "Professional cleaning, aesthetic fillings, extractions and whitening in Tirana, with digital diagnostics and transparent pricing.",
    summary:
      "Complete dental care for the whole family. From professional cleaning to aesthetic fillings, with modern technology and a gentle approach.",
    startingPrice: 30,
    intro: {
      heading: "General dental care",
      paragraphs: [
        "Navident offers a comprehensive range of general dentistry services to maintain oral health for the whole family. Our dentists combine clinical expertise and empathy for a comfortable experience.",
        "Every visit starts with a complete diagnosis using digital X-rays and 3D intraoral scanner for a personalized treatment plan.",
      ],
    },
    benefits: [
      "Diagnosis with advanced digital technology",
      "Painless and minimally invasive approach",
      "Latest-generation aesthetic materials",
      "Transparent pricing with no surprises",
    ],
    prices: [
      { name: "Professional cleaning", range: "€50 – €80" },
      { name: "Aesthetic filling", range: "€40 – €80" },
      { name: "Simple extraction", range: "€30 – €60" },
      { name: "Professional whitening", range: "€200 – €300" },
    ],
    recovery: [
      "Most general dentistry treatments require no recovery time. For extractions, rest for 24 hours and soft foods for 2-3 days is recommended.",
    ],
    faqs: [
      { post: "teeth-whitening-albania", index: 0 },
      { post: "teeth-whitening-albania", index: 1 },
      { post: "teeth-whitening-albania", index: 2 },
    ],
    caseStudies: [],
    relatedPosts: ["teeth-whitening-albania", "how-to-choose-dental-clinic-albania", "is-dental-tourism-albania-safe"],
    featured: false,
  },
];

export const treatmentOrder = treatments.map((t) => t.slug);
