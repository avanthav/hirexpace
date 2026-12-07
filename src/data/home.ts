/**
 * Demo content for the public job board home page.
 * All company names are fictional. Replace with API data later.
 */
import type {
  ApplicationStep,
  Category,
  FilterGroupData,
  HeroStat,
  Job,
  NavLink,
  RecruiterStep,
  WorkMode,
} from "@/types/job";
import type { SortId } from "@/lib/jobFilters";

export const navLinks: NavLink[] = [
  { label: "Find jobs", href: "/", active: true },
  { label: "Companies", href: "/companies" },
  { label: "For job seekers", href: "/job-seekers" },
  { label: "Pricing", href: "/pricing" },
];

export const hero = {
  eyebrow: "1,284 new jobs this week in Sri Lanka and remote",
  titleStart: "Where job seekers and",
  titleMiddle: "recruiters",
  titleHighlight: "meet.",
  subtitle: "Search real jobs from real teams. Apply in minutes with your CV",
  subtitleEnd: "and always know where your application stands.",
};

export const heroStats: HeroStat[] = [
  { value: "3,900+", label: "open roles" },
  { value: "620", label: "companies hiring" },
  { value: "4 days", label: "average first reply" },
];

/** One application moving through the pipeline. Animates in the hero stack. */
export const applicationJourney = {
  company: { name: "Lotus Grid Software", initials: "LG" },
  role: "Senior UI Designer",
  /** Accessible name of the animated example. */
  label: "Example application moving through hiring stages",
  steps: [
    { status: "Applied", date: "28 Nov 2026", tone: "muted" },
    { status: "Screening", date: "30 Nov 2026", tone: "navy" },
    { status: "Shortlisted", date: "2 Dec 2026", tone: "teal" },
    { status: "Interview", date: "9 Dec · 10:00 am", tone: "teal" },
    { status: "Offer received", date: "12 Dec 2026", tone: "navy" },
  ] satisfies ApplicationStep[],
  /** Index shown first and when motion is reduced. */
  initialIndex: 2,
  intervalMs: 2800,
};

export const searchDefaults = {
  what: { label: "What", placeholder: "Job title or keyword" },
  where: { label: "Where", placeholder: "City or remote" },
  type: {
    label: "Job type",
    placeholder: "Any type",
    /** Shown when more than one job type is ticked in the filter panel. */
    multiple: "{count} types",
  },
  submit: "Search jobs",
  formLabel: "Search jobs",
};

export const categories: Category[] = [
  { id: "all", label: "All jobs", count: 3912 },
  { id: "design", label: "Design", count: 214 },
  { id: "engineering", label: "Engineering", count: 1086 },
  { id: "marketing", label: "Marketing", count: 342 },
  { id: "finance", label: "Finance", count: 298 },
  { id: "support", label: "Customer support", count: 411 },
  { id: "remote", label: "Remote", count: 760 },
];

export const workModes = ["On-site", "Hybrid", "Remote"] as const satisfies readonly WorkMode[];

export const filterGroups: FilterGroupData[] = [
  {
    id: "jobType",
    title: "Job type",
    options: [
      { id: "full-time", label: "Full-time", count: 2840 },
      { id: "part-time", label: "Part-time", count: 412 },
      { id: "contract", label: "Contract", count: 389 },
      { id: "internship", label: "Internship", count: 271 },
    ],
  },
  {
    id: "experience",
    title: "Experience level",
    options: [
      { id: "entry", label: "Entry level", count: 612 },
      { id: "mid", label: "Mid level", count: 1204 },
      { id: "senior", label: "Senior", count: 930 },
      { id: "lead", label: "Lead / manager", count: 318 },
    ],
  },
  {
    id: "datePosted",
    title: "Date posted",
    options: [
      { id: "24h", label: "Last 24 hours" },
      { id: "7d", label: "Last 7 days" },
      { id: "any", label: "Any time" },
    ],
  },
];

export const salaryRange = {
  label: "Salary (LKR / month)",
  min: 0,
  max: 1_000_000,
  step: 10_000,
  /** The top of the range means "and above". */
  defaultValue: [0, 1_000_000] as [number, number],
  /** The salary slider is shown after this filter group. */
  placeAfter: "jobType",
};

/** "Today" for the demo board, so "Date posted" gives stable results. */
export const boardToday = "2026-12-03";

/** Days covered by each "Date posted" option (null = no limit). */
export const datePostedDays: Record<string, number | null> = { "24h": 1, "7d": 7, any: null };

export const sortOptions = [
  { value: "recent", label: "Most recent" },
  { value: "salary", label: "Highest salary" },
  { value: "relevant", label: "Most relevant" },
] as const satisfies readonly { value: SortId; label: string }[];

