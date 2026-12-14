# Navident Clinic — Website

Redesign of [navidentclinic.com/en](https://navidentclinic.com/en) for Navident Clinic, Rruga Don Bosco, Tirana, Albania.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Every page is statically generated; only `/api/contact` runs on the server.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en
npm run build && npm start
npm run lint       # TypeScript check
```

Requires Node.js 20.9 or later.

## Environment

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and JSON-LD. Defaults to `https://navidentclinic.com`. |
| `CONTACT_WEBHOOK_URL` | Contact form delivery: the enquiry is POSTed as JSON (Zapier, Make, n8n, CRM…). |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form delivery by email through [Resend](https://resend.com). |

**Contact form.** With no delivery channel configured, `/api/contact` returns `503 not_configured`. The form then says plainly that the message was not sent, and offers to send the same text by WhatsApp or email. It never reports a false success. Server-side validation, a honeypot field and a per-instance rate limit are included.

## Project structure

```
src/
  app/
    [locale]/            Pages (home, treatments, about, clinic, doctors, gallery,
                         testimonials, blog, contact, privacy, terms)
    api/contact/         Contact form endpoint
    sitemap.ts, robots.ts, manifest.ts
    globals.css          Design tokens (@theme) and utilities
  components/
    layout/              Header (sticky, dropdowns, mobile menu), Footer, MobileContactBar
    sections/            TreatmentCard, TestimonialCard, PostCard, PersonCard, PriceList,
                         Faq, GalleryGrid (+ lightbox), GalleryTabs, BlogIndex,
                         ContactForm, CtaBanner, PageHero, HeroVideo, LegalPage
    ui/                  ButtonLink, Icon, Reveal, SectionHeading, StatCounter, Breadcrumbs, Logo
  content/
    site.ts              Contact details, hours, maps, WhatsApp helpers
    types.ts
    index.ts             Locale-aware content accessors
    en/                  Treatments, team, testimonials, gallery, page copy, 34 articles
  i18n/                  Locale config and UI dictionaries
  lib/                   Routes, SEO metadata, JSON-LD, formatting, contact validation
public/
  images/                Photography from the original site, resized and renamed
  media/hero.mp4         Hero video from the original site, re-encoded
```

## Content sources

All content was transcribed from the live site (`/en`, every treatment page, about, clinic, doctors, gallery, testimonials, contact, privacy, terms and all 34 blog articles). Prices, statistics, names, qualifications and reviews are unchanged. Comments in `src/content/**` name the source page.

Treatment FAQs are not written for this site. They are referenced from the clinic's own articles (`faqs: [{ post, index }]` in `treatments.ts`) and resolved at build time, so each one links back to its source article.

## Adding a language

1. Add the code to `locales` in `src/i18n/config.ts`.
2. Add `src/i18n/dictionaries/<code>.ts`.
3. Add `src/content/<code>/` mirroring `src/content/en/`, and register it in `src/content/index.ts`.

Routes, `hreflang` alternates and the sitemap pick up the new locale automatically.

## Design system

The visual language is "Porcelain & petrol". It is grounded in the clinic itself: porcelain and enamel surfaces, the petrol glass of its façade (the original brand `#0f4c5c`, deepened), and the Adriatic turquoise of its Tirana photography.

- **Colours.**
  - Petrol `#0c3b47` and `#072a33` for brand fields
  - Porcelain `#f6f8f8` and mist `#e3ebec` for surfaces
  - Graphite `#17262b` for text
  - Adriatic `#1f7f8a` (text-safe) and `#3fa7b0` (decorative) for accents
- **Type.** Instrument Sans only. Headlines use the semi-condensed width axis (`wdth` 82) at medium weight, in sentence case. Body text uses normal width. There are no all-caps or monospace labels.
- **Shape.** Tiered radii: panels `rounded-xl`, media `rounded-lg`, buttons `rounded-sm`. Large panels are inset from the page edges, like the hero frame.
- **Motion.** There is one orchestrated page-load moment in the hero (CSS in `globals.css`, section "Hero"): the frame opens, the headline lines rise, then the content fades in, with a scroll-linked drift where supported. Treatments are sticky cards that stack as you scroll (desktop only). Reviews change only on user action. Elsewhere there are light `Reveal` fades. Everything respects `prefers-reduced-motion`.

## 3D implant teardown

The homepage section after the treatments, `src/components/implant/`, is a scroll-driven exploded view of a dental implant. As the visitor scrolls, it separates the crown, abutment screw, abutment and titanium fixture above a jawbone and gum half-section, describes each part, and reassembles them.

- **Geometry.** Every part is generated in code (`geometry.ts`), so no model files are needed. The fixture and screw have true helical threads, the crown is a deformed superellipsoid with cusps, and the bone/gum is an extruded ridge with a canvas-drawn cancellous texture.
- **Rendering.** Three.js and `@react-three/fiber`, lit by a procedural `RoomEnvironment`, so no HDRI download is needed.
- **Performance.** The 3D bundle (~244 KB gzipped) is loaded with `next/dynamic` only when the section approaches the viewport.
- **Fallbacks.** Under reduced motion it shows a static exploded view with every label. Without WebGL it shows a short message. On mobile the stacked sticky layout shows one part description at a time.
- **Swapping in real models.** To use real GLB models later, replace the meshes inside each part group in `ImplantScene.tsx`. The explode logic only moves the groups.

## Open items for the clinic

- **Logo.** The original logo files (`/navident-logo-header.png`, `/navident-logo-white.png`) return 404 on the live server. `src/components/ui/Logo.tsx` renders a typographic wordmark until the official SVG is supplied.
- **Before/after photos.** The original site has no clinical before/after pairs, so none are shown. The gallery shows the real patient portraits and clinic photography. A "Before & After" category can be added to `src/content/en/gallery.ts` once consented images exist.
- **Dr. Ardit Tusha.** The original profile has a name, role and photo only. Add a bio when one is available.
- **Google rating.** The original site links to Google reviews but publishes no rating figure, so none is shown.
- **Full Mouth Rehabilitation.** The original site has no dedicated treatment page for it. The footer link points to the clinic's article on full-mouth restoration.
