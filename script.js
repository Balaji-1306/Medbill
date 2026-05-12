const form = document.querySelector("#billingForm");
const loginScreen = document.querySelector("#loginScreen");
const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#loginMessage");
const currentUserLabel = document.querySelector("#currentUserLabel");
const logoutButton = document.querySelector("#logoutButton");
const reviewType = document.querySelector("#reviewType");
const appNavItems = document.querySelectorAll(".app-nav");
const jumpViewButtons = document.querySelectorAll("[data-jump-view]");
const appViews = document.querySelectorAll(".app-view");
const navItems = document.querySelectorAll(".nav-item[data-mode]");
const tabs = document.querySelectorAll(".tab");
const tabPages = document.querySelectorAll(".tab-page");
const resultTitle = document.querySelector("#resultTitle");
const riskScore = document.querySelector("#riskScore");
const riskMeter = document.querySelector(".risk-meter");
const findingsList = document.querySelector("#findingsList");
const emptyState = document.querySelector("#emptyState");
const frameworkSummary = document.querySelector("#frameworkSummary");
const frameworkGrid = document.querySelector("#frameworkGrid");
const conceptMap = document.querySelector("#conceptMap");
const actionList = document.querySelector("#actionList");
const checklist = document.querySelector("#checklist");
const appealDraft = document.querySelector("#appealDraft");
const loadSample = document.querySelector("#loadSample");
const saveCase = document.querySelector("#saveCase");
const clearHistory = document.querySelector("#clearHistory");
const historyList = document.querySelector("#historyList");
const addLineItem = document.querySelector("#addLineItem");
const lineItems = document.querySelector("#lineItems");
const copyAppeal = document.querySelector("#copyAppeal");
const copyPrompt = document.querySelector("#copyPrompt");
const extractText = document.querySelector("#extractText");
const exportCase = document.querySelector("#exportCase");
const printCase = document.querySelector("#printCase");
const aiPrompt = document.querySelector("#aiPrompt");
const caseRoute = document.querySelector("#caseRoute");
const metricSaved = document.querySelector("#metricSaved");
const metricHighRisk = document.querySelector("#metricHighRisk");
const metricValue = document.querySelector("#metricValue");
const caseDecision = document.querySelector("#caseDecision");
const submissionMethod = document.querySelector("#submissionMethod");
const decisionReason = document.querySelector("#decisionReason");
const followUpDate = document.querySelector("#followUpDate");
const dispositionNotes = document.querySelector("#dispositionNotes");
const applyDecision = document.querySelector("#applyDecision");
const submitCase = document.querySelector("#submitCase");
const denyCase = document.querySelector("#denyCase");
const copyPacket = document.querySelector("#copyPacket");
const submissionPacket = document.querySelector("#submissionPacket");
const caseTimeline = document.querySelector("#caseTimeline");
const statusChart = document.querySelector("#statusChart");
const payerChart = document.querySelector("#payerChart");
const priorityWatchlist = document.querySelector("#priorityWatchlist");
const dashboardUpdated = document.querySelector("#dashboardUpdated");
const caseQueue = document.querySelector("#caseQueue");
const queueCount = document.querySelector("#queueCount");
const queueSearch = document.querySelector("#queueSearch");
const queueStatus = document.querySelector("#queueStatus");
const queuePriority = document.querySelector("#queuePriority");
const auditTrail = document.querySelector("#auditTrail");
const auditCount = document.querySelector("#auditCount");
const notificationCount = document.querySelector("#notificationCount");
const notificationsList = document.querySelector("#notificationsList");
const commentForm = document.querySelector("#commentForm");
const commentText = document.querySelector("#commentText");
const commentsList = document.querySelector("#commentsList");
const documentForm = document.querySelector("#documentForm");
const documentType = document.querySelector("#documentType");
const documentFile = document.querySelector("#documentFile");
const documentNotes = document.querySelector("#documentNotes");
const documentsList = document.querySelector("#documentsList");
const companyForm = document.querySelector("#companyForm");
const companiesTable = document.querySelector("#companiesTable");
const companyCount = document.querySelector("#companyCount");
const companyMessage = document.querySelector("#companyMessage");
const caseSearchInput = document.querySelector("#caseSearchInput");
const caseSearchStatus = document.querySelector("#caseSearchStatus");
const caseSearchPriority = document.querySelector("#caseSearchPriority");
const caseSearchTable = document.querySelector("#caseSearchTable");
const caseSearchCount = document.querySelector("#caseSearchCount");
const passwordForm = document.querySelector("#passwordForm");
const passwordMessage = document.querySelector("#passwordMessage");
const settingsUserLabel = document.querySelector("#settingsUserLabel");
const settingsLogout = document.querySelector("#settingsLogout");
const payerRuleForm = document.querySelector("#payerRuleForm");
const payerRulesTable = document.querySelector("#payerRulesTable");
const payerRuleCount = document.querySelector("#payerRuleCount");
const payerRuleMessage = document.querySelector("#payerRuleMessage");
const reportStatusChart = document.querySelector("#reportStatusChart");
const reportPayerChart = document.querySelector("#reportPayerChart");
const reportUserChart = document.querySelector("#reportUserChart");
const reportRiskValue = document.querySelector("#reportRiskValue");
const reportCaseCount = document.querySelector("#reportCaseCount");
const exportReport = document.querySelector("#exportReport");
const exportAllData = document.querySelector("#exportAllData");
const backupData = document.querySelector("#backupData");
const cleanupUploads = document.querySelector("#cleanupUploads");
const maintenanceMessage = document.querySelector("#maintenanceMessage");
const userForm = document.querySelector("#userForm");
const usersTable = document.querySelector("#usersTable");
const userCount = document.querySelector("#userCount");
const userMessage = document.querySelector("#userMessage");
const contactForm = document.querySelector("#contactForm");
const contactRequests = document.querySelector("#contactRequests");
const contactCount = document.querySelector("#contactCount");
const contactMessageStatus = document.querySelector("#contactMessageStatus");
const toastRegion = document.querySelector("#toastRegion");
const confirmModal = document.querySelector("#confirmModal");
const confirmTitle = document.querySelector("#confirmTitle");
const confirmMessage = document.querySelector("#confirmMessage");
const confirmCancel = document.querySelector("#confirmCancel");
const confirmAccept = document.querySelector("#confirmAccept");
const globalBanner = document.querySelector("#globalBanner");
const metricNew = document.querySelector("#metricNew");
const metricReview = document.querySelector("#metricReview");
const metricAppealReady = document.querySelector("#metricAppealReady");
const metricSubmitted = document.querySelector("#metricSubmitted");
const metricDueWeek = document.querySelector("#metricDueWeek");
const assignedCases = document.querySelector("#assignedCases");
const assignedCount = document.querySelector("#assignedCount");
const uploadProgress = document.querySelector("#uploadProgress");
const documentMessage = document.querySelector("#documentMessage");
const passwordGate = document.querySelector("#passwordGate");

const historyKey = "medbill-ai-cases";
const usersKey = "medbill-ai-users";
const contactsKey = "medbill-ai-contact-requests";
const auditKey = "medbill-ai-audit-events";
const companiesKey = "medbill-ai-companies";
const payerRulesKey = "medbill-ai-payer-rules";
const currentUserKey = "medbill-ai-current-user";
let lastResult = null;
let timelineEvents = [];
let serverAvailable = false;
let editingUserId = null;
let editingCompanyId = null;
let editingPayerRuleId = null;
let currentCaseId = null;
let currentUser = null;
let confirmResolver = null;
let inactivityTimer = null;

const allowedDocumentTypes = new Set(["application/pdf", "image/png", "image/jpeg", "text/plain", "text/csv"]);
const allowedDocumentExtensions = [".pdf", ".png", ".jpg", ".jpeg", ".txt", ".csv"];
const maxDocumentBytes = 8_000_000;
const inactivityMs = 15 * 60 * 1000;

const samples = {
  accountNumber: "CLM-10482",
  workStatus: "In review",
  owner: "Billing Team",
  serviceDate: "2026-04-16",
  payer: "Medicare Advantage",
  claimAmount: "485.00",
  placeOfService: "Office",
  company: "Corporate",
  assignedTo: "",
  priority: "High",
  dueDate: "2026-05-20",
  filingDeadline: "2026-06-15",
  procedureCodes: "99214, 93000",
  diagnosisCodes: "I10, R07.9",
  denialReason: "CO-16: Claim/service lacks information or has submission/billing error. Missing required modifier.",
  rawDocument:
    "Claim CLM-10482 DOS 04/16/2026 Payer Medicare Advantage Charge $485.00 CPT 99214 25 $225.00 CPT 93000 $260.00 ICD I10 R07.9 Denial CO-16 missing required modifier.",
  caseNotes:
    "Established patient visit for hypertension follow-up with chest discomfort. ECG performed in office and interpreted by provider. Claim denied for missing modifier and incomplete supporting documentation in submitted packet.",
  disposition: {
    decision: "appeal",
    method: "Payer portal",
    reason: "CO-16 missing required modifier",
    followUpDate: "2026-05-20",
    notes: "Submit appeal packet with corrected modifier review, ECG interpretation, and visit note.",
  },
  serviceLines: [
    { cpt: "99214", modifier: "25", units: "1", charge: "225.00" },
    { cpt: "93000", modifier: "", units: "1", charge: "260.00" },
  ],
};

const issueRules = [
  {
    severity: "critical",
    title: "Missing or unclear modifier",
    match: /modifier|mod\b|missing required/i,
    detail:
      "The payer message points to a modifier problem. Verify whether the procedure needs modifier 25, 59, TC, 26, or payer-specific modifier guidance based on the encounter and service ownership.",
    action:
      "Review the encounter note, billed service ownership, and payer policy, then correct the modifier or submit an explanation if the original claim was accurate.",
  },
  {
    severity: "warning",
    title: "Diagnosis support may need tightening",
    match: /medical necessity|diagnosis|icd|not covered|necessity|co-50|pr-50/i,
    detail:
      "The diagnosis set may not clearly support the billed procedure. Confirm the diagnosis pointer order and whether a more specific ICD-10 code is documented.",
    action:
      "Compare the chart note to the submitted ICD-10 list and update only when the documentation supports the specificity.",
  },
  {
    severity: "warning",
    title: "Documentation packet may be incomplete",
    match: /co-16|lacks information|submission|billing error|attachment|record|documentation/i,
    detail:
      "The denial language suggests missing claim information or documentation. Common gaps include rendering provider, NPI, authorization number, interpretation report, or visit note attachment.",
    action:
      "Check the original claim image and clearinghouse response, then prepare a corrected claim or documentation resubmission.",
  },
  {
    severity: "critical",
    title: "Authorization or referral risk",
    match: /co-197|authorization|referral|precert|prior auth/i,
    detail:
      "The payer may require proof of authorization or referral before payment. This is time-sensitive for many plans.",
    action:
      "Locate authorization records, referral details, and call reference numbers before appeal submission.",
  },
  {
    severity: "warning",
    title: "Bundling or duplicate-service check needed",
    match: /co-97|bundle|inclusive|duplicate|same day|ncci/i,
    detail:
      "The payer may be treating one line as bundled, duplicate, or mutually exclusive. Same-day E/M plus procedure combinations often require careful review.",
    action:
      "Check NCCI and payer edits, then validate whether a separate and identifiable service is documented.",
  },
  {
    severity: "warning",
    title: "Eligibility or coverage mismatch",
    match: /co-22|co-27|coverage|eligibility|benefits|terminated|coordination/i,
    detail:
      "The denial may depend on eligibility, coordination of benefits, or plan coverage status at the date of service.",
    action:
      "Verify eligibility on the date of service and collect any primary payer or coordination-of-benefits details.",
  },
  {
    severity: "warning",
    title: "E/M level or coding support needs audit",
    match: /coding audit|99215|99205|high complexity|time documented|mdm|upcode|downcode|coding validation/i,
    detail:
      "The case may need coder review for E/M level, time or MDM support, procedure ownership, and documented medical necessity.",
    action:
      "Compare the selected code to documentation, payer coding guidance, diagnosis support, and any audit policy before claim release.",
  },
  {
    severity: "critical",
    title: "Prior authorization details need verification",
    match: /prior auth|pre-service|authorization number|auth number|date range|units authorized|site of service/i,
    detail:
      "Authorization workflows require exact matching of CPT, units, service dates, rendering provider, and site of service.",
    action:
      "Verify authorization number, date range, allowed units, rendering provider, location, and payer portal status before service or billing.",
  },
  {
    severity: "warning",
    title: "Payment posting balance check needed",
    match: /payment posting|ERA|trace|allowed|paid|contractual|coinsurance|deductible|PR-1|PR-2|PR-3|CO-45/i,
    detail:
      "Payment posting should balance charge, allowed amount, payer payment, adjustment, and patient responsibility across claim lines.",
    action:
      "Reconcile ERA totals, trace number, contractual adjustment, and patient responsibility before closing the account.",
  },
  {
    severity: "critical",
    title: "Possible underpayment or contract variance",
    match: /underpayment|variance|expected allowed|contract rate|fee schedule|paid less|short paid|carve-out/i,
    detail:
      "The remittance may not match the expected allowed amount or contracted reimbursement.",
    action:
      "Compare ERA allowed amount to the contract or fee schedule and route confirmed variances for payer dispute or contract review.",
  },
  {
    severity: "warning",
    title: "Patient responsibility review needed",
    match: /patient billing|patient responsibility|statement|financial assistance|charity|no surprises|balance bill|PR-/i,
    detail:
      "Patient billing requires confirmation that the balance is payer-defined, billable, and not subject to a hold or assistance workflow.",
    action:
      "Validate EOB responsibility, prior payments, financial assistance status, statement timing, and applicable balance-billing limits.",
  },
  {
    severity: "critical",
    title: "Credentialing or enrollment issue",
    match: /credentialing|enrollment|not enrolled|provider not eligible|CAQH|taxonomy|group linkage|effective date|location/i,
    detail:
      "Provider enrollment problems can cause claim denials even when coding and documentation are correct.",
    action:
      "Verify payer enrollment, group/TIN linkage, effective date, service location, taxonomy, and whether proof can support appeal.",
  },
];

const checklistItems = [
  "Verify patient demographics, member ID, group number, and date of birth.",
  "Confirm rendering provider NPI, billing provider NPI, taxonomy, and place of service.",
  "Match every CPT or HCPCS line to a documented ICD-10 diagnosis pointer.",
  "Review modifier use against the note, payer rules, and same-day service context.",
  "Attach supporting chart notes, reports, authorizations, or referrals when needed.",
  "Confirm corrected-claim indicator, original claim number, and timely filing deadline.",
];

const navIcons = {
  dashboard: "▦",
  cases: "□",
  caseSearch: "⌕",
  users: "◇",
  companies: "▤",
  reports: "◫",
  settings: "⚙",
  payerRules: "§",
  help: "?",
  contact: "@",
  denial: "!",
  claim: "✓",
  appeal: "¶",
};

Object.assign(navIcons, {
  coding: "K",
  auth: "U",
  eligibility: "E",
  payment: "$",
  underpayment: "%",
  patient: "P",
  credentialing: "V",
});

const workflowProfiles = {
  denial: {
    label: "Denial review",
    category: "Denial management",
    route: "Denials team",
    checklist: ["Confirm remit code, denial date, appeal rights, and payer-specific deadline."],
  },
  claim: {
    label: "Claim scrub",
    category: "Pre-submission claim quality",
    route: "Claim edit team",
    checklist: ["Run demographic, payer, provider, coding, modifier, duplicate-claim, and clearinghouse checks."],
  },
  appeal: {
    label: "Appeal draft",
    category: "Appeals",
    route: "Appeals team",
    checklist: ["Confirm appeal level, portal or mailing path, signature need, and attached supporting records."],
  },
  coding: {
    label: "Coding audit",
    category: "Medical coding",
    route: "Coding review",
    checklist: ["Validate CPT/HCPCS, ICD-10 specificity, modifiers, units, MUE/NCCI risk, and documentation support."],
  },
  auth: {
    label: "Prior authorization",
    category: "Pre-service authorization",
    route: "Authorization team",
    checklist: ["Verify authorization number, date range, units, rendering provider, site of service, and CPT coverage."],
  },
  eligibility: {
    label: "Eligibility and benefits",
    category: "Front-end RCM",
    route: "Eligibility team",
    checklist: ["Verify active coverage, COB, subscriber ID, deductible, copay, referral rules, and plan dates."],
  },
  payment: {
    label: "Payment posting",
    category: "Cash posting",
    route: "Payment posting team",
    checklist: ["Balance payment, adjustment, contractual allowance, patient responsibility, and ERA trace totals."],
  },
  underpayment: {
    label: "Underpayment review",
    category: "Contract variance",
    route: "Contracting or underpayment team",
    checklist: ["Compare allowed amount to contract, fee schedule, payer policy, carve-outs, and bundling edits."],
  },
  patient: {
    label: "Patient billing",
    category: "Patient AR",
    route: "Patient billing team",
    checklist: ["Confirm EOB patient responsibility, statement timing, financial assistance, and balance-billing rules."],
  },
  credentialing: {
    label: "Credentialing",
    category: "Provider enrollment",
    route: "Credentialing team",
    checklist: ["Verify effective dates, group linkage, payer enrollment, NPI/taxonomy, location, and CAQH status."],
  },
};

