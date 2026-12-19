// Clinovate page (this site's home page, src/pages/index.astro): the content of Clinovate's original landing page,
// word for word, shown in the Aripa site's theme.
// Copied Dec 19 from the Clinovate landing page's source (clinovate.zip: the React app's sections and footer). Its login
// page and demo form are left out for now ("Request a demo" goes to this page's Contact section). When the copy changes,
// update it here. Icons are this site's sprite ids (src/components/Icons.astro).
import { platforms } from './platforms.js';

// where a platform's link goes (data/platforms.js); like the original footer, they open in a new tab
const link = (id) => ({ href: platforms.find((x) => x.id === id)?.href });

// ----- the original's lists, as written in its section files -----
const cvStats = [
  {
  value: '480,000+',
  label: 'registered trials indexed',
  sub: 'ClinicalTrials.gov · EU CTR · WHO ICTRP',
  icon: 'table'
  },
  {
  value: '18,400+',
  label: 'validated investigators profiled',
  sub: 'Across 42 therapeutic areas',
  icon: 'users'
  },
  {
  value: '3.2x',
  label: 'median reduction in amendments',
  sub: 'Teams using pre-submission modeling',
  icon: 'pulse'
  },
  {
  value: '41 days',
  label: 'saved on median start-up',
  sub: 'Through precedent-backed feasibility',
  icon: 'clock'
  }
  ];

const cvHeroChecks = [
  'Predictive protocol recommendations',
  'Rare disease enrollment',
  'Synthetic control arm simulation',
  'CTQ and QTL register',
  'Site and investigator match',
  'CSR authoring'
  ];

const soaVisits = [
  { id: 'V1', label: 'W0' },
  { id: 'V2', label: 'W2' },
  { id: 'V4', label: 'W6' },
  { id: 'V6', label: 'W12', highlighted: true },
  { id: 'V10', label: 'W24' },
  ];

const soaRows = [
  {
  id: 'eligibility',
  label: 'Eligibility review',
  ctq: 'Critical',
  ctqType: 'critical',
  iconType: 'user',
  cells: [
    { val: 'Full', style: 'default' },
    { val: '—', style: 'dash' },
    { val: '—', style: 'dash' },
    { val: 'Check', style: 'warm' },
    { val: '—', style: 'dash' },
  ],
  },
  {
  id: 'pk',
  label: 'PK sampling (t=0..8h)',
  ctq: 'High CTQ',
  ctqType: 'critical',
  iconType: 'pen',
  cells: [
    { val: 'Pre', style: 'default' },
    { val: '4-pt', style: 'default' },
    { val: 'Trough', style: 'default' },
    { val: '8-pt', style: 'warm' },
    { val: '4-pt', style: 'default' },
  ],
  },
  {
  id: 'imaging',
  label: 'Imaging MRE / Thymus',
  ctq: 'Medium',
  ctqType: 'medium',
  iconType: 'imaging',
  cells: [
    { val: 'MRE', style: 'default' },
    { val: '—', style: 'dash' },
    { val: '—', style: 'dash' },
    { val: 'MRE', style: 'warm' },
    { val: 'MRE', style: 'default' },
  ],
  },
  {
  id: 'labs',
  label: 'Central safety labs',
  ctq: 'Standard',
  ctqType: 'standard',
  iconType: 'flask',
  cells: [
    { val: 'Panel A', style: 'default' },
    { val: 'Safety', style: 'default' },
    { val: 'Safety', style: 'default' },
    { val: 'Panel A', style: 'warm' },
    { val: 'Panel A', style: 'default' },
  ],
  },
  ];

const notItems = [
  {
  icon: 'cog',
  title: 'Not an EDC or CTMS',
  desc: 'Clinovate does not replace your operational execution systems; it informs the design and site selection that feed them.'
  },
  {
  icon: 'users',
  title: 'Not a synthetic patient generator',
  desc: 'Clinovate models aggregate recruitment feasibility and synthetic control arms from real historical data, never invented patient records.'
  },
  {
  icon: 'cube',
  title: 'Not a black-box optimizer',
  desc: 'Every recommendation links to source trial registrations, published results, regulatory guidance documents or investigator history.'
  },
  {
  icon: 'file-text',
  title: 'Not an amendment post-mortem tool',
  desc: "Clinovate's primary value is eliminating preventable amendments before protocol sign-off, not cataloguing them afterward."
  }
  ];

