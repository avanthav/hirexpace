import type { Job } from "@/types/job";
import { cn } from "@/lib/cn";
import { JobCard } from "./JobCard";

export interface JobGridProps {
  jobs: Job[];
  className?: string;
}

export function JobGrid({ jobs, className }: JobGridProps) {
  return (
    <ul className={cn("grid gap-5 md:grid-cols-2 xl:grid-cols-3", className)}>
      {jobs.map((job) => (
        <li key={job.id}>
          <JobCard job={job} />
        </li>
      ))}
    </ul>
  );
}
