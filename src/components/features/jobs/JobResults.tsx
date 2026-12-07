"use client";

import { SearchX } from "lucide-react";
import { Button } from "@/components/ui";
import { jobList } from "@/data/home";
import { cn } from "@/lib/cn";
import { useJobBoard } from "./JobBoardProvider";
import { JobGrid } from "./JobGrid";

export interface JobResultsProps {
  className?: string;
}

/** Filtered, sorted job cards, or an empty state. Announces the count politely. */
export function JobResults({ className }: JobResultsProps) {
  const { results, pageResults, clearAll } = useJobBoard();

  return (
    <div className={cn(className)}>
      <p aria-live="polite" className="sr-only">
        {jobList.resultsAnnouncement.replace("{count}", String(results.length))}
      </p>
      {results.length > 0 ? (
        <JobGrid jobs={pageResults} />
      ) : (
        <div className="flex flex-col items-center rounded-card border border-dashed border-line bg-surface px-6 py-14 text-center">
          <SearchX aria-hidden strokeWidth={1.8} className="mb-4 size-6 text-fg-muted" />
          <h3 className="text-h3 text-fg">{jobList.emptyTitle}</h3>
          <p className="mt-2 mb-5 max-w-sm text-label text-fg-secondary">
            {jobList.emptyDescription}
          </p>
          <Button variant="outline" onClick={clearAll}>
            {jobList.clearFilters}
          </Button>
        </div>
      )}
    </div>
  );
}
