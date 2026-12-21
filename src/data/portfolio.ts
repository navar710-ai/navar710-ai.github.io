export const PROFILE = {
  name: 'Joel Navar',
  title: 'Credit Risk & Regulatory Compliance Analyst',
  location: 'San Diego, CA · On-site, hybrid or remote',
  email: 'navar710@icloud.com',
  calendly: 'https://calendly.com/joelnavar/15min',
  linkedin: 'https://www.linkedin.com/in/joel-navar-9aa064125',
  github: 'https://github.com/navar710-ai',
  resumePdf: 'assets/Joel-Navar-Resume.pdf',
  disputeGridUrl: 'https://navar710-ai.github.io/dispute-rules-grid/',
  credentials: [
    { label: 'MBA', value: 'William Jewell College · Dec 2026' },
    { label: 'BBA', value: 'San Diego State University · 2024' },
    { label: 'License', value: 'CA DRE #02122544' },
    { label: 'Languages', value: 'English & Spanish (Native)' },
  ],
  metrics: [
    { value: '5', label: 'Primary-source briefs & live tools', hint: 'SEC EDGAR, Reg E/Z, Nacha, FCRA' },
    { value: '5 / 5', label: 'Favorable pro se outcomes', hint: 'Across 4 distinct forums' },
    { value: '15–20/wk', label: 'Auto credit packages structured', hint: 'Prime & subprime lender desks' },
    { value: 'EN / ES', label: 'Bilingual execution', hint: 'Contracts, disclosures & disputes' },
  ],
} as const;

