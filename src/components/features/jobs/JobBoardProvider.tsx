"use client";

import { createContext, useContext, type ReactNode } from "react";
import { categories, datePostedDays, boardToday, filterGroups, salaryRange } from "@/data/home";
import { useJobFilters, type UseJobFiltersResult } from "@/hooks";
import type { Job } from "@/types/job";

const JobBoardContext = createContext<UseJobFiltersResult | null>(null);

export interface JobBoardProviderProps {
  jobs: Job[];
  children: ReactNode;
}

/**
 * Shares one filter state between the search bar, category chips, filter
 * panel, active chips, sort and results. Children can stay Server Components.
 */
export function JobBoardProvider({ jobs, children }: JobBoardProviderProps) {
  const board = useJobFilters({
    jobs,
    groups: filterGroups,
    categories,
    salary: salaryRange,
    today: boardToday,
    datePostedDays,
  });
  return <JobBoardContext.Provider value={board}>{children}</JobBoardContext.Provider>;
}

export function useJobBoard(): UseJobFiltersResult {
  const board = useContext(JobBoardContext);
  if (!board) throw new Error("useJobBoard must be used inside <JobBoardProvider>.");
  return board;
}
