"use client";

import { Button, RemovableChip } from "@/components/ui";
import { jobList } from "@/data/home";
import { cn } from "@/lib/cn";
import { useJobBoard } from "./JobBoardProvider";

export interface ActiveFiltersProps {
  className?: string;
}

/** Chips for every active filter, from the shared board state. */
export function ActiveFilters({ className }: ActiveFiltersProps) {
  const { activeFilters, clearAll } = useJobBoard();
  if (activeFilters.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <ul aria-label={jobList.activeFiltersLabel} className="contents">
        {activeFilters.map((filter) => (
          <li key={filter.id}>
            <RemovableChip label={filter.label} onRemove={filter.remove} />
          </li>
        ))}
      </ul>
      {activeFilters.length > 1 && (
        <Button variant="link" size="sm" onClick={clearAll} className="ml-1 text-caption">
          {jobList.clearFilters}
        </Button>
      )}
    </div>
  );
}
