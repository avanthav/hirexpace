import { Checkbox } from "@/components/ui";
import type { FilterGroupData } from "@/types/job";
import { cn } from "@/lib/cn";

export interface FilterGroupProps {
  group: FilterGroupData;
  isChecked: (optionId: string) => boolean;
  onToggle: (optionId: string, checked: boolean) => void;
  className?: string;
}

/** Titled checkbox list. Stateless: JobFilters owns the state. */
export function FilterGroup({ group, isChecked, onToggle, className }: FilterGroupProps) {
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="mb-2 text-caption text-fg-muted">{group.title}</legend>
      <div className="flex flex-col">
        {group.options.map((option) => (
          <Checkbox
            key={option.id}
            label={option.label}
            count={option.count}
            checked={isChecked(option.id)}
            onCheckedChange={(checked) => onToggle(option.id, checked)}
          />
        ))}
      </div>
    </fieldset>
  );
}