const workflowDeepDive = {
  denial: {
    evidence: ["EOB or ERA denial", "Original claim image", "Timely filing proof", "Payer rule or policy reference"],
    kpi: "Denial overturn rate, aging, and dollars recovered",
    handoff: "Missing remit details or appeal deadline can cause preventable write-offs.",
    escalation: "Manager review when appeal deadline is under 14 days or claim value is high.",
    slaDays: 3,
    guardrail: "Do not appeal without payer denial evidence and timely filing review.",
  },
  claim: {
    evidence: ["Patient demographics", "Insurance details", "Provider identifiers", "Line-level CPT, modifiers, units, ICD pointers"],
    kpi: "Clean claim rate and first-pass acceptance",
    handoff: "Incorrect front-end data moves avoidable work into denials and AR follow-up.",
    escalation: "Coding or eligibility review when edits involve CPT/ICD support, COB, or payer-specific rules.",
    slaDays: 1,
    guardrail: "Do not release claims with unresolved demographic, provider, coverage, or coding edits.",
  },
  appeal: {
    evidence: ["Denial letter", "Appeal form or portal path", "Chart note", "Corrected claim details", "Submission confirmation"],
    kpi: "Appeal success rate and days to appeal submission",
    handoff: "Weak evidence packets produce repeated denials and missed appeal levels.",
    escalation: "Clinical documentation or coding review when medical necessity or coding support is uncertain.",
    slaDays: 5,
    guardrail: "Do not submit appeal language that cites unsupported facts or unverified payer policy.",
  },
  coding: {
    evidence: ["Provider note", "Procedure report", "ICD-10 support", "CPT/HCPCS line detail", "Modifier rationale"],
    kpi: "Coding accuracy, audit pass rate, and prevented denials",
    handoff: "Unsupported code levels can create denials, compliance risk, or revenue leakage.",
    escalation: "Certified coder or provider query when MDM, time, modifier, or diagnosis support is unclear.",
    slaDays: 2,
    guardrail: "Do not change codes unless documentation supports the selected CPT, ICD-10, modifier, and units.",
  },
  auth: {
    evidence: ["Authorization number", "Portal status", "Date range", "Units", "CPT", "Rendering provider and site"],
    kpi: "Auth approval rate and preventable auth denials",
    handoff: "Mismatched CPT, site, provider, or date range can invalidate an otherwise approved authorization.",
    escalation: "Urgent authorization queue when service date is near or payer status is pending.",
    slaDays: 2,
    guardrail: "Do not mark authorized unless CPT, units, site, provider, and date range match the planned service.",
  },
  eligibility: {
    evidence: ["Eligibility response", "Member ID", "Subscriber relationship", "COB status", "Benefit and referral requirements"],
    kpi: "Eligibility-related denial rate and front-end hold resolution",
    handoff: "Coverage mismatch, COB, or referral gaps often surface after claim submission if not captured early.",
    escalation: "Front desk or patient outreach when subscriber, COB, or inactive coverage cannot be verified.",
    slaDays: 1,
    guardrail: "Do not bill patient before payer order, active coverage, and benefits are verified.",
  },
  payment: {
    evidence: ["ERA/EOB", "Trace or EFT number", "Allowed amount", "Paid amount", "Adjustments", "Patient responsibility"],
    kpi: "Posting accuracy, unapplied cash, and reconciliation variance",
    handoff: "Incorrect posting can distort AR, patient balances, and contract variance work queues.",
    escalation: "Cash posting lead when ERA totals do not balance or trace details are missing.",
    slaDays: 1,
    guardrail: "Do not close posting batches with unmatched payments, unexplained adjustments, or missing trace detail.",
  },
  underpayment: {
    evidence: ["Contract rate", "Expected allowed", "ERA allowed", "Fee schedule", "Modifier/site rules", "Payer dispute path"],
    kpi: "Variance recovery and underpayment aging",
    handoff: "Weak contract evidence turns valid recovery opportunities into unresolved payer inquiries.",
    escalation: "Contracting or reimbursement analyst when expected allowed cannot be proven from fee schedule data.",
    slaDays: 7,
    guardrail: "Do not dispute underpayment without expected allowed support and payer remittance detail.",
  },
  patient: {
    evidence: ["EOB patient responsibility", "Prior patient payments", "Statement history", "Financial assistance status", "Billing hold reason"],
    kpi: "Patient AR aging, statement accuracy, and complaint avoidance",
    handoff: "Premature statements can create patient complaints when payer follow-up or assistance review is still open.",
    escalation: "Patient services or supervisor review for high balances, assistance flags, or disputed responsibility.",
    slaDays: 3,
    guardrail: "Do not send statements while payer follow-up, assistance review, or balance dispute is unresolved.",
  },
  credentialing: {
    evidence: ["Provider NPI", "TIN/group linkage", "Payer enrollment status", "Effective date", "Taxonomy", "Service location"],
    kpi: "Enrollment-related denial rate and provider effective-date readiness",
    handoff: "Claims may need to be held until payer enrollment and location linkage are confirmed.",
    escalation: "Credentialing lead when effective date, group linkage, taxonomy, or location status is disputed.",
    slaDays: 5,
    guardrail: "Do not release affected claims until provider enrollment, location, and effective date are confirmed.",
  },
};

const workflowSamples = {
  denial: samples,
  claim: {
    ...samples,
    reviewType: "claim",
    accountNumber: "PRE-22091",
    workStatus: "New",
    payer: "Commercial PPO",
    denialReason: "",
    rawDocument:
      "Prebill claim PRE-22091 DOS 04/29/2026 payer Commercial PPO billed $760 CPT 99214 25 $210 CPT 20610 $550 ICD M25.561. Same-day E/M and injection. Verify modifier and diagnosis pointer.",
    caseNotes:
      "Pre-submission scrub for an established patient knee pain visit with joint injection. Check modifier 25 support, diagnosis pointer order, units, and payer duplicate procedure edits before clearinghouse submission.",
  },
  appeal: {
    ...samples,
    reviewType: "appeal",
    accountNumber: "APL-33108",
    workStatus: "Ready to submit",
    denialReason: "CO-50: Medical necessity denial for diagnostic service.",
    caseNotes:
      "Appeal packet needed. Chart note documents symptoms, assessment, provider order, diagnostic reasoning, and attached result. Need payer-ready appeal points with diagnosis support and chart references.",
  },
  coding: {
    ...samples,
    reviewType: "coding",
    accountNumber: "COD-44017",
    payer: "Corporate Client Plan",
    denialReason: "Internal audit: coding validation before corporate batch submission.",
    procedureCodes: "99215, 93000",
    diagnosisCodes: "R07.89, I10",
    rawDocument:
      "Coding audit COD-44017 DOS 05/02/2026 CPT 99215 and 93000 ICD R07.89 I10. Time documented 35 minutes. ECG interpreted by provider. Validate E/M level, modifier, and medical necessity support.",
    caseNotes:
      "Corporate coding audit for multispecialty client. Validate E/M level against documentation, diagnosis specificity, ECG interpretation ownership, modifier use, and whether the record supports high-complexity billing.",
  },
  auth: {
    ...samples,
    reviewType: "auth",
    accountNumber: "AUTH-51020",
    payer: "Medicare Advantage",
    denialReason: "Authorization check required before scheduled imaging.",
    procedureCodes: "73721",
    diagnosisCodes: "M25.561",
    rawDocument:
      "Prior authorization AUTH-51020 MRI knee CPT 73721 scheduled 05/22/2026 payer Medicare Advantage. Need auth number, date range, site, rendering provider, and units verified.",
    caseNotes:
      "Pre-service authorization workflow for corporate orthopedic client. Confirm medical necessity notes, payer portal status, allowed site of service, authorization date span, and whether referral is also required.",
  },
  eligibility: {
    ...samples,
    reviewType: "eligibility",
    accountNumber: "ELG-88201",
    payer: "Blue Cross",
    denialReason: "Eligibility and benefits verification needed.",
    rawDocument:
      "Eligibility ELG-88201 subscriber active? COB possible. Member ID mismatch on prior claim. Verify coverage for DOS 05/01/2026, deductible, copay, referral, and primary payer.",
    caseNotes:
      "Front-end eligibility review for corporate intake. Prior claim indicated member ID mismatch and possible coordination of benefits. Verify active coverage, plan dates, subscriber relationship, and referral requirements.",
  },
  payment: {
    ...samples,
    reviewType: "payment",
    accountNumber: "PAY-33044",
    payer: "Aetna",
    denialReason: "ERA posting review: payment, adjustment, and patient responsibility balancing.",
    rawDocument:
      "ERA PAY-33044 charge $485 allowed $310 paid $248 CO-45 $175 PR-2 $62 trace 998172. Need post payment and validate adjustment totals.",
    caseNotes:
      "Payment posting workflow for corporate AR team. Balance charge, allowed, payer paid, contractual adjustment, patient coinsurance, trace number, and line-level remittance before closing.",
  },
  underpayment: {
    ...samples,
    reviewType: "underpayment",
    accountNumber: "VAR-90218",
    payer: "United Healthcare",
    denialReason: "Potential underpayment: expected allowed exceeds ERA allowed.",
    rawDocument:
      "Underpayment VAR-90218 CPT 99214 charge $225 expected allowed $165 ERA allowed $110 paid $88 CO-45 $115. Contract variance suspected.",
    caseNotes:
      "Corporate underpayment review. Compare ERA allowed amount to contracted fee schedule, payer carve-out rules, site of service, modifier impact, and whether appeal or contract inquiry is appropriate.",
  },
  patient: {
    ...samples,
    reviewType: "patient",
    accountNumber: "PAT-70012",
    payer: "Commercial PPO",
    denialReason: "Patient balance review after EOB.",
    rawDocument:
      "Patient billing PAT-70012 EOB paid $248 PR-2 coinsurance $62 statement pending. Check patient responsibility, financial assistance flag, and statement hold.",
    caseNotes:
      "Patient AR workflow for corporate billing office. Confirm EOB-defined responsibility, prior payments, charity or financial assistance status, statement cycle, and whether balance should be held for payer follow-up.",
  },
  credentialing: {
    ...samples,
    reviewType: "credentialing",
    accountNumber: "CRED-18009",
    payer: "Humana",
    denialReason: "Provider enrollment effective date and group linkage review.",
    rawDocument:
      "Credentialing CRED-18009 rendering provider NPI enrollment pending? DOS 04/20/2026 denial mentions provider not enrolled for location. Verify effective date, group TIN, taxonomy, location.",
    caseNotes:
      "Corporate credentialing workflow. Verify payer enrollment, group linkage, effective date, location, taxonomy, CAQH status, and whether claims should be held or appealed with enrollment proof.",
  },
};

function applyNavIcons() {
  document.querySelectorAll(".nav-item[data-view], .nav-item[data-mode]").forEach((item) => {
    const icon = item.querySelector("span");
    if (!icon) return;
    icon.textContent = navIcons[item.dataset.view || item.dataset.mode] || icon.textContent;
  });
}

function showToast(message, type = "info") {
  const item = document.createElement("div");
  item.className = `toast ${type}`;
  item.textContent = message;
  toastRegion.append(item);
  window.setTimeout(() => item.remove(), 4200);
}

function setGlobalBanner(message = "", type = "info", retryHandler = null) {
  globalBanner.hidden = !message;
  globalBanner.className = `global-banner ${type}`;
  globalBanner.textContent = "";
  if (!message) return;
  const text = document.createElement("span");
  text.textContent = message;
  globalBanner.append(text);
  if (retryHandler) {
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "secondary-button small-button";
    retry.textContent = "Retry";
    retry.addEventListener("click", retryHandler);
    globalBanner.append(retry);
  }
}

function confirmAction({ title = "Confirm action", message = "Continue?", confirmText = "Confirm", danger = false } = {}) {
  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  confirmAccept.textContent = confirmText;
  confirmAccept.classList.toggle("danger-confirm", danger);
  confirmModal.hidden = false;
  confirmAccept.focus();
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}

function closeConfirm(result) {
  confirmModal.hidden = true;
  confirmResolver?.(result);
  confirmResolver = null;
}

function setBusy(button, busy, label = "Working") {
  if (!button) return;
  if (busy) {
    button.dataset.originalText = button.textContent;
    button.disabled = true;
    button.textContent = label;
  } else {
    button.disabled = false;
    button.textContent = button.dataset.originalText || button.textContent;
    delete button.dataset.originalText;
  }
}

function setMode(mode) {
  if (!workflowProfiles[mode]) mode = "denial";
  reviewType.value = mode;
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.mode === mode));
  showView("cases");
}

function setTab(tabId) {
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabId));
  tabPages.forEach((page) => page.classList.toggle("active", page.id === tabId));
}

function showView(view) {
  if (!canAccessView(view)) {
    showView(currentUser?.mustChangePassword ? "settings" : "dashboard");
    return;
  }
  appNavItems.forEach((item) => item.classList.toggle("active", item.dataset.view === view));
  appViews.forEach((panel) => panel.classList.toggle("active", panel.dataset.viewPanel === view));
  if (view === "dashboard") renderDashboard();
  if (view === "caseSearch") renderCaseSearch();
  if (view === "users") syncUsersFromServer();
  if (view === "companies") syncCompaniesFromServer();
  if (view === "reports") renderReports();
  if (view === "settings") renderSettings();
  if (view === "payerRules") syncPayerRulesFromServer();
  if (view === "contact") syncContactsFromServer();
}

function canAccessView(view) {
  if (!currentUser) return false;
  if (currentUser.mustChangePassword) return view === "settings";
  if (view === "users") return ["Admin", "Manager"].includes(currentUser.role);
  if (view === "companies") return ["Admin", "Manager"].includes(currentUser.role);
  if (view === "reports") return ["Admin", "Manager", "Auditor"].includes(currentUser.role);
  if (view === "settings") return true;
  if (view === "payerRules") return ["Admin", "Manager", "Auditor"].includes(currentUser.role);
  if (view === "cases") return currentUser.role !== "Auditor";
  return true;
}

function applyPermissions() {
  appNavItems.forEach((item) => {
    const allowed = canAccessView(item.dataset.view);
    item.hidden = !allowed;
    item.classList.toggle("denied", !allowed);
  });

  const canEditUsers = ["Admin", "Manager"].includes(currentUser?.role);
  userForm.hidden = !canEditUsers;
  passwordGate.hidden = !currentUser?.mustChangePassword;
  usersTable.querySelectorAll("[data-delete-user]").forEach((button) => {
    button.hidden = currentUser?.role !== "Admin";
  });
}

function setCurrentUser(user) {
  currentUser = user;
  if (user) {
    localStorage.setItem(currentUserKey, JSON.stringify(user));
    loginScreen.hidden = true;
    document.body.classList.remove("locked");
    currentUserLabel.textContent = `${user.name} - ${user.role}`;
    applyPermissions();
    resetInactivityTimer();
    setGlobalBanner(
      user.mustChangePassword ? "Change your temporary password before continuing." : "",
      "warning",
    );
    if (!user.mustChangePassword) {
      syncUsersFromServer();
      syncCasesFromServer();
      syncContactsFromServer();
      syncAuditFromServer();
      syncCompaniesFromServer();
      syncPayerRulesFromServer();
    }
    showView(user.mustChangePassword ? "settings" : "dashboard");
    if (user.mustChangePassword && passwordMessage) {
      passwordMessage.textContent = "Change your temporary password before continuing.";
    }
  } else {
    localStorage.removeItem(currentUserKey);
    loginScreen.hidden = false;
    document.body.classList.add("locked");
    currentUserLabel.textContent = "Signed out";
    clearTimeout(inactivityTimer);
    setGlobalBanner("");
  }
}

async function authFetch(url, options = {}) {
  const headers = new Headers(options.headers || {});
  if (currentUser?.token) headers.set("Authorization", `Bearer ${currentUser.token}`);
  let response;
  try {
    response = await fetch(url, { ...options, headers });
  } catch (error) {
    const message = friendlyNetworkError(error);
    setGlobalBanner(message, "error", syncCasesFromServer);
    throw new Error(message);
  }
  if (response.status === 401 && currentUser) {
    showToast("Your session expired. Please sign in again.", "warning");
    setCurrentUser(null);
  }
  if (!response.ok && response.status >= 500) {
    setGlobalBanner("Server error. Your local changes may still be cached in this browser.", "error", syncCasesFromServer);
  } else if (response.ok && !currentUser?.mustChangePassword) {
    setGlobalBanner("");
  }
  return response;
}

