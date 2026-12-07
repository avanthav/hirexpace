import type { InputHTMLAttributes, ReactNode } from "react";
import { Check } from "lucide-react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "checked" | "onChange" | "children"> {
  label: ReactNode;
  /** Optional count shown at the end of the row. */
  count?: number;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** Native checkbox with a custom box. The whole row is the click target. */
export function Checkbox({ label, count, checked, onCheckedChange, className, ...props }: CheckboxProps) {
  return (
    <label
      className={cn(
        "flex min-h-11 cursor-pointer items-center gap-2.5 text-label text-fg lg:min-h-8",
        props.disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <span className="grid shrink-0 place-items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onCheckedChange(event.target.checked)}
          {...props}
          className={cn(
            "peer col-start-1 row-start-1 size-4.5 cursor-pointer appearance-none rounded-sm border border-gray-500 bg-surface",
            "transition-colors duration-150 ease-standard checked:border-inverse checked:bg-inverse motion-reduce:transition-none",
            "disabled:cursor-not-allowed",
          )}
        />
        <Check
          aria-hidden
          strokeWidth={3}
          className="pointer-events-none col-start-1 row-start-1 size-3 text-inverse-fg opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-micro text-fg-muted tabular">{formatCount(count)}</span>}
    </label>
  );
}
