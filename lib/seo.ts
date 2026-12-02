/**
 * Search settings for every page: the <title> (the layout adds " | CareLineMD"), the meta description,
 * the dates shown to search engines, and whether the page may be indexed.
 *
 * Keys are the page path without a trailing slash ("/" for home). Marketing copy stays in lib/data.ts;
 * this file only holds what search engines read.
 *
 * When you change a page's content, set its `updated` date (YYYY-MM-DD). The sitemap's <lastmod>
 * comes from it, so Google can trust that the date means a real change.
 *
 * Title tips: put the search phrase first, keep it under ~47 characters (60 with the suffix).
 * Description tips: 130-155 characters, say who it is for and what they get.
 */
import type { Metadata } from "next";
import { og } from "./site";

export type PageSeo = {
  title?: string;
  description?: string;
  /** Last real content change, YYYY-MM-DD. */
  updated: string;
  /** First publication date (articles), YYYY-MM-DD. */
  published?: string;
  /** Keep the page out of search results and the sitemap (e.g. thin content that is being rewritten). */
  noindex?: boolean;
};

/** Date of the last site-wide content change; used for pages without their own entry. */
export const CONTENT_UPDATED = "2026-12-02";

const SEO: Record<string, PageSeo> = {
  // ---- Hubs and standalone pages ------------------------------------------
  "/": {
    description:
      "Medical billing, revenue cycle management, and EHR, PMS and patient portal software built to work together, so healthcare organizations get paid faster.",
    updated: "2026-12-02",
  },
  "/services": {
    description:
      "Medical billing and RCM services: eligibility checks, coding, claims, denial management, AR follow-up and credentialing, run by a dedicated billing team.",
    updated: "2026-07-25",
  },
  "/software": {
    description:
      "Healthcare software built to work together: EHR, practice management (PMS) and patient portal, with a CRM coming soon. Use one, or pair them with billing.",
    updated: "2026-12-02",
  },
  "/industries": {
    title: "Medical Billing & Software by Specialty",
    description:
      "Specialty-specific medical billing and healthcare software for primary care, cardiology, orthopedics, behavioral health, radiology, dermatology and hospitals.",
    updated: "2026-07-25",
  },
  "/resources": { updated: "2026-07-25" },
  "/about": {
    title: "About Us: Billing Team & Software Builders",
    description:
      "CareLineMD combines medical billing and revenue cycle expertise with the EHR, practice management and IDR software we build ourselves. Meet the founder.",
    updated: "2026-12-02",
  },
  "/contact": {
    description:
      "Request a medical billing consultation or a software demo. Tell us about your practice or billing company and our team follows up within one business day.",
    updated: "2026-12-02",
  },
  "/for-billing-companies": {
    description:
      "Software for medical billing companies: every client practice in one platform, with work queues, claim scrubbing, eligibility checks and ERA posting.",
    updated: "2026-12-02",
  },
  "/software-services": {
    description:
      "Custom EHR, PMS and patient portal development, HL7/FHIR and clearinghouse integrations, and data migration for the US, the Gulf and South Asia.",
    updated: "2026-12-02",
  },
  "/privacy": {
    description:
      "How CareLineMD collects, uses, shares and keeps the information you submit through this website, including contact form details, and the choices you have.",
    updated: "2026-12-02",
  },
  "/terms": {
    description:
      "The terms for using the CareLineMD website: how to use the information on it, acceptable use, our content, client login access, and how these terms change.",
    updated: "2026-12-02",
  },

  // ---- Services ------------------------------------------------------------
  "/services/medical-billing": {
    title: "Medical Billing Services for Practices",
    description:
      "Outsourced medical billing for practices: charge entry, CPT/ICD-10 coding, daily claim submission and payment posting, run by a dedicated billing team.",
    updated: "2026-12-02",
  },
  "/services/medical-coding": {
    title: "Medical Coding Services by Certified Coders",
    description:
      "Certified medical coders for CPT, HCPCS and ICD-10: documentation review and coding audits against payer rules before claims go out, to cut coding denials.",
    updated: "2026-12-02",
  },
  "/services/claims-processing": {
    title: "Medical Claims Processing Services",
    description:
      "Professional (CMS-1500) and institutional (UB-04) claims scrubbed before submission, sent through the clearinghouse and followed with payers to payment.",
    updated: "2026-12-02",
  },
  "/services/payment-posting": {
    title: "Payment Posting Services: ERA & EOB",
    description:
      "ERA and paper EOB payment posting with contractual adjustments, reconciliation and underpayment flagging, so your books match what payers actually paid.",
    updated: "2026-12-02",
  },
  "/services/denial-management": {
    title: "Denial Management Services for Practices",
    description:
      "Denial management that triages every denial by reason code, files timely appeals and reports trends back to your team, so the same denials stop repeating.",
    updated: "2026-12-02",
  },
  "/services/idr-appeals-management": {
    title: "IDR & Appeals Services (No Surprises Act)",
    description:
      "Independent Dispute Resolution (IDR) under the No Surprises Act and complex payer appeals: case preparation, escalation and tracking for out-of-network claims.",
    updated: "2026-12-02",
  },
  "/services/ar-management": {
    title: "AR Management & Follow-Up Services",
    description:
      "Accounts receivable management: aging-bucket workflows, payer and patient follow-up on a set schedule, and AR reporting until every balance is resolved.",
    updated: "2026-12-02",
  },
  "/services/eligibility-verification": {
    title: "Eligibility Verification & Prior Auth",
    description:
      "Insurance eligibility verification and prior authorization before each visit, with patient responsibility estimates, to avoid front-desk surprises and denials.",
    updated: "2026-12-02",
  },
  "/services/credentialing": {
    title: "Provider Credentialing & Payer Enrollment",
    description:
      "Provider credentialing services: payer enrollment, re-credentialing and CAQH upkeep handled end to end, so new providers can bill and get paid without delays.",
    updated: "2026-12-02",
  },
  "/services/revenue-cycle-management": {
    title: "Revenue Cycle Management (RCM) Services",
    description:
      "Revenue cycle management services from eligibility to final payment, run as one accountable process with analytics, reporting and continuous improvement.",
    updated: "2026-12-02",
  },

  // ---- Software ------------------------------------------------------------
  "/software/ehr": {
    title: "EHR Software for Independent Practices",
    description:
      "Cloud EHR with specialty-aware templates, orders and e-prescribing, and charting connected to billing, so clinical notes support clean claims from the start.",
    updated: "2026-12-02",
  },
  "/software/pms": {
    title: "Practice Management Software (PMS)",
    description:
      "Medical practice management software for scheduling, patient registration, eligibility checks at check-in, charges, claims and AR, built to work with your EHR.",
    updated: "2026-12-02",
  },
  "/software/patient-portal": {
    title: "Patient Portal Software for Practices",
    description:
      "A patient portal for results, visit notes, appointments, secure messages, requests and online bill pay, with large text and plain words for older patients.",
    updated: "2026-12-03",
  },
  "/software/healthcare-crm": {
    title: "Healthcare CRM for Patient Referrals",
    description:
      "Coming soon: a healthcare CRM to track referral sources, follow up on new-patient leads and see which channels bring patients in. Join the list to be notified.",
    updated: "2026-12-02",
  },

  // ---- Industries ----------------------------------------------------------
  "/industries/primary-care": {
    title: "Primary Care Medical Billing & Software",
    description:
      "Primary care billing for high-volume practices: E/M and preventive visit coding, denial monitoring for your payer mix, and referral tracking across specialists.",
    updated: "2026-07-25",
  },
  "/industries/cardiology": {
    title: "Cardiology Medical Billing & Software",
    description:
      "Cardiology billing by coders who know CPT bundling for cardiac procedures, with prior authorization workflows and denial tracking for cardiology payers.",
    updated: "2026-07-25",
  },
  "/industries/orthopedics": {
    title: "Orthopedic Medical Billing & Software",
    description:
      "Orthopedic billing with global surgical period tracking, coordinated DME and orthotics billing, and appeals support when payers deny high-dollar claims.",
    updated: "2026-07-25",
  },
  "/industries/behavioral-health": {
    title: "Behavioral Health Billing & Software",
    description:
      "Behavioral and mental health billing that tracks authorizations against session limits, applies telehealth rules by payer and reviews documentation first.",
    updated: "2026-07-25",
  },
  "/industries/hospitals": {
    title: "Hospital Billing & Healthcare Software",
    description:
      "Hospital and health system billing: high-volume UB-04 claims, reporting across departments and contract-aware payment posting with variance checks.",
    updated: "2026-07-25",
  },
  "/industries/multi-specialty": {
    title: "Multi-Specialty Group Billing & Software",
    description:
      "Billing for multi-specialty groups: one coding review standard for every specialty, group-wide reporting and centralized credentialing for all providers.",
    updated: "2026-07-25",
  },
  "/industries/emergency-medicine": {
    title: "Emergency Medicine Billing & Software",
    description:
      "Emergency medicine billing with acuity-level coding review, fast claim submission for high volumes, and IDR support for out-of-network ER claims.",
    updated: "2026-07-25",
  },
  "/industries/radiology": {
    title: "Radiology Medical Billing & Software",
    description:
      "Radiology billing with correct technical and professional (TC/PC) component splits, modifier review before submission and prior auth for advanced imaging.",
    updated: "2026-07-25",
  },
  "/industries/dermatology": {
    title: "Dermatology Medical Billing & Software",
    description:
      "Dermatology billing that documents medical necessity versus cosmetic care, checks procedure-level coding on busy visits and coordinates pathology billing.",
    updated: "2026-07-25",
  },

  // ---- Resources (noindex until each is rewritten into a full guide) -------
  "/resources/reduce-denials": {
    description:
      "A practical framework for reducing medical billing denials: track every denial by reason code, fix the step that caused it and verify eligibility up front.",
    updated: "2026-07-25",
    published: "2026-07-25",
    noindex: true,
  },
  "/resources/ehr-selection-checklist": {
    description:
      "What to check before switching EHR systems: how charting hands off to billing, specialty templates, e-prescribing support and how easily your data migrates.",
    updated: "2026-07-25",
    published: "2026-07-25",
    noindex: true,
  },
  "/resources/days-in-ar-benchmark": {
    title: "What's a Good Days in AR Benchmark?",
    description:
      "Days in AR benchmarks vary by specialty and payer mix. Why your own trend matters more than an industry number, and the follow-up habits that bring it down.",
    updated: "2026-07-25",
    published: "2026-07-25",
    noindex: true,
  },
  "/resources/prior-auth-bottlenecks": {
    description:
      "Where prior authorization delays really come from in a practice, and the workflow changes that close the gap between the order and the approval.",
    updated: "2026-07-25",
    published: "2026-07-25",
    noindex: true,
  },
  "/resources/patient-portal-adoption": {
    description:
      "Why most patient portals go unused: friction at registration and first use. How one simple flow and front-desk prompts at check-in drive real adoption.",
    updated: "2026-07-25",
    published: "2026-07-25",
    noindex: true,
  },
  "/resources/billing-glossary": {
    description:
      "Plain-language definitions of the medical billing terms practice staff hear every day, such as clean claim, days in AR and denial rate, as a working reference.",
    updated: "2026-07-25",
    published: "2026-07-25",
    noindex: true,
  },
};

/** Search settings for a path ("/services/medical-billing"); always returns at least the `updated` date. */
export function seoFor(path: string): PageSeo {
  const key = path === "/" ? "/" : path.replace(/\/+$/, "");
  return SEO[key] ?? { updated: CONTENT_UPDATED };
}

/**
 * Full page metadata: title, description, canonical, Open Graph and (for noindex pages) robots.
 * Values from this file win; `fallback` is the page's own copy (usually its name and intro).
 */
export function pageMetadata(
  path: string,
  fallback: { title: string; description: string; type?: "website" | "article" }
): Metadata {
  const s = seoFor(path);
  const title = s.title ?? fallback.title;
  const description = s.description ?? fallback.description;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: og({ title: `${title} | CareLineMD`, description, url: path, type: fallback.type }),
    // "noindex, follow": the page stays out of results but its links are still crawled.
    ...(s.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
