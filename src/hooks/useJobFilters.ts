import { useMemo, useState, useSyncExternalStore } from "react";
import type { Category, FilterGroupData, Job, WorkMode } from "@/types/job";
import { filterJobs, sortJobs, type JobFilterCriteria, type SortId } from "@/lib/jobFilters";
import { formatSalaryRange } from "@/lib/format";
import { JOBS_PER_PAGE } from "@/lib/constants";
import {
  parsePage,
  readPageSearch,
  readPageSearchOnServer,
  subscribePage,
  writePage,
} from "@/lib/pageParam";

export interface JobFiltersState extends JobFilterCriteria {
  sort: SortId;
}

export interface UseJobFiltersOptions {
  jobs: Job[];
  groups: FilterGroupData[];
  categories: Category[];
  salary: { min: number; max: number; defaultValue: [number, number] };
  today: string;
  datePostedDays: Record<string, number | null>;
  /** Cards per page. Defaults to JOBS_PER_PAGE. */
  pageSize?: number;
}

/** One removable chip in the active filters row. */
export interface ActiveFilter {
  id: string;
  label: string;
  remove: () => void;
}

function initialState({ groups, salary }: UseJobFiltersOptions): JobFiltersState {
  return {
    query: "",
    location: "",
    category: "all",
    workMode: null,
    selected: Object.fromEntries(
      groups.map((group) => [group.id, group.options.filter((o) => o.checked).map((o) => o.id)]),
    ),
    salary: salary.defaultValue,
    sort: "recent",
  };
}

/**
 * State for the whole job board: search bar, category chips, filter panel and
 * sort. Kept in React state for now; components only use the returned API, so
 * moving the storage to URL search params later only changes this file.
 */
export function useJobFilters(options: UseJobFiltersOptions) {
  const [state, setState] = useState(() => initialState(options));
  const { jobs, groups, categories, salary, today, datePostedDays, pageSize = JOBS_PER_PAGE } = options;

  // The page lives in the URL (`?page=`), so refresh, shared links and Back work.
  const search = useSyncExternalStore(subscribePage, readPageSearch, readPageSearchOnServer);
  const requestedPage = parsePage(search);

  /** Any filter or sort change goes back to page 1. */
  const change = (next: (previous: JobFiltersState) => JobFiltersState) => {
    setState(next);
    writePage(1, "replace");
  };

  const update = (patch: Partial<JobFiltersState>) =>
    change((previous) => ({ ...previous, ...patch }));

  const isChecked = (groupId: string, optionId: string) =>
    state.selected[groupId]?.includes(optionId) ?? false;

  const setGroup = (groupId: string, ids: string[]) =>
    change((previous) => ({
      ...previous,
      selected: { ...previous.selected, [groupId]: ids },
    }));

  const toggleOption = (groupId: string, optionId: string, checked: boolean) =>
    change((previous) => {
      const current = previous.selected[groupId] ?? [];
      const next = checked ? [...current, optionId] : current.filter((id) => id !== optionId);
      return { ...previous, selected: { ...previous.selected, [groupId]: next } };
    });

  const clearAll = () =>
    change((previous) => ({
      ...previous,
      query: "",
      location: "",
      category: "all",
      workMode: null,
      selected: {},
      salary: [salary.min, salary.max],
    }));

  const results = useMemo(
    () =>
      sortJobs(
        filterJobs(jobs, state, { salaryMax: salary.max, today, datePostedDays }),
        state.sort,
        state.query,
      ),
    [jobs, state, salary.max, today, datePostedDays],
  );

  const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
  // Clamp, so a stale `?page=` past the end shows the last page.
  const page = Math.min(requestedPage, totalPages);
  const pageResults = results.slice((page - 1) * pageSize, page * pageSize);

  const salaryActive = state.salary[0] !== salary.min || state.salary[1] !== salary.max;

  const activeFilters: ActiveFilter[] = [];
  if (state.query.trim())
    activeFilters.push({
      id: "query",
      label: state.query.trim(),
      remove: () => update({ query: "" }),
    });
  if (state.location.trim()) {
    activeFilters.push({
      id: "location",
      label: state.location.trim(),
      remove: () => update({ location: "" }),
    });
  }
  if (state.category !== "all") {
    const label = categories.find((c) => c.id === state.category)?.label ?? state.category;
    activeFilters.push({ id: "category", label, remove: () => update({ category: "all" }) });
  }
  if (state.workMode)
    activeFilters.push({
      id: "workMode",
      label: state.workMode,
      remove: () => update({ workMode: null }),
    });
  for (const group of groups) {
    for (const option of group.options) {
      if (isChecked(group.id, option.id)) {
        activeFilters.push({
          id: `${group.id}:${option.id}`,
          label: option.label,
          remove: () => toggleOption(group.id, option.id, false),
        });
      }
    }
  }
  if (salaryActive) {
    const [low, high] = state.salary;
    const label =
      high >= salary.max
        ? `LKR ${Math.round(low / 1000)}k+`
        : formatSalaryRange({ currency: "LKR", min: low, max: high });
    activeFilters.push({
      id: "salary",
      label,
      remove: () => update({ salary: [salary.min, salary.max] }),
    });
  }

  return {
    state,
    /** Every matching job, for counts. */
    results,
    /** The jobs on the current page only (at most `pageSize`). */
    pageResults,
    page,
    totalPages,
    /** Moves to a page and adds a history entry, so Back returns to the previous page. */
    setPage: (next: number) => writePage(Math.min(Math.max(1, next), totalPages), "push"),
    activeFilters,
    /** Filters that narrow the list (query and location included). */
    activeCount: activeFilters.length,
    isChecked,
    setQuery: (query: string) => update({ query }),
    setLocation: (location: string) => update({ location }),
    setCategory: (category: string) => update({ category }),
    setWorkMode: (workMode: WorkMode | null) => update({ workMode }),
    setSalary: (value: [number, number]) => update({ salary: value }),
    setSort: (sort: SortId) => update({ sort }),
    setGroup,
    toggleOption,
    clearAll,
  };
}

export type UseJobFiltersResult = ReturnType<typeof useJobFilters>;
