import type { ButtonHTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";

const chipVariants = cva(
  [
    "relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-label whitespace-nowrap",
    "transition-colors duration-150 ease-standard motion-reduce:transition-none max-lg:touch-target",
  ],
  {
    variants: {
      selected: {
        true: "border-inverse bg-inverse text-inverse-fg",
        false: "border-line bg-surface text-fg hover:border-line-strong",
      },
    },
    defaultVariants: { selected: false },
  },
);

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-pressed"> {
  selected?: boolean;
  /** Optional count shown after the label. */
  count?: number;
}

/**
 * Toggle chip (`aria-pressed`). Stateless: the parent owns the selection,
 * so it can be rendered from client components without its own boundary.
 */
export function Chip({ selected = false, count, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      {...props}
      className={cn(chipVariants({ selected }), className)}
    >
      {children}
      {count !== undefined && (
        <span className={cn("text-caption tabular", selected ? "text-inverse-muted" : "text-fg-muted")}>
          {formatCount(count)}
        </span>
      )}
    </button>
  );
}
