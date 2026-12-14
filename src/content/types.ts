export interface TextSection {
  heading: string;
  paragraphs: string[];
}

export interface PriceItem {
  name: string;
  note?: string;
  range: string;
}

export interface Step {
  title: string;
  text: string;
}

/** Reference to an FAQ entry published inside a blog article. */
export interface FaqRef {
  post: string;
  index: number;
}

export interface Treatment {
  slug: string;
  name: string;
  shortName: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  startingPrice: number;
  priceUnit?: string;
  intro: TextSection;
  costSection?: TextSection;
  steps?: Step[];
  options?: TextSection;
  extraSections?: TextSection[];
  benefits: string[];
  prices: PriceItem[];
  recovery: string[];
  faqs: FaqRef[];
  caseStudies: string[];
  relatedPosts: string[];
  featured: boolean;
}

export interface Person {
  slug?: string;
  name: string;
  role: string;
  image: string;
  imagePosition?: string;
  focus?: string[];
  specialisations?: { label: string; href: string }[];
  education?: string[];
  certifications?: string[];
  bio?: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  country: string;
  treatment?: string;
  date?: string;
  source: "google" | "website";
  image?: string;
  caseStudy?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GalleryCategory {
  id: string;
  label: string;
  description: string;
  images: GalleryImage[];
}

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2" | "h3"; id: string; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "faq"; title: string; items: { q: string; a: string }[] };

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  /** Minutes. */
  readTime: number;
  author: string | null;
  excerpt: string;
  featured: boolean;
  image: string;
  blocks: PostBlock[];
}
