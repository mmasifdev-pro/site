import type { Metadata } from "next";
import { css } from "@/lib/css";
import { og, SITE } from "@/lib/site";
import { Breadcrumb } from "@/components/ui";

export const dynamic = "force-static";

// Plain-language starting point written for this website. Have it reviewed by a lawyer before relying on it.
const UPDATED = "December 2, 2026";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the CareLineMD website.",
  alternates: { canonical: "/terms" },
  openGraph: og({ title: "Terms of Use | CareLineMD", description: "Terms for using the CareLineMD website.", url: "/terms" }),
};

const h2 = css("font-family:'Manrope',sans-serif;font-size:19px;font-weight:800;color:#0A1F44;margin:32px 0 10px;");
const p = css("font-size:15px;color:#2B3A49;line-height:1.7;margin:0 0 12px;");

export default function TermsPage() {
  return (
    <main>
      <section style={css("max-width:800px;margin:0 auto;padding:56px 32px 80px;")}>
        <Breadcrumb tone="light" items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]} />
        <h1 style={css("font-family:'Manrope',sans-serif;font-size:32px;font-weight:800;color:#0A1F44;margin:0 0 8px;")}>Terms of Use</h1>
        <div style={css("font-size:13.5px;color:#8A97A5;margin-bottom:28px;")}>Last updated: {UPDATED}</div>

        <p style={p}>
          These terms apply to your use of this website. Our billing services and software are provided under separate written agreements, which take precedence over these terms for those services.
        </p>

        <h2 style={h2}>Information on this site</h2>
        <p style={p}>
          The content on this site is general information about our services and software. It is not legal, medical, coding, or financial advice. Billing rules and payer policies change often; check current requirements before relying on any general guidance here.
        </p>

        <h2 style={h2}>Acceptable use</h2>
        <p style={p}>
          Do not misuse the site: no attempts to break in, overload it, send spam through the contact form, or copy the site in bulk. Do not submit patient health information through the contact form.
        </p>

        <h2 style={h2}>Our content</h2>
        <p style={p}>
          The text, design, logos, and product names on this site belong to {SITE.name}. You may link to our pages and quote short passages with credit.
        </p>

        <h2 style={h2}>Client login</h2>
        <p style={p}>
          The client login link leads to our software, which is only for authorized users of our clients. Access is governed by each client&apos;s agreement with us.
        </p>

        <h2 style={h2}>No warranty</h2>
        <p style={p}>
          The site is provided as is. We work to keep it accurate and available, but we do not guarantee that it is error-free or always online. To the extent allowed by law, we are not liable for losses arising from use of this website.
        </p>

        <h2 style={h2}>Changes</h2>
        <p style={p}>We may update these terms; the date at the top shows the latest version.</p>

        <h2 style={h2}>Contact</h2>
        <p style={p}>
          Questions: <a href={`mailto:${SITE.email}`} style={css("color:#0B8482;")}>{SITE.email}</a>
        </p>
      </section>
    </main>
  );
}
