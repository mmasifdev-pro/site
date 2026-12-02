import type { Metadata } from "next";
import "./globals.css";
import { SITE, FOUNDER, OG_IMAGE, absUrl, pageUrl, og } from "@/lib/site";
import { seoFor } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Search description for the home page (and the default for any page without its own): the short
// version from lib/seo.ts. SITE.description stays the fuller text used in structured data.
const HOME_DESCRIPTION = seoFor("/").description ?? SITE.description;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: og({ title: `${SITE.name} — ${SITE.tagline}`, description: HOME_DESCRIPTION, url: "/" }),
  // Only the card type and image are set globally so each page's Open Graph title/description
  // drive the Twitter card (Twitter falls back to og:* when twitter:* is absent).
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "healthcare",
  // Icons come from app/favicon.ico, app/icon.png and app/apple-icon.png (Next.js file conventions).
  // The share image is the static public/og-image.png (see OG_IMAGE in lib/site.ts).
};

function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // A billing and software company, not a care provider, so Organization (not MedicalBusiness).
        "@type": "Organization",
        "@id": absUrl("/#organization"),
        name: SITE.name,
        url: pageUrl("/"),
        logo: { "@type": "ImageObject", url: absUrl("/logo-512.png"), width: 512, height: 512 },
        image: absUrl("/logo-512.png"),
        description: SITE.description,
        email: SITE.email,
        ...(SITE.phone ? { telephone: SITE.phone } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: SITE.email,
          ...(SITE.phone ? { telephone: SITE.phone } : {}),
          url: pageUrl("/contact"),
          availableLanguage: ["English"],
        },
        founder: { "@id": absUrl("/#founder") },
        areaServed: "US",
        knowsAbout: [
          "Medical Billing",
          "Revenue Cycle Management",
          "Medical Coding",
          "Healthcare Software",
          "Electronic Health Records",
        ],
      },
      {
        "@type": "Person",
        "@id": absUrl("/#founder"),
        name: FOUNDER.name,
        jobTitle: FOUNDER.title,
        image: absUrl(FOUNDER.photo),
        url: pageUrl("/about"),
        sameAs: [FOUNDER.linkedin],
        worksFor: { "@id": absUrl("/#organization") },
      },
      {
        "@type": "WebSite",
        "@id": absUrl("/#website"),
        url: pageUrl("/"),
        name: SITE.name,
        description: SITE.description,
        publisher: { "@id": absUrl("/#organization") },
        inLanguage: "en-US",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <OrganizationJsonLd />
        <div style={{ minHeight: "100vh", background: "#F6F8FA", color: "#16232F" }}>
          <Header />
          {children}
          <Footer />
        </div>
        {/* Cookieless visitor analytics and real-user page speed (Core Web Vitals), both from Vercel.
            They only collect data once Web Analytics / Speed Insights are switched on for the project. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