const actSteps = [
  {
  number: '01',
  stepText: 'Step 1 of 6',
  phase: 'DESIGN',
  title: 'Protocol burden & amendment risk',
  description:
  'Identifies high-burden visit clusters, competing trials, and over-constrained eligibility criteria before protocol sign-off.',
  icon: 'file-text',
  },
  {
  number: '02',
  stepText: 'Step 2 of 6',
  phase: 'FEASIBILITY',
  title: 'Site & investigator matching',
  description:
  'Ranks sites by demonstrated delivery on identical endpoints and populations, not self-reported capacity questionnaires.',
  icon: 'users',
  },
  {
  number: '03',
  stepText: 'Step 3 of 6',
  phase: 'RECRUITMENT',
  title: 'Patient funnel arithmetic',
  description:
  'Models true prevalence, screen-fail velocity, and catchment leakage down to individual site territories and referral nodes.',
  icon: 'user-plus',
  },
  {
  number: '04',
  stepText: 'Step 4 of 6',
  phase: 'CONDUCT',
  title: 'Quality tolerance limits in flight',
  description:
  'Monitors critical-to-quality parameters against dynamic, Bayesian thresholds during active trial enrollment.',
  icon: 'pulse',
  },
  {
  number: '05',
  stepText: 'Step 5 of 6',
  phase: 'ANALYSIS',
  title: 'Synthetic controls & endpoint modeling',
  description:
  'Matches external control arms from historical trials to supplement rare, pediatric or ethically difficult cohorts.',
  icon: 'chart',
  },
  {
  number: '06',
  stepText: 'Step 6 of 6',
  phase: 'SUBMISSION',
  title: 'CSR authoring with full lineage',
  description:
  'Generates CSR drafts where every statistic, narrative and summary table traces back to validated operational data.',
  icon: 'file-text',
  },
];

