"use client";

import { useId } from "react";
import type { LucideIcon } from "lucide-react";
import { Listbox, type ListboxOption } from "@/components/ui";
import { cn } from "@/lib/cn";

interface SearchFieldBaseProps {
  icon: LucideIcon;
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export interface SearchInputFieldProps extends SearchFieldBaseProps {
  as?: "input";
}

export interface SearchSelectFieldProps extends SearchFieldBaseProps {
  as: "select";
  options: readonly ListboxOption[];
  /** Overrides the shown value (e.g. "2 types"). */
  displayValue?: string;
}

export type SearchFieldProps = SearchInputFieldProps | SearchSelectFieldProps;

const CONTROL = "w-full bg-transparent text-body font-medium text-fg outline-none";

/** One segment of the search bar: icon, small label, input or dropdown. Controlled. */
export function SearchField(props: SearchFieldProps) {
  const { icon: Icon, label, name, placeholder, value, onValueChange, className } = props;
  const id = useId();
  const labelId = `${id}-label`;

  return (
    <div
      className={cn(
        "relative flex min-w-0 items-center gap-3 rounded-xl px-5 py-2.5",
        "has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-focus",
        className,
      )}
    >
      <Icon aria-hidden strokeWidth={1.8} className="size-5 shrink-0 text-fg-muted" />
      <div className="min-w-0 flex-1">
        <label id={labelId} htmlFor={id} className="mb-0.5 block text-micro text-fg-muted">
          {label}
        </label>
        {props.as === "select" ? (
          <Listbox
            id={id}
            labelId={labelId}
            name={name}
            options={[{ value: "", label: placeholder }, ...props.options]}
            value={value}
            onValueChange={onValueChange}
            displayValue={props.displayValue}
            triggerClassName={cn(
              CONTROL,
              value === "" && !props.displayValue && "font-normal text-fg-muted",
            )}
          />
        ) : (
          <input
            id={id}
            name={name}
            type="search"
            placeholder={placeholder}
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            autoComplete="off"
            className={cn(
              CONTROL,
              "appearance-none truncate placeholder:font-normal placeholder:text-fg-muted",
            )}
          />
        )}
      </div>
    </div>
  );
}
