import type { Job, WorkMode } from "@/types/job";
import { LKR_PER_UNIT } from "./constants";

export type SortId = "recent" | "salary" | "relevant";

export interface JobFilterCriteria {
  query: string;
  location: string;
  /** "all" or a category id. "remote" matches remote jobs in any category. */
  category: string;
  workMode: WorkMode | null;
  /** Ticked option ids per filter group id. */
  selected: Record<string, string[]>;
  salary: [number, number];
}

export interface JobFilterConfig {
  salaryMax: number;
  /** Reference "today" as an ISO date. */
  today: string;
  /** Days covered by each date option id; null means any time. */
  datePostedDays: Record<string, number | null>;
}

const DAY_MS = 86_400_000;

function normalise(value: string): string {
  return value.trim().toLowerCase();
}

function daysAgo(iso: string, today: string): number {
  return Math.round((Date.parse(today) - Date.parse(iso)) / DAY_MS);
}

/** The widest ticked date option wins; null means no date limit. */
function dateLimit(ids: string[], days: JobFilterConfig["datePostedDays"]): number | null {
  if (ids.length === 0) return null;
  const limits = ids.map((id) => days[id] ?? null);
  return limits.includes(null) ? null : Math.max(...(limits as number[]));
}

export function salaryInLkr(job: Job): { min: number; max: number } {
  const rate = LKR_PER_UNIT[job.salary.currency];
  return { min: job.salary.min * rate, max: job.salary.max * rate };
}

function matches(job: Job, criteria: JobFilterCriteria, config: JobFilterConfig): boolean {
  const query = normalise(criteria.query);
  if (query) {
    const haystack = normalise([job.title, job.company.name, ...job.tags].join(" "));
    if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false;
  }

  const location = normalise(criteria.location);
  if (location && !normalise(`${job.location} ${job.workMode}`).includes(location)) return false;

  if (criteria.category === "remote" && job.workMode !== "Remote") return false;
  if (
    criteria.category !== "all" &&
    criteria.category !== "remote" &&
    job.category !== criteria.category
  ) {
    return false;
  }

  if (criteria.workMode && job.workMode !== criteria.workMode) return false;

  const types = criteria.selected.jobType ?? [];
  if (types.length > 0 && !types.includes(job.type)) return false;

  const levels = criteria.selected.experience ?? [];
  if (levels.length > 0 && !levels.includes(job.level)) return false;

  const limit = dateLimit(criteria.selected.datePosted ?? [], config.datePostedDays);
  if (limit !== null && daysAgo(job.postedAt, config.today) > limit) return false;

  // Ranges overlap. The top of the slider means "and above".
  const pay = salaryInLkr(job);
  const [low, high] = criteria.salary;
  if (pay.max < low) return false;
  if (high < config.salaryMax && pay.min > high) return false;

  return true;
}

export function filterJobs(
  jobs: Job[],
  criteria: JobFilterCriteria,
  config: JobFilterConfig,
): Job[] {
  return jobs.filter((job) => matches(job, criteria, config));
}

/** Returns a new array. "relevant" puts title matches first, then keeps data order. */
export function sortJobs(jobs: Job[], sort: SortId, query: string): Job[] {
  const list = [...jobs];
  if (sort === "recent") return list.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  if (sort === "salary") return list.sort((a, b) => salaryInLkr(b).max - salaryInLkr(a).max);
  const q = normalise(query);
  if (!q) return list;
  const score = (job: Job) => (normalise(job.title).includes(q) ? 0 : 1);
  return list.sort((a, b) => score(a) - score(b));
}