function resetInactivityTimer() {
  if (!currentUser) return;
  clearTimeout(inactivityTimer);
  inactivityTimer = window.setTimeout(() => {
    showToast("Workspace locked after inactivity.", "warning");
    logout();
  }, inactivityMs);
}

async function downloadAuthenticatedFile(url, fileName = "document") {
  const response = await authFetch(url);
  if (!response.ok) throw new Error("Download failed");
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}

async function logout() {
  if (currentUser?.token) {
    await authFetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  }
  setCurrentUser(null);
}

async function handleLogin(event) {
  event.preventDefault();
  loginMessage.textContent = "";
  const credentials = Object.fromEntries(new FormData(loginForm).entries());

  try {
    if (window.location.protocol === "file:") {
      throw new Error("Open the app at http://localhost:3000 instead of opening index.html directly.");
    }
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Login failed");
    setCurrentUser({ ...payload.user, token: payload.token });
    showToast("Signed in.", "success");
    return;
  } catch (error) {
    loginMessage.textContent = friendlyNetworkError(error);
    showToast(loginMessage.textContent, "error");
  }
}

function friendlyNetworkError(error) {
  const message = String(error?.message || "");
  if (message.includes("localhost:3000") || window.location.protocol === "file:") {
    return "Open the app at http://localhost:3000 after starting the server with npm start.";
  }
  if (/NetworkError|Failed to fetch|Load failed|fetch resource/i.test(message) || error instanceof TypeError) {
    return "Cannot reach the MedBill server. Start it with npm start, then refresh http://localhost:3000.";
  }
  return message || "Request failed.";
}

function addServiceLine(line = {}) {
  const row = document.createElement("div");
  row.className = "line-item-row";
  row.innerHTML = `
    <input class="line-cpt" type="text" placeholder="99214" aria-label="Service line CPT" />
    <input class="line-modifier" type="text" placeholder="25" aria-label="Service line modifier" />
    <input class="line-units" type="number" min="1" step="1" placeholder="1" aria-label="Service line units" />
    <input class="line-charge" type="number" min="0" step="0.01" placeholder="150.00" aria-label="Service line charge" />
    <button class="remove-line" type="button" aria-label="Remove service line">X</button>
  `;

  row.querySelector(".line-cpt").value = line.cpt || "";
  row.querySelector(".line-modifier").value = line.modifier || "";
  row.querySelector(".line-units").value = line.units || "";
  row.querySelector(".line-charge").value = line.charge || "";
  row.querySelector(".remove-line").addEventListener("click", () => row.remove());
  lineItems.append(row);
}

function collectServiceLines() {
  return Array.from(lineItems.querySelectorAll(".line-item-row"))
    .map((row) => ({
      cpt: row.querySelector(".line-cpt").value.trim(),
      modifier: row.querySelector(".line-modifier").value.trim(),
      units: row.querySelector(".line-units").value.trim(),
      charge: row.querySelector(".line-charge").value.trim(),
    }))
    .filter((line) => line.cpt || line.modifier || line.units || line.charge);
}

function collectCase() {
  const data = new FormData(form);
  const caseData = Object.fromEntries(data.entries());
  if (currentCaseId) caseData.id = currentCaseId;
  caseData.serviceLines = collectServiceLines();
  caseData.disposition = collectDisposition();
  caseData.timeline = timelineEvents;
  const existing = currentCaseId ? loadHistory().find((item) => item.id === currentCaseId) : null;
  caseData.comments = existing?.comments || [];
  caseData.documents = existing?.documents || [];
  caseData.company = caseData.company || currentUser?.company || "Corporate";
  caseData.owner = caseData.owner || currentUser?.name || "";
  caseData.assignedTo = caseData.assignedTo || currentUser?.email || "";
  caseData.priority = caseData.priority || "Normal";
  return caseData;
}

function collectDisposition() {
  return {
    decision: caseDecision.value,
    method: submissionMethod.value,
    reason: decisionReason.value.trim(),
    followUpDate: followUpDate.value,
    notes: dispositionNotes.value.trim(),
  };
}

function daysUntil(dateValue) {
  if (!dateValue) return null;
  const today = new Date();
  const deadline = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(deadline.getTime())) return null;
  today.setHours(0, 0, 0, 0);
  return Math.ceil((deadline - today) / 86400000);
}

function analyzeCase(caseData) {
  const workflow = getWorkflowProfile(caseData.reviewType);
  const lineText = caseData.serviceLines
    .map((line) => `${line.cpt} ${line.modifier} ${line.units} ${line.charge}`)
    .join(" ");
  const haystack = `${Object.values(caseData).join(" ")} ${lineText}`;
  const findings = issueRules
    .filter((rule) => rule.match.test(haystack))
    .map(({ severity, title, detail, action }) => ({ severity, title, detail, action }));

  addStructuredFindings(caseData, findings);
  const payerRuleInsights = applyPayerRuleInsights(caseData, findings);

  if (!findings.length) {
    findings.push({
      severity: "info",
      title: `No obvious ${workflow.label.toLowerCase()} trigger found`,
      detail:
        "The current details do not match common billing or coding risk patterns in this prototype. A production version should check payer policy, NCCI edits, fee schedules, contracts, and historical outcomes.",
      action: "Validate eligibility, coding specificity, modifier use, and documentation before submission.",
    });
  }

  const risk = Math.min(
    98,
    20 +
      findings.filter((item) => item.severity === "warning").length * 14 +
      findings.filter((item) => item.severity === "critical").length * 24,
  );
  const framework = buildUnderstandingFramework(caseData, findings, risk);

  return {
    findings,
    risk,
    route: classifyRoute(caseData, findings, risk),
    framework,
    actions: dedupe([...findings.map((item) => item.action), ...payerRuleInsights.actions]),
    checklist: dedupe([...buildChecklist(caseData, findings), ...payerRuleInsights.checklist]),
    appeal: buildAppeal(caseData, findings),
    packet: buildSubmissionPacket(caseData, findings, risk),
    prompt: buildAiPrompt(caseData, findings, risk, framework),
  };
}

function applyPayerRuleInsights(caseData, findings) {
  const rule = findMatchingPayerRule(caseData.payer);
  const insights = { actions: [], checklist: [] };
  if (!rule) return insights;

  findings.push({
    severity: "info",
    title: `Payer rule matched: ${rule.payer}`,
    detail:
      `Appeal method: ${rule.appealMethod || "not set"}. ` +
      `Timely filing: ${rule.timelyFilingDays || "not set"} day(s). ` +
      `Required documents: ${rule.requiredDocuments || "not specified"}.`,
    action: `Use ${rule.appealMethod || "the configured payer method"} for ${rule.payer} and verify payer-specific attachments before submission.`,
  });

  if (rule.requiredDocuments) insights.checklist.push(`Attach payer-required documents for ${rule.payer}: ${rule.requiredDocuments}.`);
  if (rule.portalUrl) insights.checklist.push(`Use payer portal/reference URL for ${rule.payer}: ${rule.portalUrl}.`);
  if (rule.denialCodes) insights.actions.push(`Compare denial language against payer rule codes: ${rule.denialCodes}.`);
  if (rule.timelyFilingDays && caseData.serviceDate && !caseData.filingDeadline) {
    insights.actions.push(`Set a filing deadline using ${rule.payer}'s ${rule.timelyFilingDays}-day timely filing rule.`);
  }
  return insights;
}

function findMatchingPayerRule(payer) {
  const normalizedPayer = String(payer || "").toLowerCase();
  if (!normalizedPayer) return null;
  return loadPayerRules().find((rule) => {
    const normalizedRule = String(rule.payer || "").toLowerCase();
    return normalizedRule && (normalizedPayer.includes(normalizedRule) || normalizedRule.includes(normalizedPayer));
  });
}

function classifyRoute(caseData, findings, risk) {
  const workflow = getWorkflowProfile(caseData.reviewType);
  const text = `${caseData.denialReason} ${caseData.caseNotes}`.toLowerCase();
  let category = workflow.route || "General billing review";

  if (caseData.reviewType === "coding") {
    category = "Coding review";
  } else if (caseData.reviewType === "auth" || /authorization|referral|precert|prior auth|co-197/.test(text)) {
    category = "Authorization team";
  } else if (caseData.reviewType === "eligibility" || /eligibility|coverage|benefits|co-22|co-27/.test(text)) {
    category = "Eligibility review";
  } else if (caseData.reviewType === "payment") {
    category = "Payment posting team";
  } else if (caseData.reviewType === "underpayment") {
    category = "Contract variance review";
  } else if (caseData.reviewType === "patient") {
    category = "Patient billing team";
  } else if (caseData.reviewType === "credentialing") {
    category = "Credentialing team";
  } else if (/medical necessity|co-50|not covered|diagnosis/.test(text)) {
    category = "Coding review";
  } else if (/modifier|bundle|duplicate|ncci|co-97/.test(text)) {
    category = "Claim edit review";
  } else if (/documentation|record|attachment|co-16/.test(text)) {
    category = "Records follow-up";
  }

  const deadlineDays = daysUntil(caseData.filingDeadline);
  const priority = risk >= 75 || (deadlineDays !== null && deadlineDays <= 14) ? "High" : risk >= 50 ? "Medium" : "Normal";
  return `${priority} priority - ${workflow.category} - ${category}`;
}

function getWorkflowProfile(type) {
  return workflowProfiles[type] || workflowProfiles.denial;
}

function getWorkflowDeepDive(type) {
  return workflowDeepDive[type] || workflowDeepDive.denial;
}

function buildUnderstandingFramework(caseData, findings, risk) {
  const workflow = getWorkflowProfile(caseData.reviewType);
  const deepDive = getWorkflowDeepDive(caseData.reviewType);
  const text = `${caseData.denialReason} ${caseData.caseNotes} ${caseData.rawDocument}`.toLowerCase();
  const concepts = detectConcepts(caseData, findings, text);
  const missing = detectMissingData(caseData, findings);
  const stage = determineDecisionStage(caseData, findings, risk, missing);
  const confidence = calculateConfidence(caseData, findings, missing);
  const rootCause = inferRootCause(findings, text);
  const operational = buildOperationalAssessment(caseData, findings, risk, missing, deepDive);

  return {
    summary:
      `This case is understood as ${rootCause.toLowerCase()} with ${confidence.label.toLowerCase()} confidence. ` +
      `The current stage is ${stage.toLowerCase()}, and the tool should be used to organize evidence before a human billing decision.`,
    cards: [
      {
        label: "Workflow",
        title: workflow.label,
        detail: `Corporate RCM lane: ${workflow.category}. Primary handoff: ${workflow.route}.`,
      },
      {
        label: "Case type",
        title: rootCause,
        detail: "The framework maps denial language, service lines, codes, notes, and timing into a billing issue category.",
      },
      {
        label: "Decision stage",
        title: stage,
        detail: stageDetail(stage),
      },
      {
        label: "Confidence",
        title: `${confidence.label} (${confidence.score}%)`,
        detail: confidence.detail,
      },
      {
        label: "Evidence",
        title: evidenceLevel(caseData),
        detail: "Evidence strength depends on denial text, claim lines, diagnosis support, notes, payer details, and deadline data.",
      },
      {
        label: "Missing data",
        title: missing.length ? `${missing.length} item(s)` : "No major gaps",
        detail: missing.length ? missing.join("; ") : "The entered case has the core details needed for first-pass review.",
      },
      {
        label: "Recommended lens",
        title: recommendedLens(concepts),
        detail: "This lens tells a billing user which mental model to use while reviewing the case.",
      },
      {
        label: "Evidence to gather",
        title: `${deepDive.evidence.length} evidence item(s)`,
        detail: deepDive.evidence.join("; "),
      },
      {
        label: "Corporate KPI",
        title: deepDive.kpi,
        detail: "Use this to connect individual case work to corporate billing performance.",
      },
      {
        label: "Handoff risk",
        title: "Operational risk",
        detail: deepDive.handoff,
      },
      {
        label: "Escalation",
        title: workflow.route,
        detail: deepDive.escalation,
      },
      {
        label: "SLA",
        title: operational.sla,
        detail: operational.slaDetail,
      },
      {
        label: "Financial impact",
        title: operational.financialImpact,
        detail: operational.financialDetail,
      },
      {
        label: "Automation readiness",
        title: operational.automationReadiness,
        detail: operational.automationDetail,
      },
      {
        label: "Guardrail",
        title: "Compliance check",
        detail: deepDive.guardrail,
      },
    ],
    concepts,
  };
}

function buildOperationalAssessment(caseData, findings, risk, missing, deepDive) {
  const amount = Number(caseData.claimAmount) || 0;
  const deadlineDays = daysUntil(caseData.filingDeadline);
  const criticalCount = findings.filter((item) => item.severity === "critical").length;
  const warningCount = findings.filter((item) => item.severity === "warning").length;
  const slaDays = deepDive.slaDays || 3;
  const dueText =
    deadlineDays !== null && deadlineDays <= slaDays
      ? "Same-day action"
      : criticalCount
        ? `${Math.min(slaDays, 2)} business day target`
        : `${slaDays} business day target`;

  const financialImpact =
    amount >= 5000 ? "Enterprise exposure" : amount >= 1000 ? "High dollar" : amount >= 250 ? "Standard dollar" : "Low dollar";
  const automationReady = missing.length === 0 && criticalCount === 0 && risk < 60;

  return {
    sla: dueText,
    slaDetail:
      deadlineDays !== null
        ? `Filing deadline is ${deadlineDays} day(s) away; lane target is ${slaDays} business day(s).`
        : `No filing deadline entered; lane target is ${slaDays} business day(s).`,
    financialImpact,
    financialDetail: amount ? `${formatMoney(amount)} claim amount with ${criticalCount} critical and ${warningCount} warning finding(s).` : "No claim amount entered; financial exposure cannot be estimated.",
    automationReadiness: automationReady ? "Ready for assisted workflow" : "Needs human review",
    automationDetail: automationReady
      ? "Core evidence is present and no critical rule fired. Human review is still required before final action."
      : `Hold automation because ${missing.length} missing item(s), ${criticalCount} critical finding(s), or elevated risk are present.`,
  };
}

function detectConcepts(caseData, findings, text) {
  const concepts = [];
  const findingText = findings.map((item) => item.title).join(" ").toLowerCase();

  if (/modifier|same-day|e\/m/.test(`${text} ${findingText}`)) concepts.push("Modifier logic");
  if (/diagnosis|medical necessity|icd/.test(`${text} ${findingText}`)) concepts.push("Medical necessity");
  if (/documentation|record|attachment|note/.test(`${text} ${findingText}`)) concepts.push("Documentation support");
  if (/authorization|referral|precert/.test(`${text} ${findingText}`)) concepts.push("Authorization path");
  if (/eligibility|coverage|benefits/.test(`${text} ${findingText}`)) concepts.push("Coverage and eligibility");
  if (/payment posting|era|trace|allowed|coinsurance|deductible/.test(`${text} ${findingText}`)) concepts.push("Payment posting");
  if (/underpayment|variance|contract|expected allowed|fee schedule/.test(`${text} ${findingText}`)) concepts.push("Contract variance");
  if (/patient billing|statement|financial assistance|patient responsibility/.test(`${text} ${findingText}`)) concepts.push("Patient AR");
  if (/credentialing|enrollment|caqh|taxonomy|effective date/.test(`${text} ${findingText}`)) concepts.push("Credentialing");
  if (/coding audit|mdm|time documented|upcode|downcode/.test(`${text} ${findingText}`)) concepts.push("Coding audit");
  if (/charge capture|missing charge|late charge|superbill|encounter close/.test(`${text} ${findingText}`)) concepts.push("Charge capture");
  if (/refund|credit balance|overpayment|recoupment|takeback/.test(`${text} ${findingText}`)) concepts.push("Refund or recoupment");
  if (/cob|coordination|primary payer|secondary payer/.test(`${text} ${findingText}`)) concepts.push("COB sequencing");
  if (/aging|follow-up|no response|claim status|payer call/.test(`${text} ${findingText}`)) concepts.push("AR follow-up");
  if (/bundle|duplicate|ncci/.test(`${text} ${findingText}`)) concepts.push("Payer edit rules");
  if (daysUntil(caseData.filingDeadline) !== null) concepts.push("Timely filing");
  if (caseData.serviceLines.length) concepts.push("Line-level claim review");

  return concepts.length ? concepts : [getWorkflowProfile(caseData.reviewType).label];
}