export type WorkCategory = 'all' | 'credit' | 'payments' | 'securitization' | 'compliance';

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: string;
  roleFits: Array<'credit' | 'payments' | 'compliance'>;
  href: string;
  external?: boolean;
  interactive: boolean;
  interactiveBadge: string;
  proves: string;
  summary: string;
  meta: string[];
  previewStats: Array<{ label: string; value: string; tone?: 'neutral' | 'brass' | 'emerald' | 'amber' }>;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'holley',
    num: '01',
    title: "Holley's $501M Term Loan: Credit Memo & Agent Rubric",
    shortTitle: 'Holley Credit Memo & Agent Rubric',
    category: 'credit',
    categoryLabel: 'Private Credit & Underwriting',
    roleFits: ['credit', 'compliance'],
    href: 'credit-memo-holley.html',
    interactive: true,
    interactiveBadge: 'Stress Workbench + Agent Simulator',
    proves: 'Can rebuild EBITDA from 10-Q/8-K footnotes, spot springing-covenant traps, and encode underwriting judgment into testable agent rules.',
    summary:
      'A full lending recommendation on a B2-rated public borrower ($501.1M 1L term loan due Nov 2028): normalizes 3.50x headline leverage to 4.10x, strips $27.2M of non-recurring items from FCF, models a 32% downside case, and translates the decision into 9 rules and 5 sensitivity tests for an underwriting agent.',
    meta: ['10-Q & 8-K Credit Agreement', 'EBITDA & FCF Bridges', '9 Agent Rules', 'Live Simulator'],
    previewStats: [
      { label: 'Headline → Underwriting', value: '3.50x → 4.10x', tone: 'brass' },
      { label: 'Normalized FCF', value: '$47.2M → $20.0M', tone: 'amber' },
      { label: 'Decision', value: '$475M w/ Quarterly Test', tone: 'emerald' },
    ],
    highlights: [
      'Recasts $130.4M Credit Agreement EBITDA down to $111.2M after stripping recurring restructuring & notable items.',
      'Flags Dec 2026 Amendment No. 5: 5.00x leverage test only triggers above 35% revolver draw ($43.75M) and revolver maturity springs back to Aug 2028.',
      'Encodes 9 audit-ready rules with exact filing evidence, red flags, and 4 human-escalation gates.',
    ],
  },
  {
    id: 'dispute-grid',
    num: '02',
    title: 'Dispute Rules Grid: P2P, Debit, Credit Card (Reg Z) & ACH',
    shortTitle: 'Dispute Rules Grid',
    category: 'payments',
    categoryLabel: 'Payments & Dispute Ops',
    roleFits: ['payments', 'compliance'],
    href: 'https://navar710-ai.github.io/dispute-rules-grid/',
    external: true,
    interactive: true,
    interactiveBadge: 'Filterable Grid + Calculator + 1-Page PDF',
    proves: 'Understands multi-rail consumer dispute clocks, provisional credit triggers, and where P2P wallets blur regulatory lines.',
    summary:
      'A one-page, source-cited decision matrix comparing Reg E, Reg Z / FCBA, Nacha return rules, Visa public Core Rules, and X Money published terms side by side—paired with a live deadline calculator, situation router, and 7 analyst questions.',
    meta: ['Reg E · Reg Z · Nacha · Visa', '20 Verified Sources', 'Deadline Calculator', '1-Page PDF'],
    previewStats: [
      { label: 'Channels Mapped', value: 'P2P · Debit · Credit · ACH', tone: 'brass' },
      { label: 'Primary Sources', value: '20 Tagged Citations', tone: 'emerald' },
      { label: 'Gaps Stated', value: 'Nacha Paid / MC 403', tone: 'neutral' },
    ],
    highlights: [
      'Separates Reg E asset-account rules (10 BD / 45d provisional credit) from Reg Z open-end credit (30d ack / 2 billing cycles, no provisional credit).',
      'Marks secondary sources and unverified cells transparently instead of guessing (Nacha full rulebook paywall, Mastercard Guide retrieval gap).',
      'Applies X Money Stored Value Account Terms (Cross River Bank) directly to 7 analyst edge cases.',
    ],
  },
  {
    id: 'amex',
    num: '03',
    title: 'American Express Credit Account Master Trust: Securitization Read',
    shortTitle: 'Amex Master Trust Brief',
    category: 'securitization',
    categoryLabel: 'Structured Credit & EDGAR',
    roleFits: ['credit', 'compliance'],
    href: 'amex-trust.html',
    interactive: true,
    interactiveBadge: 'Interactive Flow & Legal/GAAP Switcher',
    proves: 'Reads offering prospectuses (424B5) against parent 10-K disclosures to catch legal-sale vs. GAAP-consolidation gaps.',
    summary:
      'Walks through the three-step receivable transfer from American Express National Bank to RFC III to the Master Trust, contrasting how the 424B5 prospectus characterizes a "without recourse" sale while the parent 10-K consolidates the trust assets and liabilities on balance sheet.',
    meta: ['SEC EDGAR', 'Form 424B5 & SF-3/A', 'Form 10-K', 'Verbatim Filing Quotes'],
    previewStats: [
      { label: 'Transfer Path', value: 'AENB → RFC III → Trust', tone: 'brass' },
      { label: 'Legal Form', value: 'Sale + FDIC Fallback', tone: 'neutral' },
      { label: 'GAAP Form', value: 'Consolidated On-Sheet', tone: 'emerald' },
    ],
    highlights: [
      'Distinguishes the Credit Account Master Trust ("Lending Trust") from Issuance Trust II ("Charge Trust") before pool comparison.',
      'Quotes exact prospectus language flagging potential FDIC recharacterization as a security interest.',
      'Explains why consolidated ABS liabilities shift issuer funding mix and leverage metrics.',
    ],
  },
  {
    id: 'credit-reporting',
    num: '04',
    title: 'Credit Reporting Accuracy: FCRA & California CCRAA Workflow',
    shortTitle: 'FCRA & CCRAA Compliance Brief',
    category: 'compliance',
    categoryLabel: 'Consumer Credit Compliance',
    roleFits: ['compliance', 'payments', 'credit'],
    href: 'credit-reporting-compliance.html',
    interactive: true,
    interactiveBadge: 'Dual-Clock Simulator + Audit Checklist',
    proves: 'Designs second-line dispute trackers that reconcile federal calendar-day clocks with stricter state business-day rules.',
    summary:
      'Maps statutory accuracy and reinvestigation duties across bureaus and furnishers (15 U.S.C. §§ 1681e, 1681i, 1681s-2; Cal. Civ. Code §§ 1785.14–.25), contrasting federal vs. California deadlines alongside 5 Metro 2 tradeline exception checks.',
    meta: ['FCRA · CCRAA · 12 CFR 1022.42', 'Metro 2 Exceptions', 'Dual-Clock Tracker'],
    previewStats: [
      { label: 'Federal Clock', value: '30 Calendar Days (+15)', tone: 'neutral' },
      { label: 'California Clock', value: '30 Business Days', tone: 'brass' },
      { label: 'Furnisher Notice', value: '5 Business Days', tone: 'emerald' },
    ],
    highlights: [
      'Clarifies why § 1681s-2(a) is regulator-enforced while post-dispute § 1681s-2(b) duties carry private civil remedies.',
      'Models how holiday and weekend density makes a 30-business-day California deadline diverge from federal calendar days.',
      'Lists 5 concrete tradeline checks: DOFD re-aging, balance-status mismatch, payment grid alignment, duplicate debt reporting, and Metro 2 dispute flags.',
    ],
  },
  {
    id: 'pro-se',
    num: '05',
    title: 'Enforcing Rights as a Commercial Skill: Pro Se Case Study',
    shortTitle: 'Pro Se Litigation Case Study',
    category: 'compliance',
    categoryLabel: 'Dispute Resolution & Evidence',
    roleFits: ['compliance', 'payments'],
    href: 'case-study-pro-se.html',
    interactive: true,
    interactiveBadge: 'Forum Filter + 7-Step Method Explorer',
    proves: 'Knows how consumer-credit disputes escalate in the real world—from certified letters and regulator complaints to arbitration and court stipulations.',
    summary:
      'Documents five concluded matters across four forums (California small claims, AAA consumer arbitration, Los Angeles Superior Court, and municipal administrative review) alongside a 7-step evidence-first operating discipline. Counterparties, case numbers, and settlement terms are omitted.',
    meta: ['FCRA · FDCPA · Rosenthal · Reg Z', '4 Forums', '5/5 Concluded Favorably'],
    previewStats: [
      { label: 'Concluded Matters', value: '5 / 5 Favorable', tone: 'emerald' },
      { label: 'Forums Handled', value: '4 Distinct Venues', tone: 'brass' },
      { label: 'Operating Model', value: '7-Step Escalation', tone: 'neutral' },
    ],
    highlights: [
      'Grades every statutory theory on a 1–10 risk scale and screens out weak or fringe claims before filing.',
      'Applies both plaintiff/claimant enforcement (CCP § 664.6 stipulations, AAA arbitration) and defendant defense (CPRA public records in Superior Court).',
      'Includes a high-level pre-litigation summary covering TILA / Reg Z § 1026.52 first-year card fee caps.',
    ],
  },
];