const modules = [
  {
  id: 'protocol-intelligence',
  name: 'Protocol Intelligence',
  shortDesc: 'Predict amendments, score participant burden, benchmark against precedent trials.',
  tag: '#PROTOCOL-INTELLIGENCE',
  purpose: 'Treats the protocol as an engineered object to eliminate preventable amendments and patient burden before protocol sign-off.',
  icon: 'file-text',
  capabilities: [
  { title: 'Visit Burden & Chair Time Modeling', tag: '-38% visit fatigue' },
  { title: 'Competing Eligibility Friction', tag: '480K+ benchmarked' },
  { title: 'Amendment Risk Prediction Engine', tag: '89% recall Phase III' },
  ],
  exampleOutput: {
  badge: 'PROPOSAL GENERATED',
  headlinePrefix: 'Amendment risk score:',
  headlineHighlight: '0.23 (Low)',
  details: 'Top driver: Visit 4 PK burden • Suggested mitigation: split across 2 visits • Historical precedent: NCT04281486.',
  metrics: [
    { label: 'PRECEDENTS ANALYZED', val: '142' },
    { label: 'BURDEN SCORE', val: '38/100' },
    { label: 'PREDICTED AMENDMENTS', val: '0.2' },
  ],
  },
  standardsLink: 'ICH standards',
  },
  {
  id: 'site-investigator-match',
  name: 'Site & Investigator Match',
  shortDesc: 'Real delivery data across 18,400+ investigators. No self-reported surveys.',
  tag: '#SITE-INVESTIGATOR-MATCH',
  purpose: 'Ranks sites and PIs by empirical delivery on identical endpoints and populations rather than questionnaire promises.',
  icon: 'users',
  capabilities: [
  { title: 'Empirical Recruitment Velocity', tag: '18,400+ profiled' },
  { title: 'Site Congestion & Competing Pipelines', tag: 'Live overlap radar' },
  { title: 'GCP & Inspection Track Record', tag: 'Zero OAI / 483 filter' },
  ],
  exampleOutput: {
  badge: 'TOP MATCH',
  headlinePrefix: 'Investigator Match:',
  headlineHighlight: 'Dr. M. Weber (#1 of 42 sites)',
  details: 'Demonstrated 1.4 pts/month in identical indication (network avg: 0.6). 14 historical trials delivered on time. Zero major GCP findings.',
  metrics: [
    { label: 'SITE START-UP', val: '28 Days' },
    { label: 'HISTORICAL RETENTION', val: '94.2%' },
    { label: 'ZERO-ENROLL RISK', val: '<1.2%' },
  ],
  },
  standardsLink: 'FDA GCP guidance',
  },
  {
  id: 'patient-funnel-rare-disease',
  name: 'Patient Funnel & Rare Disease',
  shortDesc: 'Epidemiological modeling meets real referral networks for small-n-and orphan.',
  tag: '#PATIENT-FUNNEL',
  purpose: 'Replaces generic census estimates with referral graph topology, diagnostic latency curves, and competing trial discounts.',
  icon: 'funnel',
  capabilities: [
  { title: 'Diagnostic Latency Modeling', tag: '3.8 yr journey curve' },
  { title: 'Tertiary Referral Choke Points', tag: '14 centers = 68% pool' },
  { title: 'Active Competing Trial Discount', tag: '-34% net accrual' },
  ],
  exampleOutput: {
  badge: 'REALISTIC ACCRUAL',
  headlinePrefix: 'Funnel Model:',
  headlineHighlight: 'generalized Myasthenia Gravis (EU5 + US)',
  details: '1,240 diagnosed pool → 312 meet I/E criteria → 186 uncommitted to competing studies → 48 realistic 18-month accrual.',
  metrics: [
    { label: 'ADDRESSABLE POOL', val: '312' },
    { label: 'CATCHMENT RADIUS', val: '90 min' },
    { label: 'CONFIDENCE INT.', val: '95%' },
  ],
  },
  standardsLink: 'Orphan Drug guidance',
  },
  {
  id: 'qtl-quality-register',
  name: 'QTL & Quality Register',
  shortDesc: 'ICH E6(R2/R3) aligned. Critical-to-quality factors defined at design and tracked.',
  tag: '#QTL-QUALITY-REGISTER',
  purpose: 'Establishes mathematical boundaries for primary and safety endpoints that dynamically adjust as enrollment progresses.',
  icon: 'shield-check',
  capabilities: [
  { title: 'Dynamic Bayesian Control Boundaries', tag: 'In-flight updates' },
  { title: 'Site-Level Root Cause Attribution', tag: 'Site 004 driver' },
  { title: 'Audit-Trail Documentation', tag: 'ICH E6(R3) ready' },
  ],
  exampleOutput: {
  badge: 'QTL NORMAL',
  headlinePrefix: 'QTL #1: Primary endpoint missing data:',
  headlineHighlight: '3.2% (Threshold 5.0%)',
  details: 'Current level: 3.2% vs. QTL threshold 5.0%. Status: Normal. Trend: Stable. Breach probability at database lock: <1.8%.',
  metrics: [
    { label: 'MONITORED QTLS', val: '5' },
    { label: 'CTQ POINTS', val: '14' },
    { label: 'BREACH RISK', val: 'Low' },
  ],
  },
  standardsLink: 'ICH E6(R3) standards',
  },
  {
  id: 'synthetic-control-arm',
  name: 'Synthetic Control Arm',
  shortDesc: 'Match historical patient-level data to construct regulatory-grade external controls.',
  tag: '#SYNTHETIC-CONTROL-ARM',
  purpose: 'Identifies and standardizes external control cohorts from completed trials to reduce placebo exposure in rare indications.',
  icon: 'layers',
  capabilities: [
  { title: 'Propensity Score Baseline Matching', tag: '42 covariate tests' },
  { title: 'Standard of Care Drift Control', tag: 'Time-calibrated' },
  { title: 'FDA/EMA Estimand Dossier Package', tag: 'ICH E9(R1) aligned' },
  ],
  exampleOutput: {
  badge: 'REGULATORY GRADE',
  headlinePrefix: 'Matched External Control Cohort:',
  headlineHighlight: 'N=120 (SMD < 0.08)',
  details: 'Synthesized from NCT03141592 and NCT02847119. Standardized Mean Differences < 0.08 across 18 key prognostic covariates.',
  metrics: [
    { label: 'MATCHED N', val: '120' },
    { label: 'MAX SMD', val: '0.078' },
    { label: 'CAPITAL SAVED', val: '$4.2M' },
  ],
  },
  standardsLink: 'ICH E9(R1) estimand',
  },
  {
  id: 'csr-evidence-engine',
  name: 'CSR & Evidence Engine',
  shortDesc: 'Automated clinical study report drafting with provenance on every single claim.',
  tag: '#CSR-EVIDENCE-ENGINE',
  purpose: 'Generates CSR narrative sections where every sentence and statistic carries cryptographic lineage back to source TFLs and SAP.',
  icon: 'seal-check',
  capabilities: [
  { title: 'Cryptographic Provenance Tags', tag: 'Click-to-table lineage' },
  { title: 'Automated Section 10-14 Drafting', tag: 'CDISC ADaM aligned' },
  { title: 'Dynamic Refresh Cascade', tag: 'Zero manual diffing' },
  ],
  exampleOutput: {
  badge: 'AUDIT VERIFIED',
  headlinePrefix: 'Section 10.1 Disposition of Subjects:',
  headlineHighlight: '100% Traceable',
  details: '"14 subjects discontinued due to adverse events [T-14.1.1, Row 8]". Lineage mapped to safety dataset ADSL and listing L-16.2.1.',
  metrics: [
    { label: 'LINEAGE COVERAGE', val: '100%' },
    { label: 'DRAFT TIME', val: '12 Days' },
    { label: 'TRACING HOURS', val: '-85%' },
  ],
  },
  standardsLink: 'ICH E3 guidance',
  },
];

