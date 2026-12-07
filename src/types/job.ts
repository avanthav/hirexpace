export type WorkMode = "On-site" | "Hybrid" | "Remote";
/** Ids match the filter option ids in `filterGroups`. */
export type JobTypeId = "full-time" | "part-time" | "contract" | "internship";
export type LevelId = "entry" | "mid" | "senior" | "lead";
export type CategoryId = "design" | "engineering" | "marketing" | "finance" | "support";

/** Visual tone of a company monogram (initials badge). */
export type MonogramTone = "teal" | "teal-soft" | "navy" | "navy-mint" | "mint" | "outline";

/** Tint of the top panel on a job card. */
export type CardTint = "teal" | "gray" | "navy";

export interface Company {
  name: string;
  initials: string;
  tone: MonogramTone;
}

export interface Salary {
  currency: "LKR" | "USD" | "SGD";
  /** Monthly amounts in whole currency units. */
  min: number;
  max: number;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  /** ISO date, e.g. "2026-12-02". */
  postedAt: string;
  location: string;
  tags: string[];
  salary: Salary;
  tint: CardTint;
  saved?: boolean;
  /** Fields the filters match on. `tags` stay display-only. */
  category: CategoryId;
  workMode: WorkMode;
  type: JobTypeId;
  level: LevelId;
}

export interface Category {
  id: string;
  label: string;
  count: number;
}

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
  checked?: boolean;
}

export interface FilterGroupData {
  id: string;
  title: string;
  options: FilterOption[];
}

export interface ApplicationStep {
  status: string;
  date: string;
  /** Status text colour tone. */
  tone: "muted" | "navy" | "teal";
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface RecruiterStep {
  title: string;
  description: string;
}
