import type { ButtonHTMLAttributes } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface RemovableChipProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick" | "aria-label"> {
  label: string;
  onRemove: () => void;
}

/** Active filter. The whole chip is the remove button for a larger target. */
export function RemovableChip({ label, onRemove, className, ...props }: RemovableChipProps) {
  return (
    <button
      type="button"
      aria-label={`Remove filter: ${label}`}
      {...props}
      onClick={onRemove}
      className={cn(
        "relative inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface pr-2 pl-3 text-caption whitespace-nowrap text-fg",
        "transition-colors duration-150 ease-standard hover:border-line-strong motion-reduce:transition-none max-lg:touch-target",
        className,
      )}
    >
      {label}
      <X aria-hidden strokeWidth={1.8} className="size-3.5 text-fg-muted" />
    </button>
  );
}