const guarantees = [
  {
  id: 'evidence-trail',
  index: '01',
  category: 'Lineage',
  icon: 'file-search',
  title: 'Evidence trail on every output',
  description: 'Each recommendation carries its sources: trial registration numbers, approval packages, dataset and program versions.',
  guarantee: 'Full citation lineage',
  status: 'Deterministic',
  },
  {
  id: 'reads-drafts',
  index: '02',
  category: 'Ingestion',
  icon: 'note',
  title: 'Reads your own drafts',
  description: 'Protocol, synopsis, analysis plan and CRF specification in Word or PDF, returned as redlines against your document.',
  guarantee: 'Native Word & PDF',
  status: 'Redlines track',
  },
  {
  id: 'reads-systems',
  index: '03',
  category: 'Connectivity',
  icon: 'share',
  title: 'Reads the systems already running',
  description: 'Read-only connections to EDC, CTMS, central lab and IRT feeds, so thresholds reflect the study as it stands today.',
  guarantee: 'EDC • CTMS • Labs',
  status: 'Live telemetry',
  },
  {
  id: 'version-pinning',
  index: '04',
  category: 'Governance',
  icon: 'fork',
  title: 'Version pinning and sign-off',
  description: 'Model version, data cut and prompt recorded against each output, with approval captured before anything is filed.',
  guarantee: 'Model & prompt cut',
  status: 'Cryptographic',
  },
  {
  id: 'precedent',
  index: '05',
  category: 'Precedents',
  icon: 'database',
  title: 'Precedent from trials that ran',
  description: 'Registered protocols, posted results, approval packages and labelling, indexed so wording can be compared with wording.',
  guarantee: 'CSR & label indexing',
  status: 'Cross-trial',
  },
  {
  id: 'scenario-comparison',
  index: '06',
  category: 'Simulation',
  icon: 'chart',
  title: 'Scenario comparison',
  description: 'Hold two protocol versions side by side and read the effect on visit count, eligible population, site list and enrolment curve.',
  guarantee: 'Side-by-side modeling',
  status: 'Multi-variable',
  },
  {
  id: 'standards',
  index: '07',
  category: 'Ontology',
  icon: 'shield-check',
  title: 'Standards as the internal language',
  description: 'SDTM, ADaM, MedDRA, WHODrug, ORPHA, ICD-10 and the ICH structures, so output lands in the format review expects.',
  guarantee: 'CDISC, MedDRA, ICH',
  status: 'Format verified',
  },
  {
  id: 'boundary',
  index: '08',
  category: 'Security',
  icon: 'user',
  title: 'Runs inside your boundary',
  description: 'Single tenant deployment in your Azure subscription, your identity provider, roles scoped per study and per sponsor.',
  guarantee: 'Customer Azure tenant',
  status: 'Zero egress',
  },
  ];

const limits = [
  {
  id: 'eligibility',
  icon: 'file-search',
  title: 'Eligibility deviations across active sites',
  observedText: '0.9% observed',
  limitText: 'limit 1.6%',
  observedVal: 0.9,
  limitVal: 1.6,
  maxScale: 2.5,
  description: 'Within range. Two of the three deviations sit at the same site and are already in the monitoring plan.',
  },
  {
  id: 'primary-endpoint',
  icon: 'note',
  title: 'Missing primary endpoint data at week 24',
  observedText: '3.2% observed',
  limitText: 'limit 4.0%',
  observedVal: 3.2,
  limitVal: 4.0,
  maxScale: 5.5,
  description: 'Approaching the secondary limit. Concentrated in participants who joined during the site startup window.',
  },
  {
  id: 'queries',
  icon: 'users',
  title: 'Queries per participant on primary endpoint pages',
  observedText: '9.1 observed',
  limitText: 'limit 7.5',
  observedVal: 9.1,
  limitVal: 7.5,
  maxScale: 10.0,
  description: 'Breached. Traced to one CRF page where the visit window is stated twice, in different terms.',
  isBreached: true,
  },
  {
  id: 'consent',
  icon: 'database',
  title: 'Sites on a superseded consent version',
  observedText: '0 sites',
  limitText: 'limit 1 site',
  observedVal: 0,
  limitVal: 1.0,
  maxScale: 2.0,
  description: 'Clear. Version currency checked nightly against the ethics submission log.',
  },
  ];

