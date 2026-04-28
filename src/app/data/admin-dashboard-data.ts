export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  subtitle: string;
  trend: string;
  trendDirection: "up" | "down" | "neutral";
  accent: "blue" | "green" | "purple" | "amber";
}

export interface DrilldownMetric {
  id: string;
  title: string;
  description: string;
  highlight: string;
  actionLabel: string;
  actionHref: string;
  rows: Array<{
    label: string;
    value: string;
    note: string;
  }>;
}

export interface AdminMeeting {
  id: string;
  time: string;
  duration: string;
  title: string;
  type: string;
  attendees: string[];
  dealValue: string | null;
  focusAreas: string[];
}

export interface AdminTask {
  id: string;
  title: string;
  department: string | null;
  dueTime: string;
  priority: "high" | "medium";
  status: "todo" | "in-progress" | "completed";
}

export interface AdminFollowUp {
  id: string;
  priority: "urgent" | "high" | "medium";
  dueDate: string;
  department: string;
  manager: string | null;
  avatar: string;
  task: string;
  value: string;
  action: string;
}

export interface ManagerPerformanceRecord {
  manager: string;
  avatar: string;
  department: string;
  teamSize: number;
  teamCallsMade: number;
  teamCallsAnswered: number;
  teamAnswerRate: number;
  teamMeetingsScheduled: number;
  teamEmailsSent: number;
  teamDealsAdvanced: number;
  teamRevenue: string;
  quotaTarget: string;
  teamQuotaAttainment: number;
  oneOnOneSessions: number;
  avgCoachingFrequency: string;
  coachingImpactScore: number;
  repImprovementRate: number;
  atRiskReps: number;
  topPerformers: number;
  status: "exceeding" | "on-target" | "below-target";
  trend: "up" | "stable" | "down";
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$14.0M",
    subtitle: "Q2 target coverage at 93%",
    trend: "+24% YoY growth",
    trendDirection: "up",
    accent: "blue",
  },
  {
    id: "quota",
    label: "Avg Quota Attainment",
    value: "94%",
    subtitle: "42 reps above plan",
    trend: "+12% vs last quarter",
    trendDirection: "up",
    accent: "green",
  },
  {
    id: "adoption",
    label: "Platform Adoption",
    value: "89%",
    subtitle: "119 daily active sellers",
    trend: "+7% vs last month",
    trendDirection: "up",
    accent: "purple",
  },
  {
    id: "ai-roi",
    label: "AI ROI",
    value: "$4.8M",
    subtitle: "34% of influenced revenue",
    trend: "Growing rapidly",
    trendDirection: "up",
    accent: "amber",
  },
];

export const secondaryDashboardMetrics: DashboardMetric[] = [
  {
    id: "system-health",
    label: "System Health",
    value: "99.98%",
    subtitle: "Uptime this month",
    trend: "All systems operational",
    trendDirection: "up",
    accent: "green",
  },
  {
    id: "conversation-quality",
    label: "Conversation Quality",
    value: "92%",
    subtitle: "Avg quality score",
    trend: "+8% this quarter",
    trendDirection: "up",
    accent: "blue",
  },
  {
    id: "data-processed",
    label: "Data Processed",
    value: "2.4K",
    subtitle: "Calls analyzed this week",
    trend: "+12% vs last week",
    trendDirection: "up",
    accent: "purple",
  },
  {
    id: "org-size",
    label: "Organization Size",
    value: "134",
    subtitle: "Active users across 5 departments",
    trend: "Stable headcount",
    trendDirection: "neutral",
    accent: "amber",
  },
];

export const metricDrilldowns: DrilldownMetric[] = [
  {
    id: "revenue",
    title: "Revenue Breakdown",
    description: "Quarterly revenue split across committed, best-case, and expansion motion.",
    highlight: "$2.1M of upside is concentrated in enterprise renewals and expansion plays.",
    actionLabel: "Open Revenue",
    actionHref: "/revenue",
    rows: [
      { label: "Closed revenue", value: "$9.7M", note: "Ahead of plan in enterprise and channel" },
      { label: "Committed pipeline", value: "$2.4M", note: "Likely to close this quarter" },
      { label: "Expansion potential", value: "$1.3M", note: "Driven by SecureBank and Acme" },
    ],
  },
  {
    id: "quota",
    title: "Quota Attainment Detail",
    description: "Performance distribution across departments and risk buckets.",
    highlight: "Inside Sales is the only team below the 80% threshold and needs coaching intervention.",
    actionLabel: "Open Analytics",
    actionHref: "/analytics",
    rows: [
      { label: "Top department", value: "Enterprise Sales 112%", note: "Led by strong multi-threading execution" },
      { label: "At-risk reps", value: "8 sellers", note: "Most concentrated in Inside Sales" },
      { label: "Forecast reliability", value: "91%", note: "Holding steady despite late-stage deal churn" },
    ],
  },
  {
    id: "adoption",
    title: "Adoption Detail",
    description: "How often teams are using calls, meetings, and AI workflows.",
    highlight: "Coaching and customer intelligence adoption rose after manager-led rollout sessions.",
    actionLabel: "Open Usage",
    actionHref: "/usage-intelligence",
    rows: [
      { label: "Conversation intel", value: "94% adoption", note: "Most used workflow" },
      { label: "Coaching intel", value: "76% adoption", note: "Largest upside for managers" },
      { label: "Automation usage", value: "82% adoption", note: "Strong among enterprise reps" },
    ],
  },
  {
    id: "ai-roi",
    title: "AI ROI Detail",
    description: "Where AI workflows are changing win rates, cycle time, and seller efficiency.",
    highlight: "Accounts using meeting recap + memory workflows are closing 18% faster in mock data.",
    actionLabel: "Open Reports",
    actionHref: "/reports",
    rows: [
      { label: "Influenced revenue", value: "$4.8M", note: "Attributed to coaching, recap, and follow-up flows" },
      { label: "Cycle-time reduction", value: "18%", note: "Fastest gains in mid-market" },
      { label: "Hours saved", value: "420 hrs", note: "Across reporting, recap, and email drafting" },
    ],
  },
];

