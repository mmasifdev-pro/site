/**
 * Real screenshots of the CareLineMD software, taken from the demo practice (made-up patients only).
 * Files live in /public/screens. The first screenshot of a page is shown in its hero.
 * Never add a screenshot that shows real patient data.
 */
export type Screenshot = { src: string; alt: string; caption: string; width: number; height: number };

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
} satisfies Record<string, Screenshot>;

/** Screenshots per software page (by slug). Pages not listed keep their illustration. */
export const SOFTWARE_SCREENS: Record<string, Screenshot[]> = {
  ehr: [SCREENS.ehrSummary, SCREENS.ehrNote],
  pms: [SCREENS.pmsPatients, SCREENS.pmsScheduler, SCREENS.pmsCharges, SCREENS.pmsClaim, SCREENS.pmsAging],
};

export const BILLING_COMPANY_SCREENS: Screenshot[] = [SCREENS.pmsClaim, SCREENS.pmsCharges, SCREENS.pmsAging];
