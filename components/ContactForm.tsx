"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { css } from "@/lib/css";
import { SITE, CONTACT_NEEDS, CONTACT_NEED_LABEL, COMPANY_TYPES, type ContactNeed } from "@/lib/site";
import { Breadcrumb } from "@/components/ui";

type Path = ContactNeed;
const LABEL = CONTACT_NEED_LABEL;

export default function ContactForm() {
  // First render must match the pre-built HTML (built without a query string), so start from "both"
  // and apply ?need=... after the page has loaded (effect below).
  const [path, setPath] = useState<Path>("both");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [companyType, setCompanyType] = useState("");
  const [country, setCountry] = useState("");

  const params = useSearchParams();
  const needParam = params.get("need");
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need") || needParam;
    if (need && CONTACT_NEEDS.includes(need as Path)) {
      setPath(need as Path);
      if (need === "billing-company") setCompanyType((t) => t || "Billing / RCM company");
    }
  }, [needParam]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot — hidden from people, bots fill it
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // Trailing slash: with trailingSlash on, "/api/contact" would answer with a 308 redirect first.
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          organization,
          companyType,
          country,
          message,
          need: path,
          website,
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || "Unable to submit the form.");
      }

      // Conversion event for Vercel Analytics. Only the request type, never name/email/message.
      // (Custom events show in the dashboard on Vercel's Pro plan; on Hobby this is a no-op.)
      track("Contact Submitted", { need: path, companyType: companyType || "not given" });

      setSubmitted(true);
      setName("");
      setEmail("");
      setOrganization("");
      setCompanyType("");
      setCountry("");
      setMessage("");
      window.scrollTo(0, 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const pathBtn = (active: boolean) =>
    css(
      "border-radius:9px;padding:12px 18px;font:inherit;font-weight:700;font-size:13.5px;cursor:pointer;" +
        (active ? "background:#0EA5A6;color:#fff;border:none;" : "background:none;border:1px solid #D7DEE5;color:#16232F;")
    );

  const input = css("width:100%;box-sizing:border-box;border:1px solid #D7DEE5;border-radius:9px;padding:12px 14px;font:inherit;font-size:14.5px;");
  const label = css("font-size:13px;font-weight:600;color:#2B3A49;display:block;margin-bottom:6px;");

  return (
    <section style={css("max-width:1080px;margin:0 auto;padding:64px 32px 88px;")}> 
      <Breadcrumb tone="light" items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <h1 style={css("font-family:'Manrope',sans-serif;font-size:32px;font-weight:800;color:#0A1F44;margin:0 0 12px;")}>Let&apos;s find the right fit</h1>
      <p style={css("color:#5C6B7A;font-size:15.5px;margin:0 0 32px;max-width:560px;")}>
        Tell us what you need — our team follows up within one business day.
      </p>

      {submitted ? (
        <div style={css("background:#EAF6F5;border:1px solid #0EA5A6;border-radius:14px;padding:36px;text-align:center;max-width:560px;")}> 
          <div style={css("font-family:'Manrope',sans-serif;font-weight:800;font-size:19px;color:#0A1F44;margin-bottom:8px;")}>Thanks — request received.</div>
          <div style={css("font-size:14.5px;color:#2B3A49;")}>
            A member of our team will reach out shortly to talk through your {LABEL[path]} needs.
          </div>
        </div>
      ) : (
        <div className="clmd-3col" style={css("display:grid;grid-template-columns:1.3fr 1fr;gap:48px;")}>
          <div>
            <div style={css("font-size:13px;font-weight:700;color:#8A97A5;margin-bottom:12px;")}>WHAT DO YOU NEED?</div>
            <div style={css("display:flex;gap:10px;margin-bottom:28px;flex-wrap:wrap;")}>
              {CONTACT_NEEDS.map((n) => (
                <button key={n} type="button" aria-pressed={path === n} onClick={() => setPath(n)} style={pathBtn(path === n)}>
                  {LABEL[n]}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} style={css("display:flex;flex-direction:column;gap:14px;")}>
              <div>
                <label style={label} htmlFor="name">Full name</label>
                <input id="name" required maxLength={120} type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Jamie Rivera" style={input} />
              </div>
              <div>
                <label style={label} htmlFor="email">Work email</label>
                <input id="email" required maxLength={254} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="jamie@practice.com" style={input} />
              </div>
              <div>
                <label style={label} htmlFor="org">Organization</label>
                <input id="org" maxLength={200} type="text" value={organization} onChange={(event) => setOrganization(event.target.value)} placeholder="Practice, company, or hospital name" style={input} />
              </div>
              <div className="clmd-3col" style={css("display:grid;grid-template-columns:1fr 1fr;gap:14px;")}>
                <div>
                  <label style={label} htmlFor="ctype">Organization type</label>
                  <select id="ctype" value={companyType} onChange={(event) => setCompanyType(event.target.value)} style={input}>
                    <option value="">Select…</option>
                    {COMPANY_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={label} htmlFor="country">Country</label>
                  <input id="country" maxLength={80} type="text" value={country} onChange={(event) => setCountry(event.target.value)} placeholder="United States" style={input} />
                </div>
              </div>
              <div>
                <label style={label} htmlFor="msg">What can we help with?</label>
                <textarea id="msg" required maxLength={5000} rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="A brief note on your billing or software needs" style={css("width:100%;box-sizing:border-box;border:1px solid #D7DEE5;border-radius:9px;padding:12px 14px;font:inherit;font-size:14.5px;resize:vertical;")} />
                <div style={css("font-size:12.5px;color:#8A97A5;margin-top:6px;")}>Please don&apos;t include patient health information.</div>
              </div>
              <div aria-hidden="true" style={css("position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden;")}>
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
              </div>
              {error ? <div style={css("color:#B91C1C;font-size:14px;margin-top:-4px;")}>{error}</div> : null}
              <button type="submit" className="clmd-cta-primary" disabled={isSubmitting} style={css("background:#0EA5A6;border:none;color:#fff;font:inherit;font-weight:700;font-size:15px;padding:14px;border-radius:9px;cursor:pointer;margin-top:6px;opacity:" + (isSubmitting ? "0.7" : "1") + ";")}>
                {isSubmitting ? "Sending…" : path === "demo" ? "Request a Demo" : "Send Request"}
              </button>
            </form>
          </div>

          <div>
            <div style={css("background:#F6F8FA;border-radius:14px;padding:24px;margin-bottom:16px;")}> 
              <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:15px;color:#0A1F44;margin-bottom:14px;")}>What happens next</div>
              <div style={css("display:flex;flex-direction:column;gap:12px;")}>
                {[
                  "We review your practice details and goals",
                  "We reply by email within one business day",
                  "We set up a demo, a billing assessment, or a project call",
                ].map((t, i) => (
                  <div key={i} style={css("display:flex;gap:10px;font-size:13.5px;color:#2B3A49;")}>
                    <span style={css("font-weight:800;color:#0EA5A6;")}>{i + 1}.</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <div style={css("background:#0A1F44;border-radius:14px;padding:24px;")}> 
              <div style={css("font-family:'Manrope',sans-serif;font-weight:700;font-size:15px;color:#fff;margin-bottom:10px;")}>Prefer email?</div>
              <div style={css("font-size:13.5px;color:#B7C4D1;line-height:1.6;")}>
                {SITE.phone ? <>Call {SITE.phone} or email </> : <>Write to us at </>}
                <a href={`mailto:${SITE.email}`} style={css("color:#5FD0CF;")}>{SITE.email}</a>
              </div>
              {SITE.demoUrl ? (
                <a href={SITE.demoUrl} target="_blank" rel="noopener noreferrer" style={css("display:inline-block;margin-top:14px;background:#0EA5A6;color:#fff;font-weight:700;font-size:14px;padding:10px 16px;border-radius:8px;text-decoration:none;")}>
                  Pick a demo time →
                </a>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