function detectMissingData(caseData, findings) {
  const missing = [];

  if (!caseData.payer) missing.push("payer name");
  if (!caseData.denialReason) missing.push("denial reason or remit code");
  if (!caseData.procedureCodes && !caseData.serviceLines.length) missing.push("CPT or HCPCS codes");
  if (!caseData.diagnosisCodes) missing.push("ICD-10 diagnosis support");
  if (!caseData.caseNotes || caseData.caseNotes.length < 80) missing.push("clinical or billing notes");
  if (findings.some((item) => /authorization|referral/i.test(item.title)) && !/auth|referral/i.test(caseData.caseNotes)) {
    missing.push("authorization or referral reference");
  }
  if (findings.some((item) => /filing/i.test(item.title)) && !caseData.filingDeadline) {
    missing.push("timely filing deadline");
  }
  if (caseData.reviewType === "auth" && !/auth|authorization/i.test(caseData.caseNotes)) {
    missing.push("authorization number or portal status");
  }
  if (caseData.reviewType === "payment" && !/trace|check|eft|era/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`)) {
    missing.push("payment trace or ERA reference");
  }
  if (caseData.reviewType === "underpayment" && !/contract|expected allowed|fee schedule/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`)) {
    missing.push("contracted allowed amount or fee schedule reference");
  }
  if (caseData.reviewType === "credentialing" && !/npi|taxonomy|effective|group|tin/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`)) {
    missing.push("provider enrollment identifiers");
  }
  if (/cob|coordination/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`) && !/primary|secondary|tertiary/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`)) {
    missing.push("primary and secondary payer sequence");
  }
  if (/refund|credit balance|overpayment/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`) && !/approval|reason|source/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`)) {
    missing.push("refund source, approval, or overpayment reason");
  }
  if (/charge capture|missing charge|late charge/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`) && !/encounter|superbill|order|charge/i.test(`${caseData.rawDocument} ${caseData.caseNotes}`)) {
    missing.push("charge capture source documentation");
  }

  return dedupe(missing);
}

function determineDecisionStage(caseData, findings, risk, missing) {
  if (caseData.workStatus === "Submitted" || caseData.workStatus === "Denied closed" || caseData.workStatus === "Paid") {
    return "Post-decision tracking";
  }
  if (missing.length >= 3) return "Information gathering";
  if (risk >= 75) return "Urgent billing intervention";
  if (findings.some((item) => item.severity === "critical")) return "Correct or appeal";
  return "Standard review";
}

function calculateConfidence(caseData, findings, missing) {
  let score = 45;
  if (caseData.denialReason) score += 15;
  if (caseData.serviceLines.length) score += 12;
  if (caseData.diagnosisCodes) score += 8;
  if (caseData.caseNotes.length >= 80) score += 10;
  if (caseData.payer) score += 5;
  if (caseData.filingDeadline) score += 5;
  score -= missing.length * 8;
  score = Math.max(15, Math.min(95, score));

  return {
    score,
    label: score >= 75 ? "High" : score >= 55 ? "Moderate" : "Low",
    detail:
      score >= 75
        ? "The case has enough structured detail for a strong first-pass recommendation."
        : score >= 55
          ? "The case is usable, but the user should verify missing or ambiguous details."
          : "The case needs more evidence before relying on the recommendation.",
  };
}

function inferRootCause(findings, text) {
  const titles = findings.map((item) => item.title).join(" ").toLowerCase();
  const combined = `${titles} ${text}`;

  if (/credentialing|enrollment|caqh|taxonomy/.test(combined)) return "Provider enrollment or credentialing issue";
  if (/underpayment|variance|contract|expected allowed|fee schedule/.test(combined)) return "Contract variance or underpayment issue";
  if (/payment posting|era|trace|allowed|paid|patient responsibility/.test(combined)) return "Payment posting reconciliation issue";
  if (/patient billing|statement|financial assistance|balance bill/.test(combined)) return "Patient AR or statement review issue";
  if (/coding audit|mdm|time documented|upcode|downcode/.test(combined)) return "Coding audit or documentation support issue";
  if (/authorization|referral|precert/.test(combined)) return "Authorization or referral denial";
  if (/modifier|same-day/.test(combined)) return "Modifier or claim edit issue";
  if (/medical necessity|diagnosis|icd/.test(combined)) return "Medical necessity or coding support issue";
  if (/documentation|record|attachment|co-16/.test(combined)) return "Documentation or missing information issue";
  if (/eligibility|coverage|benefits/.test(combined)) return "Eligibility or coverage issue";
  if (/filing/.test(combined)) return "Timely filing issue";
  return "General claim review issue";
}

function stageDetail(stage) {
  const details = {
    "Information gathering": "Collect missing evidence before appeal, correction, or closure.",
    "Urgent billing intervention": "Prioritize the case because denial risk or filing timing is high.",
    "Correct or appeal": "Prepare a corrected claim or appeal packet based on the identified root cause.",
    "Standard review": "Complete normal billing checks before submission.",
    "Post-decision tracking": "Monitor payer response, payment, or closure documentation.",
  };
  return details[stage] || "Continue billing review.";
}

function evidenceLevel(caseData) {
  const count = [
    caseData.payer,
    caseData.denialReason,
    caseData.procedureCodes || caseData.serviceLines.length,
    caseData.diagnosisCodes,
    caseData.caseNotes && caseData.caseNotes.length >= 80,
    caseData.filingDeadline,
  ].filter(Boolean).length;

  if (count >= 5) return "Strong evidence";
  if (count >= 3) return "Partial evidence";
  return "Thin evidence";
}

function recommendedLens(concepts) {
  if (concepts.includes("Charge capture")) return "Encounter-to-charge reconciliation";
  if (concepts.includes("Refund or recoupment")) return "Credit balance and payer takeback review";
  if (concepts.includes("COB sequencing")) return "Primary and secondary payer sequencing";
  if (concepts.includes("AR follow-up")) return "Aging and payer status follow-up";
  if (concepts.includes("Coding audit")) return "Coder documentation and level review";
  if (concepts.includes("Payment posting")) return "ERA balancing and posting review";
  if (concepts.includes("Contract variance")) return "Expected reimbursement review";
  if (concepts.includes("Patient AR")) return "Patient responsibility validation";
  if (concepts.includes("Credentialing")) return "Enrollment and effective-date review";
  if (concepts.includes("Modifier logic")) return "Line edit and modifier review";
  if (concepts.includes("Medical necessity")) return "Coding and diagnosis support";
  if (concepts.includes("Authorization path")) return "Pre-service requirement review";
  if (concepts.includes("Coverage and eligibility")) return "Benefit verification";
  if (concepts.includes("Documentation support")) return "Records and attachment review";
  return "General denial triage";
}

function addStructuredFindings(caseData, findings) {
  const combined = `${caseData.rawDocument} ${caseData.caseNotes} ${caseData.denialReason}`.toLowerCase();
  if (caseData.reviewType === "coding" && !caseData.diagnosisCodes.trim()) {
    findings.push({
      severity: "critical",
      title: "Coding audit lacks ICD-10 support",
      detail: "Coding validation needs diagnosis specificity and documented linkage to each CPT or HCPCS line.",
      action: "Add supported ICD-10 codes and verify diagnosis pointers before coder sign-off.",
    });
  }

  if (caseData.reviewType === "auth" && !/auth|authorization|pending|approved|denied/.test(combined)) {
    findings.push({
      severity: "critical",
      title: "Authorization status missing",
      detail: "The workflow is marked as prior authorization, but no authorization status or reference is documented.",
      action: "Document portal status, authorization number, date range, units, CPT, site, and rendering provider.",
    });
  }

  if (caseData.reviewType === "eligibility" && !/active|inactive|eligible|coverage|subscriber|cob/.test(combined)) {
    findings.push({
      severity: "warning",
      title: "Eligibility response not documented",
      detail: "Eligibility workflows should capture active coverage status, subscriber details, COB, referral, and benefit information.",
      action: "Record eligibility response details before claim submission or patient billing.",
    });
  }

  if (caseData.reviewType === "payment" && !/trace|paid|allowed|adjustment|era|eft/.test(combined)) {
    findings.push({
      severity: "warning",
      title: "Payment posting values missing",
      detail: "Posting workflows need payment, allowed, adjustment, patient responsibility, and trace details.",
      action: "Add ERA or EOB payment values and reconcile line totals before closing.",
    });
  }

  if (caseData.reviewType === "underpayment" && !/expected allowed|contract|fee schedule|variance/.test(combined)) {
    findings.push({
      severity: "critical",
      title: "Expected reimbursement evidence missing",
      detail: "Underpayment review requires a contract, fee schedule, or expected allowed amount to prove variance.",
      action: "Attach expected reimbursement support before sending a payer dispute or contract inquiry.",
    });
  }

  if (caseData.reviewType === "credentialing" && !/npi|taxonomy|effective|enrollment|group|tin|caqh/.test(combined)) {
    findings.push({
      severity: "critical",
      title: "Credentialing identifiers missing",
      detail: "Credentialing reviews need provider, group, location, taxonomy, and effective-date identifiers.",
      action: "Add NPI, TIN/group linkage, payer enrollment status, service location, taxonomy, and effective date.",
    });
  }

  const amount = Number(caseData.claimAmount) || 0;
  if (amount >= 5000) {
    findings.push({
      severity: "critical",
      title: "High-dollar corporate exposure",
      detail:
        "The claim amount is high enough to justify prioritized review, documentation quality checks, and manager visibility.",
      action:
        "Route to the appropriate lead, confirm evidence completeness, and document financial exposure before final disposition.",
    });
  }

  const dueDays = daysUntil(caseData.dueDate);
  if (dueDays !== null && dueDays < 0 && !["Submitted", "Paid", "Denied closed"].includes(caseData.workStatus)) {
    findings.push({
      severity: "critical",
      title: "Workflow SLA is overdue",
      detail:
        "The case due date has passed while the case is still active.",
      action:
        "Escalate to the lane owner and document the next action, responsible user, and recovery date.",
    });
  }

  if (!caseData.assignedTo && ["High", "Urgent"].includes(caseData.priority)) {
    findings.push({
      severity: "warning",
      title: "High-priority case is unassigned",
      detail:
        "High-priority corporate work should have a named owner to avoid aging and handoff loss.",
      action:
        "Assign the case to a lane owner before leaving it in the active queue.",
    });
  }

  if (/charge capture|missing charge|late charge|superbill|encounter close/.test(combined)) {
    findings.push({
      severity: "warning",
      title: "Charge capture reconciliation needed",
      detail:
        "The case suggests a gap between clinical encounter documentation, orders, superbill, and charges released to billing.",
      action:
        "Reconcile encounter close, orders, procedure documentation, charge entry, and late-charge policy before billing or correction.",
    });
  }

  if (/refund|credit balance|overpayment|recoupment|takeback/.test(combined)) {
    findings.push({
      severity: "critical",
      title: "Credit balance or recoupment review needed",
      detail:
        "Refund and recoupment work requires proof of payer or patient overpayment, source of credit, and approval before action.",
      action:
        "Confirm payment source, adjustment reason, payer takeback notice, patient balance impact, and required approval workflow.",
    });
  }

  if (/cob|coordination|primary payer|secondary payer/.test(combined)) {
    findings.push({
      severity: "warning",
      title: "COB sequence needs validation",
      detail:
        "Coordination of benefits issues can shift responsibility across payer and patient balances if payer order is wrong.",
      action:
        "Verify primary, secondary, and tertiary payer order on the date of service and update claim sequencing before rebilling.",
    });
  }

  if (/aging|follow-up|no response|claim status|payer call/.test(combined)) {
    findings.push({
      severity: "warning",
      title: "AR follow-up action needed",
      detail:
        "The case indicates payer follow-up or aging work where the next action depends on claim status and call documentation.",
      action:
        "Check payer claim status, document call reference, next action, promised payment date, and follow-up owner.",
    });
  }

  if (caseData.procedureCodes.trim() && !caseData.diagnosisCodes.trim()) {
    findings.push({
      severity: "critical",
      title: "Procedure lacks diagnosis linkage",
      detail:
        "Procedure codes were entered without ICD-10 support. Most payers need clear diagnosis pointers for each billed line.",
      action: "Add documented diagnosis codes and verify the pointer sequence before submission.",
    });
  }

  if (caseData.serviceLines.length === 0 && caseData.procedureCodes.trim()) {
    findings.push({
      severity: "warning",
      title: "No service-line detail entered",
      detail:
        "Line-level charges, units, and modifiers help identify claim edits that are hidden in a summary-level review.",
      action: "Add each claim line with CPT or HCPCS, modifier, units, and charge before final submission.",
    });
  }

  const emLine = caseData.serviceLines.find((line) => /^99\d{3}$/.test(line.cpt));
  const procedureLine = caseData.serviceLines.find((line) => line.cpt && !/^99\d{3}$/.test(line.cpt));
  if (emLine && procedureLine && !emLine.modifier.includes("25")) {
    findings.push({
      severity: "warning",
      title: "Same-day E/M may need modifier review",
      detail:
        "The service lines include an E/M code and another procedure on the same claim. If the E/M was significant and separately identifiable, modifier 25 may be required.",
      action: "Confirm the separate E/M work is documented, then add or remove modifier 25 based on payer policy.",
    });
  }

  const deadlineDays = daysUntil(caseData.filingDeadline);
  if (deadlineDays !== null && deadlineDays < 0) {
    findings.push({
      severity: "critical",
      title: "Filing deadline has passed",
      detail:
        "The entered timely filing deadline is already past. Appeal strategy may need proof of original submission, payer delay, or corrected-claim exceptions.",
      action: "Collect clearinghouse acceptance, original claim number, and payer correspondence before resubmission.",
    });
  } else if (deadlineDays !== null && deadlineDays <= 14) {
    findings.push({
      severity: "critical",
      title: "Filing deadline is urgent",
      detail:
        "The entered timely filing deadline is within two weeks. Work this case before lower-risk edits.",
      action: "Prioritize corrected claim or appeal submission and document the submission confirmation number.",
    });
  }

  if (caseData.caseNotes.trim().length < 80) {
    findings.push({
      severity: "warning",
      title: "Limited note detail",
      detail:
        "The note is short for reliable billing review. AI output is more useful when assessment, plan, procedure ownership, and payer message text are included.",
      action: "Add the relevant chart excerpt, EOB text, and line-level claim details before final review.",
    });
  }
}

function buildChecklist(caseData, findings) {
  const urgent = findings.some((finding) => finding.title.toLowerCase().includes("deadline"));
  const modifier = findings.some((finding) => finding.title.toLowerCase().includes("modifier"));
  const workflow = getWorkflowProfile(caseData.reviewType);
  const deepDive = getWorkflowDeepDive(caseData.reviewType);
  const items = [...workflow.checklist, ...deepDive.evidence.map((item) => `Collect or verify: ${item}.`), ...checklistItems];

  if (urgent) items.unshift("Submit or appeal before the timely filing window closes.");
  if (modifier) items.unshift("Confirm modifier placement on the exact denied claim line.");
  if (caseData.claimAmount) items.push(`Validate expected reimbursement against the ${formatMoney(caseData.claimAmount)} billed amount.`);
  items.push(`Track impact against KPI: ${deepDive.kpi}.`);
  items.push(`Escalation rule: ${deepDive.escalation}`);

  return dedupe(items);
}

function buildAppeal(caseData, findings) {
  const workflow = getWorkflowProfile(caseData.reviewType);
  if (!["denial", "appeal"].includes(caseData.reviewType)) {
    return buildCorporateWorkflowNote(caseData, findings, workflow);
  }
  const payer = caseData.payer || "[Payer Name]";
  const denial = caseData.denialReason || "[Denial reason]";
  const procedures = caseData.procedureCodes || formatLineCodes(caseData.serviceLines) || "[CPT/HCPCS]";
  const diagnoses = caseData.diagnosisCodes || "[ICD-10]";
  const account = caseData.accountNumber || "[Account or claim number]";
  const serviceDate = caseData.serviceDate || "[Date of service]";
  const primaryIssue = findings[0]?.title || "Claim review";

  return `To ${payer} Appeals Department,

Please review the attached claim for reconsideration.

Account or claim number: ${account}
Date of service: ${serviceDate}
Denial reason: ${denial}
Procedure code(s): ${procedures}
Diagnosis code(s): ${diagnoses}

Our review indicates the primary issue is: ${primaryIssue}. The submitted service should be reconsidered based on the attached documentation, corrected claim information, and clinical support for the billed service.

Supporting points:
${findings.map((item) => `- ${item.title}: ${item.detail}`).join("\n")}

Requested action:
Please reprocess the claim and issue payment according to the patient's benefits and payer policy. If additional information is required, please provide the exact missing element and claim line affected.

Sincerely,
[Billing Team]`;
}

