"use client";

import { useState } from "react";
import { Pill, Select, ViewToggle, type ViewMode } from "@/components/ui";
import { jobList, sortOptions } from "@/data/home";
import type { SortId } from "@/lib/jobFilters";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useJobBoard } from "./JobBoardProvider";

export interface JobListHeaderProps {
  /** id for the h2, so the results section can be labelled by it. */
  titleId: string;
  className?: string;
}

export function JobListHeader({ titleId, className }: JobListHeaderProps) {
  const { state, results, setSort } = useJobBoard();
  const [view, setView] = useState<ViewMode>("grid");

  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", className)}>
      <h2 id={titleId} className="text-h2 text-fg">
        {jobList.title}
      </h2>
      <Pill tone="count">{formatCount(results.length)}</Pill>
      <div className="flex w-full items-center justify-between gap-2 sm:ml-auto sm:w-auto">
        <Select<SortId>
          label={jobList.sortLabel}
          options={sortOptions}
          value={state.sort}
          onValueChange={setSort}
          align="end"
        />
        <ViewToggle value={view} onValueChange={setView} className="sm:ml-2" />
      </div>
    </div>
  );
}