const guidance = [
  {
  icon: 'file-text',
  text: 'Critical to quality factors traced to protocol sections',
  },
  {
  icon: 'chart',
  text: 'Primary and secondary limits with stated expected variability',
  },
  {
  icon: 'shield-check',
  text: 'Breach, assessment and action recorded as one thread',
  },
  {
  icon: 'download',
  text: 'Appendix export for the protocol and the CSR quality section',
  },
  {
  icon: 'users',
  text: 'Read-only view for the sponsor oversight committee',
  },
  ];

const funnel = [
  {
  id: 'diagnosed',
  number: '3,400',
  title: 'Diagnosed and coded',
  subtitle: 'ORPHA and ICD-10 identified across included countries',
  icon: 'users',
  },
  {
  id: 'criteria',
  number: '640',
  title: 'Meets criteria as written',
  subtitle: 'After age, prior therapy and organ function limits',
  icon: 'file-text',
  },
  {
  id: 'reach',
  number: '310',
  title: 'Within reach of a site',
  subtitle: 'Two hours travel from a candidate centre',
  icon: 'pin',
  },
  {
  id: 'referral',
  number: '180',
  title: 'Has a referral path',
  subtitle: 'Advocacy group, testing lab or treating specialist',
  icon: 'share',
  },
  {
  id: 'target',
  number: '60',
  title: 'Enrolment target',
  subtitle: 'Reached in 14 months on the modelled site mix',
  icon: 'target',
  },
  ];

const routes = [
  {
  id: 'advocacy',
  icon: 'users',
  title: 'Advocacy and registry routes',
  description: 'Patient organisations and disease registries hold the contact that a site does not. Clinovate maps which group covers which catchment and what each one can carry.',
  },
  {
  id: 'diagnostic',
  icon: 'pulse',
  title: 'Diagnostic test signals',
  description: 'Genetic and specialist test ordering shows where diagnosis happens, which is often not where treatment happens. That gap is where sites get missed.',
  },
  {
  id: 'criteria-cost',
  icon: 'database',
  title: 'Criteria that cost patients',
  description: 'Each criterion is priced in eligible patients removed, so the team can see what a washout period or a lab cutoff is actually buying.',
  },
  ];

const sources = [
  {
  id: 'adeff',
  code: 'ADEFF',
  title: 'adeff.xpt, run 2026-08-14',
  description: 'Program ef_pri.sas v6, executed on validated environment PROD-2, output archived',
  icon: 'file-text',
  tag: 'ADEFF',
  },
  {
  id: 't1421',
  code: 'T14.2.1',
  title: 'Table 14.2.1, primary efficacy',
  description: 'TFL package build 41, matches the shell library entry and the SAP mock',
  icon: 'chart',
  tag: 'T14.2.1',
  },
  {
  id: 'sap',
  code: 'SAP',
  title: 'Statistical analysis plan v3.0',
  description: 'Approved 2026-03-02, superseding v2.1 after protocol amendment 2',
  icon: 'cog',
  tag: 'SAP',
  },
  {
  id: 'adsl',
  code: 'ADSL',
  title: 'adsl.xpt, subject level',
  description: 'Population flags reconciled against the randomisation file and the deviation log',
  icon: 'database',
  tag: 'ADSL',
  },
  {
  id: 'redaction',
  code: '0070',
  title: 'Redaction pack',
  description: 'Anonymisation report and justification table for EMA Policy 0070 and Health Canada PRCI',
  icon: 'shield-check',
  tag: '0070',
  },
  ];

const teams = [
  {
  id: 'sponsor-dev',
  team: 'Sponsor clinical development',
  whatChanges: 'Design choices are argued against precedent before the protocol is locked, and the country and site plan is built on enrolment history rather than questionnaires.',
  measure: 'Substantial amendments per protocol, time to first participant in',
  },
  {
  id: 'cro-feasibility',
  team: 'CRO feasibility and startup',
  whatChanges: 'Bid responses carry site-level evidence, and the startup timeline offered is one the delivery team can hold.',
  measure: 'Bid win rate, startup cycle time against plan',
  },
  {
  id: 'biometrics',
  team: 'Biometrics and statistics',
  whatChanges: 'External control arms arrive with balance diagnostics, effective sample size and sensitivity analyses already assembled.',
  measure: 'Analysis plan queries, time from last visit to database lock',
  },
  {
  id: 'clinical-quality',
  team: 'Clinical quality and risk',
  whatChanges: 'Critical to quality factors, tolerance limits, breaches and decisions sit in one thread instead of a spreadsheet and a mailbox.',
  measure: 'Inspection findings, time to close a deviation',
  },
  {
  id: 'medical-writing',
  team: 'Medical writing',
  whatChanges: 'Report sections arrive populated from the analysis datasets, with every value linked to its source output.',
  measure: 'Review cycles per section, time to first full draft',
  },
  {
  id: 'rare-disease',
  team: 'Rare disease programmes',
  whatChanges: 'Feasibility is answered at catchment level, with the referral path to each site named rather than assumed.',
  measure: 'Screen-fail rate, share of sites enrolling at least one participant',
  },
  {
  id: 'institutes',
  team: 'Institutes and investigator networks',
  whatChanges: 'Site capability, prior enrolment and inspection record are visible to sponsors selecting sites.',
  measure: 'Study invitations received, participants enrolled per study',
  },
  {
  id: 'investors',
  team: 'Investors and diligence teams',
  whatChanges: "A programme's protocol, endpoints and site plan are read against precedent in the same indication before the term sheet.",
  measure: 'Design risks identified before close',
  },
  ];