export const secondaryMetricDrilldowns: DrilldownMetric[] = [
  {
    id: "system-health",
    title: "System Health Detail",
    description: "Operational reliability, latency, and recording pipeline stability.",
    highlight: "Recording capture and processing stayed healthy across the entire operating week.",
    actionLabel: "Open System Health",
    actionHref: "/system-health",
    rows: [
      { label: "Uptime", value: "99.98%", note: "No major incidents affecting dashboard or capture flows" },
      { label: "API latency", value: "124ms", note: "Within expected operating threshold" },
      { label: "Capture stability", value: "100%", note: "No recording dropouts detected in mock data" },
    ],
  },
  {
    id: "conversation-quality",
    title: "Conversation Quality Detail",
    description: "Average quality signals across team calls and meetings.",
    highlight: "Quality gains are strongest in teams using recap and memory workflows consistently.",
    actionLabel: "Open Analytics",
    actionHref: "/analytics",
    rows: [
      { label: "Average score", value: "92%", note: "Up on better next-step clarity and discovery quality" },
      { label: "Highest-performing team", value: "Mid-Market", note: "Strong call structure and fewer stalled follow-ups" },
      { label: "Biggest drag", value: "Pricing objections", note: "Still reducing late-stage confidence in some teams" },
    ],
  },
  {
    id: "data-processed",
    title: "Processed Data Detail",
    description: "The volume of calls and conversations flowing through analysis.",
    highlight: "Input volume increased without hurting processing times, which is a good signal for scale readiness.",
    actionLabel: "Open Usage",
    actionHref: "/usage-intelligence",
    rows: [
      { label: "Calls analyzed", value: "2.4K", note: "Includes rep, manager, and admin review samples" },
      { label: "Meetings indexed", value: "612", note: "Feeding customer timeline and recap workflows" },
      { label: "Emails captured", value: "784", note: "Improving account-level communication context" },
    ],
  },
  {
    id: "org-size",
    title: "Organization Detail",
    description: "Team distribution and active usage footprint.",
    highlight: "Adoption is broad enough now that manager and admin workflows can rely on shared account memory context.",
    actionLabel: "Open Usage",
    actionHref: "/usage-intelligence",
    rows: [
      { label: "Active users", value: "134", note: "Spread across five departments" },
      { label: "Managers", value: "11", note: "Driving most coaching and forecast workflows" },
      { label: "Daily active sellers", value: "119", note: "Healthy weekly engagement trend" },
    ],
  },
];

export const revenueSeries = [
  { month: "Jan", actual: 3.2, target: 3.0 },
  { month: "Feb", actual: 3.4, target: 3.2 },
  { month: "Mar", actual: 3.7, target: 3.5 },
  { month: "Apr", actual: 3.9, target: 3.7 },
  { month: "May", actual: 4.1, target: 3.9 },
  { month: "Jun", actual: 4.3, target: 4.1 },
];

export const sentimentSeries = [
  { month: "Jan", positive: 61, neutral: 27, negative: 12 },
  { month: "Feb", positive: 65, neutral: 25, negative: 10 },
  { month: "Mar", positive: 68, neutral: 24, negative: 8 },
  { month: "Apr", positive: 71, neutral: 23, negative: 6 },
];

export const communicationSeries = [
  { month: "Jan", calls: 180, meetings: 82, emails: 420 },
  { month: "Feb", calls: 194, meetings: 88, emails: 456 },
  { month: "Mar", calls: 208, meetings: 94, emails: 498 },
  { month: "Apr", calls: 224, meetings: 102, emails: 534 },
];

export const recordingSummary = {
  coverage: "96%",
  consentRate: "99.1%",
  disclosureMode: "Banner + passive audio disclosure",
  averageProcessingTime: "2m 14s",
  nextAction: "Review retention and consent policy",
};

