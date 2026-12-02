import Link from "next/link";
import { css } from "@/lib/css";
import { SERVICES, SOFTWARE, INDUSTRIES, RESOURCES } from "@/lib/data";
import { contactHref, demoHref } from "@/lib/site";
import HomeDashboard from "@/components/HomeDashboard";

export const dynamic = "force-static";

export default function HomePage() {
  const servicesHome = SERVICES.slice(0, 8);
  const resourcesHome = RESOURCES.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section style={css("max-width:1280px;margin:0 auto;padding:88px 32px 64px;")}>
        <div className="clmd-hero-grid" style={css("display:grid;grid-template-columns:1.05fr 0.95fr;gap:64px;align-items:center;")}>
          <div>
            <div style={css("display:inline-flex;align-items:center;gap:8px;background:#EAF6F5;color:#0B8482;font-weight:700;font-size:13px;letter-spacing:0.02em;padding:7px 14px;border-radius:999px;margin-bottom:22px;")}>
              MEDICAL BILLING · RCM · HEALTHCARE SOFTWARE
            </div>
            <h1 style={css("font-family:'Manrope',sans-serif;font-size:52px;line-height:1.08;font-weight:800;color:#0A1F44;letter-spacing:-0.02em;margin:0 0 22px;text-wrap:balance;")}>
              Get paid faster. Run your practice smarter.
            </h1>
            <p style={css("font-size:18px;line-height:1.6;color:#4C5C6C;max-width:520px;margin:0 0 34px;")}>
              CareLineMD helps healthcare organizations improve revenue and modernize operations with expert medical billing &amp; revenue cycle management, paired with an EHR, PMS, and patient portal built to work together.
            </p>
            <div style={css("display:flex;flex-wrap:wrap;gap:14px;")}>
              <Link href={demoHref} className="clmd-cta-primary" style={css("background:#0EA5A6;border:none;color:#fff;font:inherit;font-weight:700;font-size:15px;padding:15px 26px;border-radius:9px;text-decoration:none;")}>
                Book a Demo
              </Link>
              <Link href="/contact" style={css("background:#fff;border:1px solid #D7DEE5;color:#0A1F44;font:inherit;font-weight:700;font-size:15px;padding:15px 26px;border-radius:9px;text-decoration:none;")}>
                Talk to Us
              </Link>
            </div>
          </div>
          <HomeDashboard />
        </div>
      </section>

      {/* Choose the path */}
      <section style={css("max-width:1280px;margin:0 auto;padding:24px 32px 80px;")}>
        <div style={css("text-align:center;margin-bottom:36px;")}>
          <h2 style={css("font-family:'Manrope',sans-serif;font-size:30px;font-weight:800;color:#0A1F44;margin:0 0 10px;")}>Choose the path that fits your organization</h2>
          <p style={css("color:#5C6B7A;font-size:16px;margin:0;")}>Billing services, healthcare software, or both — built to work together from day one.</p>
        </div>
        <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(3,1fr);gap:20px;")}>
          <PathCard tag="MB" tagBg="#0A1F44" title="Medical Billing Services" body="Full-service billing, coding, and RCM handled by a dedicated team, from claims to appeals." href={contactHref("billing")} cta="I need Medical Billing →" />
          <div style={css("background:#0A1F44;border:1px solid #0A1F44;border-radius:16px;padding:30px;")}>
            <div style={css("width:46px;height:46px;border-radius:11px;background:#0EA5A6;color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Manrope',sans-serif;font-weight:800;font-size:16px;margin-bottom:18px;")}>B+S</div>
            <h3 style={css("font-family:'Manrope',sans-serif;font-size:19px;font-weight:800;color:#fff;margin:0 0 8px;")}>Billing + Software</h3>
            <p style={css("color:#B7C4D1;font-size:14.5px;line-height:1.6;margin:0 0 20px;")}>Our RCM team backed by your own EHR, PMS, and patient portal — one partner, one data flow.</p>
            <Link href={contactHref("both")} className="clmd-cta-primary" style={css("display:block;text-align:center;background:#0EA5A6;border:none;color:#fff;font:inherit;font-weight:700;font-size:14px;padding:11px 18px;border-radius:8px;text-decoration:none;width:100%;box-sizing:border-box;")}>I need both →</Link>
          </div>
          <PathCard tag="SW" tagBg="#0A1F44" title="Healthcare Software" body="EHR, PMS, and patient portal — modern healthcare software you can run standalone." href={contactHref("software")} cta="I need Software →" />
        </div>

        {/* Billing companies */}
        <Link href="/for-billing-companies" className="clmd-card-hover" style={css("margin-top:20px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;background:#EAF6F5;border:1px solid #BFE5E3;border-radius:16px;padding:24px 30px;text-decoration:none;")}>
          <div>
            <div style={css("font-family:'Manrope',sans-serif;font-size:18px;font-weight:800;color:#0A1F44;margin-bottom:4px;")}>Run a medical billing company?</div>
            <div style={css("font-size:14.5px;color:#2B3A49;")}>Put every practice you bill for on one platform: one login, shared work queues, and reports for each client.</div>
          </div>
          <span style={css("font-weight:700;color:#0B8482;font-size:14.5px;white-space:nowrap;")}>Platform for billing companies →</span>
        </Link>
      </section>

      {/* Services */}
      <section style={css("background:#fff;border-top:1px solid #E2E8ED;border-bottom:1px solid #E2E8ED;padding:72px 32px;")}>
        <div style={css("max-width:1280px;margin:0 auto;")}>
          <SectionHead title="Medical billing & RCM services" href="/services" linkLabel="View all services →" />
          <div className="clmd-4col" style={css("display:grid;grid-template-columns:repeat(4,1fr);gap:16px;")}>
            {servicesHome.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="clmd-card-hover-soft" style={css("border:1px solid #E2E8ED;border-radius:13px;padding:20px;cursor:pointer;text-decoration:none;")}>
                <div style={css("width:38px;height:38px;border-radius:9px;background:#EAF6F5;color:#0B8482;display:flex;align-items:center;justify-content:center;font-family:'Manrope',sans-serif;font-weight:800;font-size:13px;margin-bottom:14px;")}>{s.initials}</div>
                <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:15px;color:#0A1F44;")}>{s.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Software */}
      <section style={css("padding:72px 32px;")}>
        <div style={css("max-width:1280px;margin:0 auto;")}>
          <SectionHead title="Healthcare software built to work together" href="/software" linkLabel="View all software →" />
          <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(4,1fr);gap:18px;")}>
            <SoftwareCard slug="ehr" title="EHR" subtitle="Electronic Health Records">
              <div style={css("background:#0A1F44;padding:14px;height:96px;display:flex;align-items:center;justify-content:center;")}>
                <img src="/ehr-logo.svg" alt="EHR logo" width={72} height={72} style={css("width:72px;height:72px;display:block;")} />
              </div>
            </SoftwareCard>
            <SoftwareCard slug="pms" title="PMS" subtitle="Practice Management System">
              <div style={css("background:#F6F8FA;padding:14px;height:96px;display:flex;align-items:center;justify-content:center;")}>
                <img src="/pms-logo.svg" alt="PMS logo" width={72} height={72} style={css("width:72px;height:72px;display:block;")} />
              </div>
            </SoftwareCard>
            <SoftwareCard slug="patient-portal" title="Patient Portal" subtitle="Self-service for patients">
              <div style={css("background:#F6F8FA;padding:14px;height:96px;display:flex;align-items:center;justify-content:center;")}>
                <img src="/patient-portal-logo.svg" alt="Patient portal logo" width={72} height={72} style={css("width:72px;height:72px;display:block;")} />
              </div>
            </SoftwareCard>
            <SoftwareCard slug="healthcare-crm" title="Healthcare CRM" subtitle="Referrals & patient acquisition · Coming soon">
              <div style={css("background:#F6F8FA;padding:14px;height:96px;display:flex;align-items:center;justify-content:center;")}>
                <img src="/healthcare-crm-logo.svg" alt="Healthcare CRM logo" width={72} height={72} style={css("width:72px;height:72px;display:block;")} />
              </div>
            </SoftwareCard>
          </div>
        </div>
      </section>

      {/* How the platform protects revenue (product capabilities, no outcome claims) */}
      <section style={css("background:#0A1F44;padding:72px 32px;")}>
        <div style={css("max-width:1280px;margin:0 auto;")}>
          <h2 style={css("font-family:'Manrope',sans-serif;font-size:26px;font-weight:800;color:#fff;margin:0 0 12px;text-align:center;")}>Built to catch problems before the payer does</h2>
          <p style={css("color:#93A5B8;font-size:15px;margin:0 auto 40px;text-align:center;max-width:620px;")}>The checks our billing team relies on are built into the software, so they run on every claim.</p>
          <div className="clmd-4col" style={css("display:grid;grid-template-columns:repeat(4,1fr);gap:18px;")}>
            {[
              ["Claim scrubbing", "Every claim is checked against coding and payer rules before it is submitted."],
              ["Eligibility checks", "Coverage is verified electronically before the visit, not after the denial."],
              ["ERA posting", "Electronic remittances are posted against each charge, with variances flagged."],
              ["Follow-up queues", "Unpaid and denied claims land in work queues until they are resolved."],
            ].map(([t, d]) => (
              <div key={t} style={css("background:#10284F;border:1px solid #1C3A66;border-radius:14px;padding:22px;")}>
                <div style={css("font-family:'Manrope',sans-serif;font-size:16px;font-weight:800;color:#fff;margin-bottom:8px;")}>{t}</div>
                <div style={css("color:#B7C4D1;font-size:14px;line-height:1.55;")}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section style={css("background:#fff;border-top:1px solid #E2E8ED;border-bottom:1px solid #E2E8ED;padding:72px 32px;")}>
        <div className="clmd-3col" style={css("max-width:1080px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;")}>
          <div>
            <h2 style={css("font-family:'Manrope',sans-serif;font-size:27px;font-weight:800;color:#0A1F44;margin:0 0 16px;")}>Security &amp; compliance-minded by design</h2>
            <p style={css("color:#5C6B7A;font-size:15px;line-height:1.65;margin:0;")}>
              Our software is built around the access controls and encrypted connections that healthcare data requires. For practices that store patient data with us, we sign a Business Associate Agreement and host their system on HIPAA-eligible infrastructure.
            </p>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:10px;")}>
            {["Encrypted connections (HTTPS) throughout", "Role-based access and two-factor sign-in", "Business Associate Agreements available"].map((t) => (
              <div key={t} style={css("display:flex;gap:12px;align-items:flex-start;background:#F6F8FA;border-radius:10px;padding:14px 16px;")}>
                <div style={css("width:8px;height:8px;border-radius:50%;background:#0EA5A6;margin-top:6px;flex-shrink:0;")} />
                <div style={css("font-size:14px;color:#2B3A49;")}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section style={css("padding:72px 32px;")}>
        <div style={css("max-width:1280px;margin:0 auto;")}>
          <div style={css("text-align:center;margin-bottom:28px;")}>
            <h2 style={css("font-family:'Manrope',sans-serif;font-size:27px;font-weight:800;color:#0A1F44;margin:0 0 10px;")}>Built for every specialty</h2>
            <p style={css("color:#5C6B7A;font-size:15px;margin:0;")}>Billing and software workflows tuned to how each specialty actually operates.</p>
          </div>
          <div style={css("display:flex;flex-wrap:wrap;gap:10px;justify-content:center;")}>
            {INDUSTRIES.map((ind) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="clmd-pill" style={css("border:1px solid #E2E8ED;background:#fff;border-radius:999px;padding:10px 18px;font-size:14px;font-weight:600;color:#16232F;cursor:pointer;text-decoration:none;")}>
                {ind.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section style={css("background:#fff;border-top:1px solid #E2E8ED;padding:72px 32px;")}>
        <div style={css("max-width:1280px;margin:0 auto;")}>
          <SectionHead title="From the resource center" href="/resources" linkLabel="View all resources →" />
          <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(3,1fr);gap:18px;")}>
            {resourcesHome.map((r) => (
              <Link key={r.slug} href={`/resources/${r.slug}`} className="clmd-card-hover" style={css("border:1px solid #E2E8ED;border-radius:14px;padding:22px;cursor:pointer;text-decoration:none;display:block;")}>
                <div style={css("font-size:12px;font-weight:700;color:#0B8482;text-transform:uppercase;letter-spacing:0.03em;margin-bottom:10px;")}>{r.category}</div>
                <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:16.5px;color:#0A1F44;margin-bottom:8px;line-height:1.35;")}>{r.title}</div>
                <div style={css("font-size:13.5px;color:#5C6B7A;line-height:1.5;")}>{r.excerpt}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Software services worldwide */}
      <section style={css("padding:72px 32px 0;")}>
        <div className="clmd-3col" style={css("max-width:1080px;margin:0 auto;display:grid;grid-template-columns:1.2fr 1fr;gap:40px;align-items:center;background:#0A1F44;border-radius:18px;padding:40px;")}>
          <div>
            <div style={css("font-size:12px;font-weight:700;letter-spacing:0.06em;color:#5FD0CF;margin-bottom:10px;")}>SOFTWARE SERVICES · WORLDWIDE</div>
            <h2 style={css("font-family:'Manrope',sans-serif;font-size:25px;font-weight:800;color:#fff;margin:0 0 12px;")}>Need custom healthcare software?</h2>
            <p style={css("color:#B7C4D1;font-size:15px;line-height:1.6;margin:0;")}>
              The team behind our EHR and PMS also builds custom healthcare software, integrations, and data migrations for organizations in the US and abroad.
            </p>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:12px;align-items:flex-start;")}>
            {["Custom EHR / PMS development", "HL7, FHIR & clearinghouse integrations", "Data migration from legacy systems"].map((t) => (
              <div key={t} style={css("display:flex;gap:10px;align-items:center;color:#fff;font-size:14.5px;")}>
                <span style={css("width:8px;height:8px;border-radius:50%;background:#0EA5A6;flex-shrink:0;")} />
                {t}
              </div>
            ))}
            <Link href="/software-services" className="clmd-cta-primary" style={css("margin-top:8px;background:#0EA5A6;color:#fff;font-weight:700;font-size:14.5px;padding:12px 20px;border-radius:9px;text-decoration:none;")}>
              Explore software services →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={css("padding:80px 32px;")}>
        <div style={css("max-width:820px;margin:0 auto;text-align:center;")}>
          <h2 style={css("font-family:'Manrope',sans-serif;font-size:32px;font-weight:800;color:#0A1F44;margin:0 0 14px;")}>Ready to see what&apos;s possible?</h2>
          <p style={css("color:#5C6B7A;font-size:16px;margin:0 0 30px;")}>Tell us where you need help — our team will follow up within one business day.</p>
          <div style={css("display:flex;gap:14px;justify-content:center;flex-wrap:wrap;")}>
            <Link href={contactHref("billing")} style={css("background:#0A1F44;border:none;color:#fff;font:inherit;font-weight:700;font-size:14.5px;padding:14px 22px;border-radius:9px;text-decoration:none;")}>I need Medical Billing</Link>
            <Link href={contactHref("software")} style={css("background:#0A1F44;border:none;color:#fff;font:inherit;font-weight:700;font-size:14.5px;padding:14px 22px;border-radius:9px;text-decoration:none;")}>I need Software</Link>
            <Link href={contactHref("both")} className="clmd-cta-primary" style={css("background:#0EA5A6;border:none;color:#fff;font:inherit;font-weight:700;font-size:14.5px;padding:14px 22px;border-radius:9px;text-decoration:none;")}>I need both</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionHead({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div style={css("display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:32px;flex-wrap:wrap;gap:12px;")}>
      <h2 style={css("font-family:'Manrope',sans-serif;font-size:27px;font-weight:800;color:#0A1F44;margin:0;")}>{title}</h2>
      <Link href={href} style={css("font-weight:700;color:#0EA5A6;font-size:14.5px;text-decoration:none;")}>{linkLabel}</Link>
    </div>
  );
}

function PathCard({ tag, tagBg, title, body, href, cta }: { tag: string; tagBg: string; title: string; body: string; href: string; cta: string }) {
  return (
    <div style={css("background:#fff;border:1px solid #E2E8ED;border-radius:16px;padding:30px;")}>
      <div style={css(`width:46px;height:46px;border-radius:11px;background:${tagBg};color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Manrope',sans-serif;font-weight:800;font-size:16px;margin-bottom:18px;`)}>{tag}</div>
      <h3 style={css("font-family:'Manrope',sans-serif;font-size:19px;font-weight:800;color:#0A1F44;margin:0 0 8px;")}>{title}</h3>
      <p style={css("color:#5C6B7A;font-size:14.5px;line-height:1.6;margin:0 0 20px;")}>{body}</p>
      <Link href={href} style={css("display:block;text-align:center;background:none;border:1px solid #D7DEE5;color:#0A1F44;font:inherit;font-weight:700;font-size:14px;padding:11px 18px;border-radius:8px;text-decoration:none;width:100%;box-sizing:border-box;")}>{cta}</Link>
    </div>
  );
}

function SoftwareCard({ slug, title, subtitle, children }: { slug: string; title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <Link href={`/software/${slug}`} className="clmd-card-hover" style={css("background:#fff;border:1px solid #E2E8ED;border-radius:14px;overflow:hidden;cursor:pointer;text-decoration:none;display:block;")}>
      {children}
      <div style={css("padding:16px;")}>
        <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:15px;color:#0A1F44;margin-bottom:4px;")}>{title}</div>
        <div style={css("font-size:13px;color:#5C6B7A;")}>{subtitle}</div>
      </div>
    </Link>
  );
}

