import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { css } from "@/lib/css";
import { SITE } from "@/lib/site";
import { Breadcrumb } from "@/components/ui";

export const dynamic = "force-static";

// Plain-language starting point written for this website. Have it reviewed by a lawyer before relying on it.
const UPDATED = "December 2, 2026";

export const metadata: Metadata = pageMetadata("/privacy", {
  title: "Privacy Policy",
  description:
    "How CareLineMD collects and uses information submitted through this website.",
});

const h2 = css("font-family:'Manrope',sans-serif;font-size:19px;font-weight:800;color:#0A1F44;margin:32px 0 10px;");
const p = css("font-size:15px;color:#2B3A49;line-height:1.7;margin:0 0 12px;");
const li = css("font-size:15px;color:#2B3A49;line-height:1.7;margin-bottom:6px;");

export default function PrivacyPage() {
  return (
    <main>
      <section style={css("max-width:800px;margin:0 auto;padding:56px 32px 80px;")}>
        <Breadcrumb tone="light" items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <h1 style={css("font-family:'Manrope',sans-serif;font-size:32px;font-weight:800;color:#0A1F44;margin:0 0 8px;")}>Privacy Policy</h1>
        <div style={css("font-size:13.5px;color:#8A97A5;margin-bottom:28px;")}>Last updated: {UPDATED}</div>

        <p style={p}>
          This policy explains what information {SITE.name} collects through this website ({SITE.url.replace(/^https?:\/\//, "")}) and how we use it. It covers this marketing website only. Patient data handled inside our billing services or software is governed by the agreements we sign with each client, including Business Associate Agreements where HIPAA applies.
        </p>

        <h2 style={h2}>What we collect</h2>
        <ul style={css("padding-left:20px;margin:0 0 12px;")}>
          <li style={li}><strong>Contact form:</strong> your name, work email, organization, organization type, country, what you need help with, and your message.</li>
          <li style={li}><strong>Technical data:</strong> like any website, our hosting provider records basic request data such as IP address, browser type, and pages requested, for security and to keep the site running.</li>
        </ul>
        <p style={p}>Please do not send patient health information through the contact form.</p>

        <h2 style={h2}>How we use it</h2>
        <ul style={css("padding-left:20px;margin:0 0 12px;")}>
          <li style={li}>To reply to your request and arrange demos or consultations.</li>
          <li style={li}>To keep a record of business enquiries.</li>
          <li style={li}>To protect the site against spam and abuse.</li>
        </ul>
        <p style={p}>We do not sell your information, and we do not use advertising trackers on this website.</p>

        <h2 style={h2}>Who we share it with</h2>
        <p style={p}>
          Only with service providers that run this website for us (website hosting and analytics, database hosting, and email delivery), and only as needed to provide those services. We may also disclose information if required by law.
        </p>

        <h2 style={h2}>How long we keep it</h2>
        <p style={p}>We keep contact requests for as long as needed to respond and to maintain our business records, and delete them when no longer needed.</p>

        <h2 style={h2}>Your choices</h2>
        <p style={p}>
          You can ask us to see, correct, or delete the information you sent us by emailing <a href={`mailto:${SITE.email}`} style={css("color:#0B8482;")}>{SITE.email}</a>.
        </p>

        <h2 style={h2}>Analytics</h2>
        <p style={p}>
          We use Vercel Web Analytics and Vercel Speed Insights, provided by our website host, to understand how the site is used and how fast it loads. They do not use cookies and are not used to identify you. They record pages viewed, the site that referred you, approximate country, browser and device type, and page-load speed, and we see this only as totals. When you submit the contact form we also record that a request was sent and its type (for example &quot;Medical Billing&quot;), but never your name, email, or message.
        </p>

        <h2 style={h2}>Fonts</h2>
        <p style={p}>This site loads fonts from Google Fonts, so your browser connects to Google servers when you open a page.</p>

        <h2 style={h2}>Changes</h2>
        <p style={p}>If we change this policy, we will update the date at the top of this page.</p>
      </section>
    </main>
  );
}