export const ROLE_LENSES = {
  all: {
    label: 'All Capabilities',
    headline: 'Primary-source underwriting, multi-rail disputes, and statutory risk control.',
    pitch:
      'MBA graduate (William Jewell, Dec 2026) combining 7+ years across auto credit origination, real estate escrow governance, and independent statutory compliance work. Every brief below cites the actual filing, regulation, or court rule—not second-hand summaries.',
    recommendedIds: ['holley', 'dispute-grid'],
    focusTags: ['Underwriting & Covenant Analysis', 'Reg E · Reg Z · FCRA · Nacha', 'SEC EDGAR & PACER', 'Bilingual EN/ES'],
  },
  credit: {
    label: 'Private Credit & Underwriting',
    headline: 'Built for credit teams that read the footnotes and the credit agreement.',
    pitch:
      'At Dick Poe Motors I structured 15–20 prime/subprime credit packages weekly; in my independent practice I audit lending agreements and SEC EDGAR securitization trusts. Start with the Holley $501M Term Loan Memo (EBITDA/FCF normalization, Amendment No. 5 covenant gaps, 9-rule agent rubric) and the Amex Master Trust read.',
    recommendedIds: ['holley', 'amex'],
    focusTags: ['EBITDA Normalization', 'Springing Covenants', '1L Recovery Modeling', '424B5 & 10-K Trusts', 'Agent Underwriting Rubrics'],
  },
  payments: {
    label: 'Payments & Dispute Ops',
    headline: 'Knows every clock across P2P wallets, debit, credit cards, and ACH.',
    pitch:
      'I map regulatory timelines into operational workflows—linking Reg E error resolution, Reg Z billing errors, Nacha R10/R11 WSUD returns, and Visa rules into clear decision rules. Start with the interactive Dispute Rules Grid and the FCRA/CCRAA Dual-Clock Compliance Brief.',
    recommendedIds: ['dispute-grid', 'credit-reporting'],
    focusTags: ['Reg E & Reg Z Clocks', 'Provisional Credit Triggers', 'Nacha R10 / R11 / R29', 'Visa Core Rules', 'P2P Scam vs. Unauthorized'],
  },
  compliance: {
    label: 'Compliance & Legal Risk',
    headline: 'Second-line regulatory fluency tested on both sides of the dispute table.',
    pitch:
      'Hands-on statutory execution across FCRA, FDCPA, TILA/Reg Z, Reg E, California CCRAA, Rosenthal Act, and FTC Red Flags Rule—backed by 5 concluded pro se matters across 4 forums where evidence discipline and credible authority forced resolution prior to trial.',
    recommendedIds: ['credit-reporting', 'pro-se'],
    focusTags: ['FCRA §§ 1681e/i/s-2', 'CA CCRAA Business Days', 'Metro 2 Exceptions', 'Evidentiary Case Files', 'Risk Registers'],
  },
} as const;