const runsOn = [
  {
  id: 'evidence-sources',
  headerIcon: 'database',
  title: 'Evidence sources',
  subtitle: 'Trusted data that informs every insight.',
  items: [
    { icon: 'globe', label: 'ClinicalTrials.gov' },
    { icon: 'file-text', label: 'EU Clinical Trials Information System' },
    { icon: 'users', label: 'WHO ICTRP' },
    { icon: 'book', label: 'Orphanet and ORPHA codes' },
    { icon: 'award', label: 'FDA approval packages and labelling' },
    { icon: 'chart', label: 'Published results and conference abstracts' },
  ],
  },
  {
  id: 'standards',
  headerIcon: 'seal-check',
  title: 'Standards',
  subtitle: 'Built on global clinical and regulatory standards.',
  items: [
    { icon: 'check-circle', label: 'CDISC SDTM and ADaM' },
    { icon: 'file-text', label: 'ICH E3 report structure' },
    { icon: 'layers', label: 'ICH E6(R3) and E8(R1)' },
    { icon: 'branch', label: 'ICH E9(R1) estimands' },
    { icon: 'shield', label: 'MedDRA and WHODrug' },
    { icon: 'file-code', label: 'ICD-10 and ORPHA' },
  ],
  },
  {
  id: 'deployment',
  headerIcon: 'cloud',
  title: 'Deployment',
  subtitle: 'Secure, scalable and ready for your environment.',
  items: [
    { icon: 'cloud', label: 'Runs in your Azure tenant' },
    { icon: 'server', label: 'Single tenant data store' },
    { icon: 'key', label: 'SSO with your identity provider' },
    { icon: 'users', label: 'Role based access by study' },
    { icon: 'buildings', label: 'Sponsor and CRO separation' },
    { icon: 'code', label: 'API access to every module' },
  ],
  },
  {
  id: 'governance',
  headerIcon: 'shield',
  title: 'Governance',
  subtitle: 'Control, traceability and trust by design.',
  items: [
    { icon: 'clipboard', label: 'Audit trail on each recommendation' },
    { icon: 'database', label: 'Model and data versions pinned per output' },
    { icon: 'user-check', label: 'Human sign-off before anything is filed' },
    { icon: 'file-text', label: 'Validation documentation pack' },
    { icon: 'sliders', label: 'Prompt and response retention controls' },
    { icon: 'lock', label: 'No client data used for training' },
  ],
  },
  ];

const trust = [
  { label: '480,000+ indexed clinical trials', icon: 'database' },
  { label: 'ICH E6(R3) aligned', icon: 'shield-check' },
  { label: '21 CFR Part 11 ready', icon: 'file-text' },
  { label: 'SOC 2 Type II certified', icon: 'lock' },
  ];

// ----- the page's sections, top to bottom -----

export const cvHero = {
  pill: 'CLINICAL TRIAL DESIGN & FEASIBILITY INTELLIGENCE',
  h1: 'A clinical trial is a hypothesis about patient behaviour. Model it before you open sites.',
  lead: 'Clinovate links registered trials, submitted evidence, investigator performance and your own operational data to forecast protocol burden, site feasibility, recruitment arithmetic and reporting risk — before you commit capital.',
  secondary: 'Explore the modules',
  checks: cvHeroChecks,
  stats: cvStats,
};

