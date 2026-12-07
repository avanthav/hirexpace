import { Button, Card, Monogram, Pill, Tag } from "@/components/ui";
import { jobCardCopy } from "@/data/home";
import type { CardTint, Job } from "@/types/job";
import { formatPostedDate, formatSalaryRange } from "@/lib/format";
import { cn } from "@/lib/cn";
import { BookmarkButton } from "./BookmarkButton";

const TINT: Record<CardTint, string> = {
  teal: "bg-teal-50",
  gray: "bg-subtle",
  navy: "bg-navy-50",
};

export interface JobCardProps {
  job: Job;
  className?: string;
}

/** Full height so every card in a grid row lines up; tags sit at the bottom of the panel. */
export function JobCard({ job, className }: JobCardProps) {
  return (
    <Card as="article" interactive className={cn("flex h-full flex-col", className)}>
      <div className={cn("flex min-h-52 flex-1 flex-col rounded-xl p-4 pb-4.5", TINT[job.tint])}>
        <div className="flex items-center justify-between">
          <Pill tone="surface">
            <time dateTime={job.postedAt}>{formatPostedDate(job.postedAt)}</time>
          </Pill>
          <BookmarkButton label={`${jobCardCopy.save} ${job.title}`} defaultSaved={job.saved} />
        </div>

        <div className="mt-5 flex justify-between gap-3">
          <div className="min-w-0">
            <p className="text-caption text-fg-secondary">{job.company.name}</p>
            <h3 className="mt-1 text-h3 text-fg">{job.title}</h3>
          </div>
          <Monogram initials={job.company.initials} tone={job.company.tone} size="md" />
        </div>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {job.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-3 px-2.5 pt-3.5 pb-1.5">
        <div className="min-w-0 flex-1">
          <p className="text-body font-medium text-fg tabular">
            {formatSalaryRange(job.salary)}{" "}
            <span className="text-caption font-normal text-fg-muted">{jobCardCopy.perMonth}</span>
          </p>
          <p className="mt-0.5 truncate text-caption text-fg-muted">{job.location}</p>
        </div>
        <Button href={`/jobs/${job.id}`} variant="secondary" className="text-label">
          {jobCardCopy.apply}
          <span className="sr-only">: {job.title}</span>
        </Button>
      </div>
    </Card>
  );
}
