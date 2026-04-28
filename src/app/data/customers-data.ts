export type CustomerSegment = "lead" | "active" | "onboarded";

export interface MemoryStakeholder {
  name: string;
  role: string;
  influence: "high" | "medium" | "low";
  sentiment: "positive" | "neutral" | "negative";
}

export interface AccountMemory {
  summary: string;
  goals: string[];
  blockers: string[];
  preferences: string[];
  nextBestActions: string[];
  stakeholders: MemoryStakeholder[];
}

export interface VendorMemory {
  summary: string;
  incumbentTools: string[];
  competitorMentions: string[];
  procurementPosture: string;
  renewalRisk: string;
  implementationNotes: string[];
}

export interface CommunicationMixPoint {
  label: string;
  calls: number;
  meetings: number;
  emails: number;
}

export interface HealthHistoryPoint {
  month: string;
  score: number;
}

export interface CustomerRecord {
  id: string;
  companyId: string;
  name: string;
  slug: string;
  logo: string;
  industry: string;
  size: string;
  owner: string;
  discoveryRep: string;
  segment: CustomerSegment;
  dealValue: string;
  stage: string;
  dealStatus: "Ongoing" | "Closed";
  health: number;
  healthTrend: "up" | "down" | "neutral";
  lastContact: string;
  nextMeeting: string | null;
  contacts: number;
  openDeals: number;
  totalCalls: number;
  sentiment: "very positive" | "positive" | "neutral" | "negative";
  riskFactors: string[];
  keyTopics: string[];
  championsCount: number;
  engagement: number;
  conversionRate: number;
  totalRevenue: string;
  communicationSummary: {
    lastEmail: string;
    openThreads: number;
    responseRate: string;
    nextBestChannel: string;
  };
  emailSummary: {
    weeklyVolume: number;
    openRate: string;
    lastSubject: string;
    nextSuggestedEmail: string;
  };
  accountMemory: AccountMemory;
  vendorMemory: VendorMemory;
  healthHistory: HealthHistoryPoint[];
  communicationMix: CommunicationMixPoint[];
}

