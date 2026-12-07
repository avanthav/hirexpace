"use client";

import { Chip } from "@/components/ui";
import { categories, categoriesCopy } from "@/data/home";
import { cn } from "@/lib/cn";
import { useJobBoard } from "./JobBoardProvider";

export interface CategoryChipsProps {
  className?: string;
}

/** Single-select category chips. Scrolls sideways (no visible scrollbar, bleeds to the screen edge) below `lg`, wraps from `lg`. */
export function CategoryChips({ className }: CategoryChipsProps) {
  const { state, setCategory } = useJobBoard();

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="mr-1.5 hidden shrink-0 text-label text-fg-muted sm:inline">
        {categoriesCopy.label}
      </span>
      <ul
        aria-label={categoriesCopy.listLabel}
        className="scrollbar-none -mx-4 flex min-w-0 snap-x scroll-px-4 gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0 sm:scroll-px-0 lg:flex-wrap lg:gap-2.5 lg:overflow-visible"
      >
        {categories.map((category) => (
          <li key={category.id} className="snap-start">
            <Chip
              count={category.count}
              selected={state.category === category.id}
              onClick={() => setCategory(category.id)}
            >
              {category.label}
            </Chip>
          </li>
        ))}
      </ul>
    </div>
  );
}
