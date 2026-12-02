import type { Metadata } from "next";
import { css } from "@/lib/css";
import { contactHref, absUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumb, FeatureGrid, FaqList, H2, HeroButtons } from "@/components/ui";

export const dynamic = "force-static";

const TITLE = "Custom Healthcare Software Development";
const DESCRIPTION =
  "Custom EHR, practice management, and patient portal development, healthcare integrations (HL7, FHIR, clearinghouses), and data migration for healthcare organizations in the US, the Gulf, and South Asia.";

// The short search description lives in lib/seo.ts; DESCRIPTION stays the fuller text for structured data.
export const metadata: Metadata = pageMetadata("/software-services", { title: TITLE, description: DESCRIPTION });

const SERVICES = [
  { title: "Custom EHR & PMS development", desc: "Clinical documentation, scheduling, billing, and reporting modules built around how your organization works." },
  { title: "Patient portals & apps", desc: "Appointment requests, forms, messaging, and online payments for your patients." },
  { title: "Integrations", desc: "HL7 and FHIR interfaces, labs, e-prescribing, clearinghouses, and payment providers." },
  { title: "Data migration", desc: "Move patients, charts, and open balances out of legacy systems, with checks that nothing is lost." },
  { title: "Modernizing existing systems", desc: "Speed up, secure, and extend software you already run instead of replacing it." },
  { title: "Dedicated development team", desc: "A team that works on your product month to month, with the healthcare experience already in place." },
];

const FAQ = [
  { q: "Which countries do you work with?", a: "We work with healthcare organizations in the US, the Gulf (Saudi Arabia, UAE), South Asia, and elsewhere. Projects run remotely, with overlap hours agreed up front." },
  { q: "Can you work with country-specific requirements?", a: "Yes. Each country has its own claims platforms, code sets, data-hosting rules, and language needs. We scope these at the start of every project rather than assuming a US setup." },
  { q: "Do we own the code you build for us?", a: "For custom development, ownership terms are agreed in the contract before work starts." },
  { q: "How do projects start?", a: "A short discovery call, then a written scope with timeline and cost. Larger projects usually begin with a small first phase." },
];

export default function SoftwareServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: TITLE,
        description: DESCRIPTION,
        serviceType: "Healthcare software development",
        provider: { "@id": absUrl("/#organization") },
        areaServed: ["US", "SA", "AE", "PK"],
        url: absUrl("/software-services"),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((qa) => ({ "@type": "Question", name: qa.q, acceptedAnswer: { "@type": "Answer", text: qa.a } })),
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section style={css("background:#0A1F44;padding:64px 32px 56px;")}>
        <div style={css("max-width:1080px;margin:0 auto;")}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Software", href: "/software" }, { label: "Custom Software Services" }]} />
          <div style={css("font-size:12px;font-weight:700;letter-spacing:0.06em;color:#5FD0CF;margin-bottom:12px;")}>SOFTWARE SERVICES · WORLDWIDE</div>
          <h1 style={css("font-family:'Manrope',sans-serif;font-size:38px;font-weight:800;color:#fff;margin:0 0 14px;max-width:700px;")}>
            Custom healthcare software, built by a team that ships its own
          </h1>
          <p style={css("color:#B7C4D1;font-size:16px;max-width:660px;line-height:1.6;margin:0 0 28px;")}>
            The engineers behind our EHR, practice management system, and patient portal build custom software, integrations, and data migrations for healthcare organizations around the world.
          </p>
          <HeroButtons
            primary={{ label: "Discuss Your Project", href: contactHref("custom-development") }}
            secondary={{ label: "See Our Own Software", href: "/software" }}
          />
        </div>
      </section>

      <section style={css("max-width:1080px;margin:0 auto;padding:56px 32px;")}>
        <H2>What we build</H2>
        <FeatureGrid features={SERVICES} />

        <H2>Where we work</H2>
        <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:56px;")}>
          {[
            ["United States", "Billing-connected EHR and PMS work, clearinghouse and payer integrations, HIPAA-aware delivery."],
            ["Gulf (Saudi Arabia, UAE)", "Clinic and hospital software scoped to local claims platforms, data-hosting rules, and Arabic needs."],
            ["South Asia & elsewhere", "Practice software, portals, and integrations, delivered remotely with agreed overlap hours."],
          ].map(([t, d]) => (
            <div key={t} style={css("background:#fff;border:1px solid #E2E8ED;border-radius:13px;padding:22px;")}>
              <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:15.5px;color:#0A1F44;margin-bottom:8px;")}>{t}</div>
              <div style={css("font-size:14px;color:#5C6B7A;line-height:1.55;")}>{d}</div>
            </div>
          ))}
        </div>

        <H2>Frequently asked questions</H2>
        <FaqList faq={FAQ} />

        <div style={css("background:#0A1F44;border-radius:16px;padding:32px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;")}>
          <div>
            <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:20px;color:#fff;margin-bottom:6px;")}>Tell us what you need to build</div>
            <div style={css("color:#B7C4D1;font-size:14.5px;")}>We reply within one business day with next steps.</div>
          </div>
          <HeroButtons primary={{ label: "Discuss Your Project", href: contactHref("custom-development") }} />
        </div>
      </section>
    </main>
  );
}
