import type { Metadata } from "next";
import Link from "next/link";
import { css } from "@/lib/css";
import { og, FOUNDER, demoHref } from "@/lib/site";
import { Breadcrumb, HeroButtons } from "@/components/ui";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About",
  description:
    "CareLineMD is a technology and revenue-cycle partner for healthcare organizations, combining hands-on billing expertise with healthcare software we build ourselves.",
  alternates: { canonical: "/about" },
  openGraph: og({
    title: "About | CareLineMD",
    description: "A technology and revenue-cycle partner for healthcare organizations.",
    url: "/about",
  }),
};

/** What we do - only things that exist today. */
const WHAT_WE_DO = [
  {
    title: "Billing & revenue cycle",
    body: "Charge entry, coding, claim submission, payment posting, denial and AR follow-up, run by a billing team that works inside the same software it sells.",
    href: "/services",
    link: "Billing services →",
  },
  {
    title: "Our own healthcare software",
    body: "EHR, practice management, patient portal, and IDR case management, designed and built in-house, with claim scrubbing, eligibility checks, and ERA posting built in.",
    href: "/software",
    link: "See the software →",
  },
  {
    title: "Custom development",
    body: "Custom EHR and PMS work, integrations, and data migration for healthcare organizations in the US and abroad.",
    href: "/software-services",
    link: "Software services →",
  },
];

/** Shown while no founder details are filled in: what the team covers, without names. */
const TEAM_AREAS = [
  { initials: "SE", title: "Healthcare software engineers", body: "Build and maintain the EHR, PMS, portal, and integrations." },
  { initials: "BC", title: "Billing & coding specialists", body: "Work claims, denials, and AR for US practices every day." },
  { initials: "IS", title: "Implementation & support", body: "Set up practices, move data, and train staff." },
  { initials: "SC", title: "Security & compliance", body: "Access control, two-factor sign-in, and BAA-backed hosting." },
];

export default function AboutPage() {
  const initials = FOUNDER.name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main>
      <section style={css("background:#0A1F44;padding:64px 32px 56px;")}>
        <div style={css("max-width:1080px;margin:0 auto;")}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <h1 style={css("font-family:'Manrope',sans-serif;font-size:36px;font-weight:800;color:#fff;margin:0 0 14px;max-width:640px;")}>
            A technology and revenue-cycle partner for healthcare organizations
          </h1>
          <p style={css("color:#B7C4D1;font-size:16px;max-width:620px;line-height:1.6;margin:0 0 28px;")}>
            We combine hands-on billing expertise with healthcare software we build ourselves, so practices spend less time on admin and more time on care.
          </p>
          <HeroButtons primary={{ label: "Book a Demo", href: demoHref }} secondary={{ label: "Contact us", href: "/contact" }} />
        </div>
      </section>

      <section style={css("max-width:1080px;margin:0 auto;padding:56px 32px;")}>
        <h2 style={css("font-family:'Manrope',sans-serif;font-size:23px;font-weight:800;color:#0A1F44;margin:0 0 20px;")}>What we do</h2>
        <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:56px;")}>
          {WHAT_WE_DO.map((w) => (
            <div key={w.title} style={css("background:#fff;border:1px solid #E2E8ED;border-radius:14px;padding:24px;display:flex;flex-direction:column;")}>
              <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:16px;color:#0A1F44;margin-bottom:8px;")}>{w.title}</div>
              <div style={css("font-size:14px;color:#5C6B7A;line-height:1.6;margin-bottom:16px;flex:1;")}>{w.body}</div>
              <Link href={w.href} style={css("font-weight:700;color:#0EA5A6;font-size:14px;text-decoration:none;")}>{w.link}</Link>
            </div>
          ))}
        </div>

        {FOUNDER.name ? (
          <>
            <h2 style={css("font-family:'Manrope',sans-serif;font-size:23px;font-weight:800;color:#0A1F44;margin:0 0 20px;")}>Who we are</h2>
            <div className="clmd-3col" style={css("display:grid;grid-template-columns:200px 1fr;gap:28px;align-items:start;background:#fff;border:1px solid #E2E8ED;border-radius:16px;padding:28px;margin-bottom:56px;")}>
              {FOUNDER.photo ? (
                <img src={FOUNDER.photo} alt={FOUNDER.name} style={css("width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block;")} />
              ) : (
                <div style={css("width:100%;aspect-ratio:1;border-radius:12px;background:#0A1F44;color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Manrope',sans-serif;font-weight:800;font-size:40px;")}>{initials}</div>
              )}
              <div>
                <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:20px;color:#0A1F44;")}>{FOUNDER.name}</div>
                <div style={css("font-size:14px;color:#0B8482;font-weight:700;margin:4px 0 14px;")}>{FOUNDER.title}</div>
                {FOUNDER.bio ? <p style={css("font-size:15px;color:#2B3A49;line-height:1.65;margin:0 0 16px;")}>{FOUNDER.bio}</p> : null}
                {FOUNDER.linkedin ? (
                  <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" style={css("font-weight:700;color:#0EA5A6;font-size:14px;text-decoration:none;")}>
                    LinkedIn profile →
                  </a>
                ) : null}
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 style={css("font-family:'Manrope',sans-serif;font-size:23px;font-weight:800;color:#0A1F44;margin:0 0 20px;")}>Our team</h2>
            <div className="clmd-4col" style={css("display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:56px;")}>
              {TEAM_AREAS.map((t) => (
                <div key={t.title} style={css("background:#fff;border:1px solid #E2E8ED;border-radius:14px;padding:22px;")}>
                  <div style={css("width:40px;height:40px;border-radius:10px;background:#EAF6F5;color:#0B8482;display:flex;align-items:center;justify-content:center;font-family:'Manrope',sans-serif;font-weight:800;font-size:13px;margin-bottom:14px;")}>{t.initials}</div>
                  <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:15px;color:#0A1F44;margin-bottom:6px;")}>{t.title}</div>
                  <div style={css("font-size:13.5px;color:#5C6B7A;line-height:1.55;")}>{t.body}</div>
                </div>
              ))}
            </div>
          </>
        )}

        <div style={css("background:#F6F8FA;border:1px solid #E2E8ED;border-radius:16px;padding:32px;")}>
          <h2 style={css("font-family:'Manrope',sans-serif;font-size:19px;font-weight:800;color:#0A1F44;margin:0 0 12px;")}>Security &amp; compliance</h2>
          <p style={css("font-size:14.5px;color:#5C6B7A;line-height:1.65;margin:0;")}>
            Our software runs over encrypted connections, with role-based access and two-factor sign-in. For practices that store patient data with us, we sign a Business Associate Agreement and host their system on HIPAA-eligible infrastructure.
          </p>
        </div>
      </section>
    </main>
  );
}
