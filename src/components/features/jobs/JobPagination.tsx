"use client";

import { Pagination } from "@/components/ui";
import { jobList } from "@/data/home";
import { JOB_RESULTS_ID } from "@/lib/constants";
import { useJobBoard } from "./JobBoardProvider";

export interface JobPaginationProps {
  className?: string;
}

/**
 * Pages through the filtered results (9 per page). The page is kept in `?page=` by
 * the board state; this brings the list back into view.
 */
export function JobPagination({ className }: JobPaginationProps) {
  const { page, totalPages, results, setPage } = useJobBoard();

  if (results.length === 0) return null;

  const goTo = (next: number) => {
    setPage(next);
    document.getElementById(JOB_RESULTS_ID)?.scrollIntoView({ block: "start" });
  };

  return (
    <Pagination
      current={page}
      total={totalPages}
      onPageChange={goTo}
      label={jobList.paginationLabel}
      className={className}
    />
  );
}