export const jobs: Job[] = [
  {
    id: "lg-senior-product-designer",
    title: "Senior Product Designer",
    company: { name: "Lotus Grid Software", initials: "LG", tone: "teal" },
    postedAt: "2026-12-02",
    location: "Colombo 03, Sri Lanka",
    tags: ["Full-time", "Senior", "Hybrid", "Figma"],
    salary: { currency: "LKR", min: 420_000, max: 520_000 },
    tint: "teal",
    category: "design",
    workMode: "Hybrid",
    type: "full-time",
    level: "senior",
  },
  {
    id: "na-product-designer-growth",
    title: "Product Designer, Growth",
    company: { name: "Nimbus Analytics", initials: "NA", tone: "navy" },
    postedAt: "2026-12-01",
    location: "Remote · GMT+5:30 ±3h",
    tags: ["Full-time", "Mid level", "Remote"],
    salary: { currency: "USD", min: 2800, max: 3600 },
    tint: "gray",
    saved: true,
    category: "design",
    workMode: "Remote",
    type: "full-time",
    level: "mid",
  },
  {
    id: "kf-ux-designer-mobile-banking",
    title: "UX Designer, Mobile Banking",
    company: { name: "Kelani Fintech", initials: "KF", tone: "outline" },
    postedAt: "2026-11-30",
    location: "Rajagiriya, Sri Lanka",
    tags: ["Contract · 6 mo", "Mid level", "Hybrid"],
    salary: { currency: "LKR", min: 300_000, max: 380_000 },
    tint: "navy",
    category: "design",
    workMode: "Hybrid",
    type: "contract",
    level: "mid",
  },
  {
    id: "st-ui-designer-booking",
    title: "UI Designer, Booking Platform",
    company: { name: "Serendib Travel Tech", initials: "ST", tone: "mint" },
    postedAt: "2026-11-29",
    location: "Colombo 07, Sri Lanka",
    tags: ["Full-time", "Mid level", "On-site"],
    salary: { currency: "LKR", min: 250_000, max: 320_000 },
    tint: "gray",
    category: "design",
    workMode: "On-site",
    type: "full-time",
    level: "mid",
  },
  {
    id: "nh-lead-product-designer",
    title: "Lead Product Designer",
    company: { name: "Northwind Health", initials: "NH", tone: "navy-mint" },
    postedAt: "2026-11-28",
    location: "Remote · Singapore team",
    tags: ["Full-time", "Lead", "Remote"],
    salary: { currency: "SGD", min: 7500, max: 9000 },
    tint: "teal",
    category: "design",
    workMode: "Remote",
    type: "full-time",
    level: "lead",
  },
  {
    id: "it-ecommerce-designer",
    title: "E-commerce Designer",
    company: { name: "Island Thread Apparel", initials: "IT", tone: "teal-soft" },
    postedAt: "2026-11-27",
    location: "Kandy, Sri Lanka",
    tags: ["Part-time", "Entry level", "Hybrid"],
    salary: { currency: "LKR", min: 150_000, max: 190_000 },
    tint: "navy",
    category: "design",
    workMode: "Hybrid",
    type: "part-time",
    level: "entry",
  },
  {
    id: "pb-product-designer-fleet",
    title: "Product Designer, Fleet Tools",
    company: { name: "Pearl Bay Logistics", initials: "PB", tone: "navy" },
    postedAt: "2026-11-26",
    location: "Negombo, Sri Lanka",
    tags: ["Full-time", "Senior", "On-site"],
    salary: { currency: "LKR", min: 380_000, max: 460_000 },
    tint: "gray",
    category: "design",
    workMode: "On-site",
    type: "full-time",
    level: "senior",
  },
  {
    id: "gf-brand-ui-designer",
    title: "Brand & UI Designer",
    company: { name: "Galle Fort Studio", initials: "GF", tone: "teal" },
    postedAt: "2026-11-25",
    location: "Galle, Sri Lanka",
    tags: ["Contract · 3 mo", "Mid level", "Remote"],
    salary: { currency: "LKR", min: 200_000, max: 260_000 },
    tint: "navy",
    category: "design",
    workMode: "Remote",
    type: "contract",
    level: "mid",
  },
  {
    id: "hc-junior-ui-designer",
    title: "Junior UI Designer",
    company: { name: "Harbour & Co.", initials: "HC", tone: "outline" },
    postedAt: "2026-11-24",
    location: "Colombo 02, Sri Lanka",
    tags: ["Full-time", "Entry level", "Hybrid"],
    salary: { currency: "LKR", min: 120_000, max: 160_000 },
    tint: "teal",
    category: "design",
    workMode: "Hybrid",
    type: "full-time",
    level: "entry",
  },
  {
    id: "wl-senior-frontend-engineer",
    title: "Senior Frontend Engineer",
    company: { name: "WaveLine Payments", initials: "WP", tone: "navy" },
    postedAt: "2026-12-03",
    location: "Colombo 04, Sri Lanka",
    tags: ["Full-time", "Senior", "Hybrid", "React"],
    salary: { currency: "LKR", min: 550_000, max: 700_000 },
    tint: "gray",
    category: "engineering",
    workMode: "Hybrid",
    type: "full-time",
    level: "senior",
  },
  {
    id: "dt-backend-engineer",
    title: "Backend Engineer, Platform",
    company: { name: "Dutchline Systems", initials: "DS", tone: "teal" },
    postedAt: "2026-12-01",
    location: "Remote · Europe",
    tags: ["Full-time", "Mid level", "Remote", "Go"],
    salary: { currency: "USD", min: 3500, max: 4500 },
    tint: "teal",
    category: "engineering",
    workMode: "Remote",
    type: "full-time",
    level: "mid",
  },
  {
    id: "cm-growth-marketer",
    title: "Growth Marketing Executive",
    company: { name: "Ceylon Mart", initials: "CM", tone: "mint" },
    postedAt: "2026-11-30",
    location: "Colombo 05, Sri Lanka",
    tags: ["Full-time", "Entry level", "On-site"],
    salary: { currency: "LKR", min: 130_000, max: 170_000 },
    tint: "navy",
    category: "marketing",
    workMode: "On-site",
    type: "full-time",
    level: "entry",
  },
  {
    id: "mb-financial-analyst",
    title: "Financial Analyst",
    company: { name: "Marina Bay Capital", initials: "MB", tone: "navy-mint" },
    postedAt: "2026-11-28",
    location: "Singapore",
    tags: ["Contract · 12 mo", "Mid level", "Hybrid"],
    salary: { currency: "SGD", min: 6000, max: 7200 },
    tint: "gray",
    category: "finance",
    workMode: "Hybrid",
    type: "contract",
    level: "mid",
  },
  {
    id: "sl-support-intern",
    title: "Customer Support Intern",
    company: { name: "Sigiri Labs", initials: "SL", tone: "teal-soft" },
    postedAt: "2026-11-26",
    location: "Remote · Sri Lanka",
    tags: ["Internship", "Entry level", "Remote"],
    salary: { currency: "LKR", min: 50_000, max: 70_000 },
    tint: "teal",
    category: "support",
    workMode: "Remote",
    type: "internship",
    level: "entry",
  },
];