export const customers: CustomerRecord[] = [
  {
    id: "1",
    companyId: "1",
    name: "Acme Corp",
    slug: "acme-corp",
    logo: "AC",
    industry: "Financial Services",
    size: "250-500",
    owner: "Alex Rivera",
    discoveryRep: "Alex Rivera",
    segment: "active",
    dealValue: "$850K",
    stage: "Negotiation",
    dealStatus: "Ongoing",
    health: 85,
    healthTrend: "up",
    lastContact: "2 hours ago",
    nextMeeting: "Today, 3:00 PM",
    contacts: 4,
    openDeals: 2,
    totalCalls: 12,
    sentiment: "positive",
    riskFactors: [],
    keyTopics: ["Integration", "Pricing", "Timeline"],
    championsCount: 2,
    engagement: 92,
    conversionRate: 75,
    totalRevenue: "$425K",
    communicationSummary: {
      lastEmail: "Security FAQ follow-up",
      openThreads: 3,
      responseRate: "81%",
      nextBestChannel: "Executive meeting",
    },
    emailSummary: {
      weeklyVolume: 8,
      openRate: "74%",
      lastSubject: "Next steps on enterprise rollout",
      nextSuggestedEmail: "Send mutual action plan recap",
    },
    accountMemory: {
      summary: "Expansion-ready banking account with a strong technical champion and active executive sponsorship.",
      goals: [
        "Finalize security review without delaying contracting",
        "Expand adoption to operations and support teams",
        "Anchor ROI around compliance and reporting gains",
      ],
      blockers: ["Procurement wants phased invoicing terms"],
      preferences: [
        "Prefers concise written recaps after meetings",
        "Security and compliance details should be sent ahead of live reviews",
      ],
      nextBestActions: [
        "Send mutual action plan after the leadership review",
        "Confirm procurement path before contract redlines",
      ],
      stakeholders: [
        { name: "Sarah Chen", role: "VP Engineering", influence: "high", sentiment: "positive" },
        { name: "Amanda White", role: "CEO", influence: "high", sentiment: "positive" },
        { name: "Finance Lead", role: "Procurement", influence: "medium", sentiment: "neutral" },
      ],
    },
    vendorMemory: {
      summary: "Replacing fragmented reporting and call-review workflows; incumbent tools are tolerated but not loved.",
      incumbentTools: ["Gong", "Salesforce reporting", "Internal BI dashboards"],
      competitorMentions: ["Competitor A"],
      procurementPosture: "Wants a single vendor with strong security posture and rollout support.",
      renewalRisk: "Low - active expansion conversation already underway.",
      implementationNotes: [
        "Needs SSO and audit-log review before broad rollout",
        "Customer success team wants phased onboarding by department",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 76 },
      { month: "Feb", score: 81 },
      { month: "Mar", score: 85 },
      { month: "Apr", score: 88 },
    ],
    communicationMix: [
      { label: "W1", calls: 3, meetings: 1, emails: 5 },
      { label: "W2", calls: 2, meetings: 2, emails: 4 },
      { label: "W3", calls: 4, meetings: 1, emails: 6 },
      { label: "W4", calls: 3, meetings: 2, emails: 5 },
    ],
  },
  {
    id: "2",
    companyId: "2",
    name: "TechStart",
    slug: "techstart",
    logo: "TS",
    industry: "SaaS",
    size: "100-250",
    owner: "Alex Rivera",
    discoveryRep: "Alex Rivera",
    segment: "lead",
    dealValue: "$425K",
    stage: "Demo",
    dealStatus: "Ongoing",
    health: 78,
    healthTrend: "up",
    lastContact: "1 day ago",
    nextMeeting: "Tomorrow, 10:00 AM",
    contacts: 3,
    openDeals: 1,
    totalCalls: 8,
    sentiment: "positive",
    riskFactors: ["Budget concerns mentioned"],
    keyTopics: ["ROI", "Implementation", "Support"],
    championsCount: 1,
    engagement: 85,
    conversionRate: 68,
    totalRevenue: "$180K",
    communicationSummary: {
      lastEmail: "Pricing proposal sent",
      openThreads: 2,
      responseRate: "67%",
      nextBestChannel: "Email recap",
    },
    emailSummary: {
      weeklyVolume: 5,
      openRate: "69%",
      lastSubject: "Proposal and ROI assumptions",
      nextSuggestedEmail: "Answer integration questions with architecture note",
    },
    accountMemory: {
      summary: "Mid-funnel SaaS prospect evaluating ROI, implementation effort, and support responsiveness.",
      goals: [
        "Show a low-friction implementation path",
        "Reduce budget anxiety with phased ROI framing",
      ],
      blockers: ["Finance needs cost justification by month end"],
      preferences: [
        "Prefers async follow-ups with specific numbers",
        "Wants implementation owners named early",
      ],
      nextBestActions: [
        "Package integration answers with a short implementation timeline",
        "Offer a pricing review call with finance stakeholder",
      ],
      stakeholders: [
        { name: "Michael Torres", role: "CFO", influence: "high", sentiment: "neutral" },
        { name: "Tech Team Lead", role: "Senior Developer", influence: "medium", sentiment: "positive" },
      ],
    },
    vendorMemory: {
      summary: "Currently juggling multiple tools and looking for consolidation rather than feature sprawl.",
      incumbentTools: ["HubSpot", "Manual spreadsheets"],
      competitorMentions: ["Competitor B"],
      procurementPosture: "Cost-sensitive, but open if implementation lift stays low.",
      renewalRisk: "Medium - could stall if ROI case is not concrete.",
      implementationNotes: [
        "Technical team wants clear API coverage",
        "Support expectations should be documented in the proposal",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 61 },
      { month: "Feb", score: 69 },
      { month: "Mar", score: 74 },
      { month: "Apr", score: 78 },
    ],
    communicationMix: [
      { label: "W1", calls: 1, meetings: 1, emails: 4 },
      { label: "W2", calls: 2, meetings: 1, emails: 3 },
      { label: "W3", calls: 2, meetings: 0, emails: 5 },
      { label: "W4", calls: 1, meetings: 1, emails: 4 },
    ],
  },
  {
    id: "3",
    companyId: "3",
    name: "GlobalTech",
    slug: "globaltech",
    logo: "GT",
    industry: "Enterprise Software",
    size: "500+",
    owner: "Casey Johnson",
    discoveryRep: "Casey Johnson",
    segment: "active",
    dealValue: "$1.2M",
    stage: "Proposal",
    dealStatus: "Ongoing",
    health: 92,
    healthTrend: "up",
    lastContact: "5 hours ago",
    nextMeeting: "Apr 30, 2:00 PM",
    contacts: 7,
    openDeals: 3,
    totalCalls: 18,
    sentiment: "very positive",
    riskFactors: [],
    keyTopics: ["Enterprise features", "Security", "Compliance"],
    championsCount: 3,
    engagement: 95,
    conversionRate: 82,
    totalRevenue: "$680K",
    communicationSummary: {
      lastEmail: "Proposal package with case studies",
      openThreads: 4,
      responseRate: "88%",
      nextBestChannel: "Decision-maker demo",
    },
    emailSummary: {
      weeklyVolume: 9,
      openRate: "83%",
      lastSubject: "Proposal package and stakeholder recap",
      nextSuggestedEmail: "Send procurement checklist and rollout draft",
    },
    accountMemory: {
      summary: "Highly engaged enterprise buying group with broad stakeholder coverage and strong momentum.",
      goals: [
        "Convert proposal enthusiasm into procurement movement",
        "Keep technical and business stakeholders aligned",
      ],
      blockers: ["Compliance review window is tight"],
      preferences: [
        "Likes multi-threaded communication with summary bullets",
        "Wants implementation timing addressed before final sign-off",
      ],
      nextBestActions: [
        "Confirm compliance sign-off owner",
        "Attach rollout plan to the next stakeholder recap",
      ],
      stakeholders: [
        { name: "Emily Watson", role: "Director of Operations", influence: "high", sentiment: "positive" },
        { name: "Solutions Committee", role: "Buying Group", influence: "high", sentiment: "positive" },
      ],
    },
    vendorMemory: {
      summary: "Vendor evaluation is advanced, but security/compliance differentiation still matters in the last mile.",
      incumbentTools: ["Legacy CRM analytics stack", "Competitor A"],
      competitorMentions: ["Competitor A", "Competitor C"],
      procurementPosture: "Structured and detail-oriented; expects implementation and legal readiness.",
      renewalRisk: "Low if compliance review lands on time.",
      implementationNotes: [
        "Customer wants named onboarding team before signature",
        "Need stakeholder map in final recap",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 81 },
      { month: "Feb", score: 86 },
      { month: "Mar", score: 90 },
      { month: "Apr", score: 92 },
    ],
    communicationMix: [
      { label: "W1", calls: 3, meetings: 2, emails: 6 },
      { label: "W2", calls: 4, meetings: 2, emails: 5 },
      { label: "W3", calls: 3, meetings: 3, emails: 7 },
      { label: "W4", calls: 4, meetings: 2, emails: 6 },
    ],
  },
  {
    id: "4",
    companyId: "4",
    name: "DataFlow",
    slug: "dataflow",
    logo: "DF",
    industry: "Data Analytics",
    size: "500+",
    owner: "Alex Rivera",
    discoveryRep: "Alex Rivera",
    segment: "lead",
    dealValue: "$325K",
    stage: "Discovery",
    dealStatus: "Ongoing",
    health: 65,
    healthTrend: "down",
    lastContact: "3 days ago",
    nextMeeting: "Next week",
    contacts: 2,
    openDeals: 1,
    totalCalls: 5,
    sentiment: "neutral",
    riskFactors: ["Long response times", "Competitor evaluation"],
    keyTopics: ["Pricing", "Features comparison", "Migration"],
    championsCount: 0,
    engagement: 58,
    conversionRate: 45,
    totalRevenue: "$95K",
    communicationSummary: {
      lastEmail: "Demo prep and migration questions",
      openThreads: 1,
      responseRate: "42%",
      nextBestChannel: "Live call",
    },
    emailSummary: {
      weeklyVolume: 3,
      openRate: "53%",
      lastSubject: "Preparing for your workflow demo",
      nextSuggestedEmail: "Re-engage with migration checklist",
    },
    accountMemory: {
      summary: "Early-stage prospect with curiosity, but low urgency and active comparison shopping.",
      goals: [
        "Create urgency by connecting to current workflow pain",
        "Reduce migration anxiety with a concrete plan",
      ],
      blockers: ["No clear champion yet", "Comparing multiple vendors"],
      preferences: [
        "Responds better to tailored demos than long documents",
      ],
      nextBestActions: [
        "Send migration checklist before next demo",
        "Ask for current tool pain points in writing",
      ],
      stakeholders: [
        { name: "Brian Johnson", role: "VP Sales", influence: "high", sentiment: "neutral" },
      ],
    },
    vendorMemory: {
      summary: "Competitive deal where migration risk and pricing narrative will decide momentum.",
      incumbentTools: ["Three-tool internal workflow stack"],
      competitorMentions: ["Competitor A", "Competitor B"],
      procurementPosture: "Exploratory; wants confidence before serious internal alignment.",
      renewalRisk: "High - deal may stall if next conversation is generic.",
      implementationNotes: [
        "Migration story needs visual sequencing",
        "Proof points should focus on time-to-value",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 72 },
      { month: "Feb", score: 70 },
      { month: "Mar", score: 68 },
      { month: "Apr", score: 65 },
    ],
    communicationMix: [
      { label: "W1", calls: 1, meetings: 0, emails: 3 },
      { label: "W2", calls: 1, meetings: 1, emails: 2 },
      { label: "W3", calls: 1, meetings: 0, emails: 2 },
      { label: "W4", calls: 0, meetings: 1, emails: 1 },
    ],
  },
  {
    id: "5",
    companyId: "5",
    name: "Innovate Labs",
    slug: "innovate-labs",
    logo: "IL",
    industry: "Research & Development",
    size: "50-100",
    owner: "Casey Johnson",
    discoveryRep: "Casey Johnson",
    segment: "active",
    dealValue: "$180K",
    stage: "Qualified",
    dealStatus: "Ongoing",
    health: 88,
    healthTrend: "up",
    lastContact: "Today",
    nextMeeting: "Today, 4:30 PM",
    contacts: 2,
    openDeals: 1,
    totalCalls: 6,
    sentiment: "positive",
    riskFactors: [],
    keyTopics: ["Quick implementation", "API access", "Scalability"],
    championsCount: 1,
    engagement: 82,
    conversionRate: 72,
    totalRevenue: "$75K",
    communicationSummary: {
      lastEmail: "API documentation follow-up",
      openThreads: 2,
      responseRate: "77%",
      nextBestChannel: "Technical call",
    },
    emailSummary: {
      weeklyVolume: 4,
      openRate: "72%",
      lastSubject: "API details and next technical step",
      nextSuggestedEmail: "Send onboarding timeline snapshot",
    },
    accountMemory: {
      summary: "Technically engaged account that values speed and clarity over lots of sales process.",
      goals: [
        "Keep implementation confidence high",
        "Translate API readiness into stakeholder comfort",
      ],
      blockers: ["Needs crisp answer on onboarding ownership"],
      preferences: ["Short technical follow-ups", "Live Q&A with engineers when needed"],
      nextBestActions: [
        "Send onboarding ownership note",
        "Package technical answers into a single recap",
      ],
      stakeholders: [
        { name: "David Kim", role: "IT Manager", influence: "medium", sentiment: "positive" },
      ],
    },
    vendorMemory: {
      summary: "Less about feature comparison, more about execution confidence and time-to-value.",
      incumbentTools: ["In-house scripts", "Manual admin workflows"],
      competitorMentions: ["Competitor C"],
      procurementPosture: "Lean decision path if technical questions stay clear.",
      renewalRisk: "Low if onboarding expectations are set clearly.",
      implementationNotes: [
        "Technical owner wants sample rollout checklist",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 71 },
      { month: "Feb", score: 76 },
      { month: "Mar", score: 83 },
      { month: "Apr", score: 88 },
    ],
    communicationMix: [
      { label: "W1", calls: 1, meetings: 1, emails: 2 },
      { label: "W2", calls: 2, meetings: 0, emails: 2 },
      { label: "W3", calls: 1, meetings: 1, emails: 3 },
      { label: "W4", calls: 2, meetings: 1, emails: 2 },
    ],
  },
  {
    id: "6",
    companyId: "6",
    name: "CloudVista",
    slug: "cloudvista",
    logo: "CV",
    industry: "Cloud Services",
    size: "500+",
    owner: "Jordan Smith",
    discoveryRep: "Jordan Smith",
    segment: "active",
    dealValue: "$950K",
    stage: "Negotiation",
    dealStatus: "Ongoing",
    health: 72,
    healthTrend: "neutral",
    lastContact: "Yesterday",
    nextMeeting: "May 1, 11:00 AM",
    contacts: 5,
    openDeals: 2,
    totalCalls: 14,
    sentiment: "neutral",
    riskFactors: ["Price sensitivity", "Long decision cycle"],
    keyTopics: ["Contract terms", "Volume discounts", "Support SLA"],
    championsCount: 1,
    engagement: 75,
    conversionRate: 58,
    totalRevenue: "$420K",
    communicationSummary: {
      lastEmail: "Revised contract path",
      openThreads: 3,
      responseRate: "63%",
      nextBestChannel: "Negotiation meeting",
    },
    emailSummary: {
      weeklyVolume: 6,
      openRate: "61%",
      lastSubject: "Quarterly payment options",
      nextSuggestedEmail: "Summarize revised terms with tradeoffs",
    },
    accountMemory: {
      summary: "Large negotiation with a willing buyer, but commercial flexibility matters.",
      goals: [
        "Protect deal value while making payment terms workable",
        "Keep legal and business stakeholders aligned",
      ],
      blockers: ["Quarterly payment request", "Long approval path"],
      preferences: [
        "Commercial options should be summarized clearly before meetings",
      ],
      nextBestActions: [
        "Send revised terms matrix",
        "Confirm legal review timeline in writing",
      ],
      stakeholders: [
        { name: "Jennifer Lopez", role: "Procurement Manager", influence: "high", sentiment: "neutral" },
      ],
    },
    vendorMemory: {
      summary: "Competitive late-stage deal where commercial packaging matters more than feature depth.",
      incumbentTools: ["Competitor A", "Manual contract review workflow"],
      competitorMentions: ["Competitor A"],
      procurementPosture: "Disciplined; expects explicit value exchange for concessions.",
      renewalRisk: "Medium until payment structure is resolved.",
      implementationNotes: [
        "Support SLA should be spelled out before signature",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 69 },
      { month: "Feb", score: 71 },
      { month: "Mar", score: 72 },
      { month: "Apr", score: 72 },
    ],
    communicationMix: [
      { label: "W1", calls: 2, meetings: 1, emails: 4 },
      { label: "W2", calls: 3, meetings: 1, emails: 4 },
      { label: "W3", calls: 2, meetings: 2, emails: 5 },
      { label: "W4", calls: 3, meetings: 1, emails: 4 },
    ],
  },
  {
    id: "7",
    companyId: "7",
    name: "SecureBank",
    slug: "securebank",
    logo: "SB",
    industry: "Financial Services",
    size: "500+",
    owner: "Jordan Smith",
    discoveryRep: "Jordan Smith",
    segment: "onboarded",
    dealValue: "$1.5M",
    stage: "Closed-Won",
    dealStatus: "Closed",
    health: 98,
    healthTrend: "up",
    lastContact: "1 week ago",
    nextMeeting: "Onboarding scheduled",
    contacts: 8,
    openDeals: 0,
    totalCalls: 24,
    sentiment: "very positive",
    riskFactors: [],
    keyTopics: ["Security", "Compliance", "Integration"],
    championsCount: 4,
    engagement: 98,
    conversionRate: 100,
    totalRevenue: "$1.5M",
    communicationSummary: {
      lastEmail: "Reference call coordination",
      openThreads: 2,
      responseRate: "91%",
      nextBestChannel: "Customer success meeting",
    },
    emailSummary: {
      weeklyVolume: 4,
      openRate: "87%",
      lastSubject: "Kickoff prep and stakeholder alignment",
      nextSuggestedEmail: "Share rollout milestones and owners",
    },
    accountMemory: {
      summary: "Closed-won enterprise account entering rollout with strong advocacy and expansion potential.",
      goals: [
        "Deliver a calm onboarding experience",
        "Turn early value into an expansion story",
      ],
      blockers: [],
      preferences: [
        "Exec team wants milestone-based communication",
      ],
      nextBestActions: [
        "Send kickoff recap with owners",
        "Set first 30-day success review",
      ],
      stakeholders: [
        { name: "Robert Martinez", role: "Head of Digital Transformation", influence: "high", sentiment: "positive" },
      ],
    },
    vendorMemory: {
      summary: "Competitor was displaced largely on security trust and implementation confidence.",
      incumbentTools: ["Legacy banking workflow tools"],
      competitorMentions: ["Competitor B"],
      procurementPosture: "Done; focus is now adoption and proof of value.",
      renewalRisk: "Low",
      implementationNotes: [
        "Security documentation should remain accessible for future audits",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 88 },
      { month: "Feb", score: 92 },
      { month: "Mar", score: 95 },
      { month: "Apr", score: 98 },
    ],
    communicationMix: [
      { label: "W1", calls: 2, meetings: 2, emails: 3 },
      { label: "W2", calls: 2, meetings: 1, emails: 3 },
      { label: "W3", calls: 1, meetings: 2, emails: 2 },
      { label: "W4", calls: 1, meetings: 1, emails: 2 },
    ],
  },
  {
    id: "8",
    companyId: "8",
    name: "RetailCo",
    slug: "retailco",
    logo: "RC",
    industry: "Retail",
    size: "250-500",
    owner: "Morgan Smith",
    discoveryRep: "Morgan Smith",
    segment: "onboarded",
    dealValue: "$0",
    stage: "Closed-Lost",
    dealStatus: "Closed",
    health: 25,
    healthTrend: "down",
    lastContact: "2 weeks ago",
    nextMeeting: null,
    contacts: 3,
    openDeals: 0,
    totalCalls: 7,
    sentiment: "negative",
    riskFactors: ["Budget constraints", "Chose competitor"],
    keyTopics: ["Pricing", "Budget"],
    championsCount: 0,
    engagement: 28,
    conversionRate: 12,
    totalRevenue: "$0",
    communicationSummary: {
      lastEmail: "Final decision follow-up",
      openThreads: 1,
      responseRate: "21%",
      nextBestChannel: "Win-loss outreach",
    },
    emailSummary: {
      weeklyVolume: 2,
      openRate: "24%",
      lastSubject: "Checking in after your vendor decision",
      nextSuggestedEmail: "Capture loss reasons and future re-entry timing",
    },
    accountMemory: {
      summary: "Closed-lost account with pricing-driven objections and weak internal sponsorship.",
      goals: [
        "Preserve relationship for a later re-entry",
      ],
      blockers: ["Budget freeze", "Stronger incumbent pricing package"],
      preferences: ["Does not want frequent follow-up"],
      nextBestActions: [
        "Send short win-loss follow-up",
        "Revisit next planning cycle only if trigger event appears",
      ],
      stakeholders: [
        { name: "Lisa Carter", role: "Operations Director", influence: "medium", sentiment: "negative" },
      ],
    },
    vendorMemory: {
      summary: "Loss primarily came down to commercial posture, not product fit.",
      incumbentTools: ["Competitor A"],
      competitorMentions: ["Competitor A"],
      procurementPosture: "Very price-first and not ready for platform expansion.",
      renewalRisk: "High - currently a lost opportunity.",
      implementationNotes: [
        "Useful reference point for future pricing objection handling",
      ],
    },
    healthHistory: [
      { month: "Jan", score: 51 },
      { month: "Feb", score: 43 },
      { month: "Mar", score: 31 },
      { month: "Apr", score: 25 },
    ],
    communicationMix: [
      { label: "W1", calls: 1, meetings: 0, emails: 2 },
      { label: "W2", calls: 1, meetings: 0, emails: 1 },
      { label: "W3", calls: 0, meetings: 1, emails: 1 },
      { label: "W4", calls: 0, meetings: 0, emails: 1 },
    ],
  },
];

export const customerStats = [
  { label: "Total Customers", value: "142", change: "+8 this month", trend: "up" as const },
  { label: "Active Deals", value: "68", change: "+12 this week", trend: "up" as const },
  { label: "Avg Health Score", value: "81", change: "+3 points", trend: "up" as const },
  { label: "At Risk", value: "7", change: "-2 vs last week", trend: "down" as const },
];

export const getCustomerById = (id?: string) => customers.find((customer) => customer.id === id);
