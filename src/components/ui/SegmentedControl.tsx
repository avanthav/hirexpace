import { useId, type FieldsetHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string>
  extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange"> {
  /** Group label (rendered as the legend). */
  label: string;
  /** Hide the legend visually; it stays available to screen readers. */
  hideLabel?: boolean;
  /** Plain strings are used as both value and label. */
  options: readonly (T | SegmentedControlOption<T>)[];
  /** `null` when nothing is selected. */
  value: T | null;
  onValueChange: (value: T) => void;
}

function toOption<T extends string>(option: T | SegmentedControlOption<T>): SegmentedControlOption<T> {
  return typeof option === "string" ? { value: option, label: option } : option;
}

/**
 * Single choice built on native radio inputs: arrow keys, Tab and screen
 * reader semantics come from the browser.
 */
export function SegmentedControl<T extends string>({
  label,
  hideLabel = false,
  options,
  value,
  onValueChange,
  className,
  ...props
}: SegmentedControlProps<T>) {
  const name = useId();
  return (
    <fieldset className={cn("min-w-0", className)} {...props}>
      <legend className={cn("mb-2 text-caption text-fg-muted", hideLabel && "sr-only")}>{label}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-subtle p-1">
        {options.map(toOption).map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex h-11 cursor-pointer items-center justify-center rounded-md px-3 text-label text-fg-muted lg:h-8",
              "transition-colors duration-150 ease-standard hover:text-fg motion-reduce:transition-none",
              "has-checked:bg-surface has-checked:font-medium has-checked:text-fg has-checked:shadow-xs",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onValueChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