export const EXPERIENCE = [
  {
    period: 'Aug 2024 – Present',
    role: 'Legal & Credit Risk Analyst (Contract)',
    org: 'Independent Legal Practice · San Diego, CA',
    bullets: [
      'Conduct comprehensive consumer credit and regulatory compliance audits across FCRA, FDCPA, TILA, Reg E, and California CCRAA; analyze credit bureau tradelines, dispute workflows, and Metro 2 reporting exceptions.',
      'Perform structured risk investigations and build evidentiary case files using PACER, CFPB/FTC regulatory guidance, and financial disclosures; draft formal statutory risk assessments and remediation packages.',
      'Review consumer lending agreements, credit-card securitization trust filings (SEC EDGAR), and third-party vendor contracts to identify governance gaps, misrepresentation risk, and regulatory exposure.',
      'Track dispute timelines, statutory cure windows, and case KPIs in Excel-based risk registers and compliance trackers.',
    ],
  },
  {
    period: 'Jan 2024 – Present',
    role: 'Real Estate Transactions & Escrow Compliance Specialist',
    org: 'Sand & Sea Realty · San Diego, CA · Contract (CA DRE #02122544)',
    bullets: [
      'Manage end-to-end residential purchase and lease transactions, reviewing loan pre-approvals, proof of funds, purchase contracts, addenda, and statutory disclosures.',
      'Coordinate directly with mortgage loan officers, underwriters, and escrow officers to clear lender stipulations, title exceptions, and regulatory compliance checkpoints on deadline.',
      'Audit transaction files for California DRE regulatory compliance and documentation accuracy; mentor incoming agents on contract risk and file governance.',
    ],
  },
  {
    period: 'Dec 2021 – Nov 2023',
    role: 'Automotive Finance & Credit Specialist',
    org: 'Dick Poe Motors, LP · El Paso, TX · Full-time',
    bullets: [
      'Structured and submitted 15–20 consumer auto loan applications per week to prime and subprime captive and bank lenders; evaluated credit tiers, LTV, payment-to-income ratios, and lender stipulations.',
      'Executed borrower identity verification and fraud screening under the FTC Red Flags Rule, and walked applicants through TILA financing disclosures and contract terms.',
      'Resolved funding stipulations, trade-equity discrepancies, and re-contracting issues with F&I managers and lender funding desks; ranked #1 producer among new recruits.',
    ],
  },
  {
    period: 'Aug 2019 – Aug 2020',
    role: 'Warehouse Manager',
    org: 'Shake Smart · San Diego, CA',
    bullets: [
      'Managed inventory operations, vendor fulfillment, and day-to-day warehouse logistics in San Diego.',
    ],
  },
  {
    period: 'Apr 2015 – Jul 2016',
    role: 'Founder, Bitcoin Faucet Website',
    org: 'Self-employed · Google AdSense Advertising',
    bullets: [
      'Built and operated a high-school web business handing out micro-Bitcoin payouts monetized through Google AdSense; tracked SEO, traffic conversion, and unit revenue as a measurable system.',
    ],
  },
] as const;

export const EDUCATION = [
  {
    period: 'Feb 2025 – Dec 2026',
    degree: 'Master of Business Administration (M.B.A.), Entrepreneurship',
    school: 'William Jewell College · Completed',
  },
  {
    period: '2024',
    degree: 'B.B.A., Business Management & Leadership',
    school: 'San Diego State University · Pre-Law Club · Entrepreneurship Society',
  },
] as const;

export const SKILL_GROUPS = [
  {
    group: 'Credit & Underwriting',
    items: [
      'Consumer Credit Analysis',
      'Borrower Qualification',
      'LTV & DTI / PTI Review',
      'Prime & Subprime Stipulations',
      'EBITDA & FCF Normalization',
      'Covenant & Basket Analysis',
      'Escrow & Title Risk',
    ],
  },
  {
    group: 'Regulatory & Statutory',
    items: [
      'FCRA (15 U.S.C. § 1681)',
      'FDCPA & CA Rosenthal Act',
      'TILA / Reg Z (12 CFR 1026)',
      'Reg E (12 CFR 1005)',
      'California CCRAA',
      'FTC Red Flags Rule',
      'KYC / CIP Verification',
      'Nacha & Visa Rules',
    ],
  },
  {
    group: 'Research & Audit',
    items: [
      'SEC EDGAR (10-K, 10-Q, 424B5, 8-K)',
      'PACER & Docket Checks',
      'Metro 2 Reporting Exceptions',
      'Dispute & Exception Analysis',
      'CFPB / FTC Guidance',
      'Evidentiary Case Packaging',
    ],
  },
  {
    group: 'Tools & Execution',
    items: [
      'Microsoft Excel (Modeling, Lookups, Pivots)',
      'Risk Registers & Trackers',
      'CRM & Pipeline Reporting',
      'SQL Basics',
      'Structured Institutional Negotiation',
      'English & Spanish (Native)',
    ],
  },
] as const;
