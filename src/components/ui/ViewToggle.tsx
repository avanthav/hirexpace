import type { HTMLAttributes } from "react";
import { LayoutGrid, List, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconButton } from "./IconButton";

export type ViewMode = "grid" | "list";

const VIEWS: { value: ViewMode; label: string; icon: LucideIcon }[] = [
  { value: "grid", label: "Grid view", icon: LayoutGrid },
  { value: "list", label: "List view", icon: List },
];

export interface ViewToggleProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  value: ViewMode;
  onValueChange: (value: ViewMode) => void;
  /** Group label. Defaults to "Job view". */
  label?: string;
}

export function ViewToggle({ value, onValueChange, label = "Job view", className, ...props }: ViewToggleProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex items-center gap-0.5 rounded-lg border border-line bg-surface p-0.5", className)}
      {...props}
    >
      {VIEWS.map((view) => (
        <IconButton
          key={view.value}
          icon={view.icon}
          label={view.label}
          size="sm"
          pressed={value === view.value}
          onClick={() => onValueChange(view.value)}
          className="rounded-md text-fg-muted aria-pressed:bg-subtle aria-pressed:text-fg"
        />
      ))}
    </div>
  );
}