function buildCorporateWorkflowNote(caseData, findings, workflow) {
  const deepDive = getWorkflowDeepDive(caseData.reviewType);
  return `${workflow.label} Work Note

Corporate lane: ${workflow.category}
Recommended team: ${workflow.route}
Corporate KPI: ${deepDive.kpi}
Handoff risk: ${deepDive.handoff}
SLA target: ${deepDive.slaDays} business day(s)
Guardrail: ${deepDive.guardrail}
Account or claim number: ${caseData.accountNumber || "[Account or claim number]"}
Payer: ${caseData.payer || "[Payer]"}
Company/client: ${caseData.company || "Corporate"}
Date of service: ${caseData.serviceDate || "[Date of service]"}
Claim amount: ${caseData.claimAmount ? formatMoney(caseData.claimAmount) : "[Claim amount]"}

Evidence required:
${deepDive.evidence.map((item) => `- ${item}`).join("\n")}

Primary findings:
${findings.map((item) => `- ${item.title}: ${item.detail}`).join("\n")}

Next actions:
${dedupe([...findings.map((item) => item.action), ...workflow.checklist]).map((item) => `- ${item}`).join("\n")}

Corporate handoff note:
Use this as an internal RCM work note. A trained billing, coding, credentialing, or AR specialist must validate payer policy, contract terms, and documentation before final action.

Escalation:
${deepDive.escalation}`;
}

function buildSubmissionPacket(caseData, findings, risk) {
  const workflow = getWorkflowProfile(caseData.reviewType);
  const deepDive = getWorkflowDeepDive(caseData.reviewType);
  const disposition = caseData.disposition || collectDisposition();
  const decisionLabel = decisionText(disposition.decision);
  const account = caseData.accountNumber || "[Account or claim number]";
  const payer = caseData.payer || "[Payer]";
  const status = statusForDecision(disposition.decision);
  const rootCauses = findings.map((item) => item.title).join("; ");

  return `Case Disposition Packet

Workflow: ${workflow.label}
Corporate lane: ${workflow.category}
Recommended team: ${workflow.route}
Corporate KPI: ${deepDive.kpi}
Handoff risk: ${deepDive.handoff}
SLA target: ${deepDive.slaDays} business day(s)
Guardrail: ${deepDive.guardrail}
Account or claim number: ${account}
Payer: ${payer}
Date of service: ${caseData.serviceDate || "[Date of service]"}
Claim amount: ${caseData.claimAmount ? formatMoney(caseData.claimAmount) : "[Claim amount]"}
Decision: ${decisionLabel}
New status: ${status}
Method: ${disposition.method || "[Submission method]"}
Reason: ${disposition.reason || caseData.denialReason || "[Reason]"}
Follow-up date: ${disposition.followUpDate || "[Follow-up date]"}
Risk score: ${risk}
Route: ${classifyRoute(caseData, findings, risk)}

Summary:
${decisionSummary(disposition.decision, caseData, findings)}

Root cause review:
${rootCauses || "No root cause findings recorded."}

Required attachments:
${requiredAttachments(findings).map((item) => `- ${item}`).join("\n")}

Workflow evidence:
${deepDive.evidence.map((item) => `- ${item}`).join("\n")}

Disposition notes:
${disposition.notes || "[Document confirmation number, payer call reference, or closure approval.]"}

Audit statement:
Human billing staff reviewed the case, selected the final disposition, and remains responsible for payer-policy compliance.`;
}

function decisionText(decision) {
  const labels = {
    submit: "Submit corrected claim",
    appeal: "Submit appeal",
    hold: "Hold for missing information",
    deny: "Close as denied",
    paid: "Mark paid",
  };
  return labels[decision] || "Submit corrected claim";
}

function statusForDecision(decision) {
  const statuses = {
    submit: "Submitted",
    appeal: "Submitted",
    hold: "Need records",
    deny: "Denied closed",
    paid: "Paid",
  };
  return statuses[decision] || "Submitted";
}

function decisionSummary(decision, caseData, findings) {
  if (decision === "deny") {
    return "Close this case as denied only after confirming no supported correction, appeal right, timely filing exception, or missing documentation path remains.";
  }

  if (decision === "hold") {
    return "Do not submit yet. Gather the missing documentation, payer reference, authorization, or coding clarification before resubmission.";
  }

  if (decision === "paid") {
    return "Post payment, confirm allowed amount and patient responsibility, then reconcile against the billed amount.";
  }

  const primary = findings[0]?.title || "billing review";
  return `Proceed with ${decisionText(decision).toLowerCase()} for ${caseData.payer || "the payer"} based on ${primary}.`;
}

function requiredAttachments(findings) {
  const text = findings.map((item) => `${item.title} ${item.detail}`).join(" ").toLowerCase();
  const attachments = ["Claim image or corrected claim form", "Original EOB or ERA denial"];

  if (/documentation|record|attachment|clinical|note/.test(text)) attachments.push("Chart note or supporting medical record");
  if (/modifier|e\/m|same-day/.test(text)) attachments.push("Procedure note and separate E/M documentation");
  if (/authorization|referral|precert/.test(text)) attachments.push("Authorization, referral, or payer call reference");
  if (/filing/.test(text)) attachments.push("Clearinghouse acceptance and timely filing proof");
  if (/diagnosis|medical necessity/.test(text)) attachments.push("Diagnosis support and relevant payer medical-necessity policy");
  if (/payment posting|era|trace|allowed|paid/.test(text)) attachments.push("ERA or EOB with trace and line-level payment detail");
  if (/underpayment|contract|variance|fee schedule/.test(text)) attachments.push("Contract rate, fee schedule, or expected allowed support");
  if (/patient responsibility|patient billing|statement/.test(text)) attachments.push("EOB patient responsibility and statement history");
  if (/credentialing|enrollment|taxonomy|effective date/.test(text)) attachments.push("Provider enrollment proof, effective date, taxonomy, and group linkage");
  if (/cob|coordination/.test(text)) attachments.push("Eligibility response showing primary and secondary payer order");
  if (/refund|credit balance|recoupment|takeback/.test(text)) attachments.push("Credit balance source, approval, and payer takeback notice when applicable");
  if (/charge capture|missing charge|late charge/.test(text)) attachments.push("Encounter, order, procedure note, or superbill supporting charge capture");

  return dedupe(attachments);
}

function buildAiPrompt(caseData, findings, risk, framework = buildUnderstandingFramework(caseData, findings, risk)) {
  const workflow = getWorkflowProfile(caseData.reviewType);
  return `You are a medical billing denial and claim review assistant. Review the case below and return structured JSON with:
- understanding_framework
- denial_category
- risk_score
- likely_root_causes
- missing_information
- recommended_actions
- appeal_points
- human_review_warnings

Rules:
- Do not invent payer policy.
- Use only the supplied facts.
- Mark uncertain items clearly.
- Treat this as decision support for a trained billing specialist.

Case:
${JSON.stringify(
  {
    accountNumber: caseData.accountNumber,
    reviewType: caseData.reviewType,
    workflow,
    workStatus: caseData.workStatus,
    owner: caseData.owner,
    serviceDate: caseData.serviceDate,
    payer: caseData.payer,
    claimAmount: caseData.claimAmount,
    placeOfService: caseData.placeOfService,
    filingDeadline: caseData.filingDeadline,
    procedureCodes: caseData.procedureCodes,
    diagnosisCodes: caseData.diagnosisCodes,
    denialReason: caseData.denialReason,
    caseNotes: caseData.caseNotes,
    serviceLines: caseData.serviceLines,
    corporateDeepDive: getWorkflowDeepDive(caseData.reviewType),
    prototypeRiskScore: risk,
    prototypeFindings: findings,
    understandingFramework: framework,
  },
  null,
  2,
)}`;
}

function renderResults(result) {
  lastResult = result;
  findingsList.innerHTML = "";
  frameworkGrid.innerHTML = "";
  conceptMap.innerHTML = "";
  actionList.innerHTML = "";
  checklist.innerHTML = "";
  emptyState.hidden = true;

  resultTitle.textContent =
    result.risk >= 75 ? "High denial risk" : result.risk >= 50 ? "Needs billing review" : "Low obvious risk";
  caseRoute.textContent = result.route;

  riskScore.textContent = result.risk;
  riskMeter.className = "risk-meter";
  riskMeter.classList.toggle("high", result.risk >= 75);
  riskMeter.classList.toggle("medium", result.risk >= 50 && result.risk < 75);

  result.findings.forEach((finding) => findingsList.append(createFindingCard(finding)));
  renderFramework(result.framework);

  result.actions.forEach((action) => {
    const item = document.createElement("li");
    item.textContent = action;
    actionList.append(item);
  });

  result.checklist.forEach((text) => {
    const item = document.createElement("label");
    item.className = "check-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const span = document.createElement("span");
    span.textContent = text;
    item.append(checkbox, span);
    checklist.append(item);
  });

  appealDraft.value = result.appeal;
  submissionPacket.value = result.packet;
  aiPrompt.value = result.prompt;
  const existing = currentCaseId ? loadHistory().find((item) => item.id === currentCaseId) : null;
  renderComments(existing?.comments || []);
  renderDocuments(existing?.documents || []);
}

async function enrichWithServerAi(caseData, result) {
  try {
    const response = await authFetch("/api/ai-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ case: caseData, result }),
    });
    if (!response.ok) return;
    const review = await response.json();
    appendAiReviewToFramework(review);
  } catch {
    serverAvailable = false;
  }
}

function appendAiReviewToFramework(review) {
  if (!review) return;

  const card = document.createElement("article");
  card.className = "concept-card";

  const title = document.createElement("strong");
  title.textContent = review.aiEnabled ? "Model-backed review" : "Local AI fallback";

  const detail = document.createElement("p");
  detail.textContent = review.summary || "No AI review summary returned.";

  const pre = document.createElement("pre");
  pre.className = "ai-review-json";
  pre.textContent = JSON.stringify(review.structured || {}, null, 2);

  card.append(title, detail, pre);
  conceptMap.append(card);
}

function renderFramework(framework) {
  frameworkSummary.textContent = framework.summary;

  framework.cards.forEach((card) => {
    const item = document.createElement("article");
    item.className = "framework-card";

    const label = document.createElement("span");
    label.textContent = card.label;

    const title = document.createElement("strong");
    title.textContent = card.title;

    const detail = document.createElement("p");
    detail.textContent = card.detail;

    item.append(label, title, detail);
    frameworkGrid.append(item);
  });

  const conceptCard = document.createElement("article");
  conceptCard.className = "concept-card";

  const title = document.createElement("strong");
  title.textContent = "Concept map";

  const detail = document.createElement("p");
  detail.textContent = "These are the billing concepts the framework detected in the case.";

  const tags = document.createElement("div");
  tags.className = "concept-tags";
  framework.concepts.forEach((concept) => {
    const tag = document.createElement("span");
    tag.className = "concept-tag";
    tag.textContent = concept;
    tags.append(tag);
  });

  conceptCard.append(title, detail, tags);
  conceptMap.append(conceptCard);
}

function createFindingCard(finding) {
  const card = document.createElement("article");
  card.className = `finding ${finding.severity}`;

  const title = document.createElement("div");
  title.className = "finding-title";

  const text = document.createElement("span");
  text.textContent = finding.title;

  const badge = document.createElement("span");
  badge.className = `badge ${finding.severity}`;
  badge.textContent = finding.severity;

  const detail = document.createElement("p");
  detail.textContent = finding.detail;

  title.append(text, badge);
  card.append(title, detail);
  return card;
}

function applyCase(caseData) {
  currentCaseId = caseData.id || null;
  Object.entries(caseData).forEach(([key, value]) => {
    if (key === "serviceLines" || key === "disposition" || key === "timeline" || key === "comments" || key === "documents") return;
    const input = form.elements[key];
    if (input) input.value = value || "";
  });
  applyDisposition(caseData.disposition || {});
  timelineEvents = caseData.timeline || [];
  renderTimeline();
  lineItems.innerHTML = "";
  (caseData.serviceLines || []).forEach((line) => addServiceLine(line));
  if (!lineItems.children.length) addServiceLine();
  setMode(caseData.reviewType || "denial");
  renderComments(caseData.comments || []);
  renderDocuments(caseData.documents || []);
}

function applyDisposition(disposition) {
  caseDecision.value = disposition.decision || "submit";
  submissionMethod.value = disposition.method || "Clearinghouse";
  decisionReason.value = disposition.reason || "";
  followUpDate.value = disposition.followUpDate || "";
  dispositionNotes.value = disposition.notes || "";
}

function extractFromRawDocument() {
  const raw = form.elements.rawDocument.value.trim();
  if (!raw) return;

  const extracted = parseDocumentText(raw);
  Object.entries(extracted.fields).forEach(([key, value]) => {
    const input = form.elements[key];
    if (input && !input.value && value) input.value = value;
  });

  if (extracted.serviceLines.length) {
    lineItems.innerHTML = "";
    extracted.serviceLines.forEach((line) => addServiceLine(line));
  }

  if (!form.elements.caseNotes.value) {
    form.elements.caseNotes.value = raw;
  }
}

function parseDocumentText(raw) {
  const fields = {};
  const serviceLines = [];

  fields.accountNumber = firstMatch(raw, /\b(?:claim|account|acct|mrn)[\s#:]*([A-Z0-9-]{4,})/i);
  fields.payer = firstMatch(raw, /\b(?:payer|insurance|plan)[\s:]*([A-Za-z][A-Za-z0-9 &.-]{2,40})/i);
  fields.claimAmount = cleanMoney(firstMatch(raw, /\b(?:charge|amount|billed|claim amount)[\s:$]*([0-9,.]+)/i));
  fields.denialReason = firstMatch(raw, /\b((?:CO|PR|OA|PI)-?\d{1,3}[^.\n]*(?:\.|$))/i);

  const dos = firstMatch(raw, /\b(?:dos|date of service|service date)[\s:]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2})/i);
  if (dos) fields.serviceDate = normalizeDate(dos);

  const deadline = firstMatch(raw, /\b(?:deadline|timely filing|file by)[\s:]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2})/i);
  if (deadline) fields.filingDeadline = normalizeDate(deadline);

  const cpts = [...raw.matchAll(/\b(?:CPT|HCPCS)\s*([0-9]{5}|[A-Z][0-9]{4})(?:\s+(?:mod|modifier)?\s*([A-Z0-9]{2}))?(?:\s+\$?([0-9,.]+))?/gi)]
    .map((match) => ({
      cpt: match[1],
      modifier: match[2] || "",
      units: "1",
      charge: cleanMoney(match[3] || ""),
    }))
    .filter((line) => !/^20\d{3}$/.test(line.cpt));

  const icds = [...raw.matchAll(/\b([A-TV-Z][0-9][0-9A-Z](?:\.[0-9A-Z]{1,4})?)\b/g)]
    .map((match) => match[1])
    .filter((code) => !["CPT", "DOS", "MRN"].includes(code));

  if (cpts.length) {
    fields.procedureCodes = dedupe(cpts.map((line) => line.cpt)).join(", ");
    serviceLines.push(...cpts);
  }

  if (icds.length) {
    fields.diagnosisCodes = dedupe(icds).join(", ");
  }

  return { fields, serviceLines };
}

function firstMatch(text, pattern) {
  const match = text.match(pattern);
  return match ? match[1].trim() : "";
}

function cleanMoney(value) {
  return value ? value.replace(/,/g, "") : "";
}

