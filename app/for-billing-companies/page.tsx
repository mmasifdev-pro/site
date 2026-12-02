import type { Metadata } from "next";
import { css } from "@/lib/css";
import { contactHref, demoHref, absUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumb, FeatureGrid, FaqList, H2, HeroButtons } from "@/components/ui";
import { ScreenshotGallery } from "@/components/Screens";
import { BILLING_COMPANY_SCREENS } from "@/lib/screens";

export const dynamic = "force-static";

const TITLE = "Billing Software for Medical Billing Companies";
const DESCRIPTION =
  "One platform for every practice you bill for: separate practice data, shared work queues, claim scrubbing, eligibility checks, ERA posting, and reports for each client, under your own brand.";

// The short search description lives in lib/seo.ts; DESCRIPTION stays the fuller text for structured data.
export const metadata: Metadata = pageMetadata("/for-billing-companies", { title: TITLE, description: DESCRIPTION });

const FEATURES = [
  { title: "All your practices, one login", desc: "Each practice keeps its own patients, providers, and payers. Your billers switch between the practices they are assigned to without separate accounts." },
  { title: "Work queues for your team", desc: "Unpaid, denied, and follow-up claims land in queues by practice, so every biller knows what to work next." },
  { title: "Claim scrubbing before submission", desc: "Claims are checked against coding and payer rules before they go to the clearinghouse, cutting avoidable denials." },
  { title: "Eligibility checks", desc: "Verify coverage electronically before the visit instead of discovering problems on the denial." },
  { title: "ERA posting", desc: "Electronic remittances are posted against each charge and variances are flagged for review." },
  { title: "Reports for each client", desc: "Charges, payments, AR aging, and denials per practice, ready for your monthly client review." },
  { title: "Your brand, not ours", desc: "Run the platform under your company's name and logo, so your clients see your service." },
  { title: "Bring your clients' data", desc: "We help import patients, insurance, and open balances from the systems your clients use today." },
  { title: "EHR included when you need it", desc: "Offer practices charting, e-prescribing, and a patient portal on the same platform, connected to billing." },
];

const STEPS = [
  ["Demo", "We walk your team through the platform with sample data."],
  ["Pilot", "Start with one or two of your practices and run them side by side with your current system."],
  ["Move over", "We import each practice's data and train your billers, one practice at a time."],
];

const FAQ = [
  { q: "How is pricing structured?", a: "Simple per-provider monthly pricing, with a pilot so you can see results on real practices before you commit. Contact us for a quote based on your number of practices and providers." },
  { q: "Where is our clients' patient data stored?", a: "Each billing company runs on its own system on HIPAA-eligible hosting, covered by a Business Associate Agreement." },
  { q: "Can we keep some practices on their current system?", a: "Yes. Many billing companies move practices over gradually, starting with the ones that cost them the most time." },
  { q: "Do you also offer billing services?", a: "Yes, but if you are a billing company, we stay a software partner: we don't approach your clients." },
];

export default function BillingCompaniesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "CareLineMD for Billing Companies",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: DESCRIPTION,
        publisher: { "@id": absUrl("/#organization") },
        url: absUrl("/for-billing-companies"),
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
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Software", href: "/software" }, { label: "For Billing Companies" }]} />
          <div style={css("font-size:12px;font-weight:700;letter-spacing:0.06em;color:#5FD0CF;margin-bottom:12px;")}>FOR MEDICAL BILLING &amp; RCM COMPANIES</div>
          <h1 style={css("font-family:'Manrope',sans-serif;font-size:38px;font-weight:800;color:#fff;margin:0 0 14px;max-width:700px;")}>
            One platform for every practice you bill for
          </h1>
          <p style={css("color:#B7C4D1;font-size:16px;max-width:660px;line-height:1.6;margin:0 0 28px;")}>
            Stop juggling a different system and login for each client. Run all your practices on one billing platform, with shared work queues and reports for each client, under your own brand.
          </p>
          <HeroButtons
            primary={{ label: "Book a Demo for Your Team", href: demoHref }}
            secondary={{ label: "Ask About Pricing", href: contactHref("billing-company") }}
          />
        </div>
      </section>

      <section style={css("max-width:1080px;margin:0 auto;padding:56px 32px;")}>
        <H2>What your team gets</H2>
        <FeatureGrid features={FEATURES} />

        <H2>The screens your billers work in</H2>
        <ScreenshotGallery shots={BILLING_COMPANY_SCREENS} />

        <H2>How switching works</H2>
        <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:56px;")}>
          {STEPS.map(([t, d], i) => (
            <div key={t} style={css("background:#F6F8FA;border:1px solid #E2E8ED;border-radius:13px;padding:22px;")}>
              <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:13px;color:#0EA5A6;margin-bottom:6px;")}>STEP {i + 1}</div>
              <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:16px;color:#0A1F44;margin-bottom:6px;")}>{t}</div>
              <div style={css("font-size:14px;color:#5C6B7A;line-height:1.55;")}>{d}</div>
            </div>
          ))}
        </div>

        <H2>Frequently asked questions</H2>
        <FaqList faq={FAQ} />

        <div style={css("background:#0A1F44;border-radius:16px;padding:32px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;")}>
          <div>
            <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:20px;color:#fff;margin-bottom:6px;")}>See it with your own workflow</div>
            <div style={css("color:#B7C4D1;font-size:14.5px;")}>A 30-minute demo, then a pilot on your own practices.</div>
          </div>
          <HeroButtons primary={{ label: "Book a Demo", href: demoHref }} />
        </div>
      </section>
    </main>
  );
}