// the hero's card: a draft schedule of assessments (synthetic data, as the original says)
export const cvSoa = {
  title: 'Schedule of assessments, draft v3',
  note: 'Example schedule, synthetic data.',
  indication: ['Indication:', 'Generalized Myasthenia Gravis'],
  metrics: [
    { icon: 'users', label: 'BURDEN', value: '74/100', sub: 'Elevated W12' },
    { icon: 'file-text', label: 'CTQ POINTS', value: '8', sub: '8 Crit · 14 Mon' },
    { icon: 'trend', label: 'SCREEN-FAIL', value: '28.4%', sub: 'Bench: 31%' },
  ],
  columns: ['PROCEDURE / VISIT', 'CTQ'],
  visits: soaVisits,
  // the original draws its own small icons for these rows; the nearest ones in the sprite
  rows: soaRows.map((r) => ({ ...r, icon: { user: 'user', pen: 'drop', imaging: 'scan', flask: 'flask' }[r.iconType] })),
  alert: {
    title: 'Visit 6 (Week 12) Procedural Conflict Detected',
    text: 'Week 12 carries 3 timed procedures. Precedent in indication splits imaging & PK across two visits to protect site chair time.',
    recommended: ['Recommended:', 'Split V6 into V6a & V6b'],
    saving: '-4.2 hrs chair time',
  },
  ref: 'CLINO-BENCHMARK #MG-402',
  action: 'View full schedule',
};

export const cvAbout = {
  pill: 'WHAT CLINOVATE IS',
  tagline: ['DESIGN', 'BETTER TRIALS', 'FOR REAL IMPACT'],
  h2: ['A trial intelligence system that starts from the protocol and ', 'works outward'],
  paras: [
    'Most clinical operations software manages documents and workflows after the protocol is written. Clinovate works before and during: it treats a protocol as an engineered object with failure modes that can be predicted from historical trials in the same indication, population and geography.',
    'When you upload a draft protocol or specify a therapeutic hypothesis, Clinovate evaluates participant burden, flags critical-to-quality factors that regulators scrutinize, matches investigators who have delivered on comparable endpoints, and estimates the true patient funnel down to site level.',
    'It is not a generic language model reading PDFs. Every recommendation is tied to a trial ID, a regulatory precedent, an investigator record or an operational metric.',
  ],
  proof: [
    { icon: 'shield-check', title: 'Validated Evidence Graph', text: 'Real trial data. Real decisions.' },
    { icon: 'database', title: 'ICH E6(R2/R3) & E8(R1) Rigor', text: 'Built for regulatory confidence.' },
  ],
  motto: 'FROM PROTOCOL TO POSSIBLE',
  not: {
    title: 'What Clinovate is not',
    text: 'Clear boundaries on our architecture and operational role.',
    badge: 'Design Boundaries',
    items: notItems,
  },
};

export const cvActs = {
  pill: 'WHERE CLINOVATE ACTS',
  h2: ['From first draft to ', 'final report'],
  lead: 'Six moments where a protocol either holds or breaks — and what Clinovate does at each.',
  aligned: 'ICH E6/E8 aligned',
  motto: 'FROM PROTOCOL TO POSSIBLE',
  steps: actSteps,
};

export const cvModules = {
  pill: 'SIX MODULES, ONE EVIDENCE LAYER',
  h2: ['Built for the teams that ', 'design, run and report trials'],
  lead: 'Each module operates independently or feeds the others through a shared clinical intelligence graph.',
  tagline: ['CONNECTED', 'INSIGHTS', 'BETTER TRIALS'],
  tagPrefix: 'CLINO-MODULE ',
  ready: 'Active & Ready',
  missionLabel: 'CORE MISSION',
  capsLabel: 'KEY CAPABILITIES & RIGOR',
  outputLabel: 'EXAMPLE LIVE MODEL OUTPUT',
  fedInto: 'Fed into unified intelligence graph',
  items: modules,
};

export const cvFeatures = {
  h2: ['Salient ', 'features'],
  lead: 'The architectural guarantees below hold across every module. They are the reason an answer from Clinovate survives regulatory scrutiny and review meetings.',
  badge: ['Enterprise Architecture', '8 Core Production Guarantees'],
  items: guarantees,
};

export const cvQtl = {
  h2: ['Quality tolerance limits', 'that move while the trial runs'],
  lead: 'A limit is only useful if someone sees it breach and records what they did. The register holds the limit, the rationale, the live position and the decision.',
  limits,
  guide: {
    h3: ['Built on the guidance', 'your inspectors read'],
    text: 'The register follows the quality by design approach in ICH E8(R1) and the risk management expectations in ICH E6(R3). Limits carry the rationale, not just the number.',
    items: guidance,
    tagline: 'From data to defensible decisions.',
  },
};

export const cvRecruit = {
  pill: 'FROM DATA TO PATIENTS',
  h2: ['Recruitment arithmetic for a few', 'hundred diagnosed patients'],
  lead: 'In rare disease the enrolment question is not how many patients exist. It is which clinician sees them, and what reaches that clinician.',
  tagline: ['REAL-WORLD', 'INSIGHTS FOR', 'FASTER ENROLMENT.'],
  note: 'Worked example on synthetic data, shown to illustrate the calculation.',
  funnel,
  // the original sets "Clinovate" in bold in the first route: the description split around it
  routes: routes.map((r) => ({ ...r, parts: r.id === 'advocacy' ? r.description.split(/(Clinovate)/) : [r.description] })),
};