function normalizeDate(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parts = value.split(/[/-]/).map((part) => Number(part));
  if (parts.length !== 3) return "";
  const [month, day, yearPart] = parts;
  const year = yearPart < 100 ? 2000 + yearPart : yearPart;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function exportCurrentCase() {
  const payload = {
    case: collectCase(),
    result: lastResult,
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${payload.case.accountNumber || "medbill-case"}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function applyCaseDecision() {
  const caseData = collectCase();
  const result = lastResult || analyzeCase(caseData);
  const disposition = collectDisposition();
  const nextStatus = statusForDecision(disposition.decision);

  form.elements.workStatus.value = nextStatus;
  addTimelineEvent({
    title: decisionText(disposition.decision),
    meta: `${nextStatus} via ${disposition.method}`,
    body: disposition.notes || disposition.reason || "Decision applied without additional notes.",
  });

  const refreshedCase = collectCase();
  const refreshedResult = {
    ...result,
    packet: buildSubmissionPacket(refreshedCase, result.findings, result.risk),
  };

  renderResults(refreshedResult);
  setTab("disposition");
  saveCurrentCase();
}

function addTimelineEvent(event) {
  timelineEvents.unshift({
    ...event,
    at: new Date().toISOString(),
  });
  renderTimeline();
}

function renderTimeline() {
  caseTimeline.innerHTML = "";

  if (!timelineEvents.length) {
    const empty = document.createElement("div");
    empty.className = "timeline-empty";
    empty.textContent = "No timeline activity yet.";
    caseTimeline.append(empty);
    return;
  }

  timelineEvents.forEach((event) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    const title = document.createElement("strong");
    title.textContent = event.title;

    const meta = document.createElement("span");
    meta.textContent = `${formatDateTime(event.at)} - ${event.meta}`;

    const body = document.createElement("p");
    body.textContent = event.body;

    item.append(title, meta, body);
    caseTimeline.append(item);
  });
}

async function copyText(textarea, button, label) {
  try {
    await navigator.clipboard.writeText(textarea.value);
  } catch {
    textarea.select();
    document.execCommand("copy");
  }
  button.textContent = "Copied";
  window.setTimeout(() => {
    button.textContent = label;
  }, 1200);
}

function saveCurrentCase() {
  const caseData = collectCase();
  const history = loadHistory();
  const savedCase = {
    ...caseData,
    risk: lastResult?.risk || null,
    route: lastResult?.route || null,
    id: caseData.id || (window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now())),
    savedAt: new Date().toISOString(),
  };
  currentCaseId = savedCase.id;
  localStorage.setItem(historyKey, JSON.stringify([savedCase, ...history.filter((item) => item.id !== savedCase.id)].slice(0, 100)));
  renderHistory();
  renderMetrics();
  saveCaseToServer(savedCase);
  showToast("Case saved.", "success");
}

async function saveCaseToServer(caseData) {
  try {
    const response = await authFetch("/api/cases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ case: caseData }),
    });
    serverAvailable = response.ok;
    if (response.ok) await syncCasesFromServer();
  } catch {
    serverAvailable = false;
    setGlobalBanner("Server unavailable. Case saved locally in this browser.", "warning", syncCasesFromServer);
  }
}

async function syncCasesFromServer() {
  try {
    renderCaseQueueLoading(true);
    const response = await authFetch("/api/cases");
    if (!response.ok) {
      renderCaseQueueLoading(false);
      return;
    }
    const payload = await response.json();
    serverAvailable = true;
    localStorage.setItem(historyKey, JSON.stringify((payload.cases || []).slice(0, 6)));
    renderHistory();
    renderMetrics();
  } catch {
    serverAvailable = false;
    renderCaseQueueLoading(false);
    setGlobalBanner("Server unavailable. Showing locally cached data.", "warning", syncCasesFromServer);
  }
}

function renderCaseQueueLoading(loading = true) {
  if (!caseQueue) return;
  if (loading) {
    caseQueue.innerHTML = `<tr><td colspan="5"><span class="skeleton-line"></span></td></tr>`;
  } else {
    renderCaseQueue();
  }
}

function renderDashboard() {
  const history = visibleCases(loadHistory()).filter((item) => !item.archivedAt);
  renderBarChart(statusChart, groupCount(history, (item) => item.workStatus || "New"), "No saved case statuses yet.");
  renderBarChart(payerChart, groupCount(history, (item) => item.payer || "No payer"), "No payer data yet.");
  renderCaseQueue(history);
  renderAssignedCases(history);
  renderAuditTrail();
  renderNotifications(history);

  const priorityCases = [...history]
    .filter((item) => Number(item.risk) >= 60 || /^High|^Medium/.test(item.route || ""))
    .sort((a, b) => Number(b.risk || 0) - Number(a.risk || 0))
    .slice(0, 6);

  priorityWatchlist.innerHTML = "";
  if (!priorityCases.length) {
    priorityWatchlist.append(emptyBlock("No priority cases yet. Analyze and save cases to populate this watchlist."));
  } else {
    priorityCases.forEach((caseData) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "watch-item";
      item.innerHTML = `
        <strong>${escapeHtml(caseData.accountNumber || caseData.payer || "Untitled case")}</strong>
        <span>${escapeHtml(caseData.route || "No route")} - ${escapeHtml(caseData.priority || "Normal")} - due ${escapeHtml(caseData.dueDate || "not set")}</span>
      `;
      item.addEventListener("click", () => {
        applyCase(caseData);
        showView("cases");
      });
      priorityWatchlist.append(item);
    });
  }

  dashboardUpdated.textContent = history.length ? `Updated ${formatDateTime(history[0].savedAt)}` : "Waiting for cases";
}

function renderAssignedCases(cases = visibleCases(loadHistory())) {
  const assigned = cases
    .filter((caseData) => {
      const assignedToMe = caseData.assignedTo && currentUser?.email && caseData.assignedTo === currentUser.email;
      const ownedByMe = caseData.owner && currentUser?.name && caseData.owner === currentUser.name;
      return assignedToMe || ownedByMe;
    })
    .slice(0, 6);

  assignedCases.innerHTML = "";
  assignedCount.textContent = `${assigned.length} case${assigned.length === 1 ? "" : "s"}`;
  if (!assigned.length) {
    assignedCases.append(emptyBlock("No cases are assigned to you yet."));
    return;
  }
  assigned.forEach((caseData) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "watch-item";
    item.innerHTML = `
      <strong>${escapeHtml(caseData.accountNumber || caseData.payer || "Untitled case")}</strong>
      <span>${escapeHtml(caseData.workStatus || "New")} - ${escapeHtml(caseData.priority || "Normal")} - due ${escapeHtml(caseData.dueDate || "not set")}</span>
    `;
    item.addEventListener("click", () => {
      applyCase(caseData);
      showView("cases");
    });
    assignedCases.append(item);
  });
}

function renderNotifications(cases = visibleCases(loadHistory())) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const alerts = [];
  cases.forEach((caseData) => {
    const due = caseData.dueDate ? new Date(`${caseData.dueDate}T00:00:00`) : null;
    const filing = caseData.filingDeadline ? new Date(`${caseData.filingDeadline}T00:00:00`) : null;
    const dueDays = due && !Number.isNaN(due.getTime()) ? Math.ceil((due - today) / 86400000) : null;
    const filingDays = filing && !Number.isNaN(filing.getTime()) ? Math.ceil((filing - today) / 86400000) : null;

    if (!caseData.assignedTo && ["High", "Urgent"].includes(caseData.priority)) {
      alerts.push({ title: "Unassigned high-priority case", detail: caseData.accountNumber || caseData.payer || "Untitled case" });
    }
    if (dueDays !== null && dueDays < 0) alerts.push({ title: "Case overdue", detail: `${caseData.accountNumber || "Case"} was due ${caseData.dueDate}` });
    if (dueDays !== null && dueDays >= 0 && dueDays <= 3) alerts.push({ title: "Due date approaching", detail: `${caseData.accountNumber || "Case"} is due in ${dueDays} day(s)` });
    if (filingDays !== null && filingDays >= 0 && filingDays <= 7) alerts.push({ title: "Filing deadline near", detail: `${caseData.accountNumber || "Case"} filing deadline is ${caseData.filingDeadline}` });
  });

  notificationsList.innerHTML = "";
  notificationCount.textContent = `${alerts.length} alert${alerts.length === 1 ? "" : "s"}`;
  if (!alerts.length) {
    notificationsList.append(emptyBlock("No due-date or filing alerts right now."));
    return;
  }
  alerts.slice(0, 10).forEach((alert) => {
    const item = document.createElement("article");
    item.className = "request-item";
    item.innerHTML = `<strong>${escapeHtml(alert.title)}</strong><p>${escapeHtml(alert.detail)}</p>`;
    notificationsList.append(item);
  });
}

function renderCaseQueue(cases = visibleCases(loadHistory())) {
  const search = queueSearch.value.trim().toLowerCase();
  const status = queueStatus.value;
  const priority = queuePriority.value;
  const filtered = cases.filter((caseData) => {
    const haystack = [
      caseData.accountNumber,
      caseData.payer,
      caseData.owner,
      caseData.company,
      caseData.assignedTo,
      caseData.route,
    ]
      .join(" ")
      .toLowerCase();
    return (!search || haystack.includes(search)) && (!status || caseData.workStatus === status) && (!priority || caseData.priority === priority);
  });

  caseQueue.innerHTML = "";
  queueCount.textContent = `${filtered.length} case${filtered.length === 1 ? "" : "s"}`;

  if (!filtered.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5">No cases match the current filters.</td>`;
    caseQueue.append(row);
    return;
  }

  filtered.forEach((caseData) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(caseData.accountNumber || "Untitled case")}</strong><br><span>${escapeHtml(caseData.payer || "No payer")} - ${escapeHtml(caseData.company || "Corporate")}</span></td>
      <td>${escapeHtml(caseData.workStatus || "New")}</td>
      <td>${escapeHtml(caseData.owner || caseData.assignedTo || "Unassigned")}</td>
      <td>${escapeHtml(caseData.priority || "Normal")}</td>
      <td>${escapeHtml(caseData.dueDate || "Not set")}</td>
    `;
    row.addEventListener("click", () => {
      applyCase(caseData);
      showView("cases");
    });
    caseQueue.append(row);
  });
}

function renderCaseSearch() {
  const cases = visibleCases(loadHistory()).filter((caseData) => !caseData.archivedAt);
  const search = caseSearchInput.value.trim().toLowerCase();
  const status = caseSearchStatus.value;
  const priority = caseSearchPriority.value;
  const filtered = cases.filter((caseData) => {
    const haystack = [
      caseData.accountNumber,
      caseData.payer,
      caseData.company,
      caseData.owner,
      caseData.assignedTo,
      caseData.route,
      caseData.denialReason,
    ]
      .join(" ")
      .toLowerCase();
    return (!search || haystack.includes(search)) && (!status || caseData.workStatus === status) && (!priority || caseData.priority === priority);
  });

  caseSearchTable.innerHTML = "";
  caseSearchCount.textContent = `${filtered.length} case${filtered.length === 1 ? "" : "s"}`;
  if (!filtered.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="6">No cases match the current filters.</td>`;
    caseSearchTable.append(row);
    return;
  }

  filtered.forEach((caseData) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(caseData.accountNumber || "Untitled case")}</strong><br><span>${escapeHtml(caseData.company || "Corporate")}</span></td>
      <td>${escapeHtml(caseData.payer || "No payer")}</td>
      <td>${escapeHtml(caseData.workStatus || "New")}</td>
      <td>${escapeHtml(caseData.priority || "Normal")}</td>
      <td>${escapeHtml(caseData.owner || caseData.assignedTo || "Unassigned")}</td>
      <td>
        <div class="row-actions">
          <button class="secondary-button small-button" type="button" data-open-case="${escapeHtml(caseData.id)}">Open</button>
          <button class="secondary-button small-button" type="button" data-start-review="${escapeHtml(caseData.id)}">Start</button>
          <button class="secondary-button small-button" type="button" data-quick-status="${escapeHtml(caseData.id)}">Ready</button>
          <button class="secondary-button small-button" type="button" data-submit-status="${escapeHtml(caseData.id)}">Submit</button>
          <button class="secondary-button small-button danger-button" type="button" data-archive-case="${escapeHtml(caseData.id)}">Archive</button>
        </div>
      </td>
    `;
    caseSearchTable.append(row);
  });
}

async function quickUpdateCase(id, patch) {
  const caseData = loadHistory().find((item) => item.id === id);
  if (!caseData) return;
  const updated = { ...caseData, ...patch };
  try {
    const response = await authFetch(`/api/cases/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ case: updated }),
    });
    if (!response.ok) throw new Error("Case update failed");
    const payload = await response.json();
    updateStoredCase(payload.case);
    renderCaseSearch();
    showToast("Case status updated.", "success");
  } catch {
    updateStoredCase(updated);
    renderCaseSearch();
    showToast("Case status updated locally.", "warning");
  }
}

async function archiveCase(id) {
  const ok = await confirmAction({
    title: "Archive case",
    message: "Archive this case? It will be hidden from active queues.",
    confirmText: "Archive",
    danger: true,
  });
  if (!ok) return;
  try {
    const response = await authFetch(`/api/cases/${id}/archive`, { method: "POST" });
    if (!response.ok) throw new Error("Archive failed");
    const payload = await response.json();
    updateStoredCase(payload.case);
    showToast("Case archived.", "success");
  } catch {
    const caseData = loadHistory().find((item) => item.id === id);
    if (caseData) updateStoredCase({ ...caseData, archivedAt: new Date().toISOString() });
    showToast("Case archived locally.", "warning");
  }
  renderCaseSearch();
}

async function syncAuditFromServer() {
  if (!currentUser || !["Admin", "Manager", "Auditor"].includes(currentUser.role)) {
    localStorage.setItem(auditKey, "[]");
    renderAuditTrail();
    return;
  }
  try {
    const response = await authFetch("/api/audit");
    if (!response.ok) throw new Error("Audit unavailable");
    const payload = await response.json();
    localStorage.setItem(auditKey, JSON.stringify(payload.events || []));
  } catch {
    if (!localStorage.getItem(auditKey)) localStorage.setItem(auditKey, "[]");
  }
  renderAuditTrail();
}

function loadAudit() {
  try {
    return JSON.parse(localStorage.getItem(auditKey)) || [];
  } catch {
    return [];
  }
}

function renderAuditTrail() {
  const events = loadAudit();
  auditTrail.innerHTML = "";
  auditCount.textContent = `${events.length} event${events.length === 1 ? "" : "s"}`;

  if (!events.length) {
    auditTrail.append(emptyBlock("No audit events visible for this user."));
    return;
  }

  events.slice(0, 8).forEach((event) => {
    const item = document.createElement("article");
    item.className = "request-item";
    item.innerHTML = `
      <strong>${escapeHtml(event.action)} ${escapeHtml(event.targetType)}</strong>
      <span>${escapeHtml(event.actorName || "Unknown")} - ${escapeHtml(event.actorRole || "")} - ${formatDateTime(event.at)}</span>
      <p>${escapeHtml(event.detail || "")}</p>
    `;
    auditTrail.append(item);
  });
}

function renderComments(comments = []) {
  commentsList.innerHTML = "";
  if (!comments.length) {
    commentsList.append(emptyBlock("No comments yet."));
    return;
  }
  comments.forEach((comment) => {
    const item = document.createElement("article");
    item.className = "request-item";
    item.innerHTML = `
      <strong>${escapeHtml(comment.authorName || "Unknown")}</strong>
      <span>${formatDateTime(comment.createdAt)}</span>
      <p>${escapeHtml(comment.text || "")}</p>
    `;
    commentsList.append(item);
  });
}

function renderDocuments(documents = []) {
  documentsList.innerHTML = "";
  if (!documents.length) {
    documentsList.append(emptyBlock("No documents attached yet."));
    return;
  }
  documents.forEach((documentItem) => {
    const item = document.createElement("article");
    item.className = "request-item";
    const link = documentItem.url
      ? `<button class="secondary-button small-button document-download" type="button" data-url="${escapeHtml(documentItem.url)}" data-name="${escapeHtml(documentItem.fileName)}">Download</button>`
      : "";
    item.innerHTML = `
      <strong>${escapeHtml(documentItem.type)} - ${escapeHtml(documentItem.fileName)}</strong>
      <span>${formatFileSize(documentItem.fileSize)} - ${escapeHtml(documentItem.uploadedBy || "Unknown")} - ${formatDateTime(documentItem.createdAt)}</span>
      <p>${escapeHtml(documentItem.notes || "No notes")}</p>
      ${link}
    `;
    item.querySelector(".document-download")?.addEventListener("click", async (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await downloadAuthenticatedFile(button.dataset.url, button.dataset.name);
        showToast("Document downloaded.", "success");
      } catch (error) {
        showToast(error.message || "Download failed.", "error");
      } finally {
        button.disabled = false;
      }
    });
    documentsList.append(item);
  });
}

