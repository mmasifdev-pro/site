/**
 * Real screenshots of the CareLineMD software, taken from the demo practice (made-up patients only).
 * Files live in /public/screens. The first screenshot of a page is shown in its hero.
 * Never add a screenshot that shows real patient data.
 */
/** host: address shown in the frame's bar (default login.thecarelinemd.com). */
export type Screenshot = { src: string; alt: string; caption: string; width: number; height: number; host?: string };

export const SCREENS = {
  ehrSummary: {
    src: "/screens/ehr-summary.webp",
    alt: "CareLineMD EHR clinical summary with vitals trends for a demo patient",
    caption: "Clinical summary: visits, notes waiting for signature, and vitals trends at a glance.",
    width: 800,
    height: 499,
  },
  ehrNote: {
    src: "/screens/ehr-note.webp",
    alt: "Signed progress note generated as a PDF in the CareLineMD EHR",
    caption: "Signed visit notes become a progress-note PDF, filed with the patient's documents.",
    width: 800,
    height: 452,
  },
  pmsPatients: {
    src: "/screens/pms-patients.webp",
    alt: "CareLineMD patient search screen with demo patients",
    caption: "Patient search by account, name, insurance, provider, or location.",
    width: 800,
    height: 499,
  },
  pmsScheduler: {
    src: "/screens/pms-scheduler.webp",
    alt: "CareLineMD scheduler day view with color-coded appointment statuses",
    caption: "Day schedule per provider and location, with statuses from scheduled to checked out.",
    width: 800,
    height: 815,
  },
  pmsCharges: {
    src: "/screens/pms-charges.webp",
    alt: "CareLineMD charges and visit search screen",
    caption: "Every visit and charge, with its plan, status, and claim history in one list.",
    width: 800,
    height: 499,
  },
  pmsClaim: {
    src: "/screens/pms-claim.webp",
    alt: "CareLineMD claim entry screen with Scrub and Submit buttons",
    caption: "Claim entry with built-in scrubbing: Scrub & Save or Scrub & Submit before it reaches the clearinghouse.",
    width: 800,
    height: 499,
  },
  pmsAging: {
    src: "/screens/pms-aging.webp",
    alt: "CareLineMD aging summary report by payer",
    caption: "Aging by payer, from current to over 120 days, ready to export.",
    width: 800,
    height: 372,
  },
  portalHome: {
    src: "/screens/portal-home.webp",
    host: "portal.thecarelinemd.com",
    alt: "CareLineMD Patient Portal home page for a demo patient, with the next appointment and large task tiles",
    caption: "Home page: the next appointment first, then big, plainly named tiles for everything a patient needs.",
    width: 800,
    height: 499,
  },
  portalAppointments: {
    src: "/screens/portal-appointments.webp",
    host: "portal.thecarelinemd.com",
    alt: "CareLineMD Patient Portal appointments list for a demo patient",
    caption: "Upcoming visits with the provider, location, and office phone, and a button to ask for a new appointment.",
    width: 800,
    height: 499,
  },
  portalRequests: {
    src: "/screens/portal-requests.webp",
    host: "portal.thecarelinemd.com",
    alt: "CareLineMD Patient Portal requests page with appointment, refill, address, insurance, and records options",
    caption: "Requests to the office: an appointment, a refill, new contact details or insurance, or a copy of records.",
    width: 800,
    height: 499,
  },
  portalResult: {
    src: "/screens/portal-result.webp",
    host: "portal.thecarelinemd.com",
    alt: "Lipid panel result in the CareLineMD Patient Portal with a note from the provider, for a demo patient",
    caption: "Test results in plain words: each value with its normal range, high values marked, and a note from the provider.",
    width: 800,
    height: 500,
  },
  portalMessage: {
    src: "/screens/portal-message.webp",
    host: "portal.thecarelinemd.com",
    alt: "Secure message conversation between a demo patient and the doctor's office in the CareLineMD Patient Portal",
    caption: "Secure messages: patients ask the office a question and get an email when the answer is ready.",
    width: 800,
    height: 500,
  },
  portalHealth: {
    src: "/screens/portal-health.webp",
    host: "portal.thecarelinemd.com",
    alt: "My health page in the CareLineMD Patient Portal with medicines and allergies for a demo patient",
    caption: "My health: medicines, allergies, health problems, vaccines, and latest vital signs, with a downloadable summary.",
    width: 800,
    height: 500,
  },
} satisfies Record<string, Screenshot>;

/** Screenshots per software page (by slug). Pages not listed keep their illustration. */
export const SOFTWARE_SCREENS: Record<string, Screenshot[]> = {
  ehr: [SCREENS.ehrSummary, SCREENS.ehrNote],
  "patient-portal": [SCREENS.portalHome, SCREENS.portalResult, SCREENS.portalHealth, SCREENS.portalMessage, SCREENS.portalAppointments, SCREENS.portalRequests],
  pms: [SCREENS.pmsPatients, SCREENS.pmsScheduler, SCREENS.pmsCharges, SCREENS.pmsClaim, SCREENS.pmsAging],
};

export const BILLING_COMPANY_SCREENS: Screenshot[] = [SCREENS.pmsClaim, SCREENS.pmsCharges, SCREENS.pmsAging];