// the report excerpt: text runs, and the values that cite a source ({ v, tag })
export const cvReport = {
  pill: 'TRACEABLE INSIGHTS',
  h2: ['A report where every number says', 'where it came from'],
  lead: 'The draft is written against ICH E3 and populated from the analysis datasets. Review reads the source chain instead of recalculating it.',
  tagline: ['TRANSPARENCY', 'BUILDS CONFIDENCE', 'IN EVERY OUTCOME.'],
  head: ['Clinical study report, ICH E3', 'Section 11.4.1, draft 4'],
  h3: '11.4 Analysis of efficacy',
  h4: '11.4.1 Primary endpoint',
  paras: [
    [
      'The primary endpoint was the change from baseline in the total score at week 24 in the full analysis set. Treatment difference in least squares means was ',
      { v: '–2.41', tag: 'ADEFF' },
      ' in favour of the active arm, with a 95% confidence interval of ',
      { v: '–3.62 to –1.20', tag: 'T14.2.1' },
      ' and a p value of ',
      { v: '0.0001', tag: 'T14.2.1' },
      '.',
    ],
    [
      'The model included treatment, visit, baseline score and region as fixed effects, as specified in the statistical analysis plan ',
      { v: 'version 3.0', tag: 'SAP' },
      '. Missing data were handled under the stated intercurrent event strategy, and the retrieved dropout analysis is reported in section 11.4.3.',
    ],
    [
      'Of ',
      { v: '418', tag: 'ADSL' },
      ' randomised participants, ',
      { v: '401', tag: 'ADSL' },
      ' contributed to the primary analysis. Reasons for exclusion are tabulated in section 10.1.',
    ],
  ],
  sourcesLabel: 'SOURCE LINKS',
  sources,
};

export const cvTeams = {
  h2: ['What it changes, ', 'by the team using it'],
  lead: 'The right column is the number each team already reports. Clinovate is worth keeping only if that number moves, so it is the one to measure it against.',
  columns: ['Team', 'What changes', 'Measure to hold it to'],
  rows: teams,
};

export const cvRuns = {
  pill: 'CONNECTED INTELLIGENCE',
  h2: ['What it ', 'runs on'],
  lead: ['Clinovate is part of Aripa Connect', ' and shares its data layer with the drug, company and supply chain platforms, so a clinical question can reach manufacturing and market evidence.'],
  groups: runsOn,
};

export const cvCta = {
  pill: 'GET STARTED WITH CLINOVATE',
  h2: 'See your protocol through Clinovate',
  lead: 'Upload a draft protocol or schedule a 30-minute feasibility review with our clinical intelligence team.',
  secondary: 'View sample assessment',
  trust,
};

// Clinovate's own footer, shown as a card above the Contact section
export const cvSuite = {
  about: 'Clinovate is part of the Aripa intelligence suite. Plain-language biopharma intelligence linking clinical trials, regulatory filings, drug master files, and pipeline records to the evidence behind your questions.',
  disclaimer: 'Clinovate outputs are biopharma research and evidence synthesis, not medical, legal or compliance advice.',
  badges: [{ icon: 'shield', text: 'SOC 2 Certified' }, { icon: 'lock', text: 'Zero Patient-Level Data Stored' }],
  // the original's "Workflow" link pointed at #workflow; the section it means is #how-it-works
  nav: [
    { name: 'Platform', href: '#platform' }, { name: 'Workflow', href: '#how-it-works' }, { name: 'Six Modules', href: '#six-modules' },
    { name: 'Features', href: '#features' }, { name: 'QTL', href: '#qtl' }, { name: 'Insights', href: '#insights' },
    { name: 'Intelligence', href: '#intelligence' },
  ],
  apps: [
    { name: 'Clinovate', current: true },
    { name: 'Ask Aurion', ...link('aurion') }, { name: 'Moleculens', ...link('moleculens') }, { name: 'Nexigen', ...link('nexigen') },
    { name: 'Heorvia', ...link('heorvia') }, { name: 'Bio360', ...link('bio360') },
  ],
  desk: {
    text: 'Direct evaluation desk for sourcing committees and quality assurance leadership.',
    email: 'info@aripaconnect.com',
    turnaround: '48-Hour Executive Briefing Delivery',
    action: 'Request enterprise demo',
    nda: 'Confidentiality protected under Mutual NDA',
  },
};