async function saveComment(event) {
  event.preventDefault();
  const caseData = collectCase();
  if (!currentCaseId) saveCurrentCase();
  const text = commentText.value.trim();
  if (!text || !currentCaseId) return;
  try {
    const response = await authFetch(`/api/cases/${currentCaseId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: { text } }),
    });
    if (!response.ok) throw new Error("Comment save failed");
    const payload = await response.json();
    updateStoredCase(payload.case);
    commentText.value = "";
    renderComments(payload.case.comments || []);
    await syncAuditFromServer();
  } catch {
    const comment = {
      id: window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now()),
      text,
      authorName: currentUser?.name || "Local user",
      authorEmail: currentUser?.email || "",
      createdAt: new Date().toISOString(),
    };
    const saved = { ...caseData, id: currentCaseId, comments: [comment, ...(caseData.comments || [])] };
    updateStoredCase(saved);
    commentText.value = "";
    renderComments(saved.comments);
  }
}

async function saveDocument(event) {
  event.preventDefault();
  const caseData = collectCase();
  if (!currentCaseId) saveCurrentCase();
  const file = documentFile.files[0];
  if (!file || !currentCaseId) return;
  const validationError = validateDocumentFile(file);
  if (validationError) {
    documentMessage.textContent = validationError;
    showToast(validationError, "error");
    return;
  }
  const ok = await confirmAction({
    title: "Attach document",
    message: "This file may contain PHI. Attach it only if it belongs to the selected case.",
    confirmText: "Attach",
  });
  if (!ok) return;
  documentMessage.textContent = "Uploading document...";
  uploadProgress.hidden = false;
  uploadProgress.value = 20;
  const contentBase64 = await readFileAsBase64(file);
  uploadProgress.value = 55;
  const documentItem = {
    type: documentType.value,
    fileName: file.name,
    fileType: file.type,
    fileSize: file.size,
    notes: documentNotes.value.trim(),
    contentBase64,
  };
  try {
    const response = await authFetch(`/api/cases/${currentCaseId}/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ document: documentItem }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Document save failed");
    updateStoredCase(payload.case);
    documentForm.reset();
    renderDocuments(payload.case.documents || []);
    uploadProgress.value = 100;
    documentMessage.textContent = "Document attached.";
    showToast("Document attached.", "success");
    await syncAuditFromServer();
  } catch (error) {
    const savedDocument = {
      type: documentItem.type,
      fileName: documentItem.fileName,
      fileType: documentItem.fileType,
      fileSize: documentItem.fileSize,
      notes: documentItem.notes,
      id: window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now()),
      uploadedBy: currentUser?.name || "Local user",
      uploadedByEmail: currentUser?.email || "",
      createdAt: new Date().toISOString(),
    };
    const saved = { ...caseData, id: currentCaseId, documents: [savedDocument, ...(caseData.documents || [])] };
    updateStoredCase(saved);
    documentForm.reset();
    renderDocuments(saved.documents);
    documentMessage.textContent = error.message || "Saved locally while the server is unavailable.";
    showToast(documentMessage.textContent, "warning");
  } finally {
    window.setTimeout(() => {
      uploadProgress.hidden = true;
      uploadProgress.value = 0;
    }, 500);
  }
}

function validateDocumentFile(file) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (!allowedDocumentExtensions.includes(extension)) {
    return "File type not allowed. Use PDF, PNG, JPG, TXT, or CSV.";
  }
  if (file.type && !allowedDocumentTypes.has(file.type)) {
    return "File MIME type is not allowed.";
  }
  if (file.size > maxDocumentBytes) {
    return "File is too large. Maximum size is 8 MB.";
  }
  return "";
}

function updateStoredCase(caseData) {
  const history = loadHistory();
  localStorage.setItem(historyKey, JSON.stringify([caseData, ...history.filter((item) => item.id !== caseData.id)].slice(0, 100)));
  renderHistory();
  renderMetrics();
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(String(reader.result).split(",")[1] || ""));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });
}

function visibleCases(cases) {
  if (!currentUser || ["Admin", "Manager", "Auditor"].includes(currentUser.role)) return cases;
  return cases.filter((caseData) => {
    const assigned = caseData.assignedTo && caseData.assignedTo === currentUser.email;
    const owned = caseData.owner && caseData.owner === currentUser.name;
    const sameCompany = !caseData.company || !currentUser.company || caseData.company === currentUser.company;
    return assigned || owned || sameCompany;
  });
}

function renderBarChart(container, groups, emptyText) {
  container.innerHTML = "";
  const entries = Object.entries(groups).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const max = Math.max(...entries.map(([, count]) => count), 1);

  if (!entries.length) {
    container.append(emptyBlock(emptyText));
    return;
  }

  entries.forEach(([label, count]) => {
    const row = document.createElement("div");
    row.className = "chart-row";
    row.innerHTML = `
      <span class="chart-label">${escapeHtml(label)}</span>
      <span class="chart-track"><span class="chart-fill" style="width: ${(count / max) * 100}%"></span></span>
      <span class="chart-value">${count}</span>
    `;
    container.append(row);
  });
}

function groupCount(items, selector) {
  return items.reduce((groups, item) => {
    const key = selector(item);
    groups[key] = (groups[key] || 0) + 1;
    return groups;
  }, {});
}

async function syncUsersFromServer() {
  try {
    const response = await authFetch("/api/users");
    if (!response.ok) throw new Error("Users unavailable");
    const payload = await response.json();
    localStorage.setItem(usersKey, JSON.stringify(payload.users || []));
  } catch {
    if (!localStorage.getItem(usersKey)) {
      localStorage.setItem(
        usersKey,
        JSON.stringify([
          {
            id: "local-admin",
            name: "Admin User",
            email: "admin@medbill.local",
            role: "Admin",
            team: "Operations",
            company: "Corporate",
            status: "Active",
          },
        ]),
      );
    }
  }
  renderUsers();
  renderAssigneeOptions();
  applyPermissions();
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(usersKey)) || [];
  } catch {
    return [];
  }
}

function renderUsers() {
  const users = loadUsers();
  usersTable.innerHTML = "";
  userCount.textContent = `${users.length} user${users.length === 1 ? "" : "s"}`;

  if (!users.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5">No users yet.</td>`;
    usersTable.append(row);
    return;
  }

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(user.name)}</strong><br><span>${escapeHtml(user.email)}</span></td>
      <td>${escapeHtml(user.role)}</td>
      <td>${escapeHtml(user.team || "Unassigned")}<br><span>${escapeHtml(user.company || "Corporate")}</span></td>
      <td>${escapeHtml(user.status || "Active")}</td>
      <td>
        <div class="row-actions">
          <button class="secondary-button small-button" type="button" data-edit-user="${escapeHtml(user.id)}">Edit</button>
          <button class="secondary-button small-button danger-button" type="button" data-delete-user="${escapeHtml(user.id)}">Delete</button>
        </div>
      </td>
    `;
    usersTable.append(row);
  });
  applyPermissions();
}

function renderAssigneeOptions() {
  const select = form.elements.assignedTo;
  if (!select) return;
  const selected = select.value;
  const users = loadUsers().filter((user) => user.status !== "Suspended");
  select.innerHTML = `<option value="">Unassigned</option>`;
  users.forEach((user) => {
    const option = document.createElement("option");
    option.value = user.email;
    option.textContent = `${user.name} (${user.role})`;
    select.append(option);
  });
  select.value = users.some((user) => user.email === selected) ? selected : "";
}

async function saveUser(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(userForm).entries());
  const user = {
    id: editingUserId || undefined,
    name: data.name,
    email: data.email,
    role: data.role,
    team: data.team,
    company: data.company,
    status: data.status,
    password: data.password,
  };
  const resetPassword = data.resetPassword;

  try {
    const response = await authFetch(editingUserId ? `/api/users/${editingUserId}` : "/api/users", {
      method: editingUserId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user }),
    });
    if (!response.ok) throw new Error("User save failed");
    userMessage.textContent = "User saved.";
    const payload = await response.json();
    if (resetPassword && payload.user?.id) await resetUserPassword(payload.user.id, resetPassword);
    editingUserId = null;
    userForm.reset();
    await syncUsersFromServer();
  } catch {
    const users = loadUsers();
    const saved = {
      ...user,
      id: editingUserId || (window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now())),
      password: undefined,
    };
    localStorage.setItem(usersKey, JSON.stringify([saved, ...users.filter((item) => item.id !== saved.id)]));
    userMessage.textContent = "User saved in this browser.";
    editingUserId = null;
    userForm.reset();
    renderUsers();
  }
}

async function resetUserPassword(id, password) {
  const response = await authFetch(`/api/users/${id}/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || "Password reset failed");
  }
}

function editUser(id) {
  const user = loadUsers().find((item) => item.id === id);
  if (!user) return;
  editingUserId = id;
  userForm.elements.name.value = user.name || "";
  userForm.elements.email.value = user.email || "";
  userForm.elements.role.value = user.role || "Billing User";
  userForm.elements.team.value = user.team || "";
  userForm.elements.company.value = user.company || "Corporate";
  userForm.elements.status.value = user.status || "Active";
  userForm.elements.password.value = "";
  userMessage.textContent = "Editing user.";
}

async function deleteUser(id) {
  const ok = await confirmAction({
    title: "Delete user",
    message: "Delete this user account? This cannot be undone.",
    confirmText: "Delete",
    danger: true,
  });
  if (!ok) return;
  try {
    await authFetch(`/api/users/${id}`, { method: "DELETE" });
    showToast("User deleted.", "success");
  } catch {
    // Local fallback below keeps the UI responsive offline.
  }
  localStorage.setItem(usersKey, JSON.stringify(loadUsers().filter((item) => item.id !== id)));
  renderUsers();
}

async function syncContactsFromServer() {
  try {
    const response = await authFetch("/api/contact");
    if (!response.ok) throw new Error("Contact requests unavailable");
    const payload = await response.json();
    localStorage.setItem(contactsKey, JSON.stringify(payload.requests || []));
  } catch {
    if (!localStorage.getItem(contactsKey)) localStorage.setItem(contactsKey, "[]");
  }
  renderContacts();
}

async function syncCompaniesFromServer() {
  if (!currentUser) return;
  try {
    const response = await authFetch("/api/companies");
    if (!response.ok) throw new Error("Companies unavailable");
    const payload = await response.json();
    localStorage.setItem(companiesKey, JSON.stringify(payload.companies || []));
  } catch {
    if (!localStorage.getItem(companiesKey)) {
      localStorage.setItem(companiesKey, JSON.stringify([{ id: "local-corporate", name: "Corporate", team: "Operations", status: "Active" }]));
    }
  }
  renderCompanies();
}

async function syncPayerRulesFromServer() {
  if (!currentUser) return;
  try {
    const response = await authFetch("/api/payer-rules");
    if (!response.ok) throw new Error("Payer rules unavailable");
    const payload = await response.json();
    localStorage.setItem(payerRulesKey, JSON.stringify(payload.rules || []));
  } catch {
    if (!localStorage.getItem(payerRulesKey)) localStorage.setItem(payerRulesKey, "[]");
  }
  renderPayerRules();
}

function loadPayerRules() {
  try {
    return JSON.parse(localStorage.getItem(payerRulesKey)) || [];
  } catch {
    return [];
  }
}

