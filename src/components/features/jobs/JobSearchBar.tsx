"use client";

import type { FormEvent } from "react";
import { Briefcase, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui";
import { filterGroups, searchDefaults } from "@/data/home";
import { JOB_RESULTS_ID } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { useJobBoard } from "./JobBoardProvider";
import { SearchField } from "./SearchField";

export interface JobSearchBarProps {
  /** id of the results section; "Search jobs" scrolls to it. */
  resultsId?: string;
  className?: string;
}

const FIELD_DIVIDER = "border-b border-line lg:border-r lg:border-b-0";
const JOB_TYPE_GROUP = "jobType";

const jobTypeOptions = (
  filterGroups.find((group) => group.id === JOB_TYPE_GROUP)?.options ?? []
).map((option) => ({
  value: option.id,
  label: option.label,
}));

/**
 * White search bar. Fields filter the list as you type; "Search jobs" takes
 * you to the results. Job type stays in step with the filter panel.
 */
export function JobSearchBar({ resultsId = JOB_RESULTS_ID, className }: JobSearchBarProps) {
  const { what, where, type, submit, formLabel } = searchDefaults;
  const board = useJobBoard();
  const types = board.state.selected[JOB_TYPE_GROUP] ?? [];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(resultsId)
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <form
      role="search"
      aria-label={formLabel}
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col rounded-2xl bg-surface p-2 text-fg shadow-search lg:flex-row lg:items-center",
        className,
      )}
    >
      <SearchField
        icon={Search}
        name="q"
        label={what.label}
        placeholder={what.placeholder}
        value={board.state.query}
        onValueChange={board.setQuery}
        className={cn(FIELD_DIVIDER, "lg:flex-8")}
      />
      <SearchField
        icon={MapPin}
        name="location"
        label={where.label}
        placeholder={where.placeholder}
        value={board.state.location}
        onValueChange={board.setLocation}
        className={cn(FIELD_DIVIDER, "lg:flex-5")}
      />
      <SearchField
        as="select"
        icon={Briefcase}
        name="type"
        label={type.label}
        placeholder={type.placeholder}
        options={jobTypeOptions}
        value={types.length === 1 ? types[0] : ""}
        displayValue={
          types.length > 1 ? type.multiple.replace("{count}", String(types.length)) : undefined
        }
        onValueChange={(id) => board.setGroup(JOB_TYPE_GROUP, id ? [id] : [])}
        className="lg:flex-5"
      />
      <Button
        type="submit"
        size="lg"
        shape="rounded"
        leftIcon={Search}
        className="mt-2 h-14 w-full px-8 lg:mt-0 lg:w-auto"
      >
        {submit}
      </Button>
    </form>
  );
}