export const recruiterPromo = {
  title: "Hiring? Post your first job free.",
  description: "Screen CVs with AI and manage every candidate in one pipeline.",
  cta: { label: "Post a job", href: "/recruiters/signup" },
};

export const recruiterBand = {
  eyebrow: "For recruiters",
  title: "Hiring? Post your first job free.",
  description:
    "Stop chasing CVs across email and WhatsApp. Collect every application in one pipeline, let AI flag the best matches, and reply to every candidate.",
  primaryCta: { label: "Post a job free", href: "/recruiters/signup" },
  secondaryCta: { label: "See how it works", href: "/recruiters" },
  steps: [
    { title: "Post a job", description: "Ready in 5 minutes, shared on the HireXpace board." },
    { title: "Review with AI", description: "Match scores and CV summaries. You make the call." },
    { title: "Hire and reply", description: "Move people through stages. Everyone hears back." },
  ] satisfies RecruiterStep[],
};

export const footer = {
  copyright: "© 2026 HireXpace · Where job seekers and recruiters meet.",
  links: [
    { label: "Jobs", href: "/" },
    { label: "Companies", href: "/companies" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
  ],
};

export const header = {
  skipLink: "Skip to content",
  homeLabel: "HireXpace home",
  navLabel: "Main",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menuTitle: "Menu",
  recruiters: { label: "For recruiters", href: "/recruiters" },
  login: { label: "Log in", href: "/login" },
  signup: { label: "Sign up free", href: "/signup" },
} satisfies Record<string, string | NavLink>;

export const categoriesCopy = { label: "Popular:", listLabel: "Job categories" };

export const jobList = {
  title: "Recommended jobs",
  sortLabel: "Sort by",
  activeFiltersLabel: "Active filters",
  clearFilters: "Clear all",
  /** Read out when the results change; {count} is replaced. */
  resultsAnnouncement: "{count} jobs found",
  emptyTitle: "No jobs match these filters",
  emptyDescription: "Try removing a filter or searching for a broader keyword.",
  paginationLabel: "Job results pages",
};

export const filtersCopy = {
  title: "Filters",
  clearAll: "Clear all",
  workModeLabel: "Work mode",
  open: "Filters",
  close: "Close filters",
  /** Button at the bottom of the mobile sheet; {count} is replaced. */
  showResults: "Show {count} jobs",
};

export const jobCardCopy = { apply: "Apply", perMonth: "/month", save: "Save" };

export const footerNavLabel = "Footer";
