import type { MetadataRoute } from "next";
import { SERVICES, SOFTWARE, INDUSTRIES, RESOURCES } from "@/lib/data";
import { pageUrl } from "@/lib/site";
import { seoFor } from "@/lib/seo";

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/**
 * One entry per indexable page. URLs use the canonical trailing-slash form, <lastmod> is the page's
 * real last content change from lib/seo.ts (not the build time), and noindex pages are left out.
 */
function entry(path: string, changeFrequency: Freq, priority: number) {
  const seo = seoFor(path);
  if (seo.noindex) return null;
  return { url: pageUrl(path), lastModified: seo.updated, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    entry("/", "weekly", 1),
    entry("/services", "monthly", 0.9),
    entry("/software", "monthly", 0.9),
    entry("/for-billing-companies", "monthly", 0.9),
    entry("/industries", "monthly", 0.8),
    entry("/software-services", "monthly", 0.8),
    entry("/resources", "weekly", 0.7),
    entry("/contact", "yearly", 0.6),
    entry("/about", "yearly", 0.5),
    entry("/privacy", "yearly", 0.2),
    entry("/terms", "yearly", 0.2),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, "monthly", 0.8)),
    ...SOFTWARE.map((s) => entry(`/software/${s.slug}`, "monthly", 0.8)),
    ...INDUSTRIES.map((s) => entry(`/industries/${s.slug}`, "monthly", 0.7)),
    ...RESOURCES.map((s) => entry(`/resources/${s.slug}`, "monthly", 0.6)),
  ];
  return entries.filter((e): e is NonNullable<typeof e> => e !== null);
}