export const todaysAgenda: AdminMeeting[] = [
  {
    id: "1",
    time: "9:30 AM",
    duration: "60m",
    title: "Executive Leadership Meeting",
    type: "Leadership",
    attendees: ["CEO", "CRO", "CFO", "COO"],
    dealValue: null,
    focusAreas: ["Q2 performance review", "Expansion priorities"],
  },
  {
    id: "2",
    time: "11:00 AM",
    duration: "45m",
    title: "Revenue Operations Review",
    type: "Operations",
    attendees: ["All Sales Managers", "RevOps Team"],
    dealValue: "$14.0M",
    focusAreas: ["Pipeline health", "Forecast accuracy"],
  },
  {
    id: "3",
    time: "1:30 PM",
    duration: "30m",
    title: "Platform Performance Sync",
    type: "Technical",
    attendees: ["Engineering Lead", "Product Manager"],
    dealValue: null,
    focusAreas: ["System health", "Memory workflow adoption"],
  },
];

export const todaysTasks: AdminTask[] = [
  {
    id: "1",
    title: "Review Q2 leadership package for board prep",
    department: null,
    dueTime: "Before 3:00 PM",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "2",
    title: "Approve enterprise pricing exception for Acme",
    department: "Enterprise Sales",
    dueTime: "12:00 PM",
    priority: "high",
    status: "todo",
  },
  {
    id: "3",
    title: "Finalize recording retention update with legal",
    department: "Operations",
    dueTime: "2:00 PM",
    priority: "medium",
    status: "todo",
  },
  {
    id: "4",
    title: "Confirm onboarding handoff for SecureBank expansion",
    department: "Customer Success",
    dueTime: "EOD",
    priority: "medium",
    status: "completed",
  },
];

export const followUps: AdminFollowUp[] = [
  {
    id: "1",
    priority: "urgent",
    dueDate: "Today",
    department: "Inside Sales",
    manager: "David Thompson",
    avatar: "DT",
    task: "Inside Sales is still at 78% quota with two weeks left. Review pipeline quality and coaching plan before Friday.",
    value: "$400K gap",
    action: "Schedule Intervention",
  },
  {
    id: "2",
    priority: "high",
    dueDate: "Tomorrow",
    department: "Strategic Accounts",
    manager: "Emily Rodriguez",
    avatar: "ER",
    task: "Approve a $2.9M custom contract package after legal finished redlines.",
    value: "$2.9M",
    action: "Review and Approve",
  },
  {
    id: "3",
    priority: "medium",
    dueDate: "This Week",
    department: "Customer Success",
    manager: null,
    avatar: "CS",
    task: "Align rollout owners for the first three accounts using account memory in onboarding.",
    value: "3 accounts",
    action: "Assign Owners",
  },
];

export const managerPerformance: ManagerPerformanceRecord[] = [
  {
    manager: "Sarah Mitchell",
    avatar: "SM",
    department: "Enterprise Sales",
    teamSize: 14,
    teamCallsMade: 342,
    teamCallsAnswered: 268,
    teamAnswerRate: 78,
    teamMeetingsScheduled: 89,
    teamEmailsSent: 612,
    teamDealsAdvanced: 41,
    teamRevenue: "$5.9M",
    quotaTarget: "$7.0M",
    teamQuotaAttainment: 84,
    oneOnOneSessions: 28,
    avgCoachingFrequency: "2x/week",
    coachingImpactScore: 87,
    repImprovementRate: 42,
    atRiskReps: 2,
    topPerformers: 3,
    status: "exceeding",
    trend: "up",
  },
  {
    manager: "Michael Chen",
    avatar: "MC",
    department: "Mid-Market Sales",
    teamSize: 12,
    teamCallsMade: 512,
    teamCallsAnswered: 425,
    teamAnswerRate: 83,
    teamMeetingsScheduled: 102,
    teamEmailsSent: 784,
    teamDealsAdvanced: 58,
    teamRevenue: "$6.2M",
    quotaTarget: "$6.6M",
    teamQuotaAttainment: 94,
    oneOnOneSessions: 32,
    avgCoachingFrequency: "2.5x/week",
    coachingImpactScore: 92,
    repImprovementRate: 58,
    atRiskReps: 1,
    topPerformers: 5,
    status: "exceeding",
    trend: "up",
  },
  {
    manager: "Jessica Rodriguez",
    avatar: "JR",
    department: "SMB Sales",
    teamSize: 18,
    teamCallsMade: 892,
    teamCallsAnswered: 723,
    teamAnswerRate: 81,
    teamMeetingsScheduled: 147,
    teamEmailsSent: 1342,
    teamDealsAdvanced: 94,
    teamRevenue: "$7.8M",
    quotaTarget: "$8.7M",
    teamQuotaAttainment: 89,
    oneOnOneSessions: 36,
    avgCoachingFrequency: "2x/week",
    coachingImpactScore: 85,
    repImprovementRate: 39,
    atRiskReps: 3,
    topPerformers: 4,
    status: "on-target",
    trend: "stable",
  },
];
