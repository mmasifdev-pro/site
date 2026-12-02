import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { css } from "@/lib/css";
import { SERVICES, INDUSTRIES } from "@/lib/data";
import { findService, absUrl, pageUrl, contactHref, demoHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { SERVICE_DETAILS } from "@/lib/service-content";
import { Breadcrumb, FeatureGrid, FaqList, RelatedPills, H2, HeroButtons, Prose, StepList, BulletCard } from "@/components/ui";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = findService(slug);
  if (!s) return {};
  return pageMetadata(`/services/${s.slug}`, { title: s.name, description: s.intro });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = findService(slug);
  if (!s) notFound();

  const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3).map((x) => ({ name: x.name, href: `/services/${x.slug}` }));
  const detail = SERVICE_DETAILS[s.slug];
  // Original FAQ first, then the added questions; the structured data gets the same list as plain text.
  const faq = [...s.faq, ...(detail?.faq ?? [])];
  const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const specialties = (detail?.industries ?? [])
    .map((slug) => INDUSTRIES.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i))
    .map((i) => ({ name: i.name, href: `/industries/${i.slug}` }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        description: detail ? plain(detail.overview[0]) : s.intro,
        serviceType: s.name,
        provider: { "@id": absUrl("/#organization") },
        areaServed: "US",
        url: pageUrl(`/services/${s.slug}`),
      },
      faq.length
        ? {
            "@type": "FAQPage",
            mainEntity: faq.map((qa) => ({
              "@type": "Question",
              name: plain(qa.q),
              acceptedAnswer: { "@type": "Answer", text: plain(qa.a) },
            })),
          }
        : null,
    ].filter(Boolean),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section style={css("background:#0A1F44;padding:64px 32px 56px;")}>
        <div style={css("max-width:1080px;margin:0 auto;")}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.name }]} />
          <h1 style={css("font-family:'Manrope',sans-serif;font-size:36px;font-weight:800;color:#fff;margin:0 0 14px;max-width:660px;")}>{s.h1}</h1>
          <p style={css("color:#B7C4D1;font-size:16px;max-width:640px;line-height:1.6;margin:0 0 28px;")}>{s.intro}</p>
          <HeroButtons
            primary={{ label: "Get a Free Consultation", href: contactHref("billing") }}
            secondary={{ label: "See the Software", href: demoHref }}
          />
        </div>
      </section>

      <section style={css("max-width:1080px;margin:0 auto;padding:56px 32px;")}>
        {detail && (
          <>
            <H2>{`About our ${s.name} service`}</H2>
            <Prose paragraphs={detail.overview} />
          </>
        )}

        <H2>What&apos;s included</H2>
        <FeatureGrid features={s.features} />
        {/* Outcome metrics (s.metrics) are not shown until they can be backed by real client results. */}

        {detail && (
          <>
            <H2>Step by step</H2>
            <StepList steps={detail.steps} />

            <div className="clmd-3col" style={css("display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px;")}>
              <BulletCard title="Who it's for" items={detail.whoFor} />
              <BulletCard title="What we need from you" items={detail.weNeed} />
            </div>
            <div style={css("margin-bottom:56px;")}>
              <BulletCard title="What you get" items={detail.youGet} />
            </div>
          </>
        )}

        <H2>Frequently asked questions</H2>
        <FaqList faq={faq} />

        {specialties.length > 0 && (
          <div style={css("margin-bottom:28px;")}>
            <RelatedPills label="SPECIALTIES WE SUPPORT" items={specialties} />
          </div>
        )}
        <RelatedPills label="RELATED SERVICES" items={related} />
      </section>
    </main>
  );
}
