import { SERVICES, SOFTWARE, INDUSTRIES, RESOURCES } from "./data";

/**
 * Central site + SEO configuration. Override the public URL at build time with
 * NEXT_PUBLIC_SITE_URL (e.g. https://www.thecarelinemd.com) so canonical URLs,
 * the sitemap, and Open Graph tags all point at the real domain.
 */
export const SITE = {
  name: "CareLineMD",
  shortName: "CareLineMD",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.thecarelinemd.com").replace(/\/$/, ""),
  description:
    "CareLineMD helps healthcare organizations get paid faster and run smarter with expert medical billing, revenue cycle management, and an EHR, PMS, and patient portal built to work together.",
  tagline: "Medical Billing, RCM & Healthcare Software",
  /** Public phone number. Leave "" until there is a real number: every place that shows it hides itself when empty. */
  phone: "",
  email: "hello@thecarelinemd.com",
  /** Booking page for demos (Calendly / Google Calendar link). While "", "Book a demo" opens the contact form instead. */
  demoUrl: "",
  /** Client login portal (external app). */
  loginUrl: "https://login.thecarelinemd.com",
  /** Patient portal sign-in (external app). */
  patientLoginUrl: "https://portal.thecarelinemd.com",
  locale: "en_US",
};

/**
 * Founder card on the About page. It only appears once `name` is filled in; until then the page shows
 * what the team covers, without names. Add a square photo to /public and put its path in `photo` (e.g. "/founder.jpg").
 */
export const FOUNDER = {
  name: "Muhammad Asif",
  title: "Founder & Software Architect",
  bio:
    "Muhammad has spent 13+ years building healthcare software for the US market: EHR, practice management, and revenue cycle systems, including HL7 interoperability and HIPAA-related requirements. For the last 3+ years he has led delivery for teams of 20+ engineers. He designed and leads the CareLineMD platform, from the PMS & EHR and IDR case management to hospital, pharmacy, and laboratory products. Based in Islamabad, working with clients remotely.",
  linkedin: "https://www.linkedin.com/in/mianmasif",
  photo: "/founder.jpg",
};

/** Where every "Book a demo" button goes: the booking page when set, otherwise the contact form. */
export const demoHref = SITE.demoUrl || "/contact?need=demo";

/** Absolute URL helper for a site-relative path (files, fragments: used as given). */
export function absUrl(path: string): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Absolute URL of a page in its canonical form, with the trailing slash (`trailingSlash: true`
 * in next.config). Use it for the sitemap and structured data so they match the canonical tag.
 */
export function pageUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return absUrl(p.endsWith("/") ? p : `${p}/`);
}

/**
 * Share card shown when any page is shared (LinkedIn, WhatsApp, X, Slack).
 * Regenerate with `node scripts/make-og-image.mjs` after changing its text.
 */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "CareLineMD: medical billing, revenue cycle management and healthcare software",
};

/**
 * Builds a complete Open Graph object. Next.js replaces (does not deep-merge)
 * the `openGraph` field per route, so every page must carry the shared fields
 * (siteName / type / locale / image) itself — this helper guarantees that.
 */
export function og(o: { title: string; description: string; url: string; type?: "website" | "article" }) {
  return {
    type: o.type ?? "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: o.url,
    title: o.title,
    description: o.description,
    images: [OG_IMAGE],
  };
}

// ---- Content lookups -------------------------------------------------------

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const findSoftware = (slug: string) => SOFTWARE.find((s) => s.slug === slug);
export const findIndustry = (slug: string) => INDUSTRIES.find((s) => s.slug === slug);
export const findArticle = (slug: string) => RESOURCES.find((s) => s.slug === slug);

/** Up to three related services (excludes the current slug when provided). */
export function relatedServices(slugs: string[]) {
  return SERVICES.filter((s) => slugs.includes(s.slug));
}
export function relatedSoftware(slugs: string[]) {
  return SOFTWARE.filter((s) => slugs.includes(s.slug));
}

/** Contact-path presets used by the CTA buttons across the site. */
export type ContactNeed = "billing" | "software" | "both" | "demo" | "billing-company" | "custom-development";
export const CONTACT_NEEDS: ContactNeed[] = ["billing", "software", "both", "demo", "billing-company", "custom-development"];
export const CONTACT_NEED_LABEL: Record<ContactNeed, string> = {
  billing: "Medical Billing",
  software: "Healthcare Software",
  both: "Billing + Software",
  demo: "Software Demo",
  "billing-company": "Platform for my Billing Company",
  "custom-development": "Custom Software Development",
};
export const COMPANY_TYPES = ["Medical practice", "Billing / RCM company", "Hospital or health system", "Other"] as const;
export const contactHref = (need: ContactNeed) => `/contact?need=${need}`;
