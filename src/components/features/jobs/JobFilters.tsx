"use client";

import { Fragment, useId, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button, IconButton, Pill, RangeSlider, SegmentedControl, Sheet } from "@/components/ui";
import { filterGroups, filtersCopy, salaryRange, workModes } from "@/data/home";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";
import { FilterGroup } from "./FilterGroup";
import { useJobBoard } from "./JobBoardProvider";

export interface JobFiltersProps {
  className?: string;
}

const BLOCK = "py-4.5 first:pt-0 last:pb-0";

/**
 * Filter panel. Sidebar card from `lg`; below `lg` a "Filters" button opens
 * the same controls in a bottom sheet. State lives in JobBoardProvider.
 */
export function JobFilters({ className }: JobFiltersProps) {
  const filters = useJobBoard();
  const [sheetOpen, setSheetOpen] = useState(false);
  const desktopTitleId = useId();
  const sheetTitleId = useId();

  const controls = (
    <div className="divide-y divide-line">
      <SegmentedControl
        label={filtersCopy.workModeLabel}
        options={workModes}
        value={filters.state.workMode}
        onValueChange={filters.setWorkMode}
        className={BLOCK}
      />
      {filterGroups.map((group) => (
        <Fragment key={group.id}>
          <FilterGroup
            group={group}
            isChecked={(optionId) => filters.isChecked(group.id, optionId)}
            onToggle={(optionId, checked) => filters.toggleOption(group.id, optionId, checked)}
            className={BLOCK}
          />
          {group.id === salaryRange.placeAfter && (
            <RangeSlider
              label={salaryRange.label}
              min={salaryRange.min}
              max={salaryRange.max}
              step={salaryRange.step}
              value={filters.state.salary}
              onValueChange={filters.setSalary}
              className={BLOCK}
            />
          )}
        </Fragment>
      ))}
    </div>
  );

  const clearButton = (
    <Button variant="link" size="sm" onClick={filters.clearAll} className="text-caption">
      {filtersCopy.clearAll}
    </Button>
  );

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Below lg: button + bottom sheet */}
      <div className="lg:hidden">
        <Button
          variant="outline"
          leftIcon={SlidersHorizontal}
          aria-haspopup="dialog"
          aria-expanded={sheetOpen}
          onClick={() => setSheetOpen(true)}
          className="w-full"
        >
          {filtersCopy.open}
          {filters.activeCount > 0 && <Pill tone="count">{filters.activeCount}</Pill>}
        </Button>
        <Sheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          side="bottom"
          labelledBy={sheetTitleId}
          className="bg-surface"
        >
          <div className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-3">
            <h2 id={sheetTitleId} className="text-lead font-medium text-fg">
              {filtersCopy.title}
            </h2>
            <span className="ml-auto">{clearButton}</span>
            <IconButton
              icon={X}
              label={filtersCopy.close}
              onClick={() => setSheetOpen(false)}
              className="-mr-2"
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{controls}</div>
          <div className="shrink-0 border-t border-line p-4">
            <Button size="lg" onClick={() => setSheetOpen(false)} className="w-full">
              {filtersCopy.showResults.replace("{count}", formatCount(filters.results.length))}
            </Button>
          </div>
        </Sheet>
      </div>

      {/* lg+: sidebar card */}
      <section
        aria-labelledby={desktopTitleId}
        className={cn("hidden rounded-2xl border border-line bg-surface p-5.5 lg:block lg:flex-1")}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id={desktopTitleId} className="text-lead font-medium text-fg">
            {filtersCopy.title}
          </h2>
          {clearButton}
        </div>
        {controls}
      </section>
    </div>
  );
}