function renderPayerRules() {
  const rules = loadPayerRules();
  payerRulesTable.innerHTML = "";
  payerRuleCount.textContent = `${rules.length} rule${rules.length === 1 ? "" : "s"}`;
  if (!rules.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5">No payer rules yet.</td>`;
    payerRulesTable.append(row);
    return;
  }
  rules.forEach((rule) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(rule.payer)}</strong><br><span>${escapeHtml(rule.portalUrl || "No portal URL")}</span></td>
      <td>${escapeHtml(rule.timelyFilingDays || "Not set")} day(s)</td>
      <td>${escapeHtml(rule.appealMethod || "Payer portal")}</td>
      <td>${escapeHtml(rule.denialCodes || "Any")}</td>
      <td>
        <div class="row-actions">
          <button class="secondary-button small-button" type="button" data-edit-rule="${escapeHtml(rule.id)}">Edit</button>
          <button class="secondary-button small-button danger-button" type="button" data-delete-rule="${escapeHtml(rule.id)}">Delete</button>
        </div>
      </td>
    `;
    payerRulesTable.append(row);
  });
}

async function savePayerRule(event) {
  event.preventDefault();
  const rule = { id: editingPayerRuleId || undefined, ...Object.fromEntries(new FormData(payerRuleForm).entries()) };
  try {
    const response = await authFetch(editingPayerRuleId ? `/api/payer-rules/${editingPayerRuleId}` : "/api/payer-rules", {
      method: editingPayerRuleId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rule }),
    });
    if (!response.ok) throw new Error("Payer rule save failed");
    payerRuleMessage.textContent = "Payer rule saved.";
    editingPayerRuleId = null;
    payerRuleForm.reset();
    await syncPayerRulesFromServer();
    await syncAuditFromServer();
  } catch {
    const rules = loadPayerRules();
    const saved = { ...rule, id: editingPayerRuleId || (window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now())) };
    localStorage.setItem(payerRulesKey, JSON.stringify([saved, ...rules.filter((item) => item.id !== saved.id)]));
    payerRuleMessage.textContent = "Payer rule saved in this browser.";
    editingPayerRuleId = null;
    payerRuleForm.reset();
    renderPayerRules();
  }
}

function editPayerRule(id) {
  const rule = loadPayerRules().find((item) => item.id === id);
  if (!rule) return;
  editingPayerRuleId = id;
  payerRuleForm.elements.payer.value = rule.payer || "";
  payerRuleForm.elements.timelyFilingDays.value = rule.timelyFilingDays || "";
  payerRuleForm.elements.appealMethod.value = rule.appealMethod || "Payer portal";
  payerRuleForm.elements.portalUrl.value = rule.portalUrl || "";
  payerRuleForm.elements.requiredDocuments.value = rule.requiredDocuments || "";
  payerRuleForm.elements.denialCodes.value = rule.denialCodes || "";
  payerRuleForm.elements.notes.value = rule.notes || "";
  payerRuleMessage.textContent = "Editing payer rule.";
}

async function deletePayerRule(id) {
  const ok = await confirmAction({
    title: "Delete payer rule",
    message: "Delete this payer rule?",
    confirmText: "Delete",
    danger: true,
  });
  if (!ok) return;
  try {
    await authFetch(`/api/payer-rules/${id}`, { method: "DELETE" });
    await syncAuditFromServer();
    showToast("Payer rule deleted.", "success");
  } catch {
    // Local fallback below.
  }
  localStorage.setItem(payerRulesKey, JSON.stringify(loadPayerRules().filter((item) => item.id !== id)));
  renderPayerRules();
}

function loadCompanies() {
  try {
    return JSON.parse(localStorage.getItem(companiesKey)) || [];
  } catch {
    return [];
  }
}

function renderCompanies() {
  const companies = loadCompanies();
  companiesTable.innerHTML = "";
  companyCount.textContent = `${companies.length} compan${companies.length === 1 ? "y" : "ies"}`;
  if (!companies.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5">No companies yet.</td>`;
    companiesTable.append(row);
    return;
  }
  companies.forEach((company) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(company.name)}</strong><br><span>${escapeHtml(company.email || "No email")}</span></td>
      <td>${escapeHtml(company.contact || "No contact")}<br><span>${escapeHtml(company.phone || "")}</span></td>
      <td>${escapeHtml(company.team || "Unassigned")}</td>
      <td>${escapeHtml(company.status || "Active")}</td>
      <td>
        <div class="row-actions">
          <button class="secondary-button small-button" type="button" data-edit-company="${escapeHtml(company.id)}">Edit</button>
          <button class="secondary-button small-button danger-button" type="button" data-delete-company="${escapeHtml(company.id)}">Delete</button>
        </div>
      </td>
    `;
    companiesTable.append(row);
  });
}

async function saveCompany(event) {
  event.preventDefault();
  const company = { id: editingCompanyId || undefined, ...Object.fromEntries(new FormData(companyForm).entries()) };
  try {
    const response = await authFetch(editingCompanyId ? `/api/companies/${editingCompanyId}` : "/api/companies", {
      method: editingCompanyId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company }),
    });
    if (!response.ok) throw new Error("Company save failed");
    companyMessage.textContent = "Company saved.";
    editingCompanyId = null;
    companyForm.reset();
    await syncCompaniesFromServer();
    await syncAuditFromServer();
  } catch {
    const companies = loadCompanies();
    const saved = { ...company, id: editingCompanyId || (window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now())) };
    localStorage.setItem(companiesKey, JSON.stringify([saved, ...companies.filter((item) => item.id !== saved.id)]));
    companyMessage.textContent = "Company saved in this browser.";
    editingCompanyId = null;
    companyForm.reset();
    renderCompanies();
  }
}

function editCompany(id) {
  const company = loadCompanies().find((item) => item.id === id);
  if (!company) return;
  editingCompanyId = id;
  companyForm.elements.name.value = company.name || "";
  companyForm.elements.contact.value = company.contact || "";
  companyForm.elements.email.value = company.email || "";
  companyForm.elements.phone.value = company.phone || "";
  companyForm.elements.status.value = company.status || "Active";
  companyForm.elements.team.value = company.team || "";
  companyMessage.textContent = "Editing company.";
}

async function deleteCompany(id) {
  const ok = await confirmAction({
    title: "Delete company",
    message: "Delete this company record?",
    confirmText: "Delete",
    danger: true,
  });
  if (!ok) return;
  try {
    await authFetch(`/api/companies/${id}`, { method: "DELETE" });
    await syncAuditFromServer();
    showToast("Company deleted.", "success");
  } catch {
    // Local fallback below.
  }
  localStorage.setItem(companiesKey, JSON.stringify(loadCompanies().filter((item) => item.id !== id)));
  renderCompanies();
}

function loadContacts() {
  try {
    return JSON.parse(localStorage.getItem(contactsKey)) || [];
  } catch {
    return [];
  }
}

function renderContacts() {
  const requests = loadContacts();
  contactRequests.innerHTML = "";
  contactCount.textContent = `${requests.length} open`;

  if (!requests.length) {
    contactRequests.append(emptyBlock("No support requests yet."));
    return;
  }

  requests.slice(0, 8).forEach((request) => {
    const item = document.createElement("article");
    item.className = "request-item";
    item.innerHTML = `
      <strong>${escapeHtml(request.issueType || "General question")}</strong>
      <span>${escapeHtml(request.name || "Unknown")} - ${escapeHtml(request.email || "No email")} - ${formatDateTime(request.createdAt)}</span>
      <p>${escapeHtml(request.message || "")}</p>
    `;
    contactRequests.append(item);
  });
}

async function saveContact(event) {
  event.preventDefault();
  const request = Object.fromEntries(new FormData(contactForm).entries());
  try {
    const response = await authFetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ request }),
    });
    if (!response.ok) throw new Error("Contact save failed");
    contactMessageStatus.textContent = "Request sent.";
    contactForm.reset();
    await syncContactsFromServer();
  } catch {
    const saved = {
      ...request,
      id: window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now()),
      status: "New",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(contactsKey, JSON.stringify([saved, ...loadContacts()]));
    contactMessageStatus.textContent = "Request saved in this browser.";
    contactForm.reset();
    renderContacts();
  }
}

function emptyBlock(text) {
  const block = document.createElement("div");
  block.className = "timeline-empty";
  block.textContent = text;
  return block;
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(historyKey)) || [];
  } catch {
    return [];
  }
}

function renderHistory() {
  const history = visibleCases(loadHistory());
  historyList.innerHTML = "";

  if (!history.length) {
    const empty = document.createElement("p");
    empty.textContent = "No saved reviews yet.";
    historyList.append(empty);
    return;
  }

  history.forEach((caseData) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-case";

    const title = document.createElement("strong");
    title.textContent = caseData.accountNumber || caseData.payer || "Untitled case";

    const meta = document.createElement("span");
    meta.textContent = `${caseData.payer || "No payer"} - ${caseData.priority || "Normal"} - ${
      caseData.assignedTo || "Unassigned"
    }`;

    button.append(title, meta);
    button.addEventListener("click", () => applyCase(caseData));
    historyList.append(button);
  });
}

function renderMetrics() {
  const history = visibleCases(loadHistory()).filter((item) => !item.archivedAt);
  const totalValue = history.reduce((sum, item) => sum + (Number(item.claimAmount) || 0), 0);
  const highRisk = history.filter((item) => Number(item.risk) >= 75 || /^High/.test(item.route || "")).length;
  const dueWeek = countDueWithin(history, 7);

  metricSaved.textContent = history.length;
  metricHighRisk.textContent = highRisk;
  metricValue.textContent = formatMoney(totalValue);
  metricNew.textContent = history.filter((item) => (item.workStatus || "New") === "New").length;
  metricReview.textContent = history.filter((item) => (item.workStatus || "") === "In review").length;
  metricAppealReady.textContent = history.filter((item) => (item.workStatus || "") === "Ready to submit").length;
  metricSubmitted.textContent = history.filter((item) => (item.workStatus || "") === "Submitted").length;
  metricDueWeek.textContent = dueWeek;
  renderDashboard();
}

function countDueWithin(cases, days) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return cases.filter((caseData) => {
    const due = caseData.dueDate ? new Date(`${caseData.dueDate}T00:00:00`) : null;
    if (!due || Number.isNaN(due.getTime())) return false;
    const delta = Math.ceil((due - today) / 86400000);
    return delta >= 0 && delta <= days;
  }).length;
}

function renderReports() {
  const cases = visibleCases(loadHistory()).filter((item) => !item.archivedAt);
  const riskValue = cases
    .filter((item) => ["High", "Urgent"].includes(item.priority) || Number(item.risk) >= 75)
    .reduce((sum, item) => sum + (Number(item.claimAmount) || 0), 0);

  renderBarChart(reportStatusChart, groupCount(cases, (item) => item.workStatus || "New"), "No status data yet.");
  renderBarChart(reportPayerChart, sumBy(cases, (item) => item.payer || "No payer", (item) => Number(item.claimAmount) || 0), "No payer value yet.");
  renderBarChart(reportUserChart, groupCount(cases, (item) => item.owner || item.assignedTo || "Unassigned"), "No workload data yet.");
  reportRiskValue.textContent = formatMoney(riskValue);
  reportCaseCount.textContent = `${cases.length} case${cases.length === 1 ? "" : "s"}`;
}

function sumBy(items, keySelector, valueSelector) {
  return items.reduce((groups, item) => {
    const key = keySelector(item);
    groups[key] = (groups[key] || 0) + valueSelector(item);
    return groups;
  }, {});
}

function exportReportsCsv() {
  const cases = visibleCases(loadHistory());
  const rows = [
    ["Account", "Payer", "Company", "Status", "Owner", "Assigned To", "Priority", "Due Date", "Claim Amount", "Risk"],
    ...cases.map((item) => [
      item.accountNumber || "",
      item.payer || "",
      item.company || "",
      item.workStatus || "",
      item.owner || "",
      item.assignedTo || "",
      item.priority || "",
      item.dueDate || "",
      item.claimAmount || "",
      item.risk || "",
    ]),
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "medbill-report.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function renderSettings() {
  settingsUserLabel.textContent = currentUser ? `${currentUser.name} - ${currentUser.email}` : "Current user";
}

async function changePassword(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(passwordForm).entries());
  if (data.newPassword !== data.confirmPassword) {
    passwordMessage.textContent = "New passwords do not match.";
    return;
  }
  try {
    const response = await authFetch("/api/auth/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword: data.currentPassword, newPassword: data.newPassword }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Password change failed");
    passwordForm.reset();
    passwordMessage.textContent = "Password changed.";
    if (currentUser?.mustChangePassword) {
      setCurrentUser({ ...currentUser, mustChangePassword: false });
    }
    setGlobalBanner("");
    showToast("Password changed.", "success");
  } catch (error) {
    passwordMessage.textContent = error.message || "Password change failed.";
    showToast(passwordMessage.textContent, "error");
  }
}

async function exportAllDataJson() {
  const ok = await confirmAction({
    title: "Export data",
    message: "This export may include PHI, users, audit events, and case notes. Continue?",
    confirmText: "Export",
    danger: true,
  });
  if (!ok) return;
  try {
    const response = await authFetch("/api/admin/export");
    if (!response.ok) throw new Error("Export failed");
    const payload = await response.json();
    downloadJson(payload, "medbill-data-export.json");
    maintenanceMessage.textContent = "Data export downloaded.";
    showToast("Data export downloaded.", "success");
  } catch (error) {
    maintenanceMessage.textContent = error.message || "Data export failed.";
    showToast(maintenanceMessage.textContent, "error");
  }
}

async function createDataBackup() {
  const ok = await confirmAction({
    title: "Create backup",
    message: "Create a server-side backup of sensitive workspace data?",
    confirmText: "Create backup",
  });
  if (!ok) return;
  try {
    const response = await authFetch("/api/admin/backup", { method: "POST" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Backup failed");
    maintenanceMessage.textContent = `Backup created: ${payload.path}`;
    showToast("Backup created.", "success");
    await syncAuditFromServer();
  } catch (error) {
    maintenanceMessage.textContent = error.message || "Backup failed.";
    showToast(maintenanceMessage.textContent, "error");
  }
}

async function cleanOrphanUploads() {
  const ok = await confirmAction({
    title: "Clean uploads",
    message: "Remove uploaded files that are not referenced by any case?",
    confirmText: "Clean uploads",
    danger: true,
  });
  if (!ok) return;
  try {
    const response = await authFetch("/api/admin/cleanup-uploads", { method: "POST" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Cleanup failed");
    maintenanceMessage.textContent = `Removed ${payload.removed.length} orphan upload(s).`;
    showToast(maintenanceMessage.textContent, "success");
    await syncAuditFromServer();
  } catch (error) {
    maintenanceMessage.textContent = error.message || "Cleanup failed.";
    showToast(maintenanceMessage.textContent, "error");
  }
}

function downloadJson(payload, fileName) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(link.href);
}

function resetResults() {
  setMode("denial");
  resultTitle.textContent = "Ready for review";
  caseRoute.textContent = "No route assigned";
  riskScore.textContent = "--";
  riskMeter.className = "risk-meter";
  findingsList.innerHTML = "";
  frameworkGrid.innerHTML = "";
  conceptMap.innerHTML = "";
  actionList.innerHTML = "";
  checklist.innerHTML = "";
  timelineEvents = [];
  renderTimeline();
  applyDisposition({});
  emptyState.hidden = false;
  frameworkSummary.textContent = "Analyze a case to build the billing understanding framework.";
  appealDraft.value = "Run an analysis to create a payer-ready appeal draft.";
  submissionPacket.value = "Analyze a case, then apply a decision to create a submission packet.";
  aiPrompt.value = "Run an analysis to generate a structured prompt for an AI billing reviewer.";
  lastResult = null;
}

function formatLineCodes(lines) {
  return lines.map((line) => line.cpt).filter(Boolean).join(", ");
}

function formatMoney(value) {
  const amount = Number(value);
  if (Number.isNaN(amount)) return `$${value}`;
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function formatDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown time";
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatFileSize(value) {
  const size = Number(value) || 0;
  if (size >= 1048576) return `${(size / 1048576).toFixed(1)} MB`;
  if (size >= 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${size} B`;
}

function dedupe(items) {
  return [...new Set(items.filter(Boolean))];
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initializeAuth() {
  try {
    const savedUser = JSON.parse(localStorage.getItem(currentUserKey));
    if (savedUser?.email) {
      setCurrentUser(savedUser);
      return;
    }
  } catch {
    localStorage.removeItem(currentUserKey);
  }
  setCurrentUser(null);
}

appNavItems.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.view));
});

loginForm.addEventListener("submit", handleLogin);

logoutButton.addEventListener("click", logout);

settingsLogout.addEventListener("click", logout);

jumpViewButtons.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.jumpView));
});

navItems.forEach((item) => {
  item.addEventListener("click", () => setMode(item.dataset.mode));
});

reviewType.addEventListener("change", () => setMode(reviewType.value));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setTab(tab.dataset.tab));
});

addLineItem.addEventListener("click", () => addServiceLine());

loadSample.addEventListener("click", () => applyCase(workflowSamples[reviewType.value] || samples));

saveCase.addEventListener("click", saveCurrentCase);

extractText.addEventListener("click", extractFromRawDocument);

exportCase.addEventListener("click", exportCurrentCase);

printCase.addEventListener("click", () => window.print());

applyDecision.addEventListener("click", applyCaseDecision);

submitCase.addEventListener("click", () => {
  const errors = validateCaseForSubmission();
  if (errors.length) {
    showToast(errors[0], "error");
    setTab("disposition");
    return;
  }
  caseDecision.value = caseDecision.value === "appeal" ? "appeal" : "submit";
  if (!dispositionNotes.value) {
    dispositionNotes.value = "Case submitted for payer reprocessing. Confirmation number pending.";
  }
  applyCaseDecision();
});

denyCase.addEventListener("click", () => {
  caseDecision.value = "deny";
  submissionMethod.value = "Internal closure";
  if (!dispositionNotes.value) {
    dispositionNotes.value = "Case closed as denied after billing review. No supported correction or appeal path documented.";
  }
  applyCaseDecision();
});

function validateCaseForSubmission() {
  const caseData = collectCase();
  const errors = [];
  if (!caseData.accountNumber) errors.push("Account number is required before submission.");
  if (!caseData.payer) errors.push("Payer is required before submission.");
  if (!caseData.serviceDate) errors.push("Date of service is required before submission.");
  if (!caseData.denialReason && reviewType.value === "denial") errors.push("Denial reason is required before submission.");
  if (!caseData.filingDeadline) errors.push("Filing deadline is required before submission.");
  return errors;
}

clearHistory.addEventListener("click", async () => {
  const ok = await confirmAction({
    title: "Clear local history",
    message: "Clear locally cached case history from this browser?",
    confirmText: "Clear",
    danger: true,
  });
  if (!ok) return;
  localStorage.removeItem(historyKey);
  renderHistory();
  renderMetrics();
  showToast("Local history cleared.", "success");
});

userForm.addEventListener("submit", saveUser);

passwordForm.addEventListener("submit", changePassword);

userForm.addEventListener("reset", () => {
  editingUserId = null;
  userMessage.textContent = "";
});

usersTable.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-user]");
  const deleteButton = event.target.closest("[data-delete-user]");
  if (editButton) editUser(editButton.dataset.editUser);
  if (deleteButton) deleteUser(deleteButton.dataset.deleteUser);
});

contactForm.addEventListener("submit", saveContact);

contactForm.addEventListener("reset", () => {
  contactMessageStatus.textContent = "";
});

commentForm.addEventListener("submit", saveComment);

documentForm.addEventListener("submit", saveDocument);

companyForm.addEventListener("submit", saveCompany);

companyForm.addEventListener("reset", () => {
  editingCompanyId = null;
  companyMessage.textContent = "";
});

companiesTable.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-company]");
  const deleteButton = event.target.closest("[data-delete-company]");
  if (editButton) editCompany(editButton.dataset.editCompany);
  if (deleteButton) deleteCompany(deleteButton.dataset.deleteCompany);
});

caseSearchInput.addEventListener("input", renderCaseSearch);

caseSearchStatus.addEventListener("change", renderCaseSearch);

caseSearchPriority.addEventListener("change", renderCaseSearch);

caseSearchTable.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-case]");
  const startReviewButton = event.target.closest("[data-start-review]");
  const quickStatusButton = event.target.closest("[data-quick-status]");
  const submitStatusButton = event.target.closest("[data-submit-status]");
  const archiveButton = event.target.closest("[data-archive-case]");
  if (openButton) {
    const caseData = loadHistory().find((item) => item.id === openButton.dataset.openCase);
    if (caseData) {
      applyCase(caseData);
      showView("cases");
    }
  }
  if (startReviewButton) quickUpdateCase(startReviewButton.dataset.startReview, { workStatus: "In review" });
  if (quickStatusButton) quickUpdateCase(quickStatusButton.dataset.quickStatus, { workStatus: "Ready to submit" });
  if (submitStatusButton) quickUpdateCase(submitStatusButton.dataset.submitStatus, { workStatus: "Submitted" });
  if (archiveButton) archiveCase(archiveButton.dataset.archiveCase);
});

payerRuleForm.addEventListener("submit", savePayerRule);

payerRuleForm.addEventListener("reset", () => {
  editingPayerRuleId = null;
  payerRuleMessage.textContent = "";
});

payerRulesTable.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-rule]");
  const deleteButton = event.target.closest("[data-delete-rule]");
  if (editButton) editPayerRule(editButton.dataset.editRule);
  if (deleteButton) deletePayerRule(deleteButton.dataset.deleteRule);
});

queueSearch.addEventListener("input", () => renderCaseQueue());

queueStatus.addEventListener("change", () => renderCaseQueue());

queuePriority.addEventListener("change", () => renderCaseQueue());

exportReport.addEventListener("click", exportReportsCsv);

exportAllData.addEventListener("click", exportAllDataJson);

backupData.addEventListener("click", createDataBackup);

cleanupUploads.addEventListener("click", cleanOrphanUploads);

copyAppeal.addEventListener("click", () => copyText(appealDraft, copyAppeal, "Copy appeal"));

copyPrompt.addEventListener("click", () => copyText(aiPrompt, copyPrompt, "Copy prompt"));

copyPacket.addEventListener("click", () => copyText(submissionPacket, copyPacket, "Copy packet"));

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    lineItems.innerHTML = "";
    addServiceLine();
    resetResults();
  }, 0);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const caseData = collectCase();
  const result = analyzeCase(caseData);
  renderResults(result);
  saveCurrentCase();
  enrichWithServerAi(caseData, result);
});

confirmCancel.addEventListener("click", () => closeConfirm(false));
confirmAccept.addEventListener("click", () => closeConfirm(true));
confirmModal.addEventListener("click", (event) => {
  if (event.target === confirmModal) closeConfirm(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !confirmModal.hidden) closeConfirm(false);
});
["click", "keydown", "mousemove", "touchstart"].forEach((eventName) => {
  document.addEventListener(eventName, resetInactivityTimer, { passive: true });
});

documentFile.addEventListener("change", () => {
  const file = documentFile.files[0];
  documentMessage.textContent = file ? validateDocumentFile(file) : "";
});

applyNavIcons();
addServiceLine();
renderTimeline();
initializeAuth();
