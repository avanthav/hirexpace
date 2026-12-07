"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";
import { Listbox } from "./Listbox";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps<T extends string = string> {
  label: string;
  hideLabel?: boolean;
  /** Plain strings are used as both value and label. */
  options: readonly (T | { value: T; label: string })[];
  value: T;
  onValueChange: (value: T) => void;
  /** Which edge the menu lines up with. */
  align?: "start" | "end";
  className?: string;
}

/** Inline select ("Sort by Most recent ⌄") with an animated menu. `className` styles the wrapper. */
export function Select<T extends string = string>({
  label,
  hideLabel = false,
  options,
  value,
  onValueChange,
  align = "start",
  className,
}: SelectProps<T>) {
  const id = useId();
  const labelId = `${id}-label`;
  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <label
        id={labelId}
        htmlFor={id}
        className={cn("text-label text-fg-muted", hideLabel && "sr-only")}
      >
        {label}
      </label>
      <Listbox
        id={id}
        labelId={labelId}
        options={items}
        value={value}
        onValueChange={(next) => onValueChange(next as T)}
        align={align}
        triggerClassName="h-11 rounded-md text-label font-medium text-fg lg:h-8"
      />
    </div>
  );
}
