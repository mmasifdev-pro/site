/**
 * Long-form content for the service detail pages (/services/[slug]), kept apart from lib/data.ts so the
 * original design copy there stays verbatim.
 *
 * Rules for this file:
 * - Only describe work we actually do and features the platform actually has. No invented statistics,
 *   client counts, or guarantees (the hidden `metrics` in data.ts stay hidden until real results back them).
 * - Links inside text use [label](/path) and are rendered as real internal links.
 * - When you change a service's text here, update its `updated` date in lib/seo.ts.
 */
import type { Feature, FAQ } from "./data";

export interface ServiceDetail {
  /** Opening paragraphs under the hero. */
  overview: string[];
  /** "How it works": ordered steps. */
  steps: Feature[];
  whoFor: string[];
  weNeed: string[];
  /** What the client sees: reports, updates, visibility. */
  youGet: string[];
  /** Added after the original FAQ from data.ts. */
  faq: FAQ[];
  /** Industry slugs linked under "Specialties we support". */
  industries: string[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "medical-billing": {
    overview: [
      "Medical billing is everything that happens between the visit and the payment: turning the encounter into charges, coding them, sending clean claims, and posting what comes back. When any one of those steps slips, cash slows down and staff spend their week chasing problems instead of preventing them.",
      "Our billing team takes that work off your desk. We enter charges, code them against current CPT, HCPCS, and ICD-10 rules, scrub every claim before it leaves, submit daily, and post payments and denials as they arrive. Denials and underpayments found during posting go straight into [denial management](/services/denial-management), so nothing sits unworked.",
      "You can keep your current system or run on our own [practice management software](/software/pms), which has claim scrubbing, eligibility checks, and ERA posting built in. Practices that want the full cycle handled as one process, from eligibility to the last balance, usually choose [revenue cycle management](/services/revenue-cycle-management).",
    ],
    steps: [
      { title: "Assessment", desc: "We review your payer mix, open AR, recent denials, and current workflow to see where revenue is leaking." },
      { title: "Setup", desc: "We connect to your PMS or EHR and clearinghouse, load payer and provider details, and agree on cut-off times for charges." },
      { title: "Daily billing", desc: "Charges are entered and coded, claims are scrubbed and submitted daily, and rejections are fixed and resent." },
      { title: "Posting and follow-up", desc: "Payments are posted and reconciled; denials, underpayments, and unpaid claims are worked until resolved." },
      { title: "Review", desc: "Regular reporting and review meetings to catch patterns early and tighten the workflow." },
    ],
    whoFor: [
      "Independent practices whose staff are stretched between the front desk and billing",
      "Growing groups adding providers, locations, or specialties",
      "Practices switching from a billing company that is not delivering",
      "Practices with a backlog of unbilled charges or aging claims",
    ],
    weNeed: [
      "Access to your PMS/EHR and clearinghouse, or a move to our PMS",
      "Provider details (NPI, tax ID) and your payer list, with contracts or fee schedules where available",
      "A point of contact for coding questions and documentation requests",
      "A signed Business Associate Agreement (BAA) before we touch any patient data",
    ],
    youGet: [
      "Regular reports on charges, payments, denials, and AR by payer and provider",
      "A named team that knows your practice and answers your questions",
      "Clear lists of items that need your input, such as missing documentation",
    ],
    faq: [
      { q: "What do you need from us to get started?", a: "System access, provider and payer details, and a point of contact. We sign a Business Associate Agreement before working with any patient data." },
      { q: "Do we stay in control of our data?", a: "Yes. Your data stays yours. If you use your own system, you keep full access; if you use our PMS, your practice data is kept separate from other clients." },
      { q: "Can you take over a backlog from a previous biller?", a: "Yes. We review what is outstanding, prioritize by timely-filing deadlines and value, and work the backlog alongside new claims." },
    ],
    industries: ["primary-care", "multi-specialty", "behavioral-health", "dermatology"],
  },

  "medical-coding": {
    overview: [
      "Coding errors are one of the most common reasons claims are denied or paid less than they should be. Under-coding leaves money behind; over-coding and unsupported codes create denials and audit risk. Accurate coding starts with the documentation and ends with codes that match it and the payer's rules.",
      "Our coders assign CPT, HCPCS, and ICD-10 codes against current guidelines, including E/M level selection, modifier use, and bundling edits. When documentation does not support the code a provider expects, we flag it before the claim goes out instead of after it is denied.",
      "We also run coding audits, either at onboarding or as a standalone review, so you know where your coding stands. Findings feed back to providers as specific, practical guidance. Coding is included in our [medical billing](/services/medical-billing) service and available on its own.",
    ],
    steps: [
      { title: "Baseline review", desc: "We sample recent encounters to understand your specialty mix, documentation habits, and common code sets." },
      { title: "Coding rules", desc: "We set up payer-specific and specialty-specific rules for modifiers, bundling, and medical necessity." },
      { title: "Daily coding", desc: "Encounters are coded as they are signed, with documentation gaps sent back to the provider for a fix." },
      { title: "Pre-submission checks", desc: "Codes are checked against edits and payer rules before the claim is released." },
      { title: "Audits and feedback", desc: "Periodic audits catch drift; results go back to providers as short, specific feedback." },
    ],
    whoFor: [
      "Practices seeing coding-related denials or downcoding",
      "Specialties with complex procedure, modifier, or bundling rules",
      "Practices without a dedicated in-house coder",
      "Groups that want an outside audit of their coding accuracy",
    ],
    weNeed: [
      "Access to signed notes and encounter details in your EHR, or use of our [EHR](/software/ehr)",
      "Your specialty mix and any payer-specific coding agreements",
      "A provider contact for documentation questions",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Coded encounters returned on a steady daily rhythm",
      "Documentation queries with the specific gap explained",
      "Audit findings by provider, with practical recommendations",
    ],
    faq: [
      { q: "Do you code from our EHR or do we send records?", a: "We work directly in your EHR or ours, so coders see the signed note and nothing has to be exported or emailed." },
      { q: "What happens when documentation does not support a code?", a: "The coder sends a query to the provider explaining what is missing. The claim waits for the answer rather than going out with an unsupported code." },
      { q: "Can a coding audit be done without outsourcing our billing?", a: "Yes. A coding audit can be a standalone engagement; you get the findings and recommendations whether or not you use our other services." },
    ],
    industries: ["cardiology", "radiology", "orthopedics", "emergency-medicine"],
  },

  "claims-processing": {
    overview: [
      "A claim that is rejected or denied on the first pass costs time twice: once to find the problem and again to resubmit and wait. Most of those problems, such as missing data, wrong payer IDs, invalid code combinations, or eligibility issues, can be caught before the claim is ever sent.",
      "We prepare and submit professional (CMS-1500 / 837P) and institutional (UB-04 / 837I) claims daily. Each claim is scrubbed against coding and payer rules first, and clearinghouse and payer acknowledgments are checked so rejections are fixed and resent quickly instead of being discovered weeks later.",
      "Claims are tracked until they are paid or handed to [denial management](/services/denial-management). If you run on our [practice management software](/software/pms), the same claim scrubbing and work queues are built into the system your team already uses.",
    ],
    steps: [
      { title: "Claim preparation", desc: "Charges and codes are assembled into claims with the right payer, provider, and place-of-service details." },
      { title: "Scrubbing", desc: "Automated and manual checks for missing data, code edits, modifiers, and payer-specific rules." },
      { title: "Submission", desc: "Clean claims are sent daily through the clearinghouse, electronically wherever the payer allows." },
      { title: "Acknowledgments", desc: "Clearinghouse and payer responses are reviewed; rejections are corrected and resubmitted." },
      { title: "Tracking", desc: "Every claim is followed until it is paid, denied and appealed, or otherwise resolved." },
    ],
    whoFor: [
      "Practices with high rejection rates or claims stuck at the clearinghouse",
      "Facilities that bill institutional (UB-04) claims",
      "Groups billing many payers with different rules",
      "Practices that want claims out the door every day without adding staff",
    ],
    weNeed: [
      "Clearinghouse access, or permission to set one up",
      "Payer enrollment details for each provider",
      "Charge cut-off times and who answers questions on incomplete encounters",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Daily submission with rejection handling",
      "Visibility into claim status by payer",
      "Reports on rejection and denial reasons so root causes get fixed",
    ],
    faq: [
      { q: "What is the difference between a rejection and a denial?", a: "A rejection means the claim was not accepted for processing, usually because of a data error, so it can be corrected and resent. A denial means the payer processed the claim and refused to pay, which needs a correction or an appeal." },
      { q: "How do you handle timely filing limits?", a: "Each payer's filing limit is tracked, and claims and corrections closest to their deadlines are worked first so they are not lost." },
      { q: "Do you submit secondary claims?", a: "Yes. Once the primary payer's payment is posted, the secondary claim is sent with the primary payment information." },
    ],
    industries: ["hospitals", "emergency-medicine", "radiology", "multi-specialty"],
  },

  "payment-posting": {
    overview: [
      "Payment posting is where you find out whether you were actually paid what you should have been. If payments are posted late or in bulk without checking them, underpayments go unnoticed, patient balances are wrong, and your reports stop matching your bank.",
      "We post electronic remittances (ERA / 835) and paper EOBs, apply contractual adjustments according to payer terms, and reconcile deposits. Every line is checked against what was expected, and denial and remark codes are read rather than written off, so problems are caught at the moment the money comes in.",
      "Underpayments and denials found during posting go straight into [denial management](/services/denial-management). Patient balances move to statements, and secondary claims are released. Our [practice management software](/software/pms) has ERA posting built in for practices that run on it.",
    ],
    steps: [
      { title: "Receive", desc: "ERAs arrive electronically; paper EOBs and lockbox documents are collected and logged." },
      { title: "Post", desc: "Payments, adjustments, and patient responsibility are posted line by line." },
      { title: "Check", desc: "Each payment is compared with the expected amount; denial and remark codes are reviewed." },
      { title: "Reconcile", desc: "Posted totals are matched to bank deposits so books and bank agree." },
      { title: "Route", desc: "Underpayments and denials go to follow-up, secondary claims are sent, and patient balances move to statements." },
    ],
    whoFor: [
      "Practices where posting falls behind or is done in batches",
      "Groups that suspect underpayments but cannot see them",
      "Practices whose reports and bank deposits do not match",
      "Practices with a lot of paper EOBs",
    ],
    weNeed: [
      "Access to ERAs, EOBs, and deposit information",
      "Payer contracts or fee schedules, so expected payments can be checked",
      "Your write-off and small-balance policies",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Remittances typically posted within one business day of receipt",
      "Reconciliation between posted payments and deposits",
      "A list of underpayments and denials with the follow-up taken on each",
    ],
    faq: [
      { q: "What is an ERA?", a: "An electronic remittance advice (the 835 transaction) is the payer's electronic explanation of what it paid, adjusted, or denied on each claim line. It lets payments be posted accurately and much faster than paper." },
      { q: "How do you spot underpayments?", a: "Each paid line is compared with the expected amount from your contract or fee schedule. Payments below it are flagged and routed for review and appeal." },
      { q: "Do you post patient payments too?", a: "Yes. Patient payments are posted alongside insurance payments so patient balances and statements stay accurate." },
    ],
    industries: ["primary-care", "hospitals", "multi-specialty", "orthopedics"],
  },

  "denial-management": {
    overview: [
      "A denied claim is not lost revenue yet, but it becomes lost revenue if nobody works it before the appeal deadline. Many practices resubmit or write off denials one by one, which recovers some money but never fixes the reason they keep happening.",
      "We triage every denial by its reason code, decide whether to correct, appeal, or close it based on payer policy, documentation, and recoverable value, and work it to resolution. Clinical and administrative appeals are prepared with the supporting documentation and tracked against each payer's deadline.",
      "Just as important, we report denial patterns back to where they started, whether that is [eligibility verification](/services/eligibility-verification), [coding](/services/medical-coding), or claim preparation, so the same denial stops coming back. Out-of-network disputes under the No Surprises Act are handled through our [IDR and appeals service](/services/idr-appeals-management).",
    ],
    steps: [
      { title: "Capture", desc: "Denials are captured as remittances are posted, so none are missed or left in a pile." },
      { title: "Triage", desc: "Each denial is categorized by reason code, value, and deadline, and routed to the right resolution path." },
      { title: "Resolve", desc: "Claims are corrected and resubmitted, or appeals are written with the supporting documentation." },
      { title: "Track", desc: "Every appeal is followed with the payer until it is paid or closed." },
      { title: "Prevent", desc: "Root-cause reports show which step caused each denial type, so the fix happens upstream." },
    ],
    whoFor: [
      "Practices with a rising denial rate or a backlog of unworked denials",
      "Groups losing revenue to missed appeal deadlines",
      "Specialties with frequent medical-necessity or authorization denials",
      "Practices that want to know why denials happen, not only how to resubmit",
    ],
    weNeed: [
      "Access to remittances and denial history",
      "Access to clinical documentation for appeals",
      "Payer contracts where available",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Denials worked in order of value and deadline",
      "Appeal status for every open denial",
      "Trend reports on denial reasons by payer and provider, with recommended fixes",
    ],
    faq: [
      { q: "What are the most common causes of denials?", a: "Eligibility and authorization problems, coding and modifier errors, missing or insufficient documentation, duplicate claims, and timely-filing issues. Tracking reason codes shows which ones matter most for your practice." },
      { q: "Do you write off denials you do not think are worth appealing?", a: "Not without your policy. We follow the write-off rules you set, and denials that are not appealed are documented with the reason." },
      { q: "Can you work an existing backlog of denials?", a: "Yes. We sort the backlog by appeal deadline and value, work the urgent ones first, and handle new denials alongside it." },
    ],
    industries: ["cardiology", "behavioral-health", "orthopedics", "radiology"],
  },

  "idr-appeals-management": {
    overview: [
      "When an out-of-network claim is paid far below what the service is worth, the No Surprises Act gives providers a path: open negotiation with the payer and, if that fails, the federal Independent Dispute Resolution (IDR) process, where a certified IDR entity chooses between the provider's and the payer's offers. The process runs on strict deadlines, and missing one can end a dispute before it starts.",
      "We manage disputes from start to finish: identifying eligible claims, starting open negotiation, initiating IDR within the required window when negotiation does not settle, preparing the offer and supporting documentation, and tracking each case to payment. We use our own IDR case management system, so every dispute's stage, deadlines, and documents are in one place.",
      "We also handle complex multi-level payer appeals for claims stuck after a first-level denial. Day-to-day denials go through [denial management](/services/denial-management). Specialties that see many out-of-network claims, such as [emergency medicine](/industries/emergency-medicine), get the most from this service.",
    ],
    steps: [
      { title: "Identify", desc: "Out-of-network claims are reviewed for IDR eligibility and for how far the payment falls below a supportable amount." },
      { title: "Negotiate", desc: "Open negotiation is started with the payer within the required timeframe after the initial payment or denial." },
      { title: "Initiate IDR", desc: "If negotiation does not settle the claim, IDR is initiated within the deadline that follows the negotiation period." },
      { title: "Submit the offer", desc: "The offer and supporting documentation are prepared and submitted to the certified IDR entity." },
      { title: "Track to payment", desc: "Each case is tracked through the determination and until the payment is received." },
    ],
    whoFor: [
      "Emergency medicine, anesthesia, radiology, and other specialties with many out-of-network claims",
      "Out-of-network practices consistently underpaid by certain payers",
      "Billing companies that want dispute work handled by a dedicated team",
      "Practices with high-value claims stuck after first-level appeals",
    ],
    weNeed: [
      "Remittances and claim details for out-of-network claims",
      "Your billed charges and any data that supports the value of the service",
      "Authorization to act for you in negotiation and IDR",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "A list of eligible claims and the disputes opened for each",
      "The status, next deadline, and outcome of every case",
      "Regular reporting on amounts disputed and recovered",
    ],
    faq: [
      { q: "Which claims are eligible for federal IDR?", a: "Generally, out-of-network items and services covered by the No Surprises Act, such as emergency care and certain care by out-of-network providers at in-network facilities, where open negotiation did not settle the payment. Some plans and situations fall under a state process instead; we check which applies." },
      { q: "What happens in open negotiation?", a: "Before IDR, the provider and payer have a set period to agree on payment. Many disputes settle here, so a well-documented negotiation matters." },
      { q: "Do we have to do anything during the dispute?", a: "Very little. We prepare and submit everything; we only come back to you for supporting information we cannot get from the claim and remittance data." },
    ],
    industries: ["emergency-medicine", "radiology", "hospitals", "multi-specialty"],
  },

  "ar-management": {
    overview: [
      "Accounts receivable is money you have earned but not collected. The older a balance gets, the harder it is to collect, and claims that sit unworked can run past timely-filing or appeal limits and be lost for good.",
      "We work your AR by age and dollar value on a defined follow-up schedule: checking claim status with payers through portals and calls, fixing what is holding claims up, appealing where needed, and following up on patient balances respectfully and within your policies. Each account is worked until it is paid, appealed, or closed according to your write-off rules.",
      "We take on both current AR and old backlogs, including AR left behind by a previous billing vendor. The aging report in our [practice management software](/software/pms) shows progress bucket by bucket, and AR follow-up is part of our full [revenue cycle management](/services/revenue-cycle-management) service.",
    ],
    steps: [
      { title: "Aging review", desc: "Open AR is grouped by age (0-30, 31-60, 61-90, 91-120, 120+ days), payer, and value." },
      { title: "Prioritize", desc: "High-value claims and claims near filing or appeal deadlines are worked first." },
      { title: "Follow up", desc: "Payers are contacted through portals and calls; missing information is supplied and claims are corrected or appealed." },
      { title: "Patient balances", desc: "Patient statements and follow-up run according to your financial policies." },
      { title: "Report", desc: "Aging trends and recoveries are reported so you can see the AR shrinking." },
    ],
    whoFor: [
      "Practices with a growing 90+ day AR bucket",
      "Practices switching billing vendors with AR left behind",
      "Groups without staff time for systematic payer follow-up",
      "Practices preparing for a system change who need AR cleaned up first",
    ],
    weNeed: [
      "Access to your billing system and AR reports",
      "Payer portal access where available",
      "Your patient collection and write-off policies",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Weekly visibility into aging trends and recovery progress",
      "Notes on every account worked, with the next action",
      "A clear list of balances recommended for write-off, for your approval",
    ],
    faq: [
      { q: "How do you calculate days in AR?", a: "Total accounts receivable divided by average daily charges, usually over the last 90 days. It shows how long, on average, it takes to collect what you bill." },
      { q: "Can very old AR still be collected?", a: "Often some of it can, if the claim is still within filing or appeal limits or the payer made an error. We review old AR first to separate what is recoverable from what is not." },
      { q: "Do you write off balances?", a: "Only according to your write-off policy, and larger write-offs are sent to you for approval first." },
    ],
    industries: ["primary-care", "multi-specialty", "hospitals", "orthopedics"],
  },

  "eligibility-verification": {
    overview: [
      "Many denials start before the patient is ever seen: coverage that ended, a plan change nobody caught, or a service that needed prior authorization. Fixing those after the visit is slow and often impossible; checking them before the visit is fast.",
      "We verify coverage and benefits ahead of scheduled appointments, electronically where the payer supports it (the 270/271 transaction) and by portal or phone where it does not. We submit prior authorization requests, track them through payer turnaround, and record the authorization so it is on the claim. Patients can get an estimate of their copay or coinsurance before they arrive.",
      "Eligibility checks can run against your existing schedule or inside our [practice management software](/software/pms), which checks eligibility at check-in. Authorization tracking against session or visit limits matters most for specialties like [behavioral health](/industries/behavioral-health).",
    ],
    steps: [
      { title: "Schedule review", desc: "Upcoming appointments are pulled from your schedule ahead of the visit date." },
      { title: "Verify coverage", desc: "Active coverage, plan details, deductibles, copays, and coinsurance are confirmed with the payer." },
      { title: "Check authorization", desc: "Services that need prior authorization are identified and requests are submitted with the required clinical information." },
      { title: "Track", desc: "Pending authorizations are followed until approved, and authorized visit counts are tracked against what has been used." },
      { title: "Flag issues", desc: "Coverage problems are flagged to your front desk before the patient arrives, with what to do next." },
    ],
    whoFor: [
      "Practices with eligibility or authorization denials",
      "Specialties with frequent prior authorization, such as imaging, cardiology, and behavioral health",
      "Front desks that do not have time to verify every appointment",
      "Practices that want patients to know their costs before the visit",
    ],
    weNeed: [
      "Access to your schedule, or use of our PMS",
      "Payer portal access where available",
      "Your authorization requirements by service, if you have them documented",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Verified appointments with coverage details recorded",
      "A list of coverage problems and pending authorizations before each day",
      "Authorization numbers and limits recorded where billing will need them",
    ],
    faq: [
      { q: "What is the difference between eligibility and prior authorization?", a: "Eligibility confirms the patient has active coverage and what it pays. Prior authorization is the payer's approval for a specific service before it is performed; without it, the claim can be denied even when coverage is active." },
      { q: "What happens if coverage is inactive?", a: "We flag it to your front desk before the visit with what we found, so the patient can update insurance or discuss self-pay options." },
      { q: "Do you handle urgent authorization requests?", a: "Yes. Urgent requests are prioritized, and we follow up with the payer until there is a decision." },
    ],
    industries: ["behavioral-health", "radiology", "cardiology", "orthopedics"],
  },

  credentialing: {
    overview: [
      "A provider who is not credentialed and enrolled with a payer cannot be paid by it. Delays in credentialing mean new providers see patients they cannot bill for, and a missed re-credentialing or revalidation date can stop payments for providers who have been billing for years.",
      "We manage payer enrollment for new providers and groups, keep CAQH ProView profiles current and re-attested, and track every re-credentialing and revalidation date so nothing lapses. Each application is followed with the payer until it is approved, with status updates along the way.",
      "Credentialing ties directly into billing: once a provider is enrolled, the effective dates and payer IDs are recorded so [claims](/services/claims-processing) go out correctly from day one. Multi-location and [multi-specialty groups](/industries/multi-specialty) benefit most from having it managed centrally.",
    ],
    steps: [
      { title: "Collect", desc: "Provider information and documents are gathered once: licenses, DEA, board certification, malpractice, work history." },
      { title: "CAQH", desc: "The provider's CAQH ProView profile is set up or updated and attested." },
      { title: "Apply", desc: "Enrollment applications are prepared and submitted to each payer you choose." },
      { title: "Follow up", desc: "Applications are tracked with each payer until approval, with status updates to you." },
      { title: "Maintain", desc: "Re-attestation, re-credentialing, revalidation, and license and document expiry dates are tracked and renewed on time." },
    ],
    whoFor: [
      "Practices adding new providers",
      "Groups opening new locations or changing tax IDs",
      "Practices that have had payments stop because of a lapse",
      "Groups that want all credentialing tracked in one place",
    ],
    weNeed: [
      "Provider documents: licenses, DEA, board certification, malpractice insurance, CV",
      "Group details: tax ID, NPI, locations, and ownership information",
      "The list of payers you want to be enrolled with",
      "Signatures on applications where payers require them",
    ],
    youGet: [
      "Status of every application by provider and payer",
      "Effective dates and payer IDs recorded for billing",
      "Advance notice of upcoming expirations and renewals",
    ],
    faq: [
      { q: "What is CAQH ProView?", a: "A central database most commercial payers use to collect provider credentialing information. Profiles must be kept current and re-attested regularly, every 120 days, or applications and re-credentialing can stall." },
      { q: "Can a provider see patients before credentialing is complete?", a: "They can see patients, but claims to a payer they are not yet enrolled with may not be paid. We help plan start dates and scheduling around expected approval." },
      { q: "How often do providers need to be re-credentialed?", a: "Most commercial payers re-credential about every three years, and Medicare requires periodic revalidation. We track each date and start renewals early." },
    ],
    industries: ["multi-specialty", "primary-care", "behavioral-health", "hospitals"],
  },

  "revenue-cycle-management": {
    overview: [
      "Revenue cycle management covers every step from the moment an appointment is booked to the moment the last dollar is collected: eligibility, authorization, coding, claims, payment posting, denials, and AR. When those steps are handled by different people or vendors, problems fall into the gaps between them.",
      "With our RCM service, one team owns the whole cycle. [Eligibility and authorization](/services/eligibility-verification) are checked before the visit, encounters are [coded](/services/medical-coding) and [submitted](/services/claims-processing) daily, [payments are posted](/services/payment-posting) and reconciled, and [denials](/services/denial-management) and [aging AR](/services/ar-management) are worked until resolved. Because it is one process, a problem found at any step is fixed where it started.",
      "It runs best on software built for it: our [practice management software](/software/pms) and [EHR](/software/ehr) connect documentation to billing, though we can also work in your current systems. Many clients start with one service and move to full RCM as they see results.",
    ],
    steps: [
      { title: "Assessment", desc: "We review your current cycle end to end: front desk, coding, claims, posting, denials, and AR." },
      { title: "Plan", desc: "We agree on scope, systems, reporting, and how we work with your staff." },
      { title: "Transition", desc: "Systems are connected, open work is taken over, and new claims start flowing through our process." },
      { title: "Run", desc: "Every stage of the cycle is worked daily by one accountable team." },
      { title: "Improve", desc: "Monthly reviews look at denials, AR, and payment trends, and tighten the workflow where revenue leaks." },
    ],
    whoFor: [
      "Practices that want one partner accountable for the whole cycle",
      "Groups unhappy with several vendors that do not talk to each other",
      "Growing practices that need billing to scale without hiring a team",
      "Practices moving to a new PMS or EHR at the same time",
    ],
    weNeed: [
      "Access to your PMS/EHR and clearinghouse, or a move to our software",
      "Provider, payer, and contract details",
      "A practice contact for documentation and policy decisions",
      "A signed Business Associate Agreement (BAA)",
    ],
    youGet: [
      "Practice-level reporting on collections, denials, and AR",
      "Monthly review meetings with recommendations",
      "One team to call for any question about your revenue",
    ],
    faq: [
      { q: "What does RCM include that billing alone does not?", a: "Billing usually means claims and payments. RCM adds the steps around them: eligibility and authorization before the visit, coding review, denial prevention, AR follow-up, credentialing support, and reporting on the whole cycle." },
      { q: "How is the transition handled?", a: "We plan it with you: systems are connected, open claims and AR are taken over, and new work moves to our process on an agreed date so nothing falls between the old and new setup." },
      { q: "Do we need to use your software?", a: "No. We can work in your current systems. Our PMS and EHR are an option when you want billing and documentation connected in one platform." },
    ],
    industries: ["primary-care", "multi-specialty", "cardiology", "hospitals"],
  },
};
